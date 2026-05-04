//15-09-23
package ElasticSearch;

import java.io.IOException;
import java.net.Inet4Address;
import java.net.Inet6Address;
import java.net.InetAddress;
import java.text.SimpleDateFormat;
import java.time.Instant;
import java.time.LocalDate;
import java.time.OffsetDateTime;
import java.time.ZoneId;
import java.time.ZonedDateTime;
import java.time.format.DateTimeFormatter;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Calendar;
import java.util.Collections;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Map.Entry;
import java.util.Set;
import java.util.stream.Collectors;
import org.apache.http.HttpHost;
import org.apache.http.auth.AuthScope;
import org.elasticsearch.search.aggregations.bucket.SingleBucketAggregation;
import org.elasticsearch.search.aggregations.bucket.composite.CompositeAggregation;
import org.elasticsearch.search.aggregations.bucket.composite.CompositeAggregationBuilder;
import org.elasticsearch.search.aggregations.bucket.composite.TermsValuesSourceBuilder;
import org.elasticsearch.search.aggregations.bucket.filter.Filter;
import org.elasticsearch.search.aggregations.bucket.filter.FilterAggregationBuilder;
import org.elasticsearch.search.aggregations.bucket.filter.InternalFilter;
import org.elasticsearch.search.aggregations.bucket.histogram.DateHistogramInterval;
import org.elasticsearch.search.aggregations.bucket.histogram.Histogram;
import org.elasticsearch.search.aggregations.bucket.histogram.LongBounds;
import org.apache.http.auth.UsernamePasswordCredentials;
import org.apache.http.client.CredentialsProvider;
import org.apache.http.client.config.RequestConfig;
import org.apache.http.impl.client.BasicCredentialsProvider;
import org.apache.lucene.search.TotalHits;
import org.elasticsearch.ElasticsearchException;
import org.elasticsearch.action.index.IndexRequest;
import org.elasticsearch.action.index.IndexResponse;
import org.elasticsearch.action.search.SearchRequest;
import org.elasticsearch.action.search.SearchResponse;
import org.elasticsearch.client.RequestOptions;
import org.elasticsearch.client.RestClient;
import org.elasticsearch.client.RestClientBuilder;
import org.elasticsearch.client.RestHighLevelClient;
import org.elasticsearch.common.xcontent.ToXContent;
import org.elasticsearch.common.xcontent.XContentBuilder;
import org.elasticsearch.common.xcontent.XContentFactory;
import org.elasticsearch.common.xcontent.XContentType;
import org.elasticsearch.index.query.BoolQueryBuilder;
import org.elasticsearch.index.query.QueryBuilder;
import org.elasticsearch.index.query.QueryBuilders;
import org.elasticsearch.index.query.RangeQueryBuilder;
import org.elasticsearch.index.query.TermsQueryBuilder;
import org.elasticsearch.search.SearchHit;
import org.elasticsearch.search.SearchHits;
import org.elasticsearch.search.aggregations.AggregationBuilder;
import org.elasticsearch.search.aggregations.AggregationBuilders;
import org.elasticsearch.search.aggregations.Aggregations;
import org.elasticsearch.search.aggregations.bucket.terms.IncludeExclude;
import org.elasticsearch.search.aggregations.bucket.terms.ParsedStringTerms;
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
import ATM.DeviceType;

public class DataCollection {

	ElasticConnection ElasticConnection = new ElasticConnection();
	ElasticConnectionNew ElasticConnectionNew = new ElasticConnectionNew();

	public JSONArray getFilteredRecords11(QueryFilters filter, List<Conditions> fieldFilters, Field_SET fieldofset)
			throws IOException {
		// System.out.println("inside getFilteredRecordse methd::::::::::");
		JSONObject ob = null;
		JSONArray topSrcIP = new JSONArray();
		String LogofSource = null;
		List<String> alleventdata = null;

		JSONArray arr = null;
		JSONArray inarray = null;
		try {
			String connection = ConnectionElastic.getConnection();

			String[] config = connection.split("~");
			String elasticsearchip = config[0];
			String elasticport = config[1];
			String requesttype = config[2];
			String username = config[3];
			String password = config[4];

			String fieldname2 = fieldofset.getFieldname();
//			String username = "elastic"; // Replace with your Elasticsearch username
//			String password = "elastic"; // Replace with your Elasticsearch password

			RestClientBuilder builder = RestClient
					.builder(new HttpHost(elasticsearchip, Integer.parseInt(elasticport), "http"))
					.setHttpClientConfigCallback(httpClientBuilder -> {
						BasicCredentialsProvider credentialsProvider = new BasicCredentialsProvider();
						credentialsProvider.setCredentials(AuthScope.ANY,
								new UsernamePasswordCredentials(username, password));
						return httpClientBuilder.setDefaultCredentialsProvider(credentialsProvider);
					});

			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();

			RestHighLevelClient client = new RestHighLevelClient(builder);
			// Build the range query
			RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");

			// Build the match all query
//			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery().must(rangeQuery).must(QueryBuilders.matchAllQuery());

			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery().must(rangeQuery);

			searchSourceBuilder.query(boolQuery);
//			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery().must(QueryBuilders.matchAllQuery());
//			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery().must(rangeQuery).must(QueryBuilders.matchAllQuery());

			SearchRequest searchRequest = new SearchRequest("winlogbeat-logdata2");
			JSONArray finalarray = null;

			JSONObject docs = null;
			List<String> sourceipaddresslist = null;
			String date = filter.getDate();
			String time = filter.getTime();
			List<Conditions> fieldFilter = filter.getFieldFilters();
			String fieldtype = null;
			String operator = null;
			String fieldvalue = null;
			if (filter.getFieldFilters() != null && filter.getFieldFilters().size() > 0) {

				for (Conditions condition : fieldFilter) {
					fieldtype = condition.getFiltertype();
					operator = condition.getOperator();
					fieldvalue = condition.getValue();

//					SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
//					searchSourceBuilder.query(boolQuery);

					sourceipaddresslist = new ArrayList<>();

					if (fieldtype != null) {
						if (fieldtype == "@timestamp") {

							searchSourceBuilder
									.query(QueryBuilders.rangeQuery("@timestamp").gte("now-" + time + "h").lte("now"));

						} else if (fieldtype == "date") {

							searchSourceBuilder
									.query(QueryBuilders.rangeQuery("@timestamp").gte("now-" + date + "d").lte("now"));

						} else if (fieldtype == "groupBy") {

							TermsAggregationBuilder termsBuilder = AggregationBuilders.terms("group_by_field")
									.field(fieldname2);
							ValueCountAggregationBuilder countBuilder = AggregationBuilders.count("group_count")
									.field(fieldname2);
							termsBuilder.subAggregation(countBuilder);
							searchSourceBuilder.aggregation(termsBuilder);
						}

						searchSourceBuilder.from(0);
						searchSourceBuilder.size(40);
						SearchRequest searchrequest = new SearchRequest(".alerts-security.alerts-default");

						searchrequest.source(searchSourceBuilder);
						searchSourceBuilder.trackTotalHits(true);

						searchRequest.source(searchSourceBuilder);

						SearchResponse searchResponse = client.search(searchRequest, RequestOptions.DEFAULT);
						// Process searchResponse as needed
						// System.out.println(searchResponse.toString());

						Map<String, Object> documentFields = null;
						String ip = null;
						String mac = null;
						finalarray = new JSONArray();
						Aggregations aggregations = searchResponse.getAggregations();
						arr = new JSONArray();
						JSONObject object = null;
						// System.out.println(" searchresponse ::"+searchResponse.toString());

						if (searchResponse.getHits().getTotalHits().value > 0) {
							SearchHit[] searchHit = searchResponse.getHits().getHits();

							long countfield = 0;
							Terms groupByField = null;

							if (fieldtype == "groupBy") {
								groupByField = searchResponse.getAggregations().get("group_by_field");
							}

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
//								object.put("log_" + bucket.getKey().toString(), bucket.getDocCount());
										object.put("name", bucket.getKey().toString());

										object.put("y", bucket.getDocCount());
										object.put("onclick",
												"<p  style='color:white;' ' onclick='viewhostip(\""
														+ bucket.getKey().toString() + "\")'>"
														+ bucket.getKey().toString() + "</p>");
										arr.put(object);
										// finalarray.put(object);
										// System.out.println("json array :::" + finalarray);
									}
								}
							}

						}

					}
				}

			} else {
				docs = new JSONObject();
				arr = new JSONArray();
				docs.put("response", "404");
				docs.put("error", "no condition provided");
				docs.put("totalHits", "0");
				arr.put(docs);

			}
			// System.out.println(" of sourceip :::");
			// System.out.println("arr of threat pie ::: " + arr);

		} catch (Exception e) {
			e.printStackTrace();
		}

		// System.out.println("arr of threat pie ::: " + arr);
		return arr;

	}

	public JSONArray getFilteredRecords111(QueryFilters filter, List<Conditions> fieldFilters, Field_SET fieldofset)
			throws IOException {
		// System.out.println("inside getFilteredRecordse methd::::::::::");
		JSONObject ob = null;
		JSONArray topSrcIP = new JSONArray();
		String LogofSource = null;
		List<String> alleventdata = null;

		JSONArray arr = null;
		JSONArray inarray = null;
		try {

			String fieldname2 = fieldofset.getFieldname();

			String connection = ConnectionElastic.getConnection();

			String[] config = connection.split("~");
			String elasticsearchip = config[0];
			String elasticport = config[1];
			String requesttype = config[2];
			String username = config[3];
			String password = config[4];

			RestClientBuilder builder = RestClient
					.builder(new HttpHost(elasticsearchip, Integer.parseInt(elasticport), "http"))
					.setHttpClientConfigCallback(httpClientBuilder -> {
						BasicCredentialsProvider credentialsProvider = new BasicCredentialsProvider();
						credentialsProvider.setCredentials(AuthScope.ANY,
								new UsernamePasswordCredentials(username, password));
						return httpClientBuilder.setDefaultCredentialsProvider(credentialsProvider);
					});

			RestHighLevelClient client = new RestHighLevelClient(builder);

			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery().must(QueryBuilders.matchAllQuery());

			SearchRequest searchRequest = new SearchRequest(".alerts-security.alerts-default");
			JSONArray finalarray = null;

			JSONObject docs = null;
			List<String> sourceipaddresslist = null;
			String date = filter.getDate();
			String time = filter.getTime();
			List<Conditions> fieldFilter = filter.getFieldFilters();
			String fieldtype = null;
			String operator = null;
			String fieldvalue = null;
			long sum = 0;
			if (filter.getFieldFilters() != null && filter.getFieldFilters().size() > 0) {

				for (Conditions condition : fieldFilter) {
					fieldtype = condition.getFiltertype();
					operator = condition.getOperator();
					fieldvalue = condition.getValue();

					SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
					searchSourceBuilder.query(boolQuery);

					sourceipaddresslist = new ArrayList<>();

					if (fieldtype != null) {
						if (fieldtype == "@timestamp") {

							searchSourceBuilder
									.query(QueryBuilders.rangeQuery("@timestamp").gte("now-" + time + "h").lte("now"));

						} else if (fieldtype == "date") {

							searchSourceBuilder
									.query(QueryBuilders.rangeQuery("@timestamp").gte("now-" + date + "d").lte("now"));

						} else if (fieldtype == "groupBy") {

							TermsAggregationBuilder termsBuilder = AggregationBuilders.terms("group_by_field")
									.field(fieldname2);
							ValueCountAggregationBuilder countBuilder = AggregationBuilders.count("group_count")
									.field(fieldname2);

							termsBuilder.subAggregation(countBuilder);

							searchSourceBuilder.aggregation(termsBuilder);
						}

						searchSourceBuilder.from(0);
						searchSourceBuilder.size(40);
						SearchRequest searchrequest = new SearchRequest(".alerts-security.alerts-default");

						searchrequest.source(searchSourceBuilder);
						searchSourceBuilder.trackTotalHits(true);

						searchRequest.source(searchSourceBuilder);

						SearchResponse searchResponse = client.search(searchRequest, RequestOptions.DEFAULT);
						// Process searchResponse as needed
						// System.out.println(searchResponse.toString());

						Map<String, Object> documentFields = null;
						String ip = null;
						String mac = null;
						finalarray = new JSONArray();
						Aggregations aggregations = searchResponse.getAggregations();
						arr = new JSONArray();
						JSONObject object = null;
						// System.out.println(" searchresponse ::"+searchResponse.toString());

						if (searchResponse.getHits().getTotalHits().value > 0) {
							SearchHit[] searchHit = searchResponse.getHits().getHits();

							long countfield = 0;
							Terms groupByField = null;

							if (fieldtype == "groupBy") {
								groupByField = searchResponse.getAggregations().get("group_by_field");
							}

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
//								object.put("log_" + bucket.getKey().toString(), bucket.getDocCount());
//										object.put("name", bucket.getKey().toString());
										sum = sum + bucket.getDocCount();
//										object.put("sum",sum);
//										object.put("y", bucket.getDocCount());
//										object.put("onclick",
//												"<p  style='color:white;' ' onclick='viewhostip(\""
//														+ bucket.getKey().toString() + "\")'>"
//														+ bucket.getKey().toString() + "</p>");
										arr.put(sum);
										// finalarray.put(object);
										// System.out.println("json array :::" + finalarray);
									}
								}
							}

						}

					}
				}

			} else {
				docs = new JSONObject();
				arr = new JSONArray();
				docs.put("response", "404");
				docs.put("error", "no condition provided");
				docs.put("totalHits", "0");
				arr.put(docs);

			}

			// System.out.println(" of sourceip :::");
			// System.out.println("arr of threat pie ::: " + arr);

		} catch (Exception e) {
			e.printStackTrace();
		}

		// System.out.println("arr of threat pie ::: " + arr);
		return arr;
	}

	public JSONArray getListofalerts(String timerange) {
		HashMap<String, Long> hostIpCountMap = new HashMap<>();
		JSONArray arr = new JSONArray();

		try {
			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();

			RangeQueryBuilder rangeQuery = ElasticConnectionNew.createRangeQuery(timerange);

			searchSourceBuilder.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));
			BoolQueryBuilder boolQuery1 = QueryBuilders.boolQuery().must(rangeQuery);

			TermsAggregationBuilder termsAggregation = null;

			String[] indices = ElasticConnectionNew.indexExistNames();
			String[] array;
			for (int length = (array = indices).length, j = 0; j < length; ++j) {
				String index2 = array[j];
				if (index2.equalsIgnoreCase(AppData.ALERT_INDEX)) {
					termsAggregation = AggregationBuilders.terms("kibana_alert_rule_name_count" + j)
							.field("kibana.alert.rule.name").size(2000);

					// BoolQueryBuilder boolQuery = null;
					boolQuery1.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));
					// searchSourceBuilder.query(boolQuery1);

				} else {
					termsAggregation = AggregationBuilders.terms("kibana_alert_rule_name_count" + j)
							.field("kibana.alert.rule.name").size(2000);

				}
				searchSourceBuilder.query(boolQuery1);
				searchSourceBuilder.aggregation(termsAggregation);
				SearchResponse searchResponse = ElasticConnectionNew.searchrequest(searchSourceBuilder, index2);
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

						hostIpCountMap.put(computerName, eventCount);
					}
				}
			}
			// System.out.println("hostIpCountMap:" + hostIpCountMap);
			Map<String, Long> sortedHostIpCountMap = hostIpCountMap.entrySet().stream()
					.sorted(Map.Entry.<String, Long>comparingByValue().reversed()).limit(10) // Limit to the top 10
																								// values
					.collect(Collectors.toMap(Map.Entry::getKey, Map.Entry::getValue, (e1, e2) -> e1,
							LinkedHashMap::new));

			// System.out.println("sortedHostIpCountMap in all indices: " +
			// sortedHostIpCountMap);

			for (Map.Entry<String, Long> entry : sortedHostIpCountMap.entrySet()) {
				String combinedKey = entry.getKey(); // Contains both alertRuleName and indexName
				long count = entry.getValue();

				StringBuilder sb = new StringBuilder();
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

					// Include both rule and indexName in the onclick attribute
					object.put("onclick",
							"<a href='#' style='color:white;' data-target='#modal-editdevice' data-toggle='modal' "
									+ "onclick='viewrulename(\"" + combinedKey + "\")'>" + rulename + "</a>");

					arr.put(object);
				}
			}

			// System.out.println("arr jsonData:" + arr);
		} catch (Exception e) {
			e.printStackTrace();
			// System.out.println("Top 10 risk:" + e);
		} finally {
			ElasticConnectionNew.closeconnection();
		}

		return arr;
	}

	public JSONArray getFilteredRecords(QueryFilters filter, ArrayList<Conditions> fieldFilters, Field_SET fieldofset)
			throws IOException {
		JSONArray arr = new JSONArray();
		String connection = ConnectionElastic.getConnection();

		String[] config = connection.split("~");
		String elasticsearchip = config[0];
		String elasticport = config[1];
		String requesttype = config[2];
		String username = config[3];
		String password = config[4];

		RestClientBuilder builder = RestClient
				.builder(new HttpHost(elasticsearchip, Integer.parseInt(elasticport), "http"))
				.setHttpClientConfigCallback(httpClientBuilder -> {
					BasicCredentialsProvider credentialsProvider = new BasicCredentialsProvider();
					credentialsProvider.setCredentials(AuthScope.ANY,
							new UsernamePasswordCredentials(username, password));
					return httpClientBuilder.setDefaultCredentialsProvider(credentialsProvider);
				});

		RestHighLevelClient client = new RestHighLevelClient(builder);
		try {
			// Build the range query

			RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");

			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			// TermsQueryBuilder termsQuery1 = QueryBuilders.termsQuery("host.hostname",
			// DeviceType.list);

//
//           // Create the terms aggregation
			TermsAggregationBuilder aggregation = AggregationBuilders.terms("kibana.alert.rule.name_group")
					.field("kibana.alert.rule.name").size(1000);

			// Add the aggregation to the search source builder
			searchSourceBuilder.aggregation(aggregation);
			searchSourceBuilder.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));

			BoolQueryBuilder boolQuery1 = QueryBuilders.boolQuery().must(rangeQuery)
					.must(QueryBuilders.matchAllQuery());
			searchSourceBuilder.query(boolQuery1);
			// Create the search request
			SearchRequest searchRequest = new SearchRequest(".alerts-security.alerts-default");
			searchRequest.source(searchSourceBuilder);

			SearchResponse searchResponse = client.search(searchRequest, RequestOptions.DEFAULT);
			// System.out.println("searchResponse" + searchResponse);
			if (searchResponse != null && searchResponse.getAggregations() != null) {

				// Process the aggregation result

				Terms computerNameTerms = searchResponse.getAggregations().get("kibana.alert.rule.name_group");
				// System.out.println("computerNameTerms" + computerNameTerms.getBuckets());
				for (Terms.Bucket bucket : computerNameTerms.getBuckets()) {
					String computerName = bucket.getKeyAsString();
					long eventCount = bucket.getDocCount();
					// System.out.println("Computer Name: " + computerName + ", Event Count: " +
					// eventCount);
					JSONObject object = new JSONObject();
//           object.put("log_" + bucket.getKey().toString(), bucket.getDocCount());
					object.put("name", computerName);

					object.put("y", eventCount);
					object.put("onclick",
							"<a href='#' style='color:white;'   data-target='#modal-editdevice' data-toggle='modal'  onclick='viewrulename(\""
									+ computerName + "\")'>" + computerName + "</a>");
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

			// System.out.println("arr jsonData:" + arr);

			// System.out.println(" of sourceip :::");
			// System.out.println("arr of sourceip ::: " + arr);

		} catch (Exception e) {
			e.printStackTrace();
		}

		// System.out.println("in final_jarray method: " + final_jarray);
		return arr;

	}

	public JSONArray getFilteredRecordsMitre(QueryFilters filter, ArrayList<Conditions> fieldFilters,
			Field_SET fieldofset) throws IOException {
		JSONArray arr = new JSONArray();
		String connection = ConnectionElastic.getConnection();

//		String connection = ConnectionElastic.getConnection();

		String[] config = connection.split("~");
		String elasticsearchip = config[0];
		String elasticport = config[1];
		String requesttype = config[2];
		String username = config[3];
		String password = config[4];

		RestClientBuilder builder1 = RestClient
				.builder(new HttpHost(elasticsearchip, Integer.parseInt(elasticport), "http"))
				.setHttpClientConfigCallback(httpClientBuilder -> {
					BasicCredentialsProvider credentialsProvider = new BasicCredentialsProvider();
					credentialsProvider.setCredentials(AuthScope.ANY,
							new UsernamePasswordCredentials(username, password));
					return httpClientBuilder.setDefaultCredentialsProvider(credentialsProvider);
				});
		RestHighLevelClient client = new RestHighLevelClient(builder1);
		try {
			// Build the range query
//			RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");

			// Build the match all query
			// BoolQueryBuilder boolQuery =
			// QueryBuilders.boolQuery().must(rangeQuery).must(QueryBuilders.matchAllQuery());
			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			TermsQueryBuilder termsQuery1 = QueryBuilders.termsQuery("host.hostname", DeviceType.list);

			BoolQueryBuilder boolQuery1 = QueryBuilders.boolQuery();
			searchSourceBuilder.query(boolQuery1);
//
//           // Create the terms aggregation
			TermsAggregationBuilder aggregation = AggregationBuilders.terms("kibana.alert.rule.name_group")
					.field("kibana.alert.rule.name").size(1000);

			// Add the aggregation to the search source builder
			searchSourceBuilder.aggregation(aggregation);
			searchSourceBuilder.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));
			// Create the search request
			SearchRequest searchRequest = new SearchRequest(".alerts-security.alerts-default");
			searchRequest.source(searchSourceBuilder);

			SearchResponse searchResponse = client.search(searchRequest, RequestOptions.DEFAULT);
			// System.out.println("searchResponse" + searchResponse);
			if (searchResponse != null && searchResponse.getAggregations() != null) {

				// Process the aggregation result

				Terms computerNameTerms = searchResponse.getAggregations().get("kibana.alert.rule.name_group");
				// System.out.println("computerNameTerms" + computerNameTerms.getBuckets());
				for (Terms.Bucket bucket : computerNameTerms.getBuckets()) {
					String computerName = bucket.getKeyAsString();
					long eventCount = bucket.getDocCount();
					// System.out.println("Computer Name: " + computerName + ", Event Count: " +
					// eventCount);
					JSONObject object = new JSONObject();
//           object.put("log_" + bucket.getKey().toString(), bucket.getDocCount());
//					object.put("name", computerName);

					object.put("y", eventCount);
					object.put("Rule Name",
							"<a href='#' style='color:white;'   data-target='#modal-editdevice' data-toggle='modal' onclick='viewrulename(\""
									+ computerName + "\")'>" + computerName + "</a>");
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

			System.out.println("arr jsonData:" + arr);

			// System.out.println(" of sourceip :::");
			// System.out.println("arr of sourceip ::: " + arr);

		} catch (Exception e) {
			e.printStackTrace();
		}

		// System.out.println("in final_jarray method: " + final_jarray);
		return arr;

	}

	public static JSONArray getAllrecords() {

		JSONArray array = null;
		JSONArray arr = new JSONArray();

		try {

			JSONObject document = null;
//			String connection = ConnectionElastic.getConnection();

			String connection = ConnectionElastic.getConnection();

			String[] config = connection.split("~");
			String elasticsearchip = config[0];
			String elasticport = config[1];
			String requesttype = config[2];
			String username = config[3];
			String password = config[4];

			RestClientBuilder builder1 = RestClient
					.builder(new HttpHost(elasticsearchip, Integer.parseInt(elasticport), "http"))
					.setHttpClientConfigCallback(httpClientBuilder -> {
						BasicCredentialsProvider credentialsProvider = new BasicCredentialsProvider();
						credentialsProvider.setCredentials(AuthScope.ANY,
								new UsernamePasswordCredentials(username, password));
						return httpClientBuilder.setDefaultCredentialsProvider(credentialsProvider);
					});

			RestHighLevelClient client = new RestHighLevelClient(builder1);
			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			searchSourceBuilder.query(QueryBuilders.matchAllQuery());

			searchSourceBuilder.from(0);
			searchSourceBuilder.size(10);
			SearchRequest searchrequest = new SearchRequest(ConnectionElastic.INDEX_NAME);

			searchrequest.source(searchSourceBuilder);
			searchSourceBuilder.trackTotalHits(true);
			SearchResponse searchResponse = null;
			searchResponse = client.search(new SearchRequest(ConnectionElastic.INDEX_NAME).source(searchSourceBuilder),
					RequestOptions.DEFAULT);

			Map<String, Object> sourceAsMap = null;
			Map<String, Object> ecs = null;
			array = new JSONArray();

			if (searchResponse.getHits().getTotalHits().value > 0) {
				XContentBuilder builder = XContentFactory.jsonBuilder();
				searchResponse.toXContent(builder, ToXContent.EMPTY_PARAMS);
				JSONObject json = new JSONObject(builder);
				arr.put(json);
				// System.out.println("all listing" + json);

			}

		} catch (Exception e) {
			e.printStackTrace();
		}

		return arr;

	}

	public JSONArray getFilteredRecordsThreats(Field_SET fieldofset) {

		JSONObject ob = null;
		JSONArray arr = null;

		String connection = ConnectionElastic.getConnection();

		String[] config = connection.split("~");
		String elasticsearchip = config[0];
		String elasticport = config[1];
		String requesttype = config[2];
//    String fieldname2 = fieldofset.getFieldname();
		String username = "elastic"; // Replace with your Elasticsearch username
		String password = "elastic"; // Replace with your Elasticsearch password

//	

		RestClientBuilder builder1 = RestClient
				.builder(new HttpHost(elasticsearchip, Integer.parseInt(elasticport), requesttype))
				.setHttpClientConfigCallback(httpClientBuilder -> {
					BasicCredentialsProvider credentialsProvider = new BasicCredentialsProvider();
					credentialsProvider.setCredentials(AuthScope.ANY,
							new UsernamePasswordCredentials(username, password));
					return httpClientBuilder.setDefaultCredentialsProvider(credentialsProvider);
				});

//		RestHighLevelClient

		RestHighLevelClient client = new RestHighLevelClient(builder1);

		// Build the range query
		RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");

		BoolQueryBuilder boolQuery = QueryBuilders.boolQuery().must(rangeQuery).must(QueryBuilders.matchAllQuery());

		// Define the distinct count aggregation
		AggregationBuilder aggregation = AggregationBuilders.cardinality("distinct_count")
				.field("kibana.alert.rule.name");

		SearchSourceBuilder sourceBuilder = new SearchSourceBuilder();
		sourceBuilder.query(boolQuery); // Combine
//		TermsQueryBuilder termsQuery1 = ;																										// the
		// range
		// and
		// matchAll
		// queries
		sourceBuilder.aggregation(aggregation);

		SearchRequest searchRequest = new SearchRequest(".alerts-security.alerts-default");
		searchRequest.source(sourceBuilder);

		try {
			// Execute the distinct count query
			SearchResponse searchResponse = client.search(searchRequest, RequestOptions.DEFAULT);
			// Process searchResponse as needed
			// System.out.println("searchResponse ::"+searchResponse.toString());
			// Parse the response to get the distinct count value
			Cardinality aggregation1 = searchResponse.getAggregations().get("distinct_count");
			long distinctCount = aggregation1.getValue();

			// System.out.println("Distinct Count: " + distinctCount);

			ob = new org.json.JSONObject();
			ob.put("data", distinctCount);
			arr = new JSONArray();
			arr.put(ob);

		} catch (IOException e) {
			e.printStackTrace();
		}

		// Close the Elasticsearch client
		try {
			client.close();
		} catch (IOException e) {
			e.printStackTrace();
		}
		// System.out.println("arr of dist risk ::" + arr);
		return arr;

	}

	public JSONArray getdistinctrisk(String timerange) {

		JSONObject ob = null;
		JSONArray arr = new JSONArray();
		long distinctCount = 0;
		long distinctCountIndices = 0;

		try {

			RangeQueryBuilder rangeQuery = ElasticConnectionNew.createRangeQuery(timerange);
			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			// String fieldName = "kibana.alert.rule.name";
			// String aggregationName = fieldName + "_group";
			// You can check the index name and choose the field accordingly
			searchSourceBuilder.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));
			BoolQueryBuilder boolQuery1 = QueryBuilders.boolQuery().must(rangeQuery);
			searchSourceBuilder.query(boolQuery1);
			AggregationBuilder aggregation = null;
			QueryBuilder mustNotNAFilter = null;
			QueryBuilder mustNotNAFilterblock = null;
			String[] indices = ElasticConnection.indexExistNames();
			String[] array;
			for (int length = (array = indices).length, j = 0; j < length; ++j) {
				String index2 = array[j];
				if (index2.equalsIgnoreCase(AppData.ALERT_INDEX)) {
					aggregation = AggregationBuilders.cardinality("distinct_count" + j).field("kibana.alert.rule.name");
					mustNotNAFilter = QueryBuilders.boolQuery()
							.mustNot(QueryBuilders.termQuery("kibana.alert.rule.name", "NA"));

				} else {
					aggregation = AggregationBuilders.cardinality("distinct_count" + j).field("kibana.alert.rule.name");
					mustNotNAFilter = QueryBuilders.boolQuery()
							.mustNot(QueryBuilders.termQuery("kibana.alert.rule.name", "NA"));

				}

				// Combine the range query and the "must not" filter

				QueryBuilder query2 = QueryBuilders.boolQuery().must(rangeQuery).must(mustNotNAFilter);
				// Create a source builder for the second index
				searchSourceBuilder.query(query2);
				searchSourceBuilder.aggregation(aggregation);
				SearchResponse searchResponse = ElasticConnectionNew.searchrequest(searchSourceBuilder, index2);
				Cardinality aggregationIndices = searchResponse.getAggregations().get("distinct_count" + j);
				// System.out.println("distinctCountIndices 1::" + distinctCountIndices);
				distinctCountIndices += aggregationIndices.getValue();
				// System.out.println("distinctCountIndices ::" + distinctCountIndices);

			}

		} catch (Exception e) {
			e.printStackTrace();
		}
		arr.put(distinctCountIndices);
		// Close the Elasticsearch client
		ElasticConnectionNew.closeconnection();
		// System.out.println("arr of dist risk ::" + arr);
		return arr;

	}

	public JSONArray dashboarddevice_new() {

		List<String> list = new ArrayList<>();
		JSONArray arr = new JSONArray();
		String connection = ConnectionElastic.getConnection();

		String[] config = connection.split("~");
		String elasticsearchip = config[0];
		String elasticport = config[1];
		String requesttype = config[2];
//    String fieldname2 = fieldofset.getFieldname();
		String username = "elastic"; // Replace with your Elasticsearch username
		String password = "elastic"; // Replace with your Elasticsearch password

//	

		RestClientBuilder builder1 = RestClient
				.builder(new HttpHost(elasticsearchip, Integer.parseInt(elasticport), requesttype))
				.setHttpClientConfigCallback(httpClientBuilder -> {
					BasicCredentialsProvider credentialsProvider = new BasicCredentialsProvider();
					credentialsProvider.setCredentials(AuthScope.ANY,
							new UsernamePasswordCredentials(username, password));
					return httpClientBuilder.setDefaultCredentialsProvider(credentialsProvider);
				});

		RestHighLevelClient client = new RestHighLevelClient(builder1);
		try {
			// Build the range query
			RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");

			// Build the match all query
			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery().must(rangeQuery).must(QueryBuilders.matchAllQuery());
			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			TermsQueryBuilder termsQuery1 = QueryBuilders.termsQuery("winlog.computer_name.keyword", DeviceType.list);

			BoolQueryBuilder boolQuery1 = QueryBuilders.boolQuery();
			searchSourceBuilder.query(boolQuery1);
			// searchSourceBuilder.query(boolQuery);
			//
//		        // Create the terms aggregation
			TermsAggregationBuilder aggregation = AggregationBuilders.terms("computer_name_group")
					.field("winlog.computer_name.keyword").size(1000);

			// Add the aggregation to the search source builder
			searchSourceBuilder.aggregation(aggregation);

			// Create the search request
			SearchRequest searchRequest = new SearchRequest("winlogbeat-*");
			searchRequest.source(searchSourceBuilder);

			SearchResponse searchResponse = client.search(searchRequest, RequestOptions.DEFAULT);
			if (searchResponse != null && searchResponse.getAggregations() != null) {

				// Process the aggregation result
				Terms computerNameTerms = searchResponse.getAggregations().get("computer_name_group");
				for (Terms.Bucket bucket : computerNameTerms.getBuckets()) {
					String computerName = bucket.getKeyAsString();
					// long eventCount = bucket.getDocCount();

					list.add(computerName);
				}
			} else {

			}
			SearchRequest searchRequest1 = new SearchRequest("filebeat-datalog12");
			TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("log.source.address", DeviceType.list);

			BoolQueryBuilder boolQuery2 = QueryBuilders.boolQuery();
			searchSourceBuilder.query(boolQuery2);
			searchRequest1.source(searchSourceBuilder);

			TermsAggregationBuilder aggregation1 = AggregationBuilders.terms("address_count")
					.field("log.source.address.keyword").size(1000);

			// Add the aggregation to the search source builder
			searchSourceBuilder.aggregation(aggregation1);
			SearchResponse searchResponse1 = client.search(searchRequest1, RequestOptions.DEFAULT);

			// Process the aggregation result
			// System.out.println("searchResponse1:"+searchResponse1);
			if (searchResponse1 != null && searchResponse1.getAggregations() != null) {
				Terms computerNameTerms1 = searchResponse1.getAggregations().get("address_count");
				System.out.println("computerNameTerms1:" + computerNameTerms1);
				for (Terms.Bucket bucket1 : computerNameTerms1.getBuckets()) {
					String computerName1 = bucket1.getKeyAsString();
					// long eventCount1 = bucket1.getDocCount();

					list.add(computerName1);
				}
			} else {

			}
			SearchRequest searchRequest2 = new SearchRequest("filebeat-mysqllogdata1");
			TermsQueryBuilder termsQuery3 = QueryBuilders.termsQuery("host.name", DeviceType.list);

			BoolQueryBuilder boolQuery3 = QueryBuilders.boolQuery();
			searchSourceBuilder.query(boolQuery3);
			searchRequest2.source(searchSourceBuilder);

			TermsAggregationBuilder aggregation2 = AggregationBuilders.terms("name_count").field("host.name.keyword")
					.size(1000);

			// Add the aggregation to the search source builder
			searchSourceBuilder.aggregation(aggregation2);
			SearchResponse searchResponse2 = client.search(searchRequest2, RequestOptions.DEFAULT);

			// Process the aggregation result
			// System.out.println("searchResponse1:"+searchResponse1);
			if (searchResponse2 != null && searchResponse2.getAggregations() != null) {
				Terms computerNameTerms2 = searchResponse2.getAggregations().get("name_count");
				System.out.println("computerNameTerms2:" + computerNameTerms2);
				for (Terms.Bucket bucket1 : computerNameTerms2.getBuckets()) {
					String computerName2 = bucket1.getKeyAsString();
					// long eventCount2= bucket1.getDocCount();

					list.add(computerName2);
				}
			} else {

			}
			SearchRequest searchRequest3 = new SearchRequest("filebeat-mssqlogdata1");
			TermsQueryBuilder termsQuery4 = QueryBuilders.termsQuery("host.name", DeviceType.list);

			BoolQueryBuilder boolQuery4 = QueryBuilders.boolQuery();
			searchSourceBuilder.query(boolQuery4);
			searchRequest3.source(searchSourceBuilder);

			TermsAggregationBuilder aggregation3 = AggregationBuilders.terms("namems_count").field("host.name.keyword")
					.size(1000);

			// Add the aggregation to the search source builder
			searchSourceBuilder.aggregation(aggregation3);
			SearchResponse searchResponse3 = client.search(searchRequest3, RequestOptions.DEFAULT);

			// Process the aggregation result
			// System.out.println("searchResponse1:"+searchResponse1);
			if (searchResponse3 != null && searchResponse3.getAggregations() != null) {
				Terms computerNameTerms3 = searchResponse3.getAggregations().get("namems_count");

				for (Terms.Bucket bucket1 : computerNameTerms3.getBuckets()) {
					String computerName3 = bucket1.getKeyAsString();
					// long eventCount3= bucket1.getDocCount();

					list.add(computerName3);
				}
			} else {
//		 JSONObject docs = new JSONObject();
//		//	arr = new JSONArray();
//			docs.put("response", "404");
//			docs.put("error", "no condition provided");
//			docs.put("totalHits", "0");
//			arr.put(docs);
				//
			}
			SearchRequest searchRequest4 = new SearchRequest("filebeat-apachelogdata1");
			TermsQueryBuilder termsQuery5 = QueryBuilders.termsQuery("host.name", DeviceType.list);

			BoolQueryBuilder boolQuery5 = QueryBuilders.boolQuery();
			searchSourceBuilder.query(boolQuery5);
			searchRequest4.source(searchSourceBuilder);

			TermsAggregationBuilder aggregation4 = AggregationBuilders.terms("nameap_count").field("host.name.keyword")
					.size(1000);

			// Add the aggregation to the search source builder
			searchSourceBuilder.aggregation(aggregation4);
			SearchResponse searchResponse4 = client.search(searchRequest4, RequestOptions.DEFAULT);

			// Process the aggregation result
			// System.out.println("searchResponse1:"+searchResponse1);
			if (searchResponse4 != null && searchResponse4.getAggregations() != null) {
				Terms computerNameTerms4 = searchResponse4.getAggregations().get("nameap_count");
				for (Terms.Bucket bucket1 : computerNameTerms4.getBuckets()) {
					String computerName4 = bucket1.getKeyAsString();
					// long eventCount4= bucket1.getDocCount();

					list.add(computerName4);
				}
			} else {

			}
			System.out.println("arr:" + list);
			// Convert the array to a LinkedHashSet to remove duplicates while preserving
			// order

			// Convert the list to a LinkedHashSet to remove duplicates while preserving
			// order
			Set<String> uniqueValues = new LinkedHashSet<>(list);

			// Convert the unique values back to an array
			String[] uniqueArray = uniqueValues.toArray(new String[0]);

			// Iterate over the unique values and display them
			for (String value : uniqueArray) {
				// System.out.println(value);
				arr.put(value);

			}
		} catch (Exception e) {
			e.printStackTrace();

		}
		System.out.println("Array of device " + arr.length());
		JSONArray arr1 = new JSONArray();
		arr1.put(arr.length());
		return arr1;
	}

	public JSONArray getFilteredRecordsCount() {

//		JSONArray arr = new JSONArray();
//		HashMap<String, Long> hostIpCountMap = new HashMap<>();
		JSONArray severr = new JSONArray();

		SearchResponse searchResponse = null;

		try {

//			RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");

			RangeQueryBuilder rangeQuery = null;

			rangeQuery = QueryBuilders.rangeQuery("@timestamp").format("yyyy-MM-dd'T'HH:mm:ss").gte("now-24h/h")
					.lt("now");

			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();

			SearchSourceBuilder searchSourceBuilderCustom = new SearchSourceBuilder();

//
//           // Create the terms aggregation
			TermsAggregationBuilder aggregation = AggregationBuilders.terms("kibana.alert.rule.name_group")
					.field("kibana.alert.severity").size(1000);
			TermsAggregationBuilder aggregationcustom = AggregationBuilders.terms("kibana.alert.rule.name_group")
					.field("kibana.alert.rule.severity.keyword").size(1000);

			// Add the aggregation to the search source builder
			searchSourceBuilder.aggregation(aggregation);
			searchSourceBuilder.size(0);
			searchSourceBuilder.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));

			BoolQueryBuilder boolQuery1 = QueryBuilders.boolQuery().must(rangeQuery)
					.must(QueryBuilders.matchAllQuery());
			searchSourceBuilder.query(boolQuery1);

			searchSourceBuilderCustom.aggregation(aggregationcustom);
			searchSourceBuilderCustom.size(0);
			searchSourceBuilderCustom.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));
			searchSourceBuilderCustom.query(boolQuery1);

			// Create the search request
			String[] indices = { AppData.ALERT_INDEX, AppData.ANTIAPT_INDEX, AppData.CUSTOM_ALERT_INDEX,
					AppData.EDR_INDEX };
//			String[] indices = { ".alerts-security.alerts-default", "alerts_elastic", "elastic_alerts_alertmaster_main_antiapt",
//					"elastic_alerts_main_edr"};

			long low = 0;
			long medium = 0;
			long high = 0;

			long critical = 0;
			for (String indexes : indices) {
//				SearchRequest searchRequest = new SearchRequest(indexes);
				System.out.println("inside indices///////");
				if (indexes.equalsIgnoreCase(AppData.ALERT_INDEX)) {

					searchResponse = ElasticConnection.searchrequest(searchSourceBuilder, indexes);

				} else {
					searchResponse = ElasticConnection.searchrequest(searchSourceBuilderCustom, indexes);
				}
//				searchRequest.source(searchSourceBuilder);
//				ElasticConnection e=new ElasticConnection();

//				searchResponse = client.search(searchSourceBuilder, RequestOptions.DEFAULT);
				if (searchResponse != null && searchResponse.getAggregations() != null) {

					// Process the aggregation result
					System.out.println("inside security");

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
						System.out.println("count incrementation");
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
//			System.out.println("searchResponse" + searchResponse);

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

	public JSONArray getfootertable(QueryFilters filter, ArrayList<Conditions> fieldFilters, Field_SET fieldofset)
			throws IOException {

		// System.out.println("inside getfootertable methd::::::::::");
		JSONObject ob = null;
		JSONArray topSrcIP = new JSONArray();
		String LogofSource = null;
		List<String> alleventdata = null;

		JSONArray arr = null;
		try {
			String connection = ConnectionElastic.getConnection();

			String[] config = connection.split("~");
			String elasticsearchip = config[0];
			String elasticport = config[1];
			String requesttype = config[2];
//        String fieldname2 = fieldofset.getFieldname();
			String username = "elastic"; // Replace with your Elasticsearch username
			String password = "elastic"; // Replace with your Elasticsearch password

			String fieldname2 = "kibana.alert.severity";

			RestClientBuilder builder1 = RestClient
					.builder(new HttpHost(elasticsearchip, Integer.parseInt(elasticport), requesttype))
					.setHttpClientConfigCallback(httpClientBuilder -> {
						BasicCredentialsProvider credentialsProvider = new BasicCredentialsProvider();
						credentialsProvider.setCredentials(AuthScope.ANY,
								new UsernamePasswordCredentials(username, password));
						return httpClientBuilder.setDefaultCredentialsProvider(credentialsProvider);
					});

			RestHighLevelClient client = new RestHighLevelClient(builder1);

			// Build the range query
			RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");

			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			// Create a boolean query to combine the range query and match all query
			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery().must(rangeQuery).must(QueryBuilders.matchAllQuery());

			searchSourceBuilder.query(boolQuery); // Set the combined boolean query as the search source

			SearchRequest searchRequest = new SearchRequest(".alerts-security.alerts-default");

			JSONArray finalarray = null;

			JSONObject docs = null;
			List<String> sourceipaddresslist = null;
			String date = filter.getDate();
			String time = filter.getTime();
			List<Conditions> fieldFilter = filter.getFieldFilters();
			String fieldtype = null;
			String operator = null;
			String fieldvalue = null;
			if (filter.getFieldFilters() != null && filter.getFieldFilters().size() > 0) {

				for (Conditions condition : fieldFilter) {
					fieldtype = condition.getFiltertype();
					operator = condition.getOperator();
					fieldvalue = condition.getValue();

					sourceipaddresslist = new ArrayList<>();

					if (fieldtype != null) {
						if (fieldtype == "@timestamp") {

							searchSourceBuilder
									.query(QueryBuilders.rangeQuery("@timestamp").gte("now-" + time + "h").lte("now"));

						} else if (fieldtype == "date") {

							searchSourceBuilder
									.query(QueryBuilders.rangeQuery("@timestamp").gte("now-" + date + "d").lte("now"));

						} else if (fieldtype == "groupBy") {

							TermsAggregationBuilder termsBuilder = AggregationBuilders.terms("group_by_field")
									.field(fieldname2);
							ValueCountAggregationBuilder countBuilder = AggregationBuilders.count("group_count")
									.field(fieldname2);

							termsBuilder.subAggregation(countBuilder);

							searchSourceBuilder.aggregation(termsBuilder);
						}

						searchSourceBuilder.from(0);
						searchSourceBuilder.size(10);
						SearchRequest searchrequest = new SearchRequest(ConnectionElastic.INDEX_NAME);

						searchrequest.source(searchSourceBuilder);
						searchSourceBuilder.trackTotalHits(true);

						searchRequest.source(searchSourceBuilder);

						SearchResponse searchResponse = client.search(searchRequest, RequestOptions.DEFAULT);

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

							if (fieldtype == "groupBy") {
								groupByField = searchResponse.getAggregations().get("group_by_field");
							}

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
//								object.put("log_" + bucket.getKey().toString(), bucket.getDocCount());

										String res = bucket.getKey().toString().substring(0, 1).toUpperCase()
												+ bucket.getKey().toString().substring(1);
										object.put("name", res);

										object.put("y", bucket.getDocCount());

										topSrcIP.put(object);

										// arr.put(object);
										// finalarray.put(object);
										// System.out.println("json array :::" + finalarray);
									}
								}
							}

						}

					}
				}

			} else {
				docs = new JSONObject();
				arr = new JSONArray();
				docs.put("response", "404");
				docs.put("error", "no condition provided");
				docs.put("totalHits", "0");
				arr.put(docs);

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
		// System.out.println("in final_jarray method: " + final_jarray);
		return final_jarray;

	}

	public JSONArray getfootertable12() throws IOException {

		// System.out.println("inside getfootertable methd::::::::::");
		JSONObject ob = null;
		JSONArray topSrcIP = new JSONArray();
		String LogofSource = null;
		List<String> alleventdata = null;

		JSONArray arr = null;
		try {

			String fieldname2 = " kibana.alert.severity";

			// Build the range query
			RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");

			// SearchRequest searchRequest = new
			// SearchRequest(".alerts-security.alerts-default");

			JSONArray finalarray = null;

			JSONObject docs = null;

			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			// Create a boolean query to combine the range query and match all query

			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery().must(rangeQuery).must(QueryBuilders.matchAllQuery());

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
//								object.put("log_" + bucket.getKey().toString(), bucket.getDocCount());

							String res = bucket.getKey().toString().substring(0, 1).toUpperCase()
									+ bucket.getKey().toString().substring(1);
							object.put("count",
									"<a href='#'  style='color:white;cursor:pointer;'   onclick='viewhostip(\"" + res
											+ "\")'>" + bucket.getDocCount() + "</a>");

//										object.put("y", bucket.getDocCount());
							topSrcIP.put(object);

							// arr.put(object);
							// finalarray.put(object);
							// System.out.println("json array :::" + finalarray);
						}
					}
				}

			}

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

	public JSONArray Alerts_By_Name(QueryFilters filter, ArrayList<Conditions> fieldFilters, Field_SET fieldofset)
			throws IOException {

		// System.out.println("inside Alerts_By_Name methd::::::::::");
		JSONObject ob = null;
		JSONArray topSrcIP = new JSONArray();
		String LogofSource = null;
		List<String> alleventdata = null;

		JSONArray arr = null;
		JSONArray inarray = null;
		try {
			String connection = ConnectionElastic.getConnection();

			String[] config = connection.split("~");
			String elasticsearchip = config[0];
			String elasticport = config[1];
			String requesttype = config[2];
//        String fieldname2 = fieldofset.getFieldname();
			String username = "elastic"; // Replace with your Elasticsearch username
			String password = "elastic"; // Replace with your Elasticsearch password

			String fieldname2 = "kibana.alert.rule.name";

			RestClientBuilder builder1 = RestClient
					.builder(new HttpHost(elasticsearchip, Integer.parseInt(elasticport), requesttype))
					.setHttpClientConfigCallback(httpClientBuilder -> {
						BasicCredentialsProvider credentialsProvider = new BasicCredentialsProvider();
						credentialsProvider.setCredentials(AuthScope.ANY,
								new UsernamePasswordCredentials(username, password));
						return httpClientBuilder.setDefaultCredentialsProvider(credentialsProvider);
					});

			RestHighLevelClient client = new RestHighLevelClient(builder1);
			SearchRequest searchRequest = new SearchRequest(".alerts-security.alerts-default");

			JSONArray finalarray = null;

			JSONObject docs = null;
			List<String> sourceipaddresslist = null;
			String date = filter.getDate();
			String time = filter.getTime();
			List<Conditions> fieldFilter = filter.getFieldFilters();
			String fieldtype = null;
			String operator = null;
			String fieldvalue = null;
			if (filter.getFieldFilters() != null && filter.getFieldFilters().size() > 0) {

				for (Conditions condition : fieldFilter) {
					fieldtype = condition.getFiltertype();
					operator = condition.getOperator();
					fieldvalue = condition.getValue();

					SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
					searchSourceBuilder.query(QueryBuilders.matchAllQuery());

					sourceipaddresslist = new ArrayList<>();

					if (fieldtype != null) {
						if (fieldtype == "@timestamp") {

							searchSourceBuilder
									.query(QueryBuilders.rangeQuery("@timestamp").gte("now-" + time + "h").lte("now"));

						} else if (fieldtype == "date") {

							searchSourceBuilder
									.query(QueryBuilders.rangeQuery("@timestamp").gte("now-" + date + "d").lte("now"));

						} else if (fieldtype == "groupBy") {

							TermsAggregationBuilder termsBuilder = AggregationBuilders.terms("group_by_field")
									.field(fieldname2);
							ValueCountAggregationBuilder countBuilder = AggregationBuilders.count("group_count")
									.field(fieldname2);

							termsBuilder.subAggregation(countBuilder);

							searchSourceBuilder.aggregation(termsBuilder);
						}

						searchSourceBuilder.from(0);
						searchSourceBuilder.size(10);
						SearchRequest searchrequest = new SearchRequest(ConnectionElastic.INDEX_NAME);

						searchrequest.source(searchSourceBuilder);
						searchSourceBuilder.trackTotalHits(true);

						searchRequest.source(searchSourceBuilder);

						SearchResponse searchResponse = client.search(searchRequest, RequestOptions.DEFAULT);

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

							if (fieldtype == "groupBy") {
								groupByField = searchResponse.getAggregations().get("group_by_field");
							}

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
										JSONArray jsonArray = new JSONArray();
										jsonArray.put(bucket.getKey().toString());
										jsonArray.put(bucket.getDocCount());
										topSrcIP.put(jsonArray);

									}
								}
							}

						}

					}
				}

			} else {
				docs = new JSONObject();
				arr = new JSONArray();
				docs.put("response", "404");
				docs.put("error", "no condition provided");
				docs.put("totalHits", "0");
				arr.put(docs);

			}
			// System.out.println(" of sourceip :::");
			// System.out.println("arr of sourceip ::: " + arr);

		} catch (Exception e) {
			e.printStackTrace();
		}

		// System.out.println("in final_jarray method: " + final_jarray);
		return topSrcIP;

	}

	public JSONArray Rulelisting() {
		JSONArray arr2 = null;
		// System.out.println("inside viewAllEventListing4 methd::::::::::");
		JSONObject ob = null;
		JSONArray arr = null;
//        String topLogSoruce = null;
		String LogofSource = null;
		List<String> alleventdata = null;
		try {
			String connection = ConnectionElastic.getConnection();

			String[] config = connection.split("~");
			String elasticsearchip = config[0];
			String elasticport = config[1];
			String requesttype = config[2];

//        String fieldname2 = fieldofset.getFieldname();
			String username = "elastic"; // Replace with your Elasticsearch username
			String password = "elastic"; // Replace with your Elasticsearch password
//		
			RestClientBuilder builder1 = RestClient
					.builder(new HttpHost(elasticsearchip, Integer.parseInt(elasticport), requesttype))
					.setHttpClientConfigCallback(httpClientBuilder -> {
						BasicCredentialsProvider credentialsProvider = new BasicCredentialsProvider();
						credentialsProvider.setCredentials(AuthScope.ANY,
								new UsernamePasswordCredentials(username, password));
						return httpClientBuilder.setDefaultCredentialsProvider(credentialsProvider);
					});

			RestHighLevelClient client = new RestHighLevelClient(builder1);

			// Build the range query
			RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");

			SearchRequest searchRequest = new SearchRequest(".alerts-security.alerts-default");

			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			alleventdata = new ArrayList<>();
			// Create a boolean query to combine the range query and match all query
			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery().must(QueryBuilders.matchAllQuery()).must(rangeQuery);
//			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery().must(QueryBuilders.matchAllQuery());
//			  BoolQueryBuilder boolQuery =QueryBuilders.boolQuery().must(QueryBuilders.matchAllQuery());
			searchSourceBuilder.query(boolQuery); // Set the combined boolean query as the search source
			searchSourceBuilder.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));

			searchSourceBuilder.from(0);
			searchSourceBuilder.size(100);
			searchSourceBuilder.trackTotalHits(true);
			searchRequest.source(searchSourceBuilder);

			SearchResponse searchResponse = client.search(searchRequest, RequestOptions.DEFAULT);
			if (searchResponse != null) {
				if (searchResponse.getHits().getTotalHits().value > 0) {

					SearchHit[] hits = searchResponse.getHits().getHits();

					for (SearchHit hit : hits) {

						alleventdata.add(hit.getSourceAsString());

					}
					LogofSource = alleventdata.toString();
					arr2 = new JSONArray(LogofSource);
					// System.out.println("viewAllEventListing42 data:" + arr2);
					if (arr2 == null) {
						arr2 = new JSONArray(); // Initialize an empty JSON array
					}
				}
			} else {
				arr2 = new JSONArray(); // Initialize an empty JSON array
			}

			client.close();
		} catch (Exception e) {
			e.printStackTrace();
		}
		return arr2;
	}

	public JSONArray Rulelistingonclick(String severity) {
		JSONArray arr2 = null;
		// System.out.println("inside viewAllEventListing4 methd::::::::::");
		JSONObject ob = null;
		JSONArray arr = null;
//        String topLogSoruce = null;
		String LogofSource = null;
		List<String> alleventdata = null;
		try {
			String connection = ConnectionElastic.getConnection();

			String[] config = connection.split("~");
			String elasticsearchip = config[0];
			String elasticport = config[1];
			String requesttype = config[2];
//        String fieldname2 = fieldofset.getFieldname();
			String username = "elastic"; // Replace with your Elasticsearch username
			String password = "elastic"; // Replace with your Elasticsearch password

//		

			RestClientBuilder builder1 = RestClient
					.builder(new HttpHost(elasticsearchip, Integer.parseInt(elasticport), requesttype))
					.setHttpClientConfigCallback(httpClientBuilder -> {
						BasicCredentialsProvider credentialsProvider = new BasicCredentialsProvider();
						credentialsProvider.setCredentials(AuthScope.ANY,
								new UsernamePasswordCredentials(username, password));
						return httpClientBuilder.setDefaultCredentialsProvider(credentialsProvider);
					});

			RestHighLevelClient client = new RestHighLevelClient(builder1);

			// Build the range query
//			RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");

			SearchRequest searchRequest = new SearchRequest(".alerts-security.alerts-default");

			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			alleventdata = new ArrayList<>();
			// Create a boolean query to combine the range query and match all query
			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery()
					.must(QueryBuilders.matchQuery("kibana.alert.severity", severity.toLowerCase()));
//			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery().must(QueryBuilders.matchAllQuery());
//			  BoolQueryBuilder boolQuery =QueryBuilders.boolQuery().must(QueryBuilders.matchAllQuery());
			searchSourceBuilder.query(boolQuery); // Set the combined boolean query as the search source
			searchSourceBuilder.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));

			searchSourceBuilder.from(0);
			searchSourceBuilder.size(100);

			searchRequest.source(searchSourceBuilder);

			searchSourceBuilder.trackTotalHits(true);
			SearchResponse searchResponse = client.search(searchRequest, RequestOptions.DEFAULT);

			if (searchResponse.getHits().getTotalHits().value > 0) {

				SearchHit[] hits = searchResponse.getHits().getHits();

				for (SearchHit hit : hits) {

					alleventdata.add(hit.getSourceAsString());

				}
				LogofSource = alleventdata.toString();
				arr2 = new JSONArray(LogofSource);
				// System.out.println("viewAllEventListing42 data:" + arr2);

			}
//			System.out.println("jsonarray"+arr2);
			client.close();
		} catch (Exception e) {
			e.printStackTrace();
		}
		return arr2;
	}

	public JSONArray viewAllEventListing4() {

		JSONArray arr2 = null;
		// System.out.println("inside viewAllEventListing4 methd::::::::::");
		JSONObject ob = null;
		JSONArray arr = null;
//    String topLogSoruce = null;
		String LogofSource = null;
		// List<String> alleventdata = null;

		try {

			String connection = ConnectionElastic.getConnection();

			String[] config = connection.split("~");
			String elasticsearchip = config[0];
			String elasticport = config[1];
			String requesttype = config[2];
//        String fieldname2 = fieldofset.getFieldname();
			String username = "elastic"; // Replace with your Elasticsearch username
			String password = "elastic"; // Replace with your Elasticsearch password

//		

			RestClientBuilder builder1 = RestClient
					.builder(new HttpHost(elasticsearchip, Integer.parseInt(elasticport), requesttype))
					.setHttpClientConfigCallback(httpClientBuilder -> {
						BasicCredentialsProvider credentialsProvider = new BasicCredentialsProvider();
						credentialsProvider.setCredentials(AuthScope.ANY,
								new UsernamePasswordCredentials(username, password));
						return httpClientBuilder.setDefaultCredentialsProvider(credentialsProvider);
					});

			RestHighLevelClient client = new RestHighLevelClient(builder1);
			SearchRequest searchRequest = new SearchRequest(ConnectionElastic.INDEX_NAME);
			String[] fieldsToFetch = { "@timestamp", "winlog.computer_name", "agent.type", "_id", "message" };
			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			// alleventdata = new ArrayList<>();

//            SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
//            searchSourceBuilder.query(QueryBuilders.matchAllQuery());
			// searchSourceBuilder.query(rangeQuery);
			TermsQueryBuilder termsQuery = QueryBuilders.termsQuery("winlog.computer_name.keyword", DeviceType.list);

			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();
			searchSourceBuilder.query(boolQuery);
			searchSourceBuilder.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));
			searchSourceBuilder.trackTotalHits(true);
			searchSourceBuilder.from(0);
			searchSourceBuilder.size(50);
			searchSourceBuilder.fetchSource(fieldsToFetch, null);

			searchRequest.source(searchSourceBuilder);

			searchSourceBuilder.trackTotalHits(true);
			SearchResponse searchResponse = client.search(searchRequest, RequestOptions.DEFAULT);
			arr = new JSONArray();
			if (searchResponse.getHits().getTotalHits().value > 0) {

				SearchHit[] hits = searchResponse.getHits().getHits();

				for (SearchHit hit : hits) {

					ob = new JSONObject();
					String id = hit.getId(); // Get document ID

					// System.out.println("source id"+id);
					Map<String, Object> sourceAsMap = hit.getSourceAsMap();
					// ob.put("timestamp", sourceAsMap.get("@timestamp").toString());
					String isoInstantString = sourceAsMap.get("@timestamp").toString(); // Example ISO Instant

					// Parse the ISO Instant string into an Instant object
					Instant instant = Instant.parse(isoInstantString);

					// Convert the Instant to the Indian timestamp format
					ZoneId indianTimeZone = ZoneId.of("Asia/Kolkata");
					ZonedDateTime indianTimestamp = instant.atZone(indianTimeZone);

					// Define the format for the Indian timestamp
					DateTimeFormatter indianTimestampFormat = DateTimeFormatter.ofPattern("dd-MM-yyyy HH:mm:ss.SSS");

					// Format the ZonedDateTime to the Indian timestamp format
					String indianTimestampString = indianTimestamp.format(indianTimestampFormat);

					System.out.println("Indian Timestamp: " + indianTimestampString);
					ob.put("timestamp", indianTimestampString);
					if (sourceAsMap.get("message") == null) {
						ob.put("message", "N/A");
					} else {
						ob.put("message", sourceAsMap.get("message").toString());
					}
					// ob.put("message", sourceAsMap);
					ob.put("id", id);

//                                int objectrisk = (int) sourceAsMap.get("_id");
//                                ob.put("risk", objectrisk);

					Map<Object, Object> object2 = (Map<Object, Object>) sourceAsMap.get("winlog");
					Map<Object, Object> object3 = (Map<Object, Object>) sourceAsMap.get("agent");

					String hostname = (String) object2.get("computer_name");
					ob.put("hostname", hostname);
					ob.put("type", object3.get("type").toString());

					ob.put("type1", "<i class='fa fa-solid fa-expand'></i>");
//                                ob.put("hostname", hostname);

					arr.put(ob);

				}
			}

			System.out.println(" fortigate DeviceType.list:" + DeviceType.list);
			SearchRequest searchRequest1 = new SearchRequest("filebeat-datalog12");
			String[] fieldsToFetch1 = { "@timestamp", "log.source.address", "agent.type", "_id", "message" };
			SearchSourceBuilder searchSourceBuilder1 = new SearchSourceBuilder();

			TermsQueryBuilder termsQuery1 = QueryBuilders.termsQuery("log.source.address", DeviceType.list);

			BoolQueryBuilder boolQuery1 = QueryBuilders.boolQuery();
			searchSourceBuilder1.query(boolQuery1);
			searchSourceBuilder1.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));
			searchSourceBuilder1.trackTotalHits(true);
			searchSourceBuilder1.from(0);
			searchSourceBuilder1.size(50);
			searchSourceBuilder1.fetchSource(fieldsToFetch1, null);

			searchRequest1.source(searchSourceBuilder1);

			// searchSourceBuilder1.trackTotalHits(true);
			SearchResponse searchResponse1 = client.search(searchRequest1, RequestOptions.DEFAULT);
			// arr=new JSONArray();
			System.out.println("fortigate:" + searchResponse1);
			if (searchResponse1.getHits().getTotalHits().value > 0) {

				SearchHit[] hits1 = searchResponse1.getHits().getHits();

				for (SearchHit hit : hits1) {

					ob = new JSONObject();
					String id = hit.getId(); // Get document ID
					DateTimeFormatter formatter = (DateTimeFormatter.ISO_INSTANT);
					// System.out.println("source id fotyigate"+hit);
					Map<String, Object> sourceAsMap = hit.getSourceAsMap();
					// ob.put("timestamp", sourceAsMap.get("@timestamp").toString());
					String isoInstantString = sourceAsMap.get("@timestamp").toString(); // Example ISO Instant

					// Parse the ISO Instant string into an Instant object
					Instant instant = Instant.parse(isoInstantString);

					// Convert the Instant to the Indian timestamp format
					ZoneId indianTimeZone = ZoneId.of("Asia/Kolkata");
					ZonedDateTime indianTimestamp = instant.atZone(indianTimeZone);

					// Define the format for the Indian timestamp
					DateTimeFormatter indianTimestampFormat = DateTimeFormatter.ofPattern("dd-MM-yyyy HH:mm:ss.SSS");

					// Format the ZonedDateTime to the Indian timestamp format
					String indianTimestampString = indianTimestamp.format(indianTimestampFormat);

					System.out.println("Indian Timestamp: " + indianTimestampString);
					ob.put("timestamp", indianTimestampString);
					ob.put("message", sourceAsMap.get("message").toString());
					// ob.put("message", sourceAsMap);
					ob.put("id", id);

//	                                    int objectrisk = (int) sourceAsMap.get("_id");
//	                                    ob.put("risk", objectrisk);

					// Map<Object, Object> object2 = (Map<Object, Object>) sourceAsMap.get("host");
					Map<Object, Object> object3 = (Map<Object, Object>) sourceAsMap.get("agent");

					// String hostname = object2.get("hostname").toString();
					Map<Object, Object> object2 = (Map<Object, Object>) sourceAsMap.get("log");
					Map<Object, Object> objectip = (Map<Object, Object>) object2.get("source");

					String hostname = (String) objectip.get("address");
					// System.out.println("hostname:" + hostname.substring(0,
					// hostname.indexOf(":")));
					ob.put("hostname", hostname.substring(0, hostname.indexOf(":")));
					// ob.put("type", object3.get("type").toString());
					ob.put("type", "fortigate");
					ob.put("type1", "<i class='fa fa-solid fa-expand'></i>");

//	                                    ob.put("hostname", hostname);

					arr.put(ob);

				}

			}

			SearchRequest searchRequest3 = new SearchRequest("filebeat-mysqllogdata1");
			String[] fieldsToFetch3 = { "@timestamp", "host.name", "type", "_id", "message" };

			// Build the range query

			SearchSourceBuilder searchSourceBuilder3 = new SearchSourceBuilder();
			TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("host.name", DeviceType.list);

			BoolQueryBuilder boolQuery2 = QueryBuilders.boolQuery();
			searchSourceBuilder3.query(boolQuery2);
			// searchSourceBuilder3.query(rangeQuery); // Add the range query to the search
			// source
			searchSourceBuilder3.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));// @timestamp
																									// field in
			searchSourceBuilder3.trackTotalHits(true);
			searchSourceBuilder3.from(0);
			searchSourceBuilder3.size(50);
			searchSourceBuilder3.fetchSource(fieldsToFetch3, null);

			searchRequest3.source(searchSourceBuilder3);

			searchSourceBuilder3.trackTotalHits(true);
			// System.out.println("searchSourceBuilder in mysql " + searchSourceBuilder);
			SearchResponse searchResponse3 = client.search(searchRequest3, RequestOptions.DEFAULT);
//				System.out.println("searchResponse in mysql " + searchResponse3);
			//
			if (searchResponse3.getHits().getTotalHits().value > 0) {

				SearchHit[] hits3 = searchResponse3.getHits().getHits();
				// System.out.println("hits in mysql " + hits);
				for (SearchHit hit : hits3) {
					// System.out.println("in for in mysql ");
					ob = new JSONObject();
					String id = hit.getId(); // Get document ID

					// System.out.println("source id in mysql" + id);
					Map<String, Object> sourceAsMap = hit.getSourceAsMap();
					// System.out.println("sourceAsMap for in mysql "+sourceAsMap);
					// ob.put("timestamp", sourceAsMap.get("@timestamp").toString());
					String isoInstantString = sourceAsMap.get("@timestamp").toString(); // Example ISO Instant

					// Parse the ISO Instant string into an Instant object
					Instant instant = Instant.parse(isoInstantString);

					// Convert the Instant to the Indian timestamp format
					ZoneId indianTimeZone = ZoneId.of("Asia/Kolkata");
					ZonedDateTime indianTimestamp = instant.atZone(indianTimeZone);

					// Define the format for the Indian timestamp
					DateTimeFormatter indianTimestampFormat = DateTimeFormatter.ofPattern("dd-MM-yyyy HH:mm:ss.SSS");

					// Format the ZonedDateTime to the Indian timestamp format
					String indianTimestampString = indianTimestamp.format(indianTimestampFormat);

					System.out.println("Indian Timestamp: " + indianTimestampString);
					ob.put("timestamp", indianTimestampString);
					ob.put("message", sourceAsMap.get("message").toString());
					// ob.put("message", sourceAsMap);
					ob.put("id", id);
					// System.out.println(" ob in mysql " + ob);

//                                                int objectrisk = (int) sourceAsMap.get("_id");
//                                                ob.put("risk", objectrisk);

					Map<Object, Object> object2 = (Map<Object, Object>) sourceAsMap.get("host");
//                                                Map<Object, Object> object3 = (Map<Object, Object>) sourceAsMap.get("type");
					// System.out.println(" object2 in mysql " + object2); //null
					String hostname = object2.get("name").toString();
					// System.out.println("hostname :: " + hostname);
					ob.put("hostname", hostname);
					ob.put("type", sourceAsMap.get("type").toString());
					ob.put("type1", "<i class='fa fa-solid fa-expand'></i>");

//                                                ob.put("hostname", hostname);

					arr.put(ob);

				}

				System.out.println("json array:::" + arr);

//                        for (SearchHit hit : hits) {
//
//                                alleventdata.add(hit.getSourceAsString());
//
//                        }
//                        LogofSource = alleventdata.toString();
//                        arr2 = new JSONArray(LogofSource);
				// System.out.println("viewAllEventListing4 data:"+arr2);

			}

			String[] fieldsToFetch4 = { "@timestamp", "host.name", "type", "_id", "message" };

			SearchRequest searchRequest4 = new SearchRequest("filebeat-mssqlogdata1");

			SearchSourceBuilder searchSourceBuilder4 = new SearchSourceBuilder();
			// alleventdata = new ArrayList<>();
			// searchSourceBuilder4.query(rangeQuery); // Add the range query to the search
			TermsQueryBuilder termsQuery3 = QueryBuilders.termsQuery("host.name", DeviceType.list);

			BoolQueryBuilder boolQuery3 = QueryBuilders.boolQuery();
			searchSourceBuilder4.query(boolQuery3);
			searchSourceBuilder4.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));// @timestamp field in
			searchSourceBuilder4.trackTotalHits(true);
			searchSourceBuilder4.from(0);
			searchSourceBuilder4.size(50);
			searchSourceBuilder4.fetchSource(fieldsToFetch4, null);

			searchRequest4.source(searchSourceBuilder4);

			searchSourceBuilder4.trackTotalHits(true);
			// System.out.println("searchSourceBuilder in mysql " + searchSourceBuilder);
			SearchResponse searchResponse4 = client.search(searchRequest4, RequestOptions.DEFAULT);
			// System.out.println("searchResponse in mysql " + searchResponse);
			// System.out.println("searchResponse.getHits().getTotalHits().value " +
			// searchResponse.getHits().getTotalHits().value);
			// arr = new JSONArray();
			if (searchResponse4.getHits().getTotalHits().value > 0) {

				SearchHit[] hits4 = searchResponse4.getHits().getHits();
				// System.out.println("hits in mysql " + hits);
				for (SearchHit hit : hits4) {
					// System.out.println("in for in mysql ");
					ob = new JSONObject();
					String id = hit.getId(); // Get document ID

					// System.out.println("source id in mysql" + id);
					Map<String, Object> sourceAsMap = hit.getSourceAsMap();
					// System.out.println("sourceAsMap for in mysql "+sourceAsMap);
					// ob.put("timestamp", sourceAsMap.get("@timestamp").toString());
					String isoInstantString = sourceAsMap.get("@timestamp").toString(); // Example ISO Instant

					// Parse the ISO Instant string into an Instant object
					Instant instant = Instant.parse(isoInstantString);

					// Convert the Instant to the Indian timestamp format
					ZoneId indianTimeZone = ZoneId.of("Asia/Kolkata");
					ZonedDateTime indianTimestamp = instant.atZone(indianTimeZone);

					// Define the format for the Indian timestamp
					DateTimeFormatter indianTimestampFormat = DateTimeFormatter.ofPattern("dd-MM-yyyy HH:mm:ss.SSS");

					// Format the ZonedDateTime to the Indian timestamp format
					String indianTimestampString = indianTimestamp.format(indianTimestampFormat);

					System.out.println("Indian Timestamp: " + indianTimestampString);
					ob.put("timestamp", indianTimestampString);
					ob.put("message", sourceAsMap.get("message").toString());
					// ob.put("message", sourceAsMap);
					ob.put("id", id);
					// System.out.println(" ob in mysql " + ob);

//                        int objectrisk = (int) sourceAsMap.get("_id");
//                        ob.put("risk", objectrisk);

					Map<Object, Object> object2 = (Map<Object, Object>) sourceAsMap.get("host");
//                        Map<Object, Object> object3 = (Map<Object, Object>) sourceAsMap.get("type");
					// System.out.println(" object2 in mysql " + object2); //null
					String hostname = object2.get("name").toString();
					// System.out.println("hostname :: " + hostname);
					ob.put("hostname", hostname);
					ob.put("type", sourceAsMap.get("type").toString());
					ob.put("type1", "<i class='fa fa-solid fa-expand'></i>");

//                        ob.put("hostname", hostname);

					arr.put(ob);

				}

			}
			String[] fieldsToFetch5 = { "@timestamp", "host.name", "type", "_id", "message" };

			// RestHighLevelClient client = new RestHighLevelClient(builder1);
			// Build the range query

			SearchRequest searchRequest5 = new SearchRequest("filebeat-apachelogdata1");

			SearchSourceBuilder searchSourceBuilder5 = new SearchSourceBuilder();
			// alleventdata = new ArrayList<>();
			// searchSourceBuilder5.query(rangeQuery); // Add the range query to the search
			// source
			TermsQueryBuilder termsQuery4 = QueryBuilders.termsQuery("host.name", DeviceType.list);

			BoolQueryBuilder boolQuery4 = QueryBuilders.boolQuery();
			searchSourceBuilder5.query(boolQuery4);
			searchSourceBuilder5.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));// @timestamp field in
			searchSourceBuilder5.trackTotalHits(true);
			searchSourceBuilder5.from(0);
			searchSourceBuilder5.size(50);
			searchSourceBuilder5.fetchSource(fieldsToFetch5, null);

			searchRequest5.source(searchSourceBuilder5);

			searchSourceBuilder5.trackTotalHits(true);
			// System.out.println("searchSourceBuilder in mysql " + searchSourceBuilder);
			SearchResponse searchResponse5 = client.search(searchRequest5, RequestOptions.DEFAULT);
			// System.out.println("searchResponse in mysql " + searchResponse);
			// System.out.println("searchResponse.getHits().getTotalHits().value " +
			// searchResponse.getHits().getTotalHits().value);
			// arr = new JSONArray();
			if (searchResponse5.getHits().getTotalHits().value > 0) {

				SearchHit[] hits5 = searchResponse5.getHits().getHits();
				// System.out.println("hits in mysql " + hits);
				for (SearchHit hit : hits5) {
					// System.out.println("in for in mysql ");
					ob = new JSONObject();
					String id = hit.getId(); // Get document ID

					// System.out.println("source id in mysql" + id);
					Map<String, Object> sourceAsMap = hit.getSourceAsMap();
					// System.out.println("sourceAsMap for in mysql "+sourceAsMap);
					// ob.put("timestamp", sourceAsMap.get("@timestamp").toString());
					String isoInstantString = sourceAsMap.get("@timestamp").toString(); // Example ISO Instant

					// Parse the ISO Instant string into an Instant object
					Instant instant = Instant.parse(isoInstantString);

					// Convert the Instant to the Indian timestamp format
					ZoneId indianTimeZone = ZoneId.of("Asia/Kolkata");
					ZonedDateTime indianTimestamp = instant.atZone(indianTimeZone);

					// Define the format for the Indian timestamp
					DateTimeFormatter indianTimestampFormat = DateTimeFormatter.ofPattern("dd-MM-yyyy HH:mm:ss.SSS");

					// Format the ZonedDateTime to the Indian timestamp format
					String indianTimestampString = indianTimestamp.format(indianTimestampFormat);

					System.out.println("Indian Timestamp: " + indianTimestampString);
					ob.put("timestamp", indianTimestampString);
					ob.put("message", sourceAsMap.get("message").toString());
					// ob.put("message", sourceAsMap);
					ob.put("id", id);
					// System.out.println(" ob in mysql " + ob);

//                        int objectrisk = (int) sourceAsMap.get("_id");
//                        ob.put("risk", objectrisk);

					Map<Object, Object> object2 = (Map<Object, Object>) sourceAsMap.get("host");
//                        Map<Object, Object> object3 = (Map<Object, Object>) sourceAsMap.get("type");
					// System.out.println(" object2 in mysql " + object2); //null
					String hostname = (String) object2.get("name");
					// System.out.println("hostname :: " + hostname);
					ob.put("hostname", hostname);
					ob.put("type", sourceAsMap.get("type").toString());
					ob.put("type1", "<i class='fa fa-solid fa-expand'></i>");

//                        ob.put("hostname", hostname);

					arr.put(ob);

				}

				// System.out.println("mysqllogdata1:::" + arr);

			}

			client.close();
		} catch (Exception e) {
			System.out.println("[ERROR] Get Parse Indexings :: " + e);
			e.printStackTrace();
		}

		return arr;

	}

	private List<String> getdevicename() {
		// TODO Auto-generated method stub
		return null;
	}

	public JSONArray viewAllEventListing42() {

		JSONArray arr2 = null;
		// System.out.println("inside viewAllEventListing4 methd::::::::::");
		JSONObject ob = null;
		JSONArray arr = null;
//    String topLogSoruce = null;
		String LogofSource = null;
		List<String> alleventdata = null;
		try {
			String connection = ConnectionElastic.getConnection();

			String[] config = connection.split("~");
			String elasticsearchip = config[0];
			String elasticport = config[1];
			String requesttype = config[2];
//        String fieldname2 = fieldofset.getFieldname();
			String username = "elastic"; // Replace with your Elasticsearch username
			String password = "elastic"; // Replace with your Elasticsearch password

//		

			RestClientBuilder builder1 = RestClient
					.builder(new HttpHost(elasticsearchip, Integer.parseInt(elasticport), requesttype))
					.setHttpClientConfigCallback(httpClientBuilder -> {
						BasicCredentialsProvider credentialsProvider = new BasicCredentialsProvider();
						credentialsProvider.setCredentials(AuthScope.ANY,
								new UsernamePasswordCredentials(username, password));
						return httpClientBuilder.setDefaultCredentialsProvider(credentialsProvider);
					});

			String[] fieldsToFetch3 = { "@timestamp", "host.name", "type", "id", "message" };

			RestHighLevelClient client = new RestHighLevelClient(builder1);
			// Build the range query
//			RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");
			SearchRequest searchRequest = new SearchRequest("filebeat-datalog12");

			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			alleventdata = new ArrayList<>();
//			searchSourceBuilder.query(rangeQuery); // Add the range query to the search source
			searchSourceBuilder.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));// @timestamp field in
//            searchSourceBuilder.trackTotalHits(true);
			searchSourceBuilder.from(0);
			searchSourceBuilder.size(50);
			searchSourceBuilder.fetchSource(fieldsToFetch3, null);

			searchRequest.source(searchSourceBuilder);

			searchSourceBuilder.trackTotalHits(true);
			SearchResponse searchResponse = client.search(searchRequest, RequestOptions.DEFAULT);
			arr = new JSONArray();
			if (searchResponse.getHits().getTotalHits().value > 0) {

				SearchHit[] hits = searchResponse.getHits().getHits();

				for (SearchHit hit : hits) {

					ob = new JSONObject();
					String id = hit.getId(); // Get document ID

					// System.out.println("source id" + id);
					Map<String, Object> sourceAsMap = hit.getSourceAsMap();
					ob.put("timestamp", sourceAsMap.get("@timestamp").toString());
					ob.put("message", sourceAsMap.get("message").toString());
					// ob.put("message", sourceAsMap);
					ob.put("id", id);
					// System.out.println("ob:::" + ob);
//				int objectrisk = (int) sourceAsMap.get("_id");
//				ob.put("risk", objectrisk);

//					Map<Object, Object> object2 = (Map<Object, Object>) sourceAsMap.get("host");
//				Map<Object, Object> object3 = (Map<Object, Object>) sourceAsMap.get("type");
					Map<Object, Object> object3 = (Map<Object, Object>) sourceAsMap.get("host");
//					 System.out.println("object3:::" + object3);

//					String hostname = object3.get("ip");

					ob.put("hostname", object3.get("name").toString());
					ob.put("type", sourceAsMap.get("type").toString());
					ob.put("type1", "<i class='fa fa-solid fa-expand'></i>");

//				ob.put("hostname", hostname);

					arr.put(ob);

				}

				// System.out.println("fortigate:::" + arr);

			}

			client.close();
		} catch (Exception e) {
			e.printStackTrace();
		}

		return arr;

	}

	public JSONArray viewAllEventListing3() {

		JSONArray arr2 = null;
		// System.out.println("inside viewAllEventListing3 methd::::::::::");
		JSONObject ob = null;
		JSONArray arr = null;
//    String topLogSoruce = null;
		String LogofSource = null;
		List<String> alleventdata = null;
		try {
			String connection = ConnectionElastic.getConnection();

			String[] config = connection.split("~");
			String elasticsearchip = config[0];
			String elasticport = config[1];
			String requesttype = config[2];
//        String fieldname2 = fieldofset.getFieldname();
			String username = "elastic"; // Replace with your Elasticsearch username
			String password = "elastic"; // Replace with your Elasticsearch password

//		

			RestClientBuilder builder1 = RestClient
					.builder(new HttpHost(elasticsearchip, Integer.parseInt(elasticport), requesttype))
					.setHttpClientConfigCallback(httpClientBuilder -> {
						BasicCredentialsProvider credentialsProvider = new BasicCredentialsProvider();
						credentialsProvider.setCredentials(AuthScope.ANY,
								new UsernamePasswordCredentials(username, password));
						return httpClientBuilder.setDefaultCredentialsProvider(credentialsProvider);
					});

			String[] fieldsToFetch = { "@timestamp", "host.name", "type", "_id", "message" };

			RestHighLevelClient client = new RestHighLevelClient(builder1);
			// Build the range query
//			RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");
			SearchRequest searchRequest = new SearchRequest("filebeat-mysqllogdata1");

			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			alleventdata = new ArrayList<>();
//			searchSourceBuilder.query(rangeQuery); // Add the range query to the search source
			searchSourceBuilder.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));// @timestamp field in
//            searchSourceBuilder.trackTotalHits(true);
			searchSourceBuilder.from(0);
			searchSourceBuilder.size(50);
			searchSourceBuilder.fetchSource(fieldsToFetch, null);

			searchRequest.source(searchSourceBuilder);

			searchSourceBuilder.trackTotalHits(true);
			// System.out.println("searchSourceBuilder in mysql " + searchSourceBuilder);
			SearchResponse searchResponse = client.search(searchRequest, RequestOptions.DEFAULT);
			// System.out.println("searchResponse in mysql " + searchResponse);
			// System.out.println("searchResponse.getHits().getTotalHits().value " +
			// searchResponse.getHits().getTotalHits().value);
			arr = new JSONArray();
			if (searchResponse.getHits().getTotalHits().value > 0) {

				SearchHit[] hits = searchResponse.getHits().getHits();
				// System.out.println("hits in mysql " + hits);
				for (SearchHit hit : hits) {
					// System.out.println("in for in mysql ");
					ob = new JSONObject();
					String id = hit.getId(); // Get document ID

					// System.out.println("source id in mysql" + id);
					Map<String, Object> sourceAsMap = hit.getSourceAsMap();
					// System.out.println("sourceAsMap for in mysql "+sourceAsMap);
					ob.put("timestamp", sourceAsMap.get("@timestamp").toString());
					ob.put("message", sourceAsMap.get("message").toString());
					// ob.put("message", sourceAsMap);
					ob.put("id", id);
					// System.out.println(" ob in mysql " + ob);

//				int objectrisk = (int) sourceAsMap.get("_id");
//				ob.put("risk", objectrisk);

					Map<Object, Object> object2 = (Map<Object, Object>) sourceAsMap.get("host");
//				Map<Object, Object> object3 = (Map<Object, Object>) sourceAsMap.get("type");
					// System.out.println(" object2 in mysql " + object2); //null
					String hostname = (String) object2.get("name");
					// System.out.println("hostname :: " + hostname);
					ob.put("hostname", hostname);
					ob.put("type", sourceAsMap.get("type").toString());
					ob.put("type1", "<i class='fa fa-solid fa-expand'></i>");

//				ob.put("hostname", hostname);

					arr.put(ob);

				}

				// System.out.println("mysqllogdata1:::" + arr);

			}

			client.close();
		} catch (Exception e) {
			e.printStackTrace();
		}

		return arr;

	}

	public JSONArray getAllEventListingapache() {

		JSONArray arr2 = null;
		// System.out.println("inside viewAllEventListing3 methd::::::::::");
		JSONObject ob = null;
		JSONArray arr = null;
//    String topLogSoruce = null;
		String LogofSource = null;
		List<String> alleventdata = null;
		try {
			String connection = ConnectionElastic.getConnection();

			String[] config = connection.split("~");
			String elasticsearchip = config[0];
			String elasticport = config[1];
			String requesttype = config[2];
//        String fieldname2 = fieldofset.getFieldname();
			String username = "elastic"; // Replace with your Elasticsearch username
			String password = "elastic"; // Replace with your Elasticsearch password

//		

			RestClientBuilder builder1 = RestClient
					.builder(new HttpHost(elasticsearchip, Integer.parseInt(elasticport), requesttype))
					.setHttpClientConfigCallback(httpClientBuilder -> {
						BasicCredentialsProvider credentialsProvider = new BasicCredentialsProvider();
						credentialsProvider.setCredentials(AuthScope.ANY,
								new UsernamePasswordCredentials(username, password));
						return httpClientBuilder.setDefaultCredentialsProvider(credentialsProvider);
					});

			String[] fieldsToFetch = { "@timestamp", "host.name", "type", "_id", "message" };

			RestHighLevelClient client = new RestHighLevelClient(builder1);
			// Build the range query
//			RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");
			SearchRequest searchRequest = new SearchRequest("filebeat-apachelogdata1");

			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			alleventdata = new ArrayList<>();
//			searchSourceBuilder.query(rangeQuery); // Add the range query to the search source
			searchSourceBuilder.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));// @timestamp field in
//            searchSourceBuilder.trackTotalHits(true);
			searchSourceBuilder.from(0);
			searchSourceBuilder.size(50);
			searchSourceBuilder.fetchSource(fieldsToFetch, null);

			searchRequest.source(searchSourceBuilder);

			searchSourceBuilder.trackTotalHits(true);
			// System.out.println("searchSourceBuilder in mysql " + searchSourceBuilder);
			SearchResponse searchResponse = client.search(searchRequest, RequestOptions.DEFAULT);
			// System.out.println("searchResponse in mysql " + searchResponse);
			// System.out.println("searchResponse.getHits().getTotalHits().value " +
			// searchResponse.getHits().getTotalHits().value);
			arr = new JSONArray();
			if (searchResponse.getHits().getTotalHits().value > 0) {

				SearchHit[] hits = searchResponse.getHits().getHits();
				// System.out.println("hits in mysql " + hits);
				for (SearchHit hit : hits) {
					// System.out.println("in for in mysql ");
					ob = new JSONObject();
					String id = hit.getId(); // Get document ID

					// System.out.println("source id in mysql" + id);
					Map<String, Object> sourceAsMap = hit.getSourceAsMap();
					// System.out.println("sourceAsMap for in mysql "+sourceAsMap);
					ob.put("timestamp", sourceAsMap.get("@timestamp").toString());
					ob.put("message", sourceAsMap.get("message").toString());
					// ob.put("message", sourceAsMap);
					ob.put("id", id);
					// System.out.println(" ob in mysql " + ob);

//				int objectrisk = (int) sourceAsMap.get("_id");
//				ob.put("risk", objectrisk);

					Map<Object, Object> object2 = (Map<Object, Object>) sourceAsMap.get("host");
//				Map<Object, Object> object3 = (Map<Object, Object>) sourceAsMap.get("type");
					// System.out.println(" object2 in mysql " + object2); //null
					String hostname = (String) object2.get("name");
					// System.out.println("hostname :: " + hostname);
					ob.put("hostname", hostname);
					ob.put("type", sourceAsMap.get("type").toString());
					ob.put("type1", "<i class='fa fa-solid fa-expand'></i>");

//				ob.put("hostname", hostname);

					arr.put(ob);

				}

				// System.out.println("mysqllogdata1:::" + arr);

			}

			client.close();
		} catch (Exception e) {
			e.printStackTrace();
		}

		return arr;

	}

	public JSONArray getAllEventListingmssql() {

		JSONArray arr2 = null;
		// System.out.println("inside viewAllEventListing3 methd::::::::::");
		JSONObject ob = null;
		JSONArray arr = null;
//    String topLogSoruce = null;
		String LogofSource = null;
		List<String> alleventdata = null;
		try {
			String connection = ConnectionElastic.getConnection();

			String[] config = connection.split("~");
			String elasticsearchip = config[0];
			String elasticport = config[1];
			String requesttype = config[2];
//        String fieldname2 = fieldofset.getFieldname();
			String username = "elastic"; // Replace with your Elasticsearch username
			String password = "elastic"; // Replace with your Elasticsearch password

//		

			RestClientBuilder builder1 = RestClient
					.builder(new HttpHost(elasticsearchip, Integer.parseInt(elasticport), requesttype))
					.setHttpClientConfigCallback(httpClientBuilder -> {
						BasicCredentialsProvider credentialsProvider = new BasicCredentialsProvider();
						credentialsProvider.setCredentials(AuthScope.ANY,
								new UsernamePasswordCredentials(username, password));
						return httpClientBuilder.setDefaultCredentialsProvider(credentialsProvider);
					});
			String[] fieldsToFetch = { "@timestamp", "host.name", "type", "_id", "message" };

			RestHighLevelClient client = new RestHighLevelClient(builder1);
			// Build the range query
//			RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");
			SearchRequest searchRequest = new SearchRequest("filebeat-mssqlogdata1");

			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			alleventdata = new ArrayList<>();
//			searchSourceBuilder.query(rangeQuery); // Add the range query to the search source
			searchSourceBuilder.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));// @timestamp field in
//            searchSourceBuilder.trackTotalHits(true);
			searchSourceBuilder.from(0);
			searchSourceBuilder.size(50);
			searchSourceBuilder.fetchSource(fieldsToFetch, null);

			searchRequest.source(searchSourceBuilder);

			searchSourceBuilder.trackTotalHits(true);
			// System.out.println("searchSourceBuilder in mysql " + searchSourceBuilder);
			SearchResponse searchResponse = client.search(searchRequest, RequestOptions.DEFAULT);
			// System.out.println("searchResponse in mysql " + searchResponse);
			// System.out.println("searchResponse.getHits().getTotalHits().value " +
			// searchResponse.getHits().getTotalHits().value);
			arr = new JSONArray();
			if (searchResponse.getHits().getTotalHits().value > 0) {

				SearchHit[] hits = searchResponse.getHits().getHits();

				for (SearchHit hit : hits) {
					// System.out.println("in for in mysql ");
					// System.out.println("hits in mysql " + hit);
					ob = new JSONObject();
					String id = hit.getId(); // Get document ID

					// System.out.println("source id in mysql" + id);
					Map<String, Object> sourceAsMap = hit.getSourceAsMap();
					// System.out.println("sourceAsMap for in mysql "+sourceAsMap);
					ob.put("timestamp", sourceAsMap.get("@timestamp").toString());
					ob.put("message", sourceAsMap.get("message").toString());
					// ob.put("message", sourceAsMap);
					ob.put("id", id);
					// System.out.println(" ob in mysql " + ob);

//				int objectrisk = (int) sourceAsMap.get("_id");
//				ob.put("risk", objectrisk);

					Map<Object, Object> object2 = (Map<Object, Object>) sourceAsMap.get("host");
//				Map<Object, Object> object3 = (Map<Object, Object>) sourceAsMap.get("type");
					// System.out.println(" object2 in mssql " +
					// sourceAsMap.get("type").toString()); //null
					String hostname = (String) object2.get("name");
					// System.out.println("hostname :: " + hostname);
					ob.put("hostname", hostname);
					ob.put("type", sourceAsMap.get("type").toString());
					ob.put("type1", "<i class='fa fa-solid fa-expand'></i>");

//				ob.put("hostname", hostname);

					arr.put(ob);

				}

				// System.out.println("mssqllogdata1:::" + arr);

			}

			client.close();
		} catch (Exception e) {
			e.printStackTrace();
		}

		return arr;

	}

	public JSONArray Alerts_By_Name1(QueryFilters filter, ArrayList<Conditions> fieldFilters, Field_SET fieldofset)
			throws IOException {

		JSONArray arr = new JSONArray();
		String connection = ConnectionElastic.getConnection();

		String[] config = connection.split("~");
		String elasticsearchip = config[0];
		String elasticport = config[1];
		String requesttype = config[2];
//    String fieldname2 = fieldofset.getFieldname();
		String username = "elastic"; // Replace with your Elasticsearch username
		String password = "elastic"; // Replace with your Elasticsearch password

//	

		RestClientBuilder builder1 = RestClient
				.builder(new HttpHost(elasticsearchip, Integer.parseInt(elasticport), requesttype))
				.setHttpClientConfigCallback(httpClientBuilder -> {
					BasicCredentialsProvider credentialsProvider = new BasicCredentialsProvider();
					credentialsProvider.setCredentials(AuthScope.ANY,
							new UsernamePasswordCredentials(username, password));
					return httpClientBuilder.setDefaultCredentialsProvider(credentialsProvider);
				});
		RestHighLevelClient client = new RestHighLevelClient(builder1);
		try {
			// Build the range query
//			RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");

			// Build the match all query
			// BoolQueryBuilder boolQuery =
			// QueryBuilders.boolQuery().must(rangeQuery).must(QueryBuilders.matchAllQuery());
			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
//			TermsQueryBuilder termsQuery1 = QueryBuilders.termsQuery("host.hostname", DeviceType.list);

			BoolQueryBuilder boolQuery1 = QueryBuilders.boolQuery();
			searchSourceBuilder.query(boolQuery1);
//
//           // Create the terms aggregation
			TermsAggregationBuilder aggregation = AggregationBuilders.terms("kibana.alert.rule.name_group")
					.field("kibana.alert.rule.name").size(1000);

			// Add the aggregation to the search source builder
			searchSourceBuilder.aggregation(aggregation);

			// Create the search request
			SearchRequest searchRequest = new SearchRequest(".alerts-security.alerts-default");
			searchRequest.source(searchSourceBuilder);

			SearchResponse searchResponse = client.search(searchRequest, RequestOptions.DEFAULT);
			System.out.println("searchResponse" + searchResponse);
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
//					object.put("name", computerName);

					String str = computerName;

					StringBuilder sb = new StringBuilder();
					for (int i = 0; i < str.length(); i++) {

						if (i > 0 && (i % 40 == 0)) {
							sb.append("<br>");
						}

						sb.append(str.charAt(i));
					}

					str = sb.toString();
					System.out.println(str.length());
					System.out.println(str);

					System.out.println("insdie_forloop__result :: " + str);
					object.put("name", str);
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

			System.out.println("arr jsonData:" + arr);

			// System.out.println(" of sourceip :::");
			// System.out.println("arr of sourceip ::: " + arr);

		} catch (Exception e) {
			e.printStackTrace();
		}

		// System.out.println("in final_jarray method: " + final_jarray);
		return arr;

	}

	public JSONArray Rulelisting1(String rulename) {

		JSONArray arr2 = null;
		// System.out.println("inside viewAllEventListing4 methd::::::::::");
		JSONObject ob = null;
		JSONArray arr = null;
//    String topLogSoruce = null;
		String LogofSource = null;
		List<String> alleventdata = null;
		try {
			String connection = ConnectionElastic.getConnection();

			String[] config = connection.split("~");
			String elasticsearchip = config[0];
			String elasticport = config[1];
			String requesttype = config[2];
//        String fieldname2 = fieldofset.getFieldname();
			String username = "elastic"; // Replace with your Elasticsearch username
			String password = "elastic"; // Replace with your Elasticsearch password

//		

			RestClientBuilder builder1 = RestClient
					.builder(new HttpHost(elasticsearchip, Integer.parseInt(elasticport), requesttype))
					.setHttpClientConfigCallback(httpClientBuilder -> {
						BasicCredentialsProvider credentialsProvider = new BasicCredentialsProvider();
						credentialsProvider.setCredentials(AuthScope.ANY,
								new UsernamePasswordCredentials(username, password));
						return httpClientBuilder.setDefaultCredentialsProvider(credentialsProvider);
					});

			RestHighLevelClient client = new RestHighLevelClient(builder1);
			SearchRequest searchRequest = new SearchRequest(".alerts-security.alerts-default");

			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			alleventdata = new ArrayList<>();
//            SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			searchSourceBuilder.query(QueryBuilders.matchQuery("kibana.alert.rule.name", rulename));
			searchSourceBuilder.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));
//            searchSourceBuilder.trackTotalHits(true);
			searchSourceBuilder.from(0);
			searchSourceBuilder.size(1000);

			searchRequest.source(searchSourceBuilder);

			searchSourceBuilder.trackTotalHits(true);
			SearchResponse searchResponse = client.search(searchRequest, RequestOptions.DEFAULT);

			if (searchResponse.getHits().getTotalHits().value > 0) {

				SearchHit[] hits = searchResponse.getHits().getHits();

				for (SearchHit hit : hits) {

					alleventdata.add(hit.getSourceAsString());

				}
				LogofSource = alleventdata.toString();
				arr2 = new JSONArray(LogofSource);
				// System.out.println("viewAllEventListing42 data:"+arr2);

			}

			client.close();
		} catch (Exception e) {
			e.printStackTrace();
		}
		return arr2;
	}

	public JSONArray destinationipListing(String rulename) {

		JSONArray arr2 = null;
		// System.out.println("inside viewAllEventListing4 methd::::::::::");
		JSONObject ob = null;
		JSONArray arr = null;
//    String topLogSoruce = null;
		String LogofSource = null;
		List<String> alleventdata = null;
		try {
			String connection = ConnectionElastic.getConnection();

			String[] config = connection.split("~");
			String elasticsearchip = config[0];
			String elasticport = config[1];
			String requesttype = config[2];
//        String fieldname2 = fieldofset.getFieldname();
			String username = "elastic"; // Replace with your Elasticsearch username
			String password = "elastic"; // Replace with your Elasticsearch password

//		

			RestClientBuilder builder1 = RestClient
					.builder(new HttpHost(elasticsearchip, Integer.parseInt(elasticport), requesttype))
					.setHttpClientConfigCallback(httpClientBuilder -> {
						BasicCredentialsProvider credentialsProvider = new BasicCredentialsProvider();
						credentialsProvider.setCredentials(AuthScope.ANY,
								new UsernamePasswordCredentials(username, password));
						return httpClientBuilder.setDefaultCredentialsProvider(credentialsProvider);
					});

			RestHighLevelClient client = new RestHighLevelClient(builder1);
			SearchRequest searchRequest = new SearchRequest("winlogbeat-logdata2");

			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			alleventdata = new ArrayList<>();
//            SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			searchSourceBuilder.query(QueryBuilders.matchQuery("destination.ip", rulename));
			searchSourceBuilder.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));
//            searchSourceBuilder.trackTotalHits(true);
			searchSourceBuilder.from(0);
			searchSourceBuilder.size(100);

			searchRequest.source(searchSourceBuilder);

			searchSourceBuilder.trackTotalHits(true);
			SearchResponse searchResponse = client.search(searchRequest, RequestOptions.DEFAULT);

			if (searchResponse.getHits().getTotalHits().value > 0) {

				SearchHit[] hits = searchResponse.getHits().getHits();

				for (SearchHit hit : hits) {

					alleventdata.add(hit.getSourceAsString());

				}
				LogofSource = alleventdata.toString();
				arr2 = new JSONArray(LogofSource);
				// System.out.println("viewAllEventListing42 data:"+arr2);

			}

			client.close();
		} catch (Exception e) {
			e.printStackTrace();
		}
		return arr2;
	}

	public JSONArray hostListing(String rulename) {

		JSONArray arr2 = null;
		// System.out.println("inside viewAllEventListing4 methd::::::::::");
		JSONObject ob = null;
		JSONArray arr = null;
//    String topLogSoruce = null;
		String LogofSource = null;
		List<String> alleventdata = null;
		try {
			String connection = ConnectionElastic.getConnection();

			String[] config = connection.split("~");
			String elasticsearchip = config[0];
			String elasticport = config[1];
			String requesttype = config[2];
//        String fieldname2 = fieldofset.getFieldname();
			String username = "elastic"; // Replace with your Elasticsearch username
			String password = "elastic"; // Replace with your Elasticsearch password

//		

			RestClientBuilder builder1 = RestClient
					.builder(new HttpHost(elasticsearchip, Integer.parseInt(elasticport), requesttype))
					.setHttpClientConfigCallback(httpClientBuilder -> {
						BasicCredentialsProvider credentialsProvider = new BasicCredentialsProvider();
						credentialsProvider.setCredentials(AuthScope.ANY,
								new UsernamePasswordCredentials(username, password));
						return httpClientBuilder.setDefaultCredentialsProvider(credentialsProvider);
					});
			RestHighLevelClient client = new RestHighLevelClient(builder1);
			SearchRequest searchRequest = new SearchRequest("winlogbeat-logdata2");

			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			alleventdata = new ArrayList<>();
//            SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			searchSourceBuilder.query(QueryBuilders.matchQuery("winlog.computer_name.keyword", rulename));
			searchSourceBuilder.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));
//            searchSourceBuilder.trackTotalHits(true);
			searchSourceBuilder.from(0);
			searchSourceBuilder.size(100);

			searchRequest.source(searchSourceBuilder);

			searchSourceBuilder.trackTotalHits(true);
			SearchResponse searchResponse = client.search(searchRequest, RequestOptions.DEFAULT);

			if (searchResponse.getHits().getTotalHits().value > 0) {

				SearchHit[] hits = searchResponse.getHits().getHits();

				for (SearchHit hit : hits) {

					alleventdata.add(hit.getSourceAsString());

				}
				LogofSource = alleventdata.toString();
				arr2 = new JSONArray(LogofSource);
				// System.out.println("viewAllEventListing42 data:"+arr2);

			}

			client.close();
		} catch (Exception e) {
			e.printStackTrace();
		}
		return arr2;
	}

	public JSONArray sourceListing(String rulename) {

		JSONArray arr2 = null;
		// System.out.println("inside viewAllEventListing4 methd::::::::::");
		JSONObject ob = null;
		JSONArray arr = null;
//    String topLogSoruce = null;
		String LogofSource = null;
		List<String> alleventdata = null;
		try {
			String connection = ConnectionElastic.getConnection();

			String[] config = connection.split("~");
			String elasticsearchip = config[0];
			String elasticport = config[1];
			String requesttype = config[2];
//        String fieldname2 = fieldofset.getFieldname();
			String username = "elastic"; // Replace with your Elasticsearch username
			String password = "elastic"; // Replace with your Elasticsearch password

//		

			RestClientBuilder builder1 = RestClient
					.builder(new HttpHost(elasticsearchip, Integer.parseInt(elasticport), requesttype))
					.setHttpClientConfigCallback(httpClientBuilder -> {
						BasicCredentialsProvider credentialsProvider = new BasicCredentialsProvider();
						credentialsProvider.setCredentials(AuthScope.ANY,
								new UsernamePasswordCredentials(username, password));
						return httpClientBuilder.setDefaultCredentialsProvider(credentialsProvider);
					});

			RestHighLevelClient client = new RestHighLevelClient(builder1);
			SearchRequest searchRequest = new SearchRequest("winlogbeat-logdata2");

			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			alleventdata = new ArrayList<>();
//            SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			searchSourceBuilder.query(QueryBuilders.matchQuery("host.ip.keyword", rulename));
			searchSourceBuilder.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));
//            searchSourceBuilder.trackTotalHits(true);
			searchSourceBuilder.from(0);
			searchSourceBuilder.size(100);

			searchRequest.source(searchSourceBuilder);

			searchSourceBuilder.trackTotalHits(true);
			SearchResponse searchResponse = client.search(searchRequest, RequestOptions.DEFAULT);

			if (searchResponse.getHits().getTotalHits().value > 0) {

				SearchHit[] hits = searchResponse.getHits().getHits();

				for (SearchHit hit : hits) {

					alleventdata.add(hit.getSourceAsString());

				}
				LogofSource = alleventdata.toString();
				arr2 = new JSONArray(LogofSource);
				// System.out.println("viewAllEventListing42 data:"+arr2);

			}

			client.close();
		} catch (Exception e) {
			e.printStackTrace();
		}
		return arr2;
	}

// single index

//	public JSONArray TotalAlertSecurityCount(String timerange) {
//
//		JSONArray arr = null;
//		org.json.JSONObject ob = null;
//
//		List<String> alleventdata = null;
//		try {
//
//			SearchSourceBuilder sourceBuilder = new SearchSourceBuilder();
//			SearchSourceBuilder searchSourceBuilderBystatus = new SearchSourceBuilder();
//
//			SearchSourceBuilder searchSourceBuilderByAlert = new SearchSourceBuilder();
//			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();
//
//			boolQuery.must(QueryBuilders.matchAllQuery());
//
//			RangeQueryBuilder rangeQuery = null;
//			if (timerange.equals("Today")) {
//			    rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");
//			   // System.out.println("Today if"+rangeQuery);
//			} else if (timerange.contains("m")) {
//				rangeQuery = QueryBuilders.rangeQuery("@timestamp").gte("now-" + timerange + "/m").lt("now");
//				//System.out.println("rangeQuery >>distinctalert::"+rangeQuery);
//			} else if (timerange.contains("h")) {
//				rangeQuery = QueryBuilders.rangeQuery("@timestamp").gte("now-" + timerange + "/h").lt("now");
//				//System.out.println("rangeQuery >>distinctalert::"+rangeQuery);
//			} else if (timerange.contains("d")) {
//				rangeQuery = QueryBuilders.rangeQuery("@timestamp").gte("now-" + timerange + "/d").lt("now");
//				//System.out.println("rangeQuery >>distinctalert::"+rangeQuery);
//			} else if (timerange.contains("w")) {
//				rangeQuery = QueryBuilders.rangeQuery("@timestamp").gte("now-" + timerange + "/w").lt("now");
//				//System.out.println("rangeQuery >>distinctalert::"+rangeQuery);
//			} else if (timerange.contains("y")) {
//				rangeQuery = QueryBuilders.rangeQuery("@timestamp").gte("now-" + timerange + "/y").lt("now");
//				//System.out.println("rangeQuery >>distinctalert::"+rangeQuery);
//			}
//
//			BoolQueryBuilder boolQueryAlert = QueryBuilders.boolQuery();
//
//			boolQueryAlert.must(QueryBuilders.matchAllQuery());
//
//			boolQuery.must(rangeQuery);
//			boolQueryAlert.must(rangeQuery);
//			
//			searchSourceBuilderBystatus
//					.aggregation(AggregationBuilders.terms("distinct_values").field("kibana.alert.rule.name.keyword"));
//			searchSourceBuilderByAlert
//					.aggregation(AggregationBuilders.terms("distinct_values").field("kibana.alert.rule.name"));
//			searchSourceBuilderByAlert.query(boolQueryAlert);
//			searchSourceBuilderByAlert.sort("@timestamp", SortOrder.DESC);
//			searchSourceBuilderByAlert.size(200);
//
//			searchSourceBuilderByAlert.trackTotalHits(true);
//
//			
//			sourceBuilder.query(boolQuery);
//
//			searchSourceBuilderBystatus.query(boolQuery);
//
//			searchSourceBuilderBystatus.sort("@timestamp", SortOrder.DESC);
//			searchSourceBuilderBystatus.size(200);
//
//			searchSourceBuilderBystatus.trackTotalHits(true);
//			SearchResponse searchResponseByAlert = ElasticConnection.searchrequest(searchSourceBuilderByAlert,
//					ElasticConnection.ALERT_INDEX);
//			long sum = 0;
////			JSONObject object = new JSONObject();
//			arr = new JSONArray();
//			if (searchResponseByAlert != null) {
//
//				sum = searchResponseByAlert.getHits().getTotalHits().value;
//
//
//			}
//
//			JSONObject obj4 = new JSONObject();
//			Long s = sum;
//			obj4.put("Risk", s);
//			arr.put(obj4);
//
//
//		} catch (Exception e) {
//			e.printStackTrace();
//			// TODO: handle exception
//		}
//		ElasticConnection.closeconnection();
//		return arr;
//
//	}
//	

	// all index
//	public JSONArray TotalAlertSecurityCount(String timerange) {
//
//		JSONArray arr = null;
//		JSONObject ob = null;
//
//		List<String> alleventdata = null;
//		try {
//
//			SearchSourceBuilder sourceBuilder = new SearchSourceBuilder();
//			SearchSourceBuilder searchSourceBuilderBystatus = new SearchSourceBuilder();
//
//			SearchSourceBuilder searchSourceBuilderByAlert = new SearchSourceBuilder();
//			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();
//
//			boolQuery.must(QueryBuilders.matchAllQuery());
//
//			RangeQueryBuilder rangeQuery = null;
//			if (timerange.equals("Today")) {
//				rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");
//				// System.out.println("Today if"+rangeQuery);
//			} else if (timerange.contains("m")) {
//				rangeQuery = QueryBuilders.rangeQuery("@timestamp").gte("now-" + timerange + "/m").lt("now");
//				// System.out.println("rangeQuery >>distinctalert::"+rangeQuery);
//			} else if (timerange.contains("h")) {
//				rangeQuery = QueryBuilders.rangeQuery("@timestamp").gte("now-" + timerange + "/h").lt("now");
//				// System.out.println("rangeQuery >>distinctalert::"+rangeQuery);
//			} else if (timerange.contains("d")) {
//				rangeQuery = QueryBuilders.rangeQuery("@timestamp").gte("now-" + timerange + "/d").lt("now");
//				// System.out.println("rangeQuery >>distinctalert::"+rangeQuery);
//			} else if (timerange.contains("w")) {
//				rangeQuery = QueryBuilders.rangeQuery("@timestamp").gte("now-" + timerange + "/w").lt("now");
//				// System.out.println("rangeQuery >>distinctalert::"+rangeQuery);
//			} else if (timerange.contains("y")) {
//				rangeQuery = QueryBuilders.rangeQuery("@timestamp").gte("now-" + timerange + "/y").lt("now");
//				// System.out.println("rangeQuery >>distinctalert::"+rangeQuery);
//			}
//
//			BoolQueryBuilder boolQueryAlert = QueryBuilders.boolQuery();
//
//			boolQueryAlert.must(QueryBuilders.matchAllQuery());
//
//			boolQuery.must(rangeQuery);
//			boolQueryAlert.must(rangeQuery);
//
//			searchSourceBuilderBystatus
//					.aggregation(AggregationBuilders.terms("distinct_values").field("kibana.alert.rule.name.keyword"));
//			searchSourceBuilderByAlert
//					.aggregation(AggregationBuilders.terms("distinct_values").field("kibana.alert.rule.name"));
//
//			searchSourceBuilderByAlert.query(boolQueryAlert);
//			searchSourceBuilderByAlert.sort("@timestamp", SortOrder.DESC);
//			searchSourceBuilderByAlert.size(200);
//
//			searchSourceBuilderByAlert.trackTotalHits(true);
//
//			sourceBuilder.query(boolQuery);
//
//			searchSourceBuilderBystatus.query(boolQuery);
//
//			searchSourceBuilderBystatus.sort("@timestamp", SortOrder.DESC);
//			searchSourceBuilderBystatus.size(200);
//
//			searchSourceBuilderBystatus.trackTotalHits(true);
//
//			boolQuery.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));
//			searchSourceBuilderByAlert.query(boolQuery);
//			SearchResponse searchResponseByAlert = ElasticConnectionNew.searchrequest(searchSourceBuilderByAlert,
//					AppData.ALERT_INDEX);
//
//			long sum = 0;
////			JSONObject object = new JSONObject();
//			arr = new JSONArray();
//			if (searchResponseByAlert != null) {
//
//				sum = searchResponseByAlert.getHits().getTotalHits().value;
//
//			}
//
//			SearchResponse searchResponseByCustom = ElasticConnectionNew.searchrequest(searchSourceBuilderBystatus,
//
//					AppData.CUSTOM_ALERT_INDEX);
//			long Customsum = 0;
//
//			if (searchResponseByCustom != null) {
//
//				Customsum = searchResponseByCustom.getHits().getTotalHits().value;
//
//			}
//
//			SearchResponse searchResponseByEDR = ElasticConnectionNew.searchrequest(searchSourceBuilderBystatus,
//					AppData.EDR_INDEX);
//			long EDRsum = 0;
//
//			if (searchResponseByEDR != null) {
//
//				EDRsum = searchResponseByEDR.getHits().getTotalHits().value;
//			}
//
//			SearchResponse searchResponseByAntiApt = ElasticConnectionNew.searchrequest(searchSourceBuilderBystatus,
//					AppData.ANTIAPT_INDEX);
//			long AntiAptsum = 0;
//			if (searchResponseByAntiApt != null) {
//
//				AntiAptsum = searchResponseByAntiApt.getHits().getTotalHits().value;
//
//			}
//			JSONObject obj4 = new JSONObject();
//			Long s = sum + Customsum + EDRsum + AntiAptsum;
//			obj4.put("Risk", s);
//			arr.put(obj4);
//
//		} catch (Exception e) {
//			e.printStackTrace();
//			// TODO: handle exception
//		}
//		ElasticConnectionNew.closeconnection();
//		return arr;
//
//	}

	public JSONArray geteventAlertViewerData11_bk() {
		JSONArray arr = null;
		try {
			String connection = ConnectionElastic.getConnection();

			String[] config = connection.split("~");
			String elasticsearchip = config[0];
			String elasticport = config[1];
			String requesttype = config[2];
//        String fieldname2 = fieldofset.getFieldname();
			String username = "elastic"; // Replace with your Elasticsearch username
			String password = "elastic"; // Replace with your Elasticsearch password

//		

			RestClientBuilder builder1 = RestClient
					.builder(new HttpHost(elasticsearchip, Integer.parseInt(elasticport), requesttype))
					.setHttpClientConfigCallback(httpClientBuilder -> {
						BasicCredentialsProvider credentialsProvider = new BasicCredentialsProvider();
						credentialsProvider.setCredentials(AuthScope.ANY,
								new UsernamePasswordCredentials(username, password));
						return httpClientBuilder.setDefaultCredentialsProvider(credentialsProvider);
					});

			RestHighLevelClient client = new RestHighLevelClient(builder1);

			SearchSourceBuilder sourceBuilder = new SearchSourceBuilder();

			sourceBuilder.aggregation(AggregationBuilders.terms("distinct_values").field("kibana.alert.severity"));

			RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");

			// Build the match all query
			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery().must(rangeQuery);
			// .must(QueryBuilders.termsQuery("host.hostname", DeviceType.list));

			sourceBuilder.query(boolQuery);
//
//       // Create the terms aggregation
//			TermsAggregationBuilder aggregation = AggregationBuilders.terms("computer_name_group")
//					.field("kibana.alert.rule").size(1000);

			// Add the aggregation to the search source builder

			// Create the search request
			SearchRequest searchRequest = new SearchRequest(".alerts-security.alerts-default");
			searchRequest.source(sourceBuilder);
			SearchResponse searchResponse;

			searchResponse = client.search(searchRequest, RequestOptions.DEFAULT);
			arr = new JSONArray();

			// Get the terms aggregation result
			Terms distinctValues = searchResponse.getAggregations().get("distinct_values");

			// Iterate over the distinct values
			long sum = 0;
			arr = new JSONArray();
			for (Terms.Bucket bucket : distinctValues.getBuckets()) {
//				JSONObject ob = new org.json.JSONObject();
				sum += bucket.getDocCount();
				System.out.println("inside..........");
//	        	ob.put("distinct_values",sum);
//	            String distinctValue = ;
//	            long docCount = bucket.getDocCount();
//	            System.out.println("Distinct Value: " + distinctValue );

			}
			arr.put(sum);
			System.out.println("sum of count:::::" + sum);
//			if (searchResponse != null && searchResponse.getAggregations() != null) {
//
//				// Process the aggregation result
//				Terms computerNameTerms = searchResponse.getAggregations().get("computer_name_group");
//				for (Terms.Bucket bucket : computerNameTerms.getBuckets()) {
//					String computerName = bucket.getKeyAsString();
//					long eventCount = bucket.getDocCount();
//					JSONObject ob=new JSONObject();
//					ob.put("data", eventCount);
//					arr.put(eventCount);
//
//				}
//				// System.out.println("winlog:"+arr);
//			}

			System.out.println("json array:::::::::::::" + arr);

		} catch (Exception e) {
			e.printStackTrace();
		}

		return arr;
	}

	public JSONArray rulelisting(String destinationip) {

		// TODO Auto-generated method stub

		JSONArray arr = null;
//		JSONArray command1 = null;
//		List<String> alleventdata = null;
//		String LogofSource = null;
		try {
			String connection = ConnectionElastic.getConnection();

			String[] config = connection.split("~");
			String elasticsearchip = config[0];
			String elasticport = config[1];
			String requesttype = config[2];
//        String fieldname2 = fieldofset.getFieldname();
			String username = "elastic"; // Replace with your Elasticsearch username
			String password = "elastic"; // Replace with your Elasticsearch password

//		

			RestClientBuilder builder1 = RestClient
					.builder(new HttpHost(elasticsearchip, Integer.parseInt(elasticport), requesttype))
					.setHttpClientConfigCallback(httpClientBuilder -> {
						BasicCredentialsProvider credentialsProvider = new BasicCredentialsProvider();
						credentialsProvider.setCredentials(AuthScope.ANY,
								new UsernamePasswordCredentials(username, password));
						return httpClientBuilder.setDefaultCredentialsProvider(credentialsProvider);
					});
			RestHighLevelClient client = new RestHighLevelClient(builder1);

//			List<String> idsToInclude = null;
//			java.lang.String arrbranch = null;
//	System.out.println("list  of ruless" + val);
			String[] fieldsToFetch = { "kibana.alert.reason", "@timestamp", "kibana.alert.rule.name",
					"kibana.alert.severity", "kibana.alert.risk_score", "host.hostname" };

			SearchRequest searchRequest = new SearchRequest(".alerts-security.alerts-default");

			RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");

			// Build the match all query
			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery().must(rangeQuery).must(QueryBuilders.matchAllQuery())
					.must(QueryBuilders.matchQuery("kibana.alert.rule.name", destinationip));

			SearchSourceBuilder sourceBuilder = new SearchSourceBuilder().query(boolQuery);

			sourceBuilder.fetchSource(fieldsToFetch, null);

			searchRequest.source(sourceBuilder);
//			alleventdata = new ArrayList<>();

			SearchResponse searchResponse = client.search(searchRequest, RequestOptions.DEFAULT);
			SearchHits hits = searchResponse.getHits();
			JSONObject ob = null;
			arr = new JSONArray();
//			System.out.println(
//					"searchResponse.getHits().getTotalHits().value" + searchResponse.getHits().getTotalHits().value);
			if (searchResponse.getHits().getTotalHits().value > 0) {

				for (SearchHit hit : hits.getHits()) {

					ob = new JSONObject();
					String id = hit.getId(); // Get document ID
					ob.put("type1", "<i class='fa fa-solid fa-expand'></i>");

					Map<String, Object> sourceAsMap = hit.getSourceAsMap();
					ob.put("alertreason", sourceAsMap.get("kibana.alert.reason").toString());
					// ob.put("datetime", sourceAsMap.get("@timestamp").toString());
					String isoInstantString = sourceAsMap.get("@timestamp").toString(); // Example ISO Instant

					// Parse the ISO Instant string into an Instant object
					Instant instant = Instant.parse(isoInstantString);

					// Convert the Instant to the Indian timestamp format
					ZoneId indianTimeZone = ZoneId.of("Asia/Kolkata");
					ZonedDateTime indianTimestamp = instant.atZone(indianTimeZone);

					// Define the format for the Indian timestamp
					DateTimeFormatter indianTimestampFormat = DateTimeFormatter.ofPattern("dd-MM-yyyy HH:mm:ss.SSS");

					// Format the ZonedDateTime to the Indian timestamp format
					String indianTimestampString = indianTimestamp.format(indianTimestampFormat);

					System.out.println("Indian Timestamp: " + indianTimestampString);
					ob.put("datetime", indianTimestampString);
					ob.put("rulename", sourceAsMap.get("kibana.alert.rule.name").toString());
					ob.put("severity", sourceAsMap.get("kibana.alert.severity").toString());
					ob.put("id", id);

					ob.put("type", "alert");
					int objectrisk = (int) sourceAsMap.get("kibana.alert.risk_score");
					ob.put("risk", objectrisk);

					Map<Object, Object> object2 = (Map<Object, Object>) sourceAsMap.get("host");

					String hostname = (String) object2.get("hostname");
					ob.put("hostname", hostname);
					arr.put(ob);

				}
				System.out.println("json array" + arr);

//				SearchHit[] hits1 = searchResponse.getHits().getHits();
//
//				for (SearchHit hit : hits1) {
//
//					alleventdata.add(hit.getSourceAsString());
//
//				}
//				LogofSource = alleventdata.toString();
////			System.out.println("log source"+LogofSource);
//				arr = new JSONArray(LogofSource);
//			
			}
//			System.out.println("array"+arr);
			client.close();
		} catch (Exception e) {
			e.printStackTrace();
		}
		return arr;
//	
//		JSONArray arr=null;
//		return arr;

	}

	public JSONArray distinctalert() {

		JSONArray arr = null;
		org.json.JSONObject ob = null;

		List<String> alleventdata = null;
		try {

			String connection = ConnectionElastic.getConnection();

			String[] config = connection.split("~");
			String elasticsearchip = config[0];
			String elasticport = config[1];
			String requesttype = config[2];
//        String fieldname2 = fieldofset.getFieldname();
			String username = "elastic"; // Replace with your Elasticsearch username
			String password = "elastic"; // Replace with your Elasticsearch password

//		

			RestClientBuilder builder1 = RestClient
					.builder(new HttpHost(elasticsearchip, Integer.parseInt(elasticport), requesttype))
					.setHttpClientConfigCallback(httpClientBuilder -> {
						BasicCredentialsProvider credentialsProvider = new BasicCredentialsProvider();
						credentialsProvider.setCredentials(AuthScope.ANY,
								new UsernamePasswordCredentials(username, password));
						return httpClientBuilder.setDefaultCredentialsProvider(credentialsProvider);
					});

			RestHighLevelClient client = new RestHighLevelClient(builder1);

			// Create a search request
			SearchRequest searchRequest = new SearchRequest(".alerts-security.alerts-default");
			SearchSourceBuilder sourceBuilder = new SearchSourceBuilder();

			// Use a match_all query to retrieve all documents

			// Add a terms aggregation to find distinct values
			sourceBuilder.aggregation(AggregationBuilders.terms("distinct_values").field("kibana.alert.severity"));

//			RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");

			// Build the match all query
			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();

			sourceBuilder.query(boolQuery);

			searchRequest.source(sourceBuilder);

			// Execute the search request
			SearchResponse searchResponse = client.search(searchRequest, RequestOptions.DEFAULT);

			// Get the terms aggregation result
			Terms distinctValues = searchResponse.getAggregations().get("distinct_values");

			// Iterate over the distinct values
			long sum = 0;
			arr = new JSONArray();
			for (Terms.Bucket bucket : distinctValues.getBuckets()) {
				ob = new org.json.JSONObject();
				sum += bucket.getDocCount();
				System.out.println("inside..........");
//	        	ob.put("distinct_values",sum);
//	            String distinctValue = ;
//	            long docCount = bucket.getDocCount();
//	            System.out.println("Distinct Value: " + distinctValue );

			}
			arr.put(sum);
			System.out.println("sum of count:::::" + sum);
			// Close the Elasticsearch client when done
			client.close();

		} catch (Exception e) {
			// TODO: handle exception
		}
		return arr;

	}

//	public JSONObject getOpenCloseCounts(String timerange) {
//	    JSONObject counts = new JSONObject();
//
//	    try {
//	        SearchSourceBuilder searchSourceBuilderByOpenStatus = new SearchSourceBuilder();
//	        SearchSourceBuilder searchSourceBuilderByClosedStatus = new SearchSourceBuilder();
//	        BoolQueryBuilder boolQueryOpen = QueryBuilders.boolQuery();
//	        BoolQueryBuilder boolQueryClosed = QueryBuilders.boolQuery();
//
//	        // Aggregation for open status
//	        TermsQueryBuilder termsQueryOpen = QueryBuilders.termsQuery("kibana.alert.workflow_status", "open");
//	        searchSourceBuilderByOpenStatus.aggregation(AggregationBuilders.terms("distinct_values_open")
//	                .field("kibana.alert.severity"));
//	        searchSourceBuilderByOpenStatus.query(boolQueryOpen.must(termsQueryOpen));
//
//	        // Aggregation for closed status
//	        TermsQueryBuilder termsQueryClosed = QueryBuilders.termsQuery("kibana.alert.workflow_status", "closed");
//	        searchSourceBuilderByClosedStatus.aggregation(AggregationBuilders.terms("distinct_values_closed")
//	                .field("kibana.alert.severity"));
//	        searchSourceBuilderByClosedStatus.query(boolQueryClosed.must(termsQueryClosed));
//
//	        // Apply the RangeQueryBuilder to filter by timestamp within a specified date range
//	        RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");
//	        boolQueryOpen.must(rangeQuery);
//	        boolQueryClosed.must(rangeQuery);
//
//	        searchSourceBuilderByOpenStatus.sort("@timestamp", SortOrder.DESC);
//	        searchSourceBuilderByOpenStatus.size(200);
//
//	        searchSourceBuilderByClosedStatus.sort("@timestamp", SortOrder.DESC);
//	        searchSourceBuilderByClosedStatus.size(200);
//
//	        searchSourceBuilderByOpenStatus.trackTotalHits(true);
//	        searchSourceBuilderByClosedStatus.trackTotalHits(true);
//
//	        SearchResponse searchResponseByOpenStatus = ElasticConnection.searchrequest(searchSourceBuilderByOpenStatus,
//	                ElasticConnection.ALERT_INDEX);
//	        SearchResponse searchResponseByClosedStatus = ElasticConnection.searchrequest(searchSourceBuilderByClosedStatus,
//	                ElasticConnection.ALERT_INDEX);
//
//	        // Get aggregations for open and closed statuses
//	        Terms distinctValuesOpen = searchResponseByOpenStatus.getAggregations().get("distinct_values_open");
//	        Terms distinctValuesClosed = searchResponseByClosedStatus.getAggregations().get("distinct_values_closed");
//
//	        // Calculate counts for open status
//	        long openSum = distinctValuesOpen.getBuckets().stream().mapToLong(Terms.Bucket::getDocCount).sum();
//
//	        // Calculate counts for closed status
//	        long closedSum = distinctValuesClosed.getBuckets().stream().mapToLong(Terms.Bucket::getDocCount).sum();
//
//	        counts.put("open", openSum);
//	        counts.put("closed", closedSum);
//
//	        System.out.println("Open status count: " + openSum);
//	        System.out.println("Closed status count: " + closedSum);
//
//	        // Your remaining code...
//
//	    } catch (Exception e) {
//	        e.printStackTrace();
//	    } finally {
//	        ElasticConnection.closeconnection();
//	    }
//
//	    return counts;
//	}

//	public JSONArray getListofalertsbystatus(String timerange) {
//	    JSONArray arr = new JSONArray();
//
//	    try {
//	        SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
//	        RangeQueryBuilder rangeQuery = ElasticConnection.createRangeQuery(timerange);
//	        searchSourceBuilder.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));
//	        BoolQueryBuilder boolQuery = QueryBuilders.boolQuery().must(rangeQuery);
//	        searchSourceBuilder.query(boolQuery);
//
//	        // Use filters to count open and closed alerts
//	        FilterAggregationBuilder openTermsAggregation = AggregationBuilders.filter("open_filter",
//	                QueryBuilders.termQuery("kibana.alert.workflow_status.keyword", "open"));
//	        FilterAggregationBuilder closedTermsAggregation = AggregationBuilders.filter("closed_filter",
//	                QueryBuilders.termQuery("kibana.alert.workflow_status.keyword", "closed"));
//
//	        searchSourceBuilder.aggregation(openTermsAggregation);
//	        searchSourceBuilder.aggregation(closedTermsAggregation);
//
//	        String[] indices = ElasticConnection.indexExistNames();
//	        for (String index : indices) {
//	            SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder, index);
//
//	            if (searchResponse != null && searchResponse.getAggregations() != null) {
//	                // Process the aggregation result for open and closed alerts
//	                InternalFilter openAlertTerms = searchResponse.getAggregations().get("open_filter");
//	                InternalFilter closedAlertTerms = searchResponse.getAggregations().get("closed_filter");
//
//	                long openCount = openAlertTerms.getDocCount();
//	                long closedCount = closedAlertTerms.getDocCount();
//
//	                // Create JSON object for counts
//	                JSONObject countsObject = new JSONObject();
//	                countsObject.put("openCount", openCount);
//	                countsObject.put("closedCount", closedCount);
//
//	                arr.put(countsObject);
//	            }
//	        }
//	    } catch (Exception e) {
//	        e.printStackTrace();
//	        System.out.println("Error retrieving alerts: " + e.getMessage());
//	    } finally {
//	        ElasticConnection.closeconnection();
//	    }
//
//	    return arr;
//	}
//

//	public JSONObject getOpenCloseCounts(String timerange) {
//		JSONObject result = new JSONObject();
//
//		long openAlertIndex = 0, openCustomIndex = 0, openANTIAPT = 0, openEDR = 0;
//		long closedAlertIndex = 0, closedCustomIndex = 0, closedANTIAPT = 0, closedEDR = 0;
//
//		try {
//			SearchSourceBuilder searchSourceBuilderByStatus = new SearchSourceBuilder();
//			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();
//
//			TermsQueryBuilder termsQueryOpen = QueryBuilders.termsQuery("kibana.alert.workflow_status", "open");
//			TermsQueryBuilder termsQueryClosed = QueryBuilders.termsQuery("kibana.alert.workflow_status", "closed");
//
//			searchSourceBuilderByStatus
//					.aggregation(AggregationBuilders.filter("open_filter", termsQueryOpen).subAggregation(
//							AggregationBuilders.terms("open_values").field("kibana.alert.workflow_status")))
//					.aggregation(AggregationBuilders.filter("closed_filter", termsQueryClosed).subAggregation(
//							AggregationBuilders.terms("closed_values").field("kibana.alert.workflow_status")));
//
//			RangeQueryBuilder rangeQuery = null;
//			if (timerange.equals("Today")) {
//				rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");
//			} else if (timerange.contains("m")) {
//				rangeQuery = QueryBuilders.rangeQuery("@timestamp").gte("now-" + timerange + "/m").lt("now");
//			} else if (timerange.contains("h")) {
//				rangeQuery = QueryBuilders.rangeQuery("@timestamp").gte("now-" + timerange + "/h").lt("now");
//			} else if (timerange.contains("d")) {
//				rangeQuery = QueryBuilders.rangeQuery("@timestamp").gte("now-" + timerange + "/d").lt("now");
//			} else if (timerange.contains("w")) {
//				rangeQuery = QueryBuilders.rangeQuery("@timestamp").gte("now-" + timerange + "/w").lt("now");
//			} else if (timerange.contains("y")) {
//				rangeQuery = QueryBuilders.rangeQuery("@timestamp").gte("now-" + timerange + "/y").lt("now");
//			}
//
//			boolQuery.must(rangeQuery);
//			searchSourceBuilderByStatus.query(boolQuery);
//
//			searchSourceBuilderByStatus.sort("@timestamp", SortOrder.DESC);
//			searchSourceBuilderByStatus.size(2000);
//			searchSourceBuilderByStatus.trackTotalHits(true);
//
//			boolQuery.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));
//			searchSourceBuilderByStatus.query(boolQuery);
//
//			SearchResponse searchResponseByStatus = ElasticConnectionNew.searchrequest(searchSourceBuilderByStatus,
//					AppData.ALERT_INDEX);
//
//			// Process open counts
//			Filter openFilterAlert = searchResponseByStatus.getAggregations().get("open_filter");
//			Terms openValuesAlert = openFilterAlert.getAggregations().get("open_values");
//
//			// long openAlertIndex = 0;
//			for (Terms.Bucket bucket : openValuesAlert.getBuckets()) {
//				openAlertIndex += bucket.getDocCount();
//			}
//			result.put("openAlertIndex", openAlertIndex);
//
//			// Process closed counts
//			Filter closedFilterAlert = searchResponseByStatus.getAggregations().get("closed_filter");
//			Terms closedValuesAlert = closedFilterAlert.getAggregations().get("closed_values");
//
//			// long closedAlertIndex = 0;
//			for (Terms.Bucket bucket : closedValuesAlert.getBuckets()) {
//				closedAlertIndex += bucket.getDocCount();
//			}
//			result.put("closedAlertIndex", closedAlertIndex);
//
//			SearchResponse searchResponseByStatusCustom = ElasticConnectionNew.searchrequest(searchSourceBuilderByStatus,
//					AppData.CUSTOM_ALERT_INDEX);
//			// Process open counts
//			if (searchResponseByStatusCustom != null) {
//				Filter openFilterCustom = searchResponseByStatusCustom.getAggregations().get("open_filter");
//				Terms openValuesCustom = openFilterCustom.getAggregations().get("open_values");
//
//				// long openCustomIndex = 0;
//				for (Terms.Bucket bucket : openValuesCustom.getBuckets()) {
//					openCustomIndex += bucket.getDocCount();
//				}
//				result.put("openCustomIndex", openCustomIndex);
//
//				// Process closed counts
//				Filter closedFilterCustom = searchResponseByStatusCustom.getAggregations().get("closed_filter");
//				Terms closedValuesCustom = closedFilterCustom.getAggregations().get("closed_values");
//
//				// long closedCustomIndex = 0;
//				for (Terms.Bucket bucket : closedValuesCustom.getBuckets()) {
//					closedCustomIndex += bucket.getDocCount();
//				}
//				result.put("closedCustomIndex", closedCustomIndex);
//			} else {
//
//			}
//
//			SearchResponse searchResponseByStatusANTIAPT = ElasticConnectionNew.searchrequest(searchSourceBuilderByStatus,
//					AppData.ANTIAPT_INDEX);
//			// Process open counts
//			if (searchResponseByStatusANTIAPT != null) {
//				Filter openFilterANTIAPT = searchResponseByStatusANTIAPT.getAggregations().get("open_filter");
//				Terms openValuesANTIAPT = openFilterANTIAPT.getAggregations().get("open_values");
//
//				// long openANTIAPT = 0;
//				for (Terms.Bucket bucket : openValuesANTIAPT.getBuckets()) {
//					openANTIAPT += bucket.getDocCount();
//				}
//				result.put("openANTIAPT", openANTIAPT);
//
//				// Process closed counts
//				Filter closedFilterANTIAPT = searchResponseByStatusANTIAPT.getAggregations().get("closed_filter");
//				Terms closedValuesANTIAPT = closedFilterANTIAPT.getAggregations().get("closed_values");
//
//				// long closedANTIAPT = 0;
//				for (Terms.Bucket bucket : closedValuesANTIAPT.getBuckets()) {
//					closedANTIAPT += bucket.getDocCount();
//				}
//				result.put("closedANTIAPT", closedANTIAPT);
//			} else {
//
//			}
//
//			SearchResponse searchResponseByStatusEDR = ElasticConnectionNew.searchrequest(searchSourceBuilderByStatus,
//					AppData.EDR_INDEX);
//
//			// Process open counts for EDR
//			if (searchResponseByStatusEDR != null) {
//				Filter openFilterEDR = searchResponseByStatusEDR.getAggregations().get("open_filter");
//				Terms openValuesEDR = openFilterEDR.getAggregations().get("open_values");
//
//				// long openEDR = 0;
//				for (Terms.Bucket bucket : openValuesEDR.getBuckets()) {
//					openEDR += bucket.getDocCount();
//				}
//				result.put("openEDR", openEDR);
//
//				// Process closed counts for EDR
//				Filter closedFilterEDR = searchResponseByStatusEDR.getAggregations().get("closed_filter");
//				Terms closedValuesEDR = closedFilterEDR.getAggregations().get("closed_values");
//
//				// long closedEDR = 0;
//				for (Terms.Bucket bucket : closedValuesEDR.getBuckets()) {
//					closedEDR += bucket.getDocCount();
//				}
//				result.put("closedEDR", closedEDR);
//			} else {
//
//			}
//
//			result.put("OpenCount", openAlertIndex + openCustomIndex + openANTIAPT + openEDR);
//			result.put("ClosedCount", closedAlertIndex + closedCustomIndex + closedANTIAPT + closedEDR);
//
//			System.out.println("Open Alert Index Count: " + openAlertIndex);
//			System.out.println("Closed Alert Index Count: " + closedAlertIndex);
//			System.out.println("Open Custom Index Count: " + openCustomIndex);
//			System.out.println("Closed Custom Index Count: " + closedCustomIndex);
//			System.out.println("Open ANTIAPT Index Count: " + openANTIAPT);
//			System.out.println("Closed ANTIAPT Index Count: " + openANTIAPT);
//			System.out.println("Open EDR Index Count: " + openEDR);
//			System.out.println("Closed EDR Index Count: " + closedEDR);
//			System.out.println("Total Open Count: " + result.get("OpenCount"));
//			System.out.println("Total Closed Count: " + result.get("ClosedCount"));
//
//		} catch (Exception e) {
//			// Handle exception
//			System.err.println("Error in getOpenCloseCounts: " + e.getMessage());
//			e.printStackTrace();
//		} finally {
//			ElasticConnectionNew.closeconnection();
//		}
//
//		return result;
//	}

	public JSONArray rulelistingRulename(String ruleName) {
		JSONArray arr = new JSONArray();

		// System.out.println("Rule Name" + ruleName);
//		String[] indices = { AppData.ALERT_INDEX, AppData.CUSTOM_ALERT_INDEX, AppData.EDR_INDEX,
//				AppData.ANTIAPT_INDEX };
		String[] indices = ElasticConnectionNew.indexExistNames();

		for (String index : indices) {
			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();
			RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");
			boolQuery.must(rangeQuery);

			if (index.equalsIgnoreCase(ElasticConnectionNew.ALERT_INDEX)) {
				// System.out.println("inside ::::::::::::alert index");
				boolQuery.must(QueryBuilders.termsQuery("kibana.alert.rule.name", ruleName));
				boolQuery.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));
			} else {
				// System.out.println("alert not index");
				boolQuery.must(QueryBuilders.termsQuery("kibana.alert.rule.name", ruleName));
			}

			searchSourceBuilder.sort("@timestamp", SortOrder.DESC);
			searchSourceBuilder.size(200);
			searchSourceBuilder.query(boolQuery);

			try {
				SearchResponse searchResponse = ElasticConnectionNew.searchrequest(searchSourceBuilder, index);
				// System.out.println("searchResponse in " +
				// searchResponse.getHits().getTotalHits().value);

				if (searchResponse.getHits().getTotalHits().value > 0) {
					SearchHits hits = searchResponse.getHits();
					for (SearchHit hit : hits.getHits()) {
						JSONObject ob = new JSONObject();
						String id = hit.getId();

						ob.put("Type1",
								"<a href='#' data-toggle='modal' data-target='#actionTakenModel'onclick='myFunction1(\""
										+ id + "\")'><i class='fa fa-solid fa-expand'></i></a>");

						Map<String, Object> sourceAsMap = hit.getSourceAsMap();
						// ob.put("alertreason", sourceAsMap.get("kibana.alert.reason").toString());
						ob.put("alertreason", sourceAsMap.get("kibana.alert.reason").toString().replaceAll("\\s+", " ")
								.replaceAll("(.{100})", "$1\n"));
						String isoInstantString = sourceAsMap.get("@timestamp").toString();
//						Instant instant = Instant.parse(isoInstantString);
//						ZoneId indianTimeZone = ZoneId.of("Asia/Kolkata");
//						ZonedDateTime indianTimestamp = instant.atZone(indianTimeZone);
//						DateTimeFormatter indianTimestampFormat = DateTimeFormatter
//								.ofPattern("dd-MM-yyyy HH:mm:ss.SSS");
//						String indianTimestampString = indianTimestamp.format(indianTimestampFormat);

						OffsetDateTime offsetDateTime = OffsetDateTime.parse(isoInstantString);

						// Convert to Indian timezone
						ZonedDateTime indianTimestamp = offsetDateTime.atZoneSameInstant(ZoneId.of("Asia/Kolkata"));

						// Define the format for the Indian timestamp
						DateTimeFormatter indianTimestampFormat = DateTimeFormatter
								.ofPattern("dd-MM-yyyy HH:mm:ss.SSS");

						// Format the ZonedDateTime to the Indian timestamp format
						String indianTimestampString = indianTimestamp.format(indianTimestampFormat);

						// Use 'indianTimestampString' as needed
						// System.out.println("Indian Timestamp: " + indianTimestampString);

						ob.put("DateTime", indianTimestampString);
						ob.put("rulename", sourceAsMap.get("kibana.alert.rule.name").toString());
						ob.put("id", id);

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

						if (sourceAsMap.containsKey("message")) {
							ob.put("Message", sourceAsMap.get("message").toString().replaceAll("\\s+", " ")
									.replaceAll("(.{100})", "$1\n"));
						}

//						else {
//							ob.put("Message", "NA");
//						}

						if (!sourceAsMap.containsKey("message")) {
							if (sourceAsMap.containsKey("event.original")) {
								ob.put("Message", sourceAsMap.get("event.original").toString().replaceAll("\\s+", " ")
										.replaceAll("(.{100})", "$1\n"));
							}

							else {
								ob.put("Message", "NA");
							}
//							ob.put("Message", sourceAsMap.get("message").toString().replaceAll("\\s+", " ")
//									.replaceAll("(.{100})", "$1\n"));
						}
						if (sourceAsMap.get("kibana.alert.rule.severity").toString().equalsIgnoreCase("low")) {

							ob.put("Severity",
									"<font color='#607d3b;'>"
											+ capitalizeFirstLetter(
													sourceAsMap.get("kibana.alert.rule.severity").toString())
											+ "</font>");

						} else if (sourceAsMap.get("kibana.alert.rule.severity").toString()
								.equalsIgnoreCase("medium")) {
							ob.put("Severity",
									"<font color='#ffb216'>"
											+ capitalizeFirstLetter(
													sourceAsMap.get("kibana.alert.rule.severity").toString())
											+ "</font>");

//	    						object.put("rulename","<font color='#ffb216' onclick='viewrulename(\"" + computerName+ "\")'>"+ capitalizeFirstLetter(computerName)+ "</font>");
						}

						else if (sourceAsMap.get("kibana.alert.rule.severity").toString().equalsIgnoreCase("high")) {
							ob.put("Severity",
									"<font color='#f38701;'>"
											+ capitalizeFirstLetter(
													sourceAsMap.get("kibana.alert.rule.severity").toString())
											+ "</font>");

//	    					
//	    					
						}

						else if (sourceAsMap.get("kibana.alert.rule.severity").toString()
								.equalsIgnoreCase("critical")) {
							ob.put("Severity",
									"<font color='#a73333;'>"
											+ capitalizeFirstLetter(
													sourceAsMap.get("kibana.alert.rule.severity").toString())
											+ "</font>");

//	    					
						}

						arr.put(ob);
					}
				}
			} catch (Exception e) {
				e.printStackTrace();

			}
		}

		// System.out.println("Array of onclick:" + arr.toString());
		return arr;
	}

	public static String capitalizeFirstLetter(String input) {
		if (input == null || input.isEmpty()) {
			return input;
		}
		return input.substring(0, 1).toUpperCase() + input.substring(1);
	}

	public int checkElasticConnection(String elasticsearchIp, String elasticPort, String username, String password) {
		RestHighLevelClient client = null;

		try {
			RestClientBuilder builder = RestClient
					.builder(new HttpHost(elasticsearchIp, Integer.parseInt(elasticPort), "http"))
					.setHttpClientConfigCallback(httpClientBuilder -> {
						BasicCredentialsProvider credentialsProvider = new BasicCredentialsProvider();
						credentialsProvider.setCredentials(AuthScope.ANY,
								new UsernamePasswordCredentials(username, password));
						return httpClientBuilder.setDefaultCredentialsProvider(credentialsProvider);
					}).setRequestConfigCallback(requestConfigBuilder -> {
						// Set the socket timeout to 60 seconds (60000 milliseconds)
						return requestConfigBuilder.setSocketTimeout(60000);
					});
			client = new RestHighLevelClient(builder);

			// Perform a simple operation to verify the connection (you can customize this
			// based on your needs)
			boolean isConnected = client.ping(RequestOptions.DEFAULT);

			if (isConnected) {
				// Connection successful
				System.out.println("Connected to Elastic database");
				return 1;
			} else {
				// Connection failed
				System.out.println("Failed to connect to Elastic database");
				return 0;
			}

		} catch (Exception e) {
			// Connection failed
			e.printStackTrace();
			System.out.println("Failed to connect to Elastic database");
			return 0;

		} finally {
			// Close the connection in any case
			if (client != null) {
				try {
					client.close();
				} catch (Exception e) {
					e.printStackTrace();
				}
			}
		}
	}

//	public JSONArray viewallhost(String timerange) {
//		System.out.println("inside viewallhost::::::::::::::::::::::::::::::::");
//		Map<String, Long> hostIpCountMap = new HashMap<>();
//		JSONArray hostIpCount = new JSONArray();
//		List<String> list = DeviceType.list;
//		HashMap<String, String> hmip = DeviceType.hmip;
//		System.out.println("hashmap of ips:::::::" + hmip);
//		String deviceType = "";
//
//		try {
//			System.out.println("inside viewallhost try");
//
//			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
//			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();
//			RangeQueryBuilder rangeQuery = ElasticConnectionNew.createRangeQuery(timerange);
//			boolQuery.must(rangeQuery);
//			searchSourceBuilder.query(boolQuery);
//			searchSourceBuilder.sort("@timestamp", SortOrder.DESC);
//
//			// Define the composite aggregation
//			CompositeAggregationBuilder compositeAgg = AggregationBuilders
//					.composite("ip_counts", Arrays.asList(new TermsValuesSourceBuilder("hostIp").field("host.ip")))
//					.size(10000);
//
//			searchSourceBuilder.aggregation(compositeAgg);
//			searchSourceBuilder.size(0); // We don't need the hits, only the aggregation results
//
//			Map<String, Object> afterKey = null;
//
//			while (true) {
//
//				if (afterKey != null) {
//					compositeAgg.aggregateAfter(afterKey);
//				}
//
//				SearchResponse searchResponse = ElasticConnectionNew.searchrequest(searchSourceBuilder);
//				System.out.println("searchResponse of viewallhost::: " + searchResponse);
//				CompositeAggregation compositeAggregation = searchResponse.getAggregations().get("ip_counts");
//				List<? extends CompositeAggregation.Bucket> buckets = compositeAggregation.getBuckets();
//
//				if (buckets.isEmpty()) {
//					System.out.println("buckets.isEmpty():" + buckets.isEmpty());
//					break;
//				}
//
//				for (CompositeAggregation.Bucket bucket : buckets) {
//
//					System.out.println("inside viewallhost CompositeAggregation loop");
//					// Assuming the bucket key is of type Map<String, Object> for composite
//					// aggregation
//					Map<String, Object> key = bucket.getKey();
//					String hostIp = (String) key.get("hostIp");
//					System.out.println("hostIP value::" + hostIp);
//					long count = bucket.getDocCount();
//
//					InetAddress address = InetAddress.getByName(hostIp);
//					if (address instanceof Inet4Address) {
//						System.out.println("inside viewallhost CompositeAggregation loop");
//						System.out
//								.println("!hostIpCountMap.containsKey(hostIp):" + !hostIpCountMap.containsKey(hostIp));
//
//						if (!hostIpCountMap.containsKey(hostIp)) {
//							if (hmip.containsKey(hostIp)) {
//								deviceType = hmip.get(hostIp);
//								System.out.println("deviceType != null:" + deviceType != null);
//
//								if (deviceType != null) {
//									hostIpCountMap.put(hostIp, count);
//								}
//							}
//						}
//					}
//				}
//
//				afterKey = compositeAggregation.afterKey();
//			}
//
//			System.out.println("fianl hostIp hashmap:" + hostIpCountMap);
//
//		} catch (Exception e) {
//			System.out.println("inside viewallhost catch" + e);
//			e.printStackTrace();
//			System.err.println("Error connecting to Elasticsearch: " + e.getMessage());
//		} finally {
//			ElasticConnectionNew.closeconnection();
//		}
//
//		Map<String, Long> sortedHostIpCountMap = hostIpCountMap.entrySet().stream()
//				.sorted(Map.Entry.<String, Long>comparingByValue().reversed()).limit(10)
//				.collect(Collectors.toMap(Map.Entry::getKey, Map.Entry::getValue, (e1, e2) -> e1, LinkedHashMap::new));
//
//		System.out.println("sortedHostIpCountMap device:" + sortedHostIpCountMap);
//
//		for (Map.Entry<String, Long> entry : sortedHostIpCountMap.entrySet()) {
//			String hostIp = entry.getKey();
//			long count = entry.getValue();
//
//			if (count > 0) {
//				JSONObject obj = new JSONObject();
//				obj.put("y", count);
//				obj.put("onclick",
//						"<a href='#' style='color:white;' onclick='viewhostip(\"" + hostIp + "\")'>" + hostIp + "</a>");
//				hostIpCount.put(obj);
//			}
//		}
//
//		System.out.println("Top 10 host ips::::::::::::::" + hostIpCount);
//
//		return hostIpCount;
//	}

	public JSONArray getipListing(String ip) {
		JSONArray arr = new JSONArray();
		try {

			// Create a search source builder
			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();

			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();

			// Add a "must" clause to match the host using a wildcard pattern on all fields
			// boolQuery.must(QueryBuilders.queryStringQuery("*" + ip + "*"));
			TermsQueryBuilder termsQuery1 = QueryBuilders.termsQuery("host.ip", ip);
			// Apply the RangeQueryBuilder to filter by timestamp within a specified date
			// range
			RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");
			boolQuery.must(rangeQuery);
			boolQuery.must(termsQuery1);
			searchSourceBuilder.query(boolQuery);

			searchSourceBuilder.sort("@timestamp", SortOrder.DESC);
			searchSourceBuilder.size(200);

			// Execute the search request
			SearchResponse searchResponse = ElasticConnectionNew.searchrequest(searchSourceBuilder);
			for (SearchHit hit : searchResponse.getHits().getHits()) {
				// Access and process each document
				// String documentSource = hit.getSourceAsString();
				String id = hit.getId();
				Map<String, Object> sourceAsMap = hit.getSourceAsMap();
				String isoInstantString = sourceAsMap.get("@timestamp").toString(); // Example ISO Instant

				// Parse the ISO Instant string into an Instant object
				Instant instant = Instant.parse(isoInstantString);

				// Convert the Instant to the Indian timestamp format
				ZoneId indianTimeZone = ZoneId.of("Asia/Kolkata");
				ZonedDateTime indianTimestamp = instant.atZone(indianTimeZone);

				// Define the format for the Indian timestamp
				DateTimeFormatter indianTimestampFormat = DateTimeFormatter.ofPattern("dd-MM-yyyy HH:mm:ss.SSS");

				// Format the ZonedDateTime to the Indian timestamp format
				String indianTimestampString = indianTimestamp.format(indianTimestampFormat);

				// System.out.println(flattenedObject.toString(4));
				if (sourceAsMap.get("message") != null) {

					JSONObject obj = new JSONObject();
					// obj.put("Message", sourceAsMap.get("message").toString());
					obj.put("Message", sourceAsMap.get("message").toString().replaceAll("\\s+", " ")
							.replaceAll("(.{100})", "$1\n"));
					obj.put("DateTime", indianTimestampString);
					obj.put("Type1",
							"<a href='#' data-toggle='modal' data-target='#actionTakenModel'onclick='myFunction(\"" + id
									+ "\")'><i class='fa fa-solid fa-expand'></i></a>");
					// obj.put("type1", "<a style='cursor:pointer;color:green'
					// onclick="myFunction('" + data[i]['id']+ \"','\" + data[i]['type']+
					// \"')\\\">\" + data[i]['type1'] + \"</a>\"<i class='fa fa-solid
					// fa-expand'></i>");
					// flattenField(obj, sourceAsMap, "agent");

					if (sourceAsMap.containsKey("event")) {
						Map<Object, Object> object4 = (Map<Object, Object>) sourceAsMap.get("event");
						if (object4.containsKey("action")) {
							// System.out.println(" event.action is present in the HashMap.");
							String capitalizedString = "";
							if (object4.get("action").toString() == null) {
								capitalizedString = "NA";
							} else {
								if (object4.get("action").toString().contains("(")) {

									capitalizedString = object4.get("action").toString().substring(0,
											object4.get("action").toString().indexOf("("));

								} else {
									capitalizedString = capitalizeFirstLetter(object4.get("action").toString());
								}
							}
							obj.put("Action", capitalizedString);
						} else {
							// System.out.println( "event.action is not present in the HashMap.");
							obj.put("Action", "NA");
						}
					} else {
						// System.out.println( "event.action is not present in the HashMap.");
						obj.put("Action", "NA");
					}

					arr.put(obj);
				}
			}
			// Process the searchResponse here and add results to the JSONArray "arr"

		} catch (Exception e) {
			e.printStackTrace();
			// System.err.println("Error connecting to Elasticsearch: " + e.getMessage());
		}
		ElasticConnectionNew.closeconnection();
		return arr;
	}

	public JSONArray getFieldName() {
		// System.out.println(host);
		JSONArray jsonArray = new JSONArray();

		List<String> hostnames = DeviceType.list;
		HashSet<String> uniqueJsonStrings = new HashSet<>();

		try {
			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();
			RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");
			boolQuery.must(rangeQuery);
			searchSourceBuilder.query(boolQuery);
			searchSourceBuilder.sort("@timestamp", SortOrder.DESC);
			searchSourceBuilder.size(2000);
			
			// Execute the search request
			SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder);

			SearchHits hits = searchResponse.getHits();
			for (SearchHit hit : hits.getHits()) {
				Map<String, Object> sourceAsMap = hit.getSourceAsMap();
                 //System.out.println("sourceAsMap:"+sourceAsMap);
				// Traverse the document structure to add field names to a JSONObject with dots
				JSONObject jsonObject = new JSONObject();
				traverseFields(jsonObject, "", sourceAsMap);

				// Add the JSONObject to the JSONArray
				String jsonStr = jsonObject.toString();

				// Check if the string representation already exists in the HashSet
				if (!uniqueJsonStrings.contains(jsonStr)) {
					uniqueJsonStrings.add(jsonStr);

					// Add the JSONObject to the JSONArray
					jsonArray.put(jsonObject);
					// Rest of your code to process the hit
				}
			}
		} catch (Exception e) {
			e.printStackTrace();
			System.err.println("Error connecting to Elasticsearch: " + e.getMessage());
		}

//		System.out.println("arr:" + jsonArray);
		ElasticConnection.closeconnection();
		return jsonArray;

	}

	private static void traverseFields(JSONObject jsonObject, String prefix, Map<String, Object> fields) {
		for (Map.Entry<String, Object> entry : fields.entrySet()) {
			String fieldName = entry.getKey();
			Object fieldValue = entry.getValue();

			// Replace curly brackets with dots in the field name
			String modifiedFieldName = prefix + fieldName.replace("{", ".").replace("}", "");

			// Add the modified field name to the JSONObject
			jsonObject.put(modifiedFieldName, "");

			// If the field has child elements (e.g., it's an object or map), recursively
			// traverse them
			if (fieldValue instanceof Map) {
				JSONObject childObject = new JSONObject();
				jsonObject.put(modifiedFieldName, childObject);
				traverseFields(childObject, modifiedFieldName + ".", (Map<String, Object>) fieldValue);
			}
		}
	}

}