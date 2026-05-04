package ElasticSearch;

import java.io.FileOutputStream;
import java.io.IOException;
import java.net.Inet4Address;
import java.net.Inet6Address;
import java.net.InetAddress;
import java.time.Instant;
import java.time.LocalDate;
import java.time.OffsetDateTime;
import java.time.ZoneId;
import java.time.ZonedDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Base64;
import java.util.HashMap;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.elasticsearch.ElasticsearchStatusException;
import org.elasticsearch.action.index.IndexRequest;
import org.elasticsearch.action.index.IndexResponse;
import org.elasticsearch.action.search.SearchRequest;
import org.elasticsearch.action.search.SearchResponse;
import org.elasticsearch.action.update.UpdateRequest;
import org.elasticsearch.action.update.UpdateResponse;
import org.elasticsearch.client.RequestOptions;
import org.elasticsearch.client.indices.GetIndexRequest;
import org.elasticsearch.common.xcontent.XContentType;
import org.elasticsearch.index.query.BoolQueryBuilder;
import org.elasticsearch.index.query.MatchAllQueryBuilder;
import org.elasticsearch.index.query.MatchQueryBuilder;
import org.elasticsearch.index.query.QueryBuilder;
import org.elasticsearch.index.query.QueryBuilders;
import org.elasticsearch.index.query.RangeQueryBuilder;
import org.elasticsearch.index.query.TermQueryBuilder;
import org.elasticsearch.index.query.TermsQueryBuilder;
import org.elasticsearch.search.SearchHit;
import org.elasticsearch.search.SearchHits;
import org.elasticsearch.search.aggregations.AggregationBuilder;
import org.elasticsearch.search.aggregations.AggregationBuilders;
import org.elasticsearch.search.aggregations.Aggregations;
import org.elasticsearch.search.aggregations.bucket.terms.Terms;
import org.elasticsearch.search.aggregations.bucket.terms.TermsAggregationBuilder;
import org.elasticsearch.search.aggregations.metrics.Cardinality;
import org.elasticsearch.search.aggregations.metrics.ValueCountAggregationBuilder;
import org.elasticsearch.search.builder.SearchSourceBuilder;
import org.elasticsearch.search.sort.SortBuilders;
import org.elasticsearch.search.sort.SortOrder;
import org.json.JSONArray;
import org.json.JSONObject;

import com.fasterxml.jackson.databind.ObjectMapper;

import ATM.AppData;

public class AlertCollector {

	ElasticConnection ElasticConnection = new ElasticConnection();

	public static String capitalizeFirstLetter(String input) {
		if (input == null || input.isEmpty()) {
			return input;
		}
		return input.substring(0, 1).toUpperCase() + input.substring(1);
	}

	private String escapeJavaScriptString(String input) {
		return input.replace("\"", "\\\"").replace("'", "\\'").replace("\n", "\\n").replace("\r", "\\r").replace("\t",
				"\\t")
		// Add more replacements if needed
		;
	}

	public JSONArray queriesListByTagName(String type) {
		System.out.println("type:::::" + type);
		JSONArray arr = new JSONArray();

		HashMap<String, String> rulename = new HashMap<>();

		try {

			System.out.println("inside try");

			if (type.toLowerCase().trim().contains("alert")) {

				try {

					BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();
					SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();

					boolQuery.must(QueryBuilders.matchAllQuery());
					searchSourceBuilder.query(boolQuery);

					SearchResponse searchResponse = null;

					SearchRequest searchRequest = new SearchRequest(AppData.ALERT_CASES_INDEX);
					searchSourceBuilder.size(2000);
					searchRequest.source(searchSourceBuilder);
					searchResponse = ElasticConnection.getConnection().search(searchRequest, RequestOptions.DEFAULT);

					SearchHits hits = searchResponse.getHits();
					JSONObject ob = null;

					int sr_no = 0;
					System.out.println("searchResponse.getHits().getTotalHits().value"
							+ searchResponse.getHits().getTotalHits().value);
					if (searchResponse.getHits().getTotalHits().value > 0) {

						for (SearchHit hit : hits.getHits()) {

							ob = new JSONObject();
							String id = hit.getId();

							Map<String, Object> sourceAsMap = hit.getSourceAsMap();

							if (sourceAsMap.containsKey("alert")) {

								Map<Object, Object> object4 = (Map<Object, Object>) sourceAsMap.get("alert");
								if (object4.containsKey("name")) {

									ob.put("Events", object4.get("name").toString());
								}
							}

							arr.put(ob);

						}

					}

				} catch (Exception e) {
					e.printStackTrace();
				}

			} else if (type.toLowerCase().trim().contains("event")) {

				SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();

				BoolQueryBuilder boolQuery1 = QueryBuilders.boolQuery();

				boolQuery1.must(QueryBuilders.existsQuery("message"));

				searchSourceBuilder.query(boolQuery1);

				TermsAggregationBuilder aggregation = AggregationBuilders.terms("event.action_group")
						.field("event.action.keyword").size(2000);

				searchSourceBuilder.aggregation(aggregation);
				SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder);

				if (searchResponse != null && searchResponse.getAggregations() != null) {

					Terms computerNameTerms = searchResponse.getAggregations().get("event.action_group");
					System.out.println("computerNameTerms" + computerNameTerms.getBuckets());
					for (Terms.Bucket bucket : computerNameTerms.getBuckets()) {
						String computerName = bucket.getKeyAsString();
//						long eventCount = bucket.getDocCount();

						JSONObject object = new JSONObject();

//						String str = computerName;

//						.put("Events", computerName);
						object.put("Events", computerName);
						arr.put(object);

					}

				}
			}

		} catch (Exception e) {
			e.printStackTrace();
		}

//		System.out.println("response after array::" + arr);
		return arr;
	}

	public JSONArray getListofevents(String type) {

		JSONArray arr2 = new JSONArray();

		JSONObject ob = null;
		JSONArray arr = null;

		try {

			String currentDate = LocalDate.now().format(DateTimeFormatter.ISO_LOCAL_DATE);

			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();

			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery().must(QueryBuilders.matchAllQuery());
			// Set the combined boolean query as the search source

			searchSourceBuilder.size(1000);

			SearchResponse searchResponse = null;

			System.out.println("event action");
			String[] fieldsToFetch = { "event.action" };
			searchSourceBuilder.fetchSource(fieldsToFetch, null);
			searchSourceBuilder.query(boolQuery);
			searchResponse = ElasticConnection.searchrequest(searchSourceBuilder);

			if (searchResponse != null) {
				if (searchResponse.getHits().getTotalHits().value > 0) {

					SearchHit[] hits = searchResponse.getHits().getHits();

					arr = new JSONArray();
					for (SearchHit hit : hits) {

						Map<String, Object> sourceAsMap = hit.getSourceAsMap();

						String string = sourceAsMap.get("event.action").toString();
						System.out.println("rules name" + string);

					}

				}
			}

//			}

			ElasticConnection.closeconnection();
		} catch (Exception e) {
			e.printStackTrace();
		}

		System.out.println("finaal array ::::::::::::" + arr2);
		return arr;

	}

	public JSONArray distinctalertonclickbk(String severity, String status, String timerange) {

		JSONArray arr = null;
		org.json.JSONObject ob = null;

		List<String> alleventdata = null;
		try {

//			MatchAllQueryBuilder matchAllQuery = QueryBuilders.matchAllQuery();
			SearchSourceBuilder sourceBuilder = new SearchSourceBuilder();
			SearchSourceBuilder searchSourceBuilderBystatus = new SearchSourceBuilder();

			SearchSourceBuilder searchSourceBuilderByAlert = new SearchSourceBuilder();
			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();

			boolQuery.must(QueryBuilders.matchAllQuery());
			RangeQueryBuilder rangeQuery = ElasticConnection.createRangeQuery(timerange);
			BoolQueryBuilder boolQueryAlert = QueryBuilders.boolQuery();

			boolQueryAlert.must(QueryBuilders.matchAllQuery());

			boolQuery.must(rangeQuery);
			boolQueryAlert.must(rangeQuery);

			searchSourceBuilderBystatus
					.aggregation(AggregationBuilders.terms("distinct_values").field("kibana.alert.rule.name"));
			searchSourceBuilderByAlert
					.aggregation(AggregationBuilders.terms("distinct_values").field("kibana.alert.rule.name"));
			searchSourceBuilderByAlert.query(boolQueryAlert);
			searchSourceBuilderByAlert.sort("@timestamp", SortOrder.DESC);
			searchSourceBuilderByAlert.size(200);

			searchSourceBuilderByAlert.trackTotalHits(true);
			sourceBuilder.query(boolQuery);

			searchSourceBuilderBystatus.query(boolQuery);

			searchSourceBuilderBystatus.sort("@timestamp", SortOrder.DESC);
			searchSourceBuilderBystatus.size(200);

			searchSourceBuilderBystatus.trackTotalHits(true);
			String[] indexExistNames = ElasticConnection.indexExistNames();
			SearchResponse searchResponseByOthers = null;
			long sum = 0;
			for (String index : indexExistNames) {
				if (index.equalsIgnoreCase(AppData.ALERT_INDEX)) {
					searchResponseByOthers = ElasticConnection.searchrequest(searchSourceBuilderByAlert,
							ElasticConnection.ALERT_INDEX);
				} else {
					searchResponseByOthers = ElasticConnection.searchrequest(searchSourceBuilderBystatus, index);
				}
				if (searchResponseByOthers != null) {
					sum = sum + searchResponseByOthers.getHits().getTotalHits().value;

				}
			}

			arr = new JSONArray();

//			JSONObject obj4 = new JSONObject();
//
//			obj4.put("Risk", sum);
			arr.put(sum);

		} catch (Exception e) {
			e.printStackTrace();
		}
		ElasticConnection.closeconnection();
		return arr;

	}

	public JSONArray distinctalertonclick(String severity, String status, String timerange) {

		JSONArray arr = null;
		org.json.JSONObject ob = null;

		List<String> alleventdata = null;
		try {

			SearchSourceBuilder sourceBuilder = new SearchSourceBuilder();
			SearchSourceBuilder searchSourceBuilderBystatus = new SearchSourceBuilder();

			SearchSourceBuilder searchSourceBuilderByAlert = new SearchSourceBuilder();
			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();

			TermsQueryBuilder termsQuery3 = QueryBuilders.termsQuery("kibana.alert.severity", severity.toLowerCase());
			boolQuery.must(termsQuery3);
			boolQuery.must(QueryBuilders.matchAllQuery());
			RangeQueryBuilder rangeQuery = ElasticConnection.createRangeQuery(timerange);
			BoolQueryBuilder boolQueryAlert = QueryBuilders.boolQuery();

			boolQueryAlert.must(QueryBuilders.matchAllQuery());

			boolQuery.must(rangeQuery);
			boolQueryAlert.must(rangeQuery);

			searchSourceBuilderBystatus
					.aggregation(AggregationBuilders.terms("distinct_values").field("kibana.alert.rule.name"));
			searchSourceBuilderByAlert
					.aggregation(AggregationBuilders.terms("distinct_values").field("kibana.alert.rule.name"));
			searchSourceBuilderByAlert.query(boolQueryAlert);
			searchSourceBuilderByAlert.sort("@timestamp", SortOrder.DESC);
			searchSourceBuilderByAlert.size(200);

			searchSourceBuilderByAlert.trackTotalHits(true);
			sourceBuilder.query(boolQuery);

			searchSourceBuilderBystatus.query(boolQuery);

			searchSourceBuilderBystatus.sort("@timestamp", SortOrder.DESC);
			searchSourceBuilderBystatus.size(200);

			searchSourceBuilderBystatus.trackTotalHits(true);
			String[] indexExistNames = ElasticConnection.indexExistNames();
			SearchResponse searchResponseByOthers = null;
			long sum = 0;
			for (String index : indexExistNames) {
				if (index.equalsIgnoreCase(AppData.ALERT_INDEX)) {
					if (status.equalsIgnoreCase("all")) {
						boolQuery.must(QueryBuilders.matchAllQuery());

					} else {
						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
								status);
						boolQuery.must(termsQuery2);
					}
					searchResponseByOthers = ElasticConnection.searchrequest(searchSourceBuilderByAlert,
							ElasticConnection.ALERT_INDEX);
				} else {
					if (status.equalsIgnoreCase("all")) {
						boolQuery.must(QueryBuilders.matchAllQuery());

					} else {
						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
								status);
						boolQuery.must(termsQuery2);
					}
					searchResponseByOthers = ElasticConnection.searchrequest(searchSourceBuilderBystatus, index);
				}
				if (searchResponseByOthers != null) {
					sum = sum + searchResponseByOthers.getHits().getTotalHits().value;

				}
			}

			arr = new JSONArray();

//			JSONObject obj4 = new JSONObject();
//
//			obj4.put("Risk", sum);
			arr.put(sum);

		} catch (Exception e) {
			e.printStackTrace();
		}
		ElasticConnection.closeconnection();
		return arr;

	}

	public JSONArray getFilteredRecords11(String status, String timerange) throws IOException {

		JSONArray severr = new JSONArray();

		SearchResponse searchResponse = null;

		try {

			RangeQueryBuilder rangeQuery = ElasticConnection.createRangeQuery(timerange);
			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();

			SearchSourceBuilder searchSourceBuilderCustom = new SearchSourceBuilder();

//
//           // Create the terms aggregation
			TermsAggregationBuilder aggregation = AggregationBuilders.terms("kibana.alert.rule.name_group")
					.field("kibana.alert.severity").size(1000);
			TermsAggregationBuilder aggregationcustom = AggregationBuilders.terms("kibana.alert.rule.name_group")
					.field("kibana.alert.rule.severity").size(1000);

			// Add the aggregation to the search source builder
			searchSourceBuilder.aggregation(aggregation);
			searchSourceBuilder.size(0);
			searchSourceBuilder.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));
			BoolQueryBuilder boolQuery1 = null;
			boolQuery1 = QueryBuilders.boolQuery().must(rangeQuery).must(QueryBuilders.matchAllQuery())
					.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));

//			searchSourceBuilder.query(boolQuery1);

			searchSourceBuilderCustom.aggregation(aggregationcustom);
			searchSourceBuilderCustom.size(0);
			searchSourceBuilderCustom.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));
//			searchSourceBuilderCustom.query(boolQuery1);
			String[] indices = ElasticConnection.indexExistNames();

			long low = 0;
			long medium = 0;
			long high = 0;

			long critical = 0;
			for (String indexes : indices) {

				if (indexes.equalsIgnoreCase(AppData.ALERT_INDEX)) {
					if (status.equalsIgnoreCase("all")) {
						boolQuery1.must(QueryBuilders.matchAllQuery());

					} else {
						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
								status);
						boolQuery1.must(termsQuery2);
					}
					searchSourceBuilder.query(boolQuery1);
					searchResponse = ElasticConnection.searchrequest(searchSourceBuilder, indexes);

				} else {
					if (status.equalsIgnoreCase("all")) {
						boolQuery1.must(QueryBuilders.matchAllQuery());

					} else {
						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
								status);
						boolQuery1.must(termsQuery2);
					}
					searchSourceBuilderCustom.query(boolQuery1);
					searchResponse = ElasticConnection.searchrequest(searchSourceBuilderCustom, indexes);
				}
				if (searchResponse != null && searchResponse.getAggregations() != null) {

					// Process the aggregation result
					// System.out.println("inside security");

					Terms computerNameTerms = searchResponse.getAggregations().get("kibana.alert.rule.name_group");
					for (Terms.Bucket bucket : computerNameTerms.getBuckets()) {
						String computerName = bucket.getKeyAsString();
						if (computerName.equalsIgnoreCase("low")) {
							System.out.println("inside low");
							low = low + bucket.getDocCount();
						} else if (computerName.equalsIgnoreCase("medium")) {
							medium = medium + bucket.getDocCount();
						} else if (computerName.equalsIgnoreCase("high")) {
							high = high + bucket.getDocCount();
						} else if (computerName.equalsIgnoreCase("critical")) {
							critical = critical + bucket.getDocCount();
						} else {

						}
						// System.out.println("count incrementation");

					}

				} else {

				}

			}
			JSONObject severity = new JSONObject();

			severity.put("low", low);
			severity.put("medium", medium);
			severity.put("high", high);
			severity.put("critical", critical);
//			severity.put("Total", low + medium + high + critical);

			severr.put(severity);

			System.out.println("arr jsonData severity:" + severr);

			// System.out.println(" of sourceip :::");
			// System.out.println("arr of sourceip ::: " + arr);

		} catch (Exception e) {
			e.printStackTrace();
		}
		ElasticConnection.closeconnection();

		// System.out.println("in final_jarray method: " + final_jarray);
		return severr;

	}

	public JSONArray getFilteredRecordExcel(String status, String timerange, String severitylevel) throws IOException {

		JSONArray severr = new JSONArray();

		SearchResponse searchResponse = null;

		try {

			RangeQueryBuilder rangeQuery = ElasticConnection.createRangeQuery(timerange);
			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();

			SearchSourceBuilder searchSourceBuilderCustom = new SearchSourceBuilder();

//
//           // Create the terms aggregation
			TermsAggregationBuilder aggregation = AggregationBuilders.terms("kibana.alert.rule.name_group")
					.field("kibana.alert.severity").size(1000);
			TermsAggregationBuilder aggregationcustom = AggregationBuilders.terms("kibana.alert.rule.name_group")
					.field("kibana.alert.rule.severity").size(1000);

			// Add the aggregation to the search source builder
			searchSourceBuilder.aggregation(aggregation);
			searchSourceBuilder.size(0);
			searchSourceBuilder.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));
			BoolQueryBuilder boolQuery1 = null;
			boolQuery1 = QueryBuilders.boolQuery().must(rangeQuery).must(QueryBuilders.matchAllQuery())
					.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));

//			searchSourceBuilder.query(boolQuery1);

			searchSourceBuilderCustom.aggregation(aggregationcustom);
			searchSourceBuilderCustom.size(0);
			searchSourceBuilderCustom.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));
//			searchSourceBuilderCustom.query(boolQuery1);
			String[] indices = ElasticConnection.indexExistNames();

			long low = 0;
			long medium = 0;
			long high = 0;

			long critical = 0;
			for (String indexes : indices) {

				if (indexes.equalsIgnoreCase(AppData.ALERT_INDEX)) {
//					if (status.equalsIgnoreCase("all")) {
//						boolQuery1.must(QueryBuilders.matchAllQuery());
//
//					} else {
//						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
//								status);
//						boolQuery1.must(termsQuery2);
//					}
					if (status.equalsIgnoreCase("all")) {
						boolQuery1.must(QueryBuilders.matchAllQuery());

					} else {
						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
								status);
						boolQuery1.must(termsQuery2);

					}
					boolQuery1.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));

					searchSourceBuilder.query(boolQuery1);

					searchResponse = ElasticConnection.searchrequest(searchSourceBuilder, indexes);

				} else {
//					if (status.equalsIgnoreCase("all")) {
//						boolQuery1.must(QueryBuilders.matchAllQuery());
//
//					} else {
//						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
//								status);
//						boolQuery1.must(termsQuery2);
//					}

					if (status.equalsIgnoreCase("all")) {
						boolQuery1.must(QueryBuilders.matchAllQuery());

					} else {
						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
								status);
						boolQuery1.must(termsQuery2);

					}
					searchSourceBuilderCustom.query(boolQuery1);
					searchResponse = ElasticConnection.searchrequest(searchSourceBuilderCustom, indexes);
				}
//				System.out.println("searchResponse:::::" + searchResponse);
				if (searchResponse != null && searchResponse.getAggregations() != null) {

					// Process the aggregation result
					// System.out.println("inside security");

					Terms computerNameTerms = searchResponse.getAggregations().get("kibana.alert.rule.name_group");
					for (Terms.Bucket bucket : computerNameTerms.getBuckets()) {
						String computerName = bucket.getKeyAsString();
						if (computerName.equalsIgnoreCase("low")) {
							System.out.println("inside low");
							low = low + bucket.getDocCount();
						} else if (computerName.equalsIgnoreCase("medium")) {
							medium = medium + bucket.getDocCount();
						} else if (computerName.equalsIgnoreCase("high")) {
							high = high + bucket.getDocCount();
						} else if (computerName.equalsIgnoreCase("critical")) {
							critical = critical + bucket.getDocCount();
						} else {

						}
						// System.out.println("count incrementation");

					}

				} else {

				}

			}
			JSONObject severity = new JSONObject();

			severity.put("Low", low);
			severity.put("Medium", medium);
			severity.put("High", high);
			severity.put("Critical", critical);
			severity.put("Total", low + medium + high + critical);

			severr.put(severity);

			System.out.println("arr jsonData severity:::::" + severr);

			// System.out.println(" of sourceip :::");
			// System.out.println("arr of sourceip ::: " + arr);

		} catch (Exception e) {
			e.printStackTrace();
		}
		ElasticConnection.closeconnection();

		// System.out.println("in final_jarray method: " + final_jarray);
		return severr;

	}

	public JSONArray getAlertsCount(String status, String timerange) throws IOException {

		JSONArray severr = new JSONArray();

		SearchResponse searchResponse = null;

		try {

			RangeQueryBuilder rangeQuery = ElasticConnection.createRangeQuery(timerange);
			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();

			SearchSourceBuilder searchSourceBuilderCustom = new SearchSourceBuilder();

//
//           // Create the terms aggregation
			TermsAggregationBuilder aggregation = AggregationBuilders.terms("kibana.alert.rule.name_group")
					.field("kibana.alert.severity").size(1000);
			TermsAggregationBuilder aggregationcustom = AggregationBuilders.terms("kibana.alert.rule.name_group")
					.field("kibana.alert.rule.severity").size(1000);

			// Add the aggregation to the search source builder
			searchSourceBuilder.aggregation(aggregation);
			searchSourceBuilder.size(0);
			searchSourceBuilder.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));
			BoolQueryBuilder boolQuery1 = null;
			boolQuery1 = QueryBuilders.boolQuery().must(rangeQuery).must(QueryBuilders.matchAllQuery())
					.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));

//			searchSourceBuilder.query(boolQuery1);

			searchSourceBuilderCustom.aggregation(aggregationcustom);
			searchSourceBuilderCustom.size(0);
			searchSourceBuilderCustom.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));
//			searchSourceBuilderCustom.query(boolQuery1);
			String[] indices = ElasticConnection.indexExistNames();

			long low = 0;
			long medium = 0;
			long high = 0;

			long critical = 0;
			for (String indexes : indices) {

				if (indexes.equalsIgnoreCase(AppData.ALERT_INDEX)) {
					if (status.equalsIgnoreCase("all")) {
						boolQuery1.must(QueryBuilders.matchAllQuery());

					} else {
						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
								status);
						boolQuery1.must(termsQuery2);
					}

					boolQuery1.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));

					searchSourceBuilder.query(boolQuery1);
					searchResponse = ElasticConnection.searchrequest(searchSourceBuilder, indexes);

				} else {
					if (status.equalsIgnoreCase("all")) {
						boolQuery1.must(QueryBuilders.matchAllQuery());

					} else {
						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
								status);
						boolQuery1.must(termsQuery2);
					}
					searchSourceBuilderCustom.query(boolQuery1);
					searchResponse = ElasticConnection.searchrequest(searchSourceBuilderCustom, indexes);
				}
				if (searchResponse != null && searchResponse.getAggregations() != null) {

					// Process the aggregation result
					// System.out.println("inside security");

					Terms computerNameTerms = searchResponse.getAggregations().get("kibana.alert.rule.name_group");
					for (Terms.Bucket bucket : computerNameTerms.getBuckets()) {
						String computerName = bucket.getKeyAsString();
						if (computerName.equalsIgnoreCase("low")) {
							System.out.println("inside low");
							low = low + bucket.getDocCount();
						} else if (computerName.equalsIgnoreCase("medium")) {
							medium = medium + bucket.getDocCount();
						} else if (computerName.equalsIgnoreCase("high")) {
							high = high + bucket.getDocCount();
						} else if (computerName.equalsIgnoreCase("critical")) {
							critical = critical + bucket.getDocCount();
						} else {

						}
						// System.out.println("count incrementation");

					}

				} else {

				}

			}
			JSONObject severity = new JSONObject();

//			severity.put("low", low);
//			severity.put("medium", medium);
//			severity.put("high", high);
//			severity.put("critical", critical);
			long total = low + medium + high + critical;
			severity.put("Risk", total);
			severr.put(severity);

			System.out.println("arr jsonData severity:" + severr);

			// System.out.println(" of sourceip :::");
			// System.out.println("arr of sourceip ::: " + arr);

		} catch (Exception e) {
			e.printStackTrace();
		}
		ElasticConnection.closeconnection();

		// System.out.println("in final_jarray method: " + final_jarray);
		return severr;

	}

	public JSONArray getfootertable(String status, String timerange) throws IOException {

		// System.out.println("inside getfootertable methd::::::::::");
		JSONObject ob = null;
		JSONArray topSrcIP = new JSONArray();
		String LogofSource = null;
		List<String> alleventdata = null;

		JSONArray arr = null;
		try {

			String fieldname2 = "kibana.alert.severity";

			// Build the range query

			RangeQueryBuilder rangeQuery = ElasticConnection.createRangeQuery(timerange);

			JSONArray finalarray = null;

			JSONObject docs = null;

			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();

			if (status.equalsIgnoreCase("all")) {
				boolQuery.must(QueryBuilders.matchAllQuery());

			} else {
				TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status", status);
				boolQuery.must(termsQuery2);
			}

			boolQuery.must(rangeQuery);
			boolQuery.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));
			searchSourceBuilder.query(boolQuery); // Set the combined boolean query as the search source

			TermsAggregationBuilder termsBuilder = AggregationBuilders.terms("group_by_field").field(fieldname2);
			ValueCountAggregationBuilder countBuilder = AggregationBuilders.count("group_count").field(fieldname2);

			termsBuilder.subAggregation(countBuilder);

			searchSourceBuilder.aggregation(termsBuilder);

			searchSourceBuilder.from(0);
			searchSourceBuilder.size(10);

			searchSourceBuilder.trackTotalHits(true);

			SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder,
					ElasticConnection.ALERT_INDEX);

			Map<String, Object> documentFields = null;
			String ip = null;
			String mac = null;
			finalarray = new JSONArray();
			Aggregations aggregations = searchResponse.getAggregations();
			arr = new JSONArray();
			JSONObject object = null;

			if (searchResponse.getHits().getTotalHits().value > 0) {
				SearchHit[] searchHit = searchResponse.getHits().getHits();

				long countfield = 0;
				Terms groupByField = null;

				groupByField = searchResponse.getAggregations().get("group_by_field");

				if (groupByField.getBuckets().size() == 0) {
					docs = new JSONObject();
					arr = new JSONArray();
					docs.put("response", "404");
					docs.put("error", "field not found");
					docs.put("totalHits", "0");

					arr.put(docs);
				}
				if (groupByField != null) {
					for (Terms.Bucket bucket : groupByField.getBuckets()) {
						if (!(bucket.getKey().toString().contains("-"))) {
							object = new JSONObject();
//									object.put("log_" + bucket.getKey().toString(), bucket.getDocCount());
							object.put("name", bucket.getKey().toString());

							object.put("y", bucket.getDocCount());
							topSrcIP.put(object);

							// arr.put(object);
							// finalarray.put(object);
							// System.out.println("json array :::" + finalarray);
						}
					}
				}

			}

			// System.out.println(" of sourceip :::");
			// System.out.println("arr of sourceip ::: " + arr);

		} catch (Exception e) {
			e.printStackTrace();
		}
		JSONObject final_jobj = new JSONObject();

		final_jobj.put("low", topSrcIP);
		JSONArray final_jarray = new JSONArray();
		final_jarray.put(final_jobj);
		ElasticConnection.closeconnection();
		// System.out.println("in final_jarray method: " + final_jarray);
		return final_jarray;

	}

	public JSONArray getSeverityPieChart(String status, String timerange) throws IOException {
		System.out.println("Inside pie chart method");

		JSONArray severr = new JSONArray();

		SearchResponse searchResponse = null;

		try {

			RangeQueryBuilder rangeQuery = ElasticConnection.createRangeQuery(timerange);
			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();

			SearchSourceBuilder searchSourceBuilderCustom = new SearchSourceBuilder();

			TermsAggregationBuilder aggregation = AggregationBuilders.terms("kibana.alert.rule.name_group")
					.field("kibana.alert.severity").size(1000);
			TermsAggregationBuilder aggregationcustom = AggregationBuilders.terms("kibana.alert.rule.name_group")
					.field("kibana.alert.rule.severity").size(1000);

			searchSourceBuilder.aggregation(aggregation);
			searchSourceBuilder.size(0);
			searchSourceBuilder.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));

			BoolQueryBuilder boolQuery1 = QueryBuilders.boolQuery().must(rangeQuery).must(QueryBuilders.matchAllQuery())
					.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));

			searchSourceBuilderCustom.aggregation(aggregationcustom);
			searchSourceBuilderCustom.size(0);
			searchSourceBuilderCustom.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));
//			searchSourceBuilderCustom.query(boolQuery1);

			String[] indices = ElasticConnection.indexExistNames();

			long low = 0;
			long medium = 0;
			long high = 0;

			long critical = 0;
			for (String indexes : indices) {
				System.out.println("inside indices///////");
				if (indexes.equalsIgnoreCase(AppData.ALERT_INDEX)) {
					if (status.equalsIgnoreCase("all")) {
						boolQuery1.must(QueryBuilders.matchAllQuery());

					} else {
						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
								status);
						boolQuery1.must(termsQuery2);
					}

					boolQuery1.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));
					searchSourceBuilder.query(boolQuery1);
					searchResponse = ElasticConnection.searchrequest(searchSourceBuilder, indexes);

				} else {
					if (status.equalsIgnoreCase("all")) {
						boolQuery1.must(QueryBuilders.matchAllQuery());

					} else {
						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
								status);
						boolQuery1.must(termsQuery2);
					}
					searchSourceBuilderCustom.query(boolQuery1);
					searchResponse = ElasticConnection.searchrequest(searchSourceBuilderCustom, indexes);
				}
				if (searchResponse != null && searchResponse.getAggregations() != null) {
					// System.out.println("inside security");

					Terms computerNameTerms = searchResponse.getAggregations().get("kibana.alert.rule.name_group");
					for (Terms.Bucket bucket : computerNameTerms.getBuckets()) {
						String computerName = bucket.getKeyAsString();
						if (computerName.equalsIgnoreCase("low")) {
							System.out.println("inside low");
							low = low + bucket.getDocCount();
						} else if (computerName.equalsIgnoreCase("medium")) {
							medium = medium + bucket.getDocCount();
						} else if (computerName.equalsIgnoreCase("high")) {
							high = high + bucket.getDocCount();
						} else if (computerName.equalsIgnoreCase("critical")) {
							critical = critical + bucket.getDocCount();
						} else {

						}
						// System.out.println("count incrementation");

					}

				} else {

				}

			}
			JSONObject severity = new JSONObject();

			severity.put("low", low);
			severity.put("medium", medium);
			severity.put("high", high);
			severity.put("critical", critical);
			severr.put(severity);

			System.out.println("arr jsonData severity:::::" + severr);

		} catch (Exception e) {
			e.printStackTrace();
		}
		System.out.println("Result json::::" + severr);
		ElasticConnection.closeconnection();

		return severr;

	}

	public JSONArray getFilteredRecordsCount(String status, String timerange) {

		JSONArray severr = new JSONArray();

		SearchResponse searchResponse = null;

		try {

			RangeQueryBuilder rangeQuery = ElasticConnection.createRangeQuery(timerange);
			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();

			SearchSourceBuilder searchSourceBuilderCustom = new SearchSourceBuilder();

//
//           // Create the terms aggregation
			TermsAggregationBuilder aggregation = AggregationBuilders.terms("kibana.alert.rule.name_group")
					.field("kibana.alert.severity").size(1000);
			TermsAggregationBuilder aggregationcustom = AggregationBuilders.terms("kibana.alert.rule.name_group")
					.field("kibana.alert.rule.severity").size(1000);

			// Add the aggregation to the search source builder
			searchSourceBuilder.aggregation(aggregation);
			searchSourceBuilder.size(0);
			searchSourceBuilder.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));

			BoolQueryBuilder boolQuery1 = QueryBuilders.boolQuery().must(rangeQuery).must(QueryBuilders.matchAllQuery())
					.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));
			;
			searchSourceBuilder.query(boolQuery1);

			searchSourceBuilderCustom.aggregation(aggregationcustom);
			searchSourceBuilderCustom.size(0);
			searchSourceBuilderCustom.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));
			searchSourceBuilderCustom.query(boolQuery1);

			// Create the search request
//			String[] indices = { AppData.ALERT_INDEX, AppData.ANTIAPT_INDEX, AppData.CUSTOM_ALERT_INDEX,
//					AppData.EDR_INDEX };
			String[] indices = ElasticConnection.indexExistNames();
//			String[] indices = { ".alerts-security.alerts-default", "alerts_elastic", "elastic_alerts_alertmaster_main_antiapt",
//					"elastic_alerts_main_edr"};

			long low = 0;
			long medium = 0;
			long high = 0;

			long critical = 0;
			for (String indexes : indices) {
				System.out.println("inside indices///////");
				if (indexes.equalsIgnoreCase(AppData.ALERT_INDEX)) {

					searchResponse = ElasticConnection.searchrequest(searchSourceBuilder, indexes);

				} else {
					searchResponse = ElasticConnection.searchrequest(searchSourceBuilderCustom, indexes);
				}
				if (searchResponse != null && searchResponse.getAggregations() != null) {

					// Process the aggregation result
					// System.out.println("inside security");

					Terms computerNameTerms = searchResponse.getAggregations().get("kibana.alert.rule.name_group");
					for (Terms.Bucket bucket : computerNameTerms.getBuckets()) {
						String computerName = bucket.getKeyAsString();
						if (computerName.equalsIgnoreCase("low")) {
							System.out.println("inside low");
							low = low + bucket.getDocCount();
						} else if (computerName.equalsIgnoreCase("medium")) {
							medium = medium + bucket.getDocCount();
						} else if (computerName.equalsIgnoreCase("high")) {
							high = high + bucket.getDocCount();
						} else if (computerName.equalsIgnoreCase("critical")) {
							critical = critical + bucket.getDocCount();
						} else {

						}
						// System.out.println("count incrementation");
//						long eventCount = bucket.getDocCount();
//						hostIpCountMap.put(computerName, eventCount);

//						System.out.println(computerName+":"+eventCount);

					}

				} else {

				}

			}
			JSONObject severity = new JSONObject();

			severity.put("low", low);
			severity.put("medium", medium);
			severity.put("high", high);
			severity.put("critical", critical);
			severr.put(severity);

			System.out.println("arr jsonData severity:" + severr);

			// System.out.println(" of sourceip :::");
			// System.out.println("arr of sourceip ::: " + arr);

		} catch (Exception e) {
			e.printStackTrace();
		}
		ElasticConnection.closeconnection();

		// System.out.println("in final_jarray method: " + final_jarray);
		return severr;

	}

	public JSONArray getListofalertsstatus_bk(String status, String timerange) {
		HashMap<String, Long> hostIpCountMap = new HashMap<>();
		JSONArray arr = new JSONArray();

		try {
			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			RangeQueryBuilder rangeQuery = ElasticConnection.createRangeQuery(timerange);
			// String fieldName = "kibana.alert.rule.name";
			// String aggregationName = fieldName + "_group";
			// You can check the index name and choose the field accordingly

			searchSourceBuilder.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));
			BoolQueryBuilder boolQuery1 = QueryBuilders.boolQuery().must(rangeQuery);
			if (status.equalsIgnoreCase("all")) {
				boolQuery1.must(QueryBuilders.matchAllQuery());

			} else {
				TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status", status);
				boolQuery1.must(termsQuery2);
			}
			TermsAggregationBuilder termsAggregation = null;
			TermsAggregationBuilder severityAggregation = null;
			String[] indices = ElasticConnection.indexExistNames();
			String[] array;
			for (int length = (array = indices).length, j = 0; j < length; ++j) {
				String index2 = array[j];
				if (index2.equalsIgnoreCase(AppData.ALERT_INDEX)) {
					termsAggregation = AggregationBuilders.terms("kibana_alert_rule_name_count" + j)
							.field("kibana.alert.rule.name").size(2000);
					if (status.equalsIgnoreCase("all")) {
						boolQuery1.must(QueryBuilders.matchAllQuery());

					} else {
						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
								status);
						boolQuery1.must(termsQuery2);
					}
					severityAggregation = AggregationBuilders.terms("kibana_alert_severity_count" + j)
							.field("kibana.alert.severity").size(2000);
					boolQuery1.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));
					// searchSourceBuilder.aggregation(termsAggregation.subAggregation(severityAggregation));
					searchSourceBuilder.query(boolQuery1);

				} else {
					termsAggregation = AggregationBuilders.terms("kibana_alert_rule_name_count" + j)
							.field("kibana.alert.rule.name").size(2000);
					if (status.equalsIgnoreCase("all")) {
						boolQuery1.must(QueryBuilders.matchAllQuery());

					} else {
						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
								status);
						boolQuery1.must(termsQuery2);

					}

					severityAggregation = AggregationBuilders.terms("kibana_alert_severity_count" + j)
							.field("kibana.alert.rule.severity").size(2000);
					boolQuery1.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));
					searchSourceBuilder.query(boolQuery1);
				}
				// searchSourceBuilder.aggregation(termsAggregation);
				searchSourceBuilder.aggregation(termsAggregation.subAggregation(severityAggregation));
				SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder, index2);
//
				// String aggregationName = result.getKey();
				// SearchResponse searchResponse = result.getValue();
				// System.out.println("aggregationName:"+aggregationName);
				// System.out.println("searchResponse:"+searchResponse);
				if (searchResponse != null && searchResponse.getAggregations() != null) {
					// Process the aggregation result

					Terms computerNameTerms = searchResponse.getAggregations().get("kibana_alert_rule_name_count" + j);

					for (Terms.Bucket bucket : computerNameTerms.getBuckets()) {
						String computerName = bucket.getKeyAsString();
						long eventCount = bucket.getDocCount();
						Terms severityTerms = bucket.getAggregations().get("kibana_alert_severity_count" + j);

						for (Terms.Bucket severityBucket : severityTerms.getBuckets()) {
							String severity = severityBucket.getKeyAsString(); // Contains severity

							// Combine rule name and severity as needed
							String combinedKey = computerName + "~" + severity;

							// Use the combinedKey as the map key
							hostIpCountMap.put(combinedKey, eventCount);
						}
						// hostIpCountMap.put(computerName, eventCount);
					}
				}
			}
			System.out.println("hostIpCountMap:" + hostIpCountMap);
			Map<String, Long> sortedHostIpCountMap = hostIpCountMap.entrySet().stream()
					.sorted(Map.Entry.<String, Long>comparingByValue().reversed()).limit(2000) // Limit to the top 10
																								// values
					.collect(Collectors.toMap(Map.Entry::getKey, Map.Entry::getValue, (e1, e2) -> e1,
							LinkedHashMap::new));

			System.out.println("sortedHostIpCountMap in all indices: " + sortedHostIpCountMap);
			int distinctcount = sortedHostIpCountMap.size();
			for (Map.Entry<String, Long> entry : sortedHostIpCountMap.entrySet()) {
				String combinedKey = entry.getKey(); // Contains both alertRuleName and indexName
				long count = entry.getValue();

				StringBuilder sb = new StringBuilder();
				String[] s = combinedKey.split("~");
				combinedKey = s[0];
				String severitydata = s[1];
				for (int i = 0; i < combinedKey.length(); i++) {

					if (i > 0 && (i % 25 == 0)) {
						sb.append("<br>");
					}

					sb.append(combinedKey.charAt(i));
				}

				String rulename = sb.toString();
				// System.out.println("In if of all indices");

				if (count > 0) {
					JSONObject object = new JSONObject();

					object.put("name", rulename);
					object.put("y", count);
					if (severitydata.equalsIgnoreCase("low")) {

						object.put("severity",
								"<font color='#607d3b;'>" + capitalizeFirstLetter(severitydata) + "</font>");

					} else if (severitydata.equalsIgnoreCase("medium")) {
						object.put("severity",
								"<font color='#ffb216'>" + capitalizeFirstLetter(severitydata) + "</font>");

//						object.put("rulename","<font color='#ffb216' onclick='viewrulename(\"" + computerName+ "\")'>"+ capitalizeFirstLetter(computerName)+ "</font>");
					}

					else if (severitydata.equalsIgnoreCase("high")) {
						object.put("severity",
								"<font color='#f38701;'>" + capitalizeFirstLetter(severitydata) + "</font>");

//					
//					
					}

					else if (severitydata.equalsIgnoreCase("critical")) {
						object.put("severity",
								"<font color='#a73333;'>" + capitalizeFirstLetter(severitydata) + "</font>");

//					
					}

					// Include both rule and indexName in the onclick attribute
					object.put("onclick",
							"<a href='#' style='color:white;' data-target='#modal-editdevice' data-toggle='modal' "
									+ "onclick='viewrulename(\"" + combinedKey + "\")'>" + rulename + "</a>");

					arr.put(object);
				}
			}

			System.out.println("arr jsonData:" + arr);
		} catch (Exception e) {
			e.printStackTrace();
			System.out.println("Top 10 risk:" + e);
		} finally {
			ElasticConnection.closeconnection();
		}

		return arr;
	}

	public JSONArray getListofalertsstatusExcel(String status, String timerange, String severitylevel) {
		HashMap<String, Long> hostIpCountMap = new HashMap<>();
		JSONArray arr = new JSONArray();

		try {
			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			RangeQueryBuilder rangeQuery = ElasticConnection.createRangeQuery(timerange);
			// String fieldName = "kibana.alert.rule.name";
			// String aggregationName = fieldName + "_group";
			// You can check the index name and choose the field accordingly

			searchSourceBuilder.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));
			BoolQueryBuilder boolQuery1 = QueryBuilders.boolQuery().must(rangeQuery);
			if (status.equalsIgnoreCase("all")) {
				boolQuery1.must(QueryBuilders.matchAllQuery());

			} else {
				TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status", status);
				boolQuery1.must(termsQuery2);
			}
			TermsAggregationBuilder termsAggregation = null;
			TermsAggregationBuilder severityAggregation = null;
			String[] indices = ElasticConnection.indexExistNames();
			String[] array;
			for (int length = (array = indices).length, j = 0; j < length; ++j) {
				String index2 = array[j];
				if (index2.equalsIgnoreCase(AppData.ALERT_INDEX)) {
					termsAggregation = AggregationBuilders.terms("kibana_alert_rule_name_count" + j)
							.field("kibana.alert.rule.name").size(2000);
//					if (status.equalsIgnoreCase("all")) {
//						boolQuery1.must(QueryBuilders.matchAllQuery());
//
//					} else {
//						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
//								status);
//						boolQuery1.must(termsQuery2);
//					}
					if (status.equalsIgnoreCase("all")) {
						boolQuery1.must(QueryBuilders.matchAllQuery());

					} else {
						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
								status);
						boolQuery1.must(termsQuery2);

					}
					severityAggregation = AggregationBuilders.terms("kibana_alert_severity_count" + j)
							.field("kibana.alert.severity").size(2000);
					boolQuery1.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));
					// searchSourceBuilder.aggregation(termsAggregation.subAggregation(severityAggregation));
					searchSourceBuilder.query(boolQuery1);

				} else {
					termsAggregation = AggregationBuilders.terms("kibana_alert_rule_name_count" + j)
							.field("kibana.alert.rule.name").size(2000);
//					if (status.equalsIgnoreCase("all")) {
//						boolQuery1.must(QueryBuilders.matchAllQuery());
//
//					} else {
//						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
//								status);
//						boolQuery1.must(termsQuery2);
//
//					}

					if (status.equalsIgnoreCase("all") && severitylevel.equalsIgnoreCase("all")) {
						boolQuery1.must(QueryBuilders.matchAllQuery());

					} else if (!status.equalsIgnoreCase("all") && severitylevel.equalsIgnoreCase("all")) {
						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
								status);
						boolQuery1.must(termsQuery2);

					} else if (!severitylevel.equalsIgnoreCase("all") && status.equalsIgnoreCase("all")) {
						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.rule.severity",
								severitylevel.toLowerCase());
						boolQuery1.must(termsQuery2);

					} else {
						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
								status);
						TermsQueryBuilder termsQuery = QueryBuilders.termsQuery("kibana.alert.rule.severity",
								severitylevel.toLowerCase());
						boolQuery1.must(termsQuery2);
						boolQuery1.must(termsQuery);
					}
					severityAggregation = AggregationBuilders.terms("kibana_alert_severity_count" + j)
							.field("kibana.alert.rule.severity").size(2000);
//					boolQuery1.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));
					searchSourceBuilder.query(boolQuery1);
				}
				// searchSourceBuilder.aggregation(termsAggregation);
				searchSourceBuilder.aggregation(termsAggregation.subAggregation(severityAggregation));
				SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder, index2);
//
				// String aggregationName = result.getKey();
				// SearchResponse searchResponse = result.getValue();
				// System.out.println("aggregationName:"+aggregationName);
				// System.out.println("searchResponse:"+searchResponse);
//				System.out.println("searchResponse:::::" + searchResponse);
				if (searchResponse != null && searchResponse.getAggregations() != null) {
					// Process the aggregation result

					Terms computerNameTerms = searchResponse.getAggregations().get("kibana_alert_rule_name_count" + j);

					for (Terms.Bucket bucket : computerNameTerms.getBuckets()) {
						String computerName = bucket.getKeyAsString();
						long eventCount = bucket.getDocCount();
						Terms severityTerms = bucket.getAggregations().get("kibana_alert_severity_count" + j);

						for (Terms.Bucket severityBucket : severityTerms.getBuckets()) {
							String severity = severityBucket.getKeyAsString(); // Contains severity

							// Combine rule name and severity as needed
							String combinedKey = computerName + "~" + severity;

							// Use the combinedKey as the map key
							hostIpCountMap.put(combinedKey, eventCount);
						}
						// hostIpCountMap.put(computerName, eventCount);
					}
				}
			}
			System.out.println("hostIpCountMap:" + hostIpCountMap);
			Map<String, Long> sortedHostIpCountMap = hostIpCountMap.entrySet().stream()
					.sorted(Map.Entry.<String, Long>comparingByValue().reversed()).limit(2000) // Limit to the top 10
																								// values
					.collect(Collectors.toMap(Map.Entry::getKey, Map.Entry::getValue, (e1, e2) -> e1,
							LinkedHashMap::new));

			System.out.println("sortedHostIpCountMap in all indices: " + sortedHostIpCountMap);
			int distinctcount = sortedHostIpCountMap.size();
			for (Map.Entry<String, Long> entry : sortedHostIpCountMap.entrySet()) {
				String combinedKey = entry.getKey(); // Contains both alertRuleName and indexName
				long count = entry.getValue();

				StringBuilder sb = new StringBuilder();
				String[] s = combinedKey.split("~");
				combinedKey = s[0];
				String severitydata = s[1];
				for (int i = 0; i < combinedKey.length(); i++) {

					if (i > 0 && (i % 25 == 0)) {
						sb.append("<br>");
					}

					sb.append(combinedKey.charAt(i));
				}

				String rulename = sb.toString();
				// System.out.println("In if of all indices");

				if (count > 0) {
					JSONObject object = new JSONObject();

					object.put("Rulename", combinedKey);

					object.put("Severity", capitalizeFirstLetter(severitydata));
					object.put("Count", count);

					arr.put(object);
				}
			}

			System.out.println("arr jsonData:" + arr);
		} catch (Exception e) {
			e.printStackTrace();
			System.out.println("Top 10 risk:" + e);
		} finally {
			ElasticConnection.closeconnection();
		}

		return arr;
	}
//	public JSONArray Rulelisting(String status, String timerange) {
//
//		JSONArray arr = new JSONArray();
//		ElasticConnection ElasticConnection = new ElasticConnection();
//
//		try {
//
//			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
//
//			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();
//
//			RangeQueryBuilder rangeQuery = ElasticConnection.createRangeQuery(timerange); // End of the current day
////			RangeQueryBuilder rangeQuery = null;
//
////			rangeQuery = QueryBuilders.rangeQuery("@timestamp").gte("now/d").lt("now");
//
//			boolQuery.must(rangeQuery);
//			// boolQuery.must(termsQuery1);
//			boolQuery.must(QueryBuilders.matchAllQuery());
////			searchSourceBuilder.query(boolQuery);
//
//			searchSourceBuilder.sort("@timestamp", SortOrder.DESC);
//			searchSourceBuilder.size(200);
//
//			SearchResponse searchResponse = null;
////			
//			String[] indices = ElasticConnection.indexExistNames();
//			String indexname = "";
//
//			for (String action : indices) {
//				indexname = action;
//				if (indexname.equalsIgnoreCase(AppData.ALERT_INDEX)) {
//					if (status.equalsIgnoreCase("all")) {
//						boolQuery.must(QueryBuilders.matchAllQuery());
////						searchSourceBuilder.query(boolQuery);
//					} else {
//						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
//								status);
//						boolQuery.must(termsQuery2);
//
//					}
//
//				} else {
//					if (status.equalsIgnoreCase("all")) {
//						boolQuery.must(QueryBuilders.matchAllQuery());
////						searchSourceBuilder.query(boolQuery);
//
//					} else {
//						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
//								status);
//						boolQuery.must(termsQuery2);
////						searchSourceBuilder.query(boolQuery);
//					}
//
////					searchSourceBuilder.size(50);
//				}
//
//				searchSourceBuilder.query(boolQuery);
//				searchResponse = ElasticConnection.searchrequest(searchSourceBuilder, action);
//				if (searchResponse != null) {
//					SearchHits hits = searchResponse.getHits();
//
//					for (SearchHit hit : hits.getHits()) {
//
//						JSONObject ob = new JSONObject();
//						String id = hit.getId(); // Get document ID
//						// String indexname=hit.getIndex();
//						// ob.put("type1", "<i class='fa fa-solid fa-expand'></i>");
//
//						ob.put("Type1",
//								"<a href='#' data-toggle='modal' data-target='#actionTakenModel'onclick='viewjsonnnn(\""
//										+ id + "\")'><i class='fa fa-solid fa-expand' style='color:green;'></i></a>");
//						Map<String, Object> sourceAsMap = hit.getSourceAsMap();
//						if (sourceAsMap.get("kibana.alert.reason") == null) {
//							ob.put("alertreason", "NA");
//						} else {
//							ob.put("alertreason", sourceAsMap.get("kibana.alert.reason").toString());
//						}
//
//						String isoInstantString = sourceAsMap.get("@timestamp").toString(); // Example ISO Instant
//
////						Instant instant = Instant.parse(isoInstantString);
////
////						ZoneId indianTimeZone = ZoneId.of("Asia/Kolkata");
////						ZonedDateTime indianTimestamp = instant.atZone(indianTimeZone);
////
////						DateTimeFormatter indianTimestampFormat = DateTimeFormatter
////								.ofPattern("dd-MM-yyyy HH:mm:ss.SSS");
////
////						String indianTimestampString = indianTimestamp.format(indianTimestampFormat);
//						//
//
//						OffsetDateTime offsetDateTime = OffsetDateTime.parse(isoInstantString);
//
//						// Convert to Indian timezone
//						ZonedDateTime indianTimestamp = offsetDateTime.atZoneSameInstant(ZoneId.of("Asia/Kolkata"));
//
//						// Define the format for the Indian timestamp
//						DateTimeFormatter indianTimestampFormat = DateTimeFormatter
//								.ofPattern("dd-MM-yyyy HH:mm:ss.SSS");
//
//						// Format the ZonedDateTime to the Indian timestamp format
//						String indianTimestampString = indianTimestamp.format(indianTimestampFormat);
//
//						// Use 'indianTimestampString' as needed
//						System.out.println("Indian Timestamp: " + indianTimestampString);
//
//						ob.put("DateTime", indianTimestampString);
//
//						if (sourceAsMap.containsKey("kibana.alert.rule.severity")) {
//
//							if (sourceAsMap.get("kibana.alert.rule.severity").toString().equalsIgnoreCase("low")) {
//
//								ob.put("severity",
//										"<font color='#607d3b;'>"
//												+ capitalizeFirstLetter(
//														sourceAsMap.get("kibana.alert.rule.severity").toString())
//												+ "</font>");
//								ob.put("rulename",
//										"<font color='#607d3b'  style='cursor:pointer' onclick='RuleDescription(\""
//												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
//												+ action + "\")'>"
//												+ capitalizeFirstLetter(
//														sourceAsMap.get("kibana.alert.rule.name").toString())
//												+ "</font>");
//
//							} else if (sourceAsMap.get("kibana.alert.rule.severity").toString()
//									.equalsIgnoreCase("medium")) {
//								ob.put("severity",
//										"<font color='#ffb216'>"
//												+ capitalizeFirstLetter(
//														sourceAsMap.get("kibana.alert.rule.severity").toString())
//												+ "</font>");
//								ob.put("rulename",
//										"<font color='#ffb216'  style='cursor:pointer' onclick='RuleDescription(\""
//												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
//												+ action + "\")'>"
//												+ capitalizeFirstLetter(
//														sourceAsMap.get("kibana.alert.rule.name").toString())
//												+ "</font>");
//
//							}
//
//							else if (sourceAsMap.get("kibana.alert.rule.severity").toString()
//									.equalsIgnoreCase("high")) {
//								ob.put("severity",
//										"<font color='#f38701;'>"
//												+ capitalizeFirstLetter(
//														sourceAsMap.get("kibana.alert.rule.severity").toString())
//												+ "</font>");
//								ob.put("rulename",
//										"<font color='#f38701'  style='cursor:pointer' onclick='RuleDescription(\""
//												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
//												+ action + "\")'>"
//												+ capitalizeFirstLetter(
//														sourceAsMap.get("kibana.alert.rule.name").toString())
//												+ "</font>");
//							}
//
//							else if (sourceAsMap.get("kibana.alert.rule.severity").toString()
//									.equalsIgnoreCase("critical")) {
//								ob.put("severity",
//										"<font color='#a73333;'>"
//												+ capitalizeFirstLetter(
//														sourceAsMap.get("kibana.alert.rule.severity").toString())
//												+ "</font>");
//
//								ob.put("rulename",
//										"<font color='#a73333'  style='cursor:pointer' onclick='RuleDescription(\""
//												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
//												+ action + "\")'>"
//												+ capitalizeFirstLetter(
//														sourceAsMap.get("kibana.alert.rule.name").toString())
//												+ "</font>");
////							
//							}
//
//						}
//						ob.put("id", id);
//
////						ob.put("type", "alert");
//
//						if (sourceAsMap.containsKey("kibana.alert.risk_score")) {
//
//							ob.put("Action",
//									"<a href='#'onclick='RuleDescription1(\""
//											+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
//											+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
//											+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.risk_score").toString()
//											+ "\"" + ",\"" + id + "\"" + ",\""
//											+ escapeJavaScriptString(sourceAsMap.get("kibana.alert.reason").toString())
//											+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.workflow_status").toString()
//											+ "\"" + ",\"" + hit.getIndex().toString() + "\")'" + ">"
//											+ "<i class='fa fa-solid fa-expand'></i></a>");
//							// System.out.println("escape character ::"+escapeJavaScriptString(
//							// sourceAsMap.get("kibana.alert.reason").toString()));
//							ob.put("Risk", sourceAsMap.get("kibana.alert.risk_score").toString());
//						} else if (sourceAsMap.containsKey("kibana.alert.rule.risk_score")) {
//							// String score = "NA";
//
//							ob.put("Action",
//									"<a href='#'onclick='RuleDescription1(\""
//											+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
//											+ capitalizeFirstLetter(
//													sourceAsMap.get("kibana.alert.rule.severity").toString())
//											+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.rule.risk_score").toString()
//											+ "\"" + ",\"" + id + "\"" + ",\""
//											+ escapeJavaScriptString(sourceAsMap.get("kibana.alert.reason").toString())
//											+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.workflow_status") + "\",\""
//											+ hit.getIndex().toString() + "\")'" + ">"
//											+ "<i class='fa fa-solid fa-expand'></i></a>");
//							// System.out.println("escape character ::"+escapeJavaScriptString(
//							// sourceAsMap.get("kibana.alert.reason").toString()));
//							ob.put("Risk", sourceAsMap.get("kibana.alert.rule.risk_score").toString());
//						} else {
//							String score = "NA";
//
//							ob.put("Action",
//									"<a href='#'onclick='RuleDescription1(\""
//											+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
//											+ capitalizeFirstLetter(
//													sourceAsMap.get("kibana.alert.rule.severity").toString())
//											+ "\"" + ",\"" + score + "\"" + ",\"" + id + "\"" + ",\""
//											+ escapeJavaScriptString(sourceAsMap.get("kibana.alert.reason").toString())
//											+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.workflow_status") + "\",\""
//											+ hit.getIndex().toString() + "\")'" + ">"
//											+ "<i class='fa fa-solid fa-expand'></i></a>");
//							// System.out.println("escape character ::"+escapeJavaScriptString(
//							// sourceAsMap.get("kibana.alert.reason").toString()));
//							ob.put("Risk", "NA");
//						}
//
//						if (sourceAsMap.containsKey("ip_ADDRESS")) {
//
//							ob.put("Hostip", sourceAsMap.get("ip_ADDRESS").toString());
//						} else if (sourceAsMap.containsKey("sourceip")) {
//							ob.put("Hostip", sourceAsMap.get("sourceip").toString());
//						} else {
//
////							System.out.println("source" + sourceAsMap);
//						
//							if (sourceAsMap.get("host") == null) {
//								ob.put("Hostip", "NA");
//							} else {
//
//								Map<Object, Object> host = (Map<Object, Object>) sourceAsMap.get("host");
//								String hostname = host.get("ip").toString();
//
//								ob.put("Hostip", hostname);
//							}
//
//						}
//
//						if (sourceAsMap.containsKey("kibana.alert.status")) {
//
//							// System.out.println("inside alert status");
////						System.out.println("status"+sourceAsMap.get("kibana.alert.status").toString());
//							ob.put("status", sourceAsMap.get("kibana.alert.status").toString());
//						} else {
//
//							ob.put("status", "open");
//						}
//						if (sourceAsMap.containsKey("kibana.alert.workflow_status")) {
//							// System.out.println("inside workflow status");
//							// System.out.println("status" +
//							// sourceAsMap.get("kibana.alert.workflow_status").toString());
//							ob.put("status", sourceAsMap.get("kibana.alert.workflow_status").toString());
//						} else {
//							ob.put("status", "open");
//						}
//
//						if (sourceAsMap.containsKey("message")) {
//							ob.put("Message", sourceAsMap.get("message").toString().replaceAll("\\s+", " ")
//									.replaceAll("(.{100})", "$1\n"));
//						} else {
//							ob.put("Message", "NA");
//						}
//
//						arr.put(ob);
//					}
//
//				}
//
//			}
////			System.out.println("Array of list :"+arr);
//			// System.out.println("json allindices finalllll>>>>>>>>>>>>>>" + arr);
//
//		} catch (Exception e) {
//			e.printStackTrace();
//		}
//		ElasticConnection.closeconnection();
//		return arr;
//
//	}

	public JSONArray Rulelisting_bkold(String status, String timerange) {

		System.out.println("inside alert dashboard listing:::::");

		JSONArray arr = new JSONArray();
		ElasticConnection ElasticConnection = new ElasticConnection();

		try {

			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();

			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();

			RangeQueryBuilder rangeQuery = ElasticConnection.createRangeQuery(timerange); // End of the current day
//			RangeQueryBuilder rangeQuery = null;

//			rangeQuery = QueryBuilders.rangeQuery("@timestamp").gte("now/d").lt("now");

			boolQuery.must(rangeQuery);
			// boolQuery.must(termsQuery1);
			boolQuery.must(QueryBuilders.matchAllQuery());
//			searchSourceBuilder.query(boolQuery);

			searchSourceBuilder.sort("@timestamp", SortOrder.DESC);
//			searchSourceBuilder.size(200);
			searchSourceBuilder.size(200);

			SearchResponse searchResponse = null;
//			
			String[] indices = ElasticConnection.indexExistNames();
			String indexname = "";

			for (String action : indices) {
				indexname = action;
				if (indexname.equalsIgnoreCase(AppData.ALERT_INDEX)) {
					if (status.equalsIgnoreCase("all")) {
						boolQuery.must(QueryBuilders.matchAllQuery());

//						searchSourceBuilder.query(boolQuery);
					} else {
						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
								status);
						boolQuery.must(termsQuery2);

					}
					boolQuery.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));

				} else {
					if (status.equalsIgnoreCase("all")) {
						boolQuery.must(QueryBuilders.matchAllQuery());
//						searchSourceBuilder.query(boolQuery);

					} else {
						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
								status);
						boolQuery.must(termsQuery2);
//						searchSourceBuilder.query(boolQuery);
					}

//					searchSourceBuilder.size(50);
				}

				searchSourceBuilder.query(boolQuery);

				searchResponse = ElasticConnection.searchrequest(searchSourceBuilder, action);
				if (searchResponse != null) {
					SearchHits hits = searchResponse.getHits();

					for (SearchHit hit : hits.getHits()) {

						JSONObject ob = new JSONObject();
						String id = hit.getId(); // Get document ID
						// String indexname=hit.getIndex();
						// ob.put("type1", "<i class='fa fa-solid fa-expand'></i>");

						ob.put("Type1",
								"<a href='#' data-toggle='modal' data-target='#actionTakenModel'onclick='viewjsonnnn(\""
										+ id + "\")'><i class='fa fa-solid fa-expand' style='color:green;'></i></a>");
						Map<String, Object> sourceAsMap = hit.getSourceAsMap();
						if (sourceAsMap.get("kibana.alert.reason") == null) {
							ob.put("alertreason", "NA");
						} else {
							ob.put("alertreason", sourceAsMap.get("kibana.alert.reason").toString());
						}

						String isoInstantString = sourceAsMap.get("@timestamp").toString(); // Example ISO Instant
						Instant instant = Instant.parse(isoInstantString);

						ZoneId indianTimeZone = ZoneId.of("Asia/Kolkata");
						ZonedDateTime indianTimestamp = instant.atZone(indianTimeZone);

						DateTimeFormatter indianTimestampFormat = DateTimeFormatter
								.ofPattern("dd-MM-yyyy HH:mm:ss.SSS");

						String indianTimestampString = indianTimestamp.format(indianTimestampFormat);
						//
						ob.put("DateTime", indianTimestampString);

						if (sourceAsMap.containsKey("kibana.alert.rule.severity")) {

							if (sourceAsMap.get("kibana.alert.rule.severity").toString().equalsIgnoreCase("low")) {

								ob.put("severity",
										"<font color='#607d3b;'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.severity").toString())
												+ "</font>");

//								ob.put("rulename", "<a color='#607d3b;' onclick='viewrulename11(\""
//										+ escapeForJavaScript(sourceAsMap.get("kibana.alert.rule.name")) + "\",\""
//										+ escapeForJavaScript(id) + "\")>"
//										+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.rule.name").toString())
//										+ "</a>");
								ob.put("rulename",
										"<font color='#607d3b'  style='cursor:pointer' onclick='viewrulename11(\""
												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\"" + id
												+ "\")'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.name").toString())
												+ "</font>");

							} else if (sourceAsMap.get("kibana.alert.rule.severity").toString()
									.equalsIgnoreCase("medium")) {
								ob.put("severity",
										"<font color='#ffb216;'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.severity").toString())
												+ "</font>");
								ob.put("rulename",
										"<font color='#ffb216'  style='cursor:pointer' onclick='viewrulename11(\""
												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\"" + id
												+ "\")'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.name").toString())
												+ "</font>");

//								ob.put("rulename", "<a color='#ffb216;' onclick='viewrulename11(\""
//										+ escapeForJavaScript(sourceAsMap.get("kibana.alert.rule.name")) + "\",\""
//										+ escapeForJavaScript(id) + "\")>"
//										+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.rule.name").toString())
//										+ "</a>");

							}

							else if (sourceAsMap.get("kibana.alert.rule.severity").toString()
									.equalsIgnoreCase("high")) {
								ob.put("severity",
										"<font color='#f38701;'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.severity").toString())
												+ "</font>");

//								ob.put("rulename", "<a color='#f38701;' onclick='viewrulename11(\""
//										+ escapeForJavaScript(sourceAsMap.get("kibana.alert.rule.name")) + "\",\""
//										+ escapeForJavaScript(id) + "\")>"
//										+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.rule.name").toString())
//										+ "</a>");
								ob.put("rulename",
										"<font color='#f38701;'  style='cursor:pointer' onclick='viewrulename11(\""
												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\"" + id
												+ "\")'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.name").toString())
												+ "</font>");

//								ob.put("rulename",
//										"<font color='#f38701;' onclick='viewrulename11(\""
//												+ escapeForJavaScript(sourceAsMap.get("kibana.alert.rule.name"))
//												+ "\",\"" + escapeForJavaScript(id) + "\")>"
//												+ capitalizeFirstLetter(
//														sourceAsMap.get("kibana.alert.rule.name").toString())
//												+ "</font>");
							}

							else if (sourceAsMap.get("kibana.alert.rule.severity").toString()
									.equalsIgnoreCase("critical")) {
								ob.put("severity",
										"<font color='#a73333;'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.severity").toString())
												+ "</font>");

//								ob.put("rulename",
//										"<a color='#a73333'  style='cursor:pointer' onclick='RuleDescription(\""
//												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
//												+ action + "\")'>" + capitalizeFirstLetter(
//														sourceAsMap.get("kibana.alert.rule.name").toString())
//												+ "</a>");
//							
								ob.put("rulename",
										"<font color='#a73333;'  style='cursor:pointer' onclick='viewrulename11(\""
												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\"" + id
												+ "\")'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.name").toString())
												+ "</font>");
							}

						}
						ob.put("id", id);

//						ob.put("type", "alert");

						if (sourceAsMap.containsKey("kibana.alert.risk_score")) {

							ob.put("Action",
									"<a href='#'onclick='RuleDescription1(\""
											+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
											+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
											+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.risk_score").toString()
											+ "\"" + ",\"" + id + "\"" + ",\""
											+ escapeJavaScriptString(sourceAsMap.get("kibana.alert.reason").toString())
											+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.workflow_status").toString()
											+ "\"" + ",\"" + hit.getIndex().toString() + "\")'" + ">"
											+ "<i class='fa fa-solid fa-expand'></i></a>");
							// System.out.println("escape character ::"+escapeJavaScriptString(
							// sourceAsMap.get("kibana.alert.reason").toString()));
							ob.put("Risk", sourceAsMap.get("kibana.alert.risk_score").toString());
						} else if (sourceAsMap.containsKey("kibana.alert.rule.risk_score")) {
							// String score = "NA";

							ob.put("Action",
									"<a href='#'onclick='RuleDescription1(\""
											+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
											+ capitalizeFirstLetter(
													sourceAsMap.get("kibana.alert.rule.severity").toString())
											+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.rule.risk_score").toString()
											+ "\"" + ",\"" + id + "\"" + ",\""
											+ escapeJavaScriptString(sourceAsMap.get("kibana.alert.reason").toString())
											+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.workflow_status") + "\",\""
											+ hit.getIndex().toString() + "\")'" + ">"
											+ "<i class='fa fa-solid fa-expand'></i></a>");
							// System.out.println("escape character ::"+escapeJavaScriptString(
							// sourceAsMap.get("kibana.alert.reason").toString()));
							ob.put("Risk", sourceAsMap.get("kibana.alert.rule.risk_score").toString());
						} else {
							String score = "NA";
							String severity = "NA";
							if (sourceAsMap.containsKey("kibana.alert.rule.severity")) {
								severity = sourceAsMap.get("kibana.alert.rule.severity").toString();
							}

							else {
								if (sourceAsMap.containsKey("kibana.alert.severity")) {
									severity = sourceAsMap.get("kibana.alert.severity").toString();
								}

							}

							ob.put("Action", "<a href='#'onclick='RuleDescription1(\""
									+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
									+ capitalizeFirstLetter(severity) + "\"" + ",\"" + score + "\"" + ",\"" + id + "\""
									+ ",\"" + escapeJavaScriptString(sourceAsMap.get("kibana.alert.reason").toString())
									+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.workflow_status") + "\",\""
									+ hit.getIndex().toString() + "\")'" + ">"
									+ "<i class='fa fa-solid fa-expand'></i></a>");
							// System.out.println("escape character ::"+escapeJavaScriptString(
							// sourceAsMap.get("kibana.alert.reason").toString()));

							ob.put("Risk", "NA");
							if (sourceAsMap.containsKey("kibana.alert.rule.severity")) {
								if (sourceAsMap.get("kibana.alert.rule.severity").toString().equalsIgnoreCase("high")) {
									ob.put("Risk", "73");

								}
							}
							if (sourceAsMap.containsKey("kibana.alert.severity")) {
								if (sourceAsMap.get("kibana.alert.severity").toString().equalsIgnoreCase("high")) {
									ob.put("Risk", "73");

								}
							}

						}

						if (sourceAsMap.containsKey("kibana.alert.severity")) {

							if (sourceAsMap.get("kibana.alert.severity").toString().equalsIgnoreCase("low")) {

								ob.put("severity",
										"<font color='#607d3b;'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.severity").toString())
												+ "</font>");

//								ob.put("rulename", "<a color='#607d3b;' onclick='viewrulename11(\""
//										+ escapeForJavaScript(sourceAsMap.get("kibana.alert.rule.name")) + "\",\""
//										+ escapeForJavaScript(id) + "\")>"
//										+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.rule.name").toString())
//										+ "</a>");
								ob.put("rulename",
										"<font color='#607d3b'  style='cursor:pointer' onclick='viewrulename11(\""
												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\"" + id
												+ "\")'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.name").toString())
												+ "</font>");

							} else if (sourceAsMap.get("kibana.alert.severity").toString().equalsIgnoreCase("medium")) {
								ob.put("severity",
										"<font color='#ffb216;'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.severity").toString())
												+ "</font>");
								ob.put("rulename",
										"<font color='#ffb216'  style='cursor:pointer' onclick='viewrulename11(\""
												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\"" + id
												+ "\")'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.name").toString())
												+ "</font>");

//								ob.put("rulename", "<a color='#ffb216;' onclick='viewrulename11(\""
//										+ escapeForJavaScript(sourceAsMap.get("kibana.alert.rule.name")) + "\",\""
//										+ escapeForJavaScript(id) + "\")>"
//										+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.rule.name").toString())
//										+ "</a>");

							}

							else if (sourceAsMap.get("kibana.alert.severity").toString().equalsIgnoreCase("high")) {
								ob.put("severity",
										"<font color='#f38701;'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.severity").toString())
												+ "</font>");

//								ob.put("rulename", "<a color='#f38701;' onclick='viewrulename11(\""
//										+ escapeForJavaScript(sourceAsMap.get("kibana.alert.rule.name")) + "\",\""
//										+ escapeForJavaScript(id) + "\")>"
//										+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.rule.name").toString())
//										+ "</a>");
								ob.put("rulename",
										"<font color='#f38701;'  style='cursor:pointer' onclick='viewrulename11(\""
												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\"" + id
												+ "\")'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.name").toString())
												+ "</font>");

//								ob.put("rulename",
//										"<font color='#f38701;' onclick='viewrulename11(\""
//												+ escapeForJavaScript(sourceAsMap.get("kibana.alert.rule.name"))
//												+ "\",\"" + escapeForJavaScript(id) + "\")>"
//												+ capitalizeFirstLetter(
//														sourceAsMap.get("kibana.alert.rule.name").toString())
//												+ "</font>");
							}

							else if (sourceAsMap.get("kibana.alert.severity").toString().equalsIgnoreCase("critical")) {
								ob.put("severity",
										"<font color='#a73333;'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.severity").toString())
												+ "</font>");

//								ob.put("rulename",
//										"<a color='#a73333'  style='cursor:pointer' onclick='RuleDescription(\""
//												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
//												+ action + "\")'>" + capitalizeFirstLetter(
//														sourceAsMap.get("kibana.alert.rule.name").toString())
//												+ "</a>");
//							
								ob.put("rulename",
										"<font color='#a73333;'  style='cursor:pointer' onclick='viewrulename11(\""
												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\"" + id
												+ "\")'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.name").toString())
												+ "</font>");
							}

						}

						if (sourceAsMap.containsKey("ip_ADDRESS")) {

							ob.put("Hostip", sourceAsMap.get("ip_ADDRESS").toString());
						} else if (sourceAsMap.containsKey("sourceip")) {
							ob.put("Hostip", sourceAsMap.get("sourceip").toString());
						} else {

//							System.out.println("source" + sourceAsMap);

							if (sourceAsMap.containsKey("host") == false) {
								System.out.println("inside host not found block alert dashboard");
								if (sourceAsMap.containsKey("logger_ip")) {
									String loggerIp = sourceAsMap.get("logger_ip").toString();
									String loggerIpWithoutBrackets = loggerIp.replace("[", "").replace("]", "");
									ob.put("Hostip", loggerIpWithoutBrackets);
								} else {
									ob.put("Hostip", "NA");
								}
							} else {

								if (sourceAsMap.containsKey("host")) {

									Map<Object, Object> host1 = (Map<Object, Object>) sourceAsMap.get("host");

									if (host1 == null) {
										ob.put("Hostip", "NA");
									}
									if (sourceAsMap.containsKey("host")) {

										Map<Object, Object> host = (Map<Object, Object>) sourceAsMap.get("host");

										if (host == null) {
											ob.put("Hostip", "NA");
										} else {
											if (host.containsKey("hostname")) {
												String hostname = host.get("hostname").toString();
												ob.put("Hostip", hostname.replace("[", "").replace("]", ""));

											} else if (host.containsKey("ip")) {

												String hostname = host.get("ip").toString();
												ob.put("Hostip", hostname.replace("[", "").replace("]", ""));

											} else {

												ob.put("Hostip", "NA");
											}

										}
									}
								} else {
									ob.put("Hostip", "NA");
								}

							}

						}

						if (sourceAsMap.containsKey("kibana.alert.status")) {

							// System.out.println("inside alert status");
//						System.out.println("status"+sourceAsMap.get("kibana.alert.status").toString());
							ob.put("status", sourceAsMap.get("kibana.alert.status").toString());
						} else {

							ob.put("status", "open");
						}
						if (sourceAsMap.containsKey("kibana.alert.workflow_status")) {
							// System.out.println("inside workflow status");
							// System.out.println("status" +
							// sourceAsMap.get("kibana.alert.workflow_status").toString());
							ob.put("status", sourceAsMap.get("kibana.alert.workflow_status").toString());
						} else {
							ob.put("status", "open");
						}

						if (sourceAsMap.containsKey("message")) {
							ob.put("Message", sourceAsMap.get("message").toString().replaceAll("\\s+", " ")
									.replaceAll("(.{100})", "$1\n"));
						} else {
							ob.put("Message", "NA");
						}

						arr.put(ob);
					}

				}

			}
//			System.out.println("Array of list :" + arr);
			// System.out.println("json allindices finalllll>>>>>>>>>>>>>>" + arr);

		} catch (Exception e) {
			e.printStackTrace();
		}
		ElasticConnection.closeconnection();
		return arr;

	}

	public JSONArray Rulelistingbk(String status, String timerange) {

		JSONArray arr2 = null;
		System.out.println("inside rulisting methd::::::::::");

		JSONArray arr = new JSONArray();
//	        String topLogSoruce = null;
		String LogofSource = null;
		List<String> alleventdata = null;
		try {
			SearchSourceBuilder searchSourceBuilderBystatus = new SearchSourceBuilder();
			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();
			if (status.equalsIgnoreCase("all")) {
				boolQuery.must(QueryBuilders.matchAllQuery());
			} else {
				TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status", status);
				boolQuery.must(termsQuery2);
			}

			// Apply the RangeQueryBuilder to filter by timestamp within a specified date
			// range

			// Create a range query to match events between the specified hours

			RangeQueryBuilder rangeQuery = ElasticConnection.createRangeQuery(timerange);
			boolQuery.must(rangeQuery);
			// boolQuery.must(termsQuery1);

			searchSourceBuilderBystatus.query(boolQuery);

			searchSourceBuilderBystatus.sort("@timestamp", SortOrder.DESC);
			searchSourceBuilderBystatus.size(200);

			searchSourceBuilderBystatus.trackTotalHits(true);
			SearchResponse searchResponseBystatus = ElasticConnection.searchrequest(searchSourceBuilderBystatus,
					ElasticConnection.ALERT_INDEX);
			System.out.println("status:" + searchResponseBystatus.getHits().getTotalHits().value);

			System.out.println("status open");

			// Build the range query

			// searchRequest.source(searchSourceBuilder);

			if (searchResponseBystatus != null) {
				if (searchResponseBystatus.getHits().getTotalHits().value > 0) {

					SearchHit[] hits = searchResponseBystatus.getHits().getHits();

					for (SearchHit hit : hits) {

						JSONObject ob = new JSONObject();
						String id = hit.getId();

						Map<String, Object> sourceAsMap = hit.getSourceAsMap();

						ob.put("Action",
								"<a href='#'onclick='RuleDescription1(\""
										+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
										+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
										+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.risk_score").toString() + "\""
										+ ",\"" + id + "\"" + ",\"" + sourceAsMap.get("kibana.alert.reason").toString()
										+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.workflow_status").toString()
										+ "\",\"" + hit.getIndex().toString() + "\")'" + ">"
										+ "<i class='fa fa-solid fa-expand'></i></a>");

						ob.put("Reason", sourceAsMap.get("kibana.alert.reason").toString());
						ob.put("Type1",
								"<a href='#' data-toggle='modal' data-target='#actionTakenModel'onclick='viewjsonnnn(\""
										+ id + "\")'><i  style='color:green;' class='fa fa-solid fa-expand'></i></a>");

						// ob.put("datetime", sourceAsMap.get("@timestamp").toString());
						String isoInstantString = sourceAsMap.get("@timestamp").toString(); // Example ISO Instant

						// Parse the ISO Instant string into an Instant object
//						Instant instant = Instant.parse(isoInstantString);
//
//						// Convert the Instant to the Indian timestamp format
//						ZoneId indianTimeZone = ZoneId.of("Asia/Kolkata");
//						ZonedDateTime indianTimestamp = instant.atZone(indianTimeZone);
//
//						// Define the format for the Indian timestamp
//						DateTimeFormatter indianTimestampFormat = DateTimeFormatter
//								.ofPattern("dd-MM-yyyy HH:mm:ss.SSS");
//
//						// Format the ZonedDateTime to the Indian timestamp format
//						String indianTimestampString = indianTimestamp.format(indianTimestampFormat);

						// System.out.println("Indian Timestamp: " + indianTimestampString);

						OffsetDateTime offsetDateTime = OffsetDateTime.parse(isoInstantString);

						// Convert to Indian timezone
						ZonedDateTime indianTimestamp = offsetDateTime.atZoneSameInstant(ZoneId.of("Asia/Kolkata"));

						// Define the format for the Indian timestamp
						DateTimeFormatter indianTimestampFormat = DateTimeFormatter
								.ofPattern("dd-MM-yyyy HH:mm:ss.SSS");

						// Format the ZonedDateTime to the Indian timestamp format
						String indianTimestampString = indianTimestamp.format(indianTimestampFormat);

						// Use 'indianTimestampString' as needed
						System.out.println("Indian Timestamp: " + indianTimestampString);
						ob.put("Timestamp", indianTimestampString);
						ob.put("Rule",
								"<a href='#'style='cursor:pointer;color:white;'onclick='RuleDescription(\""
										+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\")'>"
										+ sourceAsMap.get("kibana.alert.rule.name").toString() + "</a>");

						// low=color:#607d3b;' high=color:#f38701 critical=color:#a73333; meduim
						// olor:#ffb216;
						if (sourceAsMap.get("kibana.alert.severity").toString().equalsIgnoreCase("low")) {

							ob.put("Severity",
									"<font color='#607d3b;'>"
											+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
											+ "</font>");
						} else if (sourceAsMap.get("kibana.alert.severity").toString().equalsIgnoreCase("medium")) {
							ob.put("Severity",
									"<font color='#ffb216'>"
											+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
											+ "</font>");
						}

						else if (sourceAsMap.get("kibana.alert.severity").toString().equalsIgnoreCase("high")) {
							ob.put("Severity",
									"<font color='#f38701;'>"
											+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
											+ "</font>");
						}

						else if (sourceAsMap.get("kibana.alert.severity").toString().equalsIgnoreCase("critical")) {
							ob.put("Severity",
									"<font color='#a73333;'>"
											+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
											+ "</font>");
						}

						int objectrisk = (int) sourceAsMap.get("kibana.alert.risk_score");
						// System.out.println("objectrisk:"+objectrisk);
						ob.put("Risk", objectrisk);

						if (sourceAsMap.containsKey("host")) {
							Map<Object, Object> objectip = (Map<Object, Object>) sourceAsMap.get("host");

							Object ipObject = objectip.get("ip");
							String ipV4 = "NA";
							if (ipObject != null) {
								// System.out.println("[INFO] NOT NULL []" + ipObject);
								if (ipObject instanceof JSONArray) {

									// System.out.println("[INFO] String []" + ipObject);

									for (Object str : (JSONArray) ipObject) {
										// System.out.println("" + str);

										InetAddress address = InetAddress.getByName((String) str);

										if (address instanceof Inet4Address) {
											ipV4 = (String) str;
											// your IP is IPv4
										} else if (address instanceof Inet6Address) {
											// ipv6 = (String) str;
											// your IP is IPv6
										}

									}
								} else if (ipObject instanceof String[]) {

									// System.out.println("--->" + ipObject);
									for (String str : (String[]) ipObject) {
										System.out.println("" + str);

										InetAddress address = InetAddress.getByName((String) str);

										if (address instanceof Inet4Address) {
											ipV4 = (String) str;
											// your IP is IPv4
										} else if (address instanceof Inet6Address) {
											// ipv6 = (String) str;
											// your IP is IPv6
										}
									}
								} else if (ipObject instanceof ArrayList) {

									for (String str : (ArrayList<String>) ipObject) {
										// System.out.println("" + str);

										InetAddress address = InetAddress.getByName((String) str);

										if (address instanceof Inet4Address) {
											ipV4 = (String) str;
											// your IP is IPv4
										} else if (address instanceof Inet6Address) {
											// ipv6 = (String) str;
											// your IP is IPv6
										}

									}

								} else {

									ipV4 = (String) ipObject;
								}

								ob.put("Hostip", ipV4);
							} else {

								if (objectip.containsKey("hostname")) {

									ob.put("Hostip", objectip.get("hostname"));
								} else {
									ob.put("Hostip", "NA");
								}
								System.out.println("[INFO] String []" + ob);

							}

						} else {
							ob.put("Hostip", "NA");
						}
						if (sourceAsMap.containsKey("message")) {
							// ob.put("Message", sourceAsMap.get("message"));
							ob.put("Message", sourceAsMap.get("message").toString().replaceAll("\\s+", " ")
									.replaceAll("(.{100})", "$1\n"));
						} else {
							ob.put("Message", "NA");
						}
						arr.put(ob);
						// alleventdata.add(hit.getSourceAsString());

					}

				}
			}
		} catch (Exception e) {
			e.printStackTrace();
		}
		ElasticConnection.closeconnection();
		// System.out.println("viewAllEventListing42 alert:" + arr);
		return arr;
	}

	public String ChangeStatus_bk(String status, String id) {

		String result = "";
		SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();

		try {
			// Define the updated content here
			System.out.println("id:" + id);
			String updatedDocumentJson = "{ \"kibana.alert.workflow_status\": \"" + status + "\" }";

			UpdateRequest updateRequest = new UpdateRequest(ElasticConnection.ALERT_INDEX, id).doc(updatedDocumentJson,
					XContentType.JSON);
			UpdateResponse updateResponse = null;
			// Execute the update request
			try {
				updateResponse = ElasticConnection.getConnection().update(updateRequest, RequestOptions.DEFAULT);

			} catch (Exception e) {
				System.out.println("Exception in updates status:" + e);
				e.printStackTrace();

				// Handle the exception with the desired condition
				System.err.println("An exception occurred with RestStatus.OK: " + e.getMessage());
				result = "success";

			}

//	            RestStatus status1 = updateResponse.status();
//	            
//	            if (status1 == RestStatus.OK) {
//	                System.out.println("Document updated successfully: " + id);
//	            } else if (status1 == RestStatus.NOT_FOUND) {
//	                System.err.println("Document not found: " + id);
//	            } else {
//	                System.err.println("Failed to update document: " + id + ". Status: " + status1);
//	            }
		} catch (ElasticsearchStatusException e) {
			if (e.getMessage().contains("document_missing_exception")) {
				System.err.println("Document not found: " + id);
			} else {
				// Handle other Elasticsearch exceptions
				e.printStackTrace();
			}

		}
		return result;
	}

	public String ChangeStatus(String status, String id, String indexname) {

		String result = "";
		SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();

		try {
			// Define the updated content here
			System.out.println("id:" + id);
			String updatedDocumentJson = "";

			updatedDocumentJson = "{ \"kibana.alert.workflow_status\": \"" + status + "\" }";

			UpdateResponse updateResponse = null;
			UpdateRequest updateRequest = new UpdateRequest(indexname, id).doc(updatedDocumentJson, XContentType.JSON);
			// Execute the update request
			try {
				updateResponse = ElasticConnection.getConnection().update(updateRequest, RequestOptions.DEFAULT);

			} catch (Exception e) {
				System.out.println("Exception in updates status:" + e);
				e.printStackTrace();

				// Handle the exception with the desired condition
				System.err.println("An exception occurred with RestStatus.OK: " + e.getMessage());
				result = "success";

			}

//	            RestStatus status1 = updateResponse.status();
//	            
//	            if (status1 == RestStatus.OK) {
//	                System.out.println("Document updated successfully: " + id);
//	            } else if (status1 == RestStatus.NOT_FOUND) {
//	                System.err.println("Document not found: " + id);
//	            } else {
//	                System.err.println("Failed to update document: " + id + ". Status: " + status1);
//	            }
		} catch (ElasticsearchStatusException e) {
			if (e.getMessage().contains("document_missing_exception")) {
				System.err.println("Document not found: " + id);
			} else {
				// Handle other Elasticsearch exceptions
				e.printStackTrace();
			}

		}
		return result;
	}

	public JSONArray distinctalert(String status, String timerange) {

		JSONArray arr = null;
		org.json.JSONObject ob = null;

		List<String> alleventdata = null;
		try {

			SearchSourceBuilder sourceBuilder = new SearchSourceBuilder();
			SearchSourceBuilder searchSourceBuilderBystatus = new SearchSourceBuilder();
			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();

			if (status.equalsIgnoreCase("all")) {
				boolQuery.must(QueryBuilders.matchAllQuery());

			} else {
				TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status", status);
				boolQuery.must(termsQuery2);
			}
			TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status", "open");
			searchSourceBuilderBystatus
					.aggregation(AggregationBuilders.terms("distinct_values").field("kibana.alert.severity"));

			// Apply the RangeQueryBuilder to filter by timestamp within a specified date
			// range
			// Create a range query to match events between the specified hours

			RangeQueryBuilder rangeQuery = ElasticConnection.createRangeQuery(timerange);
			boolQuery.must(rangeQuery);
			// boolQuery.must(termsQuery1);
			boolQuery.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));
			searchSourceBuilderBystatus.query(boolQuery);

			searchSourceBuilderBystatus.sort("@timestamp", SortOrder.DESC);
			searchSourceBuilderBystatus.size(200);

			searchSourceBuilderBystatus.trackTotalHits(true);
			SearchResponse searchResponseBystatus = ElasticConnection.searchrequest(searchSourceBuilderBystatus,
					ElasticConnection.ALERT_INDEX);
			Terms distinctValues = searchResponseBystatus.getAggregations().get("distinct_values");
			System.out.println("status distinct:" + distinctValues.getBuckets());

			// Iterate over the distinct values
			long sum = 0;
			arr = new JSONArray();
			for (Terms.Bucket bucket : distinctValues.getBuckets()) {
				ob = new org.json.JSONObject();
				sum += bucket.getDocCount();
				// System.out.println("inside..........");
//					        	ob.put("distinct_values",sum);
//					            String distinctValue = ;
//					            long docCount = bucket.getDocCount();
//					            System.out.println("Distinct Value: " + distinctValue );

			}
			arr.put(sum);
			System.out.println("sum of count:::::" + sum);

			// sourceBuilder.aggregation(AggregationBuilders.terms("distinct_values").field("kibana.alert.severity"));

			// RangeQueryBuilder rangeQuery =
			// QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");

			// Build the match all query
			// BoolQueryBuilder boolQuery = QueryBuilders.boolQuery().must(rangeQuery);
			// .must(QueryBuilders.termsQuery("host.hostname", DeviceType.list));
			//
			sourceBuilder.query(boolQuery);

		} catch (Exception e) {
			// TODO: handle exception
		}
		ElasticConnection.closeconnection();
		return arr;

	}

	public JSONArray Rulelistingonclick(String severity, String status, String timerange) {

		JSONArray arr2 = null;
		// System.out.println("inside viewAllEventListing4 methd::::::::::");
		// JSONObject ob = null;
		JSONArray arr = new JSONArray();
//        String topLogSoruce = null;
		String LogofSource = null;
		List<String> alleventdata = null;
		try {

			// Build the range query
			// Create a range query to match events between the specified hours

			RangeQueryBuilder rangeQuery = ElasticConnection.createRangeQuery(timerange);
			// SearchRequest searchRequest = new
			// SearchRequest(".alerts-security.alerts-default");

			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			alleventdata = new ArrayList<>();

			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();

			if (status.equalsIgnoreCase("all")) {
				boolQuery.must(QueryBuilders.matchAllQuery());

			} else {
				TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status", status);
				boolQuery.must(termsQuery2);
			}
			TermsQueryBuilder termsQuery3 = QueryBuilders.termsQuery("kibana.alert.severity", severity.toLowerCase());
			boolQuery.must(termsQuery3);
			boolQuery.must(rangeQuery);
			boolQuery.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));
			// Create a boolean query to combine the range query and match all query
//			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery()
//					.must(QueryBuilders.matchQuery("kibana.alert.severity", severity.toLowerCase())).must(rangeQuery)
//					.must(QueryBuilders.termsQuery("kibana.alert.workflow_status", "open"));
//			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery().must(QueryBuilders.matchAllQuery());
//			  BoolQueryBuilder boolQuery =QueryBuilders.boolQuery().must(QueryBuilders.matchAllQuery());
			searchSourceBuilder.query(boolQuery); // Set the combined boolean query as the search source
			searchSourceBuilder.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));

			searchSourceBuilder.from(0);
			searchSourceBuilder.size(200);

			searchSourceBuilder.trackTotalHits(true);
			SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder,
					ElasticConnection.ALERT_INDEX);

			if (searchResponse != null) {
				if (searchResponse.getHits().getTotalHits().value > 0) {

					SearchHit[] hits = searchResponse.getHits().getHits();

					for (SearchHit hit : hits) {

						JSONObject ob = new JSONObject();
						String id = hit.getId(); // Get document ID
						Map<String, Object> sourceAsMap = hit.getSourceAsMap();

						ob.put("Action",
								"<a href='#'onclick='RuleDescription1(\""
										+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
										+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
										+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.risk_score").toString() + "\""
										+ ",\"" + id + "\"" + ",\"" + sourceAsMap.get("kibana.alert.reason").toString()
										+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.workflow_status").toString()
										+ "\",\"" + hit.getIndex().toString() + "\")'" + ">"
										+ "<i class='fa fa-solid fa-expand'></i></a>");

						ob.put("Reason", sourceAsMap.get("kibana.alert.reason").toString());
						ob.put("Type1",
								"<a href='#' data-toggle='modal' data-target='#actionTakenModel'onclick='viewjsonnnn(\""
										+ id + "\")'><i  style='color:green;' class='fa fa-solid fa-expand'></i></a>");

						// ob.put("datetime", sourceAsMap.get("@timestamp").toString());
						String isoInstantString = sourceAsMap.get("@timestamp").toString(); // Example ISO Instant

						// Parse the ISO Instant string into an Instant object
//						Instant instant = Instant.parse(isoInstantString);
//
//						// Convert the Instant to the Indian timestamp format
//						ZoneId indianTimeZone = ZoneId.of("Asia/Kolkata");
//						ZonedDateTime indianTimestamp = instant.atZone(indianTimeZone);
//
//						// Define the format for the Indian timestamp
//						DateTimeFormatter indianTimestampFormat = DateTimeFormatter
//								.ofPattern("dd-MM-yyyy HH:mm:ss.SSS");
//
//						// Format the ZonedDateTime to the Indian timestamp format
//						String indianTimestampString = indianTimestamp.format(indianTimestampFormat);

						// System.out.println("Indian Timestamp: " + indianTimestampString);
						OffsetDateTime offsetDateTime = OffsetDateTime.parse(isoInstantString);

						// Convert to Indian timezone
						ZonedDateTime indianTimestamp = offsetDateTime.atZoneSameInstant(ZoneId.of("Asia/Kolkata"));

						// Define the format for the Indian timestamp
						DateTimeFormatter indianTimestampFormat = DateTimeFormatter
								.ofPattern("dd-MM-yyyy HH:mm:ss.SSS");

						// Format the ZonedDateTime to the Indian timestamp format
						String indianTimestampString = indianTimestamp.format(indianTimestampFormat);

						// Use 'indianTimestampString' as needed
						System.out.println("Indian Timestamp: " + indianTimestampString);
						ob.put("Timestamp", indianTimestampString);
						ob.put("Rule",
								"<a href='#'style='cursor:pointer;color:white;'onclick='RuleDescription(\""
										+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\")'>"
										+ sourceAsMap.get("kibana.alert.rule.name").toString() + "</a>");

						// low=color:#607d3b;' high=color:#f38701 critical=color:#a73333; meduim
						// olor:#ffb216;
						if (sourceAsMap.get("kibana.alert.severity").toString().equalsIgnoreCase("low")) {

							ob.put("Severity",
									"<font color='#607d3b;'>"
											+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
											+ "</font>");
						} else if (sourceAsMap.get("kibana.alert.severity").toString().equalsIgnoreCase("medium")) {
							ob.put("Severity",
									"<font color='#ffb216'>"
											+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
											+ "</font>");
						}

						else if (sourceAsMap.get("kibana.alert.severity").toString().equalsIgnoreCase("high")) {
							ob.put("Severity",
									"<font color='#f38701;'>"
											+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
											+ "</font>");
						}

						else if (sourceAsMap.get("kibana.alert.severity").toString().equalsIgnoreCase("critical")) {
							ob.put("Severity",
									"<font color='#a73333;'>"
											+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
											+ "</font>");
						}

						int objectrisk = 0;
						if (sourceAsMap.containsKey("kibana.alert.risk_score")) {

							objectrisk = (int) sourceAsMap.get("kibana.alert.risk_score");

						} else if (sourceAsMap.containsKey("kibana.alert.rule.risk_score")) {
							// String score = "NA";
							objectrisk = (int) sourceAsMap.get("kibana.alert.rule.risk_score");

						}

						// System.out.println("objectrisk:"+objectrisk);
						ob.put("Risk", objectrisk);

						if (sourceAsMap.containsKey("host")) {
							Map<Object, Object> objectip = (Map<Object, Object>) sourceAsMap.get("host");

							Object ipObject = objectip.get("ip");
							String ipV4 = "NA";
							if (ipObject != null) {
//								System.out.println("[INFO] NOT NULL []" + ipObject);
								if (ipObject instanceof JSONArray) {

									System.out.println("[INFO] String []" + ipObject);

									for (Object str : (JSONArray) ipObject) {
										System.out.println("" + str);

										InetAddress address = InetAddress.getByName((String) str);

										if (address instanceof Inet4Address) {
											ipV4 = (String) str;
											// your IP is IPv4
										} else if (address instanceof Inet6Address) {
											// ipv6 = (String) str;
											// your IP is IPv6
										}

									}
								} else if (ipObject instanceof String[]) {

									System.out.println("--->" + ipObject);
									for (String str : (String[]) ipObject) {
										System.out.println("" + str);

										InetAddress address = InetAddress.getByName((String) str);

										if (address instanceof Inet4Address) {
											ipV4 = (String) str;
											// your IP is IPv4
										} else if (address instanceof Inet6Address) {
											// ipv6 = (String) str;
											// your IP is IPv6
										}
									}
								} else if (ipObject instanceof ArrayList) {

									for (String str : (ArrayList<String>) ipObject) {
										System.out.println("" + str);

										InetAddress address = InetAddress.getByName((String) str);

										if (address instanceof Inet4Address) {
											ipV4 = (String) str;
											// your IP is IPv4
										} else if (address instanceof Inet6Address) {
											// ipv6 = (String) str;
											// your IP is IPv6
										}

									}

								} else {

									ipV4 = (String) ipObject;
								}

								ob.put("Hostip", ipV4);
							} else {

								if (objectip.containsKey("hostname")) {

									ob.put("Hostip", objectip.get("hostname"));
								} else {
									ob.put("Hostip", "NA");
								}
								System.out.println("[INFO] String []" + ob);

							}

						} else {
							ob.put("Hostip", "NA");
						}
						// ob.put("Message", sourceAsMap.get("message"));
						if (sourceAsMap.containsKey("message")) {
							// ob.put("Message", sourceAsMap.get("message"));
							ob.put("Message", sourceAsMap.get("message").toString().replaceAll("\\s+", " ")
									.replaceAll("(.{100})", "$1\n"));
						} else {
							ob.put("Message", "NA");
						}
						arr.put(ob);
						// alleventdata.add(hit.getSourceAsString());

					}
//					LogofSource = alleventdata.toString();
//					arr2 = new JSONArray(LogofSource);
//					 System.out.println("viewAllEventListing42 data:" + arr2);
//					if (arr2 == null) {
//						arr2 = new JSONArray(); // Initialize an empty JSON array
//					}
//				}
//			} else {
//				arr2 = new JSONArray(); // Initialize an empty JSON array
//			}

				}
			}
		} catch (Exception e) {
			e.printStackTrace();
		}
		ElasticConnection.closeconnection();
		System.out.println("viewAllEventListing particular alerts:" + arr);
		return arr;
	}

	public JSONArray Alerts_By_Name21(String severity, String status, String timerange) throws IOException {

		JSONArray arr = new JSONArray();

		try {

			// Create a range query to match events between the specified hours

			RangeQueryBuilder rangeQuery = ElasticConnection.createRangeQuery(timerange);

			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			// TermsQueryBuilder termsQuery1 = QueryBuilders.termsQuery("host.hostname",
			// DeviceType.list);

//			BoolQueryBuilder boolQuery1 = QueryBuilders.boolQuery().must(rangeQuery)
//					.must(QueryBuilders.matchQuery("kibana.alert.severity", severity));
//			searchSourceBuilder.query(boolQuery1);
//

			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();

			if (status.equalsIgnoreCase("all")) {
				boolQuery.must(QueryBuilders.matchAllQuery());

			} else {
				TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status", status);
				boolQuery.must(termsQuery2);
			}
			TermsQueryBuilder termsQuery3 = QueryBuilders.termsQuery("kibana.alert.severity", severity.toLowerCase());
			boolQuery.must(termsQuery3);
			boolQuery.must(rangeQuery);
			boolQuery.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));
			searchSourceBuilder.query(boolQuery);
//           // Create the terms aggregation
			TermsAggregationBuilder aggregation = AggregationBuilders.terms("kibana.alert.rule.name_group")
					.field("kibana.alert.rule.name").size(1000);

			// Add the aggregation to the search source builder
			searchSourceBuilder.aggregation(aggregation);

			SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder,
					ElasticConnection.ALERT_INDEX);
//			System.out.println("searchResponse" + searchResponse);
			if (searchResponse != null && searchResponse.getAggregations() != null) {

				// Process the aggregation result

				Terms computerNameTerms = searchResponse.getAggregations().get("kibana.alert.rule.name_group");
				System.out.println("computerNameTerms" + computerNameTerms.getBuckets());
				for (Terms.Bucket bucket : computerNameTerms.getBuckets()) {
					String computerName = bucket.getKeyAsString();
					long eventCount = bucket.getDocCount();
					// System.out.println("Computer Name: " + computerName + ", Event Count: " +
					// eventCount);
					JSONObject object = new JSONObject();
//           object.put("log_" + bucket.getKey().toString(), bucket.getDocCount());
					object.put("name", computerName);

					object.put("y", eventCount);

					arr.put(object);
				}
			} else {
				JSONObject docs = new JSONObject();
				// arr = new JSONArray();
				docs.put("response", "404");
				docs.put("error", "no condition provided");
				docs.put("totalHits", "0");
				arr.put(docs);
			}

//			System.out.println("arr jsonData:" + arr);

			// System.out.println(" of sourceip :::");
			// System.out.println("arr of sourceip ::: " + arr);

		} catch (Exception e) {
			e.printStackTrace();
		}
		ElasticConnection.closeconnection();
		// System.out.println("in final_jarray method: " + final_jarray);
		return arr;

	}

	public JSONArray getfootertableonclick(String severity, String status, String timerange) {
		System.out.println("inside getfootertable methd::::::::::" + severity);
		JSONObject ob = null;
		JSONArray topSrcIP = new JSONArray();
		String LogofSource = null;
		List<String> alleventdata = null;

		JSONArray arr = null;
		try {

			String fieldname2 = "kibana.alert.severity";

			// Build the range query
			// Create a
			RangeQueryBuilder rangeQuery = ElasticConnection.createRangeQuery(timerange);
			JSONArray finalarray = null;

			JSONObject docs = null;

			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();

			if (status.equalsIgnoreCase("all")) {
				boolQuery.must(QueryBuilders.matchAllQuery());

			} else {
				TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status", status);
				boolQuery.must(termsQuery2);
			}
			TermsQueryBuilder termsQuery3 = QueryBuilders.termsQuery("kibana.alert.severity", severity.toLowerCase());
			boolQuery.must(termsQuery3);
			// boolQuery.must(QueryBuilders.matchQuery(fieldname2, severity.toLowerCase()));

			// BoolQueryBuilder boolQuery =
			// QueryBuilders.boolQuery().must(rangeQuery).must(QueryBuilders.termsQuery("kibana.alert.workflow_status",
			// "open"));
			boolQuery.must(rangeQuery);
			boolQuery.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));
			searchSourceBuilder.query(boolQuery); // Set the combined boolean query as the search source

			TermsAggregationBuilder termsBuilder = AggregationBuilders.terms("group_by_field").field(fieldname2);
			ValueCountAggregationBuilder countBuilder = AggregationBuilders.count("group_count").field(fieldname2);

			termsBuilder.subAggregation(countBuilder);

			searchSourceBuilder.aggregation(termsBuilder);

			searchSourceBuilder.from(0);
			searchSourceBuilder.size(10);
			SearchRequest searchrequest = new SearchRequest(ConnectionElastic.INDEX_NAME);

			searchrequest.source(searchSourceBuilder);
			searchSourceBuilder.trackTotalHits(true);

			SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder,
					ElasticConnection.ALERT_INDEX);

			// Process searchResponse as needed
			// System.out.println(searchResponse.toString());

			Map<String, Object> documentFields = null;
			String ip = null;
			String mac = null;
			finalarray = new JSONArray();
			Aggregations aggregations = searchResponse.getAggregations();
			arr = new JSONArray();
			JSONObject object = null;

			if (searchResponse.getHits().getTotalHits().value > 0) {
				SearchHit[] searchHit = searchResponse.getHits().getHits();

				long countfield = 0;
				Terms groupByField = null;

				groupByField = searchResponse.getAggregations().get("group_by_field");

				if (groupByField.getBuckets().size() == 0) {
					docs = new JSONObject();
					arr = new JSONArray();
					docs.put("response", "404");
					docs.put("error", "field not found");
					docs.put("totalHits", "0");

					arr.put(docs);
				}
				if (groupByField != null) {
					for (Terms.Bucket bucket : groupByField.getBuckets()) {
						if (!(bucket.getKey().toString().contains("-"))) {
							object = new JSONObject();
//										object.put("log_" + bucket.getKey().toString(), bucket.getDocCount());
							object.put("name", bucket.getKey().toString());

							object.put("y", bucket.getDocCount());
							topSrcIP.put(object);

							// arr.put(object);
							// finalarray.put(object);
							// System.out.println("json array :::" + finalarray);
						}
					}
				}

			}

			// System.out.println(" of sourceip :::");
			// System.out.println("arr of sourceip ::: " + arr);

		} catch (Exception e) {
			e.printStackTrace();
		}
		JSONObject final_jobj = new JSONObject();

		final_jobj.put("low", topSrcIP);
		JSONArray final_jarray = new JSONArray();
		final_jarray.put(final_jobj);
		ElasticConnection.closeconnection();
		System.out.println("in final_jarray piechart onclick method: " + final_jarray);
		return final_jarray;
	}

	public String CreateIndex(String case_Name, String Tags, String Category, String Severity, String Description) {
		String result = "";
		try {

			MyData data = new MyData();
			// data.setMessage("Hello, Elasticsearch3!");
			data.setName(case_Name);
			data.setTags(Tags);
			data.setCategory(Category);
			data.setSeverity(Severity);
			data.setDescription(Description);
//		            
			ZonedDateTime now = ZonedDateTime.now();
			DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'");
			data.setTimestamp(formatter.format(now));
//		            // Convert the POJO object to JSON
			ObjectMapper objectMapper = new ObjectMapper();
			// System.out.println("data:" + data);
			String jsonDocument = objectMapper.writeValueAsString(data);
			String indexName = ElasticConnection.CASE_INDEX;
			IndexRequest indexRequest = new IndexRequest(indexName).source(jsonDocument, XContentType.JSON);
			IndexResponse indexResponse = null;
			try {
				indexResponse = ElasticConnection.getConnection().index(indexRequest, RequestOptions.DEFAULT);
			} catch (Exception e) {
				e.printStackTrace();
				result = "success";
			}
			// System.out.println("Response content: " + indexResponse.toString());
			// QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");

		} catch (IOException e) {
			e.printStackTrace();
		}
		ElasticConnection.closeconnection();
		return result;

	}

	public JSONArray TotalAlertSecurityCount(String severity, String status, String timerange) {

		JSONArray arr = null;
		org.json.JSONObject ob = null;

		List<String> alleventdata = null;
		try {

			SearchSourceBuilder sourceBuilder = new SearchSourceBuilder();
			SearchSourceBuilder searchSourceBuilderBystatus = new SearchSourceBuilder();

			SearchSourceBuilder searchSourceBuilderByAlert = new SearchSourceBuilder();
			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();

			boolQuery.must(QueryBuilders.matchAllQuery());
			RangeQueryBuilder rangeQuery = ElasticConnection.createRangeQuery(timerange);
			BoolQueryBuilder boolQueryAlert = QueryBuilders.boolQuery();

			boolQueryAlert.must(QueryBuilders.matchAllQuery());
			boolQuery.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));
			boolQuery.must(rangeQuery);
			boolQueryAlert.must(rangeQuery);

			searchSourceBuilderBystatus
					.aggregation(AggregationBuilders.terms("distinct_values").field("kibana.alert.rule.name"));
			searchSourceBuilderByAlert
					.aggregation(AggregationBuilders.terms("distinct_values").field("kibana.alert.rule.name"));
//			searchSourceBuilderByAlert.query(boolQueryAlert);
			searchSourceBuilderByAlert.sort("@timestamp", SortOrder.DESC);
			searchSourceBuilderByAlert.size(200);

			searchSourceBuilderByAlert.trackTotalHits(true);
//			sourceBuilder.query(boolQuery);

			searchSourceBuilderBystatus.sort("@timestamp", SortOrder.DESC);
			searchSourceBuilderBystatus.size(200);

			searchSourceBuilderBystatus.trackTotalHits(true);
			String[] indexExistNames = ElasticConnection.indexExistNames();
			SearchResponse searchResponseByOthers = null;
			long sum = 0;
			for (String index : indexExistNames) {
				if (index.equalsIgnoreCase(AppData.ALERT_INDEX)) {
					if (status.equalsIgnoreCase("all")) {
						boolQueryAlert.must(QueryBuilders.matchAllQuery());

					} else {
						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
								status);
						boolQueryAlert.must(termsQuery2);
					}
					TermQueryBuilder termBuilder = QueryBuilders.termQuery("kibana.alert.severity",
							severity.toLowerCase());

					boolQueryAlert.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));
					boolQueryAlert.must(termBuilder);
					searchSourceBuilderByAlert.query(boolQueryAlert);
					searchResponseByOthers = ElasticConnection.searchrequest(searchSourceBuilderByAlert, index);
				} else if (index != AppData.ALERT_INDEX) {
					TermQueryBuilder termBuilder = QueryBuilders.termQuery("kibana.alert.rule.severity",
							severity.toLowerCase());
					if (status.equalsIgnoreCase("all")) {
						boolQuery.must(QueryBuilders.matchAllQuery());

					} else {
						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
								status);
						boolQuery.must(termsQuery2);
					}
//					TermQueryBuilder  termBuilder=QueryBuilders.termQuery("kibana.alert.severity", severity);

					boolQuery.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));

					boolQuery.must(termBuilder);
					searchSourceBuilderBystatus.query(boolQuery);
					searchResponseByOthers = ElasticConnection.searchrequest(searchSourceBuilderBystatus, index);
				} else {

				}

//				System.out.println("searchResponseByOthers.getHits().getTotalHits().value"
//						+ searchResponseByOthers.getHits().getTotalHits().value);
				if (searchResponseByOthers != null) {
					sum = sum + searchResponseByOthers.getHits().getTotalHits().value;
					System.out.println("total: on click" + sum);

				}
			}

			arr = new JSONArray();

//			JSONObject obj4 = new JSONObject();
//
//			obj4.put("Risk", sum);
			arr.put(sum);
			System.out.println("final json array:::::::1" + arr);
		} catch (Exception e) {
			e.printStackTrace();
		}
		ElasticConnection.closeconnection();
		return arr;

	}

	public JSONArray queriesListByTag(String tagname) {
		JSONArray arr = new JSONArray();
		Set<String> uniqueQueries = new HashSet<>();

		try {

			String indexName = AppData.QUERY_INDEX;

			// Check if the index exists
//			IndicesExistsRequest existsRequest = new IndicesExistsRequest(indexName);
			GetIndexRequest request = new GetIndexRequest(indexName);

			boolean indexExists = false;
			try {
				indexExists = ElasticConnection.getConnection().indices().exists(request, RequestOptions.DEFAULT);
			} catch (IOException e) {
				e.printStackTrace();
			}

			if (indexExists) {

				String[] fieldsToFetch = { "Tag" };
				SearchRequest searchRequest = new SearchRequest(indexName);
				SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
				TermQueryBuilder termBuilder = QueryBuilders.termQuery("Tag.keyword", tagname);
				BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();
				boolQuery.must(termBuilder);
				searchSourceBuilder.query(boolQuery);

				searchSourceBuilder.fetchSource(fieldsToFetch, null);
				searchRequest.source(searchSourceBuilder);

				SearchResponse searchResponse = ElasticConnection.getConnection().search(searchRequest,
						RequestOptions.DEFAULT);

				SearchHit[] hits = searchResponse.getHits().getHits();

				for (SearchHit hit : hits) {
					Map<String, Object> sourceAsMap = hit.getSourceAsMap();
					String query = sourceAsMap.get("Tag").toString();
					if (!uniqueQueries.contains(query)) {
						arr.put(query);
						uniqueQueries.add(query);
					}
				}

			}

		} catch (Exception e) {
			e.printStackTrace();
		}

		return arr;
	}

	public JSONArray TotalAlertSecurityCount(String status, String timerange) {

		JSONArray arr = null;
		org.json.JSONObject ob = null;

		List<String> alleventdata = null;
		try {

			SearchSourceBuilder sourceBuilder = new SearchSourceBuilder();
			SearchSourceBuilder searchSourceBuilderBystatus = new SearchSourceBuilder();

			SearchSourceBuilder searchSourceBuilderByAlert = new SearchSourceBuilder();
			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();
			if (status.equalsIgnoreCase("all")) {
				boolQuery.must(QueryBuilders.matchAllQuery());

			} else {
				TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status", status);
				boolQuery.must(termsQuery2);
			}
//			boolQuery.must(QueryBuilders.matchAllQuery());
			boolQuery.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));
			RangeQueryBuilder rangeQuery = ElasticConnection.createRangeQuery(timerange);
			BoolQueryBuilder boolQueryAlert = QueryBuilders.boolQuery();

			if (status.equalsIgnoreCase("all")) {
				boolQueryAlert.must(QueryBuilders.matchAllQuery());

			} else {
				TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status", status);
				boolQueryAlert.must(termsQuery2);
			}

//			boolQueryAlert.must(QueryBuilders.matchAllQuery());

			boolQuery.must(rangeQuery);
			boolQueryAlert.must(rangeQuery);

			searchSourceBuilderBystatus
					.aggregation(AggregationBuilders.terms("distinct_values").field("kibana.alert.rule.name"));
			searchSourceBuilderByAlert
					.aggregation(AggregationBuilders.terms("distinct_values").field("kibana.alert.rule.name"));
			searchSourceBuilderByAlert.query(boolQueryAlert);
			searchSourceBuilderByAlert.sort("@timestamp", SortOrder.DESC);
			searchSourceBuilderByAlert.size(200);

			searchSourceBuilderByAlert.trackTotalHits(true);

			sourceBuilder.query(boolQuery);

			searchSourceBuilderBystatus.query(boolQuery);

			searchSourceBuilderBystatus.sort("@timestamp", SortOrder.DESC);
			searchSourceBuilderBystatus.size(200);

			searchSourceBuilderBystatus.trackTotalHits(true);
			SearchResponse searchResponseByAlert = ElasticConnection.searchrequest(searchSourceBuilderByAlert,
					ElasticConnection.ALERT_INDEX);
			long sum = 0;
//			JSONObject object = new JSONObject();
			arr = new JSONArray();
			if (searchResponseByAlert != null) {

				sum = searchResponseByAlert.getHits().getTotalHits().value;

			}

			SearchResponse searchResponseByCustom = ElasticConnection.searchrequest(searchSourceBuilderBystatus,

					AppData.CUSTOM_ALERT_INDEX);
			long Customsum = 0;

			if (searchResponseByCustom != null) {
//				

				Customsum = searchResponseByCustom.getHits().getTotalHits().value;

			}

			SearchResponse searchResponseByEDR = ElasticConnection.searchrequest(searchSourceBuilderBystatus,
					AppData.EDR_INDEX);
			long EDRsum = 0;

			if (searchResponseByEDR != null) {

				EDRsum = searchResponseByEDR.getHits().getTotalHits().value;
			}

			SearchResponse searchResponseByAntiApt = ElasticConnection.searchrequest(searchSourceBuilderBystatus,
					AppData.ANTIAPT_INDEX);
			long AntiAptsum = 0;
			if (searchResponseByAntiApt != null) {
				AntiAptsum = searchResponseByAntiApt.getHits().getTotalHits().value;

			}
			JSONObject obj4 = new JSONObject();
			Long s = sum + Customsum + EDRsum + AntiAptsum;
			obj4.put("Risk", s);
			arr.put(obj4);

		} catch (Exception e) {
			e.printStackTrace();
			// TODO: handle exception
		}
		ElasticConnection.closeconnection();
		return arr;

	}

	public JSONArray getAllAlerts(String timerange) {

		JSONArray arr = new JSONArray();
		ElasticConnection ElasticConnection = new ElasticConnection();

		try {

			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();

			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();

			String currentDate = LocalDate.now().format(DateTimeFormatter.ISO_LOCAL_DATE);

//			RangeQueryBuilder rangeQuery = null;
			RangeQueryBuilder rangeQuery = ElasticConnection.createRangeQuery(timerange);

//			rangeQuery = QueryBuilders.rangeQuery("@timestamp").gte("now/d").lt("now");

			boolQuery.must(rangeQuery);
			// boolQuery.must(termsQuery1);
			boolQuery.must(QueryBuilders.matchAllQuery());
			boolQuery.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));
			searchSourceBuilder.query(boolQuery);

			searchSourceBuilder.sort("@timestamp", SortOrder.DESC);
			searchSourceBuilder.size(100);

			SearchResponse searchResponse = null;
//			String[] indices = { ".alerts-security.alerts-default", "elastic_alerts_alertmaster_main_antiapt",
//					"alerts_elastic", "elastic_alerts_main_edr" };
//			String[] indices = {AppData.CUSTOM_ALERT_INDEX };
//			String[] indices = { AppData.ALERT_INDEX, AppData.ANTIAPT_INDEX, AppData.CUSTOM_ALERT_INDEX,
//					AppData.EDR_INDEX };
			String[] indices = ElasticConnection.indexExistNames();
			String indexname = "";

			for (String action : indices) {
				indexname = action;
				searchResponse = ElasticConnection.searchrequest(searchSourceBuilder, action);
				if (searchResponse != null) {
					SearchHits hits = searchResponse.getHits();

					System.out.println("searchResponse.getHits().getTotalHits().value"
							+ searchResponse.getHits().getTotalHits().value);

					for (SearchHit hit : hits.getHits()) {

						JSONObject ob = new JSONObject();
						String id = hit.getId(); // Get document ID
						// ob.put("type1", "<i class='fa fa-solid fa-expand'></i>");
						ob.put("Type1",
								"<a href='#' data-toggle='modal' data-target='#actionTakenModel'onclick='myFunction1(\""
										+ id + "\")'><i class='fa fa-solid fa-expand'></i></a>");
						Map<String, Object> sourceAsMap = hit.getSourceAsMap();
						if (sourceAsMap.get("kibana.alert.reason") == null) {
							ob.put("alertreason", "NA");
						} else {
							ob.put("alertreason", sourceAsMap.get("kibana.alert.reason").toString());
						}
						if (action.equalsIgnoreCase(AppData.ALERT_INDEX)) {

							ob.put("Action", "<a href='#'onclick='RuleDescription1(\""
									+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
									+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.rule.severity").toString())
									+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.risk_score").toString() + "\""
									+ ",\"" + id + "\"" + ",\"" + sourceAsMap.get("kibana.alert.reason").toString()
									+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.workflow_status").toString()
									+ "\",\"" + hit.getIndex().toString() + "\")'" + ">"
									+ "<i class='fa fa-solid fa-expand'></i></a>");
							ob.put("Reason", sourceAsMap.get("kibana.alert.reason").toString());
							ob.put("Type1",
									"<a href='#' data-toggle='modal' data-target='#actionTakenModel'onclick='viewjsonnnn(\""
											+ id
											+ "\")'><i  style='color:green;' class='fa fa-solid fa-expand'></i></a>");

							String isoInstantString = sourceAsMap.get("@timestamp").toString(); // Example ISO Instant
//							Instant instant = Instant.parse(isoInstantString);
//
//							ZoneId indianTimeZone = ZoneId.of("Asia/Kolkata");
//							ZonedDateTime indianTimestamp = instant.atZone(indianTimeZone);
//
//							DateTimeFormatter indianTimestampFormat = DateTimeFormatter
//									.ofPattern("dd-MM-yyyy HH:mm:ss.SSS");
//
//							String indianTimestampString = indianTimestamp.format(indianTimestampFormat);

							//
							OffsetDateTime offsetDateTime = OffsetDateTime.parse(isoInstantString);

							// Convert to Indian timezone
							ZonedDateTime indianTimestamp = offsetDateTime.atZoneSameInstant(ZoneId.of("Asia/Kolkata"));

							// Define the format for the Indian timestamp
							DateTimeFormatter indianTimestampFormat = DateTimeFormatter
									.ofPattern("dd-MM-yyyy HH:mm:ss.SSS");

							// Format the ZonedDateTime to the Indian timestamp format
							String indianTimestampString = indianTimestamp.format(indianTimestampFormat);

							// Use 'indianTimestampString' as needed
							System.out.println("Indian Timestamp: " + indianTimestampString);
							ob.put("DateTime", indianTimestampString);

							if (sourceAsMap.containsKey("kibana.alert.risk_score")) {

								ob.put("Risk",

										sourceAsMap.get("kibana.alert.risk_score").toString());
							}

							if (sourceAsMap.containsKey("kibana.alert.rule.severity")) {

								if (sourceAsMap.get("kibana.alert.rule.severity").toString().equalsIgnoreCase("low")) {

									ob.put("severity",
											"<font color='#607d3b;'>"
													+ capitalizeFirstLetter(
															sourceAsMap.get("kibana.alert.rule.severity").toString())
													+ "</font>");
									ob.put("rulename",
											"<font color='#607d3b'  style='cursor:pointer' onclick='viewrulename(\""
													+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
													+ action + "\")'>"
													+ capitalizeFirstLetter(
															sourceAsMap.get("kibana.alert.rule.name").toString())
													+ "</font>");

								} else if (sourceAsMap.get("kibana.alert.rule.severity").toString()
										.equalsIgnoreCase("medium")) {
									ob.put("severity",
											"<font color='#ffb216'>"
													+ capitalizeFirstLetter(
															sourceAsMap.get("kibana.alert.rule.severity").toString())
													+ "</font>");
									ob.put("rulename",
											"<font color='#ffb216'  style='cursor:pointer' onclick='viewrulename(\""
													+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
													+ action + "\")'>"
													+ capitalizeFirstLetter(
															sourceAsMap.get("kibana.alert.rule.name").toString())
													+ "</font>");

								}

								else if (sourceAsMap.get("kibana.alert.rule.severity").toString()
										.equalsIgnoreCase("high")) {
									ob.put("severity",
											"<font color='#f38701;'>"
													+ capitalizeFirstLetter(
															sourceAsMap.get("kibana.alert.rule.severity").toString())
													+ "</font>");
									ob.put("rulename",
											"<font color='#f38701'  style='cursor:pointer' onclick='viewrulename(\""
													+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
													+ action + "\")'>"
													+ capitalizeFirstLetter(
															sourceAsMap.get("kibana.alert.rule.name").toString())
													+ "</font>");
								}

								else if (sourceAsMap.get("kibana.alert.rule.severity").toString()
										.equalsIgnoreCase("critical")) {
									ob.put("severity",
											"<font color='#a73333;'>"
													+ capitalizeFirstLetter(
															sourceAsMap.get("kibana.alert.rule.severity").toString())
													+ "</font>");

									ob.put("rulename",
											"<font color='#a73333'  style='cursor:pointer' onclick='viewrulename(\""
													+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
													+ action + "\")'>"
													+ capitalizeFirstLetter(
															sourceAsMap.get("kibana.alert.rule.name").toString())
													+ "</font>");
//								
								}

							}
							ob.put("id", id);

							ob.put("type", "alert");

							if (sourceAsMap.containsKey("ip_ADDRESS")) {

								ob.put("Hostip", sourceAsMap.get("ip_ADDRESS").toString());
							} else if (sourceAsMap.containsKey("sourceip")) {
								ob.put("Hostip", sourceAsMap.get("sourceip").toString());
							} else {

//								System.out.println("source" + sourceAsMap);

								if (sourceAsMap.get("host") == null) {
									ob.put("Hostip", "NA");
								} else {

									Map<Object, Object> host = (Map<Object, Object>) sourceAsMap.get("host");
									String hostname = host.get("hostname").toString();

									ob.put("Hostip", hostname);
								}

							}

							if (sourceAsMap.containsKey("kibana.alert.status")) {

								// System.out.println("inside alert status");
//							System.out.println("status"+sourceAsMap.get("kibana.alert.status").toString());
								ob.put("status", sourceAsMap.get("kibana.alert.status").toString());
							} else {

								ob.put("status", "open");
							}
							if (sourceAsMap.containsKey("kibana.alert.workflow_status")) {
								// System.out.println("inside workflow status");
								// System.out
								// .println("status" +
								// sourceAsMap.get("kibana.alert.workflow_status").toString());
								ob.put("status", sourceAsMap.get("kibana.alert.workflow_status").toString());
							} else {
								ob.put("status", "open");
							}

							if (sourceAsMap.containsKey("message")) {
								ob.put("Message", sourceAsMap.get("message").toString().replaceAll("\\s+", " ")
										.replaceAll("(.{100})", "$1\n"));
							} else {
								ob.put("Message", "NA");
							}

							arr.put(ob);
						} else {

							String score = "NA";

							ob.put("Action",
									"<a href='#'onclick='RuleDescription1(\""
											+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
											+ capitalizeFirstLetter(
													sourceAsMap.get("kibana.alert.rule.severity").toString())
											+ "\"" + ",\"" + score + "\"" + ",\"" + id + "\"" + ",\""
											+ sourceAsMap.get("kibana.alert.reason").toString() + "\"" + ",\""
											+ sourceAsMap.get("kibana.alert.workflow_status").toString() + "\",\""
											+ hit.getIndex().toString() + "\")'" + ">"
											+ "<i class='fa fa-solid fa-expand'></i></a>");
							ob.put("Reason", sourceAsMap.get("kibana.alert.reason").toString());
							ob.put("Type1",
									"<a href='#' data-toggle='modal' data-target='#actionTakenModel'onclick='viewjsonnnn(\""
											+ id
											+ "\")'><i  style='color:green;' class='fa fa-solid fa-expand'></i></a>");

							String isoInstantString = sourceAsMap.get("@timestamp").toString(); // Example ISO Instant
//							Instant instant = Instant.parse(isoInstantString);
//
//							ZoneId indianTimeZone = ZoneId.of("Asia/Kolkata");
//							ZonedDateTime indianTimestamp = instant.atZone(indianTimeZone);
//
//							DateTimeFormatter indianTimestampFormat = DateTimeFormatter
//									.ofPattern("dd-MM-yyyy HH:mm:ss.SSS");
//
//							String indianTimestampString = indianTimestamp.format(indianTimestampFormat);

							OffsetDateTime offsetDateTime = OffsetDateTime.parse(isoInstantString);

							// Convert to Indian timezone
							ZonedDateTime indianTimestamp = offsetDateTime.atZoneSameInstant(ZoneId.of("Asia/Kolkata"));

							// Define the format for the Indian timestamp
							DateTimeFormatter indianTimestampFormat = DateTimeFormatter
									.ofPattern("dd-MM-yyyy HH:mm:ss.SSS");

							// Format the ZonedDateTime to the Indian timestamp format
							String indianTimestampString = indianTimestamp.format(indianTimestampFormat);

							// Use 'indianTimestampString' as needed
							System.out.println("Indian Timestamp: " + indianTimestampString);
							ob.put("DateTime", indianTimestampString);

//							if (sourceAsMap.containsKey("kibana.alert.risk_score")) {

							ob.put("Risk",

									"NA");

//							}

							if (sourceAsMap.containsKey("kibana.alert.rule.severity")) {

								if (sourceAsMap.get("kibana.alert.rule.severity").toString().equalsIgnoreCase("low")) {

									ob.put("severity",
											"<font color='#607d3b;'>"
													+ capitalizeFirstLetter(
															sourceAsMap.get("kibana.alert.rule.severity").toString())
													+ "</font>");
									ob.put("rulename",
											"<font color='#607d3b'  style='cursor:pointer' onclick='viewrulename(\""
													+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
													+ action + "\")'>"
													+ capitalizeFirstLetter(
															sourceAsMap.get("kibana.alert.rule.name").toString())
													+ "</font>");

								} else if (sourceAsMap.get("kibana.alert.rule.severity").toString()
										.equalsIgnoreCase("medium")) {
									ob.put("severity",
											"<font color='#ffb216'>"
													+ capitalizeFirstLetter(
															sourceAsMap.get("kibana.alert.rule.severity").toString())
													+ "</font>");
									ob.put("rulename",
											"<font color='#ffb216'  style='cursor:pointer' onclick='viewrulename(\""
													+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
													+ action + "\")'>"
													+ capitalizeFirstLetter(
															sourceAsMap.get("kibana.alert.rule.name").toString())
													+ "</font>");

								}

								else if (sourceAsMap.get("kibana.alert.rule.severity").toString()
										.equalsIgnoreCase("high")) {
									ob.put("severity",
											"<font color='#f38701;'>"
													+ capitalizeFirstLetter(
															sourceAsMap.get("kibana.alert.rule.severity").toString())
													+ "</font>");
									ob.put("rulename",
											"<font color='#f38701'  style='cursor:pointer' onclick='viewrulename(\""
													+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
													+ action + "\")'>"
													+ capitalizeFirstLetter(
															sourceAsMap.get("kibana.alert.rule.name").toString())
													+ "</font>");
								}

								else if (sourceAsMap.get("kibana.alert.rule.severity").toString()
										.equalsIgnoreCase("critical")) {
									ob.put("severity",
											"<font color='#a73333;'>"
													+ capitalizeFirstLetter(
															sourceAsMap.get("kibana.alert.rule.severity").toString())
													+ "</font>");

									ob.put("rulename",
											"<font color='#a73333'  style='cursor:pointer' onclick='viewrulename(\""
													+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
													+ action + "\")'>"
													+ capitalizeFirstLetter(
															sourceAsMap.get("kibana.alert.rule.name").toString())
													+ "</font>");
//								
								}

							}
							ob.put("id", id);

							ob.put("type", "alert");

							if (sourceAsMap.containsKey("ip_ADDRESS")) {

								ob.put("Hostip", sourceAsMap.get("ip_ADDRESS").toString());
							} else if (sourceAsMap.containsKey("sourceip")) {
								ob.put("Hostip", sourceAsMap.get("sourceip").toString());
							} else {

//								System.out.println("source" + sourceAsMap);

								if (sourceAsMap.get("host") == null) {
									ob.put("Hostip", "NA");
								} else {

									Map<Object, Object> host = (Map<Object, Object>) sourceAsMap.get("host");
									String hostname = host.get("name").toString();

									ob.put("Hostip", hostname);
								}

							}

							if (sourceAsMap.containsKey("kibana.alert.status")) {

								// System.out.println("inside alert status");
//							System.out.println("status"+sourceAsMap.get("kibana.alert.status").toString());
								ob.put("status", sourceAsMap.get("kibana.alert.status").toString());
							} else {

								ob.put("status", "open");
							}
							if (sourceAsMap.containsKey("kibana.alert.workflow_status")) {
								// System.out.println("inside workflow status");
								// System.out
								// .println("status" +
								// sourceAsMap.get("kibana.alert.workflow_status").toString());
								ob.put("status", sourceAsMap.get("kibana.alert.workflow_status").toString());
							} else {
								ob.put("status", "open");
							}

							if (sourceAsMap.containsKey("message")) {
								ob.put("Message", sourceAsMap.get("message").toString().replaceAll("\\s+", " ")
										.replaceAll("(.{100})", "$1\n"));
							} else {
								ob.put("Message", "NA");
							}

							arr.put(ob);

						}

					}

				}

			}
//			System.out.println("Array of list :"+arr);
			// System.out.println("json allindices finalllll>>>>>>>>>>>>>>" + arr);

		} catch (Exception e) {
			e.printStackTrace();
		}
		ElasticConnection.closeconnection();
		return arr;

	}

	public JSONArray getListofalertsstatusbyseverity(String severity, String status, String timerange) {
		HashMap<String, Long> hostIpCountMap = new HashMap<>();
		JSONArray arr = new JSONArray();

		try {
			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			RangeQueryBuilder rangeQuery = ElasticConnection.createRangeQuery(timerange);

			searchSourceBuilder.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));

			TermsAggregationBuilder termsAggregation = null;
			TermsAggregationBuilder severityAggregation = null;
			// TermsQueryBuilder termsQuery2 = null;
			// TermQueryBuilder termBuilder3 = null;
			String[] indices = ElasticConnection.indexExistNames();
			String[] array;

			for (int length = (array = indices).length, j = 0; j < length; ++j) {
				String index2 = array[j];

				BoolQueryBuilder boolQuery1 = QueryBuilders.boolQuery(); // Initialize inside the loop

				if (index2.equalsIgnoreCase(AppData.ALERT_INDEX)) {
					termsAggregation = AggregationBuilders.terms("kibana_alert_rule_name_count" + j)
							.field("kibana.alert.rule.name").size(2000);
					if (status.equalsIgnoreCase("all")) {
						boolQuery1.must(QueryBuilders.matchAllQuery());
					} else {
						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
								status);
						boolQuery1.must(termsQuery2);

					}
					TermsQueryBuilder termBuilder3 = QueryBuilders.termsQuery("kibana.alert.severity",
							severity.toLowerCase());
					boolQuery1.must(termBuilder3);
					boolQuery1.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));
					severityAggregation = AggregationBuilders.terms("kibana_alert_severity_count" + j)
							.field("kibana.alert.severity").size(2000);

				} else {
					termsAggregation = AggregationBuilders.terms("kibana_alert_rule_name_count" + j)
							.field("kibana.alert.rule.name").size(2000);
					if (status.equalsIgnoreCase("all")) {
						boolQuery1.must(QueryBuilders.matchAllQuery());
					} else {
						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
								status);

						boolQuery1.must(termsQuery2);

					}
					TermsQueryBuilder termBuilder3 = QueryBuilders.termsQuery("kibana.alert.rule.severity",
							severity.toLowerCase());
					boolQuery1.must(termBuilder3);
					boolQuery1.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));
					severityAggregation = AggregationBuilders.terms("kibana_alert_severity_count" + j)
							.field("kibana.alert.rule.severity").size(2000);
				}

				boolQuery1.must(rangeQuery);
				searchSourceBuilder.query(boolQuery1);
				searchSourceBuilder.aggregation(termsAggregation.subAggregation(severityAggregation));

				SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder, index2);

				if (searchResponse != null && searchResponse.getAggregations() != null) {
					Terms computerNameTerms = searchResponse.getAggregations().get("kibana_alert_rule_name_count" + j);

					for (Terms.Bucket bucket : computerNameTerms.getBuckets()) {
						String computerName = bucket.getKeyAsString();
						long eventCount = bucket.getDocCount();

						Terms severityTerms = bucket.getAggregations().get("kibana_alert_severity_count" + j);

						for (Terms.Bucket severityBucket : severityTerms.getBuckets()) {
							String severity1 = severityBucket.getKeyAsString();
							String combinedKey = computerName + "~" + severity1;
							hostIpCountMap.put(combinedKey, eventCount);
						}
					}
				}
			}

			Map<String, Long> sortedHostIpCountMap = hostIpCountMap.entrySet().stream()
					.sorted(Map.Entry.<String, Long>comparingByValue().reversed()).limit(2000).collect(Collectors
							.toMap(Map.Entry::getKey, Map.Entry::getValue, (e1, e2) -> e1, LinkedHashMap::new));

			for (Map.Entry<String, Long> entry : sortedHostIpCountMap.entrySet()) {
				String combinedKey = entry.getKey();
				long count = entry.getValue();

				StringBuilder sb = new StringBuilder();
				String[] s = combinedKey.split("~");
				combinedKey = s[0];
				String severityData = s[1];

				for (int i = 0; i < combinedKey.length(); i++) {
					if (i > 0 && (i % 25 == 0)) {
						sb.append("<br>");
					}
					sb.append(combinedKey.charAt(i));
				}

				String ruleName = sb.toString();

				if (count > 0) {
					JSONObject object = new JSONObject();
//					object.put("name", ruleName);
					object.put("name", "<a href='#' style='color:white;'  " + "onclick='viewrulename1(\"" + combinedKey
							+ "\",\"" + count + "\")'>" + ruleName + "</a>");
					object.put("y", count);
					// object.put("severity", capitalizeFirstLetter(severityData));
					if (severityData.equalsIgnoreCase("low")) {

						object.put("severity",
								"<font color='#607d3b;'>" + capitalizeFirstLetter(severityData) + "</font>");

					} else if (severityData.equalsIgnoreCase("medium")) {
						object.put("severity",
								"<font color='#ffb216'>" + capitalizeFirstLetter(severityData) + "</font>");

//						object.put("rulename","<font color='#ffb216' onclick='viewrulename(\"" + computerName+ "\")'>"+ capitalizeFirstLetter(computerName)+ "</font>");
					}

					else if (severityData.equalsIgnoreCase("high")) {
						object.put("severity",
								"<font color='#f38701;'>" + capitalizeFirstLetter(severityData) + "</font>");

//					
//					
					}

					else if (severityData.equalsIgnoreCase("critical")) {
						object.put("severity",
								"<font color='#a73333;'>" + capitalizeFirstLetter(severityData) + "</font>");

//					
					}

					object.put("onclick",
							"<a href='#' style='color:white;' data-target='#modal-editdevice' data-toggle='modal' "
									+ "onclick='viewrulename(\"" + combinedKey + "\")'>" + ruleName + "</a>");
					arr.put(object);
				}
			}

			System.out.println("arr jsonData distinct onclick:" + arr);
		} catch (Exception e) {
			e.printStackTrace();
			System.out.println("Top 10 risk:" + e);
		} finally {
			ElasticConnection.closeconnection();
		}

		return arr;
	}

//	public JSONArray getListofalertsstatusbyseverity(String severity, String status, String timerange) {
//		HashMap<String, Long> hostIpCountMap = new HashMap<>();
//		JSONArray arr = new JSONArray();
//
//		try {
//			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
//			RangeQueryBuilder rangeQuery = ElasticConnection.createRangeQuery(timerange);
//			// String fieldName = "kibana.alert.rule.name";
//			// String aggregationName = fieldName + "_group";
//			// You can check the index name and choose the field accordingly
//
//			searchSourceBuilder.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));
//			BoolQueryBuilder boolQuery1 = QueryBuilders.boolQuery().must(rangeQuery);
//
//			TermsAggregationBuilder termsAggregation = null;
//			TermsAggregationBuilder	severityAggregation=null;
//			String[] indices = ElasticConnection.indexExistNames();
//			String[] array;
//			for (int length = (array = indices).length, j = 0; j < length; ++j) {
//				String index2 = array[j];
//				if (index2.equalsIgnoreCase(AppData.ALERT_INDEX)) {
//					termsAggregation = AggregationBuilders.terms("kibana_alert_rule_name_count" + j)
//							.field("kibana.alert.rule.name").size(2000);
//					if (status.equalsIgnoreCase("all")) {
//						boolQuery1.must(QueryBuilders.matchAllQuery());
//
//					} else {
//						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
//								status);
//						boolQuery1.must(termsQuery2);
//					}
//
//					TermQueryBuilder termBuilder3 = QueryBuilders.termQuery("kibana.alert.severity",
//							severity.toLowerCase());
//					boolQuery1.must(termBuilder3);
//					severityAggregation = AggregationBuilders
//	                        .terms("kibana_alert_severity_count"+ j)
//	                        .field("kibana.alert.severity").size(2000);
//					//searchSourceBuilder.query(boolQuery1);
//
//				} else {
//					termsAggregation = AggregationBuilders.terms("kibana_alert_rule_name_count" + j)
//							.field("kibana.alert.rule.name").size(2000);
//
//					if (status.equalsIgnoreCase("all")) {
//						boolQuery1.must(QueryBuilders.matchAllQuery());
//
//					} else {
//						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
//								status);
//						boolQuery1.must(termsQuery2);
//
//					}
//
//					TermQueryBuilder termBuilder3 = QueryBuilders.termQuery("kibana.alert.rule.severity",
//							severity.toLowerCase());
//					severityAggregation = AggregationBuilders
//	                        .terms("kibana_alert_severity_count"+ j)
//	                        .field("kibana.alert.rule.severity").size(2000);
//					boolQuery1.must(termBuilder3);
//					
//				//	searchSourceBuilder.query(boolQuery1);
//					
//				}
//				//searchSourceBuilder.aggregation(termsAggregation);
//				System.out.println("inside severity custom onlick" + severity.toLowerCase());
//				searchSourceBuilder.query(boolQuery1);
//				searchSourceBuilder.aggregation(termsAggregation.subAggregation(severityAggregation));
//				SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder, index2);
////
//				// String aggregationName = result.getKey();
//				// SearchResponse searchResponse = result.getValue();
//				// System.out.println("aggregationName:"+aggregationName);
//				// System.out.println("searchResponse:"+searchResponse);
//
////				System.out.println("on click evnt table:::::::: " + searchResponse);
//				if (searchResponse != null && searchResponse.getAggregations() != null) {
//					// Process the aggregation result
//
//					Terms computerNameTerms = searchResponse.getAggregations().get("kibana_alert_rule_name_count" + j);
//
//					for (Terms.Bucket bucket : computerNameTerms.getBuckets()) {
//						String computerName = bucket.getKeyAsString();
//						long eventCount = bucket.getDocCount();
//					      // Retrieve the severity for the current rule
//						   Terms severityTerms = bucket.getAggregations().get("kibana_alert_severity_count"+j);
//
//		                    for (Terms.Bucket severityBucket : severityTerms.getBuckets()) {
//		                        String severity1 = severityBucket.getKeyAsString(); // Contains severity
//
//		                        // Combine rule name and severity as needed
//		                        String combinedKey = computerName + "~" + severity1;
//
//		                        // Use the combinedKey as the map key
//		                        hostIpCountMap.put(combinedKey, eventCount);
//		                    }
//						//hostIpCountMap.put(computerName, eventCount);
//					}
//				}
//			}
//			System.out.println("hostIpCountMap distinctonclick :" + hostIpCountMap);
//			Map<String, Long> sortedHostIpCountMap = hostIpCountMap.entrySet().stream()
//					.sorted(Map.Entry.<String, Long>comparingByValue().reversed()).limit(2000) // Limit to the top 10
//																								// values
//					.collect(Collectors.toMap(Map.Entry::getKey, Map.Entry::getValue, (e1, e2) -> e1,
//							LinkedHashMap::new));
//
////			System.out.println("sortedHostIpCountMap in all indices: " + sortedHostIpCountMap);
//
//			for (Map.Entry<String, Long> entry : sortedHostIpCountMap.entrySet()) {
//				String combinedKey = entry.getKey(); // Contains both alertRuleName and indexName
//				long count = entry.getValue();
//
//				StringBuilder sb = new StringBuilder();
//				String s[]=combinedKey.split("~");
//				combinedKey=s[0];
//				String severitydata=s[1];
//				for (int i = 0; i < combinedKey.length(); i++) {
//
//					if (i > 0 && (i % 25 == 0)) {
//						sb.append("<br>");
//					}
//
//					sb.append(combinedKey.charAt(i));
//				}
//
//				String rulename = sb.toString();
//				//System.out.println("In if of all indices");
//
//				if (count > 0) {
//					JSONObject object = new JSONObject();
//
//					object.put("name", rulename);
//					object.put("y", count);
//					object.put("severity", capitalizeFirstLetter( severitydata));
//					// Include both rule and indexName in the onclick attribute
//					object.put("onclick",
//							"<a href='#' style='color:white;' data-target='#modal-editdevice' data-toggle='modal' "
//									+ "onclick='viewrulename(\"" + combinedKey + "\")'>" + rulename + "</a>");
//
//					arr.put(object);
//				}
//			}
//
//			System.out.println("arr jsonData onclick :" + arr);
//		} catch (Exception e) {
//			e.printStackTrace();
//			System.out.println("Top 10 risk:" + e);
//		} finally {
//			ElasticConnection.closeconnection();
//		}
//
//		return arr;
//	}

	public JSONArray RulelistingBySeverity(String severity, String status, String timerange) {

		JSONArray arr = new JSONArray();

		try {
			String[] indices = ElasticConnection.indexExistNames();

			for (String action : indices) {
				BoolQueryBuilder boolQuery = QueryBuilders.boolQuery(); // Create a new instance for each index

				SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
				RangeQueryBuilder rangeQuery = ElasticConnection.createRangeQuery(timerange);
				boolQuery.must(rangeQuery);

				searchSourceBuilder.sort("@timestamp", SortOrder.DESC);
				searchSourceBuilder.size(200);

				if (action.equalsIgnoreCase(AppData.ALERT_INDEX)) {
					if (status.equalsIgnoreCase("all")) {
						boolQuery.must(QueryBuilders.matchAllQuery());
					} else {
						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
								status);
						boolQuery.must(termsQuery2);
					}

					TermQueryBuilder termBuilder3 = QueryBuilders.termQuery("kibana.alert.severity",
							severity.toLowerCase());
					boolQuery.must(termBuilder3);
					boolQuery.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));
				} else {
					if (status.equalsIgnoreCase("all")) {
						boolQuery.must(QueryBuilders.matchAllQuery());
					} else {
						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
								status);
						boolQuery.must(termsQuery2);
					}

					TermQueryBuilder termBuilder3 = QueryBuilders.termQuery("kibana.alert.rule.severity",
							severity.toLowerCase());
					boolQuery.must(termBuilder3);
				}

				searchSourceBuilder.query(boolQuery);
				// System.out.println("inside severity custom for severity" +
				// severity.toLowerCase());

				SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder, action);
//	            System.out.println("searchResponse onclick.getHits().getTotalHits().value:"
//	                    + searchResponse.getHits().getTotalHits().value);

//				searchResponse = ElasticConnection.searchrequest(searchSourceBuilder, action);
				if (searchResponse != null) {
					SearchHits hits = searchResponse.getHits();

					for (SearchHit hit : hits.getHits()) {

						JSONObject ob = new JSONObject();
						String id = hit.getId(); // Get document ID
						// ob.put("type1", "<i class='fa fa-solid fa-expand'></i>");

						ob.put("Analyze",
                                "<a href='#' onclick='openParentTreeModal(\"" + id + "\")'>" +
                                "<i class='fas fa-eye eye-icon' style='color:#71aaf1cc; cursor: pointer;'></i></a>");
						
						ob.put("Type1",
								"<a href='#' data-toggle='modal' data-target='#actionTakenModel'onclick='viewjsonnnn(\""
										+ id + "\")'><i class='fa fa-solid fa-expand' style='color:green;'></i></a>");
						Map<String, Object> sourceAsMap = hit.getSourceAsMap();
						if (sourceAsMap.get("kibana.alert.reason") == null) {
							ob.put("alertreason", "NA");
						} else {
							ob.put("alertreason", sourceAsMap.get("kibana.alert.reason").toString());
						}

						String isoInstantString = sourceAsMap.get("@timestamp").toString(); // Example ISO Instant
//						Instant instant = Instant.parse(isoInstantString);
//
//						ZoneId indianTimeZone = ZoneId.of("Asia/Kolkata");
//						ZonedDateTime indianTimestamp = instant.atZone(indianTimeZone);
//
//						DateTimeFormatter indianTimestampFormat = DateTimeFormatter
//								.ofPattern("dd-MM-yyyy HH:mm:ss.SSS");
//
//						String indianTimestampString = indianTimestamp.format(indianTimestampFormat);
						//

						OffsetDateTime offsetDateTime = OffsetDateTime.parse(isoInstantString);

						// Convert to Indian timezone
						ZonedDateTime indianTimestamp = offsetDateTime.atZoneSameInstant(ZoneId.of("Asia/Kolkata"));

						// Define the format for the Indian timestamp
						DateTimeFormatter indianTimestampFormat = DateTimeFormatter
								.ofPattern("dd-MM-yyyy HH:mm:ss.SSS");

						// Format the ZonedDateTime to the Indian timestamp format
						String indianTimestampString = indianTimestamp.format(indianTimestampFormat);

						// Use 'indianTimestampString' as needed
						System.out.println("Indian Timestamp: " + indianTimestampString);
						ob.put("DateTime", indianTimestampString);

						// System.out.println("kibana.alert.severity alerts");
						if (sourceAsMap.containsKey("kibana.alert.severity")) {

							// System.out.println("severity yyy
							// ::"+sourceAsMap.get("kibana.alert.severity").toString());
							// System.out.println("rulename eee
							// ::"+sourceAsMap.get("kibana.alert.rule.name").toString());

							if (sourceAsMap.get("kibana.alert.severity").toString().equalsIgnoreCase("low")) {

								ob.put("severity",
										"<font color='#607d3b;'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.severity").toString())
												+ "</font>");
								ob.put("rulename",
										"<font color='#607d3b'  style='cursor:pointer' onclick='viewrulename11(\""
												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\"" + id
												+ "\")'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.name").toString())
												+ "</font>");

							} else if (sourceAsMap.get("kibana.alert.severity").toString().equalsIgnoreCase("medium")) {
								ob.put("severity",
										"<font color='#ffb216'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.severity").toString())
												+ "</font>");
								ob.put("rulename",
										"<font color='#ffb216'  style='cursor:pointer' onclick='viewrulename11(\""
												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\"" + id
												+ "\")'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.name").toString())
												+ "</font>");

							}

							else if (sourceAsMap.get("kibana.alert.severity").toString().equalsIgnoreCase("high")) {
								ob.put("severity",
										"<font color='#f38701;'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.severity").toString())
												+ "</font>");
								ob.put("rulename",
										"<font color='#f38701'  style='cursor:pointer' onclick='viewrulename11(\""
												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\"" + id
												+ "\")'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.name").toString())
												+ "</font>");
							}

							else if (sourceAsMap.get("kibana.alert.rule.severity").toString()
									.equalsIgnoreCase("critical")) {
								ob.put("severity",
										"<font color='#a73333;'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.severity").toString())
												+ "</font>");

								ob.put("rulename",
										"<font color='#a73333'  style='cursor:pointer' onclick='viewrulename11(\""
												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\"" + id
												+ "\")'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.name").toString())
												+ "</font>");
//								
							}
						}
						if (sourceAsMap.containsKey("kibana.alert.rule.severity")) {

							// System.out.println("severity antapt
							// ::"+sourceAsMap.get("kibana.alert.rule.severity").toString());
							// System.out.println("rulename antapt
							// ::"+sourceAsMap.get("kibana.alert.rule.name").toString());
							if (sourceAsMap.get("kibana.alert.rule.severity").toString().equalsIgnoreCase("low")) {

								ob.put("severity",
										"<font color='#607d3b;'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.severity").toString())
												+ "</font>");
								ob.put("rulename",
										"<font color='#607d3b'  style='cursor:pointer' onclick='viewrulename11(\""
												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\"" + id
												+ "\")'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.name").toString())
												+ "</font>");

							} else if (sourceAsMap.get("kibana.alert.rule.severity").toString()
									.equalsIgnoreCase("medium")) {
								ob.put("severity",
										"<font color='#ffb216'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.severity").toString())
												+ "</font>");
								ob.put("rulename",
										"<font color='#ffb216'  style='cursor:pointer' onclick='viewrulename11(\""
												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\"" + id
												+ "\")'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.name").toString())
												+ "</font>");

							}

							else if (sourceAsMap.get("kibana.alert.rule.severity").toString()
									.equalsIgnoreCase("high")) {
								ob.put("severity",
										"<font color='#f38701;'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.severity").toString())
												+ "</font>");
								ob.put("rulename",
										"<font color='#f38701'  style='cursor:pointer' onclick='viewrulename11(\""
												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\"" + id
												+ "\")'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.name").toString())
												+ "</font>");
							}

							else if (sourceAsMap.get("kibana.alert.rule.severity").toString()
									.equalsIgnoreCase("critical")) {
								ob.put("severity",
										"<font color='#a73333;'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.severity").toString())
												+ "</font>");

								ob.put("rulename",
										"<font color='#a73333'  style='cursor:pointer' onclick='viewrulename11(\""
												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\"" + id
												+ "\")'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.name").toString())
												+ "</font>");
//							
							}

						}
						ob.put("id", id);

//						ob.put("type", "alert");

						if (sourceAsMap.containsKey("kibana.alert.risk_score")) {

							ob.put("Action", "<a href='#' onclick='RuleDescription1(\""
								    + sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
								    + capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString()) + "\""
								    + ",\"" + sourceAsMap.get("kibana.alert.risk_score").toString() + "\"" + ",\"" + id
								    + "\"" + ",\"" + sourceAsMap.get("kibana.alert.reason").toString() + "\"" + ",\""
								    + sourceAsMap.get("kibana.alert.workflow_status").toString() + "\",\""
								    + hit.getIndex().toString() + "\")'>"
								    + "</a>" // Removed the expand icon <i class='fa fa-solid fa-expand'></i>
								    + "<i class='fas fa-indent' onclick='myaction(this,\"" + id
								    + (sourceAsMap.get("kibana.alert.rule.severity").toString())
								    + "\")' style='color: indianred;cursor: pointer;' title='Action'></i></a>");

					

							ob.put("Risk", sourceAsMap.get("kibana.alert.risk_score").toString());
						} else if (sourceAsMap.containsKey("kibana.alert.rule.risk_score")) {
							ob.put("Action", "<a href='#'onclick='RuleDescription1(\""
									+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
									+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.rule.severity").toString())
									+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.rule.risk_score").toString() + "\""
									+ ",\"" + id + "\"" + ",\"" + sourceAsMap.get("kibana.alert.reason").toString()
									+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.workflow_status").toString()
									+ "\",\"" + hit.getIndex().toString() + "\")'" + ">"
									+ "<i class='fa fa-solid fa-expand'></i></a>");

							ob.put("Risk", sourceAsMap.get("kibana.alert.rule.risk_score").toString());
						} else {
							String score = "NA";

							ob.put("Action",
									"<a href='#'onclick='RuleDescription1(\""
											+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
											+ capitalizeFirstLetter(
													sourceAsMap.get("kibana.alert.rule.severity").toString())
											+ "\"" + ",\"" + score + "\"" + ",\"" + id + "\"" + ",\""
											+ escapeJavaScriptString(sourceAsMap.get("kibana.alert.reason").toString())
											+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.workflow_status").toString()
											+ "\",\"" + hit.getIndex().toString() + "\")'" + ">"
											+ "<i class='fa fa-solid fa-expand'></i></a>");
							ob.put("Risk", "NA");
							if (sourceAsMap.get("kibana.alert.rule.severity").toString().equalsIgnoreCase("high")) {
								ob.put("Risk", "73");

							}
						}

						if (sourceAsMap.containsKey("ip_ADDRESS")) {

							ob.put("Hostip", sourceAsMap.get("ip_ADDRESS").toString());
						} else if (sourceAsMap.containsKey("sourceip")) {
							ob.put("Hostip", sourceAsMap.get("sourceip").toString());
						} else {

//							System.out.println("source" + sourceAsMap);
//							if(sourceAsMap.containsKey("h"))
							if (sourceAsMap.containsKey("host") == false) {
								System.out.println("inside host not found block on click");
								if (sourceAsMap.containsKey("logger_ip")) {
//									System.out.println("inside host not found block on click");
									String loggerIp = sourceAsMap.get("logger_ip").toString();
									String loggerIpWithoutBrackets = loggerIp.replace("[", "").replace("]", "");

									ob.put("Hostip", loggerIpWithoutBrackets);
								} else {
									ob.put("Hostip", "NA");
								}
							} else {

								if (sourceAsMap.containsKey("host")) {
									if (sourceAsMap.get("host") == null) {
										ob.put("Hostip", "NA");
									} else {

										Map<Object, Object> host = (Map<Object, Object>) sourceAsMap.get("host");
										System.out.println("host value:::::::::::::" + host);
										if (host.containsKey("hostname")) {

											String hostname = host.get("hostname").toString();

											ob.put("Hostip", hostname.replace("[", "").replace("]", ""));
										}

										else if (host.containsKey("ip")) {

											String hostname = host.get("ip").toString();

											ob.put("Hostip", hostname.replace("[", "").replace("]", ""));
										} else {
											ob.put("Hostip", "NA");
										}

									}
								} else {
									ob.put("Hostip", "NA");
								}

							}

						}

						if (sourceAsMap.containsKey("kibana.alert.status")) {

							// System.out.println("inside alert status");
//						System.out.println("status"+sourceAsMap.get("kibana.alert.status").toString());
							ob.put("status", sourceAsMap.get("kibana.alert.status").toString());
						} else {

							ob.put("status", "open");
						}
						if (sourceAsMap.containsKey("kibana.alert.workflow_status")) {
							// System.out.println("inside workflow status");
							// System.out.println("status" +
							// sourceAsMap.get("kibana.alert.workflow_status").toString());
							ob.put("status", sourceAsMap.get("kibana.alert.workflow_status").toString());
						} else {
							ob.put("status", "open");
						}

						if (sourceAsMap.containsKey("message")) {
							ob.put("Message", sourceAsMap.get("message").toString().replaceAll("\\s+", " ")
									.replaceAll("(.{100})", "$1\n"));
						} else {

							if (sourceAsMap.containsKey("event.original")) {
								ob.put("Message", sourceAsMap.get("event.original").toString().replaceAll("\\s+", " ")
										.replaceAll("(.{100})", "$1\n"));
							} else {
								ob.put("Message", "NA");
							}
						}
						
						
						// encrypted ip
						
						String ipHost = "";
						if (sourceAsMap.containsKey("logger_ip")) {
							ipHost = sourceAsMap.get("logger_ip").toString();

							ipHost = ipHost.replaceAll("\\[", "").replaceAll("\\]", "");
							ob.put("Hostip", sourceAsMap.get("logger_ip").toString().replaceAll("\\[", "")
									.replaceAll("\\]", ""));
						} else {
							ipHost = "NA";
							ob.put("Hostip", "NA");
						}
						
						  if (sourceAsMap.containsKey("host")) {
								Map<Object, Object> objectip = (Map<Object, Object>) sourceAsMap.get("host");

								Object ipObject = objectip.get("ip");

								if (ipObject != null) {
									System.out.println("[INFO] NOT NULL []" + ipObject);

									// Handle JSONArray
									if (ipObject instanceof JSONArray) {
										for (Object str : (JSONArray) ipObject) {
											try {
												InetAddress address = InetAddress.getByName((String) str);
												if (address instanceof Inet4Address) {
													ipHost = address.getHostAddress();
													break; // Stop after getting the first valid IPv4 address
												}
											} catch (Exception e) {
												System.out.println("[ERROR] Unable to resolve IP for: " + str);
											}
										}
									}

									// Handle String array
									else if (ipObject instanceof String[]) {
										for (String str : (String[]) ipObject) {
											try {
												InetAddress address = InetAddress.getByName(str);
												if (address instanceof Inet4Address) {
													ipHost = address.getHostAddress();
													break;
												}
											} catch (Exception e) {
												System.out.println("[ERROR] Unable to resolve IP for: " + str);
											}
										}
									}
									// Handle ArrayList
									else if (ipObject instanceof ArrayList) {
										for (String str : (ArrayList<String>) ipObject) {
											try {
												InetAddress address = InetAddress.getByName(str);
												if (address instanceof Inet4Address) {
													ipHost = address.getHostAddress();
													break;
												}
											} catch (Exception e) {
												System.out.println("[ERROR] Unable to resolve IP for: " + str);
											}
										}
									}
									// Handle single string case
									else {
										try {
											InetAddress address = InetAddress.getByName((String) ipObject);
											if (address instanceof Inet4Address) {
												ipHost = address.getHostAddress();
											}
										} catch (Exception e) {
											System.out.println("[ERROR] Unable to resolve IP for: " + ipObject);
										}
									}

									// ✅ Encrypt IP before putting in JSON
									if (ipHost != null && !ipHost.isEmpty()) {
										String encryptedIp;
										try {
											encryptedIp = Base64.getEncoder().encodeToString(ipHost.getBytes());
										} catch (Exception e) {
											encryptedIp = "ENC_ERR";
										}

										ob.put("HostipE", encryptedIp); // encrypted IP
										ob.put("FullHostip", ipHost); // original IP
									} else {
										ob.put("HostipE", "NA");
										ob.put("FullHostip", "NA");
									}


								} else {
									if (objectip.containsKey("name")) {
										try {
											InetAddress address = InetAddress.getByName((String) objectip.get("name"));

											ipHost = address.getHostAddress(); // ✅ fixed (no redeclaration)

											// ✅ Encrypt hostname resolved IP
											String encryptedIp;
											try {
												encryptedIp = Base64.getEncoder().encodeToString(ipHost.getBytes());
											} catch (Exception e) {
												encryptedIp = "ENC_ERR";
											}

											ob.put("HostipE", encryptedIp);
											ob.put("FullHostip", ipHost);

										} catch (Exception e) {
											ob.put("HostipE", "NA");
											ob.put("FullHostip", "NA");
											System.out.println(
													"[ERROR] Unable to resolve IP for host name: " + objectip.get("name"));
										}
									} else {
										ob.put("HostipE", "NA");
										ob.put("FullHostip", "NA");
									}
									System.out.println("[INFO] String []" + ob);
								}
							} else {
								ob.put("HostipE", "NA");
								ob.put("FullHostip", "NA");
							}
						
						

						if (arr.length() < 200) {
							arr.put(ob);
						} else {
							break;
						}

					}

				}

			}
//			System.out.println("Array of list :"+arr);
			// System.out.println("json allindices finalllll>>>>>>>>>>>>>>" + arr);

		} catch (Exception e) {
			e.printStackTrace();
		}
		ElasticConnection.closeconnection();
		return arr;

	}

	public JSONArray RulelistingBySeverity_bk(String severity, String status, String timerange) {

		JSONArray arr = new JSONArray();

		try {
			String[] indices = ElasticConnection.indexExistNames();

			for (String action : indices) {
				BoolQueryBuilder boolQuery = QueryBuilders.boolQuery(); // Create a new instance for each index

				SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
				RangeQueryBuilder rangeQuery = ElasticConnection.createRangeQuery(timerange);
				boolQuery.must(rangeQuery);

				searchSourceBuilder.sort("@timestamp", SortOrder.DESC);
				searchSourceBuilder.size(200);

				if (action.equalsIgnoreCase(AppData.ALERT_INDEX)) {
					if (status.equalsIgnoreCase("all")) {
						boolQuery.must(QueryBuilders.matchAllQuery());
					} else {
						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
								status);
						boolQuery.must(termsQuery2);
					}

					TermQueryBuilder termBuilder3 = QueryBuilders.termQuery("kibana.alert.severity",
							severity.toLowerCase());
					boolQuery.must(termBuilder3);
					boolQuery.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));
				} else {
					if (status.equalsIgnoreCase("all")) {
						boolQuery.must(QueryBuilders.matchAllQuery());
					} else {
						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
								status);
						boolQuery.must(termsQuery2);
					}

					TermQueryBuilder termBuilder3 = QueryBuilders.termQuery("kibana.alert.rule.severity",
							severity.toLowerCase());
					boolQuery.must(termBuilder3);
				}

				searchSourceBuilder.query(boolQuery);
				// System.out.println("inside severity custom for severity" +
				// severity.toLowerCase());

				SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder, action);
//	            System.out.println("searchResponse onclick.getHits().getTotalHits().value:"
//	                    + searchResponse.getHits().getTotalHits().value);

//				searchResponse = ElasticConnection.searchrequest(searchSourceBuilder, action);
				if (searchResponse != null) {

					SearchHits hits = searchResponse.getHits();

					for (SearchHit hit : hits.getHits()) {

						JSONObject ob = new JSONObject();
						String id = hit.getId(); // Get document ID
						// String indexname=hit.getIndex();
						// ob.put("type1", "<i class='fa fa-solid fa-expand'></i>");

						ob.put("Type1",
								"<a href='#' data-toggle='modal' data-target='#actionTakenModel'onclick='viewjsonnnn(\""
										+ id + "\")'><i class='fa fa-solid fa-expand' style='color:green;'></i></a>");
						Map<String, Object> sourceAsMap = hit.getSourceAsMap();
						if (sourceAsMap.get("kibana.alert.reason") == null) {
							ob.put("alertreason", "NA");
						} else {
							ob.put("alertreason", sourceAsMap.get("kibana.alert.reason").toString());
						}

						String isoInstantString = sourceAsMap.get("@timestamp").toString(); // Example ISO Instant
						Instant instant = Instant.parse(isoInstantString);

						ZoneId indianTimeZone = ZoneId.of("Asia/Kolkata");
						ZonedDateTime indianTimestamp = instant.atZone(indianTimeZone);

						DateTimeFormatter indianTimestampFormat = DateTimeFormatter
								.ofPattern("dd-MM-yyyy HH:mm:ss.SSS");

						String indianTimestampString = indianTimestamp.format(indianTimestampFormat);
						//
						ob.put("DateTime", indianTimestampString);

						if (sourceAsMap.containsKey("kibana.alert.rule.severity")) {

							if (sourceAsMap.get("kibana.alert.rule.severity").toString().equalsIgnoreCase("low")) {

								ob.put("severity",
										"<font color='#607d3b;'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.severity").toString())
												+ "</font>");

//								ob.put("rulename", "<a color='#607d3b;' onclick='viewrulename11(\""
//										+ escapeForJavaScript(sourceAsMap.get("kibana.alert.rule.name")) + "\",\""
//										+ escapeForJavaScript(id) + "\")>"
//										+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.rule.name").toString())
//										+ "</a>");
								ob.put("rulename",
										"<font color='#607d3b'  style='cursor:pointer' onclick='viewrulename11(\""
												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\"" + id
												+ "\")'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.name").toString())
												+ "</font>");

							} else if (sourceAsMap.get("kibana.alert.rule.severity").toString()
									.equalsIgnoreCase("medium")) {
								ob.put("severity",
										"<font color='#ffb216;'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.severity").toString())
												+ "</font>");
								ob.put("rulename",
										"<font color='#ffb216'  style='cursor:pointer' onclick='viewrulename11(\""
												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\"" + id
												+ "\")'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.name").toString())
												+ "</font>");

//								ob.put("rulename", "<a color='#ffb216;' onclick='viewrulename11(\""
//										+ escapeForJavaScript(sourceAsMap.get("kibana.alert.rule.name")) + "\",\""
//										+ escapeForJavaScript(id) + "\")>"
//										+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.rule.name").toString())
//										+ "</a>");

							}

							else if (sourceAsMap.get("kibana.alert.rule.severity").toString()
									.equalsIgnoreCase("high")) {
								ob.put("severity",
										"<font color='#f38701;'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.severity").toString())
												+ "</font>");

//								ob.put("rulename", "<a color='#f38701;' onclick='viewrulename11(\""
//										+ escapeForJavaScript(sourceAsMap.get("kibana.alert.rule.name")) + "\",\""
//										+ escapeForJavaScript(id) + "\")>"
//										+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.rule.name").toString())
//										+ "</a>");
								ob.put("rulename",
										"<font color='#f38701;'  style='cursor:pointer' onclick='viewrulename11(\""
												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\"" + id
												+ "\")'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.name").toString())
												+ "</font>");

//								ob.put("rulename",
//										"<font color='#f38701;' onclick='viewrulename11(\""
//												+ escapeForJavaScript(sourceAsMap.get("kibana.alert.rule.name"))
//												+ "\",\"" + escapeForJavaScript(id) + "\")>"
//												+ capitalizeFirstLetter(
//														sourceAsMap.get("kibana.alert.rule.name").toString())
//												+ "</font>");
							}

							else if (sourceAsMap.get("kibana.alert.rule.severity").toString()
									.equalsIgnoreCase("critical")) {
								ob.put("severity",
										"<font color='#a73333;'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.severity").toString())
												+ "</font>");

//								ob.put("rulename",
//										"<a color='#a73333'  style='cursor:pointer' onclick='RuleDescription(\""
//												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
//												+ action + "\")'>" + capitalizeFirstLetter(
//														sourceAsMap.get("kibana.alert.rule.name").toString())
//												+ "</a>");
//							
								ob.put("rulename",
										"<font color='#a73333;'  style='cursor:pointer' onclick='viewrulename11(\""
												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\"" + id
												+ "\")'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.name").toString())
												+ "</font>");
							}

						}
						ob.put("id", id);

//						ob.put("type", "alert");

						if (sourceAsMap.containsKey("kibana.alert.risk_score")) {

							ob.put("Action",
									"<a href='#'onclick='RuleDescription1(\""
											+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
											+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
											+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.risk_score").toString()
											+ "\"" + ",\"" + id + "\"" + ",\""
											+ escapeJavaScriptString(sourceAsMap.get("kibana.alert.reason").toString())
											+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.workflow_status").toString()
											+ "\"" + ",\"" + hit.getIndex().toString() + "\")'" + ">"
											+ "<i class='fa fa-solid fa-expand'></i></a>");
							// System.out.println("escape character ::"+escapeJavaScriptString(
							// sourceAsMap.get("kibana.alert.reason").toString()));
							ob.put("Risk", sourceAsMap.get("kibana.alert.risk_score").toString());
						} else if (sourceAsMap.containsKey("kibana.alert.rule.risk_score")) {
							// String score = "NA";

							ob.put("Action",
									"<a href='#'onclick='RuleDescription1(\""
											+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
											+ capitalizeFirstLetter(
													sourceAsMap.get("kibana.alert.rule.severity").toString())
											+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.rule.risk_score").toString()
											+ "\"" + ",\"" + id + "\"" + ",\""
											+ escapeJavaScriptString(sourceAsMap.get("kibana.alert.reason").toString())
											+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.workflow_status") + "\",\""
											+ hit.getIndex().toString() + "\")'" + ">"
											+ "<i class='fa fa-solid fa-expand'></i></a>");
							// System.out.println("escape character ::"+escapeJavaScriptString(
							// sourceAsMap.get("kibana.alert.reason").toString()));
							ob.put("Risk", sourceAsMap.get("kibana.alert.rule.risk_score").toString());
						} else {
							String score = "NA";

							ob.put("Action",
									"<a href='#'onclick='RuleDescription1(\""
											+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
											+ capitalizeFirstLetter(
													sourceAsMap.get("kibana.alert.rule.severity").toString())
											+ "\"" + ",\"" + score + "\"" + ",\"" + id + "\"" + ",\""
											+ escapeJavaScriptString(sourceAsMap.get("kibana.alert.reason").toString())
											+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.workflow_status") + "\",\""
											+ hit.getIndex().toString() + "\")'" + ">"
											+ "<i class='fa fa-solid fa-expand'></i></a>");
							// System.out.println("escape character ::"+escapeJavaScriptString(
							// sourceAsMap.get("kibana.alert.reason").toString()));

							ob.put("Risk", "NA");
							if (sourceAsMap.get("kibana.alert.rule.severity").toString().equalsIgnoreCase("high")) {
								ob.put("Risk", "73");

							}
						}

						if (sourceAsMap.containsKey("ip_ADDRESS")) {

							ob.put("Hostip", sourceAsMap.get("ip_ADDRESS").toString());
						} else if (sourceAsMap.containsKey("sourceip")) {
							ob.put("Hostip", sourceAsMap.get("sourceip").toString());
						} else {

//							System.out.println("source" + sourceAsMap);

							if (sourceAsMap.containsKey("host") == false) {
								System.out.println("inside host not found block alert dashboard");
								if (sourceAsMap.containsKey("logger_ip")) {
									String loggerIp = sourceAsMap.get("logger_ip").toString();
									String loggerIpWithoutBrackets = loggerIp.replace("[", "").replace("]", "");
									ob.put("Hostip", loggerIpWithoutBrackets);
								} else {
									ob.put("Hostip", "NA");
								}
							} else {

								if (sourceAsMap.containsKey("host")) {

									Map<Object, Object> host1 = (Map<Object, Object>) sourceAsMap.get("host");

									if (host1 == null) {
										ob.put("Hostip", "NA");
									}
									if (sourceAsMap.containsKey("host")) {

										Map<Object, Object> host = (Map<Object, Object>) sourceAsMap.get("host");

										if (host == null) {
											ob.put("Hostip", "NA");
										} else {
											if (host.containsKey("hostname")) {
												String hostname = host.get("hostname").toString();
												ob.put("Hostip", hostname.replace("[", "").replace("]", ""));

											} else if (host.containsKey("ip")) {

												String hostname = host.get("ip").toString();
												ob.put("Hostip", hostname.replace("[", "").replace("]", ""));

											} else {

												ob.put("Hostip", "NA");
											}

										}
									}
								} else {
									ob.put("Hostip", "NA");
								}

							}

						}

						if (sourceAsMap.containsKey("kibana.alert.status")) {

							// System.out.println("inside alert status");
//						System.out.println("status"+sourceAsMap.get("kibana.alert.status").toString());
							ob.put("status", sourceAsMap.get("kibana.alert.status").toString());
						} else {

							ob.put("status", "open");
						}
						if (sourceAsMap.containsKey("kibana.alert.workflow_status")) {
							// System.out.println("inside workflow status");
							// System.out.println("status" +
							// sourceAsMap.get("kibana.alert.workflow_status").toString());
							ob.put("status", sourceAsMap.get("kibana.alert.workflow_status").toString());
						} else {
							ob.put("status", "open");
						}

						if (sourceAsMap.containsKey("message")) {
							ob.put("Message", sourceAsMap.get("message").toString().replaceAll("\\s+", " ")
									.replaceAll("(.{100})", "$1\n"));
						} else {
							ob.put("Message", "NA");
						}

//						ob.put("rulename",
//								"<font color='#a73333;'  style='cursor:pointer' onclick='viewrulename11(\""
//										+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\"" + id
//										+ "\")'>"
//										+ capitalizeFirstLetter(
//												sourceAsMap.get("kibana.alert.rule.name").toString())
//										+ "</font>");

						arr.put(ob);
					}

				}

			}
//			System.out.println("Array of list :"+arr);
			System.out.println("json allindices finalllll>>>>>>>>>>>>>>" + arr);

		} catch (Exception e) {
			e.printStackTrace();
		}
		ElasticConnection.closeconnection();
		return arr;

	}

	public JSONArray getSeverityPieChartOnClick(String severity, String status, String timerange) throws IOException {
//	    JSONArray severr = new JSONArray();
//
//	    try {
//	        System.out.println("Inside pie chart method on click"+status);
//
//	        RangeQueryBuilder rangeQuery = ElasticConnection.createRangeQuery(timerange);
//	        SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
//	        BoolQueryBuilder boolQuery1 = QueryBuilders.boolQuery();
//
//	        searchSourceBuilder.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));
//
//	        String[] indices = ElasticConnection.indexExistNames();
//
//	        long low = 0;
//	        long medium = 0;
//	        long high = 0;
//	        long critical = 0;
//	        TermsAggregationBuilder aggregation =null;
//	        for (int j = 0; j < indices.length; ++j) {
//	            String indexes = indices[j];
//
//	            if (indexes.equalsIgnoreCase(AppData.ALERT_INDEX)) {
//	                if (status.equalsIgnoreCase("all")) {
//	                    boolQuery1.must(QueryBuilders.matchAllQuery());
//	                } else {
//	                    TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status", status);
//	                    boolQuery1.must(termsQuery2);
//	                }
//	                TermsQueryBuilder termsQuery3 = QueryBuilders.termsQuery("kibana.alert.severity", severitylevel.toLowerCase());
//	                boolQuery1.must(termsQuery3);
//	                 aggregation = AggregationBuilders.terms("severity_agg" + j)
//		                    .field("kibana.alert.severity").size(2000);
//	                 searchSourceBuilder.aggregation(aggregation);
//	            } else {
//	                if (status.equalsIgnoreCase("all")) {
//	                    boolQuery1.must(QueryBuilders.matchAllQuery());
//	                } else {
//	                    TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status", status);
//	                    boolQuery1.must(termsQuery2);
//	                }
//	                TermsQueryBuilder termsQuery3 = QueryBuilders.termsQuery("kibana.alert.rule.severity", severitylevel.toLowerCase());
//	                boolQuery1.must(termsQuery3);
//	                 aggregation = AggregationBuilders.terms("severity_agg" + j)
//		                    .field("kibana.alert.rule.severity").size(2000);
//	                 searchSourceBuilder.aggregation(aggregation);
//	            }
//
//	            boolQuery1.must(rangeQuery);
//
//	            // Create the aggregation outside the loop
//	           
//	            
//	          
//	            //searchSourceBuilder.size(0);
//	            searchSourceBuilder.query(boolQuery1);
//
//	            SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder, indexes);
//
//	            System.out.println("piechart:" + searchResponse.getHits().getTotalHits().value);
//
//	            if (searchResponse != null && searchResponse.getAggregations() != null) {
//	                Terms computerNameTerms = searchResponse.getAggregations().get("severity_agg" + j);
//	                System.out.println("computerNameTerms:" + computerNameTerms.getBuckets());
//
//	                for (Terms.Bucket bucket : computerNameTerms.getBuckets()) {
//	                    String computerName = bucket.getKeyAsString();
//	                    if (computerName.equalsIgnoreCase("low")) {
//	                        low = low + bucket.getDocCount();
//	                    } else if (computerName.equalsIgnoreCase("medium")) {
//	                        medium = medium + bucket.getDocCount();
//	                    } else if (computerName.equalsIgnoreCase("high")) {
//	                        high = high + bucket.getDocCount();
//	                    } else if (computerName.equalsIgnoreCase("critical")) {
//	                        critical = critical + bucket.getDocCount();
//	                    }
//	                }
//	            }
//	        }
//
//	        JSONObject severity = new JSONObject();
//	        severity.put("low", low);
//	        severity.put("medium", medium);
//	        severity.put("high", high);
//	        severity.put("critical", critical);
//	        severr.put(severity);
//
//	        System.out.println("arr jsonData pie severity:::::" + severr);
//
//	    } catch (Exception e) {
//	        e.printStackTrace();
//	    }
//
//	    System.out.println("Result json::::" + severr);
//	    ElasticConnection.closeconnection();
		HashMap<String, Long> hostIpCountMap = new HashMap<>();
		JSONArray arr = new JSONArray();
		long low = 0;
		long medium = 0;
		long high = 0;
		long critical = 0;
		try {
			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			RangeQueryBuilder rangeQuery = ElasticConnection.createRangeQuery(timerange);

			searchSourceBuilder.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));

			TermsAggregationBuilder termsAggregation = null;
			TermsAggregationBuilder severityAggregation = null;
			// TermsQueryBuilder termsQuery2 = null;
			// TermQueryBuilder termBuilder3 = null;
			String[] indices = ElasticConnection.indexExistNames();
			String[] array;

			for (int length = (array = indices).length, j = 0; j < length; ++j) {
				String index2 = array[j];

				BoolQueryBuilder boolQuery1 = QueryBuilders.boolQuery(); // Initialize inside the loop

				if (index2.equalsIgnoreCase(AppData.ALERT_INDEX)) {
					termsAggregation = AggregationBuilders.terms("kibana_alert_rule_name_count" + j)
							.field("kibana.alert.severity").size(2000);
					if (status.equalsIgnoreCase("all")) {
						boolQuery1.must(QueryBuilders.matchAllQuery());
					} else {
						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
								status);
						boolQuery1.must(termsQuery2);

					}
					TermsQueryBuilder termBuilder3 = QueryBuilders.termsQuery("kibana.alert.severity",
							severity.toLowerCase());
					boolQuery1.must(termBuilder3);
					boolQuery1.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));
					severityAggregation = AggregationBuilders.terms("kibana_alert_severity_count" + j)
							.field("kibana.alert.severity").size(2000);

				} else {
					termsAggregation = AggregationBuilders.terms("kibana_alert_rule_name_count" + j)
							.field("kibana.alert.rule.severity").size(2000);
					if (status.equalsIgnoreCase("all")) {
						boolQuery1.must(QueryBuilders.matchAllQuery());
					} else {
						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
								status);

						boolQuery1.must(termsQuery2);

					}
					TermsQueryBuilder termBuilder3 = QueryBuilders.termsQuery("kibana.alert.rule.severity",
							severity.toLowerCase());

					boolQuery1.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));
					boolQuery1.must(termBuilder3);
//		                severityAggregation = AggregationBuilders
//		                        .terms("kibana_alert_severity_count" + j)
//		                        .field("kibana.alert.rule.severity").size(2000);
				}

				boolQuery1.must(rangeQuery);
				searchSourceBuilder.query(boolQuery1);
				searchSourceBuilder.aggregation(termsAggregation);

				SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder, index2);
				System.out.println("pichart: onclick:" + searchResponse);
				if (searchResponse != null && searchResponse.getAggregations() != null) {
					Terms computerNameTerms = searchResponse.getAggregations().get("kibana_alert_rule_name_count" + j);

					for (Terms.Bucket bucket : computerNameTerms.getBuckets()) {
						String computerName = bucket.getKeyAsString();
						long eventCount = bucket.getDocCount();

						System.out.println("computerNameTerms:" + computerName);
						System.out.println("eventCount:" + eventCount);
						if (computerName.equalsIgnoreCase("low")) {
							low = low + eventCount;
						} else if (computerName.equalsIgnoreCase("medium")) {
							medium = medium + eventCount;
						} else if (computerName.equalsIgnoreCase("high")) {
							high = high + eventCount;
						} else if (computerName.equalsIgnoreCase("critical")) {
							critical = critical + eventCount;
						}
					}
				}

			}

			JSONObject severity1 = new JSONObject();
			severity1.put("low", low);
			severity1.put("medium", medium);
			severity1.put("high", high);
			severity1.put("critical", critical);
			arr.put(severity1);
			System.out.println("arr jsonData pie onclcik severity:::::" + arr);
		} catch (Exception e) {
			e.printStackTrace();
		}

		return arr;

	}

	public JSONArray Rulelisting(String status, String timerange) {
		
		
		// System.out.println("inside alert dashboard listing:::::");

		JSONArray arr = new JSONArray();
		JSONArray test = new JSONArray();

		ElasticConnection ElasticConnection = new ElasticConnection();

		try {

			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();

			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();

			RangeQueryBuilder rangeQuery = ElasticConnection.createRangeQuery(timerange); // End of the current day
//				RangeQueryBuilder rangeQuery = null;

//				rangeQuery = QueryBuilders.rangeQuery("@timestamp").gte("now/d").lt("now");

			boolQuery.must(rangeQuery);
			// boolQuery.must(termsQuery1);
			boolQuery.must(QueryBuilders.matchAllQuery());
//				searchSourceBuilder.query(boolQuery);

			searchSourceBuilder.sort("@timestamp", SortOrder.DESC);
			// Set the starting point of the results
			// searchSourceBuilder.from(0); // Start from the first result

			// Set the number of results to retrieve
			// searchSourceBuilder.size(200); // Retrieve up to 200 results

			// Limit to 200 hits
			searchSourceBuilder.size(200);

			SearchResponse searchResponse = null;

			String[] indices = ElasticConnection.indexExistNames();

			// System.out.println("indices 23:"+ Arrays.toString(indices));

			String indexname = "";

			for (String action : indices) {

				// System.out.println(" hiii");

				indexname = action;

				// System.out.println("indexname 23:"+indexname);

				if (indexname.equalsIgnoreCase(AppData.ALERT_INDEX)) {
					// boolQuery.must(QueryBuilders.existsQuery("source.geo.location"));
					if (status.equalsIgnoreCase("all")) {

						boolQuery.must(QueryBuilders.matchAllQuery());

//							searchSourceBuilder.query(boolQuery);
					} else {
						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
								status);
						boolQuery.must(termsQuery2);

					}
					boolQuery.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));

				} else {
					if (status.equalsIgnoreCase("all")) {
						boolQuery.must(QueryBuilders.matchAllQuery());
//							searchSourceBuilder.query(boolQuery);

					} else {
						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
								status);
						boolQuery.must(termsQuery2);
//							searchSourceBuilder.query(boolQuery);
					}

				}
				searchSourceBuilder.query(boolQuery);
				searchResponse = ElasticConnection.searchrequest(searchSourceBuilder, action);

				// System.out.println("searchResponse 23:"+searchResponse);
				if (searchResponse != null) {
					SearchHits hits = searchResponse.getHits();
					// System.out.println("Total Hits from Elasticsearch 23: " +
					// hits.getTotalHits().value);
					System.out.println("Index vvvvvvv 23: " + action + ", Hits 23: " + hits.getHits().length);
					for (SearchHit hit : hits.getHits()) {

						// if (arr.length() >= 200) break; // Limit the results to 200

						JSONObject ob = new JSONObject();
						String id = hit.getId(); // Get document ID
						// String indexname=hit.getIndex();
						// ob.put("type1", "<i class='fa fa-solid fa-expand'></i>");

						ob.put("Type1",
								"<a href='#' data-toggle='modal' data-target='#actionTakenModel'onclick='viewjsonnnn(\""
										+ id + "\")'><i class='fa fa-solid fa-expand' style='color:green;'></i></a>");
						Map<String, Object> sourceAsMap = hit.getSourceAsMap();
						if (sourceAsMap.get("kibana.alert.reason") == null) {
							ob.put("alertreason", "NA");
						} else {
							ob.put("alertreason", sourceAsMap.get("kibana.alert.reason").toString());
						}

						String isoInstantString = sourceAsMap.get("@timestamp").toString(); // Example ISO Instant
						Instant instant = Instant.parse(isoInstantString);

						ZoneId indianTimeZone = ZoneId.of("Asia/Kolkata");
						ZonedDateTime indianTimestamp = instant.atZone(indianTimeZone);

						DateTimeFormatter indianTimestampFormat = DateTimeFormatter
								.ofPattern("dd-MM-yyyy HH:mm:ss.SSS");

						String indianTimestampString = indianTimestamp.format(indianTimestampFormat);
						//
						ob.put("DateTime", indianTimestampString);

						if (sourceAsMap.containsKey("kibana.alert.rule.severity")) {

							if (sourceAsMap.get("kibana.alert.rule.severity").toString().equalsIgnoreCase("low")) {

								ob.put("severity",
										"<font color='#607d3b;'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.severity").toString())
												+ "</font>");

//								ob.put("rulename", "<a color='#607d3b;' onclick='viewrulename11(\""
//										+ escapeForJavaScript(sourceAsMap.get("kibana.alert.rule.name")) + "\",\""
//										+ escapeForJavaScript(id) + "\")>"
//										+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.rule.name").toString())
//										+ "</a>");
								ob.put("rulename",
										"<font color='#607d3b'  style='cursor:pointer' onclick='viewrulename11(\""
												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\"" + id
												+ "\")'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.name").toString())
												+ "</font>");

							} else if (sourceAsMap.get("kibana.alert.rule.severity").toString()
									.equalsIgnoreCase("medium")) {
								ob.put("severity",
										"<font color='#ffb216;'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.severity").toString())
												+ "</font>");
								ob.put("rulename",
										"<font color='#ffb216'  style='cursor:pointer' onclick='viewrulename11(\""
												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\"" + id
												+ "\")'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.name").toString())
												+ "</font>");

//								ob.put("rulename", "<a color='#ffb216;' onclick='viewrulename11(\""
//										+ escapeForJavaScript(sourceAsMap.get("kibana.alert.rule.name")) + "\",\""
//										+ escapeForJavaScript(id) + "\")>"
//										+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.rule.name").toString())
//										+ "</a>");

							}

							else if (sourceAsMap.get("kibana.alert.rule.severity").toString()
									.equalsIgnoreCase("high")) {
								ob.put("severity",
										"<font color='#f38701;'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.severity").toString())
												+ "</font>");

//								ob.put("rulename", "<a color='#f38701;' onclick='viewrulename11(\""
//										+ escapeForJavaScript(sourceAsMap.get("kibana.alert.rule.name")) + "\",\""
//										+ escapeForJavaScript(id) + "\")>"
//										+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.rule.name").toString())
//										+ "</a>");
								ob.put("rulename",
										"<font color='#f38701;'  style='cursor:pointer' onclick='viewrulename11(\""
												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\"" + id
												+ "\")'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.name").toString())
												+ "</font>");

//								ob.put("rulename",
//										"<font color='#f38701;' onclick='viewrulename11(\""
//												+ escapeForJavaScript(sourceAsMap.get("kibana.alert.rule.name"))
//												+ "\",\"" + escapeForJavaScript(id) + "\")>"
//												+ capitalizeFirstLetter(
//														sourceAsMap.get("kibana.alert.rule.name").toString())
//												+ "</font>");
							}

							else if (sourceAsMap.get("kibana.alert.rule.severity").toString()
									.equalsIgnoreCase("critical")) {
								ob.put("severity",
										"<font color='#a73333;'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.severity").toString())
												+ "</font>");

//								ob.put("rulename",
//										"<a color='#a73333'  style='cursor:pointer' onclick='RuleDescription(\""
//												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
//												+ action + "\")'>" + capitalizeFirstLetter(
//														sourceAsMap.get("kibana.alert.rule.name").toString())
//												+ "</a>");
//							
								ob.put("rulename",
										"<font color='#a73333;'  style='cursor:pointer' onclick='viewrulename11(\""
												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\"" + id
												+ "\")'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.name").toString())
												+ "</font>");
							}

						} else if (sourceAsMap.containsKey("kibana.alert.severity")) {

							// System.out.println("in second");

							if (sourceAsMap.get("kibana.alert.severity").toString().equalsIgnoreCase("low")) {

								ob.put("severity",
										"<font color='#607d3b;'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.severity").toString())
												+ "</font>");

								ob.put("rulename",
										"<font color='#607d3b;'  style='cursor:pointer' onclick='viewrulename11(\""
												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\"" + id
												+ "\")'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.name").toString())
												+ "</font>");
//								ob.put("rulename",
//										"<font color='#607d3b'  style='cursor:pointer' onclick='viewrulename11(\""
//												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
//												+ action + "\")'>"
//												+ capitalizeFirstLetter(
//														sourceAsMap.get("kibana.alert.rule.name").toString())
//												+ "</font>");

							} else if (sourceAsMap.get("kibana.alert.severity").toString().equalsIgnoreCase("medium")) {
								ob.put("severity",
										"<font color='#ffb216'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.severity").toString())
												+ "</font>");

								ob.put("rulename",
										"<font color='#ffb216'  style='cursor:pointer' onclick='RuleDescription(\""
												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
												+ action + "\")'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.name").toString())
												+ "</font>");

//								ob.put("rulename",
//										"<font color='#ffb216'  style='cursor:pointer' onclick='RuleDescription(\""
//												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
//												+ action + "\")'>"
//												+ capitalizeFirstLetter(
//														sourceAsMap.get("kibana.alert.rule.name").toString())
//												+ "</font>");

							}

							else if (sourceAsMap.get("kibana.alert.severity").toString().equalsIgnoreCase("high")) {
								ob.put("severity",
										"<font color='#f38701;'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.severity").toString())
												+ "</font>");

								ob.put("rulename",
										"<font color='#f38701;'  style='cursor:pointer' onclick='RuleDescription(\""
												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
												+ action + "\")'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.name").toString())
												+ "</font>");

//								ob.put("rulename",
//										"<font color='#f38701'  style='cursor:pointer' onclick='RuleDescription(\""
//												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
//												+ action + "\")'>"
//												+ capitalizeFirstLetter(
//														sourceAsMap.get("kibana.alert.rule.name").toString())
//												+ "</font>");
							}

							else if (sourceAsMap.get("kibana.alert.severity").toString().equalsIgnoreCase("critical")) {
								ob.put("severity",
										"<font color='#a73333;'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.severity").toString())
												+ "</font>");
//								f38701

								ob.put("rulename",
										"<font color='#a73333;'  style='cursor:pointer' onclick='RuleDescription(\""
												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
												+ action + "\")'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.name").toString())
												+ "</font>");

//								ob.put("rulename",
//										"<font color='#a73333'  style='cursor:pointer' onclick='RuleDescription(\""
//												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
//												+ action + "\")'>"
//												+ capitalizeFirstLetter(
//														sourceAsMap.get("kibana.alert.rule.name").toString())
//												+ "</font>");
//								
							}

						}

						ob.put("id", id);

//							ob.put("type", "alert");

						String executable = null;
//						if(indexname.equalsIgnoreCase(AppData.ALERT_INDEX))
//						{
						if (sourceAsMap.containsKey("process")) {

							// executable = executable.replace("\\", "\\\\");
							Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("process");
							if (objectprocess.containsKey("executable")) {
								// Object executeObject = objectprocess.get("executable");

								executable = objectprocess.get("executable").toString().replace("\\", "\\\\");
								// System.out.println("executable:::"+executable);
//									ob.put("Path", executable);

							}
						} else {
							executable = "NA";
//								ob.put("Path", "NA");

						}

						String ipV4 = "";
						if (sourceAsMap.containsKey("source")) {
							Map<Object, Object> objectip = (Map<Object, Object>) sourceAsMap.get("source");

							Object ipObject = objectip.get("ip");
							// String ipV4 = "NA";
							if (ipObject != null) {
								System.out.println("[INFO] NOT NULL []" + ipObject);
								if (ipObject instanceof JSONArray) {

									// System.out.println("[INFO] String []" + ipObject);

									for (Object str : (JSONArray) ipObject) {
										System.out.println("" + str);

										InetAddress address = InetAddress.getByName((String) str);

										if (address instanceof Inet4Address) {
											ipV4 = (String) str;
											// your IP is IPv4
										} else if (address instanceof Inet6Address) {
											// ipv6 = (String) str;
											// your IP is IPv6
										}

									}
								} else if (ipObject instanceof String[]) {

									// System.out.println("--->" + ipObject);
									for (String str : (String[]) ipObject) {
										System.out.println("" + str);

										InetAddress address = InetAddress.getByName((String) str);

										if (address instanceof Inet4Address) {
											ipV4 = (String) str;
											// your IP is IPv4
										} else if (address instanceof Inet6Address) {
											// ipv6 = (String) str;
											// your IP is IPv6
										}
									}
								} else if (ipObject instanceof ArrayList) {

									for (String str : (ArrayList<String>) ipObject) {
										// System.out.println("" + str);

										InetAddress address = InetAddress.getByName((String) str);

										if (address instanceof Inet4Address) {
											ipV4 = (String) str;
											// your IP is IPv4
										} else if (address instanceof Inet6Address) {
											// ipv6 = (String) str;
											// your IP is IPv6
										}

									}

								} else {

									ipV4 = (String) ipObject;
								}

								ob.put("Sourceip", ipV4);
							} else {

								if (objectip.containsKey("name")) {

									ob.put("Sourceip", objectip.get("name"));
								} else {
									ob.put("Sourceip", "NA");
								}
								// System.out.println("[INFO] String []" + ob);

							}

						} else {
							ob.put("Sourceip", "NA");
						}

						if (sourceAsMap.containsKey("message")) {
							ob.put("Message", sourceAsMap.get("message"));
						} else {
							ob.put("Message", "NA");
						}

						String ipHost = "";
						if (sourceAsMap.containsKey("logger_ip")) {
							ipHost = sourceAsMap.get("logger_ip").toString();

							ipHost = ipHost.replaceAll("\\[", "").replaceAll("\\]", "");
							ob.put("Hostip", sourceAsMap.get("logger_ip").toString().replaceAll("\\[", "")
									.replaceAll("\\]", ""));
						} else {
							ipHost = "NA";
							ob.put("Hostip", "NA");
						}

						String name = null;
						if (sourceAsMap.containsKey("user")) {

							// String name;
							Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("user");
							if (objectprocess.containsKey("name")) {
								// Object executeObject = objectprocess.get("name");

								name = objectprocess.get("name").toString();
								System.out.println("name:::" + name);
								// ob.put("User", name);

							}
						} else {
							name = "NA";
							// ob.put("User", "NA");

						}

						String targetUserName = null;

						if (sourceAsMap.containsKey("winlog") && sourceAsMap.get("winlog") instanceof Map) {
							Map<Object, Object> winlogMap = (Map<Object, Object>) sourceAsMap.get("winlog");

							if (winlogMap.containsKey("event_data") && winlogMap.get("event_data") instanceof Map) {
								Map<Object, Object> eventDataMap = (Map<Object, Object>) winlogMap.get("event_data");

								if (eventDataMap.containsKey("TargetUserName")) {
									targetUserName = eventDataMap.get("TargetUserName").toString();
								}
							}
						}

						if (targetUserName != null) {
							System.out.println("TargetUserName: " + targetUserName);
						} else {
							targetUserName = "NA";
							// ob.put("User", "NA");

						}

						String rulename = sourceAsMap.get("kibana.alert.rule.name").toString();
						if (sourceAsMap.containsKey("rule")) {
							Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("rule");
							if (objectprocess.containsKey("name")) {
								// Object executeObject = objectprocess.get("name");

								rulename = objectprocess.get("name").toString();
								// System.out.println("name:::" + rulename);
								// ob.put("User", name);

							} else {
								rulename = "NA";
								// ob.put("User", "NA");

							}

						}

						System.out.println("rulename:::::::::::::::::PPPP" + rulename);

						if (sourceAsMap.containsKey("kibana.alert.risk_score")) {

							String status2 = sourceAsMap.get("kibana.alert.workflow_status").toString();
							if (status2.equalsIgnoreCase("open")) {

								ob.put("Action", "<a href='#'onclick='RuleDescription2(\""
										+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
										+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
										+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.risk_score").toString() + "\""
										+ ",\"" + id + "\"" + ",\"" + sourceAsMap.get("kibana.alert.reason").toString()

										+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.workflow_status").toString()

										+ "\")'" + ">" + "<i class='fas fa-indent' onclick='myaction(this,\"" + id
										+ "\",\"" + executable + "\", \"" + ipV4 + "\" ,\"" + name + "\" ,\"" + ipHost
										+ "\",\"" + targetUserName + "\", \"" + rulename + "\", \""
										+ (sourceAsMap.get("kibana.alert.rule.severity").toString())
										+ "\")' style='color: indianred;cursor: pointer;' title='Action'></i></a>");

							} else if (status2 != null && status2.trim().equalsIgnoreCase("closed")) {
								Object actionsObj = sourceAsMap.get("alert.rule.actions");

								String actions = (actionsObj != null) ? actionsObj.toString() : "";

								ob.put("Action", actions);
							}
							ob.put("Risk", sourceAsMap.get("kibana.alert.risk_score").toString());
						}

						if (sourceAsMap.containsKey("kibana.alert.risk_score") == false) {
							String score = "NA";

							String status2 = sourceAsMap.get("kibana.alert.workflow_status").toString();
							String severity = capitalizeFirstLetter(
									sourceAsMap.get("kibana.alert.severity").toString());
							System.out.println("Severity: " + severity);
							if (status2.equalsIgnoreCase("open")) {
								ob.put("Action", "<a href='#'onclick='RuleDescription2(\""
										+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
										+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
										+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.risk_score").toString() + "\""
										+ ",\"" + id + "\"" + ",\"" + sourceAsMap.get("kibana.alert.reason").toString()

										+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.workflow_status").toString()

										+ "\")'" + ">" + "<i class='fas fa-indent' onclick='myaction(this,\"" + id
										+ "\",\"" + executable + "\", \"" + ipV4 + "\" ,\"" + name + "\" ,\"" + ipHost
										+ "\",\"" + targetUserName + "\", \"" + rulename + "\", \""
										+ (sourceAsMap.get("kibana.alert.rule.severity").toString())
										+ "\")' style='color: indianred;cursor: pointer;' title='Action' ></i></a>");
							} else if (status2 != null && status2.trim().equalsIgnoreCase("closed")) {
								Object actionsObj = sourceAsMap.get("alert.rule.actions");

								String actions = (actionsObj != null) ? actionsObj.toString() : "";

								ob.put("Action", actions);
							}
							ob.put("Risk", "NA");
						}

//						if (sourceAsMap.containsKey("kibana.alert.risk_score")) {
//
//							ob.put("Action",
//									"<a href='#'onclick='RuleDescription1(\""
//											+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
//											+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
//											+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.risk_score").toString()
//											+ "\"" + ",\"" + id + "\"" + ",\""
//											+ escapeJavaScriptString(sourceAsMap.get("kibana.alert.reason").toString())
//											+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.workflow_status").toString()
//											+ "\"" + ",\"" + hit.getIndex().toString() + "\")'" + ">"
//											+ "<i class='fa fa-solid fa-expand'></i></a>");
//							
//							ob.put("Risk", sourceAsMap.get("kibana.alert.risk_score").toString());
//						} else if (sourceAsMap.containsKey("kibana.alert.rule.risk_score")) {
//							// String score = "NA";
//
//							ob.put("Action",
//									"<a href='#'onclick='RuleDescription1(\""
//											+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
//											+ capitalizeFirstLetter(
//													sourceAsMap.get("kibana.alert.rule.severity").toString())
//											+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.rule.risk_score").toString()
//											+ "\"" + ",\"" + id + "\"" + ",\""
//											+ escapeJavaScriptString(sourceAsMap.get("kibana.alert.reason").toString())
//											+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.workflow_status") + "\",\""
//											+ hit.getIndex().toString() + "\")'" + ">"
//											+ "<i class='fa fa-solid fa-expand'></i></a>");
//							
//							ob.put("Risk", sourceAsMap.get("kibana.alert.rule.risk_score").toString());
//						} else {
//
//						
//
//							String score = "NA";
//
//							String severity = null;
//							if (sourceAsMap.get("kibana.alert.rule.severity") != null) {
//								severity = sourceAsMap.get("kibana.alert.rule.severity").toString();
//							} else if (sourceAsMap.get("kibana.alert.severity") != null) {
//								severity = sourceAsMap.get("kibana.alert.severity").toString();
//							}
//
//							ob.put("Action", "<a href='#'onclick='RuleDescription1(\""
//									+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
//									+ capitalizeFirstLetter(severity) + "\"" + ",\"" + score + "\"" + ",\"" + id + "\""
//									+ ",\"" + escapeJavaScriptString(sourceAsMap.get("kibana.alert.reason").toString())
//									+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.workflow_status") + "\",\""
//									+ hit.getIndex().toString() + "\")'" + ">"
//									+ "<i class='fa fa-solid fa-expand'></i></a>");
//							
//
//							ob.put("Risk", "NA");
//
//							if (sourceAsMap.containsKey("kibana.alert.rule.severity")) {
//								if (sourceAsMap.get("kibana.alert.rule.severity").toString().equalsIgnoreCase("high")) {
//									ob.put("Risk", "73");
//
//								}
//							} else if (sourceAsMap.containsKey("kibana.alert.severity")) {
//
//								if (sourceAsMap.get("kibana.alert.severity").toString().equalsIgnoreCase("high")) {
//									ob.put("Risk", "73");
//								}
//
//							}
//
//						}

						if (sourceAsMap.containsKey("ip_ADDRESS")) {

							ob.put("Hostip", sourceAsMap.get("ip_ADDRESS").toString());
						} else if (sourceAsMap.containsKey("sourceip")) {
							ob.put("Hostip", sourceAsMap.get("sourceip").toString());
						} else {

//								System.out.println("source" + sourceAsMap);

							if (sourceAsMap.containsKey("host") == false) {
								// System.out.println("inside host not found block alert dashboard");
								if (sourceAsMap.containsKey("logger_ip")) {
									String loggerIp = sourceAsMap.get("logger_ip").toString();
									String loggerIpWithoutBrackets = loggerIp.replace("[", "").replace("]", "");
									ob.put("Hostip", loggerIpWithoutBrackets);
								} else {
									ob.put("Hostip", "NA");
								}
							} else {

								if (sourceAsMap.containsKey("host")) {

									Map<Object, Object> host1 = (Map<Object, Object>) sourceAsMap.get("host");

									if (host1 == null) {
										ob.put("Hostip", "NA");
									}
									if (sourceAsMap.containsKey("host")) {

										Map<Object, Object> host = (Map<Object, Object>) sourceAsMap.get("host");

										if (host == null) {
											ob.put("Hostip", "NA");
										} else {
											if (host.containsKey("hostname")) {
												String hostname = host.get("hostname").toString();
												ob.put("Hostip", hostname.replace("[", "").replace("]", ""));

											} else if (host.containsKey("ip")) {

												String hostname = host.get("ip").toString();
												ob.put("Hostip", hostname.replace("[", "").replace("]", ""));

											} else {

												ob.put("Hostip", "NA");
											}

										}
									}
								} else {
									ob.put("Hostip", "NA");
								}

							}

						}

						if (sourceAsMap.containsKey("kibana.alert.status")) {

							ob.put("status", sourceAsMap.get("kibana.alert.status").toString());
						} else {

							ob.put("status", "open");
						}
						if (sourceAsMap.containsKey("kibana.alert.workflow_status")) {

							ob.put("status", sourceAsMap.get("kibana.alert.workflow_status").toString());
						} else {
							ob.put("status", "open");
						}

						if (sourceAsMap.containsKey("message")) {
							ob.put("Message", sourceAsMap.get("message").toString().replaceAll("\\s+", " ")
									.replaceAll("(.{100})", "$1\n"));
						} else {
							if (sourceAsMap.containsKey("event.original")) {

								ob.put("Message", sourceAsMap.get("event.original").toString().replaceAll("\\s+", " ")
										.replaceAll("(.{100})", "$1\n"));
							} else {
								ob.put("Message", "NA");
							}

						}

						if (arr.length() < 200) {
							arr.put(ob);
						} else {
							break;
						}

					}

				}

			}

		} catch (Exception e) {
			e.printStackTrace();
			System.out.println("Exception rulelist :" + e);
		}
		ElasticConnection.closeconnection();

		System.out.println("Array length: " + arr.length());

		return arr;

	}

	public JSONArray TotalAlertSecurity(String timerange, String status) {

		JSONArray severr = new JSONArray();
		Long currentCount = 0L;
		Map<String, Long> hostIpCountMap = new HashMap<>();

		try {
			RangeQueryBuilder rangeQuery = ElasticConnection.createRangeQuery(timerange);

			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();

			TermsAggregationBuilder termsAggregation = null;
			String[] indices = ElasticConnection.indexExistNames();

			// Build a match-all query
			SearchResponse searchResponse = null;
			SearchSourceBuilder sourceBuilder = new SearchSourceBuilder();
			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery().must(rangeQuery) // Add your range query as a must
																					// clause
					.must(QueryBuilders.matchAllQuery());
//		        sourceBuilder.query(boolQuery);

			for (String index : indices) {
				if (index.equalsIgnoreCase(AppData.ALERT_INDEX)) {
					if (status.equalsIgnoreCase("all")) {
						boolQuery.must(QueryBuilders.matchAllQuery());

					} else {
						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
								status);
						boolQuery.must(termsQuery2);
					}
					boolQuery.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));
					sourceBuilder.query(boolQuery);

					searchResponse = ElasticConnection.searchrequest(sourceBuilder, index);

				} else {
					if (status.equalsIgnoreCase("all")) {
						boolQuery.must(QueryBuilders.matchAllQuery());

					} else {
						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
								status);
						boolQuery.must(termsQuery2);
					}
					sourceBuilder.query(boolQuery);

					searchResponse = ElasticConnection.searchrequest(sourceBuilder, index);

				}

				long totalCount = searchResponse.getHits().getTotalHits().value;
				System.out.println("totalCount soc:" + totalCount);
				JSONObject object = new JSONObject();
				object.put("Risk", totalCount);
				severr.put(totalCount);

			}

		} catch (Exception e) {
			e.printStackTrace();
		}
		ElasticConnection.closeconnection();

		System.out.println("in fseveity total_jarray method1: " + severr);
		return severr;
	}

	public JSONArray getseveritycount(String status, String timerange) {
		JSONArray severr = new JSONArray();
		Map<String, Long> hostIpCountMap = new HashMap<>();

		try {
			RangeQueryBuilder rangeQuery = ElasticConnection.createRangeQuery(timerange);

			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();

			TermsAggregationBuilder termsAggregation = null;
			String[] indices = ElasticConnection.indexExistNames();
			BoolQueryBuilder boolQuery1 = QueryBuilders.boolQuery().must(rangeQuery);
			for (int j = 0; j < indices.length; ++j) {
				String index2 = indices[j];

				if (index2.equalsIgnoreCase(AppData.ALERT_INDEX)) {
					termsAggregation = AggregationBuilders.terms("kibana.alert.rule.severity_count" + j)
							.field("kibana.alert.severity").size(2000);
					boolQuery1.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));
				} else {
					termsAggregation = AggregationBuilders.terms("kibana.alert.rule.severity_count" + j)
							.field("kibana.alert.rule.severity").size(2000);
				}

				searchSourceBuilder.aggregation(termsAggregation);
				searchSourceBuilder.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));

				searchSourceBuilder.query(boolQuery1);

				SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder, index2);

				if (searchResponse != null && searchResponse.getAggregations() != null) {
					// Process the aggregation result
//	                System.out.println("inside security:" + index2);

					Terms computerNameTerms = searchResponse.getAggregations()
							.get("kibana.alert.rule.severity_count" + j);
					for (Terms.Bucket bucket : computerNameTerms.getBuckets()) {
						String computerName = bucket.getKeyAsString();
						Long currentCount = hostIpCountMap.getOrDefault(computerName, 0L);
						hostIpCountMap.put(computerName, currentCount + bucket.getDocCount());
						// System.out.println("severity:" + computerName + " severity count:" +
						// bucket.getDocCount());
					}
				}
			}

			System.out.println("hostIpCountMap of severity" + hostIpCountMap);
			for (Map.Entry<String, Long> entry : hostIpCountMap.entrySet()) {
				String combinedKey = entry.getKey(); // Contains both alertRuleName and indexName
				long count = entry.getValue();

				// System.out.println("In if of all indices");

				JSONObject object = new JSONObject();

				object.put("name", combinedKey);
				object.put("y", count);

				severr.put(object);
			}

		} catch (Exception e) {
			e.printStackTrace();
		}
		ElasticConnection.closeconnection();

		System.out.println("in fseveity total_jarray method: " + severr);
		return severr;
	}

	public JSONArray distinct_Dist_AlrtByName(String status, String timerange) {

		JSONArray arr = new JSONArray();
//	    long distinctCount = 0;
		try {

			RangeQueryBuilder rangeQuery = ElasticConnection.createRangeQuery(timerange);

			AggregationBuilder aggregation = null;

			// indices code
			String[] indices = ElasticConnection.indexExistNames();

			// Build a match-all query
			SearchResponse searchResponse = null;

			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery().must(rangeQuery) // Add your range query as a must
																					// clause
					.must(QueryBuilders.matchAllQuery())
					.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));
			;

			SearchSourceBuilder sourceBuilder = new SearchSourceBuilder();

			for (String index : indices) {
				if (index.equalsIgnoreCase(AppData.ALERT_INDEX)) {
					if (status.equalsIgnoreCase("all")) {
						boolQuery.must(QueryBuilders.matchAllQuery());

					} else {
						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
								status);
						boolQuery.must(termsQuery2);
					}
					sourceBuilder.query(boolQuery).sort("@timestamp", SortOrder.DESC);
					aggregation = AggregationBuilders.cardinality("distinct_rulename").field("kibana.alert.rule.name");
					searchResponse = ElasticConnection.searchrequest(sourceBuilder, index);

				} else {
					if (status.equalsIgnoreCase("all")) {
						boolQuery.must(QueryBuilders.matchAllQuery());

					} else {
						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
								status);
						boolQuery.must(termsQuery2);
					}
					sourceBuilder.query(boolQuery).sort("@timestamp", SortOrder.DESC);
					aggregation = AggregationBuilders.cardinality("distinct_rulename").field("kibana.alert.rule.name");
					sourceBuilder.aggregation(aggregation);
					searchResponse = ElasticConnection.searchrequest(sourceBuilder, index);

				}
				//
//			QueryBuilder mustNotNAFilter = null;
//			
//			
//			mustNotNAFilter = QueryBuilders.boolQuery()
//					.mustNot(QueryBuilders.termQuery("kibana.alert.rule.name", "NA"));
//			
//			
//			
//			QueryBuilder query2 = QueryBuilders.boolQuery().must(rangeQuery).must(mustNotNAFilter);
//			// Create a source builder for the second index
//			sourceBuilder.query(query2);
//			sourceBuilder.sort("@timestamp", SortOrder.DESC);
//			

//			Cardinality aggregationIndices = searchResponse.getAggregations().get("distinct_rulename");
				// System.out.println("aggregation in Cardinality::" +
				// aggregationIndices.getValue());
//			distinctCount = aggregationIndices.getValue();

				Long val = searchResponse.getHits().getTotalHits().value;
				System.out.println("distinctCount  distinct_Dist_AlrtByName::::::::::::::" + val);
				arr.put(val);

			}

		} catch (Exception e) {
			e.printStackTrace();
//	        System.out.println("Exception distinct_Dist_AlrtByName:" + e);
		} finally {
			ElasticConnection.closeconnection();
		}

		System.out.println("arr jsonData distinct_Dist_AlrtByName::" + arr);
		return arr;
	}

	public JSONArray gettotalalerts(String status, String timerange) {

		JSONObject ob = null;
		JSONArray arr = new JSONArray();
		long distinctCount = 0;
		long distinctCountIndices = 0;

		try {
			System.out.println("gettotalalerts:" + status);

			RangeQueryBuilder rangeQuery = ElasticConnection.createRangeQuery(timerange);
			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();

			searchSourceBuilder.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));
//			BoolQueryBuilder boolQuery1 = QueryBuilders.boolQuery().must(rangeQuery);
			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();
//			searchSourceBuilder.query(boolQuery1);
			AggregationBuilder aggregation = null;
			QueryBuilder mustNotNAFilter = null;
			String[] indices = ElasticConnection.indexExistNames();
			String[] array;

			boolQuery.must(rangeQuery);
			for (int length = (array = indices).length, j = 0; j < length; ++j) {
				// System.out.println("length ="+length);//4
				String index2 = array[j];
				if (index2.equalsIgnoreCase(AppData.ALERT_INDEX)) {

					boolQuery.mustNot(QueryBuilders.termQuery("kibana.alert.rule.name", "NA"));

//					
					if (status.equalsIgnoreCase("all")) {
						boolQuery.must(QueryBuilders.matchAllQuery());

					} else {
						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
								status);
						boolQuery.must(termsQuery2);
					}

					aggregation = AggregationBuilders.cardinality("distinct_count" + j).field("kibana.alert.rule.name");

					searchSourceBuilder.query(boolQuery);
					searchSourceBuilder.aggregation(aggregation);

				} else {

					if (status.equalsIgnoreCase("all")) {
						boolQuery.must(QueryBuilders.matchAllQuery());

					} else {
						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
								status);
						boolQuery.must(termsQuery2);
					}
					boolQuery.mustNot(QueryBuilders.termQuery("kibana.alert.rule.name", "NA"));
					aggregation = AggregationBuilders.cardinality("distinct_count" + j).field("kibana.alert.rule.name");

//					boolQuery.must(rangeQuery);

					searchSourceBuilder.query(boolQuery);
					searchSourceBuilder.aggregation(aggregation);
				}

				// searchSourceBuilder.query(boolQuery);

				SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder, index2);
				Cardinality aggregationIndices = searchResponse.getAggregations().get("distinct_count" + j);
				// System.out.println("aggregation in Cardinality::" +
				// aggregationIndices.getValue());
				distinctCountIndices += aggregationIndices.getValue();
				System.out.println("distinctCountIndices distinctCountIndices ::" + distinctCountIndices);
			}

		} catch (Exception e) {
			e.printStackTrace();
		}
		arr.put(distinctCountIndices);
		// Close the Elasticsearch client
		ElasticConnection.closeconnection();
		// System.out.println("arr of dist risk ::" + arr);
		return arr;

	}

	public JSONArray gettotalalertsbyseverity(String severity, String status, String timerange) {

		JSONObject ob = null;
		JSONArray arr = new JSONArray();
		long distinctCount = 0;
		long distinctCountIndices = 0;

		try {
			System.out.println("gettotalalerts::::::" + severity);

			RangeQueryBuilder rangeQuery = ElasticConnection.createRangeQuery(timerange);
			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();

			searchSourceBuilder.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));
//			BoolQueryBuilder boolQuery1 = QueryBuilders.boolQuery().must(rangeQuery);
			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();
//			searchSourceBuilder.query(boolQuery1);
			AggregationBuilder aggregation = null;
			QueryBuilder mustNotNAFilter = null;
			String[] indices = ElasticConnection.indexExistNames();
			String[] array;

			boolQuery.must(rangeQuery);
			for (int length = (array = indices).length, j = 0; j < length; ++j) {
				// System.out.println("length ="+length);//4
				String index2 = array[j];
//				if (index2.equalsIgnoreCase(AppData.ALERT_INDEX)) {

				boolQuery.mustNot(QueryBuilders.termQuery("kibana.alert.rule.name", "NA"));

//					if (status.equalsIgnoreCase("all")) {
//						boolQuery.must(QueryBuilders.matchAllQuery());
//					} else {
//						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
//								status);
//						boolQuery.must(termsQuery2);
//					}

//					
//					if (status.equalsIgnoreCase("all")) {
//						boolQuery.must(QueryBuilders.matchAllQuery());
//
//					} else {
//					TermsQueryBuilder termsQuery12 = QueryBuilders.termsQuery("kibana.alert.rule.severity",
//							severity.toLowerCase());
//					boolQuery.must(termsQuery12);
////					}
//
//					aggregation = AggregationBuilders.cardinality("distinct_count" + j).field("kibana.alert.rule.name");
//
//					searchSourceBuilder.query(boolQuery);
//					searchSourceBuilder.aggregation(aggregation);

//				} else {

//					if (status.equalsIgnoreCase("all")) {
//						boolQuery.must(QueryBuilders.matchAllQuery());
//
//					} else {
//						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
//								status);
//						boolQuery.must(termsQuery2);
//					}

//					if (status.equalsIgnoreCase("all")) {
//						boolQuery.must(QueryBuilders.matchAllQuery());
//					} else {
//						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
//								status);
//						boolQuery.must(termsQuery2);
//					}

				TermsQueryBuilder termsQuery32 = QueryBuilders.termsQuery("kibana.alert.rule.severity",
						severity.toLowerCase());
				boolQuery.must(termsQuery32);
//				boolQuery.mustNot(QueryBuilders.termQuery("kibana.alert.rule.name", "NA"));
				aggregation = AggregationBuilders.cardinality("distinct_count").field("kibana.alert.rule.name");

//					boolQuery.must(rangeQuery);

				searchSourceBuilder.query(boolQuery);
				searchSourceBuilder.aggregation(aggregation);
//				}

				// searchSourceBuilder.query(boolQuery);

				SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder, indices);
				Cardinality aggregationIndices = searchResponse.getAggregations().get("distinct_count");
				// System.out.println("aggregation in Cardinality::" +
				// aggregationIndices.getValue());
				distinctCountIndices += aggregationIndices.getValue();
				System.out.println("distinctCount ::" + distinctCountIndices);
			}

		} catch (Exception e) {
			e.printStackTrace();
		}
		arr.put(distinctCountIndices);
		// Close the Elasticsearch client
		ElasticConnection.closeconnection();
		// System.out.println("arr of dist risk ::" + arr);
		return arr;

	}

	public JSONArray AllAlertSummary(String severity, String status, String timerange) {
		JSONArray jsonarray = null;
		try {

			if (severity == "all") {
				JSONArray count = getAlertsCount(status, timerange);
				JSONArray severityDetail = getFilteredRecords11(status, timerange);
				JSONArray EventDetail = getListofalertsstatus(status, timerange);
				JSONArray tableData = Rulelisting(status, timerange);

				Workbook workbook = new XSSFWorkbook();

				// Create three sheets
				Sheet sheet1 = workbook.createSheet("Total Alerts");
				Sheet sheet2 = workbook.createSheet("Severity");
				Sheet sheet3 = workbook.createSheet("Distinct Risks");
				Sheet sheet4 = workbook.createSheet("AlertSummary");

				// Populate Sheet 1 with data from jsonArray1
				populateSheet(sheet1, count);

				// Populate Sheet 2 with data from jsonArray2
				populateSheet(sheet2, severityDetail);

				// Populate Sheet 3 with data from jsonArray3
				populateSheet(sheet3, EventDetail);
				populateSheet(sheet4, tableData);

				// Write the workbook to an output stream
				try (FileOutputStream fileOut = new FileOutputStream("AlertSummary.xlsx")) {
					workbook.write(fileOut);
				}

			} else {

			}
		} catch (Exception e) {
			e.printStackTrace();
		}

		// TODO Auto-generated method stub
		return jsonarray;
	}

	private static void populateSheet(Sheet sheet, JSONArray jsonArray) {
		// Create header row
		Row headerRow = sheet.createRow(0);

		// Extract keys from the first JSON object to create headers
		JSONObject firstObject = jsonArray.getJSONObject(0);
		int cellIndex = 0;
		for (String key : firstObject.keySet()) {
			Cell headerCell = headerRow.createCell(cellIndex++);
			headerCell.setCellValue(key);
		}

		// Populate data rows
		for (int i = 0; i < jsonArray.length(); i++) {
			JSONObject jsonObject = jsonArray.getJSONObject(i);
			Row row = sheet.createRow(i + 1);
			cellIndex = 0;
			for (String key : jsonObject.keySet()) {
				Cell cell = row.createCell(cellIndex++);
				Object value = jsonObject.get(key); // Get the value from JSON object
				// Check the data type of the value
				if (value instanceof String) {
					cell.setCellValue((String) value); // If it's a string, set it as a string
				} else if (value instanceof Number) {
					cell.setCellValue(((Number) value).doubleValue()); // If it's a number, set it as a number
				} else {
					// Handle other data types if needed
					cell.setCellValue(value.toString()); // Convert to string and set it as string
				}
			}
		}
	}

	public JSONArray RulelistingExcel(String status, String timerange, String severity) {

		JSONArray arr = new JSONArray();
		ElasticConnection ElasticConnection = new ElasticConnection();

		try {

			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();

			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();

			RangeQueryBuilder rangeQuery = ElasticConnection.createRangeQuery(timerange); // End of the current day
//			RangeQueryBuilder rangeQuery = null;

//			rangeQuery = QueryBuilders.rangeQuery("@timestamp").gte("now/d").lt("now");

			boolQuery.must(rangeQuery);
			// boolQuery.must(termsQuery1);
			boolQuery.must(QueryBuilders.matchAllQuery());
//			searchSourceBuilder.query(boolQuery);

			searchSourceBuilder.sort("@timestamp", SortOrder.DESC);
			searchSourceBuilder.size(200);

			SearchResponse searchResponse = null;
//			
			String[] indices = ElasticConnection.indexExistNames();
			String indexname = "";

			for (String action : indices) {
				indexname = action;
				if (indexname.equalsIgnoreCase(AppData.ALERT_INDEX)) {
					if (status.equalsIgnoreCase("all")) {
						boolQuery.must(QueryBuilders.matchAllQuery());

//						searchSourceBuilder.query(boolQuery);
					} else {
						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
								status);
						boolQuery.must(termsQuery2);

					}
//					else if (!severity.equalsIgnoreCase("all") && status.equalsIgnoreCase("all")) {
//						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.rule.severity",
//								severity.toLowerCase());
//						boolQuery.must(termsQuery2);
//
//					} else {
//						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
//								status);
//						TermsQueryBuilder termsQuery = QueryBuilders.termsQuery("kibana.alert.rule.severity",
//								severity.toLowerCase());
//						boolQuery.must(termsQuery2);
//						boolQuery.must(termsQuery);
//					}
//					if () {
//						boolQuery.must(QueryBuilders.matchAllQuery());
//
////						searchSourceBuilder.query(boolQuery);
//					} else {
//						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
//								status);
//						boolQuery.must(termsQuery2);
//
//					}
					boolQuery.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));

				} else {
//					if (status.equalsIgnoreCase("all")) {
//						boolQuery.must(QueryBuilders.matchAllQuery());
////						searchSourceBuilder.query(boolQuery);
//
//					} else {
//						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
//								status);
//						boolQuery.must(termsQuery2);
////						searchSourceBuilder.query(boolQuery);
//					}

					if (status.equalsIgnoreCase("all")) {
						boolQuery.must(QueryBuilders.matchAllQuery());

//						searchSourceBuilder.query(boolQuery);
					} else {
						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
								status);
						boolQuery.must(termsQuery2);

					}

//					searchSourceBuilder.size(50);
				}

//				PutIn
				searchSourceBuilder.query(boolQuery);
				searchResponse = ElasticConnection.searchrequest(searchSourceBuilder, action);
//				System.out.println("searchResponse:::::" + searchResponse);
				if (searchResponse != null) {
					SearchHits hits = searchResponse.getHits();

					for (SearchHit hit : hits.getHits()) {

						JSONObject ob = new JSONObject();
						String id = hit.getId(); // Get document ID
						// String indexname=hit.getIndex();
						// ob.put("type1", "<i class='fa fa-solid fa-expand'></i>");

//						ob.put("Type1",
//								"<a href='#' data-toggle='modal' data-target='#actionTakenModel'onclick='viewjsonnnn(\""
//										+ id + "\")'><i class='fa fa-solid fa-expand' style='color:green;'></i></a>");
						Map<String, Object> sourceAsMap = hit.getSourceAsMap();
						if (sourceAsMap.containsKey("kibana.alert.rule.severity")) {
							ob.put("Rulename",

									capitalizeFirstLetter(sourceAsMap.get("kibana.alert.rule.name").toString()));
							ob.put("Severity",
									capitalizeFirstLetter(sourceAsMap.get("kibana.alert.rule.severity").toString()));

						}

						String isoInstantString = sourceAsMap.get("@timestamp").toString(); // Example ISO Instant
						Instant instant = Instant.parse(isoInstantString);

						ZoneId indianTimeZone = ZoneId.of("Asia/Kolkata");
						ZonedDateTime indianTimestamp = instant.atZone(indianTimeZone);

						DateTimeFormatter indianTimestampFormat = DateTimeFormatter
								.ofPattern("dd-MM-yyyy HH:mm:ss.SSS");

						String indianTimestampString = indianTimestamp.format(indianTimestampFormat);
						//
						ob.put("DateTime", indianTimestampString);
						if (sourceAsMap.get("kibana.alert.reason") == null) {
							ob.put("AlertReason", "NA");
						} else {
							ob.put("AlertReason", sourceAsMap.get("kibana.alert.reason").toString());
						}

//						ob.put("id", id);

//						ob.put("type", "alert");

						if (sourceAsMap.containsKey("kibana.alert.risk_score")) {

//							ob.put("Action",
//									"<a href='#'onclick='RuleDescription1(\""
//											+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
//											+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
//											+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.risk_score").toString()
//											+ "\"" + ",\"" + id + "\"" + ",\""
//											+ escapeJavaScriptString(sourceAsMap.get("kibana.alert.reason").toString())
//											+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.workflow_status").toString()
//											+ "\"" + ",\"" + hit.getIndex().toString() + "\")'" + ">"
//											+ "<i class='fa fa-solid fa-expand'></i></a>");
							// System.out.println("escape character ::"+escapeJavaScriptString(
							// sourceAsMap.get("kibana.alert.reason").toString()));
							ob.put("RiskScore", sourceAsMap.get("kibana.alert.risk_score").toString());
						} else if (sourceAsMap.containsKey("kibana.alert.rule.risk_score")) {
							// String score = "NA";

//							ob.put("Action",
//									"<a href='#'onclick='RuleDescription1(\""
//											+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
//											+ capitalizeFirstLetter(
//													sourceAsMap.get("kibana.alert.rule.severity").toString())
//											+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.rule.risk_score").toString()
//											+ "\"" + ",\"" + id + "\"" + ",\""
//											+ escapeJavaScriptString(sourceAsMap.get("kibana.alert.reason").toString())
//											+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.workflow_status") + "\",\""
//											+ hit.getIndex().toString() + "\")'" + ">"
//											+ "<i class='fa fa-solid fa-expand'></i></a>");
							// System.out.println("escape character ::"+escapeJavaScriptString(
							// sourceAsMap.get("kibana.alert.reason").toString()));
							ob.put("RiskScore", sourceAsMap.get("kibana.alert.rule.risk_score").toString());
						} else {
							String score = "NA";

//							ob.put("Action",
//									"<a href='#'onclick='RuleDescription1(\""
//											+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
//											+ capitalizeFirstLetter(
//													sourceAsMap.get("kibana.alert.rule.severity").toString())
//											+ "\"" + ",\"" + score + "\"" + ",\"" + id + "\"" + ",\""
//											+ escapeJavaScriptString(sourceAsMap.get("kibana.alert.reason").toString())
//											+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.workflow_status") + "\",\""
//											+ hit.getIndex().toString() + "\")'" + ">"
//											+ "<i class='fa fa-solid fa-expand'></i></a>");
							// System.out.println("escape character ::"+escapeJavaScriptString(
							// sourceAsMap.get("kibana.alert.reason").toString()));
							ob.put("RiskScore", score);
						}

						if (sourceAsMap.containsKey("ip_ADDRESS")) {

							ob.put("Host", sourceAsMap.get("ip_ADDRESS").toString());
						} else if (sourceAsMap.containsKey("sourceip")) {
							ob.put("Host", sourceAsMap.get("sourceip").toString());
						} else {

//							System.out.println("source" + sourceAsMap);

							if (sourceAsMap.containsKey("host") == false) {
								if (sourceAsMap.containsKey("logger_ip")) {

									String hostname = sourceAsMap.get("logger_ip").toString();

									ob.put("Host", hostname.replace("[", "").replace("]", ""));
								} else {
									ob.put("Host", "NA");
								}

							}

							else {

								if (sourceAsMap.containsKey("host")) {

									Map<Object, Object> host = (Map<Object, Object>) sourceAsMap.get("host");

									if (host == null) {
										ob.put("Host", "NA");
									} else {
										if (host.containsKey("hostname")) {
											String hostname = host.get("hostname").toString();
											ob.put("Host", hostname);

										} else if (host.containsKey("ip")) {

											String hostname = host.get("ip").toString();
											ob.put("Host", hostname);

										} else {

											ob.put("Host", "NA");
										}

									}
								}

							}

						}

						if (sourceAsMap.containsKey("kibana.alert.status")) {

							// System.out.println("inside alert status");
//						System.out.println("status"+sourceAsMap.get("kibana.alert.status").toString());
							ob.put("Status", sourceAsMap.get("kibana.alert.status").toString());
						} else {

							ob.put("Status", "open");
						}
						if (sourceAsMap.containsKey("kibana.alert.workflow_status")) {
							// System.out.println("inside workflow status");
							// System.out.println("status" +
							// sourceAsMap.get("kibana.alert.workflow_status").toString());
							ob.put("Status", sourceAsMap.get("kibana.alert.workflow_status").toString());
						} else {
							ob.put("Status", "open");
						}

//						if (sourceAsMap.containsKey("message")) {
//							ob.put("Message", sourceAsMap.get("message").toString().replaceAll("\\s+", " ")
//									.replaceAll("(.{100})", "$1\n"));
//						} else {
//							ob.put("Message", "NA");
//						}
						if (arr.length() < 200) {
							arr.put(ob);
						}

					}

				}

			}
			System.out.println("Array of list::: :" + arr);
			// System.out.println("json allindices finalllll>>>>>>>>>>>>>>" + arr);

		} catch (Exception e) {
			e.printStackTrace();
		}
		ElasticConnection.closeconnection();
		return arr;

	}

	public String insertQuery(String query) {
		String result = null;

		try {

			JSONObject jsonobject = new JSONObject();
			jsonobject.put("kqlquery", query);
			IndexRequest indexRequest = new IndexRequest("queries").source(jsonobject.toString(), XContentType.JSON);
//			IndexResponse indexResponse = ElasticConnection.getConnection().index(indexRequest, RequestOptions.DEFAULT);

			IndexResponse indexResponse = null;
			try {
				indexResponse = ElasticConnection.getConnection().index(indexRequest, RequestOptions.DEFAULT);
			} catch (Exception e) {
				System.out.println("Exception in add device:" + e);
				e.printStackTrace();

				result = "success";
			}
		} catch (Exception e) {
			e.printStackTrace();
		}
		return result;

	}

	public JSONArray getListofalertsstatus() {

		// System.out.println("inside device_details1_New methd::::::::::");
		JSONArray arr2 = new JSONArray();
		// id = null;
		JSONObject ob = null;
		JSONArray arr = null;

//        String topLogSoruce = null;
		String LogofSource = null;
		List<String> alleventdata = null;
		try {

			String currentDate = LocalDate.now().format(DateTimeFormatter.ISO_LOCAL_DATE);
			// End of the current day

//			SearchRequest searchRequest = new SearchRequest(ConnectionElastic.SCOPE_INDEX);

			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			alleventdata = new ArrayList<>();

			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery().must(QueryBuilders.matchAllQuery());
//		
			searchSourceBuilder.query(boolQuery); // Set the combined boolean query as the search source
			searchSourceBuilder.sort(SortBuilders.fieldSort("timestamp").order(SortOrder.DESC));

			searchSourceBuilder.from(0);
			searchSourceBuilder.size(1000);

//			searchRequest.source(searchSourceBuilder);

			searchSourceBuilder.trackTotalHits(true);

			SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder, AppData.QUERY_INDEX);
			if (searchResponse != null) {
				if (searchResponse.getHits().getTotalHits().value > 0) {

					SearchHit[] hits = searchResponse.getHits().getHits();

					for (SearchHit hit : hits) {

						JSONObject ob1 = new JSONObject();
						String id = hit.getId(); // Get document ID
						ob1.put("ID", id);
						Map<String, Object> sourceAsMap = hit.getSourceAsMap();
						// System.out.println("sourceAsMap view device :"+sourceAsMap);
//						ob1.put("Delete",
//								"<button class='btn btn-danger' data-toggle='modal' data-target='#modelCompany' onclick='deleteData_device(\""
//										+ id + "\", \"" + sourceAsMap.get("device_ip").toString()
//										+ "\")'><span class='mdi mdi-delete'></span></button>");
//
//						ob1.put("timestamp", indianTimestampString);

						if (sourceAsMap.containsKey("Title")) {
//							ob1.put("Title", );
							ob1.put("Title", sourceAsMap.get("Title"));
//							String title = sourceAsMap.get("Title").toString();
//							StringBuilder sb = new StringBuilder();
//							for (int i = 0; i < title.length(); i++) {
//								if (i > 0 && (i % 40 == 0)) {
//									sb.append("<br>");
//								}
//								sb.append(title.charAt(i));
//							}
//
//							String titlename = sb.toString();
//							

//							ob1.put("Title",
//									"<a  style='color:white;cursor:pointer;' class='taganchor' onclick='viewhostip(\""
//											+ sourceAsMap.get("Tag") + "\")'>" + titlename + "</a>");

						}

//						if (sourceAsMap.containsKey("Tag")) {
////							ob1.put("Tag", sourceAsMap.get("Tag"));
//
//							ob1.put("Tag", "<a  style='color:white;cursor:pointer;' class='taganchor' onclick='viewhostip(\""
//									+ sourceAsMap.get("Tag") + "\")'>" + sourceAsMap.get("Tag") + "</a>");
//
//						}
//
//						String isoInstantString = sourceAsMap.get("timestamp").toString(); // Example ISO Instant
//
//						OffsetDateTime offsetDateTime = OffsetDateTime.parse(isoInstantString);
//
//						// Convert to Indian timezone
//						ZonedDateTime indianTimestamp = offsetDateTime.atZoneSameInstant(ZoneId.of("Asia/Kolkata"));
//
//						// Define the format for the Indian timestamp
//						DateTimeFormatter indianTimestampFormat = DateTimeFormatter
//								.ofPattern("dd-MM-yyyy HH:mm:ss.SSS");
//
//						String indianTimestampString = indianTimestamp.format(indianTimestampFormat);
//
//						ob1.put("timestamp", indianTimestampString);
//						ob1.put("device_ip", sourceAsMap.get("device_ip").toString());
						if (sourceAsMap.containsKey("Label")) {
//							ob1.put("Title", );
							ob1.put("Label", sourceAsMap.get("Label"));
						}
						if (sourceAsMap.containsKey("Fromdate")) {
//							ob1.put("Title", );
							ob1.put("Fromdate", sourceAsMap.get("Fromdate"));
						}
						if (sourceAsMap.containsKey("Todate")) {
//							ob1.put("Title", );
							ob1.put("Todate", sourceAsMap.get("Todate"));
						}
						arr2.put(ob1);

					}

				}
			}
			ElasticConnection.closeconnection();
		} catch (Exception e) {
			e.printStackTrace();
		}
//		if (arr2 == null) {
//			arr2 = new JSONArray();
//		}
		System.out.println("finaal array ::" + arr2);
		return arr2;

	}

	public JSONArray getListofalertsstatusbk() {

		// System.out.println("inside device_details1_New methd::::::::::");
		JSONArray arr2 = new JSONArray();
		// id = null;
		JSONObject ob = null;
		JSONArray arr = null;

//        String topLogSoruce = null;
		String LogofSource = null;
		List<String> alleventdata = null;
		try {

			String currentDate = LocalDate.now().format(DateTimeFormatter.ISO_LOCAL_DATE);
			// End of the current day

//			SearchRequest searchRequest = new SearchRequest(ConnectionElastic.SCOPE_INDEX);

			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			alleventdata = new ArrayList<>();

			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery().must(QueryBuilders.matchAllQuery());
//		
			searchSourceBuilder.query(boolQuery); // Set the combined boolean query as the search source
			searchSourceBuilder.sort(SortBuilders.fieldSort("timestamp").order(SortOrder.DESC));

			searchSourceBuilder.from(0);
			searchSourceBuilder.size(1000);

//			searchRequest.source(searchSourceBuilder);

			searchSourceBuilder.trackTotalHits(true);

			SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder, AppData.QUERY_INDEX);
			if (searchResponse != null) {
				if (searchResponse.getHits().getTotalHits().value > 0) {

					SearchHit[] hits = searchResponse.getHits().getHits();

					for (SearchHit hit : hits) {

						JSONObject ob1 = new JSONObject();
						String id = hit.getId(); // Get document ID
						ob1.put("ID", id);
						Map<String, Object> sourceAsMap = hit.getSourceAsMap();
						// System.out.println("sourceAsMap view device :"+sourceAsMap);
//						ob1.put("Delete",
//								"<button class='btn btn-danger' data-toggle='modal' data-target='#modelCompany' onclick='deleteData_device(\""
//										+ id + "\", \"" + sourceAsMap.get("device_ip").toString()
//										+ "\")'><span class='mdi mdi-delete'></span></button>");
//
//						ob1.put("timestamp", indianTimestampString);

						if (sourceAsMap.containsKey("Title")) {
//							ob1.put("Title", );
							ob1.put("Title", sourceAsMap.get("Title"));
//							String title = sourceAsMap.get("Title").toString();
//							StringBuilder sb = new StringBuilder();
//							for (int i = 0; i < title.length(); i++) {
//								if (i > 0 && (i % 40 == 0)) {
//									sb.append("<br>");
//								}
//								sb.append(title.charAt(i));
//							}
//
//							String titlename = sb.toString();
//							

//							ob1.put("Title",
//									"<a  style='color:white;cursor:pointer;' class='taganchor' onclick='viewhostip(\""
//											+ sourceAsMap.get("Tag") + "\")'>" + titlename + "</a>");

						}

//						if (sourceAsMap.containsKey("Tag")) {
////							ob1.put("Tag", sourceAsMap.get("Tag"));
//
//							ob1.put("Tag", "<a  style='color:white;cursor:pointer;' class='taganchor' onclick='viewhostip(\""
//									+ sourceAsMap.get("Tag") + "\")'>" + sourceAsMap.get("Tag") + "</a>");
//
//						}
//
//						String isoInstantString = sourceAsMap.get("timestamp").toString(); // Example ISO Instant
//
//						OffsetDateTime offsetDateTime = OffsetDateTime.parse(isoInstantString);
//
//						// Convert to Indian timezone
//						ZonedDateTime indianTimestamp = offsetDateTime.atZoneSameInstant(ZoneId.of("Asia/Kolkata"));
//
//						// Define the format for the Indian timestamp
//						DateTimeFormatter indianTimestampFormat = DateTimeFormatter
//								.ofPattern("dd-MM-yyyy HH:mm:ss.SSS");
//
//						String indianTimestampString = indianTimestamp.format(indianTimestampFormat);
//
//						ob1.put("timestamp", indianTimestampString);
//						ob1.put("device_ip", sourceAsMap.get("device_ip").toString());

						arr2.put(ob1);

					}

				}
			}
			ElasticConnection.closeconnection();
		} catch (Exception e) {
			e.printStackTrace();
		}
//		if (arr2 == null) {
//			arr2 = new JSONArray();
//		}
		System.out.println("finaal array ::" + arr2);
		return arr2;

	}

	public JSONArray Rulelistingonclickevent(String status, String timerange, String rulename) {

		System.out.println("inside alert dashboard listing:::::");
		System.out.println("rule name" + rulename);

		JSONArray arr = new JSONArray();
		ElasticConnection ElasticConnection = new ElasticConnection();

		try {

			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();

			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();

			RangeQueryBuilder rangeQuery = ElasticConnection.createRangeQuery(timerange); // End of the current day
//			RangeQueryBuilder rangeQuery = null;

//			rangeQuery = QueryBuilders.rangeQuery("@timestamp").gte("now/d").lt("now");

			boolQuery.must(rangeQuery);
			System.out.println("rulename replaced:::" + rulename.replaceAll("amp;", ""));
			// boolQuery.must(termsQuery1);
//			boolQuery.must(QueryBuilders.matchAllQuery());
			boolQuery.must(QueryBuilders.termsQuery("kibana.alert.rule.name", rulename.replaceAll("amp;", "")));
//			searchSourceBuilder.query(boolQuery);

			searchSourceBuilder.sort("@timestamp", SortOrder.DESC);
			searchSourceBuilder.size(200);

			SearchResponse searchResponse = null;
//			
			String[] indices = ElasticConnection.indexExistNames();
			String indexname = "";

			for (String action : indices) {
				indexname = action;

				if (indexname.equalsIgnoreCase(AppData.ALERT_INDEX)) {
//					TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
//							status);

					if (status.equalsIgnoreCase("all")) {
						boolQuery.must(QueryBuilders.matchAllQuery());

//						searchSourceBuilder.query(boolQuery);
					} else {
						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
								status);
						boolQuery.must(termsQuery2);

					}
					boolQuery.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));

				} else {
//					boolQuery.must(QueryBuilders.termsQuery("kibana.alert.rule.name",
//							rulename));
					if (status.equalsIgnoreCase("all")) {
						boolQuery.must(QueryBuilders.matchAllQuery());
//						searchSourceBuilder.query(boolQuery);

					} else {
						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
								status);
						boolQuery.must(termsQuery2);
//						searchSourceBuilder.query(boolQuery);
					}

//					searchSourceBuilder.size(50);
				}

				searchSourceBuilder.query(boolQuery);
				searchResponse = ElasticConnection.searchrequest(searchSourceBuilder, action);
				if (searchResponse != null) {
					SearchHits hits = searchResponse.getHits();

					for (SearchHit hit : hits.getHits()) {

						JSONObject ob = new JSONObject();
						String id = hit.getId(); // Get document ID
						// String indexname=hit.getIndex();
						// ob.put("type1", "<i class='fa fa-solid fa-expand'></i>");
						ob.put("Analyze",
                                "<a href='#' onclick='openParentTreeModal(\"" + id + "\")'>" +
                                "<i class='fas fa-eye eye-icon' style='color:#71aaf1cc; cursor: pointer;'></i></a>");

						ob.put("Type1",
								"<a href='#' data-toggle='modal' data-target='#actionTakenModel'onclick='viewjsonnnn(\""
										+ id + "\")'><i class='fa fa-solid fa-expand' style='color:green;'></i></a>");
						Map<String, Object> sourceAsMap = hit.getSourceAsMap();
						if (sourceAsMap.get("kibana.alert.reason") == null) {
							ob.put("alertreason", "NA");
						} else {
							ob.put("alertreason", sourceAsMap.get("kibana.alert.reason").toString());
						}

						String isoInstantString = sourceAsMap.get("@timestamp").toString(); // Example ISO Instant
						Instant instant = Instant.parse(isoInstantString);

						ZoneId indianTimeZone = ZoneId.of("Asia/Kolkata");
						ZonedDateTime indianTimestamp = instant.atZone(indianTimeZone);

						DateTimeFormatter indianTimestampFormat = DateTimeFormatter
								.ofPattern("dd-MM-yyyy HH:mm:ss.SSS");

						String indianTimestampString = indianTimestamp.format(indianTimestampFormat);
						//
						ob.put("DateTime", indianTimestampString);

						if (sourceAsMap.containsKey("kibana.alert.rule.severity")) {

							if (sourceAsMap.get("kibana.alert.rule.severity").toString().equalsIgnoreCase("low")) {

								ob.put("severity",
										"<font color='#607d3b;'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.severity").toString())
												+ "</font>");

								ob.put("rulename",
										"<font color='#607d3b'  style='cursor:pointer' onclick='viewrulename11(\""
												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\"" + id
												+ "\")'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.name").toString())
												+ "</font>");

//								ob.put("rulename",
//										"<font color='#607d3b;' onclick='viewrulename11(\""
//												+ escapeForJavaScript(sourceAsMap.get("kibana.alert.rule.name"))
//												+ "\",\"" + escapeForJavaScript(id) + "\")>"
//												+ capitalizeFirstLetter(
//														sourceAsMap.get("kibana.alert.rule.name").toString())
//												+ "</font>");

//								ob.put("rulename",
//										"<a href='#' style='color:white;' onclick='viewrulename11(\""
//												+ escapeForJavaScript(
//														sourceAsMap.get("kibana.alert.rule.name"))
//												+ "\", \"" + escapeForJavaScript(id) + "\", \""
//												+ escapeForJavaScript(sourceAsMap.get("kibana.alert.uuid"))
//												+ "\", \""
//												 \""
//												\""
//												\"" + escapeForJavaScript(uuid) + "\")'>"
//												+ escapeForJavaScript(
//														sourceAsMap.get("kibana.alert.rule.name"))
//												+ "</a>");
//								

//								ob.put("rulename",
//										"<font color='#607d3b'  style='cursor:pointer' onclick='RuleDescription(\""
//												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
//												+ action + "\")'>"
//												+ capitalizeFirstLetter(
//														sourceAsMap.get("kibana.alert.rule.name").toString())
//												+ "</font>");

							} else if (sourceAsMap.get("kibana.alert.rule.severity").toString()
									.equalsIgnoreCase("medium")) {
								ob.put("severity",
										"<font color='#ffb216;'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.severity").toString())
												+ "</font>");

								ob.put("rulename",
										"<font color='#ffb216'  style='cursor:pointer' onclick='viewrulename11(\""
												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\"" + id
												+ "\")'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.name").toString())
												+ "</font>");

//								ob.put("rulename",
//										"<font color='#ffb216'  style='cursor:pointer' onclick='viewrulename11(\""
//												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\"" + id
//												+ "\")'>"
//												+ capitalizeFirstLetter(
//														sourceAsMap.get("kibana.alert.rule.name").toString())
//												+ "</font>");

//								ob.put("rulename",
//										"<font color='#ffb216;' onclick='viewrulename11(\""
//												+ escapeForJavaScript(sourceAsMap.get("kibana.alert.rule.name"))
//												+ "\",\"" + escapeForJavaScript(id) + "\")>"
//												+ capitalizeFirstLetter(
//														sourceAsMap.get("kibana.alert.rule.name").toString())
//												+ "</font>");

//								ob.put("rulename",
//										"<font color='#ffb216'  style='cursor:pointer' onclick='RuleDescription(\""
//												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
//												+ action + "\")'>"
//												+ capitalizeFirstLetter(
//														sourceAsMap.get("kibana.alert.rule.name").toString())
//												+ "</font>");

							}

							else if (sourceAsMap.get("kibana.alert.rule.severity").toString()
									.equalsIgnoreCase("high")) {
								ob.put("severity",
										"<font color='#f38701;'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.severity").toString())
												+ "</font>");

								ob.put("rulename",
										"<font color='#f38701'  style='cursor:pointer' onclick='viewrulename11(\""
												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\"" + id
												+ "\")'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.name").toString())
												+ "</font>");

//								ob.put("rulename",
//										"<font color='#f38701;' onclick='viewrulename11(\""
//												+ escapeForJavaScript(sourceAsMap.get("kibana.alert.rule.name"))
//												+ "\",\"" + escapeForJavaScript(id) + "\")>"
//												+ capitalizeFirstLetter(
//														sourceAsMap.get("kibana.alert.rule.name").toString())
//												+ "</font>");

//								ob.put("rulename",
//										"<font color='#f38701'  style='cursor:pointer' onclick='RuleDescription(\""
//												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
//												+ action + "\")'>"
//												+ capitalizeFirstLetter(
//														sourceAsMap.get("kibana.alert.rule.name").toString())
//												+ "</font>");
							}

							else if (sourceAsMap.get("kibana.alert.rule.severity").toString()
									.equalsIgnoreCase("critical")) {
								ob.put("severity",
										"<font color='#a73333;'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.severity").toString())
												+ "</font>");

								ob.put("rulename",
										"<font color='#a73333'  style='cursor:pointer' onclick='viewrulename11(\""
												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\"" + id
												+ "\")'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.name").toString())
												+ "</font>");

//								ob.put("rulename",
//										"<font color='#a73333;' onclick='viewrulename11(\""
//												+ escapeForJavaScript(sourceAsMap.get("kibana.alert.rule.name"))
//												+ "\",\"" + escapeForJavaScript(id) + "\")>"
//												+ capitalizeFirstLetter(
//														sourceAsMap.get("kibana.alert.rule.name").toString())
//												+ "</font>");

//								ob.put("rulename",
//										"<font color='#a73333'  style='cursor:pointer' onclick='RuleDescription(\""
//												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
//												+ action + "\")'>"
//												+ capitalizeFirstLetter(
//														sourceAsMap.get("kibana.alert.rule.name").toString())
//												+ "</font>");
//							
							}

						}
						ob.put("id", id);

						String executable = null;
//						if(indexname.equalsIgnoreCase(AppData.ALERT_INDEX))
//						{
						if (sourceAsMap.containsKey("process")) {

							// executable = executable.replace("\\", "\\\\");
							Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("process");
							if (objectprocess.containsKey("executable")) {
								// Object executeObject = objectprocess.get("executable");

								executable = objectprocess.get("executable").toString().replace("\\", "\\\\");
								// System.out.println("executable:::"+executable);
//									ob.put("Path", executable);

							}
						} else {
							executable = "NA";
//								ob.put("Path", "NA");

						}

						String ipV4 = "";
						if (sourceAsMap.containsKey("source")) {
							Map<Object, Object> objectip = (Map<Object, Object>) sourceAsMap.get("source");

							Object ipObject = objectip.get("ip");
							// String ipV4 = "NA";
							if (ipObject != null) {
								System.out.println("[INFO] NOT NULL []" + ipObject);
								if (ipObject instanceof JSONArray) {

									// System.out.println("[INFO] String []" + ipObject);

									for (Object str : (JSONArray) ipObject) {
										System.out.println("" + str);

										InetAddress address = InetAddress.getByName((String) str);

										if (address instanceof Inet4Address) {
											ipV4 = (String) str;
											// your IP is IPv4
										} else if (address instanceof Inet6Address) {
											// ipv6 = (String) str;
											// your IP is IPv6
										}

									}
								} else if (ipObject instanceof String[]) {

									// System.out.println("--->" + ipObject);
									for (String str : (String[]) ipObject) {
										System.out.println("" + str);

										InetAddress address = InetAddress.getByName((String) str);

										if (address instanceof Inet4Address) {
											ipV4 = (String) str;
											// your IP is IPv4
										} else if (address instanceof Inet6Address) {
											// ipv6 = (String) str;
											// your IP is IPv6
										}
									}
								} else if (ipObject instanceof ArrayList) {

									for (String str : (ArrayList<String>) ipObject) {
										// System.out.println("" + str);

										InetAddress address = InetAddress.getByName((String) str);

										if (address instanceof Inet4Address) {
											ipV4 = (String) str;
											// your IP is IPv4
										} else if (address instanceof Inet6Address) {
											// ipv6 = (String) str;
											// your IP is IPv6
										}

									}

								} else {

									ipV4 = (String) ipObject;
								}

								ob.put("Sourceip", ipV4);
							} else {

								if (objectip.containsKey("name")) {

									ob.put("Sourceip", objectip.get("name"));
								} else {
									ob.put("Sourceip", "NA");
								}
								// System.out.println("[INFO] String []" + ob);

							}

						} else {
							ob.put("Sourceip", "NA");
						}

						if (sourceAsMap.containsKey("message")) {
							ob.put("Message", sourceAsMap.get("message"));
						} else {
							ob.put("Message", "NA");
						}

						String ipHost = "";
						if (sourceAsMap.containsKey("logger_ip")) {
							ipHost = sourceAsMap.get("logger_ip").toString();

							ipHost = ipHost.replaceAll("\\[", "").replaceAll("\\]", "");
							ob.put("Hostip", sourceAsMap.get("logger_ip").toString().replaceAll("\\[", "")
									.replaceAll("\\]", ""));
						} else {
							ipHost = "NA";
							ob.put("Hostip", "NA");
						}

						String name = null;
						if (sourceAsMap.containsKey("user")) {

							// String name;
							Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("user");
							if (objectprocess.containsKey("name")) {
								// Object executeObject = objectprocess.get("name");

								name = objectprocess.get("name").toString();
								System.out.println("name:::" + name);
								// ob.put("User", name);

							}
						} else {
							name = "NA";
							// ob.put("User", "NA");

						}

						String targetUserName = null;

						if (sourceAsMap.containsKey("winlog") && sourceAsMap.get("winlog") instanceof Map) {
							Map<Object, Object> winlogMap = (Map<Object, Object>) sourceAsMap.get("winlog");

							if (winlogMap.containsKey("event_data") && winlogMap.get("event_data") instanceof Map) {
								Map<Object, Object> eventDataMap = (Map<Object, Object>) winlogMap.get("event_data");

								if (eventDataMap.containsKey("TargetUserName")) {
									targetUserName = eventDataMap.get("TargetUserName").toString();
								}
							}
						}

						if (targetUserName != null) {
							System.out.println("TargetUserName: " + targetUserName);
						} else {
							targetUserName = "NA";
							// ob.put("User", "NA");

						}

//						ob.put("type", "alert");

						if (sourceAsMap.containsKey("kibana.alert.risk_score")) {

							ob.put("Action",
									"<a href='#'onclick='RuleDescription1(\""
											+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
											+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
											+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.risk_score").toString()
											+ "\"" + ",\"" + id + "\"" + ",\""
											+ escapeJavaScriptString(sourceAsMap.get("kibana.alert.reason").toString())
											+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.workflow_status").toString()
											+ "\"" + ",\"" + hit.getIndex().toString() + "\")'" + ">"
											+ "<i class='fa fa-solid fa-expand'></i></a>");

							ob.put("Risk", sourceAsMap.get("kibana.alert.risk_score").toString());
						} else if (sourceAsMap.containsKey("kibana.alert.rule.risk_score")) {

							ob.put("Action",
									"<a href='#'onclick='RuleDescription1(\""
											+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
											+ capitalizeFirstLetter(
													sourceAsMap.get("kibana.alert.rule.severity").toString())
											+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.rule.risk_score").toString()
											+ "\"" + ",\"" + id + "\"" + ",\""
											+ escapeJavaScriptString(sourceAsMap.get("kibana.alert.reason").toString())
											+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.workflow_status") + "\",\""
											+ hit.getIndex().toString() + "\")'" + ">"
											+ "<i class='fa fa-solid fa-expand'></i></a>");

							ob.put("Risk", sourceAsMap.get("kibana.alert.rule.risk_score").toString());
						} else {
							String score = "NA";

							ob.put("Action",
									"<a href='#'onclick='RuleDescription1(\""
											+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
											+ capitalizeFirstLetter(
													sourceAsMap.get("kibana.alert.rule.severity").toString())
											+ "\"" + ",\"" + score + "\"" + ",\"" + id + "\"" + ",\""
											+ escapeJavaScriptString(sourceAsMap.get("kibana.alert.reason").toString())
											+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.workflow_status") + "\",\""
											+ hit.getIndex().toString() + "\")'" + ">"
											+ "<i class='fa fa-solid fa-expand'></i></a>");

							ob.put("Risk", "NA");
							if (sourceAsMap.get("kibana.alert.rule.severity").toString().equalsIgnoreCase("high")) {
								ob.put("Risk", "73");

							}
						}

						////

						if (sourceAsMap.containsKey("kibana.alert.risk_score")) {

							String status2 = sourceAsMap.get("kibana.alert.workflow_status").toString();
							if (status2.equalsIgnoreCase("open")) {

								ob.put("SIEM Action", "<a href='#'onclick='RuleDescription1(\""
										+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
										+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
										+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.risk_score").toString() + "\""
										+ ",\"" + id + "\"" + ",\"" + sourceAsMap.get("kibana.alert.reason").toString()

										+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.workflow_status").toString()

										+ "\")'" + ">" + "<i class='fas fa-indent' onclick='myaction(this,\"" + id
										+ "\",\"" + executable + "\", \"" + ipV4 + "\" ,\"" + name + "\" ,\"" + ipHost
										+ "\",\"" + targetUserName + "\", \""
										+ (sourceAsMap.get("kibana.alert.rule.severity").toString())
										+ "\")' style='color: indianred;cursor: pointer;' title='Action' ></i></a>");

							} else if (status2 != null && status2.trim().equalsIgnoreCase("closed")) {
								Object actionsObj = sourceAsMap.get("alert.rule.actions");

								String actions = (actionsObj != null) ? actionsObj.toString() : "";

								ob.put("SIEM Action", actions);
							}
							ob.put("Risk", sourceAsMap.get("kibana.alert.risk_score").toString());
						}

						System.out.println("Severity: " + sourceAsMap.get("kibana.alert.rule.severity"));

						if (sourceAsMap.containsKey("kibana.alert.risk_score") == false) {
							String score = "NA";

							String status2 = sourceAsMap.get("kibana.alert.workflow_status").toString();
							String severity = capitalizeFirstLetter(
									sourceAsMap.get("kibana.alert.severity").toString());
							System.out.println("Severity: " + severity);
							if (status2.equalsIgnoreCase("open")) {
								ob.put("SIEM Action", "<a href='#'onclick='RuleDescription1(\""
										+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
										+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
										+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.risk_score").toString() + "\""
										+ ",\"" + id + "\"" + ",\"" + sourceAsMap.get("kibana.alert.reason").toString()

										+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.workflow_status").toString()

										+ "\")'" + ">" + "<i class='fas fa-indent' onclick='myaction(this,\"" + id
										+ "\",\"" + executable + "\", \"" + ipV4 + "\" ,\"" + name + "\" ,\"" + ipHost
										+ "\",\"" + targetUserName + "\", \""
										+ (sourceAsMap.get("kibana.alert.rule.severity").toString())
										+ "\")' style='color: indianred;cursor: pointer;' title='Action' ></i></a>");
							} else if (status2 != null && status2.trim().equalsIgnoreCase("closed")) {
								Object actionsObj = sourceAsMap.get("alert.rule.actions");

								String actions = (actionsObj != null) ? actionsObj.toString() : "";

								ob.put("SIEM Action", actions);
							}
							ob.put("Risk", "NA");
						}

						if (sourceAsMap.containsKey("ip_ADDRESS")) {

							ob.put("Hostip", sourceAsMap.get("ip_ADDRESS").toString());
						} else if (sourceAsMap.containsKey("sourceip")) {
							ob.put("Hostip", sourceAsMap.get("sourceip").toString());
						} else {

							if (sourceAsMap.containsKey("host") == false) {
								System.out.println("inside host not found block alert dashboard");
								if (sourceAsMap.containsKey("logger_ip")) {
									String loggerIp = sourceAsMap.get("logger_ip").toString();
									String loggerIpWithoutBrackets = loggerIp.replace("[", "").replace("]", "");
									ob.put("Hostip", loggerIpWithoutBrackets);
								} else {
									ob.put("Hostip", "NA");
								}
							} else {

								if (sourceAsMap.containsKey("host")) {

									Map<Object, Object> host1 = (Map<Object, Object>) sourceAsMap.get("host");

									if (host1 == null) {
										ob.put("Hostip", "NA");
									}
									if (sourceAsMap.containsKey("host")) {

										Map<Object, Object> host = (Map<Object, Object>) sourceAsMap.get("host");

										if (host == null) {
											ob.put("Hostip", "NA");
										} else {
											if (host.containsKey("hostname")) {
												String hostname = host.get("hostname").toString();
												ob.put("Hostip", hostname.replace("[", "").replace("]", ""));

											} else if (host.containsKey("ip")) {

												String hostname = host.get("ip").toString();
												ob.put("Hostip", hostname.replace("[", "").replace("]", ""));

											} else {

												ob.put("Hostip", "NA");
											}

										}
									}
								} else {
									ob.put("Hostip", "NA");
								}

							}

						}

						if (sourceAsMap.containsKey("kibana.alert.status")) {

							ob.put("status", sourceAsMap.get("kibana.alert.status").toString());
						} else {

							ob.put("status", "open");
						}
						if (sourceAsMap.containsKey("kibana.alert.workflow_status")) {

							ob.put("status", sourceAsMap.get("kibana.alert.workflow_status").toString());
						} else {
							ob.put("status", "open");
						}

						if (sourceAsMap.containsKey("message")) {
							ob.put("Message", sourceAsMap.get("message").toString().replaceAll("\\s+", " ")
									.replaceAll("(.{100})", "$1\n"));
						} else {
							if (sourceAsMap.containsKey("event.original")) {
								ob.put("Message", sourceAsMap.get("event.original").toString().replaceAll("\\s+", " ")
										.replaceAll("(.{100})", "$1\n"));
							} else {
								ob.put("Message", "NA");
							}

						}
					
						// encrypted ip
						
						  if (sourceAsMap.containsKey("host")) {
								Map<Object, Object> objectip = (Map<Object, Object>) sourceAsMap.get("host");

								Object ipObject = objectip.get("ip");

								if (ipObject != null) {
									System.out.println("[INFO] NOT NULL []" + ipObject);

									// Handle JSONArray
									if (ipObject instanceof JSONArray) {
										for (Object str : (JSONArray) ipObject) {
											try {
												InetAddress address = InetAddress.getByName((String) str);
												if (address instanceof Inet4Address) {
													ipHost = address.getHostAddress();
													break; // Stop after getting the first valid IPv4 address
												}
											} catch (Exception e) {
												System.out.println("[ERROR] Unable to resolve IP for: " + str);
											}
										}
									}

									// Handle String array
									else if (ipObject instanceof String[]) {
										for (String str : (String[]) ipObject) {
											try {
												InetAddress address = InetAddress.getByName(str);
												if (address instanceof Inet4Address) {
													ipHost = address.getHostAddress();
													break;
												}
											} catch (Exception e) {
												System.out.println("[ERROR] Unable to resolve IP for: " + str);
											}
										}
									}
									// Handle ArrayList
									else if (ipObject instanceof ArrayList) {
										for (String str : (ArrayList<String>) ipObject) {
											try {
												InetAddress address = InetAddress.getByName(str);
												if (address instanceof Inet4Address) {
													ipHost = address.getHostAddress();
													break;
												}
											} catch (Exception e) {
												System.out.println("[ERROR] Unable to resolve IP for: " + str);
											}
										}
									}
									// Handle single string case
									else {
										try {
											InetAddress address = InetAddress.getByName((String) ipObject);
											if (address instanceof Inet4Address) {
												ipHost = address.getHostAddress();
											}
										} catch (Exception e) {
											System.out.println("[ERROR] Unable to resolve IP for: " + ipObject);
										}
									}

									// ✅ Encrypt IP before putting in JSON
									if (ipHost != null && !ipHost.isEmpty()) {
										String encryptedIp;
										try {
											encryptedIp = Base64.getEncoder().encodeToString(ipHost.getBytes());
										} catch (Exception e) {
											encryptedIp = "ENC_ERR";
										}

										ob.put("HostipE", encryptedIp); // encrypted IP
										ob.put("FullHostip", ipHost); // original IP
									} else {
										ob.put("HostipE", "NA");
										ob.put("FullHostip", "NA");
									}


								} else {
									if (objectip.containsKey("name")) {
										try {
											InetAddress address = InetAddress.getByName((String) objectip.get("name"));

											ipHost = address.getHostAddress(); // ✅ fixed (no redeclaration)

											// ✅ Encrypt hostname resolved IP
											String encryptedIp;
											try {
												encryptedIp = Base64.getEncoder().encodeToString(ipHost.getBytes());
											} catch (Exception e) {
												encryptedIp = "ENC_ERR";
											}

											ob.put("HostipE", encryptedIp);
											ob.put("FullHostip", ipHost);

										} catch (Exception e) {
											ob.put("HostipE", "NA");
											ob.put("FullHostip", "NA");
											System.out.println(
													"[ERROR] Unable to resolve IP for host name: " + objectip.get("name"));
										}
									} else {
										ob.put("HostipE", "NA");
										ob.put("FullHostip", "NA");
									}
									System.out.println("[INFO] String []" + ob);
								}
							} else {
								ob.put("HostipE", "NA");
								ob.put("FullHostip", "NA");
							}

						arr.put(ob);
					}

				}

			}

		} catch (Exception e) {
			e.printStackTrace();
		}
		ElasticConnection.closeconnection();
		return arr;

	}

	public JSONArray getListofalertsstatus(String status, String timerange) {
		System.out.println("stetus " + status);
		HashMap<String, Long> hostIpCountMap = new HashMap<>();
		JSONArray arr = new JSONArray();

		try {
			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			RangeQueryBuilder rangeQuery = ElasticConnection.createRangeQuery(timerange);
			// String fieldName = "kibana.alert.rule.name";
			// String aggregationName = fieldName + "_group";
			// You can check the index name and choose the field accordingly

			searchSourceBuilder.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));
			BoolQueryBuilder boolQuery1 = QueryBuilders.boolQuery().must(rangeQuery);
			if (status.equalsIgnoreCase("all")) {
				boolQuery1.must(QueryBuilders.matchAllQuery());

			} else {
				TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status", status);
				boolQuery1.must(termsQuery2);
			}
			TermsAggregationBuilder termsAggregation = null;
			TermsAggregationBuilder severityAggregation = null;
			String[] indices = ElasticConnection.indexExistNames();
			String[] array;
			for (int length = (array = indices).length, j = 0; j < length; ++j) {
				String index2 = array[j];
				if (index2.equalsIgnoreCase(AppData.ALERT_INDEX)) {
					termsAggregation = AggregationBuilders.terms("kibana_alert_rule_name_count" + j)
							.field("kibana.alert.rule.name").size(2000);
					if (status.equalsIgnoreCase("all")) {
						boolQuery1.must(QueryBuilders.matchAllQuery());

					} else {
						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
								status);
						boolQuery1.must(termsQuery2);
					}
					severityAggregation = AggregationBuilders.terms("kibana_alert_severity_count" + j)
							.field("kibana.alert.severity").size(2000);
					boolQuery1.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));
					// searchSourceBuilder.aggregation(termsAggregation.subAggregation(severityAggregation));
					searchSourceBuilder.query(boolQuery1);

				} else {
					termsAggregation = AggregationBuilders.terms("kibana_alert_rule_name_count" + j)
							.field("kibana.alert.rule.name").size(2000);
					if (status.equalsIgnoreCase("all")) {
						boolQuery1.must(QueryBuilders.matchAllQuery());

					} else {
						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
								status);
						boolQuery1.must(termsQuery2);

					}

					severityAggregation = AggregationBuilders.terms("kibana_alert_severity_count" + j)
							.field("kibana.alert.rule.severity").size(2000);
					boolQuery1.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));
					searchSourceBuilder.query(boolQuery1);
				}
				// searchSourceBuilder.aggregation(termsAggregation);
				searchSourceBuilder.aggregation(termsAggregation.subAggregation(severityAggregation));
				SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder, index2);
//
				// String aggregationName = result.getKey();
				// SearchResponse searchResponse = result.getValue();
				// System.out.println("aggregationName:"+aggregationName);
				// System.out.println("searchResponse:"+searchResponse);
				if (searchResponse != null && searchResponse.getAggregations() != null) {
					// Process the aggregation result

					Terms computerNameTerms = searchResponse.getAggregations().get("kibana_alert_rule_name_count" + j);

					for (Terms.Bucket bucket : computerNameTerms.getBuckets()) {
						String computerName = bucket.getKeyAsString();
						long eventCount = bucket.getDocCount();
						Terms severityTerms = bucket.getAggregations().get("kibana_alert_severity_count" + j);

						for (Terms.Bucket severityBucket : severityTerms.getBuckets()) {
							String severity = severityBucket.getKeyAsString(); // Contains severity

							// Combine rule name and severity as needed
							String combinedKey = computerName + "~" + severity;

							// Use the combinedKey as the map key
							hostIpCountMap.put(combinedKey, eventCount);
						}
						// hostIpCountMap.put(computerName, eventCount);
					}
				}
			}
			System.out.println("hostIpCountMap:" + hostIpCountMap);
			Map<String, Long> sortedHostIpCountMap = hostIpCountMap.entrySet().stream()
					.sorted(Map.Entry.<String, Long>comparingByValue().reversed()).limit(2000) // Limit to the top 10
																								// values
					.collect(Collectors.toMap(Map.Entry::getKey, Map.Entry::getValue, (e1, e2) -> e1,
							LinkedHashMap::new));

			System.out.println("sortedHostIpCountMap in all indices: " + sortedHostIpCountMap);
			int distinctcount = sortedHostIpCountMap.size();
			for (Map.Entry<String, Long> entry : sortedHostIpCountMap.entrySet()) {
				String combinedKey = entry.getKey(); // Contains both alertRuleName and indexName
				long count = entry.getValue();

				StringBuilder sb = new StringBuilder();
				String[] s = combinedKey.split("~");
				combinedKey = s[0];
				String severitydata = s[1];
				for (int i = 0; i < combinedKey.length(); i++) {

					if (i > 0 && (i % 25 == 0)) {
						sb.append("<br>");
					}

					sb.append(combinedKey.charAt(i));
				}

				String rulename = sb.toString();
				// System.out.println("In if of all indices");

				if (count > 0) {
					JSONObject object = new JSONObject();

					object.put("name", "<a href='#' style='color:white;'  " + "onclick='viewrulename1(\"" + combinedKey
							+ "\",\"" + count + "\")'>" + rulename + "</a>");
					object.put("y", count);
					if (severitydata.equalsIgnoreCase("low")) {

						object.put("severity",
								"<font color='#607d3b;'>" + capitalizeFirstLetter(severitydata) + "</font>");

					} else if (severitydata.equalsIgnoreCase("medium")) {
						object.put("severity",
								"<font color='#ffb216'>" + capitalizeFirstLetter(severitydata) + "</font>");

//						object.put("rulename","<font color='#ffb216' onclick='viewrulename(\"" + computerName+ "\")'>"+ capitalizeFirstLetter(computerName)+ "</font>");
					}

					else if (severitydata.equalsIgnoreCase("high")) {
						object.put("severity",
								"<font color='#f38701;'>" + capitalizeFirstLetter(severitydata) + "</font>");

//					
//					
					}

					else if (severitydata.equalsIgnoreCase("critical")) {
						object.put("severity",
								"<font color='#a73333;'>" + capitalizeFirstLetter(severitydata) + "</font>");

//					
					}

					// Include both rule and indexName in the onclick attribute
					object.put("onclick",
							"<a href='#' style='color:white;' data-target='#modal-editdevice' data-toggle='modal' "
									+ "onclick='viewrulename(\"" + combinedKey + "\")'>" + rulename + "</a>");

					arr.put(object);
				}
			}

			System.out.println("arr jsonData:" + arr);
		} catch (Exception e) {
			e.printStackTrace();
			System.out.println("Top 10 risk:" + e);
		} finally {
			ElasticConnection.closeconnection();
		}

		return arr;
	}
	
	
	
	public JSONArray getListofalertsstatus123(String status, String timerange) {

		HashMap<String, Long> hostIpCountMap = new HashMap<>();
		JSONArray arr = new JSONArray();

		try {
			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			RangeQueryBuilder rangeQuery = ElasticConnection.createRangeQuery(timerange);
			// String fieldName = "kibana.alert.rule.name";
			// String aggregationName = fieldName + "_group";
			// You can check the index name and choose the field accordingly

			searchSourceBuilder.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));
			BoolQueryBuilder boolQuery1 = QueryBuilders.boolQuery().must(rangeQuery);
			if (status.equalsIgnoreCase("all")) {
				boolQuery1.must(QueryBuilders.matchAllQuery());

			} else {
				TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status", status);
				boolQuery1.must(termsQuery2);
			}
			TermsAggregationBuilder termsAggregation = null;
			TermsAggregationBuilder severityAggregation = null;
			String[] indices = ElasticConnection.indexExistNames();
			String[] array;
			for (int length = (array = indices).length, j = 0; j < length; ++j) {
				String index2 = array[j];
				if (index2.equalsIgnoreCase(AppData.ALERT_INDEX)) {
					termsAggregation = AggregationBuilders.terms("kibana_alert_rule_name_count" + j)
							.field("kibana.alert.rule.name").size(2000);
					if (status.equalsIgnoreCase("all")) {
						boolQuery1.must(QueryBuilders.matchAllQuery());

					} else {
						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
								status);
						boolQuery1.must(termsQuery2);
					}
					severityAggregation = AggregationBuilders.terms("kibana_alert_severity_count" + j)
							.field("kibana.alert.severity").size(2000);
					boolQuery1.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));
					// searchSourceBuilder.aggregation(termsAggregation.subAggregation(severityAggregation));
					searchSourceBuilder.query(boolQuery1);

				} else {
					termsAggregation = AggregationBuilders.terms("kibana_alert_rule_name_count" + j)
							.field("kibana.alert.rule.name").size(2000);
					if (status.equalsIgnoreCase("all")) {
						boolQuery1.must(QueryBuilders.matchAllQuery());

					} else {
						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
								status);
						boolQuery1.must(termsQuery2);

					}

					severityAggregation = AggregationBuilders.terms("kibana_alert_severity_count" + j)
							.field("kibana.alert.rule.severity").size(2000);
					boolQuery1.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));
					searchSourceBuilder.query(boolQuery1);
				}
				// searchSourceBuilder.aggregation(termsAggregation);
				searchSourceBuilder.aggregation(termsAggregation.subAggregation(severityAggregation));
				SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder, index2);
//
				// String aggregationName = result.getKey();
				// SearchResponse searchResponse = result.getValue();
				// System.out.println("aggregationName:"+aggregationName);
				// System.out.println("searchResponse:"+searchResponse);
				if (searchResponse != null && searchResponse.getAggregations() != null) {
					// Process the aggregation result

					Terms computerNameTerms = searchResponse.getAggregations().get("kibana_alert_rule_name_count" + j);

					for (Terms.Bucket bucket : computerNameTerms.getBuckets()) {
						String computerName = bucket.getKeyAsString();
						long eventCount = bucket.getDocCount();
						Terms severityTerms = bucket.getAggregations().get("kibana_alert_severity_count" + j);

						for (Terms.Bucket severityBucket : severityTerms.getBuckets()) {
							String severity = severityBucket.getKeyAsString(); // Contains severity

							// Combine rule name and severity as needed
							String combinedKey = computerName + "~" + severity;

							// Use the combinedKey as the map key
							hostIpCountMap.put(combinedKey, eventCount);
						}
						// hostIpCountMap.put(computerName, eventCount);
					}
				}
			}
			System.out.println("hostIpCountMap:" + hostIpCountMap);
			Map<String, Long> sortedHostIpCountMap = hostIpCountMap.entrySet().stream()
					.sorted(Map.Entry.<String, Long>comparingByValue().reversed()).limit(2000) // Limit to the top 10
																								// values
					.collect(Collectors.toMap(Map.Entry::getKey, Map.Entry::getValue, (e1, e2) -> e1,
							LinkedHashMap::new));

			System.out.println("sortedHostIpCountMap in all indices: " + sortedHostIpCountMap);
			int distinctcount = sortedHostIpCountMap.size();
			for (Map.Entry<String, Long> entry : sortedHostIpCountMap.entrySet()) {
				String combinedKey = entry.getKey(); // Contains both alertRuleName and indexName
				long count = entry.getValue();

				StringBuilder sb = new StringBuilder();
				String[] s = combinedKey.split("~");
				combinedKey = s[0];
				String severitydata = s[1];
				for (int i = 0; i < combinedKey.length(); i++) {

					if (i > 0 && (i % 25 == 0)) {
						sb.append("<br>");
					}

					sb.append(combinedKey.charAt(i));
				}

				String rulename = combinedKey; 

				if (count > 0) {
					JSONObject object = new JSONObject();


					  object.put("name", combinedKey); 
					    object.put("plain_name", combinedKey);
					    object.put("y", count);
					    
					    object.put("severity", severitydata); 
					    object.put("severity_display", capitalizeFirstLetter(severitydata));
					    object.put("full_name", combinedKey); 
					    
					    arr.put(object);
				}
			}

			System.out.println("arr jsonData:" + arr);
		} catch (Exception e) {
			e.printStackTrace();
			System.out.println("Top 10 risk:" + e);
		} finally {
			ElasticConnection.closeconnection();
		}

		return arr;
	}
	

	private static String escapeForJavaScript(Object value) {
		return value != null ? value.toString().replace("\"", "\\\"") : "";
	}

	public JSONArray getSourceeeipRecords() {
		JSONArray hostValueCounts = new JSONArray();
		Map<String, Map<String, Object>> hostIpCountMap = new HashMap<>();

		int page = 0;
		int batchSize = 1000; // Number of results per request

		while (true) {
			// Create search request with pagination
			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			searchSourceBuilder
					.fetchSource(new String[] { "source.ip", "source.geo.location", "source.geo.country_name" }, null);
			searchSourceBuilder.query(QueryBuilders.existsQuery("source.geo.location"));
			searchSourceBuilder.size(batchSize);
			searchSourceBuilder.from(page * batchSize); // Pagination

			// Execute search request
			SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder, AppData.ALERT_INDEX);

			// Process search hits
			SearchHit[] hits = searchResponse.getHits().getHits();
			if (hits.length == 0) {
				break; // Stop if no more results
			}

			processSearchHits(searchResponse, hostIpCountMap);
			page++; // Move to the next page
		}

		// Convert results to JSON array
		for (Map.Entry<String, Map<String, Object>> entry : hostIpCountMap.entrySet()) {
			JSONObject obj = new JSONObject();
			obj.put("sourceIp", entry.getKey());
			obj.put("count", entry.getValue().getOrDefault("count", 1)); // Default count to 1 if missing
			obj.put("countryName", entry.getValue().get("countryName"));
			obj.put("latitude", entry.getValue().get("latitude"));
			obj.put("longitude", entry.getValue().get("longitude"));
			hostValueCounts.put(obj);
		}

		// Print final results
		System.out.println("Total Records Retrieved: " + hostValueCounts.length());
		return hostValueCounts;
	}

	public void processSearchHits(SearchResponse searchResponse, Map<String, Map<String, Object>> hostIpCountMap) {
		for (SearchHit hit : searchResponse.getHits().getHits()) {
			Map<String, Object> sourceMap = hit.getSourceAsMap();
			String sourceIp = "Unknown";
			String countryName = "Unknown";
			double lat = 0.0;
			double lon = 0.0;

			if (sourceMap.containsKey("source")) {
				Map<String, Object> sourceField = (Map<String, Object>) sourceMap.get("source");

				// Extract source.ip
				if (sourceField.containsKey("ip")) {
					sourceIp = sourceField.get("ip").toString();
				}

				// Extract geo location and country
				if (sourceField.containsKey("geo")) {
					Map<String, Object> geoField = (Map<String, Object>) sourceField.get("geo");

					// Extract country name
					if (geoField.containsKey("country_name")) {
						countryName = geoField.get("country_name").toString();
					}

					// Extract location (lat, lon)
					if (geoField.containsKey("location")) {
						Object locationObj = geoField.get("location");

						if (locationObj instanceof Map) {
							Map<String, Object> locationMap = (Map<String, Object>) locationObj;
							lat = locationMap.get("lat") != null ? Double.parseDouble(locationMap.get("lat").toString())
									: 0.0;
							lon = locationMap.get("lon") != null ? Double.parseDouble(locationMap.get("lon").toString())
									: 0.0;
						} else if (locationObj instanceof String) {
							try {
								JSONObject jsonLocation = new JSONObject(locationObj.toString());
								lat = jsonLocation.getDouble("lat");
								lon = jsonLocation.getDouble("lon");
							} catch (Exception e) {
								System.out.println("Error parsing location JSON: " + locationObj);
							}
						}
					}
				}
			}

			// Update count for the IP
			if (!hostIpCountMap.containsKey(sourceIp)) {
				Map<String, Object> ipInfo = new HashMap<>();
				ipInfo.put("count", 1);
				ipInfo.put("countryName", countryName);
				ipInfo.put("latitude", lat);
				ipInfo.put("longitude", lon);
				hostIpCountMap.put(sourceIp, ipInfo);
			} else {
				Map<String, Object> existingData = hostIpCountMap.get(sourceIp);
				int count = (int) existingData.getOrDefault("count", 1);
				existingData.put("count", count + 1);
			}
		}

	}

	public JSONArray Rulelistingmap() {

		// System.out.println("inside alert dashboard listing:::::");
		String status = "open";
		JSONArray arr = new JSONArray();
		JSONArray test = new JSONArray();

		ElasticConnection ElasticConnection = new ElasticConnection();

		try {

			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();

			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();

			// RangeQueryBuilder rangeQuery = ElasticConnection.createRangeQuery(timerange);
			// // End of the current day
//				RangeQueryBuilder rangeQuery = null;

//				rangeQuery = QueryBuilders.rangeQuery("@timestamp").gte("now/d").lt("now");

			// boolQuery.must(rangeQuery);
			// boolQuery.must(termsQuery1);
			boolQuery.must(QueryBuilders.matchAllQuery());
//				searchSourceBuilder.query(boolQuery);

			searchSourceBuilder.sort("@timestamp", SortOrder.DESC);
			// Set the starting point of the results
			// searchSourceBuilder.from(0); // Start from the first result

			// Set the number of results to retrieve
			// searchSourceBuilder.size(200); // Retrieve up to 200 results

			// Limit to 200 hits
			searchSourceBuilder.size(200);

			SearchResponse searchResponse = null;

			String[] indices = ElasticConnection.indexExistNames();

			// System.out.println("indices 23:"+ Arrays.toString(indices));

			String indexname = "";

			for (String action : indices) {

				// System.out.println(" hiii");

				indexname = action;

				// System.out.println("indexname 23:"+indexname);

				if (indexname.equalsIgnoreCase(AppData.ALERT_INDEX)) {
					boolQuery.must(QueryBuilders.existsQuery("source.geo.location"));
					if (status.equalsIgnoreCase("all")) {

						boolQuery.must(QueryBuilders.matchAllQuery());

//							searchSourceBuilder.query(boolQuery);
					} else {
						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
								status);
						boolQuery.must(termsQuery2);

					}
					boolQuery.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));

				} else {
					if (status.equalsIgnoreCase("all")) {
						boolQuery.must(QueryBuilders.matchAllQuery());
//							searchSourceBuilder.query(boolQuery);

					} else {
						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
								status);
						boolQuery.must(termsQuery2);
//							searchSourceBuilder.query(boolQuery);
					}

				}
				searchSourceBuilder.query(boolQuery);
				searchResponse = ElasticConnection.searchrequest(searchSourceBuilder, action);

				// System.out.println("searchResponse 23:"+searchResponse);
				if (searchResponse != null) {
					SearchHits hits = searchResponse.getHits();
					// System.out.println("Total Hits from Elasticsearch 23: " +
					// hits.getTotalHits().value);
					System.out.println("Index vvvvvvv 23: " + action + ", Hits 23: " + hits.getHits().length);
					for (SearchHit hit : hits.getHits()) {

						// if (arr.length() >= 200) break; // Limit the results to 200

						JSONObject ob = new JSONObject();
						String id = hit.getId(); // Get document ID
						// String indexname=hit.getIndex();
						// ob.put("type1", "<i class='fa fa-solid fa-expand'></i>");

						ob.put("Type1",
								"<a href='#' data-toggle='modal' data-target='#actionTakenModel'onclick='viewjsonnnn(\""
										+ id + "\")'><i class='fa fa-solid fa-expand' style='color:green;'></i></a>");
						Map<String, Object> sourceAsMap = hit.getSourceAsMap();
						if (sourceAsMap.get("kibana.alert.reason") == null) {
							ob.put("alertreason", "NA");
						} else {
							ob.put("alertreason", sourceAsMap.get("kibana.alert.reason").toString());
						}

						String isoInstantString = sourceAsMap.get("@timestamp").toString(); // Example ISO Instant
						Instant instant = Instant.parse(isoInstantString);

						ZoneId indianTimeZone = ZoneId.of("Asia/Kolkata");
						ZonedDateTime indianTimestamp = instant.atZone(indianTimeZone);

						DateTimeFormatter indianTimestampFormat = DateTimeFormatter
								.ofPattern("dd-MM-yyyy HH:mm:ss.SSS");

						String indianTimestampString = indianTimestamp.format(indianTimestampFormat);
						//
						ob.put("DateTime", indianTimestampString);

						if (sourceAsMap.containsKey("kibana.alert.rule.severity")) {

							if (sourceAsMap.get("kibana.alert.rule.severity").toString().equalsIgnoreCase("low")) {

								ob.put("severity",
										"<font color='#607d3b;'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.severity").toString())
												+ "</font>");

//								ob.put("rulename", "<a color='#607d3b;' onclick='viewrulename11(\""
//										+ escapeForJavaScript(sourceAsMap.get("kibana.alert.rule.name")) + "\",\""
//										+ escapeForJavaScript(id) + "\")>"
//										+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.rule.name").toString())
//										+ "</a>");
								ob.put("rulename",
										"<font color='#607d3b'  style='cursor:pointer' onclick='viewrulename11(\""
												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\"" + id
												+ "\")'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.name").toString())
												+ "</font>");

							} else if (sourceAsMap.get("kibana.alert.rule.severity").toString()
									.equalsIgnoreCase("medium")) {
								ob.put("severity",
										"<font color='#ffb216;'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.severity").toString())
												+ "</font>");
								ob.put("rulename",
										"<font color='#ffb216'  style='cursor:pointer' onclick='viewrulename11(\""
												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\"" + id
												+ "\")'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.name").toString())
												+ "</font>");

//								ob.put("rulename", "<a color='#ffb216;' onclick='viewrulename11(\""
//										+ escapeForJavaScript(sourceAsMap.get("kibana.alert.rule.name")) + "\",\""
//										+ escapeForJavaScript(id) + "\")>"
//										+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.rule.name").toString())
//										+ "</a>");

							}

							else if (sourceAsMap.get("kibana.alert.rule.severity").toString()
									.equalsIgnoreCase("high")) {
								ob.put("severity",
										"<font color='#f38701;'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.severity").toString())
												+ "</font>");

//								ob.put("rulename", "<a color='#f38701;' onclick='viewrulename11(\""
//										+ escapeForJavaScript(sourceAsMap.get("kibana.alert.rule.name")) + "\",\""
//										+ escapeForJavaScript(id) + "\")>"
//										+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.rule.name").toString())
//										+ "</a>");
								ob.put("rulename",
										"<font color='#f38701;'  style='cursor:pointer' onclick='viewrulename11(\""
												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\"" + id
												+ "\")'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.name").toString())
												+ "</font>");

//								ob.put("rulename",
//										"<font color='#f38701;' onclick='viewrulename11(\""
//												+ escapeForJavaScript(sourceAsMap.get("kibana.alert.rule.name"))
//												+ "\",\"" + escapeForJavaScript(id) + "\")>"
//												+ capitalizeFirstLetter(
//														sourceAsMap.get("kibana.alert.rule.name").toString())
//												+ "</font>");
							}

							else if (sourceAsMap.get("kibana.alert.rule.severity").toString()
									.equalsIgnoreCase("critical")) {
								ob.put("severity",
										"<font color='#a73333;'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.severity").toString())
												+ "</font>");

//								ob.put("rulename",
//										"<a color='#a73333'  style='cursor:pointer' onclick='RuleDescription(\""
//												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
//												+ action + "\")'>" + capitalizeFirstLetter(
//														sourceAsMap.get("kibana.alert.rule.name").toString())
//												+ "</a>");
//							
								ob.put("rulename",
										"<font color='#a73333;'  style='cursor:pointer' onclick='viewrulename11(\""
												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\"" + id
												+ "\")'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.name").toString())
												+ "</font>");
							}

						} else if (sourceAsMap.containsKey("kibana.alert.severity")) {

							// System.out.println("in second");

							if (sourceAsMap.get("kibana.alert.severity").toString().equalsIgnoreCase("low")) {

								ob.put("severity",
										"<font color='#607d3b;'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.severity").toString())
												+ "</font>");

								ob.put("rulename",
										"<font color='#607d3b;'  style='cursor:pointer' onclick='viewrulename11(\""
												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\"" + id
												+ "\")'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.name").toString())
												+ "</font>");
//								ob.put("rulename",
//										"<font color='#607d3b'  style='cursor:pointer' onclick='viewrulename11(\""
//												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
//												+ action + "\")'>"
//												+ capitalizeFirstLetter(
//														sourceAsMap.get("kibana.alert.rule.name").toString())
//												+ "</font>");

							} else if (sourceAsMap.get("kibana.alert.severity").toString().equalsIgnoreCase("medium")) {
								ob.put("severity",
										"<font color='#ffb216'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.severity").toString())
												+ "</font>");

								ob.put("rulename",
										"<font color='#ffb216'  style='cursor:pointer' onclick='RuleDescription(\""
												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
												+ action + "\")'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.name").toString())
												+ "</font>");

//								ob.put("rulename",
//										"<font color='#ffb216'  style='cursor:pointer' onclick='RuleDescription(\""
//												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
//												+ action + "\")'>"
//												+ capitalizeFirstLetter(
//														sourceAsMap.get("kibana.alert.rule.name").toString())
//												+ "</font>");

							}

							else if (sourceAsMap.get("kibana.alert.severity").toString().equalsIgnoreCase("high")) {
								ob.put("severity",
										"<font color='#f38701;'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.severity").toString())
												+ "</font>");

								ob.put("rulename",
										"<font color='#f38701;'  style='cursor:pointer' onclick='RuleDescription(\""
												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
												+ action + "\")'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.name").toString())
												+ "</font>");

//								ob.put("rulename",
//										"<font color='#f38701'  style='cursor:pointer' onclick='RuleDescription(\""
//												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
//												+ action + "\")'>"
//												+ capitalizeFirstLetter(
//														sourceAsMap.get("kibana.alert.rule.name").toString())
//												+ "</font>");
							}

							else if (sourceAsMap.get("kibana.alert.severity").toString().equalsIgnoreCase("critical")) {
								ob.put("severity",
										"<font color='#a73333;'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.severity").toString())
												+ "</font>");
//								f38701

								ob.put("rulename",
										"<font color='#a73333;'  style='cursor:pointer' onclick='RuleDescription(\""
												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
												+ action + "\")'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.name").toString())
												+ "</font>");

//								ob.put("rulename",
//										"<font color='#a73333'  style='cursor:pointer' onclick='RuleDescription(\""
//												+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
//												+ action + "\")'>"
//												+ capitalizeFirstLetter(
//														sourceAsMap.get("kibana.alert.rule.name").toString())
//												+ "</font>");
//								
							}

						}

						ob.put("id", id);

//							ob.put("type", "alert");

						String executable = null;
//						if(indexname.equalsIgnoreCase(AppData.ALERT_INDEX))
//						{
						if (sourceAsMap.containsKey("process")) {

							// executable = executable.replace("\\", "\\\\");
							Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("process");
							if (objectprocess.containsKey("executable")) {
								// Object executeObject = objectprocess.get("executable");

								executable = objectprocess.get("executable").toString().replace("\\", "\\\\");
								// System.out.println("executable:::"+executable);
//									ob.put("Path", executable);

							}
						} else {
							executable = "NA";
//								ob.put("Path", "NA");

						}

						String ipV4 = "";
						if (sourceAsMap.containsKey("source")) {
							Map<Object, Object> objectip = (Map<Object, Object>) sourceAsMap.get("source");

							Object ipObject = objectip.get("ip");
							// String ipV4 = "NA";
							if (ipObject != null) {
								System.out.println("[INFO] NOT NULL []" + ipObject);
								if (ipObject instanceof JSONArray) {

									// System.out.println("[INFO] String []" + ipObject);

									for (Object str : (JSONArray) ipObject) {
										System.out.println("" + str);

										InetAddress address = InetAddress.getByName((String) str);

										if (address instanceof Inet4Address) {
											ipV4 = (String) str;
											// your IP is IPv4
										} else if (address instanceof Inet6Address) {
											// ipv6 = (String) str;
											// your IP is IPv6
										}

									}
								} else if (ipObject instanceof String[]) {

									// System.out.println("--->" + ipObject);
									for (String str : (String[]) ipObject) {
										System.out.println("" + str);

										InetAddress address = InetAddress.getByName((String) str);

										if (address instanceof Inet4Address) {
											ipV4 = (String) str;
											// your IP is IPv4
										} else if (address instanceof Inet6Address) {
											// ipv6 = (String) str;
											// your IP is IPv6
										}
									}
								} else if (ipObject instanceof ArrayList) {

									for (String str : (ArrayList<String>) ipObject) {
										// System.out.println("" + str);

										InetAddress address = InetAddress.getByName((String) str);

										if (address instanceof Inet4Address) {
											ipV4 = (String) str;
											// your IP is IPv4
										} else if (address instanceof Inet6Address) {
											// ipv6 = (String) str;
											// your IP is IPv6
										}

									}

								} else {

									ipV4 = (String) ipObject;
								}

								ob.put("Sourceip", ipV4);
							} else {

								if (objectip.containsKey("name")) {

									ob.put("Sourceip", objectip.get("name"));
								} else {
									ob.put("Sourceip", "NA");
								}
								// System.out.println("[INFO] String []" + ob);

							}

						} else {
							ob.put("Sourceip", "NA");
						}

						if (sourceAsMap.containsKey("message")) {
							ob.put("Message", sourceAsMap.get("message"));
						} else {
							ob.put("Message", "NA");
						}

						String ipHost = "";
						if (sourceAsMap.containsKey("logger_ip")) {
							ipHost = sourceAsMap.get("logger_ip").toString();

							ipHost = ipHost.replaceAll("\\[", "").replaceAll("\\]", "");
							ob.put("Hostip", sourceAsMap.get("logger_ip").toString().replaceAll("\\[", "")
									.replaceAll("\\]", ""));
						} else {
							ipHost = "NA";
							ob.put("Hostip", "NA");
						}

						String name = null;
						if (sourceAsMap.containsKey("user")) {

							// String name;
							Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("user");
							if (objectprocess.containsKey("name")) {
								// Object executeObject = objectprocess.get("name");

								name = objectprocess.get("name").toString();
								System.out.println("name:::" + name);
								// ob.put("User", name);

							}
						} else {
							name = "NA";
							// ob.put("User", "NA");

						}

						String targetUserName = null;

						if (sourceAsMap.containsKey("winlog") && sourceAsMap.get("winlog") instanceof Map) {
							Map<Object, Object> winlogMap = (Map<Object, Object>) sourceAsMap.get("winlog");

							if (winlogMap.containsKey("event_data") && winlogMap.get("event_data") instanceof Map) {
								Map<Object, Object> eventDataMap = (Map<Object, Object>) winlogMap.get("event_data");

								if (eventDataMap.containsKey("TargetUserName")) {
									targetUserName = eventDataMap.get("TargetUserName").toString();
								}
							}
						}

						if (targetUserName != null) {
							System.out.println("TargetUserName: " + targetUserName);
						} else {
							targetUserName = "NA";
							// ob.put("User", "NA");

						}

						String rulename = sourceAsMap.get("kibana.alert.rule.name").toString();
						if (sourceAsMap.containsKey("rule")) {
							Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("rule");
							if (objectprocess.containsKey("name")) {
								// Object executeObject = objectprocess.get("name");

								rulename = objectprocess.get("name").toString();
								// System.out.println("name:::" + rulename);
								// ob.put("User", name);

							} else {
								rulename = "NA";
								// ob.put("User", "NA");

							}

						}

						System.out.println("rulename:::::::::::::::::PPPP" + rulename);

						if (sourceAsMap.containsKey("kibana.alert.risk_score")) {

							String status2 = sourceAsMap.get("kibana.alert.workflow_status").toString();
							if (status2.equalsIgnoreCase("open")) {

								ob.put("Action", "<a href='#'onclick='RuleDescription2(\""
										+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
										+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
										+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.risk_score").toString() + "\""
										+ ",\"" + id + "\"" + ",\"" + sourceAsMap.get("kibana.alert.reason").toString()

										+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.workflow_status").toString()

										+ "\")'" + ">" + "<i class='fas fa-indent' onclick='myaction(this,\"" + id
										+ "\",\"" + executable + "\", \"" + ipV4 + "\" ,\"" + name + "\" ,\"" + ipHost
										+ "\",\"" + targetUserName + "\", \"" + rulename + "\", \""
										+ (sourceAsMap.get("kibana.alert.rule.severity").toString())
										+ "\")' style='color: indianred;cursor: pointer;' title='Action'></i></a>");

							} else if (status2 != null && status2.trim().equalsIgnoreCase("closed")) {
								Object actionsObj = sourceAsMap.get("alert.rule.actions");

								String actions = (actionsObj != null) ? actionsObj.toString() : "";

								ob.put("Action", actions);
							}
							ob.put("Risk", sourceAsMap.get("kibana.alert.risk_score").toString());
						}

						if (sourceAsMap.containsKey("kibana.alert.risk_score") == false) {
							String score = "NA";

							String status2 = sourceAsMap.get("kibana.alert.workflow_status").toString();
							String severity = capitalizeFirstLetter(
									sourceAsMap.get("kibana.alert.severity").toString());
							System.out.println("Severity: " + severity);
							if (status2.equalsIgnoreCase("open")) {
								ob.put("Action", "<a href='#'onclick='RuleDescription2(\""
										+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
										+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
										+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.risk_score").toString() + "\""
										+ ",\"" + id + "\"" + ",\"" + sourceAsMap.get("kibana.alert.reason").toString()

										+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.workflow_status").toString()

										+ "\")'" + ">" + "<i class='fas fa-indent' onclick='myaction(this,\"" + id
										+ "\",\"" + executable + "\", \"" + ipV4 + "\" ,\"" + name + "\" ,\"" + ipHost
										+ "\",\"" + targetUserName + "\", \"" + rulename + "\", \""
										+ (sourceAsMap.get("kibana.alert.rule.severity").toString())
										+ "\")' style='color: indianred;cursor: pointer;' title='Action' ></i></a>");
							} else if (status2 != null && status2.trim().equalsIgnoreCase("closed")) {
								Object actionsObj = sourceAsMap.get("alert.rule.actions");

								String actions = (actionsObj != null) ? actionsObj.toString() : "";

								ob.put("Action", actions);
							}
							ob.put("Risk", "NA");
						}

//						if (sourceAsMap.containsKey("kibana.alert.risk_score")) {
//
//							ob.put("Action",
//									"<a href='#'onclick='RuleDescription1(\""
//											+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
//											+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
//											+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.risk_score").toString()
//											+ "\"" + ",\"" + id + "\"" + ",\""
//											+ escapeJavaScriptString(sourceAsMap.get("kibana.alert.reason").toString())
//											+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.workflow_status").toString()
//											+ "\"" + ",\"" + hit.getIndex().toString() + "\")'" + ">"
//											+ "<i class='fa fa-solid fa-expand'></i></a>");
//							
//							ob.put("Risk", sourceAsMap.get("kibana.alert.risk_score").toString());
//						} else if (sourceAsMap.containsKey("kibana.alert.rule.risk_score")) {
//							// String score = "NA";
//
//							ob.put("Action",
//									"<a href='#'onclick='RuleDescription1(\""
//											+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
//											+ capitalizeFirstLetter(
//													sourceAsMap.get("kibana.alert.rule.severity").toString())
//											+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.rule.risk_score").toString()
//											+ "\"" + ",\"" + id + "\"" + ",\""
//											+ escapeJavaScriptString(sourceAsMap.get("kibana.alert.reason").toString())
//											+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.workflow_status") + "\",\""
//											+ hit.getIndex().toString() + "\")'" + ">"
//											+ "<i class='fa fa-solid fa-expand'></i></a>");
//							
//							ob.put("Risk", sourceAsMap.get("kibana.alert.rule.risk_score").toString());
//						} else {
//
//						
//
//							String score = "NA";
//
//							String severity = null;
//							if (sourceAsMap.get("kibana.alert.rule.severity") != null) {
//								severity = sourceAsMap.get("kibana.alert.rule.severity").toString();
//							} else if (sourceAsMap.get("kibana.alert.severity") != null) {
//								severity = sourceAsMap.get("kibana.alert.severity").toString();
//							}
//
//							ob.put("Action", "<a href='#'onclick='RuleDescription1(\""
//									+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
//									+ capitalizeFirstLetter(severity) + "\"" + ",\"" + score + "\"" + ",\"" + id + "\""
//									+ ",\"" + escapeJavaScriptString(sourceAsMap.get("kibana.alert.reason").toString())
//									+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.workflow_status") + "\",\""
//									+ hit.getIndex().toString() + "\")'" + ">"
//									+ "<i class='fa fa-solid fa-expand'></i></a>");
//							
//
//							ob.put("Risk", "NA");
//
//							if (sourceAsMap.containsKey("kibana.alert.rule.severity")) {
//								if (sourceAsMap.get("kibana.alert.rule.severity").toString().equalsIgnoreCase("high")) {
//									ob.put("Risk", "73");
//
//								}
//							} else if (sourceAsMap.containsKey("kibana.alert.severity")) {
//
//								if (sourceAsMap.get("kibana.alert.severity").toString().equalsIgnoreCase("high")) {
//									ob.put("Risk", "73");
//								}
//
//							}
//
//						}

						if (sourceAsMap.containsKey("ip_ADDRESS")) {

							ob.put("Hostip", sourceAsMap.get("ip_ADDRESS").toString());
						} else if (sourceAsMap.containsKey("sourceip")) {
							ob.put("Hostip", sourceAsMap.get("sourceip").toString());
						} else {

//								System.out.println("source" + sourceAsMap);

							if (sourceAsMap.containsKey("host") == false) {
								// System.out.println("inside host not found block alert dashboard");
								if (sourceAsMap.containsKey("logger_ip")) {
									String loggerIp = sourceAsMap.get("logger_ip").toString();
									String loggerIpWithoutBrackets = loggerIp.replace("[", "").replace("]", "");
									ob.put("Hostip", loggerIpWithoutBrackets);
								} else {
									ob.put("Hostip", "NA");
								}
							} else {

								if (sourceAsMap.containsKey("host")) {

									Map<Object, Object> host1 = (Map<Object, Object>) sourceAsMap.get("host");

									if (host1 == null) {
										ob.put("Hostip", "NA");
									}
									if (sourceAsMap.containsKey("host")) {

										Map<Object, Object> host = (Map<Object, Object>) sourceAsMap.get("host");

										if (host == null) {
											ob.put("Hostip", "NA");
										} else {
											if (host.containsKey("hostname")) {
												String hostname = host.get("hostname").toString();
												ob.put("Hostip", hostname.replace("[", "").replace("]", ""));

											} else if (host.containsKey("ip")) {

												String hostname = host.get("ip").toString();
												ob.put("Hostip", hostname.replace("[", "").replace("]", ""));

											} else {

												ob.put("Hostip", "NA");
											}

										}
									}
								} else {
									ob.put("Hostip", "NA");
								}

							}

						}

						if (sourceAsMap.containsKey("kibana.alert.status")) {

							ob.put("status", sourceAsMap.get("kibana.alert.status").toString());
						} else {

							ob.put("status", "open");
						}
						if (sourceAsMap.containsKey("kibana.alert.workflow_status")) {

							ob.put("status", sourceAsMap.get("kibana.alert.workflow_status").toString());
						} else {
							ob.put("status", "open");
						}

						if (sourceAsMap.containsKey("message")) {
							ob.put("Message", sourceAsMap.get("message").toString().replaceAll("\\s+", " ")
									.replaceAll("(.{100})", "$1\n"));
						} else {
							if (sourceAsMap.containsKey("event.original")) {

								ob.put("Message", sourceAsMap.get("event.original").toString().replaceAll("\\s+", " ")
										.replaceAll("(.{100})", "$1\n"));
							} else {
								ob.put("Message", "NA");
							}

						}

						if (arr.length() < 200) {
							arr.put(ob);
						} else {
							break;
						}

					}

				}

			}

		} catch (Exception e) {
			e.printStackTrace();
			System.out.println("Exception rulelist :" + e);
		}
		ElasticConnection.closeconnection();

		System.out.println("Array length: " + arr.length());

		return arr;
	}


//	public JSONArray gettotalalerts(String status,String timerange) {
//		HashMap<String, Long> hostIpCountMap = new HashMap<>();
//		JSONArray arr = new JSONArray();
//		JSONArray arr1 = new JSONArray();
//		try {
//			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
//			RangeQueryBuilder rangeQuery = ElasticConnection.createRangeQuery(timerange);
//			// String fieldName = "kibana.alert.rule.name";
//			// String aggregationName = fieldName + "_group";
//			// You can check the index name and choose the field accordingly
//
//			searchSourceBuilder.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));
//			BoolQueryBuilder boolQuery1 = QueryBuilders.boolQuery().must(rangeQuery);
//			if (status.equalsIgnoreCase("all")) {
//				boolQuery1.must(QueryBuilders.matchAllQuery());
//
//			} else {
//				TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status", status);
//				boolQuery1.must(termsQuery2);
//			}
//			TermsAggregationBuilder termsAggregation = null;
//			TermsAggregationBuilder severityAggregation = null;
//			String[] indices = ElasticConnection.indexExistNames();
//			String[] array;
//			for (int length = (array = indices).length, j = 0; j < length; ++j) {
//				String index2 = array[j];
//				if (index2.equalsIgnoreCase(AppData.ALERT_INDEX)) {
//					termsAggregation = AggregationBuilders.terms("kibana_alert_rule_name_count" + j)
//							.field("kibana.alert.rule.name").size(2000);
//					if (status.equalsIgnoreCase("all")) {
//						boolQuery1.must(QueryBuilders.matchAllQuery());
//						searchSourceBuilder.query(boolQuery1);
//					} else {
//						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
//								status);
//						boolQuery1.must(termsQuery2);
//						searchSourceBuilder.query(boolQuery1);
//					}
//
//					
//
//				} else {
//					termsAggregation = AggregationBuilders.terms("kibana_alert_rule_name_count" + j)
//							.field("kibana.alert.rule.name").size(2000);
//					if (status.equalsIgnoreCase("all")) {
//						boolQuery1.must(QueryBuilders.matchAllQuery());
//						searchSourceBuilder.query(boolQuery1);
//					} else {
//						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
//								status);
//						boolQuery1.must(termsQuery2);
//						searchSourceBuilder.query(boolQuery1);
//					}
//
//
//
//					
//				}
//				 searchSourceBuilder.aggregation(termsAggregation);
//				//searchSourceBuilder.aggregation(termsAggregation.subAggregation(severityAggregation));
//				SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder, index2);
////
//				// String aggregationName = result.getKey();
//				// SearchResponse searchResponse = result.getValue();
//				// System.out.println("aggregationName:"+aggregationName);
//				// System.out.println("searchResponse:"+searchResponse);
//				if (searchResponse != null && searchResponse.getAggregations() != null) {
//					// Process the aggregation result
//
//					Terms computerNameTerms = searchResponse.getAggregations().get("kibana_alert_rule_name_count" + j);
//
//					for (Terms.Bucket bucket : computerNameTerms.getBuckets()) {
//						String computerName = bucket.getKeyAsString();
//						long eventCount = bucket.getDocCount();
//					
//						hostIpCountMap.put(computerName, eventCount);
//					}
//				}
//			}
//			System.out.println("hostIpCountMap:" + hostIpCountMap);
//			Map<String, Long> sortedHostIpCountMap = hostIpCountMap.entrySet().stream()
//					.sorted(Map.Entry.<String, Long>comparingByValue().reversed()).limit(2000) // Limit to the top 10
//																								// values
//					.collect(Collectors.toMap(Map.Entry::getKey, Map.Entry::getValue, (e1, e2) -> e1,
//							LinkedHashMap::new));
//
//			System.out.println("sortedHostIpCountMap in all indices: " + sortedHostIpCountMap);
//			int distinctcount=sortedHostIpCountMap.size();
//			for (Map.Entry<String, Long> entry : sortedHostIpCountMap.entrySet()) {
//				String combinedKey = entry.getKey(); // Contains both alertRuleName and indexName
//				
//			
//
//
//				
//					arr.put(combinedKey);
//				
//			}
//			
//			System.out.println("arr jsonData:" + arr.length());
//		} catch (Exception e) {
//			e.printStackTrace();
//			System.out.println("Top 10 risk:" + e);
//		} finally {
//			ElasticConnection.closeconnection();
//		}
//arr1.put(arr.length());
//		return arr1;
//	}
//
	
	
	
	
	public JSONArray RulelistingNew(String status, String timerange) {
	    System.out.println("inside RulelistingNew:::::");

	    JSONArray arr = new JSONArray();
	    ElasticConnection ElasticConnection = new ElasticConnection();

	    try {
	        // First, get the count per rule name (similar to getListofalertsstatus method)
	        HashMap<String, Long> ruleNameCountMap = new HashMap<>();
	        
	        SearchSourceBuilder countSearchSourceBuilder = new SearchSourceBuilder();
	        RangeQueryBuilder rangeQuery = ElasticConnection.createRangeQuery(timerange);
	        
	        BoolQueryBuilder countBoolQuery = QueryBuilders.boolQuery().must(rangeQuery);
	        if (status.equalsIgnoreCase("all")) {
	            countBoolQuery.must(QueryBuilders.matchAllQuery());
	        } else {
	            TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status", status);
	            countBoolQuery.must(termsQuery2);
	        }
	        
	        countBoolQuery.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));
	        countSearchSourceBuilder.query(countBoolQuery);
	        
	        String[] indices = ElasticConnection.indexExistNames();
	        
	        // Get counts per rule name
	        for (int j = 0; j < indices.length; j++) {
	            String index2 = indices[j];
	            TermsAggregationBuilder termsAggregation = AggregationBuilders.terms("kibana_alert_rule_name_count" + j)
	                    .field("kibana.alert.rule.name").size(2000);
	            
	            countSearchSourceBuilder.aggregation(termsAggregation);
	            SearchResponse countSearchResponse = ElasticConnection.searchrequest(countSearchSourceBuilder, index2);
	            
	            if (countSearchResponse != null && countSearchResponse.getAggregations() != null) {
	                Terms ruleNameTerms = countSearchResponse.getAggregations().get("kibana_alert_rule_name_count" + j);
	                for (Terms.Bucket bucket : ruleNameTerms.getBuckets()) {
	                    String ruleName = bucket.getKeyAsString();
	                    long eventCount = bucket.getDocCount();
	                    ruleNameCountMap.put(ruleName, eventCount);
	                }
	            }
	        }
	        
	        System.out.println("ruleNameCountMap: " + ruleNameCountMap);

	        // Now proceed with the main query for individual records
	        SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
	        BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();
	        boolQuery.must(rangeQuery);
	        searchSourceBuilder.sort("@timestamp", SortOrder.DESC);
	        searchSourceBuilder.size(200);

	        SearchResponse searchResponse = null;
	        String[] indices2 = ElasticConnection.indexExistNames();
	        String indexname = "";

	        for (String action : indices2) {
	            indexname = action;

	            if (indexname.equalsIgnoreCase(AppData.ALERT_INDEX)) {
	                if (status.equalsIgnoreCase("all")) {
	                    boolQuery.must(QueryBuilders.matchAllQuery());
	                } else {
	                    TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status", status);
	                    boolQuery.must(termsQuery2);
	                }
	                boolQuery.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));
	            } else {
	                if (status.equalsIgnoreCase("all")) {
	                    boolQuery.must(QueryBuilders.matchAllQuery());
	                } else {
	                    TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status", status);
	                    boolQuery.must(termsQuery2);
	                }
	            }

	            searchSourceBuilder.query(boolQuery);
	            searchResponse = ElasticConnection.searchrequest(searchSourceBuilder, action);
	            
	            if (searchResponse != null) {
	                SearchHits hits = searchResponse.getHits();

	                for (SearchHit hit : hits.getHits()) {
	                    JSONObject ob = new JSONObject();
	                    String id = hit.getId();
	                    
	                    // Get the rule name for this record
	                    Map<String, Object> sourceAsMap = hit.getSourceAsMap();
	                    String ruleName = sourceAsMap.get("kibana.alert.rule.name").toString();
	                    
	                    // Get the count for this specific rule name from our map
	                    Long ruleCount = ruleNameCountMap.get(ruleName);
	                    if (ruleCount == null) {
	                        ruleCount = 0L;
	                    }

	                    ob.put("Analyze",
                                "<a href='#' onclick='openParentTreeModal(\"" + id + "\")'>" +
                                "<i class='fas fa-eye eye-icon' style='color:#71aaf1cc; cursor: pointer;'></i></a>");
	                    
	                    ob.put("Type1",
	                            "<a href='#' data-toggle='modal' data-target='#actionTakenModel'onclick='viewjsonnnn(\""
	                                    + id + "\")'><i class='fa fa-solid fa-expand' style='color:green;'></i></a>");
	                    
	                    if (sourceAsMap.get("kibana.alert.reason") == null) {
	                        ob.put("alertreason", "NA");
	                    } else {
	                        ob.put("alertreason", sourceAsMap.get("kibana.alert.reason").toString());
	                    }

	                    String isoInstantString = sourceAsMap.get("@timestamp").toString();
	                    Instant instant = Instant.parse(isoInstantString);
	                    ZoneId indianTimeZone = ZoneId.of("Asia/Kolkata");
	                    ZonedDateTime indianTimestamp = instant.atZone(indianTimeZone);
	                    DateTimeFormatter indianTimestampFormat = DateTimeFormatter.ofPattern("dd-MM-yyyy HH:mm:ss.SSS");
	                    String indianTimestampString = indianTimestamp.format(indianTimestampFormat);
	                    ob.put("DateTime", indianTimestampString);

	                    if (sourceAsMap.containsKey("kibana.alert.rule.severity")) {
	                        if (sourceAsMap.get("kibana.alert.rule.severity").toString().equalsIgnoreCase("low")) {
	                            ob.put("severity", "<font color='#607d3b;'>"
	                                    + capitalizeFirstLetter(sourceAsMap.get("kibana.alert.rule.severity").toString())
	                                    + "</font>");
	                            // CHANGED: Pass ruleCount instead of id
	                            ob.put("rulename", "<font color='#607d3b' style='cursor:pointer' onclick='viewrulename11(\""
	                                    + sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\"" + ruleCount
	                                    + "\")'>"
	                                    + capitalizeFirstLetter(sourceAsMap.get("kibana.alert.rule.name").toString())
	                                    + "</font>");

	                        } else if (sourceAsMap.get("kibana.alert.rule.severity").toString().equalsIgnoreCase("medium")) {
	                            ob.put("severity", "<font color='#ffb216;'>"
	                                    + capitalizeFirstLetter(sourceAsMap.get("kibana.alert.rule.severity").toString())
	                                    + "</font>");
	                            // CHANGED: Pass ruleCount instead of id
	                            ob.put("rulename", "<font color='#ffb216' style='cursor:pointer' onclick='viewrulename11(\""
	                                    + sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\"" + ruleCount
	                                    + "\")'>"
	                                    + capitalizeFirstLetter(sourceAsMap.get("kibana.alert.rule.name").toString())
	                                    + "</font>");

	                        } else if (sourceAsMap.get("kibana.alert.rule.severity").toString().equalsIgnoreCase("high")) {
	                            ob.put("severity", "<font color='#f38701;'>"
	                                    + capitalizeFirstLetter(sourceAsMap.get("kibana.alert.rule.severity").toString())
	                                    + "</font>");
	                            // CHANGED: Pass ruleCount instead of id
	                            ob.put("rulename", "<font color='#f38701' style='cursor:pointer' onclick='viewrulename11(\""
	                                    + sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\"" + ruleCount
	                                    + "\")'>"
	                                    + capitalizeFirstLetter(sourceAsMap.get("kibana.alert.rule.name").toString())
	                                    + "</font>");

	                        } else if (sourceAsMap.get("kibana.alert.rule.severity").toString().equalsIgnoreCase("critical")) {
	                            ob.put("severity", "<font color='#a73333;'>"
	                                    + capitalizeFirstLetter(sourceAsMap.get("kibana.alert.rule.severity").toString())
	                                    + "</font>");
	                            // CHANGED: Pass ruleCount instead of id
	                            ob.put("rulename", "<font color='#a73333' style='cursor:pointer' onclick='viewrulename11(\""
	                                    + sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\"" + ruleCount
	                                    + "\")'>"
	                                    + capitalizeFirstLetter(sourceAsMap.get("kibana.alert.rule.name").toString())
	                                    + "</font>");
	                        }
	                    }
	                    ob.put("id", id);

	                    String executable = null;
	                    if (sourceAsMap.containsKey("process")) {
	                        Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("process");
	                        if (objectprocess.containsKey("executable")) {
	                            executable = objectprocess.get("executable").toString().replace("\\", "\\\\");
	                        }
	                    } else {
	                        executable = "NA";
	                    }

	                    String ipV4 = "";
	                    if (sourceAsMap.containsKey("source")) {
	                        Map<Object, Object> objectip = (Map<Object, Object>) sourceAsMap.get("source");
	                        Object ipObject = objectip.get("ip");
	                        if (ipObject != null) {
	                            System.out.println("[INFO] NOT NULL []" + ipObject);
	                            if (ipObject instanceof JSONArray) {
	                                for (Object str : (JSONArray) ipObject) {
	                                    System.out.println("" + str);
	                                    InetAddress address = InetAddress.getByName((String) str);
	                                    if (address instanceof Inet4Address) {
	                                        ipV4 = (String) str;
	                                    }
	                                }
	                            } else if (ipObject instanceof String[]) {
	                                for (String str : (String[]) ipObject) {
	                                    System.out.println("" + str);
	                                    InetAddress address = InetAddress.getByName((String) str);
	                                    if (address instanceof Inet4Address) {
	                                        ipV4 = (String) str;
	                                    }
	                                }
	                            } else if (ipObject instanceof ArrayList) {
	                                for (String str : (ArrayList<String>) ipObject) {
	                                    InetAddress address = InetAddress.getByName((String) str);
	                                    if (address instanceof Inet4Address) {
	                                        ipV4 = (String) str;
	                                    }
	                                }
	                            } else {
	                                ipV4 = (String) ipObject;
	                            }
	                            ob.put("Sourceip", ipV4);
	                        } else {
	                            if (objectip.containsKey("name")) {
	                                ob.put("Sourceip", objectip.get("name"));
	                            } else {
	                                ob.put("Sourceip", "NA");
	                            }
	                        }
	                    } else {
	                        ob.put("Sourceip", "NA");
	                    }

	                    if (sourceAsMap.containsKey("message")) {
	                        ob.put("Message", sourceAsMap.get("message"));
	                    } else {
	                        ob.put("Message", "NA");
	                    }

	                    String ipHost = "";
	                    if (sourceAsMap.containsKey("logger_ip")) {
	                        ipHost = sourceAsMap.get("logger_ip").toString();
	                        ipHost = ipHost.replaceAll("\\[", "").replaceAll("\\]", "");
	                        ob.put("Hostip", sourceAsMap.get("logger_ip").toString().replaceAll("\\[", "").replaceAll("\\]", ""));
	                    } else {
	                        ipHost = "NA";
	                        ob.put("Hostip", "NA");
	                    }

	                    String name = null;
	                    if (sourceAsMap.containsKey("user")) {
	                        Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("user");
	                        if (objectprocess.containsKey("name")) {
	                            name = objectprocess.get("name").toString();
	                            System.out.println("name:::" + name);
	                        }
	                    } else {
	                        name = "NA";
	                    }

	                    String targetUserName = null;
	                    if (sourceAsMap.containsKey("winlog") && sourceAsMap.get("winlog") instanceof Map) {
	                        Map<Object, Object> winlogMap = (Map<Object, Object>) sourceAsMap.get("winlog");
	                        if (winlogMap.containsKey("event_data") && winlogMap.get("event_data") instanceof Map) {
	                            Map<Object, Object> eventDataMap = (Map<Object, Object>) winlogMap.get("event_data");
	                            if (eventDataMap.containsKey("TargetUserName")) {
	                                targetUserName = eventDataMap.get("TargetUserName").toString();
	                            }
	                        }
	                    }
	                    if (targetUserName != null) {
	                        System.out.println("TargetUserName: " + targetUserName);
	                    } else {
	                        targetUserName = "NA";
	                    }

	                    if (sourceAsMap.containsKey("kibana.alert.risk_score")) {
	                        ob.put("Action", "<a href='#'onclick='RuleDescription1(\""
	                                + sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
	                                + capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
	                                + "\"" + ",\"" + sourceAsMap.get("kibana.alert.risk_score").toString()
	                                + "\"" + ",\"" + id + "\"" + ",\""
	                                + escapeJavaScriptString(sourceAsMap.get("kibana.alert.reason").toString())
	                                + "\"" + ",\"" + sourceAsMap.get("kibana.alert.workflow_status").toString()
	                                + "\"" + ",\"" + hit.getIndex().toString() + "\")'" + ">"
	                                + "<i class='fa fa-solid fa-expand'></i></a>");
	                        ob.put("Risk", sourceAsMap.get("kibana.alert.risk_score").toString());
	                    } else if (sourceAsMap.containsKey("kibana.alert.rule.risk_score")) {
	                        ob.put("Action", "<a href='#'onclick='RuleDescription1(\""
	                                + sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
	                                + capitalizeFirstLetter(sourceAsMap.get("kibana.alert.rule.severity").toString())
	                                + "\"" + ",\"" + sourceAsMap.get("kibana.alert.rule.risk_score").toString()
	                                + "\"" + ",\"" + id + "\"" + ",\""
	                                + escapeJavaScriptString(sourceAsMap.get("kibana.alert.reason").toString())
	                                + "\"" + ",\"" + sourceAsMap.get("kibana.alert.workflow_status") + "\",\""
	                                + hit.getIndex().toString() + "\")'" + ">"
	                                + "<i class='fa fa-solid fa-expand'></i></a>");
	                        ob.put("Risk", sourceAsMap.get("kibana.alert.rule.risk_score").toString());
	                    } else {
	                        String score = "NA";
	                        ob.put("Action", "<a href='#'onclick='RuleDescription1(\""
	                                + sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
	                                + capitalizeFirstLetter(sourceAsMap.get("kibana.alert.rule.severity").toString())
	                                + "\"" + ",\"" + score + "\"" + ",\"" + id + "\"" + ",\""
	                                + escapeJavaScriptString(sourceAsMap.get("kibana.alert.reason").toString())
	                                + "\"" + ",\"" + sourceAsMap.get("kibana.alert.workflow_status") + "\",\""
	                                + hit.getIndex().toString() + "\")'" + ">"
	                                + "<i class='fa fa-solid fa-expand'></i></a>");
	                        ob.put("Risk", "NA");
	                        if (sourceAsMap.get("kibana.alert.rule.severity").toString().equalsIgnoreCase("high")) {
	                            ob.put("Risk", "73");
	                        }
	                    }

	                    // SIEM Action section
	                    if (sourceAsMap.containsKey("kibana.alert.risk_score")) {
	                        String status2 = sourceAsMap.get("kibana.alert.workflow_status").toString();
	                        if (status2.equalsIgnoreCase("open")) {
	                            ob.put("SIEM Action", "<a href='#'onclick='RuleDescription1(\""
	                                    + sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
	                                    + capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
	                                    + "\"" + ",\"" + sourceAsMap.get("kibana.alert.risk_score").toString() + "\""
	                                    + ",\"" + id + "\"" + ",\"" + sourceAsMap.get("kibana.alert.reason").toString()
	                                    + "\"" + ",\"" + sourceAsMap.get("kibana.alert.workflow_status").toString()
	                                    + "\")'" + ">" + "<i class='fas fa-indent' onclick='myaction(this,\"" + id
	                                    + "\",\"" + executable + "\", \"" + ipV4 + "\" ,\"" + name + "\" ,\"" + ipHost
	                                    + "\",\"" + targetUserName + "\", \""
	                                    + (sourceAsMap.get("kibana.alert.rule.severity").toString())
	                                    + "\")' style='color: indianred;cursor: pointer;' title='Action' ></i></a>");
	                        } else if (status2 != null && status2.trim().equalsIgnoreCase("closed")) {
	                            Object actionsObj = sourceAsMap.get("alert.rule.actions");
	                            String actions = (actionsObj != null) ? actionsObj.toString() : "";
	                            ob.put("SIEM Action", actions);
	                        }
	                        ob.put("Risk", sourceAsMap.get("kibana.alert.risk_score").toString());
	                    }

	                    if (sourceAsMap.containsKey("kibana.alert.risk_score") == false) {
	                        String score = "NA";
	                        String status2 = sourceAsMap.get("kibana.alert.workflow_status").toString();
	                        String severity = capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString());
	                        System.out.println("Severity: " + severity);
	                        if (status2.equalsIgnoreCase("open")) {
	                            ob.put("SIEM Action", "<a href='#'onclick='RuleDescription1(\""
	                                    + sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
	                                    + capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
	                                    + "\"" + ",\"" + sourceAsMap.get("kibana.alert.risk_score").toString() + "\""
	                                    + ",\"" + id + "\"" + ",\"" + sourceAsMap.get("kibana.alert.reason").toString()
	                                    + "\"" + ",\"" + sourceAsMap.get("kibana.alert.workflow_status").toString()
	                                    + "\")'" + ">" + "<i class='fas fa-indent' onclick='myaction(this,\"" + id
	                                    + "\",\"" + executable + "\", \"" + ipV4 + "\" ,\"" + name + "\" ,\"" + ipHost
	                                    + "\",\"" + targetUserName + "\", \""
	                                    + (sourceAsMap.get("kibana.alert.rule.severity").toString())
	                                    + "\")' style='color: indianred;cursor: pointer;' title='Action' ></i></a>");
	                        } else if (status2 != null && status2.trim().equalsIgnoreCase("closed")) {
	                            Object actionsObj = sourceAsMap.get("alert.rule.actions");
	                            String actions = (actionsObj != null) ? actionsObj.toString() : "";
	                            ob.put("SIEM Action", actions);
	                        }
	                        ob.put("Risk", "NA");
	                    }

	                    System.out.println("Severity: " + sourceAsMap.get("kibana.alert.rule.severity"));

	                    if (sourceAsMap.containsKey("ip_ADDRESS")) {
	                        ob.put("Hostip", sourceAsMap.get("ip_ADDRESS").toString());
	                    } else if (sourceAsMap.containsKey("sourceip")) {
	                        ob.put("Hostip", sourceAsMap.get("sourceip").toString());
	                    } else {
	                        if (sourceAsMap.containsKey("host") == false) {
	                            System.out.println("inside host not found block alert dashboard");
	                            if (sourceAsMap.containsKey("logger_ip")) {
	                                String loggerIp = sourceAsMap.get("logger_ip").toString();
	                                String loggerIpWithoutBrackets = loggerIp.replace("[", "").replace("]", "");
	                                ob.put("Hostip", loggerIpWithoutBrackets);
	                            } else {
	                                ob.put("Hostip", "NA");
	                            }
	                        } else {
	                            if (sourceAsMap.containsKey("host")) {
	                                Map<Object, Object> host1 = (Map<Object, Object>) sourceAsMap.get("host");
	                                if (host1 == null) {
	                                    ob.put("Hostip", "NA");
	                                }
	                                if (sourceAsMap.containsKey("host")) {
	                                    Map<Object, Object> host = (Map<Object, Object>) sourceAsMap.get("host");
	                                    if (host == null) {
	                                        ob.put("Hostip", "NA");
	                                    } else {
	                                        if (host.containsKey("hostname")) {
	                                            String hostname = host.get("hostname").toString();
	                                            ob.put("Hostip", hostname.replace("[", "").replace("]", ""));
	                                        } else if (host.containsKey("ip")) {
	                                            String hostname = host.get("ip").toString();
	                                            ob.put("Hostip", hostname.replace("[", "").replace("]", ""));
	                                        } else {
	                                            ob.put("Hostip", "NA");
	                                        }
	                                    }
	                                }
	                            } else {
	                                ob.put("Hostip", "NA");
	                            }
	                        }
	                    }

	                    if (sourceAsMap.containsKey("kibana.alert.status")) {
	                        ob.put("status", sourceAsMap.get("kibana.alert.status").toString());
	                    } else {
	                        ob.put("status", "open");
	                    }
	                    if (sourceAsMap.containsKey("kibana.alert.workflow_status")) {
	                        ob.put("status", sourceAsMap.get("kibana.alert.workflow_status").toString());
	                    } else {
	                        ob.put("status", "open");
	                    }

	                    if (sourceAsMap.containsKey("message")) {
	                        ob.put("Message", sourceAsMap.get("message").toString().replaceAll("\\s+", " ").replaceAll("(.{100})", "$1\n"));
	                    } else {
	                        if (sourceAsMap.containsKey("event.original")) {
	                            ob.put("Message", sourceAsMap.get("event.original").toString().replaceAll("\\s+", " ").replaceAll("(.{100})", "$1\n"));
	                        } else {
	                            ob.put("Message", "NA");
	                        }
	                    }
	                    
	                    
	                    
	                    // encrypted ip 
	                    
	                    if (sourceAsMap.containsKey("host")) {
							Map<Object, Object> objectip = (Map<Object, Object>) sourceAsMap.get("host");

							Object ipObject = objectip.get("ip");

							if (ipObject != null) {
								System.out.println("[INFO] NOT NULL []" + ipObject);

								// Handle JSONArray
								if (ipObject instanceof JSONArray) {
									for (Object str : (JSONArray) ipObject) {
										try {
											InetAddress address = InetAddress.getByName((String) str);
											if (address instanceof Inet4Address) {
												ipHost = address.getHostAddress();
												break; // Stop after getting the first valid IPv4 address
											}
										} catch (Exception e) {
											System.out.println("[ERROR] Unable to resolve IP for: " + str);
										}
									}
								}

								// Handle String array
								else if (ipObject instanceof String[]) {
									for (String str : (String[]) ipObject) {
										try {
											InetAddress address = InetAddress.getByName(str);
											if (address instanceof Inet4Address) {
												ipHost = address.getHostAddress();
												break;
											}
										} catch (Exception e) {
											System.out.println("[ERROR] Unable to resolve IP for: " + str);
										}
									}
								}
								// Handle ArrayList
								else if (ipObject instanceof ArrayList) {
									for (String str : (ArrayList<String>) ipObject) {
										try {
											InetAddress address = InetAddress.getByName(str);
											if (address instanceof Inet4Address) {
												ipHost = address.getHostAddress();
												break;
											}
										} catch (Exception e) {
											System.out.println("[ERROR] Unable to resolve IP for: " + str);
										}
									}
								}
								// Handle single string case
								else {
									try {
										InetAddress address = InetAddress.getByName((String) ipObject);
										if (address instanceof Inet4Address) {
											ipHost = address.getHostAddress();
										}
									} catch (Exception e) {
										System.out.println("[ERROR] Unable to resolve IP for: " + ipObject);
									}
								}

								// ✅ Encrypt IP before putting in JSON
								if (ipHost != null && !ipHost.isEmpty()) {
									String encryptedIp;
									try {
										encryptedIp = Base64.getEncoder().encodeToString(ipHost.getBytes());
									} catch (Exception e) {
										encryptedIp = "ENC_ERR";
									}

									ob.put("HostipE", encryptedIp); // encrypted IP
									ob.put("FullHostip", ipHost); // original IP
								} else {
									ob.put("HostipE", "NA");
									ob.put("FullHostip", "NA");
								}


							} else {
								if (objectip.containsKey("name")) {
									try {
										InetAddress address = InetAddress.getByName((String) objectip.get("name"));

										ipHost = address.getHostAddress(); // ✅ fixed (no redeclaration)

										// ✅ Encrypt hostname resolved IP
										String encryptedIp;
										try {
											encryptedIp = Base64.getEncoder().encodeToString(ipHost.getBytes());
										} catch (Exception e) {
											encryptedIp = "ENC_ERR";
										}

										ob.put("HostipE", encryptedIp);
										ob.put("FullHostip", ipHost);

									} catch (Exception e) {
										ob.put("HostipE", "NA");
										ob.put("FullHostip", "NA");
										System.out.println(
												"[ERROR] Unable to resolve IP for host name: " + objectip.get("name"));
									}
								} else {
									ob.put("HostipE", "NA");
									ob.put("FullHostip", "NA");
								}
								System.out.println("[INFO] String []" + ob);
							}
						} else {
							ob.put("HostipE", "NA");
							ob.put("FullHostip", "NA");
						}

	                    arr.put(ob);
	                }
	            }
	        }

	    } catch (Exception e) {
	        e.printStackTrace();
	    }
	    ElasticConnection.closeconnection();
	    return arr;
	}

	
	
	
}
