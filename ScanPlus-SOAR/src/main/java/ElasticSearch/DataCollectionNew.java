
package ElasticSearch;

import java.io.IOException;
import java.net.Inet4Address;
import java.net.Inet6Address;
import java.net.InetAddress;
import java.nio.charset.StandardCharsets;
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
import java.util.TimeZone;
import java.util.TreeMap;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.stream.Collectors;
import org.apache.http.HttpHost;
import org.apache.http.auth.AuthScope;
import org.elasticsearch.search.aggregations.bucket.composite.CompositeAggregation;
import org.elasticsearch.search.aggregations.bucket.composite.CompositeAggregationBuilder;
import org.elasticsearch.search.aggregations.bucket.composite.TermsValuesSourceBuilder;
import org.elasticsearch.search.aggregations.bucket.filter.Filter;
import org.elasticsearch.search.aggregations.bucket.histogram.DateHistogramInterval;
import org.elasticsearch.search.aggregations.bucket.histogram.Histogram;
import org.elasticsearch.search.aggregations.bucket.histogram.LongBounds;
import org.apache.http.auth.UsernamePasswordCredentials;
import org.apache.http.client.CredentialsProvider;
import org.apache.http.impl.client.BasicCredentialsProvider;
import org.elasticsearch.ElasticsearchStatusException;
import org.elasticsearch.action.DocWriteResponse;
import org.apache.lucene.search.TotalHits;
import org.codehaus.jackson.JsonNode;
import org.codehaus.jackson.map.ObjectMapper;
import org.elasticsearch.action.delete.DeleteRequest;
import org.elasticsearch.action.delete.DeleteResponse;
import org.elasticsearch.action.index.IndexRequest;
import org.elasticsearch.action.index.IndexResponse;
import org.elasticsearch.action.search.SearchRequest;
import org.elasticsearch.action.search.SearchResponse;
import org.elasticsearch.action.update.UpdateRequest;
import org.elasticsearch.action.update.UpdateResponse;
import org.elasticsearch.client.RequestOptions;
import org.elasticsearch.client.RestClient;
import org.elasticsearch.client.RestClientBuilder;
import org.elasticsearch.client.RestHighLevelClient;
import org.elasticsearch.common.bytes.BytesReference;
import org.elasticsearch.common.xcontent.ToXContent;
import org.elasticsearch.common.xcontent.XContentBuilder;
import org.elasticsearch.common.xcontent.XContentFactory;
import org.elasticsearch.common.xcontent.XContentHelper;
import org.elasticsearch.common.xcontent.XContentType;
import org.elasticsearch.index.query.BoolQueryBuilder;
import org.elasticsearch.index.query.QueryBuilder;
import org.elasticsearch.index.query.QueryBuilders;
import org.elasticsearch.index.query.RangeQueryBuilder;
import org.elasticsearch.index.query.TermQueryBuilder;
import org.elasticsearch.index.query.TermsQueryBuilder;
import org.elasticsearch.rest.RestStatus;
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

import com.nimbusds.oauth2.sdk.Request;
import java.util.Base64;

import ATM.AppData;
import ATM.DeviceType;

public class DataCollectionNew {
	ElasticConnection ElasticConnection = new ElasticConnection();

	public JSONArray rulelistingbymid(String destinationip) {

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
//          String fieldname2 = fieldofset.getFieldname();
			String username = "elastic"; // Replace with your Elasticsearch username
			String password = "elastic"; // Replace with your Elasticsearch password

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
//	System.out.println("list  of ruless" + val);  kibana.alert.rule.threat.technique.subtechnique.name  kibana.alert.rule.threat.tactic.id  kibana.alert.rule.threat.tactic.name   kibana.alert.rule.threat.tactic.reference   kibana.alert.rule.threat.framework
			String[] fieldsToFetch = { "kibana.alert.rule.threat.tactic.id", "kibana.alert.reason", "@timestamp",
					"kibana.alert.rule.name", "kibana.alert.rule.threat", "kibana.alert.severity",
					"kibana.alert.risk_score", "host.hostname" };

//			SearchRequest searchRequest = new SearchRequest(".alerts-security.alerts-default");

			SearchSourceBuilder sourceBuilder = new SearchSourceBuilder();

			sourceBuilder.size(200);
			sourceBuilder.query(QueryBuilders.matchQuery("kibana.alert.rule.threat.tactic.id", destinationip));

			sourceBuilder.fetchSource(fieldsToFetch, null);

//			searchRequest.source(sourceBuilder);
//			alleventdata = new ArrayList<>();

			SearchResponse searchResponse = ElasticConnection.searchrequest(sourceBuilder,
					".alerts-security.alerts-default");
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

					List<Object> threat = (List<Object>) sourceAsMap.get("kibana.alert.rule.threat");
//				    System.out.println("list::"+threat.toString());

					for (int i = 0; i < threat.size(); i++) {
//					threat.subList(, toIndex);

//					System.out.println("list"+threat.get(i).toString().replaceAll("[(){}]",""));

						String input = threat.get(i).toString().replaceAll("[(){}]", "").replaceAll("\\[", "")
								.replaceAll("\\]", "").replaceAll(",", "");
						Pattern pattern = Pattern.compile("(\\S+?)=(.+?)(?=(\\s+\\S+=)|$)");
						Matcher matcher = pattern.matcher(input);

						// Create a map to store distinct key-value pairs
						Map<String, String> distinctKeyValueMap = new LinkedHashMap<>();

						// Iterate through the matches and replace duplicate keys
						int index = 1;
						while (matcher.find()) {
							String key = matcher.group(1);
							String value = matcher.group(2);

							// Append an index to the key if it's a duplicate
							String distinctKey = key;
							while (distinctKeyValueMap.containsKey(distinctKey)) {
								distinctKey = key + "_" + index;
								index++;
							}
							distinctKeyValueMap.put(distinctKey, value);
						}

						// Print the distinct key-value pairs
						for (Map.Entry<String, String> entry : distinctKeyValueMap.entrySet()) {
//				            System.out.println("Key: " + entry.getKey() + ", Value: " + entry.getValue());
							ob.put(entry.getKey(), entry.getValue());
							System.out.println("Key: " + entry.getKey() + ", Value: " + entry.getValue());
						}
					}

					ob.put("id", id);
					ob.put("type", "alert");
					int objectrisk = (int) sourceAsMap.get("kibana.alert.risk_score");
					ob.put("risk", objectrisk);
					Map<Object, Object> object2 = (Map<Object, Object>) sourceAsMap.get("host");
					String hostname = (String) object2.get("hostname");
					ob.put("hostname", hostname);
					arr.put(ob);

				}
			}

			System.out.println("json array" + arr);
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

	public JSONArray getFilteredRecordsmitree(QueryFilters filter, ArrayList<Conditions> fieldFilters,
			Field_SET fieldofset) throws IOException {
		JSONArray arr = new JSONArray();

		String connection = ConnectionElastic.getConnection();

		String[] config = connection.split("~");
		String elasticsearchip = config[0];
		String elasticport = config[1];
		String requesttype = config[2];
//    String fieldname2 = fieldofset.getFieldname();
		String username = "elastic"; // Replace with your Elasticsearch username
		String password = "elastic"; // Replace with your Elasticsearch password

		try {

//			scopeAlert();
			// Build the range query
			RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");

			// Build the match all query
			// BoolQueryBuilder boolQuery =
			// QueryBuilders.boolQuery().must(rangeQuery).must(QueryBuilders.matchAllQuery());
			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
//			TermsQueryBuilder termsQuery1 = QueryBuilders.termsQuery("host.hostname", DeviceType.list);

			BoolQueryBuilder boolQuery1 = QueryBuilders.boolQuery().must(rangeQuery);
			searchSourceBuilder.query(boolQuery1);
//
//           // Create the terms aggregation
			TermsAggregationBuilder aggregation = AggregationBuilders.terms("kibana.alert.rule.name_group")
					.field("kibana.alert.rule.threat.tactic.id").size(1000);

			// Add the aggregation to the search source builder
			searchSourceBuilder.aggregation(aggregation);
			searchSourceBuilder.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));
			// Create the search request
//			SearchRequest searchRequest = new SearchRequest(".alerts-security.alerts-default");
//			searchRequest.source(searchSourceBuilder);

			SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder,
					".alerts-security.alerts-default");
//			System.out.println("searchResponse" + searchResponse);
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
//                  object.put("log_" + bucket.getKey().toString(), bucket.getDocCount());
//					object.put("name", computerName);

					object.put("y", eventCount);
					object.put("onclick",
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

			// System.out.println("arr jsonData:" + arr);
			// System.out.println(" of sourceip :::");
			// System.out.println("arr of sourceip ::: " + arr);

		} catch (Exception e) {
			e.printStackTrace();
		}

		// System.out.println("in final_jarray method: " + final_jarray);
		return arr;

	}

	public JSONArray rulelistingbymidhome() {

		// TODO Auto-generated method stub

		JSONArray arr = null;

		try {
			String[] fieldsToFetch = { "kibana.alert.rule.threat.tactic.id", "kibana.alert.reason", "@timestamp",
					"kibana.alert.rule.name", "kibana.alert.rule.threat", "kibana.alert.severity",
					"kibana.alert.risk_score", "host.hostname", "related.user" };

//			SearchRequest searchRequest = new SearchRequest(".alerts-security.alerts-default");

			SearchSourceBuilder sourceBuilder = new SearchSourceBuilder();
//					.query(QueryBuilders.matchAllQuery());
//			

			RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");

//			TermsQueryBuilder termsQuery1 = QueryBuilders.termsQuery("host.name", DeviceType.list);

			BoolQueryBuilder boolQuery1 = QueryBuilders.boolQuery().must(QueryBuilders.matchAllQuery())
					.must(rangeQuery);
			sourceBuilder.size(30);

			sourceBuilder.query(boolQuery1);

			sourceBuilder.fetchSource(fieldsToFetch, null);

//			searchRequest.source(sourceBuilder);
//			alleventdata = new ArrayList<>();

			SearchResponse searchResponse = ElasticConnection.searchrequest(sourceBuilder,
					".alerts-security.alerts-default");
			SearchHits hits = searchResponse.getHits();
			JSONObject ob = null;
			arr = new JSONArray();
//			System.out.println(
//					"searchResponse.getHits().getTotalHits().value" + searchResponse.getHits().getTotalHits().value);
			if (searchResponse.getHits().getTotalHits().value > 0) {

//				System.out.println("searchResponse:::::::::::::::::::"+searchResponse);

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
					Map<Object, Object> users = (Map<Object, Object>) sourceAsMap.get("related");

					if (users == null) {

						ob.put("user", "System");

//						System.out.println("user:::::::"+users.toString().subSequence(users.toString().indexOf("{user=")+"{user=".length(),users.toString().indexOf("}") ));
					}

					else {

//						System.out.println("user:::::::"+users);

						if (users.containsValue("-") || users.containsValue("") || users.containsValue(" ")) {
							ob.put("user", "System");

						} else {
							ob.put("user",
									users.toString().substring(users.toString().indexOf("{user=") + "{user=".length(),
											users.toString().indexOf("}")));

						}
					}

//					System.out.println("Indian Timestamp: " + indianTimestampString);
					ob.put("datetime", indianTimestampString);
					ob.put("rulename", sourceAsMap.get("kibana.alert.rule.name").toString());
					ob.put("severity", sourceAsMap.get("kibana.alert.severity").toString());
//					System.out.println("user:::::::"+sourceAsMap.get("related")); 

					List<Object> threat = (List<Object>) sourceAsMap.get("kibana.alert.rule.threat");
//				System.out.println("list::"+threat.toString());
					Map<String, String> distinctKeyValueMap = new LinkedHashMap<>();
					for (int i = 0; i < threat.size(); i++) {
//					threat.subList(, toIndex);

//					System.out.println("list"+threat.get(i).toString().replaceAll("[(){}]",""));

						String input = threat.get(i).toString().replaceAll("[(){}]", "").replaceAll("\\[", "")
								.replaceAll("\\]", "").replaceAll(",", "");
						Pattern pattern = Pattern.compile("(\\S+?)=(.+?)(?=(\\s+\\S+=)|$)");
						Matcher matcher = pattern.matcher(input);

						// Create a map to store distinct key-value pairs

						// Iterate through the matches and replace duplicate keys
						int index = 1;
						while (matcher.find()) {
							String key = matcher.group(1);
							String value = matcher.group(2);

							// Append an index to the key if it's a duplicate
							String distinctKey = key;
							while (distinctKeyValueMap.containsKey(distinctKey)) {
								distinctKey = key + "_" + index;
								index++;
							}
							distinctKeyValueMap.put(distinctKey, value);
						}
						// Print the distinct key-value pairs
					}
					for (Map.Entry<String, String> entry : distinctKeyValueMap.entrySet()) {
						if (entry.getValue() != null || entry.getValue() != "") {
							ob.put(entry.getKey(), entry.getValue());
							ob.put("id", id);
							ob.put("type", "alert");
							int objectrisk = (int) sourceAsMap.get("kibana.alert.risk_score");
							ob.put("risk", objectrisk);

							Map<Object, Object> object2 = (Map<Object, Object>) sourceAsMap.get("host");

//							String targetname = user.get("name").toString();
//							System.out.println("user::::"+user);

							String hostname = (String) object2.get("hostname");
							ob.put("hostname", hostname);
							ob.put("targetname", "VELOX");
							arr.put(ob);
						}
					}
				}

//				System.out.println("JSON Array:::::::::::" + arr);
			}

		} catch (Exception e) {
			e.printStackTrace();
		}
		return arr;

//		JSONArray arr=null;
//		return arr;

	}

//	public JSONArray getFilteredRecordsCounts() throws IOException {
//		// System.out.println("inside getFilteredRecordse methd::::::::::");
//		JSONObject ob = null;
//		JSONArray topSrcIP = new JSONArray();
//		String LogofSource = null;
//		List<String> alleventdata = null;
//
//		JSONArray arr = null;
//		JSONArray inarray = null;
//		try {
//
//			String fieldname2 = "category.keyword";
//
//			RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");
//
//			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery().must(QueryBuilders.matchAllQuery());
//
//			// SearchRequest searchRequest = new SearchRequest("elastic_add_case1");
//			JSONArray finalarray = null;
//
//			JSONObject docs = null;
//
//			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
//			searchSourceBuilder.query(boolQuery);
//
//			TermsAggregationBuilder termsBuilder = AggregationBuilders.terms("group_by_field").field(fieldname2);
//			ValueCountAggregationBuilder countBuilder = AggregationBuilders.count("group_count").field(fieldname2);
//
//			termsBuilder.subAggregation(countBuilder);
//
//			searchSourceBuilder.aggregation(termsBuilder);
//
//			searchSourceBuilder.from(0);
//			searchSourceBuilder.size(40);
//
//			searchSourceBuilder.trackTotalHits(true);
//
//			SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder,
//					ElasticConnection.CASE_INDEX);
//
//			Map<String, Object> documentFields = null;
//			String ip = null;
//			String mac = null;
//			finalarray = new JSONArray();
//			Aggregations aggregations = searchResponse.getAggregations();
//			arr = new JSONArray();
//			JSONObject object = null;
//			long sumofevent = 0;
//			// System.out.println(" searchresponse ::"+searchResponse.toString());
//
//			if (searchResponse.getHits().getTotalHits().value > 0) {
//				SearchHit[] searchHit = searchResponse.getHits().getHits();
//
//				long countfield = 0;
//				Terms groupByField = null;
//
//				groupByField = searchResponse.getAggregations().get("group_by_field");
//
//				if (groupByField.getBuckets().size() == 0) {
//					docs = new JSONObject();
//					arr = new JSONArray();
//					docs.put("response", "404");
//					docs.put("error", "field not found");
//					docs.put("totalHits", "0");
//
//					arr.put(docs);
//				}
//				if (groupByField != null) {
//					for (Terms.Bucket bucket : groupByField.getBuckets()) {
//						if (!(bucket.getKey().toString().contains("-"))) {
//							object = new JSONObject();
//
//							sumofevent += bucket.getDocCount();
//
//							arr.put(object);
//
//						}
//					}
//					arr.put(sumofevent);
//				}
//
//			}
//
//		} catch (Exception e) {
//			e.printStackTrace();
//		}
//		ElasticConnection.closeconnection();
//		// System.out.println("arr of threat pie ::: " + arr);
//		return arr;
//
//	}

	public JSONArray getFilteredRecords() throws IOException {
		JSONArray arr = new JSONArray();

		try {

			RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");
			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			BoolQueryBuilder boolQuery1 = QueryBuilders.boolQuery().must(rangeQuery);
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

			SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder,
					ElasticConnection.ALERT_INDEX);
//			System.out.println("searchResponse" + searchResponse);
			if (searchResponse != null && searchResponse.getAggregations() != null) {

				// Process the aggregation result

				Terms computerNameTerms = searchResponse.getAggregations().get("kibana.alert.rule.name_group");
				// System.out.println("computerNameTerms" + computerNameTerms.getBuckets());
				for (Terms.Bucket bucket : computerNameTerms.getBuckets()) {
					String computerName = bucket.getKeyAsString();
					long eventCount = bucket.getDocCount();

					JSONObject object = new JSONObject();

					object.put("y", eventCount);
					object.put("onclick",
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

			// System.out.println("arr jsonData:" + arr);

			// System.out.println(" of sourceip :::");
			// System.out.println("arr of sourceip ::: " + arr);

		} catch (Exception e) {
			e.printStackTrace();
		}
		ElasticConnection.closeconnection();
		// System.out.println("in final_jarray method: " + final_jarray);
		return arr;

	}

	public JSONArray getFilteredRecordsMitre() throws IOException {
		JSONArray arr = new JSONArray();

		try {

			// Build the range query
			RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");

			// Build the match all query
			// BoolQueryBuilder boolQuery =
			// QueryBuilders.boolQuery().must(rangeQuery).must(QueryBuilders.matchAllQuery());
			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
//			TermsQueryBuilder termsQuery1 = QueryBuilders.termsQuery("host.hostname", DeviceType.list);

			BoolQueryBuilder boolQuery1 = QueryBuilders.boolQuery().must(rangeQuery);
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

			SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder,
					ElasticConnection.ALERT_INDEX);
//			System.out.println("searchResponse" + searchResponse);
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

			// System.out.println("arr jsonData:" + arr);
			// System.out.println(" of sourceip :::");
			// System.out.println("arr of sourceip ::: " + arr);

		} catch (Exception e) {
			e.printStackTrace();
		}

		ElasticConnection.closeconnection();
		// System.out.println("in final_jarray method: " + final_jarray);
		return arr;

	}

	public JSONArray getAllrecords() {

		JSONArray array = null;
		JSONArray arr = new JSONArray();

		try {

			JSONObject document = null;

			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			searchSourceBuilder.query(QueryBuilders.matchAllQuery());

			searchSourceBuilder.from(0);
			searchSourceBuilder.size(10);

			searchSourceBuilder.trackTotalHits(true);
			SearchResponse searchResponse = null;
			searchResponse = ElasticConnection.searchrequest(searchSourceBuilder);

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
		ElasticConnection.closeconnection();
		return arr;

	}

//	public JSONArray getFilteredRecordsThreats() {
//
//		JSONObject ob = null;
//		JSONArray arr = null;
//
//		try {
//			List<String> hostnames = DeviceType.list;
//			for (String hostname : hostnames) {
//				// Execute the distinct count query
//				// String indexanme = ".alerts-security.alerts-default";
//				RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");
//
//				// Define the distinct count aggregation
//				AggregationBuilder aggregation = AggregationBuilders.cardinality("distinct_count")
//						.field("kibana.alert.rule.name");
//
//				SearchSourceBuilder sourceBuilder = new SearchSourceBuilder();
//				sourceBuilder.query(QueryBuilders.boolQuery().must(rangeQuery).must(QueryBuilders.matchAllQuery())); // Combine
//
//				sourceBuilder.aggregation(aggregation);
//				SearchResponse searchResponse = ElasticConnection.searchrequest(sourceBuilder,
//						ElasticConnection.ALERT_INDEX);
//
//				Cardinality aggregation1 = searchResponse.getAggregations().get("distinct_count");
//				long distinctCount = aggregation1.getValue();
//
//				// System.out.println("Distinct Count: " + distinctCount);
//
//				ob = new org.json.JSONObject();
//				ob.put("data", distinctCount);
//				arr = new JSONArray();
//				arr.put(ob);
//			}
//		} catch (Exception e) {
//			e.printStackTrace();
//		}
//
//		// Close the Elasticsearch client
//		ElasticConnection.closeconnection();
//		// System.out.println("arr of dist risk ::" + arr);
//		return arr;
//
//	}

//	public JSONArray getTotalCases() {
//
//		JSONObject ob = null;
//		JSONArray arr = null;
//
//		RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");
//
//		AggregationBuilder aggregation = AggregationBuilders.cardinality("distinct_count").field("tags.keyword");
//
//		SearchSourceBuilder sourceBuilder = new SearchSourceBuilder();
//		sourceBuilder.query(QueryBuilders.boolQuery().must(rangeQuery).must(QueryBuilders.matchAllQuery())); // Combine
//		// range
//		// and
//		// matchAll
//		// queries
//		sourceBuilder.aggregation(aggregation);
//
//		try {
//			SearchResponse searchResponse = ElasticConnection.searchrequest(sourceBuilder,
//					ElasticConnection.CASE_INDEX);
//			Cardinality aggregation1 = searchResponse.getAggregations().get("distinct_count");
//			long distinctCount = aggregation1.getValue();
//
//			ob = new org.json.JSONObject();
//			ob.put("data", distinctCount);
//			arr = new JSONArray();
//			arr.put(ob);
//
//		} catch (Exception e) {
//			e.printStackTrace();
//		}
//
//		ElasticConnection.closeconnection();
//		// System.out.println("arr of dist risk ::" + arr);
//		return arr;
//
//	}

	public JSONArray getdestipListing(String ip) {

		JSONArray arr2 = null;
		// System.out.println("inside viewAllEventListing4 methd::::::::::");
		JSONObject ob = null;
		JSONArray arr = null;
//        String topLogSoruce = null;
		String LogofSource = null;
		List<String> alleventdata = null;
		try {

			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			alleventdata = new ArrayList<>();
//                SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
//                searchSourceBuilder.query(QueryBuilders.matchAllQuery());

			searchSourceBuilder.query(QueryBuilders.matchQuery("winlog.event_data.DestinationIp.keyword", ip));
			searchSourceBuilder.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));
//                searchSourceBuilder.trackTotalHits(true);
			searchSourceBuilder.from(0);
			searchSourceBuilder.size(40);

			searchSourceBuilder.trackTotalHits(true);
			SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder);

			if (searchResponse.getHits().getTotalHits().value > 0) {

				SearchHit[] hits = searchResponse.getHits().getHits();

				for (SearchHit hit : hits) {

					alleventdata.add(hit.getSourceAsString());

				}
				LogofSource = alleventdata.toString();
				arr2 = new JSONArray(LogofSource);
				// System.out.println("viewAllEventListing42 data:"+arr2);

			}

		} catch (Exception e) {
			e.printStackTrace();
		}
		ElasticConnection.closeconnection();
		return arr2;
	}

//	public JSONArray getfootertable() throws IOException {
//
//		// System.out.println("inside getfootertable methd::::::::::");
//		JSONObject ob = null;
//		JSONArray topSrcIP = new JSONArray();
//		String LogofSource = null;
//		List<String> alleventdata = null;
//
//		JSONArray arr = null;
//		try {
//
//			String fieldname2 = "kibana.alert.severity";
//
//			// Build the range query
//			RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");
//
//			JSONArray finalarray = null;
//
//			JSONObject docs = null;
//
//			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
//			// Create a boolean query to combine the range query and match all query
//			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery().must(rangeQuery).must(QueryBuilders.matchAllQuery());
//
//			searchSourceBuilder.query(boolQuery); // Set the combined boolean query as the search source
//
//			TermsAggregationBuilder termsBuilder = AggregationBuilders.terms("group_by_field").field(fieldname2);
//			ValueCountAggregationBuilder countBuilder = AggregationBuilders.count("group_count").field(fieldname2);
//
//			termsBuilder.subAggregation(countBuilder);
//
//			searchSourceBuilder.aggregation(termsBuilder);
//
//			searchSourceBuilder.from(0);
//			searchSourceBuilder.size(10);
//			SearchRequest searchrequest = new SearchRequest(ConnectionElastic.INDEX_NAME);
//
//			searchrequest.source(searchSourceBuilder);
//			searchSourceBuilder.trackTotalHits(true);
//
//			SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder,
//					ElasticConnection.ALERT_INDEX);
//
//			// Process searchResponse as needed
//			// System.out.println(searchResponse.toString());
//
//			Map<String, Object> documentFields = null;
//			String ip = null;
//			String mac = null;
//			finalarray = new JSONArray();
//			Aggregations aggregations = searchResponse.getAggregations();
//			arr = new JSONArray();
//			JSONObject object = null;
//
//			if (searchResponse.getHits().getTotalHits().value > 0) {
//				SearchHit[] searchHit = searchResponse.getHits().getHits();
//
//				long countfield = 0;
//				Terms groupByField = null;
//
//				groupByField = searchResponse.getAggregations().get("group_by_field");
//
//				if (groupByField.getBuckets().size() == 0) {
//					docs = new JSONObject();
//					arr = new JSONArray();
//					docs.put("response", "404");
//					docs.put("error", "field not found");
//					docs.put("totalHits", "0");
//
//					arr.put(docs);
//				}
//				if (groupByField != null) {
//					for (Terms.Bucket bucket : groupByField.getBuckets()) {
//						if (!(bucket.getKey().toString().contains("-"))) {
//							object = new JSONObject();
////								object.put("log_" + bucket.getKey().toString(), bucket.getDocCount());
//							object.put("name", bucket.getKey().toString());
//
//							object.put("y", bucket.getDocCount());
//							topSrcIP.put(object);
//
//							// arr.put(object);
//							// finalarray.put(object);
//							// System.out.println("json array :::" + finalarray);
//						}
//					}
//				}
//
//			}
//
//			// System.out.println(" of sourceip :::");
//			// System.out.println("arr of sourceip ::: " + arr);
//
//		} catch (Exception e) {
//			e.printStackTrace();
//		}
//		JSONObject final_jobj = new JSONObject();
//
//		final_jobj.put("low", topSrcIP);
//		JSONArray final_jarray = new JSONArray();
//		final_jarray.put(final_jobj);
//		ElasticConnection.closeconnection();
//		// System.out.println("in final_jarray method: " + final_jarray);
//		return final_jarray;
//
//	}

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

	public JSONArray Alerts_By_Name() throws IOException {

		// System.out.println("inside Alerts_By_Name methd::::::::::");
		JSONObject ob = null;
		JSONArray topSrcIP = new JSONArray();
		String LogofSource = null;
		List<String> alleventdata = null;

		JSONArray arr = null;
		JSONArray inarray = null;
		try {

			String fieldname2 = "kibana.alert.rule.name";

			// SearchRequest searchRequest = new
			// SearchRequest(".alerts-security.alerts-default");

			JSONArray finalarray = null;

			JSONObject docs = null;

			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			searchSourceBuilder.query(QueryBuilders.matchAllQuery());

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
							JSONArray jsonArray = new JSONArray();
							jsonArray.put(bucket.getKey().toString());
							jsonArray.put(bucket.getDocCount());
							topSrcIP.put(jsonArray);

						}
					}
				}

			}

		} catch (Exception e) {
			e.printStackTrace();
		}
		ElasticConnection.closeconnection();
		// System.out.println("in final_jarray method: " + final_jarray);
		return topSrcIP;

	}

//	public JSONArray Rulelisting() {
//
//		JSONArray arr2 = null;
//		// System.out.println("inside viewAllEventListing4 methd::::::::::");
//
//		JSONArray arr = new JSONArray();
////        String topLogSoruce = null;
//		String LogofSource = null;
//		List<String> alleventdata = null;
//		try {
//
//			// Build the range query
//			RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");
//
//			// SearchRequest searchRequest = new
//			// SearchRequest(".alerts-security.alerts-default");
//
//			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
//			alleventdata = new ArrayList<>();
//			// Create a boolean query to combine the range query and match all query
//			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery().must(rangeQuery).must(QueryBuilders.matchAllQuery());
//			// .must(QueryBuilders.termsQuery("host.hostname", DeviceType.list));
//
//			searchSourceBuilder.query(boolQuery); // Set the combined boolean query as the search source
//			searchSourceBuilder.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));
//
//			searchSourceBuilder.from(0);
//			searchSourceBuilder.size(200);
//			searchSourceBuilder.trackTotalHits(true);
//			// searchRequest.source(searchSourceBuilder);
//
//			SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder,
//					ElasticConnection.ALERT_INDEX);
//			if (searchResponse != null) {
//				if (searchResponse.getHits().getTotalHits().value > 0) {
//
//					SearchHit[] hits = searchResponse.getHits().getHits();
//
//					for (SearchHit hit : hits) {
//
//						JSONObject ob = new JSONObject();
//						String id = hit.getId(); // Get document ID
//						Map<String, Object> sourceAsMap = hit.getSourceAsMap();
//
//						ob.put("Action",
//								"<a href='#'onclick='RuleDescription1(\""
//										+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
//										+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
//										+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.risk_score").toString() + "\""
//										+ ",\"" + sourceAsMap.get("kibana.alert.reason").toString() + "\",\""
//										+ sourceAsMap.get("kibana.alert.workflow_status").toString() + "\")'" + ">"
//										+ "<i class='fa fa-solid fa-expand'></i></a>");
//
//						ob.put("Reason", sourceAsMap.get("kibana.alert.reason").toString());
//						// ob.put("datetime", sourceAsMap.get("@timestamp").toString());
//						String isoInstantString = sourceAsMap.get("@timestamp").toString(); // Example ISO Instant
//
//						// Parse the ISO Instant string into an Instant object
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
//
//						// System.out.println("Indian Timestamp: " + indianTimestampString);
//						ob.put("Timestamp", indianTimestampString);
//						ob.put("Rule",
//								"<a href='#'style='cursor:pointer;color:white;'onclick='RuleDescription(\""
//										+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\")'>"
//										+ sourceAsMap.get("kibana.alert.rule.name").toString() + "</a>");
//
//						// low=color:#607d3b;' high=color:#f38701 critical=color:#a73333; meduim
//						// olor:#ffb216;
//						if (sourceAsMap.get("kibana.alert.severity").toString().equalsIgnoreCase("low")) {
//
//							ob.put("Severity",
//									"<font color='#607d3b;'>"
//											+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
//											+ "</font>");
//						} else if (sourceAsMap.get("kibana.alert.severity").toString().equalsIgnoreCase("medium")) {
//							ob.put("Severity",
//									"<font color='#ffb216'>"
//											+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
//											+ "</font>");
//						}
//
//						else if (sourceAsMap.get("kibana.alert.severity").toString().equalsIgnoreCase("high")) {
//							ob.put("Severity",
//									"<font color='#f38701;'>"
//											+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
//											+ "</font>");
//						}
//
//						else if (sourceAsMap.get("kibana.alert.severity").toString().equalsIgnoreCase("critical")) {
//							ob.put("Severity",
//									"<font color='#a73333;'>"
//											+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
//											+ "</font>");
//						}
//
//						int objectrisk = (int) sourceAsMap.get("kibana.alert.risk_score");
//						// System.out.println("objectrisk:"+objectrisk);
//						ob.put("Risk", objectrisk);
////						if (sourceAsMap.containsKey("host")) {
////					
////							Map<Object, Object> object2 = (Map<Object, Object>) sourceAsMap.get("host");
////							//System.out.println("objecthost:"+object2);
////							if (object2.containsKey("hostname")) {
////								System.out.println("objecthostnmme:"+ (String) object2.get("hostname"));
////								String hostname = (String) object2.get("hostname");
////								ob.put("Host", hostname);
////							} else {
////								ob.put("Host", "NA");
////							}
////
////						}
////						else {
////							ob.put("Host", "NA");
////						}
//						if (sourceAsMap.containsKey("host")) {
//							Map<Object, Object> objectip = (Map<Object, Object>) sourceAsMap.get("host");
//
//							Object ipObject = objectip.get("ip");
//							String ipV4 = "NA";
//							if (ipObject != null) {
//								System.out.println("[INFO] NOT NULL []" + ipObject);
//								if (ipObject instanceof JSONArray) {
//
//									System.out.println("[INFO] String []" + ipObject);
//
//									for (Object str : (JSONArray) ipObject) {
//										System.out.println("" + str);
//
//										InetAddress address = InetAddress.getByName((String) str);
//
//										if (address instanceof Inet4Address) {
//											ipV4 = (String) str;
//											// your IP is IPv4
//										} else if (address instanceof Inet6Address) {
//											// ipv6 = (String) str;
//											// your IP is IPv6
//										}
//
//									}
//								} else if (ipObject instanceof String[]) {
//
//									System.out.println("--->" + ipObject);
//									for (String str : (String[]) ipObject) {
//										System.out.println("" + str);
//
//										InetAddress address = InetAddress.getByName((String) str);
//
//										if (address instanceof Inet4Address) {
//											ipV4 = (String) str;
//											// your IP is IPv4
//										} else if (address instanceof Inet6Address) {
//											// ipv6 = (String) str;
//											// your IP is IPv6
//										}
//									}
//								} else if (ipObject instanceof ArrayList) {
//
//									for (String str : (ArrayList<String>) ipObject) {
//										System.out.println("" + str);
//
//										InetAddress address = InetAddress.getByName((String) str);
//
//										if (address instanceof Inet4Address) {
//											ipV4 = (String) str;
//											// your IP is IPv4
//										} else if (address instanceof Inet6Address) {
//											// ipv6 = (String) str;
//											// your IP is IPv6
//										}
//
//									}
//
//								} else {
//
//									ipV4 = (String) ipObject;
//								}
//
//								ob.put("Hostip", ipV4);
//							} else {
//
//								if (objectip.containsKey("name")) {
//
//									ob.put("Hostip", objectip.get("name"));
//								} else {
//									ob.put("Hostip", "NA");
//								}
//								System.out.println("[INFO] String []" + ob);
//
//							}
//
//						} else {
//							ob.put("Hostip", "NA");
//						}
//						ob.put("Message", sourceAsMap.get("message"));
//						arr.put(ob);
//						// alleventdata.add(hit.getSourceAsString());
//
//					}
//
//				}
//			}
//		} catch (Exception e) {
//			e.printStackTrace();
//		}
//		ElasticConnection.closeconnection();
//		System.out.println("viewAllEventListing42 alert:" + arr);
//		return arr;
//	}
//	public JSONArray Rulelisting() {
//
//		JSONArray arr2 = null;
//		// System.out.println("inside viewAllEventListing4 methd::::::::::");
//		JSONObject ob = null;
//		JSONArray arr = null;
////        String topLogSoruce = null;
//		String LogofSource = null;
//		List<String> alleventdata = null;
//		try {
//
//			// Build the range query
//			RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");
//
//			// SearchRequest searchRequest = new
//			// SearchRequest(".alerts-security.alerts-default");
//
//			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
//			alleventdata = new ArrayList<>();
//			// Create a boolean query to combine the range query and match all query
//			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery().must(rangeQuery).must(QueryBuilders.matchAllQuery());
//			// .must(QueryBuilders.termsQuery("host.hostname", DeviceType.list));
//
//			searchSourceBuilder.query(boolQuery); // Set the combined boolean query as the search source
//			searchSourceBuilder.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));
//
//			searchSourceBuilder.from(0);
//			searchSourceBuilder.size(100);
//			searchSourceBuilder.trackTotalHits(true);
//			// searchRequest.source(searchSourceBuilder);
//
//			SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder,
//					ElasticConnection.ALERT_INDEX);
//			if (searchResponse != null) {
//				if (searchResponse.getHits().getTotalHits().value > 0) {
//
//					SearchHit[] hits = searchResponse.getHits().getHits();
//
//					for (SearchHit hit : hits) {
//
//						alleventdata.add(hit.getSourceAsString());
//
//					}
//					LogofSource = alleventdata.toString();
//					arr2 = new JSONArray(LogofSource);
//					// System.out.println("viewAllEventListing42 data:" + arr2);
//					if (arr2 == null) {
//						arr2 = new JSONArray(); // Initialize an empty JSON array
//					}
//				}
//			} else {
//				arr2 = new JSONArray(); // Initialize an empty JSON array
//			}
//
//		} catch (Exception e) {
//			e.printStackTrace();
//		}
//		ElasticConnection.closeconnection();
//		return arr2;
//	}

	public JSONArray RulelistingbyUEBA() {

		JSONArray arr2 = null;
		// System.out.println("inside viewAllEventListing4 methd::::::::::");
		JSONObject ob = null;
		JSONArray arr = null;
//        String topLogSoruce = null;
		String LogofSource = null;
		List<String> alleventdata = null;
		try {

			// Build the range query
			RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");

			// SearchRequest searchRequest = new
			// SearchRequest(".alerts-security.alerts-default");

			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			alleventdata = new ArrayList<>();
			// Create a boolean query to combine the range query and match all query
			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery().must(rangeQuery).must(QueryBuilders.matchAllQuery())
					.must(QueryBuilders.matchQuery("kibana.alert.rule.tags", "UEBA"));
			// .must(QueryBuilders.termsQuery("host.hostname", DeviceType.list));

			searchSourceBuilder.query(boolQuery); // Set the combined boolean query as the search source
			searchSourceBuilder.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));

			searchSourceBuilder.from(0);
			searchSourceBuilder.size(100);
			searchSourceBuilder.trackTotalHits(true);
			// searchRequest.source(searchSourceBuilder);

			SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder,
					ElasticConnection.ALERT_INDEX);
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

		} catch (Exception e) {
			e.printStackTrace();
		}
		ElasticConnection.closeconnection();
		return arr2;
	}

//	public JSONArray Alerts_By_Name21(QueryFilters filter, ArrayList<Conditions> fieldFilters, Field_SET fieldofset,
//			String severity) throws IOException {
//
//		JSONArray arr = new JSONArray();
//
//		try {
//
//			RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");
//
//			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
//			// TermsQueryBuilder termsQuery1 = QueryBuilders.termsQuery("host.hostname",
//			// DeviceType.list);
//
//			BoolQueryBuilder boolQuery1 = QueryBuilders.boolQuery().must(rangeQuery)
//					.must(QueryBuilders.matchQuery("kibana.alert.severity", severity));
//			searchSourceBuilder.query(boolQuery1);
//
//         // Create the terms aggregation
//			TermsAggregationBuilder aggregation = AggregationBuilders.terms("kibana.alert.rule.name_group")
//					.field("kibana.alert.rule.name").size(1000);
//
//			// Add the aggregation to the search source builder
//			searchSourceBuilder.aggregation(aggregation);
//
//			SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder,
//					ElasticConnection.ALERT_INDEX);
//			System.out.println("searchResponse" + searchResponse);
//			if (searchResponse != null && searchResponse.getAggregations() != null) {
//
//				// Process the aggregation result
//
//				Terms computerNameTerms = searchResponse.getAggregations().get("kibana.alert.rule.name_group");
//				System.out.println("computerNameTerms" + computerNameTerms.getBuckets());
//				for (Terms.Bucket bucket : computerNameTerms.getBuckets()) {
//					String computerName = bucket.getKeyAsString();
//					long eventCount = bucket.getDocCount();
//					// System.out.println("Computer Name: " + computerName + ", Event Count: " +
//					// eventCount);
//					JSONObject object = new JSONObject();
//          object.put("log_" + bucket.getKey().toString(), bucket.getDocCount());
//					object.put("name", computerName);
//
//					object.put("y", eventCount);
//
//					arr.put(object);
//				}
//			} else {
//				JSONObject docs = new JSONObject();
//				// arr = new JSONArray();
//				docs.put("response", "404");
//				docs.put("error", "no condition provided");
//				docs.put("totalHits", "0");
//				arr.put(docs);
//			}
//
//			System.out.println("arr jsonData:" + arr);
//
//			// System.out.println(" of sourceip :::");
//			// System.out.println("arr of sourceip ::: " + arr);
//
//		} catch (Exception e) {
//			e.printStackTrace();
//		}
//		ElasticConnection.closeconnection();
//		// System.out.println("in final_jarray method: " + final_jarray);
//		return arr;
//
//	}

//	public JSONArray totalalertcases() {
//		JSONArray arr = null;
//
//		try {
//
//			// Define the index you want to search
//			// String index = "elastic_add_case1";
//
//			// Create a source builder
//			SearchSourceBuilder sourceBuilder = new SearchSourceBuilder();
//
//			// Create a terms aggregation on the "tags" field
//			sourceBuilder.aggregation(AggregationBuilders.terms("tags_aggregation").field("tags.keyword"));
//
//			sourceBuilder.query(QueryBuilders.matchQuery("severity", "High"));
//
//			// Set the size of the aggregation result (number of buckets)
//			// You can change this number as per your requirements
//			sourceBuilder.size(10);
//
//			// Execute the search request
//			org.elasticsearch.action.search.SearchResponse searchResponse = ElasticConnection
//					.searchrequest(sourceBuilder, ElasticConnection.CASE_INDEX);
//			arr = new JSONArray();
//			// Get the aggregation result for "tags"
//			Terms tagsAggregation = searchResponse.getAggregations().get("tags_aggregation");
//			long sum = 0;
//			// Iterate through the aggregation buckets
//			for (Terms.Bucket bucket : tagsAggregation.getBuckets()) {
//	        String tagName = bucket.getKeyAsString();
////	        long count = bucket.getDocCount();
////	        System.out.println("Tag: " + tagName + ", Count: " + count);
//				sum += bucket.getDocCount();
//			}
//			arr.put(sum);
//			System.out.println("sum of buckets........." + arr);
//
//		} catch (Exception e) {
//			e.printStackTrace();
//		}
//		ElasticConnection.closeconnection();
//		return arr;
//
////	JSONArray arr=new JSONArray();
//		// Create an Elasticsearch client
//
//	}

//	public JSONArray Rulelistingonclick(String severity) {
//
//		JSONArray arr2 = null;
//		// System.out.println("inside viewAllEventListing4 methd::::::::::");
//		// JSONObject ob = null;
//		JSONArray arr = new JSONArray();
////        String topLogSoruce = null;
//		String LogofSource = null;
//		List<String> alleventdata = null;
//		try {
//
//			// Build the range query
//			RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");
//
//			// SearchRequest searchRequest = new
//			// SearchRequest(".alerts-security.alerts-default");
//
//			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
//			alleventdata = new ArrayList<>();
//			// Create a boolean query to combine the range query and match all query
//			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery()
//					.must(QueryBuilders.matchQuery("kibana.alert.severity", severity.toLowerCase())).must(rangeQuery);
////			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery().must(QueryBuilders.matchAllQuery());
////			  BoolQueryBuilder boolQuery =QueryBuilders.boolQuery().must(QueryBuilders.matchAllQuery());
//			searchSourceBuilder.query(boolQuery); // Set the combined boolean query as the search source
//			searchSourceBuilder.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));
//
//			searchSourceBuilder.from(0);
//			searchSourceBuilder.size(100);
//
//			searchSourceBuilder.trackTotalHits(true);
//			SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder,
//					ElasticConnection.ALERT_INDEX);
//
//			if (searchResponse != null) {
//				if (searchResponse.getHits().getTotalHits().value > 0) {
//
//					SearchHit[] hits = searchResponse.getHits().getHits();
//
//					for (SearchHit hit : hits) {
//
//						JSONObject ob = new JSONObject();
//						String id = hit.getId(); // Get document ID
//						Map<String, Object> sourceAsMap = hit.getSourceAsMap();
//
//						ob.put("Action",
//								"<a href='#'onclick='RuleDescription1(\""
//										+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
//										+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
//										+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.risk_score").toString() + "\""
//										+ ",\"" + sourceAsMap.get("kibana.alert.reason").toString() + "\",\""
//										+ sourceAsMap.get("kibana.alert.workflow_status").toString() + "\")'" + ">"
//										+ "<i class='fa fa-solid fa-expand'></i></a>");
//
//						ob.put("Reason", sourceAsMap.get("kibana.alert.reason").toString());
//						// ob.put("datetime", sourceAsMap.get("@timestamp").toString());
//						String isoInstantString = sourceAsMap.get("@timestamp").toString(); // Example ISO Instant
//
//						// Parse the ISO Instant string into an Instant object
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
//
//						// System.out.println("Indian Timestamp: " + indianTimestampString);
//						ob.put("Timestamp", indianTimestampString);
//						ob.put("Rule",
//								"<a href='#'style='cursor:pointer;color:white;'onclick='RuleDescription(\""
//										+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\")'>"
//										+ sourceAsMap.get("kibana.alert.rule.name").toString() + "</a>");
//
//						// low=color:#607d3b;' high=color:#f38701 critical=color:#a73333; meduim
//						// olor:#ffb216;
//						if (sourceAsMap.get("kibana.alert.severity").toString().equalsIgnoreCase("low")) {
//
//							ob.put("Severity",
//									"<font color='#607d3b;'>"
//											+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
//											+ "</font>");
//						} else if (sourceAsMap.get("kibana.alert.severity").toString().equalsIgnoreCase("medium")) {
//							ob.put("Severity",
//									"<font color='#ffb216'>"
//											+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
//											+ "</font>");
//						}
//
//						else if (sourceAsMap.get("kibana.alert.severity").toString().equalsIgnoreCase("high")) {
//							ob.put("Severity",
//									"<font color='#f38701;'>"
//											+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
//											+ "</font>");
//						}
//
//						else if (sourceAsMap.get("kibana.alert.severity").toString().equalsIgnoreCase("critical")) {
//							ob.put("Severity",
//									"<font color='#a73333;'>"
//											+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
//											+ "</font>");
//						}
//
//						int objectrisk = (int) sourceAsMap.get("kibana.alert.risk_score");
//						// System.out.println("objectrisk:"+objectrisk);
//						ob.put("Risk", objectrisk);
//
//						if (sourceAsMap.containsKey("host")) {
//							Map<Object, Object> objectip = (Map<Object, Object>) sourceAsMap.get("host");
//
//							Object ipObject = objectip.get("ip");
//							String ipV4 = "NA";
//							if (ipObject != null) {
//								System.out.println("[INFO] NOT NULL []" + ipObject);
//								if (ipObject instanceof JSONArray) {
//
//									System.out.println("[INFO] String []" + ipObject);
//
//									for (Object str : (JSONArray) ipObject) {
//										System.out.println("" + str);
//
//										InetAddress address = InetAddress.getByName((String) str);
//
//										if (address instanceof Inet4Address) {
//											ipV4 = (String) str;
//											// your IP is IPv4
//										} else if (address instanceof Inet6Address) {
//											// ipv6 = (String) str;
//											// your IP is IPv6
//										}
//
//									}
//								} else if (ipObject instanceof String[]) {
//
//									System.out.println("--->" + ipObject);
//									for (String str : (String[]) ipObject) {
//										System.out.println("" + str);
//
//										InetAddress address = InetAddress.getByName((String) str);
//
//										if (address instanceof Inet4Address) {
//											ipV4 = (String) str;
//											// your IP is IPv4
//										} else if (address instanceof Inet6Address) {
//											// ipv6 = (String) str;
//											// your IP is IPv6
//										}
//									}
//								} else if (ipObject instanceof ArrayList) {
//
//									for (String str : (ArrayList<String>) ipObject) {
//										System.out.println("" + str);
//
//										InetAddress address = InetAddress.getByName((String) str);
//
//										if (address instanceof Inet4Address) {
//											ipV4 = (String) str;
//											// your IP is IPv4
//										} else if (address instanceof Inet6Address) {
//											// ipv6 = (String) str;
//											// your IP is IPv6
//										}
//
//									}
//
//								} else {
//
//									ipV4 = (String) ipObject;
//								}
//
//								ob.put("Hostip", ipV4);
//							} else {
//
//								if (objectip.containsKey("name")) {
//
//									ob.put("Hostip", objectip.get("name"));
//								} else {
//									ob.put("Hostip", "NA");
//								}
//								System.out.println("[INFO] String []" + ob);
//
//							}
//
//						} else {
//							ob.put("Hostip", "NA");
//						}
//						ob.put("Message", sourceAsMap.get("message"));
//						arr.put(ob);
//						// alleventdata.add(hit.getSourceAsString());
//
//					}
//
//				}
//			}
//		} catch (Exception e) {
//			e.printStackTrace();
//		}
//		ElasticConnection.closeconnection();
//		System.out.println("viewAllEventListing42 alert:" + arr);
//		return arr;
//	}

	public JSONArray alerts(QueryFilters filter, ArrayList<Conditions> fieldFilters, Field_SET fieldofset)
			throws IOException {

		// System.out.println("inside Alerts_By_Name methd::::::::::");
		JSONObject ob = null;
		JSONArray topSrcIP = new JSONArray();
		String LogofSource = null;
		List<String> alleventdata = null;

		JSONArray arr = null;
		JSONArray inarray = null;
		try {

			String fieldname2 = "kibana.alert.rule.name";

			// SearchRequest searchRequest = new
			// SearchRequest(".alerts-security.alerts-default");

			JSONArray finalarray = null;

			JSONObject docs = null;

			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			searchSourceBuilder.query(QueryBuilders.matchAllQuery());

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
//									JSONArray jsonArray = new JSONArray();
							JSONObject ob1 = new JSONObject();
							ob1.put("rules", bucket.getKey().toString());
//									 jsonArray.put(bucket.getDocCount());
							topSrcIP.put(ob1);

						}
					}
				}

			}

		} catch (Exception e) {
			e.printStackTrace();
		}
		ElasticConnection.closeconnection();
		// System.out.println("in final_jarray method: " + final_jarray);
		return topSrcIP;

	}

	public JSONArray getDestipRecords() throws Exception {

		String fieldname2 = "destination.ip.keyword";

		// Build the range query
		RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");

		// Build the match all query
		BoolQueryBuilder boolQuery = QueryBuilders.boolQuery().must(rangeQuery).must(QueryBuilders.matchAllQuery())
				.must(QueryBuilders.termsQuery("winlog.computer_name.keyword", DeviceType.list));
		JSONArray finalarray = null;
		JSONArray arr = null;

		JSONObject docs = null;

		Map<Long, String> mp = new HashMap<>();

		SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
		searchSourceBuilder.query(boolQuery);
		// System.out.println("in fieldtype == groupBy ");
		TermsAggregationBuilder termsBuilder = AggregationBuilders.terms("group_by_field").field(fieldname2);
		ValueCountAggregationBuilder countBuilder = AggregationBuilders.count("group_count").field(fieldname2);

		termsBuilder.subAggregation(countBuilder);

		searchSourceBuilder.aggregation(termsBuilder);
		// System.out.println("searchSourceBuilder pp "+searchSourceBuilder);

		searchSourceBuilder.from(0);
		searchSourceBuilder.size(10);

		searchSourceBuilder.trackTotalHits(true);

		SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder);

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

			// System.out.println(" fieldtype=froupBy ");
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
//                                    object.put("log_" + bucket.getKey().toString(), bucket.getDocCount());
//                                                            object.put("name", bucket.getKey().toString());
						mp.put(bucket.getDocCount(), bucket.getKey().toString());
//                                                            object.put("y", bucket.getDocCount());
//                                                            object.put("onclick",
//                                                                            "<a href='#' style='color:white;'   data-target='#modal-editdevice' data-toggle='modal' onclick='viewdestinationip(\""
//                                                                                            + bucket.getKey().toString() + "\")'>" + bucket.getKey().toString()
//                                                                                            + "</a>");
//
//                                                            arr.put(object);
//                                                            finalarray.put(object);
						// System.out.println("json array :::" + finalarray);
					}
				}
			}

			for (Map.Entry<Long, String> mapElement : mp.entrySet()) {
				object = new JSONObject();
//                                                    object.put("log_" + bucket.getKey().toString(), bucket.getDocCount());
				object.put("name", mapElement.getValue());
//                                                                            mp.put(bucket.getDocCount(), bucket.getKey().toString());
				object.put("y", mapElement.getKey().toString());
				object.put("onclick",
						"<a href='#' style='color:white;'   data-target='#modal-editdevice' data-toggle='modal' onclick='viewdestinationip(\""
								+ mapElement.getValue() + "\")'>" + mapElement.getValue() + "</a>");

				arr.put(object);
				finalarray.put(object);

//                                        String key = mapElement.getKey();

				// Adding some bonus marks to all the students
//                                        int value = (mapElement.getValue() + 10);

				// Printing above marks corresponding to
				// students names
//                                        System.out.println(key + " : " + value);
			}

		}
		ElasticConnection.closeconnection();

		return finalarray;
	}

//	public JSONArray Alerts_By_Name1() throws IOException {
//
//		JSONArray arr = new JSONArray();
//
//		try {
//
//			RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");
//
//			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
//			// TermsQueryBuilder termsQuery1 = QueryBuilders.termsQuery("host.hostname",
//			// DeviceType.list);
//
//			BoolQueryBuilder boolQuery1 = QueryBuilders.boolQuery().must(rangeQuery);
//			searchSourceBuilder.query(boolQuery1);
////
////           // Create the terms aggregation
//			TermsAggregationBuilder aggregation = AggregationBuilders.terms("kibana.alert.rule.name_group")
//					.field("kibana.alert.rule.name").size(1000);
//
//			// Add the aggregation to the search source builder
//			searchSourceBuilder.aggregation(aggregation);
//			SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder,
//					ElasticConnection.ALERT_INDEX);
////			System.out.println("searchResponse" + searchResponse);
//			if (searchResponse != null && searchResponse.getAggregations() != null) {
//
//				// Process the aggregation result
//
//				Terms computerNameTerms = searchResponse.getAggregations().get("kibana.alert.rule.name_group");
//				System.out.println("computerNameTerms" + computerNameTerms.getBuckets());
//				for (Terms.Bucket bucket : computerNameTerms.getBuckets()) {
//					String computerName = bucket.getKeyAsString();
//					long eventCount = bucket.getDocCount();
//					// System.out.println("Computer Name: " + computerName + ", Event Count: " +
//					// eventCount);
//					JSONObject object = new JSONObject();
////           object.put("log_" + bucket.getKey().toString(), bucket.getDocCount());
////					object.put("name", computerName);
//
//					String str = computerName;
//
//					StringBuilder sb = new StringBuilder();
//					for (int i = 0; i < str.length(); i++) {
//
//						if (i > 0 && (i % 40 == 0)) {
//							sb.append("<br>");
//						}
//
//						sb.append(str.charAt(i));
//					}
//
//					str = sb.toString();
//					System.out.println(str.length());
//					System.out.println(str);
//
//					System.out.println("insdie_forloop__result :: " + str);
//					object.put("name", str);
//					object.put("y", eventCount);
//
//					arr.put(object);
//				}
//			} else {
//				JSONObject docs = new JSONObject();
//				// arr = new JSONArray();
//				docs.put("response", "404");
//				docs.put("error", "no condition provided");
//				docs.put("totalHits", "0");
//				arr.put(docs);
//			}
//
//			System.out.println("arr jsonData:" + arr);
//
//			// System.out.println(" of sourceip :::");
//			// System.out.println("arr of sourceip ::: " + arr);
//
//		} catch (Exception e) {
//			e.printStackTrace();
//		}
//		ElasticConnection.closeconnection();
//		// System.out.println("in final_jarray method: " + final_jarray);
//		return arr;
//
//	}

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
			SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder,
					ElasticConnection.ALERT_INDEX);
			if (searchResponse.getHits().getTotalHits().value > 0) {

				SearchHit[] hits = searchResponse.getHits().getHits();

				for (SearchHit hit : hits) {

					alleventdata.add(hit.getSourceAsString());

				}
				LogofSource = alleventdata.toString();
				arr2 = new JSONArray(LogofSource);
				// System.out.println("viewAllEventListing42 data:"+arr2);

			}

		} catch (Exception e) {
			e.printStackTrace();
		}
		ElasticConnection.closeconnection();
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
			SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder);

			if (searchResponse.getHits().getTotalHits().value > 0) {

				SearchHit[] hits = searchResponse.getHits().getHits();

				for (SearchHit hit : hits) {

					alleventdata.add(hit.getSourceAsString());

				}
				LogofSource = alleventdata.toString();
				arr2 = new JSONArray(LogofSource);
				// System.out.println("viewAllEventListing42 data:"+arr2);

			}

		} catch (Exception e) {
			e.printStackTrace();
		}
		ElasticConnection.closeconnection();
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
			SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder);

			if (searchResponse.getHits().getTotalHits().value > 0) {

				SearchHit[] hits = searchResponse.getHits().getHits();

				for (SearchHit hit : hits) {

					alleventdata.add(hit.getSourceAsString());

				}
				LogofSource = alleventdata.toString();
				arr2 = new JSONArray(LogofSource);
				// System.out.println("viewAllEventListing42 data:"+arr2);

			}

		} catch (Exception e) {
			e.printStackTrace();
		}
		ElasticConnection.closeconnection();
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

			SearchRequest searchRequest = new SearchRequest("winlogbeat-logdata2");

			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();

//            SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			searchSourceBuilder.query(QueryBuilders.matchQuery("host.ip.keyword", rulename));
			searchSourceBuilder.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));
//            searchSourceBuilder.trackTotalHits(true);
			searchSourceBuilder.from(0);
			searchSourceBuilder.size(100);

			searchRequest.source(searchSourceBuilder);

			searchSourceBuilder.trackTotalHits(true);
			SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder);

			if (searchResponse.getHits().getTotalHits().value > 0) {

				SearchHit[] hits = searchResponse.getHits().getHits();

				for (SearchHit hit : hits) {

					alleventdata.add(hit.getSourceAsString());

				}
				LogofSource = alleventdata.toString();
				arr2 = new JSONArray(LogofSource);
				// System.out.println("viewAllEventListing42 data:"+arr2);

			}

		} catch (Exception e) {
			e.printStackTrace();
		}
		ElasticConnection.closeconnection();
		return arr2;
	}

	public JSONArray distinctsourceipdestip_new() {

		JSONObject ob = null;
		JSONArray arr = null;

		// Build the range query
		RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");

		// Define the distinct count aggregation
		AggregationBuilder aggregation = AggregationBuilders.cardinality("distinct_count").field("host.ip.keyword");

		// Define the distinct count aggregation
		AggregationBuilder aggregation11 = AggregationBuilders.cardinality("distinct_count")
				.field("destination.ip.keyword");

		SearchSourceBuilder sourceBuilder = new SearchSourceBuilder();
		sourceBuilder.query(QueryBuilders.boolQuery().must(rangeQuery).must(QueryBuilders.matchAllQuery())); // Combine
																												// the
																												// range
																												// and
																												// matchAll
																												// queries
		SearchSourceBuilder sourceBuilder_target = new SearchSourceBuilder();
		sourceBuilder_target.query(QueryBuilders.boolQuery().must(rangeQuery).must(QueryBuilders.matchAllQuery()));

		sourceBuilder.aggregation(aggregation);
		sourceBuilder_target.aggregation(aggregation11);
		String[] p = { "winlogbeat-*", "filebeat-*" };

		// SearchRequest searchRequest = new
		// SearchRequest(".alerts-security.alerts-default");
		// SearchRequest searchRequest = new SearchRequest(p); // p is the array of
		// indices

		// SearchRequest searchRequest1 = new SearchRequest(p); // p is the array of
		// indices

		try {
			// Execute the distinct count query
			SearchResponse searchResponse = ElasticConnection.searchrequest(sourceBuilder, p[0]);
			SearchResponse searchResponse1 = ElasticConnection.searchrequest(sourceBuilder_target, p[1]);
			// Process searchResponse as needed
			// System.out.println("searchResponse ::"+searchResponse.toString());
			// Parse the response to get the distinct count value
			Cardinality aggregation1 = searchResponse.getAggregations().get("distinct_count");
			long distinctCount = aggregation1.getValue();

			Cardinality aggregation_target = searchResponse1.getAggregations().get("distinct_count");
			long distinctCount_target = aggregation_target.getValue();

			// System.out.println("Distinct Count: " + distinctCount);

			ob = new org.json.JSONObject();
			ob.put("data", distinctCount);
			ob.put("data_target", distinctCount_target);
			arr = new JSONArray();
			arr.put(ob);

		} catch (Exception e) {
			e.printStackTrace();
		}

		// Close the Elasticsearch client
		try {

		} catch (Exception e) {
			e.printStackTrace();
		}
		ElasticConnection.closeconnection();
		// System.out.println("arr of DISTINCT SOURCES::" + arr);
		return arr;
	}

//	public String CreateIndex(String case_Name, String Tags, String Category, String Severity, String Description) {
//		String result="";
//				try {
//
//					MyData data = new MyData();
//					// data.setMessage("Hello, Elasticsearch3!");
//					data.setName(case_Name);
//					data.setTags(Tags);
//					data.setCategory(Category);
//					data.setSeverity(Severity);
//					data.setDescription(Description);
////		            
//					ZonedDateTime now = ZonedDateTime.now();
//					DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'");
//					data.setTimestamp(formatter.format(now));
////		            // Convert the POJO object to JSON
//					ObjectMapper objectMapper = new ObjectMapper();
//					//System.out.println("data:" + data);
//					String jsonDocument = objectMapper.writeValueAsString(data);
//					String indexName = ElasticConnection.CASE_INDEX;
//					IndexRequest indexRequest = new IndexRequest(indexName).source(jsonDocument, XContentType.JSON);
//					IndexResponse indexResponse =null;
//					try {
//					indexResponse = ElasticConnection.getConnection().index(indexRequest, RequestOptions.DEFAULT);
//					}
//					catch(Exception e) {
//						e.printStackTrace();
//						result="success";
//					}
//				//	System.out.println("Response content: " + indexResponse.toString());
//					// QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");
//					
//
//				} catch (IOException e) {
//					e.printStackTrace();
//				} 
//				ElasticConnection.closeconnection();
//				return result;
//
//			}

//	public JSONArray showallcases_elastic() {
//
//		JSONArray arr2 = new JSONArray();
//		System.out.println("inside showallcases_elastic methd::::::::::");
//		JSONObject ob = null;
//		JSONArray arr = null;
//		String LogofSource = null;
//		List<String> alleventdata = null;
//		try {
//
//			String currentDate = LocalDate.now().format(DateTimeFormatter.ISO_LOCAL_DATE);
//
//			// Create a RangeQueryBuilder for the date range comparison
//			RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from(currentDate + "T00:00:00.000Z") // Start
//																														// of
//																														// the
//																														// current
//																														// day
//					.to(currentDate + "T23:59:59.999Z"); // End of the current day
//
//			// SearchRequest searchRequest = new SearchRequest("elastic_add_case1");
//
//			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
//			alleventdata = new ArrayList<>();
//			// Create a boolean query to combine the range query and match all query
//			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery().must(rangeQuery).must(QueryBuilders.matchAllQuery());
//			// BoolQueryBuilder boolQuery =
//			// QueryBuilders.boolQuery().must(QueryBuilders.matchAllQuery());
//
//			// BoolQueryBuilder boolQuery =
//			// QueryBuilders.boolQuery().must(QueryBuilders.matchAllQuery());
//			// Create a boolean query with the match all query
//			// BoolQueryBuilder boolQuery =
//			// QueryBuilders.boolQuery().must(QueryBuilders.matchAllQuery());
//			searchSourceBuilder.query(boolQuery); // Set the combined boolean query as the search source
//			searchSourceBuilder.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));
//
//			searchSourceBuilder.from(0);
//			searchSourceBuilder.size(100);
//
//			// searchRequest.source(searchSourceBuilder);
//
//			searchSourceBuilder.trackTotalHits(true);
//			SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder,
//					ElasticConnection.CASE_INDEX);
//
//			// System.out.println("searchResponse:"+searchResponse);
//			if (searchResponse != null) {
//				if (searchResponse.getHits().getTotalHits().value > 0) {
//
//					SearchHit[] hits = searchResponse.getHits().getHits();
//
//					for (SearchHit hit : hits) {
//						alleventdata.add(hit.getSourceAsString());
//						// System.out.println("cases data:" + hit.getSourceAsString());
//						// arr2.put(hit.getSourceAsString());
//
//					}
//					LogofSource = alleventdata.toString();
//					arr2 = new JSONArray(LogofSource);
//					// System.out.println("case array :" + arr2);
//
//				}
//			} else {
//				arr2 = new JSONArray(); // Initialize an empty JSON array
//			}
//
//		} catch (Exception e) {
//			System.out.println("Exception cases:" + e);
//			e.printStackTrace();
//			System.out.println("Exception cases printStackTrace:" + e);
//		}
//		System.out.println("cases data final:" + arr2);
//		ElasticConnection.closeconnection();
//		return arr2;
//	}

	public JSONArray hostlisting(String destinationip) {

		// TODO Auto-generated method stub

		JSONArray arr = null;

		try {

			String[] fieldsToFetch = { "@timestamp", "agent.type", "host.name", "message", "destination.ip" };

			// SearchRequest searchRequest = new SearchRequest("winlogbeat-logdata2");

			SearchSourceBuilder sourceBuilder = new SearchSourceBuilder()
					.query(QueryBuilders.matchQuery("destination.ip", destinationip));

			sourceBuilder.fetchSource(fieldsToFetch, null);

			// searchRequest.source(sourceBuilder);
//			alleventdata = new ArrayList<>();

			SearchResponse searchResponse = ElasticConnection.searchrequest(sourceBuilder);

			SearchHits hits = searchResponse.getHits();
			JSONObject ob = null;
			arr = new JSONArray();
//			System.out.println(
//					"searchResponse.getHits().getTotalHits().value" + searchResponse.getHits().getTotalHits().value);
			if (searchResponse.getHits().getTotalHits().value > 0) {

				for (SearchHit hit : hits.getHits()) {

					ob = new JSONObject();
					String id = hit.getId(); // Get document ID

					Map<String, Object> sourceAsMap = hit.getSourceAsMap();
//					ob.put("alertreason", sourceAsMap.get("kibana.alert.reason").toString());
//					ob.put("datetime", sourceAsMap.get("@timestamp").toString());
//					ob.put("rulename", sourceAsMap.get("kibana.alert.rule.name").toString());
//					ob.put("severity", sourceAsMap.get("kibana.alert.severity").toString());
//
//					int objectrisk = (int) sourceAsMap.get("kibana.alert.risk_score");
//					ob.put("risk", objectrisk);

					Map<Object, Object> object2 = (Map<Object, Object>) sourceAsMap.get("host");
					Map<Object, Object> agent = (Map<Object, Object>) sourceAsMap.get("agent");
					Map<Object, Object> destination = (Map<Object, Object>) sourceAsMap.get("destination");

					String hostname = (String) object2.get("name");

//					String ip = (String) object2.get("ip");

					ob.put("id", id);
					ob.put("type1", "<i class='fa fa-solid fa-expand'></i>");

					ob.put("type", agent.get("type").toString());
					if (sourceAsMap.get("message") == null) {
						ob.put("message", "NA");
					} else {
						ob.put("message", sourceAsMap.get("message").toString());
					}

//					ob.put("message", sourceAsMap.get("message").toString());
					ob.put("hostname", hostname);
					ob.put("ip", destination.get("ip").toString());
					ob.put("timestamp", sourceAsMap.get("@timestamp").toString());

					arr.put(ob);

				}

			}
		} catch (Exception e) {
			e.printStackTrace();
		}
		ElasticConnection.closeconnection();
		return arr;
//	
//		JSONArray arr=null;
//		return arr;

	}

	public JSONArray sourcelisting(String destinationip) {

		// TODO Auto-generated method stub

		JSONArray arr = null;

		try {

			String[] fieldsToFetch = { "@timestamp", "agent.type", "host.name", "message" };

			SearchRequest searchRequest = new SearchRequest("winlogbeat-logdata2");

			SearchSourceBuilder sourceBuilder = new SearchSourceBuilder()
					.query(QueryBuilders.matchQuery("host.ip.keyword", destinationip));

			sourceBuilder.fetchSource(fieldsToFetch, null);

			// searchRequest.source(sourceBuilder);
//			alleventdata = new ArrayList<>();

			SearchResponse searchResponse = ElasticConnection.searchrequest(sourceBuilder);

			SearchHits hits = searchResponse.getHits();
			JSONObject ob = null;
			arr = new JSONArray();
//			System.out.println(
//					"searchResponse.getHits().getTotalHits().value" + searchResponse.getHits().getTotalHits().value);
			if (searchResponse.getHits().getTotalHits().value > 0) {

				for (SearchHit hit : hits.getHits()) {

					ob = new JSONObject();
					String id = hit.getId(); // Get document ID

					Map<String, Object> sourceAsMap = hit.getSourceAsMap();
//					ob.put("alertreason", sourceAsMap.get("kibana.alert.reason").toString());
//					ob.put("datetime", sourceAsMap.get("@timestamp").toString());
//					ob.put("rulename", sourceAsMap.get("kibana.alert.rule.name").toString());
//					ob.put("severity", sourceAsMap.get("kibana.alert.severity").toString());
//
//					int objectrisk = (int) sourceAsMap.get("kibana.alert.risk_score");
//					ob.put("risk", objectrisk);

					Map<Object, Object> object2 = (Map<Object, Object>) sourceAsMap.get("host");
					Map<Object, Object> agent = (Map<Object, Object>) sourceAsMap.get("agent");
//					Map<Object, Object> destination = (Map<Object, Object>) sourceAsMap.get("destination");

					String hostname = (String) object2.get("name");

//					String ip = (String) object2.get("ip");

					ob.put("id", id);
					ob.put("type1", "<i class='fa fa-solid fa-expand'></i>");

					ob.put("type", agent.get("type").toString());
					if (sourceAsMap.get("message") == null) {
						ob.put("message", "NA");
					} else {
						ob.put("message", sourceAsMap.get("message").toString());
					}

					ob.put("hostname", hostname);
//					ob.put("ip", destination.get("ip").toString());
					ob.put("timestamp", sourceAsMap.get("@timestamp").toString());

					arr.put(ob);

				}

//			
			}
//			
		} catch (Exception e) {
			e.printStackTrace();
		}
		ElasticConnection.closeconnection();
		return arr;
//	
//		JSONArray arr=null;
//		return arr;

	}

	public JSONArray rulelisting(String destinationip) {

		// TODO Auto-generated method stub

		JSONArray arr = null;

		try {

			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();

			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();

			// Add a "must" clause to match the host using a wildcard pattern on all fields
			// boolQuery.must(QueryBuilders.queryStringQuery("*" + ip + "*"));
			// TermsQueryBuilder termsQuery1 = QueryBuilders.termsQuery("host.ip.keyword",
			// hostname);

			String[] fieldsToFetch = { "kibana.alert.reason", "@timestamp", "kibana.alert.rule.name",
					"kibana.alert.severity", "kibana.alert.risk_score", "host.hostname" };

//			SearchRequest searchRequest = new SearchRequest(".alerts-security.alerts-default");

			TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.rule.name", destinationip);
			// Apply the RangeQueryBuilder to filter by timestamp within a specified date
			// range
			RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");
			boolQuery.must(rangeQuery);
			// boolQuery.must(termsQuery1);
			boolQuery.must(termsQuery2);
			searchSourceBuilder.query(boolQuery);

			searchSourceBuilder.sort("@timestamp", SortOrder.DESC);
			searchSourceBuilder.size(200);

			searchSourceBuilder.fetchSource(fieldsToFetch, null);

//			searchRequest.source(sourceBuilder);
//			alleventdata = new ArrayList<>();

			SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder,
					ElasticConnection.ALERT_INDEX);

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

			}
//			
		} catch (Exception e) {
			e.printStackTrace();
		}
		ElasticConnection.closeconnection();
		return arr;

	}

	public JSONArray mitreevents() {

		JSONArray arr1 = new JSONArray();
		String severityField = "kibana.alert.severity";
		Instant fifteenDaysAgo = Instant.now().minus(7, ChronoUnit.DAYS);
		Instant currentDate = Instant.now();

		// Convert Instant values to milliseconds
		long fifteenDaysAgoMillis = fifteenDaysAgo.toEpochMilli();
		long currentDateMillis = currentDate.toEpochMilli();
//		TermsQueryBuilder termsQuery1 = QueryBuilders.termsQuery("host.name", DeviceType.list);

		// Create a search source builder with a date math range query
		SearchSourceBuilder sourceBuilder = new SearchSourceBuilder().query(
				QueryBuilders.boolQuery().filter(QueryBuilders.rangeQuery("@timestamp").from("now-7d/d").to("now/d")))
				.size(0); // Set size to 0 to only retrieve aggregations

		// Create a date histogram aggregation by day with extended bounds
		sourceBuilder.aggregation(AggregationBuilders.dateHistogram("date_histogram").field("@timestamp")
				.calendarInterval(DateHistogramInterval.DAY).minDocCount(0)
				.extendedBounds(new LongBounds(fifteenDaysAgoMillis, currentDateMillis)) // Set extended bounds as
																							// LongBounds
				.subAggregation(AggregationBuilders.terms("severity_agg").field(severityField)));

		try {
			Map<String, String> mp = new HashMap<>();
			SearchResponse searchResponse = ElasticConnection.searchrequest(sourceBuilder,
					ElasticConnection.ALERT_INDEX);

			Aggregations aggregations = searchResponse.getAggregations();
			Histogram dateHistogram = aggregations.get("date_histogram");

			Map<String, Map<String, Long>> dateSeverityCounts = new HashMap<>();
			long sumofevents = 0;
			JSONObject ob = null;

			for (Histogram.Bucket dateBucket : dateHistogram.getBuckets()) {
				String date = dateBucket.getKeyAsString();
				Terms severityAggregation = dateBucket.getAggregations().get("severity_agg");

				Map<String, Long> severityCounts = new HashMap<>();

				for (Terms.Bucket severityBucket : severityAggregation.getBuckets()) {
//					String severityLevel = severityBucket.getKeyAsString();
//					ob = new JSONObject();
//					long docCount = severityBucket.getDocCount();
//					sumofevents += docCount;
//					ob.put(date, docCount);
//					mp.put("date", );
					mp.put(date, Long.toString(severityBucket.getDocCount()));
//					arr1.put(ob);
				}

			}
			JSONObject object1 = null;
			for (Map.Entry<String, String> m : mp.entrySet()) {
				;

				object1.put(m.getKey(), m.getValue());
				arr1.put(object1);
			}

		} catch (Exception e) {
			System.err.println("Error executing Elasticsearch query: " + e.getMessage());
		}
		ElasticConnection.closeconnection();
		return arr1;

	}

	public JSONArray areagraph() {
		JSONArray arr = new JSONArray();

		// Define the index name and severity field
		// String indexName = ".alerts-security.alerts-default";
		// String severityField = "kibana.alert.severity";
		Instant fifteenDaysAgo = Instant.now().minus(6, ChronoUnit.DAYS);
		Instant currentDate = Instant.now();

		// Convert Instant values to milliseconds
		long fifteenDaysAgoMillis = fifteenDaysAgo.toEpochMilli();
		long currentDateMillis = currentDate.toEpochMilli();
		// TermsQueryBuilder termsQuery1 = QueryBuilders.termsQuery("host.name",
		// DeviceType.list);

		// Create a search source builder with a date math range query
		SearchSourceBuilder sourceBuilder = new SearchSourceBuilder().query(
				QueryBuilders.boolQuery().filter(QueryBuilders.rangeQuery("@timestamp").from("now-6d/d").to("now/d")))
				.size(0); // Set size to 0 to only retrieve aggregations

		// Create a date histogram aggregation by day with extended bounds
		sourceBuilder.aggregation(AggregationBuilders.dateHistogram("date_histogram").field("@timestamp")
				.calendarInterval(DateHistogramInterval.DAY).minDocCount(0)
				.extendedBounds(new LongBounds(fifteenDaysAgoMillis, currentDateMillis)) // Set extended bounds as
																							// LongBounds
				.subAggregation(AggregationBuilders.terms("severity_agg").field("kibana.alert.severity")));

		try {
			// Execute the search request
			SearchResponse searchResponse = ElasticConnection.searchrequest(sourceBuilder,
					ElasticConnection.ALERT_INDEX);

			// Process the search response here
			Aggregations aggregations = searchResponse.getAggregations();
			Histogram dateHistogram = aggregations.get("date_histogram");

			// Create a map to store severity counts for each date
			Map<String, Map<String, Long>> dateSeverityCounts = new HashMap<>();

			for (Histogram.Bucket dateBucket : dateHistogram.getBuckets()) {
				String date = dateBucket.getKeyAsString();
				Terms severityAggregation = dateBucket.getAggregations().get("severity_agg");

				// Create a map to store severity counts for the current date
				Map<String, Long> severityCounts = new HashMap<>();

				for (Terms.Bucket severityBucket : severityAggregation.getBuckets()) {
					String severityLevel = severityBucket.getKeyAsString();
					long docCount = severityBucket.getDocCount();
					severityCounts.put(severityLevel, docCount);

				}

				// Store the severity counts for the current date in the map
				dateSeverityCounts.put(date, severityCounts);
			}

			Map<String, Map<String, Long>> sortedDateSeverityCounts = dateSeverityCounts.entrySet().stream()
					.sorted((entry1, entry2) -> entry1.getKey().compareTo(entry2.getKey())) // Reverse order sorting
					.collect(Collectors.toMap(Map.Entry::getKey, Map.Entry::getValue, (e1, e2) -> e1,
							LinkedHashMap::new));

			// Print the date and severity counts in descending order
			for (Map.Entry<String, Map<String, Long>> entry : sortedDateSeverityCounts.entrySet()) {
				String date = entry.getKey();
				Map<String, Long> severityCounts = entry.getValue();
				JSONObject jobj = new JSONObject();

				jobj.put("Date1", entry.getKey());
				for (Entry<String, Long> entry1 : severityCounts.entrySet()) {
					jobj.put(entry1.getKey(), entry1.getValue());
					// arr.put(jobj);
				}
				arr.put(jobj);
				// System.out.println("Date: " + date + ", Severity Counts: " + severityCounts);
			}
			System.out.println("Arrya final: " + arr);
		} catch (Exception e) {
			System.err.println("Error executing Elasticsearch query: " + e.getMessage());
		}
		ElasticConnection.closeconnection();
		return arr;
	}

	public JSONArray graphAllEvents(String timerange) {

		JSONArray arr = new JSONArray();

		SearchSourceBuilder sourceBuilder = new SearchSourceBuilder();

		if (timerange.contains("m")) {

			if (timerange.length() == 2) {

				System.out.println("2 length>>>>>>>");
				timerange = timerange.substring(0, 1);
			} else if (timerange.length() == 3) {
				System.out.println("3 length>>>>>>>");
				timerange = timerange.substring(0, 2);

			}

			System.out.println("fifteen minutes ago");

			long minutesValue = Long.parseLong(timerange);
			Instant minutes = Instant.now().minus(minutesValue, ChronoUnit.MINUTES);
			Instant currentDate = Instant.now();

			// Convert Instant values to milliseconds
			long fifteenDaysAgoMillis = minutes.toEpochMilli();
			long currentDateMillis = currentDate.toEpochMilli();

			sourceBuilder.aggregation(AggregationBuilders.dateHistogram("date_histogram").field("@timestamp")
					.calendarInterval(DateHistogramInterval.MINUTE).minDocCount(0)
					.extendedBounds(new LongBounds(fifteenDaysAgoMillis, currentDateMillis)) // Set extended bounds as
																								// LongBounds
					.subAggregation(AggregationBuilders.terms("severity_agg").field("message")));

		} else if (timerange.contains("h")) {

			if (timerange.length() == 2) {
				timerange = timerange.substring(0, 1);
			} else if (timerange.length() == 3) {
				timerange = timerange.substring(0, 2);

			}

//			timerange = timerange.substring(0, 1);
			long hoursValue = Long.parseLong(timerange);

			Instant minutes = Instant.now().minus(hoursValue, ChronoUnit.HOURS);
			Instant currentDate = Instant.now();

			// Convert Instant values to milliseconds
			long fifteenDaysAgoMillis = minutes.toEpochMilli();
			long currentDateMillis = currentDate.toEpochMilli();

			sourceBuilder.aggregation(AggregationBuilders.dateHistogram("date_histogram").field("@timestamp")
					.calendarInterval(DateHistogramInterval.HOUR).minDocCount(0)
					.extendedBounds(new LongBounds(fifteenDaysAgoMillis, currentDateMillis)) // Set extended bounds as
																								// LongBounds
					.subAggregation(AggregationBuilders.terms("severity_agg").field("message")));
		} else if (timerange.contains("d")) {

//			timerange = timerange.substring(0, 1);

			if (timerange.length() == 2) {
				timerange = timerange.substring(0, 1);
			} else if (timerange.length() == 3) {
				timerange = timerange.substring(0, 2);

			}
			long dayValue = Long.parseLong(timerange);
			Instant minutes = Instant.now().minus(dayValue, ChronoUnit.DAYS);
			Instant currentDate = Instant.now();

			// Convert Instant values to milliseconds
			long fifteenDaysAgoMillis = minutes.toEpochMilli();
			long currentDateMillis = currentDate.toEpochMilli();

			sourceBuilder.aggregation(AggregationBuilders.dateHistogram("date_histogram").field("@timestamp")
					.calendarInterval(DateHistogramInterval.DAY).minDocCount(0)
					.extendedBounds(new LongBounds(fifteenDaysAgoMillis, currentDateMillis)) // Set extended bounds as
																								// LongBounds
					.subAggregation(AggregationBuilders.terms("severity_agg").field("message")));
		} else if (timerange.contains("w")) {

			if (timerange.length() == 2) {
				timerange = timerange.substring(0, 1);
			} else if (timerange.length() == 3) {
				timerange = timerange.substring(0, 2);

			}

//			timerange = timerange.substring(0, 1);
			long weekValue = Long.parseLong(timerange);
			Instant minutes = Instant.now().minus(weekValue * 7, ChronoUnit.DAYS);
			Instant currentDate = Instant.now();

			// Convert Instant values to milliseconds
			long fifteenDaysAgoMillis = minutes.toEpochMilli();
			long currentDateMillis = currentDate.toEpochMilli();

			sourceBuilder.aggregation(AggregationBuilders.dateHistogram("date_histogram").field("@timestamp")
					.calendarInterval(DateHistogramInterval.DAY).minDocCount(0)
					.extendedBounds(new LongBounds(fifteenDaysAgoMillis, currentDateMillis)) // Set extended bounds as
																								// LongBounds
					.subAggregation(AggregationBuilders.terms("severity_agg").field("message")));
		} else if (timerange.contains("y")) {

			if (timerange.length() == 2) {
				timerange = timerange.substring(0, 1);
			} else if (timerange.length() == 3) {
				timerange = timerange.substring(0, 2);

			}

//			timerange = timerange.substring(0, 1);
			long yearValue = Long.parseLong(timerange);
			Instant minutes = Instant.now().minus(yearValue, ChronoUnit.YEARS);
			Instant currentDate = Instant.now();

			// Convert Instant values to milliseconds
			long fifteenDaysAgoMillis = minutes.toEpochMilli();
			long currentDateMillis = currentDate.toEpochMilli();

			sourceBuilder.aggregation(AggregationBuilders.dateHistogram("date_histogram").field("@timestamp")
					.calendarInterval(DateHistogramInterval.YEAR).minDocCount(0)
					.extendedBounds(new LongBounds(fifteenDaysAgoMillis, currentDateMillis)) // Set extended bounds as
																								// LongBounds
					.subAggregation(AggregationBuilders.terms("severity_agg").field("message")));
		} else {

			if (timerange.length() == 2) {
				timerange = timerange.substring(0, 1);
			} else if (timerange.length() == 3) {
				timerange = timerange.substring(0, 2);

			}
//			timerange = timerange.substring(0, 1);
			long todays = Long.parseLong(timerange);

			Instant minutes = Instant.now().minus(todays, ChronoUnit.HOURS);
			Instant currentDate = Instant.now();

			// Convert Instant values to milliseconds
			long fifteenDaysAgoMillis = minutes.toEpochMilli();
			long currentDateMillis = currentDate.toEpochMilli();

			sourceBuilder.aggregation(AggregationBuilders.dateHistogram("date_histogram").field("@timestamp")
					.calendarInterval(DateHistogramInterval.HOUR).minDocCount(0)
					.extendedBounds(new LongBounds(fifteenDaysAgoMillis, currentDateMillis)) // Set extended bounds as
																								// LongBounds
					.subAggregation(AggregationBuilders.terms("severity_agg").field("host")));

		}

		sourceBuilder.size(500);

		SearchResponse searchResponse = ElasticConnection.searchrequest(sourceBuilder);

		// Process the search response here
		Aggregations aggregations = searchResponse.getAggregations();
		Histogram dateHistogram = aggregations.get("date_histogram");

		// Create a map to store severity counts for each date
		Map<String, Map<String, Long>> dateSeverityCounts = new HashMap<>();

		for (Histogram.Bucket dateBucket : dateHistogram.getBuckets()) {
			String date = dateBucket.getKeyAsString();
			Terms severityAggregation = dateBucket.getAggregations().get("severity_agg");

			// Create a map to store severity counts for the current date
			Map<String, Long> severityCounts = new HashMap<>();

			for (Terms.Bucket severityBucket : severityAggregation.getBuckets()) {
				String severityLevel = severityBucket.getKeyAsString();
				long docCount = severityBucket.getDocCount();
				severityCounts.put(severityLevel, docCount);

			}

			// Store the severity counts for the current date in the map
			dateSeverityCounts.put(date, severityCounts);
		}

		Map<String, Map<String, Long>> sortedDateSeverityCounts = dateSeverityCounts.entrySet().stream()
				.sorted((entry1, entry2) -> entry1.getKey().compareTo(entry2.getKey())) // Reverse order sorting
				.collect(Collectors.toMap(Map.Entry::getKey, Map.Entry::getValue, (e1, e2) -> e1, LinkedHashMap::new));

		// Print the date and severity counts in descending order
		for (Map.Entry<String, Map<String, Long>> entry : sortedDateSeverityCounts.entrySet()) {
			String date = entry.getKey();
			Map<String, Long> severityCounts = entry.getValue();
			JSONObject jobj = new JSONObject();

			jobj.put("Date1", entry.getKey());
			jobj.put("count", entry.getValue());
			arr.put(jobj);

//			System.out.println(entry.getKey());
//			for (Entry<String, Long> entry1 : severityCounts.entrySet()) {
//				jobj.put(entry1.getKey(), entry1.getValue());
//				arr.put(jobj);
			// arr.put(jobj);
//			}

			// System.out.println("Date: " + date + ", Severity Counts: " + severityCounts);
		}
//		System.out.println("Arrya final: " + arr);

		return arr;
	}

//	public String Add_NewNode8(String deviceip, String devicename, String deviceiddrp, String deviceid, String Portid,
//			String protocoleid, String Tenant, String description, String Zone_name) {
//
//		String result = "";
//		try {
//
//			System.out.println("deviceip:" + deviceip);
////			
//			SearchSourceBuilder searchSourceBuilderByDeviceIP = new SearchSourceBuilder();
//			searchSourceBuilderByDeviceIP.query(QueryBuilders.termQuery("device_ip", deviceip));
//
//			SearchResponse searchResponseByDeviceIP = ElasticConnection.searchrequest(searchSourceBuilderByDeviceIP,
//					ElasticConnection.SCOPE_INDEX);
//
//			if (searchResponseByDeviceIP != null && searchResponseByDeviceIP.getHits().getTotalHits().value > 0) {
//				result = "duplicate";
//				System.out.println("deviceip duplicate found");
//			} else {
//
//				Add_Device data = new Add_Device();
//				// data.setMessage("Hello, Elasticsearch3!");
//
//				data.setDevice_ip(deviceip);
//				data.setDevice_name(devicename);
//				data.setLog_source(deviceiddrp);
//				data.setConnector_type(deviceid);
//				data.setPort(Portid);
//				data.setProtocol(protocoleid);
//				data.setCriticality(Tenant);
//				data.setDescription(description);
//				data.setZone_name(Zone_name);
//
//				ZonedDateTime now = ZonedDateTime.now();
//				DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'");
//				data.setTimestamp(formatter.format(now));
////	            // Convert the POJO object to JSON
//				ObjectMapper objectMapper = new ObjectMapper();
//				String jsonDocument = objectMapper.writeValueAsString(data);
//
//				// Create an index request
//				IndexRequest indexRequest = new IndexRequest(ElasticConnection.SCOPE_INDEX).source(jsonDocument,
//						XContentType.JSON);
//				IndexResponse indexResponse = null;
//				try {
//					indexResponse = ElasticConnection.getConnection().index(indexRequest, RequestOptions.DEFAULT);
//				} catch (Exception e) {
//					System.out.println("Exception in add device:" + e);
//					e.printStackTrace();
//
//					result = "success";
//				}
//
//			}
//		} catch (IOException e) {
//			e.printStackTrace();
//		} finally {
//			// Close the Elasticsearch client
//
//		}
////
//
//		// System.out.println("sucess ::"+success);
//		// return success;
//		return result;
//	}

	public JSONArray getAlertHost() {
		// filebeat-datalog12 host.hostname

		JSONArray arr = null;
		org.json.JSONObject ob = null;

		List<String> alleventdata = null;
		try {

			arr = new JSONArray();

			SearchSourceBuilder sourceBuilder = new SearchSourceBuilder();

			// Use a match_all query to retrieve all documents
			sourceBuilder.query(QueryBuilders.matchAllQuery());

			// Add a terms aggregation to find distinct values
			sourceBuilder.aggregation(AggregationBuilders.terms("distinct_values").field("host.hostname.keyword"));

			// searchRequest.source(sourceBuilder);

			// Execute the search request
			SearchResponse searchResponse = ElasticConnection.searchrequest(sourceBuilder);

			// Get the terms aggregation result
			Terms distinctValues = searchResponse.getAggregations().get("distinct_values");

			// Iterate over the distinct values

			for (Terms.Bucket bucket : distinctValues.getBuckets()) {
				ob = new org.json.JSONObject();
				ob.put("rules", bucket.getKeyAsString());
//				            String distinctValue = ;
//				            long docCount = bucket.getDocCount();
//				            System.out.println("Distinct Value: " + distinctValue );
				arr.put(ob);
			}

			// Create a search request
			System.out.println("json array" + arr);

		} catch (Exception e) {
			// TODO: handle exception
		}
		ElasticConnection.closeconnection();
		return arr;

	}

//	public JSONArray distinctalert() {
//
//		JSONArray arr = null;
//		org.json.JSONObject ob = null;
//
//		List<String> alleventdata = null;
//		try {
//
//			SearchSourceBuilder sourceBuilder = new SearchSourceBuilder();
//
//			sourceBuilder.aggregation(AggregationBuilders.terms("distinct_values").field("kibana.alert.severity"));
//
//			RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");
//
//			// Build the match all query
//			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery().must(rangeQuery);
//			// .must(QueryBuilders.termsQuery("host.hostname", DeviceType.list));
//
//			sourceBuilder.query(boolQuery);
//
//			// searchRequest.source(sourceBuilder);
//
//			// Execute the search request
//			SearchResponse searchResponse = ElasticConnection.searchrequest(sourceBuilder,
//					ElasticConnection.ALERT_INDEX);
//
//			// Get the terms aggregation result
//			Terms distinctValues = searchResponse.getAggregations().get("distinct_values");
//
//			// Iterate over the distinct values
//			long sum = 0;
//			arr = new JSONArray();
//			for (Terms.Bucket bucket : distinctValues.getBuckets()) {
//				ob = new org.json.JSONObject();
//				sum += bucket.getDocCount();
//				System.out.println("inside..........");
////	        	ob.put("distinct_values",sum);
////	            String distinctValue = ;
////	            long docCount = bucket.getDocCount();
////	            System.out.println("Distinct Value: " + distinctValue );
//
//			}
//			arr.put(sum);
//			System.out.println("sum of count:::::" + sum);
//			// Close the Elasticsearch client when done
//
//		} catch (Exception e) {
//			// TODO: handle exception
//		}
//		ElasticConnection.closeconnection();
//		return arr;
//
//	}

	public JSONArray getSourceeeipRecords() throws Exception {

		String fieldname2 = "host.ip.keyword";

		// Build the range query
		RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");

		// Build the match all query
		BoolQueryBuilder boolQuery = QueryBuilders.boolQuery().must(rangeQuery).must(QueryBuilders.matchAllQuery());
		JSONArray finalarray = null;
		JSONArray arr = null;

		JSONObject docs = null;

		Map<Long, String> mp = new HashMap<>();

		SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
		searchSourceBuilder.query(boolQuery);

		// System.out.println("in fieldtype == groupBy ");
		TermsAggregationBuilder termsBuilder = AggregationBuilders.terms("group_by_field").field(fieldname2);
		ValueCountAggregationBuilder countBuilder = AggregationBuilders.count("group_count").field(fieldname2);

		termsBuilder.subAggregation(countBuilder);

		searchSourceBuilder.aggregation(termsBuilder);
		// System.out.println("searchSourceBuilder pp "+searchSourceBuilder);

		searchSourceBuilder.from(0);
		searchSourceBuilder.size(10);
		searchSourceBuilder.trackTotalHits(true);

		SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder,
				ElasticConnection.ALERT_INDEX);

		// Process searchResponse as needed
		// System.out.println("searchResponse pp>>"+searchResponse.toString());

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

			// System.out.println(" fieldtype=froupBy ");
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
//						object.put("log_" + bucket.getKey().toString(), bucket.getDocCount());
//									object.put("name", bucket.getKey().toString());
						mp.put(bucket.getDocCount(), bucket.getKey().toString());
//									object.put("y", bucket.getDocCount());
//									object.put("onclick",
//											"<a href='#' style='color:white;'   data-target='#modal-editdevice' data-toggle='modal' onclick='viewdestinationip(\""
//													+ bucket.getKey().toString() + "\")'>" + bucket.getKey().toString()
//													+ "</a>");
//
//									arr.put(object);
//									finalarray.put(object);
						// System.out.println("json array :::" + finalarray);
					}
				}
			}

			for (Map.Entry<Long, String> mapElement : mp.entrySet()) {
				object = new JSONObject();
//								object.put("log_" + bucket.getKey().toString(), bucket.getDocCount());
				object.put("name", mapElement.getValue());
//											mp.put(bucket.getDocCount(), bucket.getKey().toString());
				object.put("y", mapElement.getKey().toString());
				object.put("onclick",
						"<a href='#' style='color:white;'   data-target='#modal-editdevice' data-toggle='modal' onclick='viewdestinationip(\""
								+ mapElement.getValue() + "\")'>" + mapElement.getValue() + "</a>");

				arr.put(object);
				finalarray.put(object);

			}

		}
		ElasticConnection.closeconnection();
		return arr;
	}

	public JSONArray getSourceeeipRecordsmitre() throws Exception {

		// System.out.println("in getDestipRecords");

//		String connection = ConnectionElastic.getConnection();
//
//		String[] config = connection.split("~");
//		String elasticsearchip = config[0];
//		String elasticport = config[1];
//		String requesttype = config[2];
//		String username = config[3];
//		String password = config[4];
		String fieldname2 = "host.ip.keyword";

		// Build the range query
		RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");

		// Build the match all query
		BoolQueryBuilder boolQuery = QueryBuilders.boolQuery().must(rangeQuery).must(QueryBuilders.matchAllQuery());
		JSONArray finalarray = null;
		JSONArray arr = null;

		JSONObject docs = null;

		Map<Long, String> mp = new HashMap<>();

		SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
		searchSourceBuilder.query(boolQuery);

		// System.out.println("in fieldtype == groupBy ");
		TermsAggregationBuilder termsBuilder = AggregationBuilders.terms("group_by_field").field(fieldname2);
		ValueCountAggregationBuilder countBuilder = AggregationBuilders.count("group_count").field(fieldname2);

		termsBuilder.subAggregation(countBuilder);

		searchSourceBuilder.aggregation(termsBuilder);
		// System.out.println("searchSourceBuilder pp "+searchSourceBuilder);

		searchSourceBuilder.from(0);
		searchSourceBuilder.size(10);

		searchSourceBuilder.trackTotalHits(true);

		// System.out.println("searchRequest pp "+searchRequest);

		SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder);

		// Process searchResponse as needed
		// System.out.println("searchResponse pp>>"+searchResponse.toString());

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

			// System.out.println(" fieldtype=froupBy ");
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
//						object.put("log_" + bucket.getKey().toString(), bucket.getDocCount());
//									object.put("name", bucket.getKey().toString());
						mp.put(bucket.getDocCount(), bucket.getKey().toString());
//									object.put("y", bucket.getDocCount());
//									object.put("onclick",
//											"<a href='#' style='color:white;'   data-target='#modal-editdevice' data-toggle='modal' onclick='viewdestinationip(\""
//													+ bucket.getKey().toString() + "\")'>" + bucket.getKey().toString()
//													+ "</a>");
//
//									arr.put(object);
//									finalarray.put(object);
						// System.out.println("json array :::" + finalarray);
					}
				}
			}

			for (Map.Entry<Long, String> mapElement : mp.entrySet()) {
				object = new JSONObject();
//								object.put("log_" + bucket.getKey().toString(), bucket.getDocCount());
//											object.put("name", mapElement.getValue());
//											mp.put(bucket.getDocCount(), bucket.getKey().toString());
				object.put("y", mapElement.getKey().toString());
				object.put("onclick",
						"<a href='#' style='color:white;'   data-target='#modal-editdevice' data-toggle='modal' onclick='viewdestinationip(\""
								+ mapElement.getValue() + "\")'>" + mapElement.getValue() + "</a>");

				arr.put(object);
				finalarray.put(object);

//					            String key = mapElement.getKey();

				// Adding some bonus marks to all the students
//					            int value = (mapElement.getValue() + 10);

				// Printing above marks corresponding to
				// students names
//					            System.out.println(key + " : " + value);
			}

		}

		ElasticConnection.closeconnection();
		return arr;

	}

	public JSONArray device_details1_New() {

		System.out.println("inside device_details1_New  methd::::::::::");
		JSONArray arr2 = new JSONArray();
		String id = null;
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
			searchSourceBuilder.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));

			searchSourceBuilder.from(0);
			searchSourceBuilder.size(100);

//			searchRequest.source(searchSourceBuilder);

			searchSourceBuilder.trackTotalHits(true);

			SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder,
					ElasticConnection.SCOPE_INDEX);
			if (searchResponse != null) {
				if (searchResponse.getHits().getTotalHits().value > 0) {

					SearchHit[] hits = searchResponse.getHits().getHits();

					for (SearchHit hit : hits) {
						id = hit.getId();
						String sourceJson = hit.getSourceAsString();

						JSONObject sourceObject = new JSONObject(sourceJson);

						sourceObject.put("ID", id);

						arr2.put(sourceObject);

					}

				}
			}
			ElasticConnection.closeconnection();
		} catch (Exception e) {
			e.printStackTrace();
		}
		if (arr2 == null) {
			arr2 = new JSONArray();
		}
		System.out.println("arr2 device_details1_New ::" + arr2);
		return arr2;

	}

	public String delete_device(String documentId) {
		String result = null;
		try {

			String index = ElasticConnection.SCOPE_INDEX;
			String type = "_doc"; // Use the appropriate type if you have one

			// Create a DeleteRequest
			DeleteRequest deleteRequest = new DeleteRequest(index, documentId);

			// Perform the delete operation
			DeleteResponse deleteResponse = ElasticConnection.getConnection().delete(deleteRequest,
					RequestOptions.DEFAULT);

			// Check if the document was deleted successfully
			if (deleteResponse.getResult() == DocWriteResponse.Result.DELETED) {
				System.out.println("Document with ID " + documentId + " deleted successfully");
				result = "success";
			} else if (deleteResponse.getResult() == DocWriteResponse.Result.NOT_FOUND) {
				System.out.println("Document with ID " + documentId + " not found");
				result = "fail";
			}

		} catch (IOException e) {
			e.printStackTrace();
		}

		return "success";
	}

	public String edit_device_details(String deviceip_edit, String devicename_edit, String deviceiddrp, String deviceid,
			String timeStamp, String protocolll, String porttt, String Tenantedit, String descriptionedit,
			String documentId) {

		String result = "null";

		try {

			String index = ElasticConnection.SCOPE_INDEX;
			String type = "_doc"; // Use the appropriate type if you have one

			// Create an UpdateRequest
			UpdateRequest updateRequest = new UpdateRequest(index, documentId);

			Map<String, Object> updatedFields = new HashMap<>();
			updatedFields.put("device_name", devicename_edit);
			updatedFields.put("device_ip", deviceip_edit);
			updatedFields.put("log_source", deviceiddrp);
			updatedFields.put("connector_type", deviceid);

			updatedFields.put("@timestamp", timeStamp);
			updatedFields.put("protocol", protocolll);
			updatedFields.put("port", porttt);
			updatedFields.put("criticality", Tenantedit);
			updatedFields.put("description", descriptionedit);

			// Set the fields to be updated in the updateRequest
			updateRequest.doc(updatedFields);

			// Perform the update operation
			UpdateResponse updateResponse = ElasticConnection.getConnection().update(updateRequest,
					RequestOptions.DEFAULT);

			// Check if the document was updated successfully
			if (updateResponse.getResult() == DocWriteResponse.Result.UPDATED) {
				System.out.println("Document with ID " + documentId + " updated successfully");
				result = "success";
			} else if (updateResponse.getResult() == DocWriteResponse.Result.NOT_FOUND) {
				System.out.println("Document with ID " + documentId + " not found");
				result = "fail";
			}

		} catch (Exception e) {
			e.printStackTrace();
		}
		System.out.println("Update result: " + result);
		return result;
	}

//	public JSONArray getDevicetypeDetails(QueryFilters filter, Field_SET fieldofset) {
//
//		// System.out.println("inside getfootertable methd::::::::::");
//
//		JSONArray final_jarray = null;
//		JSONArray topSrcIP = new JSONArray();
//
//		try {
//
//			String fieldname2 = fieldofset.getFieldname();
////			String connection = ConnectionElastic.getConnection();
////
////			String[] config = connection.split("~");
////			String elasticsearchip = config[0];
////			String elasticport = config[1];
////			String username = config[3];
////			String password = config[4];
////			String requesttype = config[2];
////
////			RestClientBuilder builder = RestClient
////					.builder(new HttpHost(elasticsearchip, Integer.parseInt(elasticport), requesttype))
////					.setHttpClientConfigCallback(httpClientBuilder -> {
////						BasicCredentialsProvider credentialsProvider = new BasicCredentialsProvider();
////						credentialsProvider.setCredentials(AuthScope.ANY,
////								new UsernamePasswordCredentials(username, password));
////						return httpClientBuilder.setDefaultCredentialsProvider(credentialsProvider);
////					});
////
////			RestHighLevelClient client = new RestHighLevelClient(builder);
//
//			// Build the range query
//			// RangeQueryBuilder rangeQuery =
//			// QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");
//
//			SearchRequest searchRequest = new SearchRequest(ConnectionElastic.SCOPE_INDEX);
//
//			ArrayList<Conditions> fieldFilter = filter.getFieldFilters();
//			System.out.println("fieldFilter ]]" + fieldFilter);
//			String fieldtype = null;
//
//			if (filter.getFieldFilters() != null && filter.getFieldFilters().size() > 0) {
//
//				for (Conditions condition : fieldFilter) {
//					fieldtype = condition.getFiltertype();
//
//					SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
//					// Create a boolean query to combine the range query and match all query
//
//					BoolQueryBuilder boolQuery = QueryBuilders.boolQuery().must(QueryBuilders.matchAllQuery());
//
//					searchSourceBuilder.query(boolQuery); // Set the combined boolean query as the search source
//					searchSourceBuilder.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));
//
//					if (fieldtype != null) {
//
//						System.out.println("in groupBy");
//						TermsAggregationBuilder termsBuilder = AggregationBuilders.terms("group_by_field")
//								.field(fieldname2);
//
//						ValueCountAggregationBuilder countBuilder = AggregationBuilders.count("group_count")
//								.field(fieldname2);
//
//						termsBuilder.subAggregation(countBuilder);
//
//						searchSourceBuilder.aggregation(termsBuilder);
//
//						searchSourceBuilder.from(0);
//						searchSourceBuilder.size(100);
//						// SearchRequest searchrequest = new
//						// SearchRequest(ConnectionElastic.INDEX_NAME_addnode);
//						searchSourceBuilder.trackTotalHits(true);
//						// searchrequest.source(searchSourceBuilder);
//
//						searchRequest.source(searchSourceBuilder);
//
//						SearchResponse searchResponse = ElasticConnection.getConnection().search(searchRequest,
//								RequestOptions.DEFAULT);
//
//						// Process searchResponse as needed
//						// System.out.println(searchResponse.toString());
//
//						JSONObject object = null;
//
//						if (searchResponse.getHits().getTotalHits().value > 0) {
//
//							Terms groupByField = null;
//							groupByField = searchResponse.getAggregations().get("group_by_field");
//
//							if (groupByField != null) {
//								for (Terms.Bucket bucket : groupByField.getBuckets()) {
//									if (!(bucket.getKey().toString().contains("-"))) {
//										object = new JSONObject();
//										object.put("y", bucket.getDocCount());
//										object.put("onclick", bucket.getKey().toString());
//										topSrcIP.put(object);
//										JSONObject final_jobj = new JSONObject();
//										final_jobj.put("low", topSrcIP);
//										final_jarray = new JSONArray();
//										final_jarray.put(final_jobj);
//									}
//								}
//							}
//
//						}
//
//					}
//				}
//
//			}
//
//		} catch (Exception e) {
//			e.printStackTrace();
//		}
//
//		// System.out.println("in final_jarray method: " + final_jarray);
//		if (final_jarray == null) {
//			final_jarray = new JSONArray();
//		}
//		// System.out.println("in final_jarray method in host: " + final_jarray); //
//		// []
//		return final_jarray;
//
//	}

//	public JSONArray devicetypeeventchartdashboard(QueryFilters filter, Field_SET fieldofset) {
//
//		// System.out.println("inside getfootertable methd::::::::::");
//
//		JSONArray final_jarray = null;
//		JSONArray topSrcIP = new JSONArray();
//
//		try {
//
//			String fieldname2 = fieldofset.getFieldname();
////		String connection = ConnectionElastic.getConnection();
////
////		String[] config = connection.split("~");
////		String elasticsearchip = config[0];
////		String elasticport = config[1];
////		String username = config[3];
////		String password = config[4];
////		String requesttype = config[2];
////
////		RestClientBuilder builder = RestClient
////				.builder(new HttpHost(elasticsearchip, Integer.parseInt(elasticport), requesttype))
////				.setHttpClientConfigCallback(httpClientBuilder -> {
////					BasicCredentialsProvider credentialsProvider = new BasicCredentialsProvider();
////					credentialsProvider.setCredentials(AuthScope.ANY,
////							new UsernamePasswordCredentials(username, password));
////					return httpClientBuilder.setDefaultCredentialsProvider(credentialsProvider);
////				});
////
////		RestHighLevelClient client = new RestHighLevelClient(builder);
//
//			// Build the range query
//			// RangeQueryBuilder rangeQuery =
//			// QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");
//
//			SearchRequest searchRequest = new SearchRequest(ConnectionElastic.SCOPE_INDEX);
//
//			ArrayList<Conditions> fieldFilter = filter.getFieldFilters();
//			System.out.println("fieldFilter ]]" + fieldFilter);
//			String fieldtype = null;
//
//			if (filter.getFieldFilters() != null && filter.getFieldFilters().size() > 0) {
//
//				for (Conditions condition : fieldFilter) {
//					fieldtype = condition.getFiltertype();
//
//					SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
//					// Create a boolean query to combine the range query and match all query
//
//					BoolQueryBuilder boolQuery = QueryBuilders.boolQuery().must(QueryBuilders.matchAllQuery());
//
//					searchSourceBuilder.query(boolQuery); // Set the combined boolean query as the search source
//					searchSourceBuilder.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));
//
//					if (fieldtype != null) {
//
//						System.out.println("in groupBy");
//						TermsAggregationBuilder termsBuilder = AggregationBuilders.terms("group_by_field")
//								.field(fieldname2);
//
//						ValueCountAggregationBuilder countBuilder = AggregationBuilders.count("group_count")
//								.field(fieldname2);
//
//						termsBuilder.subAggregation(countBuilder);
//
//						searchSourceBuilder.aggregation(termsBuilder);
//
//						searchSourceBuilder.from(0);
//						searchSourceBuilder.size(100);
//						// SearchRequest searchrequest = new
//						// SearchRequest(ConnectionElastic.INDEX_NAME_addnode);
//						searchSourceBuilder.trackTotalHits(true);
//						// searchrequest.source(searchSourceBuilder);
//
//						searchRequest.source(searchSourceBuilder);
//
//						SearchResponse searchResponse = ElasticConnection.getConnection().search(searchRequest,
//								RequestOptions.DEFAULT);
//
//						// Process searchResponse as needed
//						// System.out.println(searchResponse.toString());
//
//						JSONObject object = null;
//
//						if (searchResponse.getHits().getTotalHits().value > 0) {
//
//							Terms groupByField = null;
//							groupByField = searchResponse.getAggregations().get("group_by_field");
//
//							if (groupByField != null) {
//								for (Terms.Bucket bucket : groupByField.getBuckets()) {
//									if (!(bucket.getKey().toString().contains("-"))) {
//										object = new JSONObject();
//										object.put("y", bucket.getDocCount());
//										object.put("name", bucket.getKey().toString());
//										topSrcIP.put(object);
//										JSONObject final_jobj = new JSONObject();
//										final_jobj.put("low", topSrcIP);
//										final_jarray = new JSONArray();
//										final_jarray.put(final_jobj);
//									}
//								}
//							}
//
//						}
//
//					}
//				}
//
//			}
//
//		} catch (Exception e) {
//			e.printStackTrace();
//		}
//
//		// System.out.println("in final_jarray method: " + final_jarray);
//		if (final_jarray == null) {
//			final_jarray = new JSONArray();
//		}
//		// System.out.println("in final_jarray method in host: " + final_jarray); //
//		// []
//		return final_jarray;
//
//	}

//	public JSONArray HostStatus() {
//
//		System.out.println("inside HostStatus  methd datacollectn::::::::::");
//		JSONArray arr2 = new JSONArray();
//		String id = null;
//		JSONObject ob = null;
//		JSONArray arr = null;
//
//		String LogofSource = null;
//		List<String> alleventdata = null;
//		try {
////		String connection = ConnectionElastic.getConnection();
////
////		String[] config = connection.split("~");
////		String elasticsearchip = config[0];
////		String elasticport = config[1];
////		String username = config[3];
////		String password = config[4];
////		String requesttype = config[2];
////
////		RestClientBuilder builder = RestClient
////				.builder(new HttpHost(elasticsearchip, Integer.parseInt(elasticport), requesttype))
////				.setHttpClientConfigCallback(httpClientBuilder -> {
////					BasicCredentialsProvider credentialsProvider = new BasicCredentialsProvider();
////					credentialsProvider.setCredentials(AuthScope.ANY,
////							new UsernamePasswordCredentials(username, password));
////					return httpClientBuilder.setDefaultCredentialsProvider(credentialsProvider);
////				});
////
////		RestHighLevelClient client = new RestHighLevelClient(builder);
//
//			// Build the range query
//			// RangeQueryBuilder rangeQuery =
//			// QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");
//
//			String currentDate = LocalDate.now().format(DateTimeFormatter.ISO_LOCAL_DATE);
//
//			RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from(currentDate + "T00:00:00.000Z")
//
//					.to(currentDate + "T23:59:59.999Z"); // End of the current day
//
//			SearchRequest searchRequest = new SearchRequest(ConnectionElastic.SCOPE_INDEX);
//
//			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
//			alleventdata = new ArrayList<>();
//			// Create a boolean query to combine the range query and match all query
//			// BoolQueryBuilder boolQuery =
//			// QueryBuilders.boolQuery().must(rangeQuery).must(QueryBuilders.matchAllQuery());
//			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery().must(QueryBuilders.matchAllQuery());
////	
//			searchSourceBuilder.query(boolQuery); // Set the combined boolean query as the search source
//			searchSourceBuilder.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));
//
//			searchSourceBuilder.from(0);
//			searchSourceBuilder.size(100);
//
//			searchRequest.source(searchSourceBuilder);
//
//			searchSourceBuilder.trackTotalHits(true);
//
//			SearchResponse searchResponse = ElasticConnection.getConnection().search(searchRequest,
//					RequestOptions.DEFAULT);
//			if (searchResponse != null) {
//				if (searchResponse.getHits().getTotalHits().value > 0) {
//
//					SearchHit[] hits = searchResponse.getHits().getHits();
//
//					for (SearchHit hit : hits) {
//
//						String sourceJson = hit.getSourceAsString();
//						// System.out.println("sourceJson data:" + sourceJson);
//						// Parse the hit source data as a JSONObject
//						JSONObject sourceObject = new JSONObject(sourceJson);
//						// System.out.println("sourceObject data:" + sourceObject);
//						// Add the ID field to the JSONObject
//
//						// Add the modified JSONObject to arr2
//						arr2.put(sourceObject);
//
//					}
//
//				}
//			}
//			ElasticConnection.closeconnection();
//		} catch (Exception e) {
//			e.printStackTrace();
//		}
//		if (arr2 == null) {
//			arr2 = new JSONArray();
//		}
//		System.out.println("arr2 device_details1_New ::" + arr2);
//		return arr2;
//
//	}

	public static String capitalizeFirstLetter(String input) {
		if (input == null || input.isEmpty()) {
			return input;
		}
		return input.substring(0, 1).toUpperCase() + input.substring(1);
	}

	public JSONArray getFilteredRecords11(String status) throws IOException {
		// System.out.println("inside getFilteredRecordse methd::::::::::");
		JSONObject ob = null;
		JSONArray topSrcIP = new JSONArray();
		String LogofSource = null;
		List<String> alleventdata = null;

		JSONArray arr = null;
		JSONArray inarray = null;
		try {

			String fieldname2 = "kibana.alert.severity";
			BoolQueryBuilder boolQuery = null;
			RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");
			if (status.equalsIgnoreCase("all")) {
				boolQuery = QueryBuilders.boolQuery().must(rangeQuery).must(QueryBuilders.matchAllQuery());
			} else {
				boolQuery = QueryBuilders.boolQuery().must(rangeQuery)
						.must(QueryBuilders.termsQuery("kibana.alert.workflow_status", status));
			}
			JSONArray finalarray = null;

			JSONObject docs = null;

			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			searchSourceBuilder.query(boolQuery);
			TermsAggregationBuilder termsBuilder = AggregationBuilders.terms("group_by_field").field(fieldname2);
			ValueCountAggregationBuilder countBuilder = AggregationBuilders.count("group_count").field(fieldname2);

			termsBuilder.subAggregation(countBuilder);
			searchSourceBuilder.aggregation(termsBuilder);
			searchSourceBuilder.from(0);
			searchSourceBuilder.size(40);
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
			// System.out.println(" searchresponse ::"+searchResponse.toString());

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
							object.put("onclick", "<p  style='color:white;' ' onclick='viewhostip(\""
									+ bucket.getKey().toString() + "\")'>" + bucket.getKey().toString() + "</p>");
							arr.put(object);
							// finalarray.put(object);
							// System.out.println("json array :::" + finalarray);
						}
					}
				}

			}

		} catch (Exception e) {
			e.printStackTrace();
		}
		ElasticConnection.closeconnection();
		// System.out.println("arr of threat pie ::: " + arr);
		return arr;

	}

	public JSONArray distinctalert(String status) {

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
			RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");
			boolQuery.must(rangeQuery);
			// boolQuery.must(termsQuery1);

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

	public JSONArray Alerts_By_Name1(String status) throws IOException {
		System.out.println("in try block Alerts_By_Name1 :::" + status);
		JSONArray arr = new JSONArray();

		try {

			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();

			if (status.equalsIgnoreCase("all")) {
				boolQuery.must(QueryBuilders.matchAllQuery());

			} else {
				TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status", status);
				boolQuery.must(termsQuery2);
			}
			RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");
			boolQuery.must(rangeQuery);
			// boolQuery.must(termsQuery1);

			searchSourceBuilder.query(boolQuery);
			//
//	           // Create the terms aggregation
			TermsAggregationBuilder aggregation = AggregationBuilders.terms("kibana.alert.rule.name_group")
					.field("kibana.alert.rule.name").size(1000);

			// Add the aggregation to the search source builder
			searchSourceBuilder.aggregation(aggregation);
			SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder,
					ElasticConnection.ALERT_INDEX);
//				System.out.println("searchResponse" + searchResponse);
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
//	           object.put("log_" + bucket.getKey().toString(), bucket.getDocCount());
//						object.put("name", computerName);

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
		ElasticConnection.closeconnection();
		// System.out.println("in final_jarray method: " + final_jarray);
		return arr;

	}

	public JSONArray RulelistingStatus(String status, String timerange) {

		JSONArray arr = new JSONArray();
		String othervalues = "NA";
		String group = "group";
		String uuid = "uuid";
		ElasticConnectionNew ElasticConnectionNew = new ElasticConnectionNew();

		try {

			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();

			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();

			RangeQueryBuilder rangeQuery = ElasticConnectionNew.createRangeQuery(timerange); // End of the current day
//			RangeQueryBuilder rangeQuery = null;

//			rangeQuery = QueryBuilders.rangeQuery("@timestamp").gte("now/d").lt("now");

			boolQuery.must(rangeQuery);
			// boolQuery.must(termsQuery1);
			boolQuery.must(QueryBuilders.matchAllQuery());

			searchSourceBuilder.sort("@timestamp", SortOrder.DESC);
			searchSourceBuilder.size(400);

			SearchResponse searchResponse = null;
//			
			String[] indices = ElasticConnectionNew.indexExistNames();
			String indexname = "";

			for (String action : indices) {
				indexname = action;
				if (indexname.equalsIgnoreCase(AppData.ALERT_INDEX)) {
					if (status.equalsIgnoreCase("all")) {
						boolQuery.must(QueryBuilders.matchAllQuery());

					} else {
						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
								status);
						boolQuery.must(termsQuery2);

					}

					boolQuery.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));

				} else {
					if (status.equalsIgnoreCase("all")) {
						boolQuery.must(QueryBuilders.matchAllQuery());

					} else {
						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
								status);
						boolQuery.must(termsQuery2);

					}

//					searchSourceBuilder.size(50);
				}

				searchSourceBuilder.query(boolQuery);
				searchResponse = ElasticConnectionNew.searchrequest(searchSourceBuilder, action);

				if (searchResponse != null) {
					SearchHits hits = searchResponse.getHits();

					for (SearchHit hit : hits.getHits()) {

						JSONObject ob = new JSONObject();
						String id = hit.getId(); // Get document ID
						// ob.put("type1", "<i class='fa fa-solid fa-expand'></i>");

//						ob.put("Type1",
//								"<a href='#' data-toggle='modal' data-target='#actionTakenModel'onclick='myFunction1(\""
//										+ id + "\")'><i class='fa fa-solid fa-expand'></i></a>");

						Map<String, Object> sourceAsMap = hit.getSourceAsMap();
						// ob.put("alertreason", sourceAsMap.get("kibana.alert.reason").toString());
						ob.put("alertreason", sourceAsMap.get("kibana.alert.reason").toString().replaceAll("\\s+", " ")
								.replaceAll("(.{100})", "$1\n"));
						String isoInstantString = sourceAsMap.get("@timestamp").toString();

						OffsetDateTime offsetDateTime = OffsetDateTime.parse(isoInstantString);

						ZonedDateTime indianTimestamp = offsetDateTime.atZoneSameInstant(ZoneId.of("Asia/Kolkata"));

						DateTimeFormatter indianTimestampFormat = DateTimeFormatter
								.ofPattern("dd-MM-yyyy HH:mm:ss.SSS");

						String indianTimestampString = indianTimestamp.format(indianTimestampFormat);

						ob.put("DateTime", indianTimestampString);

						if (sourceAsMap.containsKey("kibana.alert.threshold_result")) {
							System.out.println("kibana.alert.threshold_result.count:::::::::::::::");

							Object threshold_result = sourceAsMap.get("kibana.alert.threshold_result");
							if (threshold_result instanceof Map) {
								Map<Object, Object> threshold_resultcount = (Map<Object, Object>) threshold_result;
								Object terms = threshold_resultcount.get("terms");

								if (terms instanceof List) {
									List<?> threshold_resulttermList = (List<?>) terms;
									for (Object item : threshold_resulttermList) {
										if (item instanceof Map) {
											Map<Object, Object> threshold_resultcount1 = (Map<Object, Object>) item;
											System.out.println("Processing terms item: " + threshold_resultcount1);

											ob.put("rulename",
													"<a href='#' style='color:white;' onclick='viewrulename1(\""
															+ escapeForJavaScript(
																	sourceAsMap.get("kibana.alert.rule.name"))
															+ "\", \"" + escapeForJavaScript(id) + "\", \""
															+ escapeForJavaScript(sourceAsMap.get("kibana.alert.uuid"))
															+ "\", \""
															+ escapeForJavaScript(threshold_resultcount.get("count"))
															+ "\", \""
															+ escapeForJavaScript(threshold_resultcount1.get("field"))
															+ "\", \""
															+ escapeForJavaScript(threshold_resultcount1.get("value"))
															+ "\", \"" + escapeForJavaScript(uuid) + "\")'>"
															+ escapeForJavaScript(
																	sourceAsMap.get("kibana.alert.rule.name"))
															+ "</a>");
										} else {
											System.out
													.println("Expected item in terms List to be a Map, but it is not.");
										}
									}
								} else {
									System.out.println("Expected 'terms' to be a List, but it is not.");
								}
							} else if (threshold_result instanceof List) {
								List<?> threshold_resultList = (List<?>) threshold_result;
								for (Object item : threshold_resultList) {
									if (item instanceof Map) {
										Map<Object, Object> threshold_resultcount = (Map<Object, Object>) item;
										Object terms = threshold_resultcount.get("terms");

										if (terms instanceof List) {
											List<?> threshold_resulttermList = (List<?>) terms;
											for (Object termItem : threshold_resulttermList) {
												if (termItem instanceof Map) {
													Map<Object, Object> threshold_termfield = (Map<Object, Object>) termItem;

													ob.put("rulename",
															"<a href='#' style='color:white;' onclick='viewrulename1(\""
																	+ escapeForJavaScript(
																			sourceAsMap.get("kibana.alert.rule.name"))
																	+ "\", \"" + escapeForJavaScript(id) + "\", \""
																	+ escapeForJavaScript(
																			sourceAsMap.get("kibana.alert.uuid"))
																	+ "\", \""
																	+ escapeForJavaScript(
																			threshold_resultcount.get("count"))
																	+ "\", \""
																	+ escapeForJavaScript(
																			threshold_termfield.get("field"))
																	+ "\", \""
																	+ escapeForJavaScript(
																			threshold_termfield.get("value"))
																	+ "\", \"" + escapeForJavaScript(uuid) + "\")'>"
																	+ escapeForJavaScript(
																			sourceAsMap.get("kibana.alert.rule.name"))
																	+ "</a>");
												} else {
													System.out.println(
															"Expected item in terms List to be a Map, but it is not.");
												}
											}
										} else {
											System.out.println("Expected 'terms' to be a List, but it is not.");
										}
									} else {
										System.out.println(
												"Expected item in threshold_result List to be a Map, but it is not.");
									}
								}
							} else {
								System.out.println("threshold_result is of an unexpected type.");
							}

						} else if (sourceAsMap.containsKey("kibana.alert.group.id")) {
							System.out.println("kibana.alert.group.id");
							ob.put("rulename", "<a href='#' style='color:white;' onclick='viewrulename1(\""
									+ escapeForJavaScript(sourceAsMap.get("kibana.alert.rule.name")) + "\", \""
									+ escapeForJavaScript(id) + "\", \""
									+ escapeForJavaScript(sourceAsMap.get("kibana.alert.group.id")) + "\", \""
									+ escapeForJavaScript(othervalues) + "\", \"" + escapeForJavaScript(othervalues)
									+ "\", \"" + escapeForJavaScript(othervalues) + "\", \""
									+ escapeForJavaScript(group) + "\")'>"
									+ escapeForJavaScript(sourceAsMap.get("kibana.alert.rule.name")) + "</a>");
						} else {
							System.out.println("else");
							ob.put("rulename", "<a href='#' style='color:white;' onclick='viewrulename1(\""
									+ escapeForJavaScript(sourceAsMap.get("kibana.alert.rule.name")) + "\", \""
									+ escapeForJavaScript(id) + "\", \""
									+ escapeForJavaScript(sourceAsMap.get("kibana.alert.uuid")) + "\", \""
									+ escapeForJavaScript(othervalues) + "\", \"" + escapeForJavaScript(othervalues)
									+ "\", \"" + escapeForJavaScript(othervalues) + "\", \"" + escapeForJavaScript(uuid)
									+ "\")'>" + escapeForJavaScript(sourceAsMap.get("kibana.alert.rule.name"))
									+ "</a>");
						}

//						if (sourceAsMap.containsKey("ip_ADDRESS")) {
//							ob.put("Hostip", sourceAsMap.get("ip_ADDRESS").toString());
//						} else if (sourceAsMap.containsKey("sourceip")) {
//							ob.put("Hostip", sourceAsMap.get("sourceip").toString());
//						} else {
//
////							System.out.println("source" + sourceAsMap);
//
//							if (sourceAsMap.containsKey("host") == false) {
//								System.out.println("inside host not found block alert dashboard");
//								if (sourceAsMap.containsKey("logger_ip")) {
//									String loggerIp = sourceAsMap.get("logger_ip").toString();
//									String loggerIpWithoutBrackets = loggerIp.replace("[", "").replace("]", "");
//									ob.put("Hostip", loggerIpWithoutBrackets);
//								} else {
//									ob.put("Hostip", "NA");
//								}
//							} else {
//
//								if (sourceAsMap.containsKey("host")) {
//
//									Map<Object, Object> host1 = (Map<Object, Object>) sourceAsMap.get("host");
//
//									if (host1 == null) {
//										ob.put("Hostip", "NA");
//									}
//									if (sourceAsMap.containsKey("host")) {
//
//										Map<Object, Object> host = (Map<Object, Object>) sourceAsMap.get("host");
//
//										if (host == null) {
//											ob.put("Hostip", "NA");
//										} else {
//											if (host.containsKey("hostname")) {
//												String hostname = host.get("hostname").toString();
//												ob.put("Hostip", hostname.replace("[", "").replace("]", ""));
//
//											} else if (host.containsKey("ip")) {
//
//												String hostname = host.get("ip").toString();
//												ob.put("Hostip", hostname.replace("[", "").replace("]", ""));
//
//											} else {
//
//												ob.put("Hostip", "NA");
//											}
//
//										}
//									}
//								} else {
//									ob.put("Hostip", "NA");
//								}
//
//							}
//
//						}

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

						if (sourceAsMap.containsKey("message")) {
							ob.put("Message", sourceAsMap.get("message").toString().replaceAll("\\s+", " ")
									.replaceAll("(.{100})", "$1\n"));
						} else {
							ob.put("Message", "NA");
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

						if (sourceAsMap.containsKey("kibana.alert.risk_score")) {

							ob.put("Type1",
									"<a href='#'onclick='RuleDescription1(\""
											+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
											+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
											+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.risk_score").toString()
											+ "\"" + ",\"" + id + "\"" + ",\""
											+ escapeJavaScriptString(sourceAsMap.get("kibana.alert.reason").toString())
											+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.workflow_status").toString()
											+ "\"" + ",\"" + hit.getIndex().toString() + "\")'" + ">"
											+ "<i class='fa fa-solid fa-expand' title ='Case Management'></i></a>");
							// System.out.println("escape character ::"+escapeJavaScriptString(
							// sourceAsMap.get("kibana.alert.reason").toString()));
							ob.put("Risk", sourceAsMap.get("kibana.alert.risk_score").toString());
						} else if (sourceAsMap.containsKey("kibana.alert.rule.risk_score")) {
							// String score = "NA";

							ob.put("Type1",
									"<a href='#'onclick='RuleDescription1(\""
											+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
											+ capitalizeFirstLetter(
													sourceAsMap.get("kibana.alert.rule.severity").toString())
											+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.rule.risk_score").toString()
											+ "\"" + ",\"" + id + "\"" + ",\""
											+ escapeJavaScriptString(sourceAsMap.get("kibana.alert.reason").toString())
											+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.workflow_status") + "\",\""
											+ hit.getIndex().toString() + "\")'" + ">"
											+ "<i class='fa fa-solid fa-expand' title ='Case Management'></i></a>");
							// System.out.println("escape character ::"+escapeJavaScriptString(
							// sourceAsMap.get("kibana.alert.reason").toString()));
							ob.put("Risk", sourceAsMap.get("kibana.alert.rule.risk_score").toString());
						} else {
							String score = "NA";

							ob.put("Type1",
									"<a href='#'onclick='RuleDescription1(\""
											+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
											+ capitalizeFirstLetter(
													sourceAsMap.get("kibana.alert.rule.severity").toString())
											+ "\"" + ",\"" + score + "\"" + ",\"" + id + "\"" + ",\""
											+ escapeJavaScriptString(sourceAsMap.get("kibana.alert.reason").toString())
											+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.workflow_status") + "\",\""
											+ hit.getIndex().toString() + "\")'" + ">"
											+ "<i class='fa fa-solid fa-expand' title ='Case Management'></i></a>");
							// System.out.println("escape character ::"+escapeJavaScriptString(
							// sourceAsMap.get("kibana.alert.reason").toString()));

							ob.put("Risk", "NA");
							if (sourceAsMap.get("kibana.alert.rule.severity").toString().equalsIgnoreCase("high")) {
								ob.put("Risk", "73");

							}
						}

						if (sourceAsMap.containsKey("kibana.alert.status")) {

							System.out.println("inside alert status");
//						System.out.println("status"+sourceAsMap.get("kibana.alert.status").toString());
							ob.put("status", sourceAsMap.get("kibana.alert.status").toString());
						} else {

							ob.put("status", "open");
						}
						if (sourceAsMap.containsKey("kibana.alert.workflow_status")) {
							System.out.println("inside workflow status");
							System.out.println("status" + sourceAsMap.get("kibana.alert.workflow_status").toString());
							ob.put("status", sourceAsMap.get("kibana.alert.workflow_status").toString());
						} else {
							ob.put("status", "open");
						}

						arr.put(ob);
					}

				}

			}

			// System.out.println("json allindices finalllll>>>>>>>>>>>>>>" + arr);

		} catch (Exception e) {
			e.printStackTrace();
		}
		ElasticConnectionNew.closeconnection();
		// System.out.println("viewAllEventListing42 particular alert:" + arr);
		return arr;
	}

	private String escapeJavaScriptString(String input) {
		return input.replace("\"", "\\\"").replace("'", "\\'").replace("\n", "\\n").replace("\r", "\\r").replace("\t",
				"\\t")
		// Add more replacements if needed
		;
	}

	private static String escapeForJavaScript(Object value) {
		return value != null ? value.toString().replace("\"", "\\\"") : "";
	}

	public JSONArray getfootertable(String status) throws IOException {

		// System.out.println("inside getfootertable methd::::::::::");
		JSONObject ob = null;
		JSONArray topSrcIP = new JSONArray();
		String LogofSource = null;
		List<String> alleventdata = null;

		JSONArray arr = null;
		try {

			String fieldname2 = "kibana.alert.severity";

			// Build the range query
			RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");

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
			// BoolQueryBuilder boolQuery =
			// QueryBuilders.boolQuery().must(rangeQuery).must(QueryBuilders.termsQuery("kibana.alert.workflow_status",
			// "open"));
			boolQuery.must(rangeQuery);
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
//			                object.put("log_" + bucket.getKey().toString(), bucket.getDocCount());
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

	public String ChangeStatus(String status, String id) {
		String fieldName = "_id";
		String searchValue = id;

		String result = "";
		SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
		TermQueryBuilder termQuery = QueryBuilders.termQuery(fieldName, searchValue);
		searchSourceBuilder.query(termQuery);

		try {

			SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder,
					ElasticConnection.ALERT_INDEX);
			// Iterate through the search results and update each document
			for (SearchHit hit : searchResponse.getHits().getHits()) {
				String documentId = hit.getId();
				// Define the updated content here
				String updatedDocumentJson = "{ \"kibana.alert.workflow_status\": '" + status + "' }";

				UpdateRequest updateRequest = new UpdateRequest(ElasticConnection.ALERT_INDEX, documentId)
						.doc(updatedDocumentJson, XContentType.JSON);
				// Execute the update request
				UpdateResponse updateResponse = ElasticConnection.getConnection().update(updateRequest,
						RequestOptions.DEFAULT);
				String responseContent = updateResponse != null ? updateResponse.toString() : "Response is null";
				System.out.println("Response Content: " + responseContent);
				// Check the result
				RestStatus status1 = updateResponse.status();
				if (status1 == RestStatus.OK) {
					System.out.println("Document updated successfully: " + documentId);
				} else {
					System.err.println("Failed to update document: " + documentId + ". Status: " + status1);
				}
			}
		} catch (IOException e) {
			e.printStackTrace();
		}
		return result;
	}

//	public JSONArray Rulelistingonclick(String timerange) {
//
//		JSONArray arr2 = null;
//		// System.out.println("inside viewAllEventListing4 methd::::::::::");
//		// JSONObject ob = null;
//		JSONArray arr = new JSONArray();
//      String topLogSoruce = null;
//		String LogofSource = null;
//		List<String> alleventdata = null;
//		try {
//
//			// Build the range query
//			RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");
//
//			// SearchRequest searchRequest = new
//			// SearchRequest(".alerts-security.alerts-default");
//
//			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
//			alleventdata = new ArrayList<>();
//			
//			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();
//
//				boolQuery.must(QueryBuilders.matchAllQuery());
//
//			
//			boolQuery.must(rangeQuery);
//			
//			// Create a boolean query to combine the range query and match all query
////			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery()
////					.must(QueryBuilders.matchQuery("kibana.alert.severity", severity.toLowerCase())).must(rangeQuery)
////					.must(QueryBuilders.termsQuery("kibana.alert.workflow_status", "open"));
////			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery().must(QueryBuilders.matchAllQuery());
////			  BoolQueryBuilder boolQuery =QueryBuilders.boolQuery().must(QueryBuilders.matchAllQuery());
//			searchSourceBuilder.query(boolQuery); // Set the combined boolean query as the search source
//			searchSourceBuilder.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));
//
//			searchSourceBuilder.from(0);
//			searchSourceBuilder.size(1000);
//
//			searchSourceBuilder.trackTotalHits(true);
//			SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder,
//					ElasticConnection.ALERT_INDEX);
//			
//			String actionnew = "NA";
// 
//			if (searchResponse != null) {
//				if (searchResponse.getHits().getTotalHits().value > 0) {
//
//					SearchHit[] hits = searchResponse.getHits().getHits();
//
//					for (SearchHit hit : hits) {
//
//						JSONObject ob = new JSONObject();
//						String id = hit.getId(); // Get document ID
//						Map<String, Object> sourceAsMap = hit.getSourceAsMap();
//						ob.put("Type1",
//								"<a href='#' data-toggle='modal' data-target='#actionTakenModel'onclick='myFunction(\"" + id
//										+ "\")'><i class='fa fa-solid fa-expand' title='Logs'></i></a>");
//						
//						
//						String executable=null;
//						if (sourceAsMap.containsKey("process")) {
//							
//							//executable = executable.replace("\\", "\\\\");
//							Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("process");
//							if (objectprocess.containsKey("executable")) {
//							//Object executeObject = objectprocess.get("executable");
//							
//
//								executable = objectprocess.get("executable").toString().replace("\\", "\\\\");
//								System.out.println("executable:::"+executable);
////								ob.put("Path", executable);
//							
//						} 
//						}
//						else
//						{
//							executable="NA";
////							ob.put("Path", "NA");
//							
//						}
//						
//						
//						
//						String ipV4 = "";
//						if (sourceAsMap.containsKey("source")) {
//							Map<Object, Object> objectip = (Map<Object, Object>) sourceAsMap.get("source");
//
//							Object ipObject = objectip.get("ip");
//							//String ipV4 = "NA";
//							if (ipObject != null) {
//								System.out.println("[INFO] NOT NULL []" + ipObject);
//								if (ipObject instanceof JSONArray) {
//
//									System.out.println("[INFO] String []" + ipObject);
//
//									for (Object str : (JSONArray) ipObject) {
//										System.out.println("" + str);
//
//										InetAddress address = InetAddress.getByName((String) str);
//
//										if (address instanceof Inet4Address) {
//											ipV4 = (String) str;
//											// your IP is IPv4
//										} else if (address instanceof Inet6Address) {
//											// ipv6 = (String) str;
//											// your IP is IPv6
//										}
//
//									}
//								} else if (ipObject instanceof String[]) {
//
//									System.out.println("--->" + ipObject);
//									for (String str : (String[]) ipObject) {
//										System.out.println("" + str);
//
//										InetAddress address = InetAddress.getByName((String) str);
//
//										if (address instanceof Inet4Address) {
//											ipV4 = (String) str;
//											// your IP is IPv4
//										} else if (address instanceof Inet6Address) {
//											// ipv6 = (String) str;
//											// your IP is IPv6
//										}
//									}
//								} else if (ipObject instanceof ArrayList) {
//
//									for (String str : (ArrayList<String>) ipObject) {
//										System.out.println("" + str);
//
//										InetAddress address = InetAddress.getByName((String) str);
//
//										if (address instanceof Inet4Address) {
//											ipV4 = (String) str;
//											// your IP is IPv4
//										} else if (address instanceof Inet6Address) {
//											// ipv6 = (String) str;
//											// your IP is IPv6
//										}
//
//									}
//
//								} else {
//
//									ipV4 = (String) ipObject;
//								}
//
//								ob.put("Sourceip", ipV4);
//							} else {
//
//								if (objectip.containsKey("name")) {
//
//									ob.put("Sourceip", objectip.get("name"));
//								} else {
//									ob.put("Sourceip", "NA");
//								}
//								System.out.println("[INFO] String []" + ob);
//
//							}
//
//						} else {
//							ob.put("Sourceip", "NA");
//						}
//						
//						if (sourceAsMap.containsKey("message")) {
//							ob.put("Message", sourceAsMap.get("message"));
//						} else {
//							ob.put("Message", "NA");
//						}
//						
//						
//						
//						String ipHost = "";
//						if (sourceAsMap.containsKey("host")) {
//							Map<Object, Object> objectip = (Map<Object, Object>) sourceAsMap.get("host");
//
//							Object ipObject = objectip.get("ip");
//							//String ipV4 = "NA";
//							if (ipObject != null) {
//								System.out.println("[INFO] NOT NULL []" + ipObject);
//								if (ipObject instanceof JSONArray) {
//
//									System.out.println("[INFO] String []" + ipObject);
//
//									for (Object str : (JSONArray) ipObject) {
//										System.out.println("" + str);
//
//										InetAddress address = InetAddress.getByName((String) str);
//
//										if (address instanceof Inet4Address) {
//											ipHost = (String) str;
//											// your IP is IPv4
//										} else if (address instanceof Inet6Address) {
//											// ipv6 = (String) str;
//											// your IP is IPv6
//										}
//
//									}
//								} else if (ipObject instanceof String[]) {
//
//									System.out.println("--->" + ipObject);
//									for (String str : (String[]) ipObject) {
//										System.out.println("" + str);
//
//										InetAddress address = InetAddress.getByName((String) str);
//
//										if (address instanceof Inet4Address) {
//											ipHost = (String) str;
//											// your IP is IPv4
//										} else if (address instanceof Inet6Address) {
//											// ipv6 = (String) str;
//											// your IP is IPv6
//										}
//									}
//								} else if (ipObject instanceof ArrayList) {
//
//									for (String str : (ArrayList<String>) ipObject) {
//										System.out.println("" + str);
//
//										InetAddress address = InetAddress.getByName((String) str);
//
//										if (address instanceof Inet4Address) {
//											ipHost = (String) str;
//											// your IP is IPv4
//										} else if (address instanceof Inet6Address) {
//											// ipv6 = (String) str;
//											// your IP is IPv6
//										}
//
//									}
//
//								} else {
//
//									ipHost = (String) ipObject;
//								}
//
//								ob.put("Hostip", ipHost);
//							} else {
//
//								if (objectip.containsKey("name")) {
//
//									ob.put("Hostip", objectip.get("name"));
//								} else {
//									ob.put("Hostip", "NA");
//								}
//								System.out.println("[INFO] String []" + ob);
//
//							}
//
//						} else {
//							ob.put("Hostip", "NA");
//						}
//						//ob.put("Message", sourceAsMap.get("message"));
//						if(sourceAsMap.containsKey("message")) {
//							ob.put("Message", sourceAsMap.get("message"));
//						}
//						else {
//							ob.put("Message", "NA");
//						}
//						
//						
//						
//						
//						
//						
//						String name = null;
//						if (sourceAsMap.containsKey("user")) {
//							
//							//String name;
//							Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("user");
//							if (objectprocess.containsKey("name")) {
//							//Object executeObject = objectprocess.get("name");
//							
//
//								name = objectprocess.get("name").toString();
//								System.out.println("name:::"+name);								
//								//ob.put("User", name);
//							
//						} 
//						}
//						else
//						{
//						 name="NA";
//							//ob.put("User", "NA");
//							
//						}
//						
//						
//						
//						String rulename= sourceAsMap.get("kibana.alert.rule.name").toString();
//						if (sourceAsMap.containsKey("rule")) {
//							Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("rule");
//							if (objectprocess.containsKey("name")) {
//								//Object executeObject = objectprocess.get("name");
//								
//
//									rulename = objectprocess.get("name").toString();
//									System.out.println("name:::"+rulename);								
//									//ob.put("User", name);
//								
//							} else
//							{
//								rulename="NA";
//								//ob.put("User", "NA");
//								
//							}
//							
//						}
//						
//						String reason= sourceAsMap.get("kibana.alert.reason").toString();
//						if (sourceAsMap.containsKey("reason")) {
//							Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("reason");
//							if (objectprocess.containsKey("name")) {
//								//Object executeObject = objectprocess.get("name");
//								
//
//								    reason = objectprocess.get("name").toString();
//									System.out.println("name:::"+rulename);								
//									//ob.put("User", name);
//								
//							} else
//							{
//								reason="NA";
//								//ob.put("User", "NA");
//								
//							}
//							
//						}
//						
//						
//						
//						String status2= sourceAsMap.get("kibana.alert.workflow_status").toString();
//						if(status2.equalsIgnoreCase("open")) {
//						
//						
//						ob.put("Action", "<a href='#'onclick='RuleDescription1(\""
//								+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
//								+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString()) + "\""
//								+ ",\"" + sourceAsMap.get("kibana.alert.risk_score").toString() + "\"" + ",\"" + id
//								+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.reason").toString()
//
//								+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.workflow_status").toString() + "\")'"
//								+ ">" + "<i class='fas fa-indent' onclick='myaction(this,\"" + id
//								+ "\",\""+executable+"\", \""+ipV4+"\" ,\""+name+"\" ,\""+ipHost+"\")' style='color: indianred;cursor: pointer;' title='Action' ></i>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<i class='fa fa-solid fa-check' onclick='addtocase(this, \""+id+"\", \""+rulename+"\" ,\""+reason+"\")' style='color: white; cursor: pointer;' title='Add to instance'></i></a>");
//						}
////                        else if(status2.equalsIgnoreCase("closed")) {
////							
////							ob.put("Action", actionnew);
////						}
//						
//						
//						else if (status2 != null && status2.trim().equalsIgnoreCase("closed")) {
//						    Object actionsObj = sourceAsMap.get("alert.rule.actions");
//						    
//						    String actions = (actionsObj != null) ? actionsObj.toString() : "";
//						    
//						    ob.put("Action", actions);
//						}
//
//						
////						else if(status2.equalsIgnoreCase("closed")) {
////							String actions= sourceAsMap.get("alert.rule.actions").toString();
//////							System.out.println("Actions:::"+actions);
//////							ob.put("Action", actionnew);
////							ob.put("Action", actions);
////						}
//						ob.put("Reason", sourceAsMap.get("kibana.alert.reason").toString());
//						// ob.put("datetime", sourceAsMap.get("@timestamp").toString());
//						String isoInstantString = sourceAsMap.get("@timestamp").toString(); // Example ISO Instant
//
//						// Parse the ISO Instant string into an Instant object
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
//
//						// System.out.println("Indian Timestamp: " + indianTimestampString);
//						ob.put("Timestamp", indianTimestampString);
//						ob.put("Rule",
//								"<a href='#'style='cursor:pointer;color:white;'onclick='RuleDescription(\""
//										+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\")'>"
//										+ sourceAsMap.get("kibana.alert.rule.name").toString() + "</a>");
//
//						// low=color:#607d3b;' high=color:#f38701 critical=color:#a73333; meduim
//						// olor:#ffb216;
//						if (sourceAsMap.get("kibana.alert.severity").toString().equalsIgnoreCase("low")) {
//
//							ob.put("Severity",
//									"<font color='#607d3b;'>"
//											+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
//											+ "</font>");
//						} else if (sourceAsMap.get("kibana.alert.severity").toString().equalsIgnoreCase("medium")) {
//							ob.put("Severity",
//									"<font color='#ffb216'>"
//											+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
//											+ "</font>");
//						}
//
//						else if (sourceAsMap.get("kibana.alert.severity").toString().equalsIgnoreCase("high")) {
//							ob.put("Severity",
//									"<font color='#f38701;'>"
//											+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
//											+ "</font>");
//						}
//
//						else if (sourceAsMap.get("kibana.alert.severity").toString().equalsIgnoreCase("critical")) {
//							ob.put("Severity",
//									"<font color='#a73333;'>"
//											+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
//											+ "</font>");
//						}
//
//						int objectrisk = (int) sourceAsMap.get("kibana.alert.risk_score");
//						// System.out.println("objectrisk:"+objectrisk);
//						ob.put("Risk", objectrisk);
//						String status= sourceAsMap.get("kibana.alert.workflow_status").toString();
//						if(status.equalsIgnoreCase("open")) {
//							status="Open";
//						}
//						else {
//							status="Close";
//						}
//						ob.put("Status", status);
//						
//						
//						if (sourceAsMap.containsKey("host")) {
//							Map<Object, Object> objectip = (Map<Object, Object>) sourceAsMap.get("host");
//
//							Object ipObject = objectip.get("ip");
//							//String ipV4 = "NA";
//							if (ipObject != null) {
//								System.out.println("[INFO] NOT NULL []" + ipObject);
//								if (ipObject instanceof JSONArray) {
//
//									System.out.println("[INFO] String []" + ipObject);
//
//									for (Object str : (JSONArray) ipObject) {
//										System.out.println("" + str);
//
//										InetAddress address = InetAddress.getByName((String) str);
//
//										if (address instanceof Inet4Address) {
//											ipV4 = (String) str;
//											// your IP is IPv4
//										} else if (address instanceof Inet6Address) {
//											// ipv6 = (String) str;
//											// your IP is IPv6
//										}
//
//									}
//								} else if (ipObject instanceof String[]) {
//
//									System.out.println("--->" + ipObject);
//									for (String str : (String[]) ipObject) {
////										System.out.println("" + str);
//
//										InetAddress address = InetAddress.getByName((String) str);
//
//										if (address instanceof Inet4Address) {
//											ipV4 = (String) str;
//											// your IP is IPv4
//										} else if (address instanceof Inet6Address) {
//											// ipv6 = (String) str;
//											// your IP is IPv6
//										}
//									}
//								} else if (ipObject instanceof ArrayList) {
//
//									for (String str : (ArrayList<String>) ipObject) {
////										System.out.println("" + str);
//
//										InetAddress address = InetAddress.getByName((String) str);
//
//										if (address instanceof Inet4Address) {
//											ipV4 = (String) str;
//											// your IP is IPv4
//										} else if (address instanceof Inet6Address) {
//											// ipv6 = (String) str;
//											// your IP is IPv6
//										}
//
//									}
//
//								} else {
//
//									ipV4 = (String) ipObject;
//								}
//
//								ob.put("Hostip", ipV4);
//							} else {
//
//								if (objectip.containsKey("name")) {
//
//									ob.put("Hostip", objectip.get("name"));
//								} else {
//									ob.put("Hostip", "NA");
//								}
//								System.out.println("[INFO] String []" + ob);
//
//							}
//
//						} else {
//							ob.put("Hostip", "NA");
//						}
//						//ob.put("Message", sourceAsMap.get("message"));
//						if(sourceAsMap.containsKey("message")) {
//							ob.put("Message", sourceAsMap.get("message"));
//						}
//						else {
//							ob.put("Message", "NA");
//						}
//						
//						
//						
//						
//						
//						
//						
//						
//						
//						
//						arr.put(ob);
//						// alleventdata.add(hit.getSourceAsString());
//
//					}
////					LogofSource = alleventdata.toString();
////					arr2 = new JSONArray(LogofSource);
////					 System.out.println("viewAllEventListing42 data:" + arr2);
////					if (arr2 == null) {
////						arr2 = new JSONArray(); // Initialize an empty JSON array
////					}
////				}
////			} else {
////				arr2 = new JSONArray(); // Initialize an empty JSON array
////			}
//
//				}
//			}
//		} catch (Exception e) {
//			e.printStackTrace();
//		}
//		ElasticConnection.closeconnection();
////		System.out.println("viewAllEventListing42 particular alert:" + arr);
//		return arr;
//	}

//	public JSONArray Rulelistingonclick() {
//
//		JSONArray arr2 = null;
//		// System.out.println("inside viewAllEventListing4 methd::::::::::");
//		// JSONObject ob = null;
//		JSONArray arr = new JSONArray();
////        String topLogSoruce = null;
//		String LogofSource = null;
//		List<String> alleventdata = null;
//		try {
//
//			// Build the range query
//			RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");
//
//			// SearchRequest searchRequest = new
//			// SearchRequest(".alerts-security.alerts-default");
//
//			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
//			alleventdata = new ArrayList<>();
//			
//			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();
//
//				boolQuery.must(QueryBuilders.matchAllQuery());
//
//			
//			boolQuery.must(rangeQuery);
//			
//			// Create a boolean query to combine the range query and match all query
////			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery()
////					.must(QueryBuilders.matchQuery("kibana.alert.severity", severity.toLowerCase())).must(rangeQuery)
////					.must(QueryBuilders.termsQuery("kibana.alert.workflow_status", "open"));
////			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery().must(QueryBuilders.matchAllQuery());
////			  BoolQueryBuilder boolQuery =QueryBuilders.boolQuery().must(QueryBuilders.matchAllQuery());
//			searchSourceBuilder.query(boolQuery); // Set the combined boolean query as the search source
//			searchSourceBuilder.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));
//
//			searchSourceBuilder.from(0);
//			searchSourceBuilder.size(1000);
//
//			searchSourceBuilder.trackTotalHits(true);
//			SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder,
//					ElasticConnection.ALERT_INDEX);
//			
//			String actionnew = "NA";
// 
//			if (searchResponse != null) {
//				if (searchResponse.getHits().getTotalHits().value > 0) {
//
//					SearchHit[] hits = searchResponse.getHits().getHits();
//
//					for (SearchHit hit : hits) {
//
//						JSONObject ob = new JSONObject();
//						String id = hit.getId(); // Get document ID
//						Map<String, Object> sourceAsMap = hit.getSourceAsMap();
//						ob.put("Type1",
//								"<a href='#' data-toggle='modal' data-target='#actionTakenModel'onclick='myFunction(\"" + id
//										+ "\")'><i class='fa fa-solid fa-expand' title='Logs'></i></a>");
//						
//						
//						String executable=null;
//						if (sourceAsMap.containsKey("process")) {
//							
//							//executable = executable.replace("\\", "\\\\");
//							Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("process");
//							if (objectprocess.containsKey("executable")) {
//							//Object executeObject = objectprocess.get("executable");
//							
//
//								executable = objectprocess.get("executable").toString().replace("\\", "\\\\");
//								System.out.println("executable:::"+executable);
////								ob.put("Path", executable);
//							
//						} 
//						}
//						else
//						{
//							executable="NA";
////							ob.put("Path", "NA");
//							
//						}
//						
//						
//						
//						String ipV4 = "";
//						if (sourceAsMap.containsKey("source")) {
//							Map<Object, Object> objectip = (Map<Object, Object>) sourceAsMap.get("source");
//
//							Object ipObject = objectip.get("ip");
//							//String ipV4 = "NA";
//							if (ipObject != null) {
//								System.out.println("[INFO] NOT NULL []" + ipObject);
//								if (ipObject instanceof JSONArray) {
//
//									System.out.println("[INFO] String []" + ipObject);
//
//									for (Object str : (JSONArray) ipObject) {
//										System.out.println("" + str);
//
//										InetAddress address = InetAddress.getByName((String) str);
//
//										if (address instanceof Inet4Address) {
//											ipV4 = (String) str;
//											// your IP is IPv4
//										} else if (address instanceof Inet6Address) {
//											// ipv6 = (String) str;
//											// your IP is IPv6
//										}
//
//									}
//								} else if (ipObject instanceof String[]) {
//
//									System.out.println("--->" + ipObject);
//									for (String str : (String[]) ipObject) {
//										System.out.println("" + str);
//
//										InetAddress address = InetAddress.getByName((String) str);
//
//										if (address instanceof Inet4Address) {
//											ipV4 = (String) str;
//											// your IP is IPv4
//										} else if (address instanceof Inet6Address) {
//											// ipv6 = (String) str;
//											// your IP is IPv6
//										}
//									}
//								} else if (ipObject instanceof ArrayList) {
//
//									for (String str : (ArrayList<String>) ipObject) {
//										System.out.println("" + str);
//
//										InetAddress address = InetAddress.getByName((String) str);
//
//										if (address instanceof Inet4Address) {
//											ipV4 = (String) str;
//											// your IP is IPv4
//										} else if (address instanceof Inet6Address) {
//											// ipv6 = (String) str;
//											// your IP is IPv6
//										}
//
//									}
//
//								} else {
//
//									ipV4 = (String) ipObject;
//								}
//
//								ob.put("Sourceip", ipV4);
//							} else {
//
//								if (objectip.containsKey("name")) {
//
//									ob.put("Sourceip", objectip.get("name"));
//								} else {
//									ob.put("Sourceip", "NA");
//								}
//								System.out.println("[INFO] String []" + ob);
//
//							}
//
//						} else {
//							ob.put("Sourceip", "NA");
//						}
//						
//						if (sourceAsMap.containsKey("message")) {
//							ob.put("Message", sourceAsMap.get("message"));
//						} else {
//							ob.put("Message", "NA");
//						}
//						
//						
//						
//						String ipHost = "";
//						if (sourceAsMap.containsKey("host")) {
//							Map<Object, Object> objectip = (Map<Object, Object>) sourceAsMap.get("host");
//
//							Object ipObject = objectip.get("ip");
//							//String ipV4 = "NA";
//							if (ipObject != null) {
//								System.out.println("[INFO] NOT NULL []" + ipObject);
//								if (ipObject instanceof JSONArray) {
//
//									System.out.println("[INFO] String []" + ipObject);
//
//									for (Object str : (JSONArray) ipObject) {
//										System.out.println("" + str);
//
//										InetAddress address = InetAddress.getByName((String) str);
//
//										if (address instanceof Inet4Address) {
//											ipHost = (String) str;
//											// your IP is IPv4
//										} else if (address instanceof Inet6Address) {
//											// ipv6 = (String) str;
//											// your IP is IPv6
//										}
//
//									}
//								} else if (ipObject instanceof String[]) {
//
//									System.out.println("--->" + ipObject);
//									for (String str : (String[]) ipObject) {
//										System.out.println("" + str);
//
//										InetAddress address = InetAddress.getByName((String) str);
//
//										if (address instanceof Inet4Address) {
//											ipHost = (String) str;
//											// your IP is IPv4
//										} else if (address instanceof Inet6Address) {
//											// ipv6 = (String) str;
//											// your IP is IPv6
//										}
//									}
//								} else if (ipObject instanceof ArrayList) {
//
//									for (String str : (ArrayList<String>) ipObject) {
//										System.out.println("" + str);
//
//										InetAddress address = InetAddress.getByName((String) str);
//
//										if (address instanceof Inet4Address) {
//											ipHost = (String) str;
//											// your IP is IPv4
//										} else if (address instanceof Inet6Address) {
//											// ipv6 = (String) str;
//											// your IP is IPv6
//										}
//
//									}
//
//								} else {
//
//									ipHost = (String) ipObject;
//								}
//
//								ob.put("Hostip", ipHost);
//							} else {
//
//								if (objectip.containsKey("name")) {
//
//									ob.put("Hostip", objectip.get("name"));
//								} else {
//									ob.put("Hostip", "NA");
//								}
//								System.out.println("[INFO] String []" + ob);
//
//							}
//
//						} else {
//							ob.put("Hostip", "NA");
//						}
//						//ob.put("Message", sourceAsMap.get("message"));
//						if(sourceAsMap.containsKey("message")) {
//							ob.put("Message", sourceAsMap.get("message"));
//						}
//						else {
//							ob.put("Message", "NA");
//						}
//						
//						
//						
//						
//						
//						
//						String name = null;
//						if (sourceAsMap.containsKey("user")) {
//							
//							//String name;
//							Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("user");
//							if (objectprocess.containsKey("name")) {
//							//Object executeObject = objectprocess.get("name");
//							
//
//								name = objectprocess.get("name").toString();
//								System.out.println("name:::"+name);								
//								//ob.put("User", name);
//							
//						} 
//						}
//						else
//						{
//						 name="NA";
//							//ob.put("User", "NA");
//							
//						}
//						
//						
//						
//						String rulename= sourceAsMap.get("kibana.alert.rule.name").toString();
//						if (sourceAsMap.containsKey("rule")) {
//							Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("rule");
//							if (objectprocess.containsKey("name")) {
//								//Object executeObject = objectprocess.get("name");
//								
//
//									rulename = objectprocess.get("name").toString();
//									System.out.println("name:::"+rulename);								
//									//ob.put("User", name);
//								
//							} else
//							{
//								rulename="NA";
//								//ob.put("User", "NA");
//								
//							}
//							
//						}
//						
//						String reason= sourceAsMap.get("kibana.alert.reason").toString();
//						if (sourceAsMap.containsKey("reason")) {
//							Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("reason");
//							if (objectprocess.containsKey("name")) {
//								//Object executeObject = objectprocess.get("name");
//								
//
//								    reason = objectprocess.get("name").toString();
//									System.out.println("name:::"+rulename);								
//									//ob.put("User", name);
//								
//							} else
//							{
//								reason="NA";
//								//ob.put("User", "NA");
//								
//							}
//							
//						}
//						
//						
//						
//						String status2= sourceAsMap.get("kibana.alert.workflow_status").toString();
//						if(status2.equalsIgnoreCase("open")) {
//						
//						
//						ob.put("Action", "<a href='#'onclick='RuleDescription1(\""
//								+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
//								+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString()) + "\""
//								+ ",\"" + sourceAsMap.get("kibana.alert.risk_score").toString() + "\"" + ",\"" + id
//								+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.reason").toString()
//
//								+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.workflow_status").toString() + "\")'"
//								+ ">" + "<i class='fas fa-indent' onclick='myaction(this,\"" + id
//								+ "\",\""+executable+"\", \""+ipV4+"\" ,\""+name+"\" ,\""+ipHost+"\")' style='color: indianred;cursor: pointer;' title='Action' ></i>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<i class='fa fa-solid fa-check' onclick='addtocase(this, \""+id+"\", \""+rulename+"\" ,\""+reason+"\")' style='color: white; cursor: pointer;' title='Add to instance'></i></a>");
//						}
////                        else if(status2.equalsIgnoreCase("closed")) {
////							
////							ob.put("Action", actionnew);
////						}
//						
//						
//						else if (status2 != null && status2.trim().equalsIgnoreCase("closed")) {
//						    Object actionsObj = sourceAsMap.get("alert.rule.actions");
//						    
//						    String actions = (actionsObj != null) ? actionsObj.toString() : "";
//						    
//						    ob.put("Action", actions);
//						}
//
//						
////						else if(status2.equalsIgnoreCase("closed")) {
////							String actions= sourceAsMap.get("alert.rule.actions").toString();
//////							System.out.println("Actions:::"+actions);
//////							ob.put("Action", actionnew);
////							ob.put("Action", actions);
////						}
//						ob.put("Reason", sourceAsMap.get("kibana.alert.reason").toString());
//						// ob.put("datetime", sourceAsMap.get("@timestamp").toString());
//						String isoInstantString = sourceAsMap.get("@timestamp").toString(); // Example ISO Instant
//
//						// Parse the ISO Instant string into an Instant object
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
//
//						// System.out.println("Indian Timestamp: " + indianTimestampString);
//						ob.put("Timestamp", indianTimestampString);
//						ob.put("Rule",
//								"<a href='#'style='cursor:pointer;color:white;'onclick='RuleDescription(\""
//										+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\")'>"
//										+ sourceAsMap.get("kibana.alert.rule.name").toString() + "</a>");
//
//						// low=color:#607d3b;' high=color:#f38701 critical=color:#a73333; meduim
//						// olor:#ffb216;
//						if (sourceAsMap.get("kibana.alert.severity").toString().equalsIgnoreCase("low")) {
//
//							ob.put("Severity",
//									"<font color='#607d3b;'>"
//											+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
//											+ "</font>");
//						} else if (sourceAsMap.get("kibana.alert.severity").toString().equalsIgnoreCase("medium")) {
//							ob.put("Severity",
//									"<font color='#ffb216'>"
//											+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
//											+ "</font>");
//						}
//
//						else if (sourceAsMap.get("kibana.alert.severity").toString().equalsIgnoreCase("high")) {
//							ob.put("Severity",
//									"<font color='#f38701;'>"
//											+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
//											+ "</font>");
//						}
//
//						else if (sourceAsMap.get("kibana.alert.severity").toString().equalsIgnoreCase("critical")) {
//							ob.put("Severity",
//									"<font color='#a73333;'>"
//											+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
//											+ "</font>");
//						}
//
//						int objectrisk = (int) sourceAsMap.get("kibana.alert.risk_score");
//						// System.out.println("objectrisk:"+objectrisk);
//						ob.put("Risk", objectrisk);
//						String status= sourceAsMap.get("kibana.alert.workflow_status").toString();
//						if(status.equalsIgnoreCase("open")) {
//							status="Open";
//						}
//						else {
//							status="Close";
//						}
//						ob.put("Status", status);
//						
//						
//						if (sourceAsMap.containsKey("host")) {
//							Map<Object, Object> objectip = (Map<Object, Object>) sourceAsMap.get("host");
//
//							Object ipObject = objectip.get("ip");
//							//String ipV4 = "NA";
//							if (ipObject != null) {
//								System.out.println("[INFO] NOT NULL []" + ipObject);
//								if (ipObject instanceof JSONArray) {
//
//									System.out.println("[INFO] String []" + ipObject);
//
//									for (Object str : (JSONArray) ipObject) {
//										System.out.println("" + str);
//
//										InetAddress address = InetAddress.getByName((String) str);
//
//										if (address instanceof Inet4Address) {
//											ipV4 = (String) str;
//											// your IP is IPv4
//										} else if (address instanceof Inet6Address) {
//											// ipv6 = (String) str;
//											// your IP is IPv6
//										}
//
//									}
//								} else if (ipObject instanceof String[]) {
//
//									System.out.println("--->" + ipObject);
//									for (String str : (String[]) ipObject) {
////										System.out.println("" + str);
//
//										InetAddress address = InetAddress.getByName((String) str);
//
//										if (address instanceof Inet4Address) {
//											ipV4 = (String) str;
//											// your IP is IPv4
//										} else if (address instanceof Inet6Address) {
//											// ipv6 = (String) str;
//											// your IP is IPv6
//										}
//									}
//								} else if (ipObject instanceof ArrayList) {
//
//									for (String str : (ArrayList<String>) ipObject) {
////										System.out.println("" + str);
//
//										InetAddress address = InetAddress.getByName((String) str);
//
//										if (address instanceof Inet4Address) {
//											ipV4 = (String) str;
//											// your IP is IPv4
//										} else if (address instanceof Inet6Address) {
//											// ipv6 = (String) str;
//											// your IP is IPv6
//										}
//
//									}
//
//								} else {
//
//									ipV4 = (String) ipObject;
//								}
//
//								ob.put("Hostip", ipV4);
//							} else {
//
//								if (objectip.containsKey("name")) {
//
//									ob.put("Hostip", objectip.get("name"));
//								} else {
//									ob.put("Hostip", "NA");
//								}
//								System.out.println("[INFO] String []" + ob);
//
//							}
//
//						} else {
//							ob.put("Hostip", "NA");
//						}
//						//ob.put("Message", sourceAsMap.get("message"));
//						if(sourceAsMap.containsKey("message")) {
//							ob.put("Message", sourceAsMap.get("message"));
//						}
//						else {
//							ob.put("Message", "NA");
//						}
//						
//						
//						
//						
//						
//						
//						
//						
//						
//						
//						arr.put(ob);
//						// alleventdata.add(hit.getSourceAsString());
//
//					}
////					LogofSource = alleventdata.toString();
////					arr2 = new JSONArray(LogofSource);
////					 System.out.println("viewAllEventListing42 data:" + arr2);
////					if (arr2 == null) {
////						arr2 = new JSONArray(); // Initialize an empty JSON array
////					}
////				}
////			} else {
////				arr2 = new JSONArray(); // Initialize an empty JSON array
////			}
//
//				}
//			}
//		} catch (Exception e) {
//			e.printStackTrace();
//		}
//		ElasticConnection.closeconnection();
////		System.out.println("viewAllEventListing42 particular alert:" + arr);
//		return arr;
//	}

	public JSONArray Rulelistingonclick_bk(String timerange) {

		JSONArray arr = new JSONArray();

		ElasticConnectionNew ElasticConnectionNew = new ElasticConnectionNew();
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
			searchSourceBuilder.size(300);

			SearchResponse searchResponse = null;
//			
			String[] indices = ElasticConnectionNew.indexExistNames();
			String indexname = "";
			for (String action : indices) {
				// indexname = action;
//				if(indexname.equalsIgnoreCase(AppData.ALERT_INDEX))
//				{

				searchSourceBuilder.query(boolQuery);
				searchResponse = ElasticConnectionNew.searchrequest(searchSourceBuilder, action);

				if (searchResponse != null) {
					SearchHits hits = searchResponse.getHits();

					for (SearchHit hit : hits) {

						JSONObject ob = new JSONObject();
						String id = hit.getId(); // Get document ID
						Map<String, Object> sourceAsMap = hit.getSourceAsMap();
						ob.put("Type1",
								"<a href='#' data-toggle='modal' data-target='#actionTakenModel'onclick='myFunction(\""
										+ id + "\")'><i class='fa fa-solid fa-expand' title='Logs'></i></a>");

						if (sourceAsMap.get("kibana.alert.reason") == null) {
							ob.put("alertreason", "NA");
						} else {
							ob.put("alertreason", sourceAsMap.get("kibana.alert.reason").toString());
						}

						String executable = null;
//							if(indexname.equalsIgnoreCase(AppData.ALERT_INDEX))
//							{
						if (sourceAsMap.containsKey("process")) {

							// executable = executable.replace("\\", "\\\\");
							Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("process");
							if (objectprocess.containsKey("executable")) {
								// Object executeObject = objectprocess.get("executable");

								executable = objectprocess.get("executable").toString().replace("\\", "\\\\");
								System.out.println("executable:::" + executable);
//										ob.put("Path", executable);

							}
						} else {
							executable = "NA";
//									ob.put("Path", "NA");

						}

						String ipV4 = "";
						if (sourceAsMap.containsKey("source")) {
							Map<Object, Object> objectip = (Map<Object, Object>) sourceAsMap.get("source");

							Object ipObject = objectip.get("ip");
							// String ipV4 = "NA";
							if (ipObject != null) {
								System.out.println("[INFO] NOT NULL []" + ipObject);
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

								ob.put("Sourceip", ipV4);
							} else {

								if (objectip.containsKey("name")) {

									ob.put("Sourceip", objectip.get("name"));
								} else {
									ob.put("Sourceip", "NA");
								}
								System.out.println("[INFO] String []" + ob);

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
						if (sourceAsMap.containsKey("host")) {
							Map<Object, Object> objectip = (Map<Object, Object>) sourceAsMap.get("host");

							Object ipObject = objectip.get("ip");
							// String ipV4 = "NA";
							if (ipObject != null) {
								System.out.println("[INFO] NOT NULL []" + ipObject);
								if (ipObject instanceof JSONArray) {

									System.out.println("[INFO] String []" + ipObject);

									for (Object str : (JSONArray) ipObject) {
										System.out.println("" + str);

										InetAddress address = InetAddress.getByName((String) str);

										if (address instanceof Inet4Address) {
											ipHost = (String) str;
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
											ipHost = (String) str;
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
											ipHost = (String) str;
											// your IP is IPv4
										} else if (address instanceof Inet6Address) {
											// ipv6 = (String) str;
											// your IP is IPv6
										}
									}

								} else {
									ipHost = (String) ipObject;
								}

								ob.put("Hostip", ipHost);
							} else {

								if (objectip.containsKey("name")) {

									ob.put("Hostip", objectip.get("name"));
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
							ob.put("Message", sourceAsMap.get("message"));
						} else {
							ob.put("Message", "NA");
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

						String rulename = sourceAsMap.get("kibana.alert.rule.name").toString();
						if (sourceAsMap.containsKey("rule")) {
							Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("rule");
							if (objectprocess.containsKey("name")) {
								// Object executeObject = objectprocess.get("name");

								rulename = objectprocess.get("name").toString();
								System.out.println("name:::" + rulename);
								// ob.put("User", name);

							} else {
								rulename = "NA";
								// ob.put("User", "NA");

							}

						}

						String reason = sourceAsMap.get("kibana.alert.reason").toString();

						if (sourceAsMap.containsKey("reason")) {
							Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("reason");
							if (objectprocess.containsKey("name")) {
								// Object executeObject = objectprocess.get("name");

								reason = objectprocess.get("name").toString();
								System.out.println("name:::" + rulename);
								// ob.put("User", name);

							} else {
								reason = "NA";
								// ob.put("User", "NA");

							}

						}

						String status2 = sourceAsMap.get("kibana.alert.workflow_status").toString();
						if (status2.equalsIgnoreCase("open")) {

							ob.put("Action", "<a href='#'onclick='RuleDescription1(\""
									+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
									+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString()) + "\""
									+ ",\"" + sourceAsMap.get("kibana.alert.risk_score").toString() + "\"" + ",\"" + id
									+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.reason").toString()

									+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.workflow_status").toString() + "\")'"
									+ ">" + "<i class='fas fa-indent' onclick='myaction(this,\"" + id + "\",\""
									+ executable + "\", \"" + ipV4 + "\" ,\"" + name + "\" ,\"" + ipHost
									+ "\")' style='color: indianred;cursor: pointer;' title='Action' ></i>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<i class='fa fa-solid fa-check' onclick='addtocase(this, \""
									+ id + "\", \"" + rulename + "\" ,\"" + reason
									+ "\")' style='color: white; cursor: pointer;' title='Add to instance'></i></a>");
						}
//		                        else if(status2.equalsIgnoreCase("closed")) {
//									
//									ob.put("Action", actionnew);
//								}

						else if (status2 != null && status2.trim().equalsIgnoreCase("closed")) {
							Object actionsObj = sourceAsMap.get("alert.rule.actions");

							String actions = (actionsObj != null) ? actionsObj.toString() : "";

							ob.put("Action", actions);
						}

//								else if(status2.equalsIgnoreCase("closed")) {
//									String actions= sourceAsMap.get("alert.rule.actions").toString();
////									System.out.println("Actions:::"+actions);
////									ob.put("Action", actionnew);
//									ob.put("Action", actions);
//								}
						ob.put("Reason", sourceAsMap.get("kibana.alert.reason").toString());
						// ob.put("datetime", sourceAsMap.get("@timestamp").toString());
						String isoInstantString = sourceAsMap.get("@timestamp").toString(); // Example ISO Instant

						// Parse the ISO Instant string into an Instant object
						Instant instant = Instant.parse(isoInstantString);

						// Convert the Instant to the Indian timestamp format
						ZoneId indianTimeZone = ZoneId.of("Asia/Kolkata");
						ZonedDateTime indianTimestamp = instant.atZone(indianTimeZone);

						// Define the format for the Indian timestamp
						DateTimeFormatter indianTimestampFormat = DateTimeFormatter
								.ofPattern("dd-MM-yyyy HH:mm:ss.SSS");

						// Format the ZonedDateTime to the Indian timestamp format
						String indianTimestampString = indianTimestamp.format(indianTimestampFormat);

						// System.out.println("Indian Timestamp: " + indianTimestampString);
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
						String status = sourceAsMap.get("kibana.alert.workflow_status").toString();
						if (status.equalsIgnoreCase("open")) {
							status = "Open";
						} else {
							status = "Close";
						}
						ob.put("Status", status);

						arr.put(ob);
					}
				}

			}

			System.out.println("json allindices finalllll>>>>>>>>>>>>>>" + arr);

		} catch (Exception e) {
			e.printStackTrace();
		}
		ElasticConnectionNew.closeconnection();
		System.out.println("viewAllEventListing42 particular alert:" + arr);
		return arr;
	}

	public JSONArray Alerts_By_Name21(String severity, String status) throws IOException {

		JSONArray arr = new JSONArray();

		try {

			RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");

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
//				System.out.println("computerNameTerms" + computerNameTerms.getBuckets());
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

	public JSONArray distinctalertonclick(String severity, String status) {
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
			TermsQueryBuilder termsQuery3 = QueryBuilders.termsQuery("kibana.alert.severity", severity.toLowerCase());
			boolQuery.must(termsQuery3);

			// boolQuery.must(QueryBuilders.matchQuery("kibana.alert.severity",
			// severity.toLowerCase()));
			searchSourceBuilderBystatus
					.aggregation(AggregationBuilders.terms("distinct_values").field("kibana.alert.severity"));

			// Apply the RangeQueryBuilder to filter by timestamp within a specified date
			// range
			RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");
			boolQuery.must(rangeQuery);
			// boolQuery.must(termsQuery1);

			searchSourceBuilderBystatus.query(boolQuery);

			searchSourceBuilderBystatus.sort("@timestamp", SortOrder.DESC);
			searchSourceBuilderBystatus.size(200);

			searchSourceBuilderBystatus.trackTotalHits(true);
			SearchResponse searchResponseBystatus = ElasticConnection.searchrequest(searchSourceBuilderBystatus,
					ElasticConnection.ALERT_INDEX);
			Terms distinctValues = searchResponseBystatus.getAggregations().get("distinct_values");
//			System.out.println("status distinct:" + distinctValues.getBuckets());

			// Iterate over the distinct values
			long sum = 0;
			arr = new JSONArray();
			for (Terms.Bucket bucket : distinctValues.getBuckets()) {
				ob = new org.json.JSONObject();
				sum += bucket.getDocCount();

			}
			arr.put(sum);
//			System.out.println("sum ofonclick  count:::::" + sum);

			sourceBuilder.query(boolQuery);

		} catch (Exception e) {
			// TODO: handle exception
		}
		ElasticConnection.closeconnection();
		return arr;
	}

	public JSONArray getfootertableonclick(String severity, String status) {
		System.out.println("inside getfootertable methd::::::::::" + severity);
		JSONObject ob = null;
		JSONArray topSrcIP = new JSONArray();
		String LogofSource = null;
		List<String> alleventdata = null;

		JSONArray arr = null;
		try {

			String fieldname2 = "kibana.alert.severity";

			// Build the range query
			RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");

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
//						    object.put("log_" + bucket.getKey().toString(), bucket.getDocCount());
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

//	public String viewAllEventListing4particulaidalert(String documentId) {
//
//		JSONArray arr = new JSONArray();
//		String resultJson = " ";
//
//		try {
//			// logger.info("Connected to Elasticsearch cluster.");
//
//			// Create a search request to retrieve the document by _id
//			SearchRequest searchRequest = new SearchRequest();
//			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
//
//			// Use a match query to search for documents by _id
//			searchSourceBuilder.query(QueryBuilders.matchQuery("_id", documentId));
//
////			System.out.println("documentId:::"+documentId);
//			searchRequest.source(searchSourceBuilder);
//
//			// Execute the search request
//			SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder,
//					ElasticConnection.ALERT_INDEX);
//			List<Map<String, Object>> hitsList = new ArrayList<>();
//			Map<String, Object> hitsMap = new HashMap<>();
//			// System.out.println("searchResponse:" + searchResponse.getHits().getHits());
//			for (SearchHit hit : searchResponse.getHits().getHits()) {
//				// Access and process each document
//				// Map<String, Object> sourceAsMap = hit.getSourceAsMap();
//				String index = hit.getIndex();
//				// System.out.println("index:" + index);
//				float score = hit.getScore();
//				// System.out.println("score:" + score);
//				long version = hit.getVersion();
//				// System.out.println("version:" + version);
//				Map<String, Object> fields = hit.getSourceAsMap();
//				// System.out.println("fields:" + fields);
//				String isoInstantString = fields.get("@timestamp").toString(); // Example ISO Instant
//
//				// Parse the ISO Instant string into an Instant object
//				Instant instant = Instant.parse(isoInstantString);
//
//				// Convert the Instant to the Indian timestamp format
//				ZoneId indianTimeZone = ZoneId.of("Asia/Kolkata");
//				ZonedDateTime indianTimestamp = instant.atZone(indianTimeZone);
//
//				// Define the format for the Indian timestamp
//				DateTimeFormatter indianTimestampFormat = DateTimeFormatter.ofPattern("dd-MM-yyyy HH:mm:ss.SSS");
//
//				// Format the ZonedDateTime to the Indian timestamp format
//				String indianTimestampString = indianTimestamp.format(indianTimestampFormat);
//
//				// Create a map for the hit details
//				Map<String, Object> hitDetails = new HashMap<>();
//				hitDetails.put("index", index);
//				hitDetails.put("score", score);
//				hitDetails.put("version", version);
//				hitDetails.put("fields", fields);
//				hitsList.add(hitDetails);
//			}
//
//			// logger.info("Document: " + hitsList);
////			System.out.println("Document SOUT: " + hitsList);
//			ObjectMapper objectMapper = new ObjectMapper();
//
//			// Convert the hitsMap to JSON string
//			// resultJson = objectMapper.writeValueAsString(hitsMap);
//			resultJson = objectMapper.writerWithDefaultPrettyPrinter().writeValueAsString(hitsList);
//			resultJson = resultJson.substring(resultJson.indexOf("[") + 1, resultJson.lastIndexOf("]") - 1);
//			resultJson = resultJson.replaceAll("kibana\\.", "");
//			// System.out.println(" resultJson:"+resultJson);
//			// Print the JSON string containing all hits
//			// System.out.println(resultJson);
//
//			// System.out.println(objectMapper.writerWithDefaultPrettyPrinter().writeValueAsString(resultJson));
//
//		} catch (IOException e) {
//			e.printStackTrace();
//			// logger.severe("Error connecting to Elasticsearch: " + e.getMessage());
//		}
//		ElasticConnection.closeconnection();
//		// System.out.println();
//		return resultJson;
//	}

	public String viewAllEventListing4particulaidalert(String documentId) {

		JSONArray arr = new JSONArray();
		String resultJson = " ";

		try {
			// logger.info("Connected to Elasticsearch cluster.");

			// Create a search request to retrieve the document by _id
			SearchRequest searchRequest = new SearchRequest();
			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();

			// Use a match query to search for documents by _id
			searchSourceBuilder.query(QueryBuilders.matchQuery("_id", documentId));

			// searchRequest.source(searchSourceBuilder);

			// Execute the search request
//		SearchResponse searchResponseanti = ElasticConnection.searchrequest(searchSourceBuilder,
//				ElasticConnection.ANTIAPT_INDEX);

			String[] existIndex = ElasticConnection.indexExistNames();
			SearchResponse searchResponseedr = ElasticConnection.searchrequest(searchSourceBuilder, existIndex);
			List<Map<String, Object>> hitsList = new ArrayList<>();
			Map<String, Object> hitsMap = new HashMap<>();

			for (SearchHit hit : searchResponseedr.getHits().getHits()) {

				String index = hit.getIndex();
				// System.out.println("index:" + index);
				float score = hit.getScore();
				// System.out.println("score:" + score);
				long version = hit.getVersion();
				// System.out.println("version:" + version);
				Map<String, Object> fields = hit.getSourceAsMap();

				// Create a map for the hit details
				Map<String, Object> hitDetails = new HashMap<>();
				hitDetails.put("index", index);
				hitDetails.put("score", score);
				hitDetails.put("version", version);
				hitDetails.put("fields", fields);
				hitsList.add(hitDetails);
			}
			// }
			// logger.info("Document: " + hitsList);
			System.out.println("Document SOUT1: " + hitsList);
			ObjectMapper objectMapper = new ObjectMapper();

			// Convert the hitsMap to JSON string
			// resultJson = objectMapper.writeValueAsString(hitsMap);
			resultJson = objectMapper.writerWithDefaultPrettyPrinter().writeValueAsString(hitsList);
			resultJson = resultJson.substring(resultJson.indexOf("[") + 1, resultJson.lastIndexOf("]") - 1);
			resultJson = resultJson.replaceAll("kibana.", "");
//		 String searchTerm = "192.168.0.59";
//
//	        // Parse the JSON string
//	
//	        try {
//	            JsonNode rootNode = objectMapper.readTree(resultJson);
//
//	            // Search for the key or value
//	         searchJson(rootNode, searchTerm);
//	        } catch (Exception e) {
//	            e.printStackTrace();
//	        }
			// Print the JSON string containing all hits
			// System.out.println(resultJson);

			// System.out.println(objectMapper.writerWithDefaultPrettyPrinter().writeValueAsString(resultJson));

		} catch (IOException e) {
			e.printStackTrace();
			// logger.severe("Error connecting to Elasticsearch: " + e.getMessage());
		}
		ElasticConnection.closeconnection();
		// System.out.println();
		return resultJson;
	}

	public JSONArray PopupAlertRule() {
		// TODO Auto-generated method stub
		String ruleName = "null";
		String timestamp = "null";
		JSONArray arr = new JSONArray();
		try {
//			 RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp")
//			            .from("now-5m/m")
//			            .to("now/m");
			RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");

			// Create a term filter for "kibana.alert.workflow_status" with the value "open"
			TermQueryBuilder workflowStatusFilter = QueryBuilders.termQuery("kibana.alert.workflow_status", "open");
			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			BoolQueryBuilder boolQuery1 = QueryBuilders.boolQuery().must(rangeQuery).must(QueryBuilders.matchAllQuery())
					.must(workflowStatusFilter);
			searchSourceBuilder.query(boolQuery1);
			searchSourceBuilder.sort("@timestamp", SortOrder.DESC);
			// Create the search request

			SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder,
					ElasticConnection.ALERT_INDEX);
			// System.out.println("searchResponse in popup alert" + searchResponse);
			// Check if there are hits in the response
			if (searchResponse.getHits().getTotalHits().value > 0) {
				// Get the first hit (assumes you are only interested in one)
				SearchHit hit = searchResponse.getHits().getAt(0);

				// Get the value of the "kibana.alert.rule.name" field from the hit
				ruleName = hit.getSourceAsMap().get("kibana.alert.rule.name").toString();
				timestamp = hit.getSourceAsMap().get("@timestamp").toString();
				// System.out.println("ruleName within the last 5 minutes:"+ruleName);
				// You now have the "kibana.alert.rule.name" field value for the latest document
				// within the last 5 minutes

			} else {
				// Handle the case where no documents match the query
				// System.out.println("No matching documents found");
				ruleName = "NA";
			}
		} catch (Exception e) {
			e.printStackTrace();
		}
		// System.out.println("timestamp within the last 5 minutes:"+timestamp);
		// System.out.println("ruleName within the last 5 minutes:"+ruleName);
		arr.put(ruleName);
		arr.put(timestamp);
		// return ruleName;
		/// return ruleName + timestamp;
		System.out.println("timestamp,rulename array within the last 5 minutes :" + arr);
		return arr;
	}

//	public JSONArray RulelistingAlerts(String status) {
//
//		JSONArray arr2 = null;
//		System.out.println("inside rulisting methd::::::::::");
//
//		JSONArray arr = new JSONArray();
////	        String topLogSoruce = null;
//		String LogofSource = null;
//		List<String> alleventdata = null;
//		try {
//			SearchSourceBuilder searchSourceBuilderBystatus = new SearchSourceBuilder();
//			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();
//			if (status.equalsIgnoreCase("all")) {
//				boolQuery.must(QueryBuilders.matchAllQuery());
//			} else {
//				TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status", status);
//				boolQuery.must(termsQuery2);
//			}
//			
////			TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status", status);
////			boolQuery.must(termsQuery2);
//
//			// Apply the RangeQueryBuilder to filter by timestamp within a specified date
//			// range
//			RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");
//			boolQuery.must(rangeQuery);
//			// boolQuery.must(termsQuery1);
//
//			searchSourceBuilderBystatus.query(boolQuery);
//
//			searchSourceBuilderBystatus.sort("@timestamp", SortOrder.DESC);
//			searchSourceBuilderBystatus.size(200);
//
//			searchSourceBuilderBystatus.trackTotalHits(true);
//			SearchResponse searchResponseBystatus = ElasticConnection.searchrequest(searchSourceBuilderBystatus,
//					ElasticConnection.ALERT_INDEX);
//			System.out.println("status:" + searchResponseBystatus.getHits().getTotalHits().value);
//
//			System.out.println("status open");
//			
//		    String actionnew = "NA";
//            
//			// Build the range query
//
//			// searchRequest.source(searchSourceBuilder);
//
//			if (searchResponseBystatus != null) {
//				if (searchResponseBystatus.getHits().getTotalHits().value > 0) {
//
//					SearchHit[] hits = searchResponseBystatus.getHits().getHits();
//
//					for (SearchHit hit : hits) {
//
//						JSONObject ob = new JSONObject();
//						String id = hit.getId();
//
//						Map<String, Object> sourceAsMap = hit.getSourceAsMap();
//						
//						ob.put("Type1",
//								"<a href='#' data-toggle='modal' data-target='#actionTakenModel'onclick='myFunction(\""
//										+ id + "\")'><i class='fa fa-solid fa-expand' title='Logs'></i></a>");
//						
//						String executable=null;
//						if (sourceAsMap.containsKey("process")) {
//							
//							//executable = executable.replace("\\", "\\\\");
//							Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("process");
//							if (objectprocess.containsKey("executable")) {
//							//Object executeObject = objectprocess.get("executable");
//							
//
//								executable = objectprocess.get("executable").toString().replace("\\", "\\\\");
//								System.out.println("executable:::"+executable);
////								ob.put("Path", executable);
//							
//						} 
//						}
//						else
//						{
//							executable="NA";
////							ob.put("Path", "NA");
//							
//						}
//						
//						
//						
//						String ipV4 = "";
//						if (sourceAsMap.containsKey("source")) {
//							Map<Object, Object> objectip = (Map<Object, Object>) sourceAsMap.get("source");
//
//							Object ipObject = objectip.get("ip");
//							//String ipV4 = "NA";
//							if (ipObject != null) {
//								System.out.println("[INFO] NOT NULL []" + ipObject);
//								if (ipObject instanceof JSONArray) {
//
//									System.out.println("[INFO] String []" + ipObject);
//
//									for (Object str : (JSONArray) ipObject) {
//										System.out.println("" + str);
//
//										InetAddress address = InetAddress.getByName((String) str);
//
//										if (address instanceof Inet4Address) {
//											ipV4 = (String) str;
//											// your IP is IPv4
//										} else if (address instanceof Inet6Address) {
//											// ipv6 = (String) str;
//											// your IP is IPv6
//										}
//
//									}
//								} else if (ipObject instanceof String[]) {
//
//									System.out.println("--->" + ipObject);
//									for (String str : (String[]) ipObject) {
//										System.out.println("" + str);
//
//										InetAddress address = InetAddress.getByName((String) str);
//
//										if (address instanceof Inet4Address) {
//											ipV4 = (String) str;
//											// your IP is IPv4
//										} else if (address instanceof Inet6Address) {
//											// ipv6 = (String) str;
//											// your IP is IPv6
//										}
//									}
//								} else if (ipObject instanceof ArrayList) {
//
//									for (String str : (ArrayList<String>) ipObject) {
//										System.out.println("" + str);
//
//										InetAddress address = InetAddress.getByName((String) str);
//
//										if (address instanceof Inet4Address) {
//											ipV4 = (String) str;
//											// your IP is IPv4
//										} else if (address instanceof Inet6Address) {
//											// ipv6 = (String) str;
//											// your IP is IPv6
//										}
//
//									}
//
//								} else {
//
//									ipV4 = (String) ipObject;
//								}
//
//								ob.put("Sourceip", ipV4);
//							} else {
//
//								if (objectip.containsKey("name")) {
//
//									ob.put("Sourceip", objectip.get("name"));
//								} else {
//									ob.put("Sourceip", "NA");
//								}
//								System.out.println("[INFO] String []" + ob);
//
//							}
//
//						} else {
//							ob.put("Sourceip", "NA");
//						}
//						
//						if (sourceAsMap.containsKey("message")) {
//							ob.put("Message", sourceAsMap.get("message"));
//						} else {
//							ob.put("Message", "NA");
//						}
//						
//						
//						
//						
//						String ipHost = "";
//						if (sourceAsMap.containsKey("host")) {
//							Map<Object, Object> objectip = (Map<Object, Object>) sourceAsMap.get("host");
//
//							Object ipObject = objectip.get("ip");
//							//String ipV4 = "NA";
//							if (ipObject != null) {
//								System.out.println("[INFO] NOT NULL []" + ipObject);
//								if (ipObject instanceof JSONArray) {
//
//									System.out.println("[INFO] String []" + ipObject);
//
//									for (Object str : (JSONArray) ipObject) {
//										System.out.println("" + str);
//
//										InetAddress address = InetAddress.getByName((String) str);
//
//										if (address instanceof Inet4Address) {
//											ipHost = (String) str;
//											// your IP is IPv4
//										} else if (address instanceof Inet6Address) {
//											// ipv6 = (String) str;
//											// your IP is IPv6
//										}
//
//									}
//								} else if (ipObject instanceof String[]) {
//
//									System.out.println("--->" + ipObject);
//									for (String str : (String[]) ipObject) {
//										System.out.println("" + str);
//
//										InetAddress address = InetAddress.getByName((String) str);
//
//										if (address instanceof Inet4Address) {
//											ipHost = (String) str;
//											// your IP is IPv4
//										} else if (address instanceof Inet6Address) {
//											// ipv6 = (String) str;
//											// your IP is IPv6
//										}
//									}
//								} else if (ipObject instanceof ArrayList) {
//
//									for (String str : (ArrayList<String>) ipObject) {
//										System.out.println("" + str);
//
//										InetAddress address = InetAddress.getByName((String) str);
//
//										if (address instanceof Inet4Address) {
//											ipHost = (String) str;
//											// your IP is IPv4
//										} else if (address instanceof Inet6Address) {
//											// ipv6 = (String) str;
//											// your IP is IPv6
//										}
//
//									}
//
//								} else {
//
//									ipHost = (String) ipObject;
//								}
//
//								ob.put("Hostip", ipHost);
//							} else {
//
//								if (objectip.containsKey("name")) {
//
//									ob.put("Hostip", objectip.get("name"));
//								} else {
//									ob.put("Hostip", "NA");
//								}
//								System.out.println("[INFO] String []" + ob);
//
//							}
//
//						} else {
//							ob.put("Hostip", "NA");
//						}
//						//ob.put("Message", sourceAsMap.get("message"));
//						if(sourceAsMap.containsKey("message")) {
//							ob.put("Message", sourceAsMap.get("message"));
//						}
//						else {
//							ob.put("Message", "NA");
//						}
//						
//						
//						
//						String name = null;
//						if (sourceAsMap.containsKey("user")) {
//							
//							//String name;
//							Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("user");
//							if (objectprocess.containsKey("name")) {
//							//Object executeObject = objectprocess.get("name");
//							
//
//								name = objectprocess.get("name").toString();
//								System.out.println("name:::"+name);								
//								//ob.put("User", name);
//							
//						} 
//						}
//						else
//						{
//						 name="NA";
//							//ob.put("User", "NA");
//							
//						}
//						
//						
//						
//						String rulename= sourceAsMap.get("kibana.alert.rule.name").toString();
//						if (sourceAsMap.containsKey("rule")) {
//							Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("rule");
//							if (objectprocess.containsKey("name")) {
//								//Object executeObject = objectprocess.get("name");
//								
//
//									rulename = objectprocess.get("name").toString();
//									System.out.println("name:::"+rulename);								
//									//ob.put("User", name);
//								
//							} else
//							{
//								rulename="NA";
//								//ob.put("User", "NA");
//								
//							}
//							
//						}
//						
//						
//						String reason= sourceAsMap.get("kibana.alert.reason").toString();
//						if (sourceAsMap.containsKey("reason")) {
//							Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("reason");
//							if (objectprocess.containsKey("name")) {
//								//Object executeObject = objectprocess.get("name");
//								
//
//								    reason = objectprocess.get("name").toString();
//									System.out.println("name:::"+rulename);								
//									//ob.put("User", name);
//								
//							} else
//							{
//								reason="NA";
//								//ob.put("User", "NA");
//								
//							}
//							
//						}
//						
//						
//						String status2= sourceAsMap.get("kibana.alert.workflow_status").toString();
//						if(status2.equalsIgnoreCase("open")) {
//
//						ob.put("Action", "<a href='#'onclick='RuleDescription1(\""
//								+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
//								+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString()) + "\""
//								+ ",\"" + sourceAsMap.get("kibana.alert.risk_score").toString() + "\"" + ",\"" + id
//								+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.reason").toString()
//
//								+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.workflow_status").toString() + "\")'"
//								+ ">" + "<i class='fas fa-indent' onclick='myaction(this,\"" + id
//								+ "\",\""+executable+"\", \""+ipV4+"\" ,\""+name+"\" ,\""+ipHost+"\")' style='color: indianred;cursor: pointer;' title='Action' ></i>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<i class='fa fa-solid fa-check' onclick='addtocase(this, \""+id+"\", \""+rulename+"\" , \""+reason+"\")'  style='color: white; cursor: pointer;' title='Add to instance'></i></a>");
//						}
////                        else if(status2.equalsIgnoreCase("closed")) {
////							
////							ob.put("Action", actionnew);
////						}
//						
//						else if (status2 != null && status2.trim().equalsIgnoreCase("closed")) {
//						    Object actionsObj = sourceAsMap.get("alert.rule.actions");
//						    
//						    if (actionsObj != null) {
//						        String actions = actionsObj.toString();
//						        System.out.println("Actions:::" + actions);
//						        ob.put("Action", actions);
//						    } else {
//						    	
//						    	
//						        // Handle the case when "alert.rule.actions" is not present in the map
//						    }
//						    
//						}
//						
//						
//						
////						else if(status2.equalsIgnoreCase("closed")) {
////							String actions= sourceAsMap.get("alert.rule.actions").toString();
////							System.out.println("Actions:::"+actions);
////							//ob.put("Action", actionnew);
////							ob.put("Action", actions);
////						}
//						ob.put("Reason", sourceAsMap.get("kibana.alert.reason").toString());
//						// ob.put("datetime", sourceAsMap.get("@timestamp").toString());
//						String isoInstantString = sourceAsMap.get("@timestamp").toString(); // Example ISO Instant
//
//						// Parse the ISO Instant string into an Instant object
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
//
//						// System.out.println("Indian Timestamp: " + indianTimestampString);
//						ob.put("Timestamp", indianTimestampString);
//						ob.put("Rule",
//								"<a href='#'style='color:white;'onclick='RuleDescription(\""
//										+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\")'>"
//										+ sourceAsMap.get("kibana.alert.rule.name").toString() + "</a>");
//
//						// low=color:#607d3b;' high=color:#f38701 critical=color:#a73333; meduim
//						// olor:#ffb216;
//						if (sourceAsMap.get("kibana.alert.severity").toString().equalsIgnoreCase("low")) {
//
//							ob.put("Severity",
//									"<font color='#607d3b;'>"
//											+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
//											+ "</font>");
//						} else if (sourceAsMap.get("kibana.alert.severity").toString().equalsIgnoreCase("medium")) {
//							ob.put("Severity",
//									"<font color='#ffb216'>"
//											+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
//											+ "</font>");
//						}
//
//						else if (sourceAsMap.get("kibana.alert.severity").toString().equalsIgnoreCase("high")) {
//							ob.put("Severity",
//									"<font color='#f38701;'>"
//											+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
//											+ "</font>");
//						}
//
//						else if (sourceAsMap.get("kibana.alert.severity").toString().equalsIgnoreCase("critical")) {
//							ob.put("Severity",
//									"<font color='#a73333;'>"
//											+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
//											+ "</font>");
//						}
//
//						int objectrisk = (int) sourceAsMap.get("kibana.alert.risk_score");
//						// System.out.println("objectrisk:"+objectrisk);
//						ob.put("Risk", objectrisk);
//						
//						
//						String status1 = sourceAsMap.get("kibana.alert.workflow_status").toString();
//						if (status1.equalsIgnoreCase("open")) {
//							status = "Open";
//						} else {
//							status = "Close";
//						}
//						ob.put("Status", status);
//						
//						
//
////						if (sourceAsMap.containsKey("host")) {
////							Map<Object, Object> objectip = (Map<Object, Object>) sourceAsMap.get("host");
////
////							Object ipObject = objectip.get("ip");
////							//String ipV4 = "NA";
////							if (ipObject != null) {
////								// System.out.println("[INFO] NOT NULL []" + ipObject);
////								if (ipObject instanceof JSONArray) {
////
////									// System.out.println("[INFO] String []" + ipObject);
////
////									for (Object str : (JSONArray) ipObject) {
////										// System.out.println("" + str);
////
////										InetAddress address = InetAddress.getByName((String) str);
////
////										if (address instanceof Inet4Address) {
////											ipV4 = (String) str;
////											// your IP is IPv4
////										} else if (address instanceof Inet6Address) {
////											// ipv6 = (String) str;
////											// your IP is IPv6
////										}
////
////									}
////								} else if (ipObject instanceof String[]) {
////
////									// System.out.println("--->" + ipObject);
////									for (String str : (String[]) ipObject) {
////										System.out.println("" + str);
////
////										InetAddress address = InetAddress.getByName((String) str);
////
////										if (address instanceof Inet4Address) {
////											ipV4 = (String) str;
////											// your IP is IPv4
////										} else if (address instanceof Inet6Address) {
////											// ipv6 = (String) str;
////											// your IP is IPv6
////										}
////									}
////								} else if (ipObject instanceof ArrayList) {
////
////									for (String str : (ArrayList<String>) ipObject) {
////										// System.out.println("" + str);
////
////										InetAddress address = InetAddress.getByName((String) str);
////
////										if (address instanceof Inet4Address) {
////											ipV4 = (String) str;
////											// your IP is IPv4
////										} else if (address instanceof Inet6Address) {
////											// ipv6 = (String) str;
////											// your IP is IPv6
////										}
////
////									}
////
////								} else {
////
////									ipV4 = (String) ipObject;
////								}
////
////								ob.put("Hostip", ipV4);
////							} else {
////
////								if (objectip.containsKey("name")) {
////
////									ob.put("Hostip", objectip.get("name"));
////								} else {
////									ob.put("Hostip", "NA");
////								}
////								System.out.println("[INFO] String []" + ob);
////
////							}
////
////						} else {
////							ob.put("Hostip", "NA");
////						}
////						ob.put("Message", sourceAsMap.get("message"));
//						arr.put(ob);
//						// alleventdata.add(hit.getSourceAsString());
//
//					}
//
//				}
//			}
//		} catch (Exception e) {
//			e.printStackTrace();
//		}
//		ElasticConnection.closeconnection();
//		// System.out.println("viewAllEventListing42 alert:" + arr);
//		return arr;
//	}
//	

	public JSONArray RulelistingAlerts(String severity, String timerange) {

		JSONArray arr = new JSONArray();
		ElasticConnectionNew ElasticConnectionNew = new ElasticConnectionNew();

		try {

			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();

			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();

			RangeQueryBuilder rangeQuery = ElasticConnectionNew.createRangeQuery(timerange); // End of the current day

			boolQuery.must(rangeQuery);

			boolQuery.must(QueryBuilders.matchAllQuery());

			searchSourceBuilder.sort("@timestamp", SortOrder.DESC);
			searchSourceBuilder.size(400);

			SearchResponse searchResponse = null;
//		
			String[] indices = ElasticConnectionNew.indexExistNames();
			String indexname = "";

			for (String action : indices) {
				indexname = action;

				if (indexname.equalsIgnoreCase(AppData.ALERT_INDEX)) {
					if (severity.equalsIgnoreCase("all")) {
						boolQuery.must(QueryBuilders.matchAllQuery());

					} else {
						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.severity", severity);
						boolQuery.must(termsQuery2);

					}

					boolQuery.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));
					// searchSourceBuilder.query(boolQuery);

				} else {
					if (severity.equalsIgnoreCase("all")) {
						boolQuery.must(QueryBuilders.matchAllQuery());
//						searchSourceBuilder.query(boolQuery);

					} else {
						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
								severity);
						boolQuery.must(termsQuery2);
//						searchSourceBuilder.query(boolQuery);
					}

				}
				searchSourceBuilder.query(boolQuery);
				searchResponse = ElasticConnectionNew.searchrequest(searchSourceBuilder, action);

				if (searchResponse != null) {
					SearchHits hits = searchResponse.getHits();

					for (SearchHit hit : hits.getHits()) {

						JSONObject ob = new JSONObject();
						String id = hit.getId(); // Get document ID
						String index1 = hit.getIndex();
						// ob.put("type1", "<i class='fa fa-solid fa-expand'></i>");
						ob.put("ProcessTree",
								"<a href='#' data-toggle='modal' data-target='#actionTakenModel'onclick='openParentTreeModal(\""
										+ id + "\")'><i class='fa fa-solid fa-eye' style='color: #2196F3;'  title='Logs'></i></a>");
						ob.put("Type1",
								"<a href='#' data-toggle='modal' data-target='#actionTakenModel'onclick='myFunction(\""
										+ id + "\")'><i class='fa fa-solid fa-expand' title='Logs'></i></a>");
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
									    "<font color='#ffb216' style='cursor:pointer' onclick='RuleDescription(\""
									            + sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
									            + action + "\",\"" + id + "\")'>"
									            + capitalizeFirstLetter(sourceAsMap.get("kibana.alert.rule.name").toString())
									    + "</font>");

							} else if (sourceAsMap.get("kibana.alert.rule.severity").toString()
									.equalsIgnoreCase("medium")) {
								ob.put("severity",
										"<font color='#ffb216'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.severity").toString())
												+ "</font>");
								ob.put("rulename",
									    "<font color='#ffb216' style='cursor:pointer' onclick='RuleDescription(\""
									            + sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
									            + action + "\",\"" + id + "\")'>"
									            + capitalizeFirstLetter(sourceAsMap.get("kibana.alert.rule.name").toString())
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
									    "<font color='#ffb216' style='cursor:pointer' onclick='RuleDescription(\""
									            + sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
									            + action + "\",\"" + id + "\")'>"
									            + capitalizeFirstLetter(sourceAsMap.get("kibana.alert.rule.name").toString())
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
									    "<font color='#ffb216' style='cursor:pointer' onclick='RuleDescription(\""
									            + sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
									            + action + "\",\"" + id + "\")'>"
									            + capitalizeFirstLetter(sourceAsMap.get("kibana.alert.rule.name").toString())
									    + "</font>");
//						
							}

						}
						ob.put("id", id);

						String executable = null;
//					if(indexname.equalsIgnoreCase(AppData.ALERT_INDEX))
//					{
						if (sourceAsMap.containsKey("process")) {

							// executable = executable.replace("\\", "\\\\");
							Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("process");
							if (objectprocess.containsKey("executable")) {
								// Object executeObject = objectprocess.get("executable");

								executable = objectprocess.get("executable").toString().replace("\\", "\\\\");
								// System.out.println("executable:::"+executable);
//								ob.put("Path", executable);

							}
						} else {
							executable = "NA";
//							ob.put("Path", "NA");

						}

						String ipV4 = "";
						if (sourceAsMap.containsKey("source")) {
							Map<Object, Object> objectip = (Map<Object, Object>) sourceAsMap.get("source");

							Object ipObject = objectip.get("ip");
							// String ipV4 = "NA";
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
//
							ipHost = ipHost.replaceAll("\\[", "").replaceAll("\\]", "");
							ob.put("Hostip", sourceAsMap.get("logger_ip").toString().replaceAll("\\[", "")
									.replaceAll("\\]", ""));
							
							
						} else {
							ipHost = "NA";
							ob.put("Hostip", "NA");
						}

//						if (sourceAsMap.containsKey("host")) {
//							Map<Object, Object> objectip = (Map<Object, Object>) sourceAsMap.get("host");
//
//							Object ipObject = objectip.get("ip");
//							// String ipV4 = "NA";
//							if (ipObject != null) {
//								System.out.println("[INFO] NOT NULL []" + ipObject);
//								if (ipObject instanceof JSONArray) {
//
//									System.out.println("[INFO] String []" + ipObject);
//
//									for (Object str : (JSONArray) ipObject) {
//										System.out.println("" + str);
//
//										InetAddress address = InetAddress.getByName((String) str);
//
//										if (address instanceof Inet4Address) {
//											ipHost = (String) str;
//											// your IP is IPv4
//										} else if (address instanceof Inet6Address) {
//											// ipv6 = (String) str;
//											// your IP is IPv6
//										}
//
//									}
//								} else if (ipObject instanceof String[]) {
//
//									System.out.println("--->" + ipObject);
//									for (String str : (String[]) ipObject) {
//										System.out.println("" + str);
//
//										InetAddress address = InetAddress.getByName((String) str);
//
//										if (address instanceof Inet4Address) {
//											ipHost = (String) str;
//											// your IP is IPv4
//										} else if (address instanceof Inet6Address) {
//											// ipv6 = (String) str;
//											// your IP is IPv6
//										}
//									}
//								} else if (ipObject instanceof ArrayList) {
//
//									for (String str : (ArrayList<String>) ipObject) {
//										System.out.println("" + str);
//										InetAddress address = InetAddress.getByName((String) str);
//										if (address instanceof Inet4Address) {
//											ipHost = (String) str;
//											// your IP is IPv4
//										} else if (address instanceof Inet6Address) {
//											// ipv6 = (String) str;
//											// your IP is IPv6
//										}
//
//									}
//
//								} else {
//
//									ipHost = (String) ipObject;
//								}
//
//								ob.put("Hostip", ipHost);
//							} else {
//
//								if (objectip.containsKey("name")) {
//
//									ob.put("Hostip", objectip.get("name"));
//								} else {
//									ob.put("Hostip", "NA");
//								}
//								System.out.println("[INFO] String []" + ob);
//
//							}
//
//						} else {
//							ob.put("Hostip", "NA");
//						}
//						

						// ob.put("Message", sourceAsMap.get("message"));
						if (sourceAsMap.containsKey("message")) {
							ob.put("Message", sourceAsMap.get("message"));
						} else {
							ob.put("Message", "NA");
						}

						String name = null;
						if (sourceAsMap.containsKey("user")) {

							// String name;
							Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("user");
							if (objectprocess.containsKey("name")) {
								// Object executeObject = objectprocess.get("name");

								name = objectprocess.get("name").toString();
								// System.out.println("name:::"+name);
								// ob.put("User", name);

							}
						} else {
							name = "NA";
							// ob.put("User", "NA");

						}

						String rulename = sourceAsMap.get("kibana.alert.rule.name").toString();
						if (sourceAsMap.containsKey("rule")) {
							Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("rule");
							if (objectprocess.containsKey("name")) {
								// Object executeObject = objectprocess.get("name");

								rulename = objectprocess.get("name").toString();
								// System.out.println("name:::"+rulename);
								// ob.put("User", name);

							} else {
								rulename = "NA";
								// ob.put("User", "NA");

							}

						}

						String reason = sourceAsMap.get("kibana.alert.reason").toString();

						if (sourceAsMap.containsKey("reason")) {
							Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("reason");
							if (objectprocess.containsKey("name")) {
								// Object executeObject = objectprocess.get("name");

								reason = objectprocess.get("name").toString();
								// System.out.println("name:::"+rulename);
								// ob.put("User", name);

							} else {
								reason = "NA";
								// ob.put("User", "NA");

							}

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

						if (sourceAsMap.containsKey("kibana.alert.risk_score")) {

							String status2 = sourceAsMap.get("kibana.alert.workflow_status").toString();
							if (status2.equalsIgnoreCase("open")) {

								ob.put("Action", "<a href='#'onclick='RuleDescription1(\""
										+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
										+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
										+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.risk_score").toString() + "\""
										+ ",\"" + id + "\"" + ",\"" + sourceAsMap.get("kibana.alert.reason").toString()

										+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.workflow_status").toString()
										+ "\")'" + ">" + "<i class='fas fa-indent' onclick='myaction(this,\"" + id
										+ "\",\"" + executable + "\", \"" + ipV4 + "\" ,\"" + name + "\" ,\"" + ipHost

										+ "\" ,\"" + targetUserName
										+ "\")' style='color: indianred;cursor: pointer;' title='Action' ></i>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<i class='fa fa-solid fa-check' onclick='addtocase(this, \""
										+ id + "\", \"" + rulename + "\" ,\"" + reason
										+ "\")' style='color: white; cursor: pointer;' title='Alerts Info'></i></a>");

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
							if (status2.equalsIgnoreCase("open")) {
								ob.put("Action", "<a href='#'onclick='RuleDescription1(\""
										+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
										+ capitalizeFirstLetter(
												sourceAsMap.get("kibana.alert.rule.severity").toString())
										+ "\"" + ",\"" + score + "\"" + ",\"" + id + "\"" + ",\""
										+ sourceAsMap.get("kibana.alert.reason").toString() + "\"" + ",\""
										+ sourceAsMap.get("kibana.alert.workflow_status").toString() + "\")'" + ">"
										+ "<i class='fas fa-indent' onclick='myaction(this,\"" + id + "\",\""
										+ executable + "\", \"" + ipV4 + "\" ,\"" + name + "\" ,\"" + ipHost + "\",\""
										+ targetUserName
										+ "\")' style='color: indianred;cursor: pointer;' title='Action' ></i>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<i class='fa fa-solid fa-check' onclick='addtocase(this, \""
										+ id + "\", \"" + rulename + "\" ,\"" + reason
										+ "\")' style='color: white; cursor: pointer;' title='Alerts Info'></i></a>");
							} else if (status2 != null && status2.trim().equalsIgnoreCase("closed")) {
								Object actionsObj = sourceAsMap.get("alert.rule.actions");

								String actions = (actionsObj != null) ? actionsObj.toString() : "";

								ob.put("Action", actions);
							}
							ob.put("Risk", "NA");
						}

//					if (sourceAsMap.containsKey("ip_ADDRESS")) {
//
//						ob.put("Hostip", sourceAsMap.get("ip_ADDRESS").toString());
//					} else if (sourceAsMap.containsKey("sourceip")) {
//						ob.put("Hostip", sourceAsMap.get("sourceip").toString());
//					} else {
//
////						System.out.println("source" + sourceAsMap);
//
//						if (sourceAsMap.get("host") == null) {
//							ob.put("Hostip", "NA");
//						} else {
//
//							Map<Object, Object> host = (Map<Object, Object>) sourceAsMap.get("host");
//							String hostname = host.get("name").toString();
//
//							ob.put("Hostip", hostname);
//						}
//
//					}

						if (sourceAsMap.containsKey("kibana.alert.status")) {

							// System.out.println("inside alert status");
//					           System.out.println("status"+sourceAsMap.get("kibana.alert.status").toString());
							ob.put("status", sourceAsMap.get("kibana.alert.status").toString());
						} else {

							ob.put("status", "Open");
						}
						if (sourceAsMap.containsKey("kibana.alert.workflow_status")) {
							// System.out.println("inside workflow status");
							// System.out.println("status" +
							// sourceAsMap.get("kibana.alert.workflow_status").toString());
							ob.put("status", sourceAsMap.get("kibana.alert.workflow_status").toString());
						} else {
							ob.put("status", "Open");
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

			// System.out.println("json allindices finalllll>>>>>>>>>>>>>>" + arr);

		} catch (Exception e) {
			e.printStackTrace();
		}
		ElasticConnectionNew.closeconnection();
		// System.out.println("viewAllEventListing42 particular alert:" + arr);
		return arr;
	}

	public JSONArray viewAllEventListingdistinctrulename() {

		JSONArray arr = new JSONArray();

		try {
			String[] indices = ElasticConnection.indexExistNames();

			for (String index : indices) {
				TermsAggregationBuilder aggregationBuilder;

				if (index.equalsIgnoreCase(AppData.ALERT_INDEX)) {
					aggregationBuilder = AggregationBuilders.terms("distinct_values_alert")
							.field("kibana.alert.rule.name").size(100000);
				} else {
					aggregationBuilder = AggregationBuilders.terms("distinct_values_other")
							.field("kibana.alert.rule.name.keyword").size(100000);
				}

				SearchRequest searchrequest = new SearchRequest();
				SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder()
						.query(QueryBuilders.matchAllQuery());

				searchSourceBuilder.aggregation(aggregationBuilder);
				searchrequest.source(searchSourceBuilder);

				SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder, index);

				Terms distinctValues = searchResponse.getAggregations().get(aggregationBuilder.getName());

				for (Terms.Bucket bucket : distinctValues.getBuckets()) {
					String distinctValue = bucket.getKeyAsString();
					arr.put(distinctValue);
					System.out.println("Distinct Value: " + distinctValue);
				}
			}
		} catch (Exception e) {
			e.printStackTrace();
			// logger.severe("Error connecting to Elasticsearch in
			// viewAllEventListingDistinctRuleName: " + e.getMessage());
		} finally {
			ElasticConnection.closeconnection();
		}

		System.out.println("arr viewAllEventListingDistinctRuleName: " + arr);

		return arr;
	}

	public String viewAllEventListing4particulaid(String documentId) {

		// Replace with your Elasticsearch password
		JSONArray arr = new JSONArray();
		String resultJson = " ";

		try {
			// logger.info("Connected to Elasticsearch cluster.");
			// Create a search request to retrieve the document by _id
			SearchRequest searchRequest = new SearchRequest();
			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();

			// Use a match query to search for documents by _id
			searchSourceBuilder.query(QueryBuilders.matchQuery("_id", documentId));

			searchRequest.source(searchSourceBuilder);

			// Execute the search request
			SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder);
			List<Map<String, Object>> hitsList = new ArrayList<>();
			Map<String, Object> hitsMap = new HashMap<>();
			for (SearchHit hit : searchResponse.getHits().getHits()) {
				// Access and process each document
				// Map<String, Object> sourceAsMap = hit.getSourceAsMap();
				String index = hit.getIndex();
				// System.out.println("index:" + index);
				float score = hit.getScore();
				// System.out.println("score:" + score);
				long version = hit.getVersion();
				// System.out.println("version:" + version);
				Map<String, Object> fields = hit.getSourceAsMap();
				// System.out.println("fields:" + fields);
				String isoInstantString = fields.get("@timestamp").toString(); // Example ISO Instant

				// Parse the ISO Instant string into an Instant object
				Instant instant = Instant.parse(isoInstantString);

				// Convert the Instant to the Indian timestamp format
				ZoneId indianTimeZone = ZoneId.of("Asia/Kolkata");
				ZonedDateTime indianTimestamp = instant.atZone(indianTimeZone);

				// Define the format for the Indian timestamp
				DateTimeFormatter indianTimestampFormat = DateTimeFormatter.ofPattern("dd-MM-yyyy HH:mm:ss.SSS");

				// Format the ZonedDateTime to the Indian timestamp format
				String indianTimestampString = indianTimestamp.format(indianTimestampFormat);

				// Create a map for the hit details
				Map<String, Object> hitDetails = new HashMap<>();
				hitDetails.put("index", index);
				hitDetails.put("score", score);
				hitDetails.put("version", version);
				hitDetails.put("fields", fields);
				hitsList.add(hitDetails);
			}

			// logger.info("Document: " + hitsList);
			System.out.println("Document SOUT: " + hitsList);
			ObjectMapper objectMapper = new ObjectMapper();

			// Convert the hitsMap to JSON string
			// resultJson = objectMapper.writeValueAsString(hitsMap);
			resultJson = objectMapper.writerWithDefaultPrettyPrinter().writeValueAsString(hitsList);
			resultJson = resultJson.substring(resultJson.indexOf("[") + 1, resultJson.lastIndexOf("]") - 1);
			resultJson = resultJson.replaceAll("kibana.", "");

			// Print the JSON string containing all hits
			// System.out.println(resultJson);

			// System.out.println(objectMapper.writerWithDefaultPrettyPrinter().writeValueAsString(resultJson));

		} catch (IOException e) {
			e.printStackTrace();
			// logger.severe("Error connecting to Elasticsearch: " + e.getMessage());
		}
		ElasticConnection.closeconnection();
		// System.out.println();
		return resultJson;

	}

	public JSONArray viewAllEventListingdistinctrule() {
		JSONArray arr = new JSONArray();
		try {
			SearchRequest searchRequest = new SearchRequest();
			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			searchSourceBuilder.query(QueryBuilders.matchAllQuery());
			TermsAggregationBuilder aggregationBuilder = AggregationBuilders.terms("distinct_values")
					.field("event.action.keyword").size(100000);
			searchSourceBuilder.aggregation(aggregationBuilder);
			searchRequest.source(searchSourceBuilder);
			// Execute the search request

			SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder);

			Terms distinctValues = searchResponse.getAggregations().get("distinct_values");
			for (Terms.Bucket bucket : distinctValues.getBuckets()) {
				String distinctValue = bucket.getKeyAsString();
				arr.put(distinctValue);
				// System.out.println("Distinct Value: " + distinctValue);
			}

		} catch (Exception e) {
			e.printStackTrace();
			// logger.severe("Error connecting to Elasticsearch: " + e.getMessage());
		}
		ElasticConnection.closeconnection();
		// System.out.println("arr viewAllEventListingdistinctrule:"+arr);
		return arr;
	}

	public JSONArray AlertList() {

		JSONArray newAppListJson = new JSONArray();

		try {

			Instant twoMinutesAgo = Instant.now().minus(10, ChronoUnit.MINUTES);
			Date fromTime = Date.from(twoMinutesAgo);
			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();

			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery()
					.should(QueryBuilders.termQuery("kibana.alert.status", "active"))
					.should(QueryBuilders.termQuery("kibana.alert.status", "Update"));

			searchSourceBuilder.sort("@timestamp", SortOrder.DESC);
			String[] indices = ElasticConnection.indexExistNames();
			String indexname = "";
			for (String action : indices) {
				System.err.println("action:::::" + action);
				SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder, action);
				searchSourceBuilder.query(boolQuery);
				searchSourceBuilder.trackTotalHits(true);
				long totalDocumentCount = searchResponse.getHits().getTotalHits().value;
				System.out.println("Total totalDocumentsInserted: " + totalDocumentCount);

				// Scroll through all documents using the Scroll API
				// while (searchResponse.getHits().getHits().length > 0) {
				for (SearchHit hit : searchResponse.getHits().getHits()) {

					JSONObject jobj = new JSONObject();

					String documentId = hit.getId();
					jobj.put("Id", documentId);
					// jobj.put("_id", documentId);
					Map<String, Object> sourceAsMap = hit.getSourceAsMap();
//               
//                if (sourceAsMap.containsKey("message")) {
//                    
//                    jobj.put("message", sourceAsMap.get("message").toString());
//
//                }

//                jobj.put("kibana.alert.rule.severity", sourceAsMap.get("kibana.alert.rule.severity"));
//                jobj.put("kibana.alert.rule.risk_score", sourceAsMap.get("kibana.alert.rule.risk_score"));
//                jobj.put("kibana.alert.reason", sourceAsMap.get("kibana.alert.reason").toString());
//                jobj.put("@timestamp", sourceAsMap.get("@timestamp").toString());
					jobj.put("kibana.alert.rule.name", sourceAsMap.get("kibana.alert.rule.name").toString());

//                if (sourceAsMap.get("kibana.alert.status") != null) {
//                    jobj.put("kibana.alert.status", sourceAsMap.get("kibana.alert.status").toString());
//                } else {
//                    jobj.put("kibana.alert.status", "NA");
//                }

					if (sourceAsMap.containsKey("user")) {
						Object userObject = sourceAsMap.get("user");

						if (userObject instanceof List) {
							List<Map<String, Object>> listuser = (List<Map<String, Object>>) userObject;
							jobj.put("user", listuser);
						} else if (userObject instanceof Map) {
							Map<String, Object> listuser = (Map<String, Object>) userObject;
							// Handle the map as needed
							jobj.put("user", listuser);
						}
					}

//               if (sourceAsMap.containsKey("process")) {
//                    Object processObject = sourceAsMap.get("process");
//
//                    if (processObject instanceof List) {
//                        List<Map<String, Object>> listprocess = (List<Map<String, Object>>) processObject;
//                        jobj.put("process", listprocess);
//                    } else if (processObject instanceof Map) {
//                        Map<String, Object> listprocess= (Map<String, Object>) processObject;
//                        // Handle the map as needed
//                        jobj.put("process", listprocess);
//                    }
//                }
//                jobj.put("kibana.alert.workflow_status", sourceAsMap.get("kibana.alert.workflow_status").toString());

//                if (sourceAsMap.containsKey("file")) {
//                    Object fileObject = sourceAsMap.get("file");
//
//                    if (fileObject instanceof List) {
//                        List<Map<String, Object>> listfile = (List<Map<String, Object>>) fileObject;
//                        jobj.put("file", listfile);
//                    } else if (fileObject instanceof Map) {
//                        Map<String, Object> listfile= (Map<String, Object>) fileObject;
//                        // Handle the map as needed
//                        jobj.put("file", listfile);
//                    }
//                }
//              if (sourceAsMap.containsKey("destination")) {
//                    Object destinationObject = sourceAsMap.get("destination");
//
//                    if (destinationObject instanceof List) {
//                        List<Map<String, Object>> listdestination = (List<Map<String, Object>>) destinationObject;
//                        jobj.put("destination", listdestination);
//                    } else if (destinationObject instanceof Map) {
//                        Map<String, Object> listdestination= (Map<String, Object>) destinationObject;
//                        // Handle the map as needed
//                        jobj.put("destination", listdestination);
//                    }
//                }
					if (sourceAsMap.containsKey("source")) {
						Object sourceObject = sourceAsMap.get("source");

						if (sourceObject instanceof List) {
							List<Map<String, Object>> sourcefile = (List<Map<String, Object>>) sourceObject;
							jobj.put("source", sourcefile);
						} else if (sourceObject instanceof Map) {
							Map<String, Object> sourcefile = (Map<String, Object>) sourceObject;
							// Handle the map as needed
							jobj.put("source", sourcefile);
						}
					}

					if (sourceAsMap.containsKey("host")) {
						Object hostObject = sourceAsMap.get("host");

						if (hostObject instanceof List) {
							List<Map<String, Object>> listhost = (List<Map<String, Object>>) hostObject;
							jobj.put("host", listhost);
						} else if (hostObject instanceof Map) {
							Map<String, Object> hostMap = (Map<String, Object>) hostObject;
							// Handle the map as needed
							jobj.put("host", hostMap);
						}
					}

//               

//                         if (sourceAsMap.containsKey("alert.rule.actions")) {
//                    
//                    jobj.put("alert.rule.actions", sourceAsMap.get("alert.rule.actions").toString());
//                         }
//                         else{
//                           jobj.put("alert.rule.actions", "NA");   
//                         }
					newAppListJson.put(jobj);
//                       if (newAppListJson.length() == 20 ) //AllSysLogEvents.liveSysLogs.add(dataEvent);
//                        {
					System.out.println("[INFO] Window Log ALLSYSLOGEVENTSERVER:" + newAppListJson.length());

					String data = newAppListJson.toString();

				}
			}

		} catch (Exception e) {
			e.printStackTrace();
			System.err.println("Error connecting to Elasticsearch: " + e.getMessage());
		}

		ElasticConnection.closeconnection();
		return newAppListJson;
	}

//	public JSONArray actionrule() {
//		JSONArray array = new JSONArray();
//		SearchResponse searchResponse = null;
//		try {
//			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();
//			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
//
//			boolQuery.must(QueryBuilders.matchAllQuery());
////			boolQuery.must(QueryBuilders.termsQuery("alert.tags", tags));
//			searchSourceBuilder.query(boolQuery);
////			SearchResponse searchResponse = null;
//
//			SearchRequest searchRequest = new SearchRequest(".kibana_alerting_cases");// read from application
//																						// properties
//			searchSourceBuilder.size(2000);
//			searchRequest.source(searchSourceBuilder);
//			searchResponse = ElasticConnection.getConnection().search(searchRequest, RequestOptions.DEFAULT);
//
//			SearchHits hits = searchResponse.getHits();
//			JSONObject ob = null;
//
//			int sr_no = 0;
//			System.out.println("searchResponse.getHits().getTotalHits().value:::::::::::::::::::::"
//					+ searchResponse.getHits().getTotalHits().value);
//			if (searchResponse.getHits().getTotalHits().value > 0) {
//				for (SearchHit hit : hits.getHits()) {
//					sr_no++;
//					ob = new JSONObject();
//
//					String id = hit.getId(); // Get document ID
//					ob.put("Sr_no", sr_no);
//
//					Map<String, Object> sourceAsMap = hit.getSourceAsMap();
//
//					if (sourceAsMap.containsKey("alert")) {
//						Map<Object, Object> object4 = (Map<Object, Object>) sourceAsMap.get("alert");
//
//						ob.put("tags", object4.get("tags").toString());
//						if (object4.containsKey("name")) {
//							ob.put("Name", object4.get("name").toString());
//						}
//						if (object4.containsKey("params")) {
//							Map<String, Object> paramsMap = (Map<String, Object>) object4.get("params");
//							if (paramsMap.containsKey("riskScore")) {
//								ob.put("Risk_Score", paramsMap.get("riskScore"));
//							}
//							if (paramsMap.containsKey("severity")) {
//								ob.put("severity", paramsMap.get("severity"));
//							}
//							if (paramsMap.containsKey("description")) {
//								ob.put("description", paramsMap.get("description"));
//							}
//							if (paramsMap.containsKey("ruleId")) {
//								ob.put("ruleId", paramsMap.get("ruleId"));
//							}
//						}
////						if (object4.containsKey("tags")) {
////							ob.put("tags", object4.get("tags").toString());
////						}
//					}
//					array.put(ob);
//				}
//				// Insert data into action_rulename table
//				// insertIntoActionRuleName(array);
//			}
////			System.out.println("final array :::::::::::::::::new:::::::::::::::" + array);
//		} catch (Exception e) {
//			e.printStackTrace();
//		}
//		return array;
//	}

	public JSONArray actionrule() {
		JSONArray array = new JSONArray();
		SearchResponse searchResponse = null;

		try {
			// Indices to query
			String[] indices = { ".kibana_alerting_cases", "siem_alerts" };

			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();
			boolQuery.must(QueryBuilders.matchAllQuery());

			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			searchSourceBuilder.query(boolQuery);
			searchSourceBuilder.size(2000);

			for (String index : indices) {
				System.out.println("Fetching data from index ::::: " + index);

				SearchRequest searchRequest = new SearchRequest(index);
				searchRequest.source(searchSourceBuilder);

				searchResponse = ElasticConnection.getConnection().search(searchRequest, RequestOptions.DEFAULT);
				SearchHits hits = searchResponse.getHits();
				int sr_no = 0;

				System.out.println("Total hits for " + index + " ::::::::::::::::: "
						+ searchResponse.getHits().getTotalHits().value);

				if (searchResponse.getHits().getTotalHits().value > 0) {
					for (SearchHit hit : hits.getHits()) {
						sr_no++;
						JSONObject ob = new JSONObject();
						ob.put("Sr_no", sr_no);

						Map<String, Object> sourceAsMap = hit.getSourceAsMap();

						// Case 1: Data from .kibana_alerting_cases
						if (index.equals(".kibana_alerting_cases")) {

							if (sourceAsMap.containsKey("alert")) {
								Map<String, Object> alertObj = (Map<String, Object>) sourceAsMap.get("alert");

								if (alertObj.containsKey("tags"))
									ob.put("tags", alertObj.get("tags").toString());

								if (alertObj.containsKey("name"))
									ob.put("Name", alertObj.get("name").toString());

								if (alertObj.containsKey("params")) {
									Map<String, Object> paramsMap = (Map<String, Object>) alertObj.get("params");

									if (paramsMap.containsKey("riskScore"))
										ob.put("Risk_Score", paramsMap.get("riskScore"));

									if (paramsMap.containsKey("severity"))
										ob.put("severity", paramsMap.get("severity"));

									if (paramsMap.containsKey("description"))
										ob.put("description", paramsMap.get("description"));

									if (paramsMap.containsKey("ruleId"))
										ob.put("ruleId", paramsMap.get("ruleId"));
								}
							}
						}

						// Case 2: Data from siem_alerts
						else if (index.equals("siem_alerts")) {

							if (sourceAsMap.containsKey("rule_name"))
								ob.put("Name", sourceAsMap.get("rule_name").toString());

							if (sourceAsMap.containsKey("TIP.Score"))
								ob.put("Risk_Score", sourceAsMap.get("TIP.Score"));

							if (sourceAsMap.containsKey("severity"))
								ob.put("severity", sourceAsMap.get("severity").toString());

							if (sourceAsMap.containsKey("TIP.Source"))
								ob.put("tags", sourceAsMap.get("TIP.Source").toString());

							if (sourceAsMap.containsKey("alert_name"))
								ob.put("description", sourceAsMap.get("alert_name").toString());

							if (sourceAsMap.containsKey("attack_ids"))
								ob.put("ruleId", sourceAsMap.get("attack_ids").toString());
						}

						ob.put("index_name", index);
						array.put(ob);
					}
				}
			}
		} catch (Exception e) {
			e.printStackTrace();
		}

		return array;
	}

	public JSONArray RuleInfo(String id) {

		System.out.println("rule????:::::::::::::" + id);

		JSONArray arr = new JSONArray();

		ElasticConnectionNew ElasticConnectionNew = new ElasticConnectionNew();
		try {

			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();

			// Range query to filter documents by timestamp
			RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").gte("now/d").lt("now");
			boolQuery.must(rangeQuery);

			// Adding the rule matching query
			if (id != null && !id.isEmpty()) {
				boolQuery.must(QueryBuilders.matchQuery("kibana.alert.uuid", id));
			}

			// Exclude documents with building_block_type
			boolQuery.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));

			// Sorting and setting the size of the result
			searchSourceBuilder.sort("@timestamp", SortOrder.DESC);
			searchSourceBuilder.size(400);
			searchSourceBuilder.query(boolQuery);

			String[] indices = ElasticConnectionNew.indexExistNames();
			String indexname = "";
			for (String index : indices) {

				SearchResponse searchResponse = ElasticConnectionNew.searchrequest(searchSourceBuilder, index);

				if (searchResponse != null) {
					SearchHits hits = searchResponse.getHits();

					Set<String> encounteredHostIPs = new HashSet<>();

					for (SearchHit hit : hits.getHits()) {
						JSONObject ob = new JSONObject();
						// String id = hit.getId();
						Map<String, Object> sourceAsMap = hit.getSourceAsMap();

						if (sourceAsMap.containsKey("kibana.alert.uuid")
								&& sourceAsMap.get("kibana.alert.uuid").equals(id)) {
							String name = "NA";
							if (sourceAsMap.containsKey("user")) {
								Map<Object, Object> userMap = (Map<Object, Object>) sourceAsMap.get("user");
								if (userMap.containsKey("name")) {
									name = userMap.get("name").toString();
									System.out.println("name)))):::" + name);
									ob.put("UserName", name);
								} else {
									ob.put("UserName", "NA");
								}
							} else {
								ob.put("UserName", "NA");
							}

							// HostIp

							String ipHost = "NA";
							if (sourceAsMap.containsKey("logger_ip")) {
								ipHost = sourceAsMap.get("logger_ip").toString();

								ipHost = ipHost.replaceAll("\\[", "").replaceAll("\\]", "");
								ob.put("Hostip", sourceAsMap.get("logger_ip").toString().replaceAll("\\[", "")
										.replaceAll("\\]", ""));
							} else {
								ipHost = "NA";
								ob.put("Hostip", "NA");
							}

							if (sourceAsMap.containsKey("kibana.alert.rule.name")) {
								String rulename = sourceAsMap.get("kibana.alert.rule.name").toString();
								if (sourceAsMap.containsKey("rule")) {
									Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("rule");
									if (objectprocess.containsKey("name")) {
										rulename = objectprocess.get("name").toString();
									}
								}
								System.out.println("rulename:::" + rulename);
								ob.put("rulename", rulename);
							} else {
								ob.put("rulename", "NA");
							}

							String reason = "NA";
							if (sourceAsMap.containsKey("kibana.alert.reason")) {
								reason = sourceAsMap.get("kibana.alert.reason").toString();
								if (sourceAsMap.containsKey("reason")) {
									Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("reason");
									if (objectprocess.containsKey("name")) {
										reason = objectprocess.get("name").toString();
									}
								}
								System.out.println("reason:::" + reason);
							}
							ob.put("reason", reason);

							// Source Ip get

							String ipV4 = "NA";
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

											} else if (address instanceof Inet6Address) {

											}

										}
									} else if (ipObject instanceof String[]) {

										for (String str : (String[]) ipObject) {
											System.out.println("" + str);

											InetAddress address = InetAddress.getByName((String) str);

											if (address instanceof Inet4Address) {
												ipV4 = (String) str;

											} else if (address instanceof Inet6Address) {

											}
										}
									} else if (ipObject instanceof ArrayList) {

										for (String str : (ArrayList<String>) ipObject) {

											InetAddress address = InetAddress.getByName((String) str);

											if (address instanceof Inet4Address) {
												ipV4 = (String) str;

											} else if (address instanceof Inet6Address) {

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

							// Status

							if (sourceAsMap.containsKey("kibana.alert.workflow_status")) {
								System.out.println("inside workflow status");
								System.out
										.println("status" + sourceAsMap.get("kibana.alert.workflow_status").toString());
								ob.put("status", sourceAsMap.get("kibana.alert.workflow_status").toString());
							} else {
								ob.put("status", "open");
							}

							// Crate DAte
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
								String severity = sourceAsMap.get("kibana.alert.rule.severity").toString();
								String severityColor;
								switch (severity.toLowerCase()) {
								case "low":
									severityColor = "#607d3b";
									break;
								case "medium":
									severityColor = "#ffb216";
									break;
								case "high":
									severityColor = "#f38701";
									break;
								case "critical":
									severityColor = "#a73333";
									break;
								default:
									severityColor = "#000000";
								}

								System.out.println("Severity: " + severity);

								ob.put("severity", severity);

							}

							arr.put(ob);
						}
					}
				}

			}

		} catch (Exception e) {
			e.printStackTrace();
		}
		ElasticConnectionNew.closeconnection();
		// System.out.println("viewAllEventListing42 particular alert:" + arr);
		return arr;
	}

	public JSONArray RuleIncidents(String timerange) {

		JSONArray arr = new JSONArray();

		ElasticConnectionNew ElasticConnectionNew = new ElasticConnectionNew();
		try {

			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();

			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();

			RangeQueryBuilder rangeQuery = ElasticConnectionNew.createRangeQuery(timerange);

			boolQuery.must(rangeQuery);
			// boolQuery.must(termsQuery1);
			boolQuery.must(QueryBuilders.matchAllQuery());
//			searchSourceBuilder.query(boolQuery);

			searchSourceBuilder.sort("@timestamp", SortOrder.DESC);
			searchSourceBuilder.size(400);

			SearchResponse searchResponse = null;
//			
			String[] indices = ElasticConnectionNew.indexExistNames();
			String indexname = "";
			Map<String, Integer> ruleCountMap = new HashMap<>();
			Map<String, JSONObject> ruleDetailsMap = new HashMap<>();
			for (String action : indices) {

				boolQuery.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));
				searchSourceBuilder.query(boolQuery);
				searchResponse = ElasticConnectionNew.searchrequest(searchSourceBuilder, action);

				if (searchResponse != null) {
					SearchHits hits = searchResponse.getHits();

					for (SearchHit hit : hits.getHits()) {

						String rulename = "NA";
						Map<String, Object> sourceAsMap = hit.getSourceAsMap();

						if (sourceAsMap.containsKey("kibana.alert.rule.name")) {
							Object ruleNameObject = sourceAsMap.get("kibana.alert.rule.name");
							if (ruleNameObject != null) {
								rulename = ruleNameObject.toString();
							}
						}

						if (sourceAsMap.containsKey("rule")) {
							Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("rule");
							if (objectprocess.containsKey("name")) {
								Object nameObject = objectprocess.get("name");
								if (nameObject != null) {
									rulename = nameObject.toString();
								}
							}
						}

						// Update rule count in the map
						ruleCountMap.put(rulename, ruleCountMap.getOrDefault(rulename, 0) + 1);

						// Add or update the rule details in the map
						if (!ruleDetailsMap.containsKey(rulename)) {
							JSONObject ob = new JSONObject();
							String isoInstantString = sourceAsMap.get("@timestamp").toString();
							Instant instant = Instant.parse(isoInstantString);
							ZoneId indianTimeZone = ZoneId.of("Asia/Kolkata");
							ZonedDateTime indianTimestamp = instant.atZone(indianTimeZone);
							DateTimeFormatter indianTimestampFormat = DateTimeFormatter
									.ofPattern("dd-MM-yyyy HH:mm:ss.SSS");
							String indianTimestampString = indianTimestamp.format(indianTimestampFormat);
							ob.put("DateTime", indianTimestampString);

							String rulecategoryName = "NA";
							if (sourceAsMap.containsKey("event.category")
									&& sourceAsMap.get("event.category") != null) {
								Object categoryObject = sourceAsMap.get("event.category");
								if (categoryObject instanceof List) {
									List<?> categoryList = (List<?>) categoryObject;
									if (!categoryList.isEmpty()) {
										rulecategoryName = categoryList.get(0).toString();
									}
								} else {
									rulecategoryName = categoryObject.toString();
								}
							}

							if (sourceAsMap.containsKey("event")) {
								Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("event");
								if (objectprocess.containsKey("category") && objectprocess.get("category") != null) {
									Object categoryObject = objectprocess.get("category");
									if (categoryObject instanceof List) {
										List<?> categoryList = (List<?>) categoryObject;
										if (!categoryList.isEmpty()) {
											rulecategoryName = categoryList.get(0).toString();
										}
									} else {
										rulecategoryName = categoryObject.toString();
									}
								}
							}
							ob.put("rulecategoryName", rulecategoryName);

							ruleDetailsMap.put(rulename, ob);
						}
					}
				}
			}

			// Construct the final JSONArray
			for (Map.Entry<String, JSONObject> entry : ruleDetailsMap.entrySet()) {
				String rulename = entry.getKey();
				JSONObject ob = entry.getValue();
				ob.put("rulename", rulename);
				ob.put("ruleCount", ruleCountMap.get(rulename));
				arr.put(ob);
			}

		} catch (Exception e) {
			e.printStackTrace();
		} finally {
			ElasticConnectionNew.closeconnection();
		}
		return arr;
	}

	public JSONArray RuleIncidentStatus(String status, String timerange) {

		JSONArray arr = new JSONArray();
		ElasticConnectionNew ElasticConnectionNew = new ElasticConnectionNew();

		try {

			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();

			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();

			RangeQueryBuilder rangeQuery = ElasticConnectionNew.createRangeQuery(timerange); // End of the current day

			boolQuery.must(rangeQuery);

			boolQuery.must(QueryBuilders.matchAllQuery());

			searchSourceBuilder.sort("@timestamp", SortOrder.DESC);
			searchSourceBuilder.size(400);

			SearchResponse searchResponse = null;

			String[] indices = ElasticConnectionNew.indexExistNames();
			String indexname = "";

			for (String action : indices) {
				indexname = action;

				if (indexname.equalsIgnoreCase(AppData.ALERT_INDEX)) {
					if (status.equalsIgnoreCase("all")) {
						boolQuery.must(QueryBuilders.matchAllQuery());

					} else {
						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
								status);
						boolQuery.must(termsQuery2);

					}

					boolQuery.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));
					// searchSourceBuilder.query(boolQuery);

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

				}
				searchSourceBuilder.query(boolQuery);
				searchResponse = ElasticConnectionNew.searchrequest(searchSourceBuilder, action);

				if (searchResponse != null) {
					SearchHits hits = searchResponse.getHits();

					for (SearchHit hit : hits.getHits()) {

						JSONObject ob = new JSONObject();
						String id = hit.getId(); // Get document ID
						String index1 = hit.getIndex();
						// ob.put("type1", "<i class='fa fa-solid fa-expand'></i>");

						ob.put("Type1",
								"<a href='#' data-toggle='modal' data-target='#actionTakenModel'onclick='myFunction(\""
										+ id + "\")'><i class='fa fa-solid fa-expand' title='Logs'></i></a>");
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
									    "<font color='#ffb216' style='cursor:pointer' onclick='RuleDescription(\""
									            + sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
									            + action + "\",\"" + id + "\")'>"
									            + capitalizeFirstLetter(sourceAsMap.get("kibana.alert.rule.name").toString())
									    + "</font>");

							} else if (sourceAsMap.get("kibana.alert.rule.severity").toString()
									.equalsIgnoreCase("medium")) {
								ob.put("severity",
										"<font color='#ffb216'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.severity").toString())
												+ "</font>");
								ob.put("rulename",
									    "<font color='#ffb216' style='cursor:pointer' onclick='RuleDescription(\""
									            + sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
									            + action + "\",\"" + id + "\")'>"
									            + capitalizeFirstLetter(sourceAsMap.get("kibana.alert.rule.name").toString())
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
									    "<font color='#ffb216' style='cursor:pointer' onclick='RuleDescription(\""
									            + sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
									            + action + "\",\"" + id + "\")'>"
									            + capitalizeFirstLetter(sourceAsMap.get("kibana.alert.rule.name").toString())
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
									    "<font color='#ffb216' style='cursor:pointer' onclick='RuleDescription(\""
									            + sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
									            + action + "\",\"" + id + "\")'>"
									            + capitalizeFirstLetter(sourceAsMap.get("kibana.alert.rule.name").toString())
									    + "</font>");
//						
							}

						}
						ob.put("id", id);

						String executable = null;
//					if(indexname.equalsIgnoreCase(AppData.ALERT_INDEX))
//					{
						if (sourceAsMap.containsKey("process")) {

							// executable = executable.replace("\\", "\\\\");
							Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("process");
							if (objectprocess.containsKey("executable")) {
								// Object executeObject = objectprocess.get("executable");

								executable = objectprocess.get("executable").toString().replace("\\", "\\\\");
								// System.out.println("executable:::"+executable);
//								ob.put("Path", executable);

							}
						} else {
							executable = "NA";
//							ob.put("Path", "NA");

						}

						String ipV4 = "";
						if (sourceAsMap.containsKey("source")) {
							Map<Object, Object> objectip = (Map<Object, Object>) sourceAsMap.get("source");

							Object ipObject = objectip.get("ip");
							// String ipV4 = "NA";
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

//						if (sourceAsMap.containsKey("host")) {
//							Map<Object, Object> objectip = (Map<Object, Object>) sourceAsMap.get("host");
//
//							Object ipObject = objectip.get("ip");
//							// String ipV4 = "NA";
//							if (ipObject != null) {
//								System.out.println("[INFO] NOT NULL []" + ipObject);
//								if (ipObject instanceof JSONArray) {
//
//									System.out.println("[INFO] String []" + ipObject);
//
//									for (Object str : (JSONArray) ipObject) {
//										System.out.println("" + str);
//
//										InetAddress address = InetAddress.getByName((String) str);
//
//										if (address instanceof Inet4Address) {
//											ipHost = (String) str;
//											// your IP is IPv4
//										} else if (address instanceof Inet6Address) {
//											// ipv6 = (String) str;
//											// your IP is IPv6
//										}
//
//									}
//								} else if (ipObject instanceof String[]) {
//
//									System.out.println("--->" + ipObject);
//									for (String str : (String[]) ipObject) {
//										System.out.println("" + str);
//
//										InetAddress address = InetAddress.getByName((String) str);
//
//										if (address instanceof Inet4Address) {
//											ipHost = (String) str;
//											// your IP is IPv4
//										} else if (address instanceof Inet6Address) {
//											// ipv6 = (String) str;
//											// your IP is IPv6
//										}
//									}
//								} else if (ipObject instanceof ArrayList) {
//
//									for (String str : (ArrayList<String>) ipObject) {
//										System.out.println("" + str);
//										InetAddress address = InetAddress.getByName((String) str);
//										if (address instanceof Inet4Address) {
//											ipHost = (String) str;
//											// your IP is IPv4
//										} else if (address instanceof Inet6Address) {
//											// ipv6 = (String) str;
//											// your IP is IPv6
//										}
//
//									}
//
//								} else {
//
//									ipHost = (String) ipObject;
//								}
//
//								ob.put("Hostip", ipHost);
//							} else {
//
//								if (objectip.containsKey("name")) {
//
//									ob.put("Hostip", objectip.get("name"));
//								} else {
//									ob.put("Hostip", "NA");
//								}
//								System.out.println("[INFO] String []" + ob);
//
//							}
//
//						} else {
//							ob.put("Hostip", "NA");
//						}
//						

						// ob.put("Message", sourceAsMap.get("message"));
						if (sourceAsMap.containsKey("message")) {
							ob.put("Message", sourceAsMap.get("message"));
						} else {
							ob.put("Message", "NA");
						}

						String name = null;
						if (sourceAsMap.containsKey("user")) {

							// String name;
							Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("user");
							if (objectprocess.containsKey("name")) {
								// Object executeObject = objectprocess.get("name");

								name = objectprocess.get("name").toString();
								// System.out.println("name:::"+name);
								// ob.put("User", name);

							}
						} else {
							name = "NA";
							// ob.put("User", "NA");

						}

						String rulename = sourceAsMap.get("kibana.alert.rule.name").toString();
						if (sourceAsMap.containsKey("rule")) {
							Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("rule");
							if (objectprocess.containsKey("name")) {
								// Object executeObject = objectprocess.get("name");

								rulename = objectprocess.get("name").toString();
								// System.out.println("name:::"+rulename);
								// ob.put("User", name);

							} else {
								rulename = "NA";
								// ob.put("User", "NA");

							}

						}

						String reason = sourceAsMap.get("kibana.alert.reason").toString();

						if (sourceAsMap.containsKey("reason")) {
							Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("reason");
							if (objectprocess.containsKey("name")) {
								// Object executeObject = objectprocess.get("name");

								reason = objectprocess.get("name").toString();
								// System.out.println("name:::"+rulename);
								// ob.put("User", name);

							} else {
								reason = "NA";
								// ob.put("User", "NA");

							}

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

						if (sourceAsMap.containsKey("kibana.alert.risk_score")) {

							String status2 = sourceAsMap.get("kibana.alert.workflow_status").toString();
							if (status2.equalsIgnoreCase("open")) {

								ob.put("Action", "<a href='#'onclick='RuleDescription1(\""
										+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
										+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
										+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.risk_score").toString() + "\""
										+ ",\"" + id + "\"" + ",\"" + sourceAsMap.get("kibana.alert.reason").toString()

										+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.workflow_status").toString()
										+ "\")'" + ">" + "<i class='fas fa-indent' onclick='myaction(this,\"" + id
										+ "\",\"" + executable + "\", \"" + ipV4 + "\" ,\"" + name + "\" ,\"" + ipHost

										+ "\" ,\"" + targetUserName
										+ "\")' style='color: indianred;cursor: pointer;' title='Action' ></i>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<i class='fa fa-solid fa-check' onclick='addtocase(this, \""
										+ id + "\", \"" + rulename + "\" ,\"" + reason
										+ "\")' style='color: white; cursor: pointer;' title='Add to instance'></i></a>");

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
							if (status2.equalsIgnoreCase("open")) {
								ob.put("Action", "<a href='#'onclick='RuleDescription1(\""
										+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
										+ capitalizeFirstLetter(
												sourceAsMap.get("kibana.alert.rule.severity").toString())
										+ "\"" + ",\"" + score + "\"" + ",\"" + id + "\"" + ",\""
										+ sourceAsMap.get("kibana.alert.reason").toString() + "\"" + ",\""
										+ sourceAsMap.get("kibana.alert.workflow_status").toString() + "\")'" + ">"
										+ "<i class='fas fa-indent' onclick='myaction(this,\"" + id + "\",\""
										+ executable + "\", \"" + ipV4 + "\" ,\"" + name + "\" ,\"" + ipHost + "\",\""
										+ targetUserName
										+ "\")' style='color: indianred;cursor: pointer;' title='Action' ></i>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<i class='fa fa-solid fa-check' onclick='addtocase(this, \""
										+ id + "\", \"" + rulename + "\" ,\"" + reason
										+ "\")' style='color: white; cursor: pointer;' title='Add to instance'></i></a>");
							} else if (status2 != null && status2.trim().equalsIgnoreCase("closed")) {
								Object actionsObj = sourceAsMap.get("alert.rule.actions");

								String actions = (actionsObj != null) ? actionsObj.toString() : "";

								ob.put("Action", actions);
							}
							ob.put("Risk", "NA");
						}

//					if (sourceAsMap.containsKey("ip_ADDRESS")) {
//
//						ob.put("Hostip", sourceAsMap.get("ip_ADDRESS").toString());
//					} else if (sourceAsMap.containsKey("sourceip")) {
//						ob.put("Hostip", sourceAsMap.get("sourceip").toString());
//					} else {
//
////						System.out.println("source" + sourceAsMap);
//
//						if (sourceAsMap.get("host") == null) {
//							ob.put("Hostip", "NA");
//						} else {
//
//							Map<Object, Object> host = (Map<Object, Object>) sourceAsMap.get("host");
//							String hostname = host.get("name").toString();
//
//							ob.put("Hostip", hostname);
//						}
//
//					}

						if (sourceAsMap.containsKey("kibana.alert.status")) {

							// System.out.println("inside alert status");
//					           System.out.println("status"+sourceAsMap.get("kibana.alert.status").toString());
							ob.put("status", sourceAsMap.get("kibana.alert.status").toString());
						} else {

							ob.put("status", "Open");
						}
						if (sourceAsMap.containsKey("kibana.alert.workflow_status")) {
							// System.out.println("inside workflow status");
							// System.out.println("status" +
							// sourceAsMap.get("kibana.alert.workflow_status").toString());
							ob.put("status", sourceAsMap.get("kibana.alert.workflow_status").toString());
						} else {
							ob.put("status", "Open");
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

			// System.out.println("json allindices finalllll>>>>>>>>>>>>>>" + arr);

		} catch (Exception e) {
			e.printStackTrace();
		}
		ElasticConnectionNew.closeconnection();
		// System.out.println("viewAllEventListing42 particular alert:" + arr);
		return arr;
	}

	public JSONArray RuleIncidentsCharts(String timerange) {

		JSONArray arr = new JSONArray();

		ElasticConnectionNew ElasticConnectionNew = new ElasticConnectionNew();
		try {

			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();

			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();

			RangeQueryBuilder rangeQuery = ElasticConnectionNew.createRangeQuery(timerange);

			boolQuery.must(rangeQuery);
			// boolQuery.must(termsQuery1);
			boolQuery.must(QueryBuilders.matchAllQuery());
//			searchSourceBuilder.query(boolQuery);

			searchSourceBuilder.sort("@timestamp", SortOrder.DESC);
			searchSourceBuilder.size(400);

			SearchResponse searchResponse = null;
//			
			String[] indices = ElasticConnectionNew.indexExistNames();
			String indexname = "";
			Map<String, Integer> ruleCountMap = new HashMap<>();
			Map<String, JSONObject> ruleDetailsMap = new HashMap<>();
			for (String action : indices) {

				boolQuery.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));
				searchSourceBuilder.query(boolQuery);
				searchResponse = ElasticConnectionNew.searchrequest(searchSourceBuilder, action);

				if (searchResponse != null) {
					SearchHits hits = searchResponse.getHits();

					for (SearchHit hit : hits.getHits()) {

						String rulename = "NA";
						Map<String, Object> sourceAsMap = hit.getSourceAsMap();

						if (sourceAsMap.containsKey("kibana.alert.rule.name")) {
							Object ruleNameObject = sourceAsMap.get("kibana.alert.rule.name");
							if (ruleNameObject != null) {
								rulename = ruleNameObject.toString();
							}
						}

						if (sourceAsMap.containsKey("rule")) {
							Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("rule");
							if (objectprocess.containsKey("name")) {
								Object nameObject = objectprocess.get("name");
								if (nameObject != null) {
									rulename = nameObject.toString();
								}
							}
						}

						// Update rule count in the map
						ruleCountMap.put(rulename, ruleCountMap.getOrDefault(rulename, 0) + 1);

						// Add or update the rule details in the map
						if (!ruleDetailsMap.containsKey(rulename)) {
							JSONObject ob = new JSONObject();
							String isoInstantString = sourceAsMap.get("@timestamp").toString();
							Instant instant = Instant.parse(isoInstantString);
							ZoneId indianTimeZone = ZoneId.of("Asia/Kolkata");
							ZonedDateTime indianTimestamp = instant.atZone(indianTimeZone);
							DateTimeFormatter indianTimestampFormat = DateTimeFormatter
									.ofPattern("dd-MM-yyyy HH:mm:ss.SSS");
							String indianTimestampString = indianTimestamp.format(indianTimestampFormat);
							ob.put("DateTime", indianTimestampString);

							String rulecategoryName = "NA";
							if (sourceAsMap.containsKey("event.category")
									&& sourceAsMap.get("event.category") != null) {
								Object categoryObject = sourceAsMap.get("event.category");
								if (categoryObject instanceof List) {
									List<?> categoryList = (List<?>) categoryObject;
									if (!categoryList.isEmpty()) {
										rulecategoryName = categoryList.get(0).toString();
									}
								} else {
									rulecategoryName = categoryObject.toString();
								}
							}

							if (sourceAsMap.containsKey("event")) {
								Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("event");
								if (objectprocess.containsKey("category") && objectprocess.get("category") != null) {
									Object categoryObject = objectprocess.get("category");
									if (categoryObject instanceof List) {
										List<?> categoryList = (List<?>) categoryObject;
										if (!categoryList.isEmpty()) {
											rulecategoryName = categoryList.get(0).toString();
										}
									} else {
										rulecategoryName = categoryObject.toString();
									}
								}
							}
							ob.put("rulecategoryName", rulecategoryName);

							ruleDetailsMap.put(rulename, ob);
						}
					}
				}
			}

			// Construct the final JSONArray
			for (Map.Entry<String, JSONObject> entry : ruleDetailsMap.entrySet()) {
				String rulename = entry.getKey();
				JSONObject ob = entry.getValue();
				ob.put("rulename", rulename);
				ob.put("ruleCount", ruleCountMap.get(rulename));
				arr.put(ob);
			}

		} catch (Exception e) {
			e.printStackTrace();
		} finally {
			ElasticConnectionNew.closeconnection();
		}
		return arr;
	}

	public JSONArray CaseManagementOnclick(String timerange) {

		JSONArray arr = new JSONArray();

		ElasticConnectionNew ElasticConnectionNew = new ElasticConnectionNew();
		try {

			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();

			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();

			RangeQueryBuilder rangeQuery = ElasticConnectionNew.createRangeQuery(timerange); // End of the current day
//			RangeQueryBuilder rangeQuery = null;

//			rangeQuery = QueryBuilders.rangeQuery("@timestamp").gte("now/d").lt("now");

			boolQuery.must(rangeQuery);
			// boolQuery.must(termsQuery1);
			boolQuery.must(QueryBuilders.matchAllQuery());
//			searchSourceBuilder.query(boolQuery);

			searchSourceBuilder.sort("@timestamp", SortOrder.DESC);
			searchSourceBuilder.size(400);

			SearchResponse searchResponse = null;
//			
			String[] indices = ElasticConnectionNew.indexExistNames();
			String indexname = "";
			for (String action : indices) {
				// indexname = action;
//				if(indexname.equalsIgnoreCase(AppData.ALERT_INDEX))
//				{
				boolQuery.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));
				searchSourceBuilder.query(boolQuery);
				searchResponse = ElasticConnectionNew.searchrequest(searchSourceBuilder, action);

				if (searchResponse != null) {
					SearchHits hits = searchResponse.getHits();

					for (SearchHit hit : hits.getHits()) {

						JSONObject ob = new JSONObject();
						String id = hit.getId(); // Get document ID
						String index1 = hit.getIndex();
						// ob.put("type1", "<i class='fa fa-solid fa-expand'></i>");

						ob.put("Type1",
								"<a href='#' data-toggle='modal' data-target='#actionTakenModel'onclick='myFunction(\""
										+ id + "\")'><i class='fa fa-solid fa-expand' title='Logs'></i></a>");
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
									    "<font color='#ffb216' style='cursor:pointer' onclick='RuleDescription(\""
									            + sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
									            + action + "\",\"" + id + "\")'>"
									            + capitalizeFirstLetter(sourceAsMap.get("kibana.alert.rule.name").toString())
									    + "</font>");

							} else if (sourceAsMap.get("kibana.alert.rule.severity").toString()
									.equalsIgnoreCase("medium")) {
								ob.put("severity",
										"<font color='#ffb216'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.severity").toString())
												+ "</font>");
								ob.put("rulename",
									    "<font color='#ffb216' style='cursor:pointer' onclick='RuleDescription(\""
									            + sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
									            + action + "\",\"" + id + "\")'>"
									            + capitalizeFirstLetter(sourceAsMap.get("kibana.alert.rule.name").toString())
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
									    "<font color='#ffb216' style='cursor:pointer' onclick='RuleDescription(\""
									            + sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
									            + action + "\",\"" + id + "\")'>"
									            + capitalizeFirstLetter(sourceAsMap.get("kibana.alert.rule.name").toString())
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
									    "<font color='#ffb216' style='cursor:pointer' onclick='RuleDescription(\""
									            + sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
									            + action + "\",\"" + id + "\")'>"
									            + capitalizeFirstLetter(sourceAsMap.get("kibana.alert.rule.name").toString())
									    + "</font>");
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

//						if (sourceAsMap.containsKey("host")) {
//							Map<Object, Object> objectip = (Map<Object, Object>) sourceAsMap.get("host");
//
//							Object ipObject = objectip.get("ip");
//							// String ipV4 = "NA";
//							if (ipObject != null) {
//								System.out.println("[INFO] NOT NULL []" + ipObject);
//								if (ipObject instanceof JSONArray) {
//
//									System.out.println("[INFO] String []" + ipObject);
//
//									for (Object str : (JSONArray) ipObject) {
//										System.out.println("" + str);
//
//										InetAddress address = InetAddress.getByName((String) str);
//
//										if (address instanceof Inet4Address) {
//											ipHost = (String) str;
//											// your IP is IPv4
//										} else if (address instanceof Inet6Address) {
//											// ipv6 = (String) str;
//											// your IP is IPv6
//										}
//
//									}
//								} else if (ipObject instanceof String[]) {
//
//									System.out.println("--->" + ipObject);
//									for (String str : (String[]) ipObject) {
//										System.out.println("" + str);
//
//										InetAddress address = InetAddress.getByName((String) str);
//
//										if (address instanceof Inet4Address) {
//											ipHost = (String) str;
//											// your IP is IPv4
//										} else if (address instanceof Inet6Address) {
//											// ipv6 = (String) str;
//											// your IP is IPv6
//										}
//									}
//								} else if (ipObject instanceof ArrayList) {
//
//									for (String str : (ArrayList<String>) ipObject) {
//										System.out.println("" + str);
//
//										InetAddress address = InetAddress.getByName((String) str);
//
//										if (address instanceof Inet4Address) {
//											ipHost = (String) str;
//											// your IP is IPv4
//										} else if (address instanceof Inet6Address) {
//											// ipv6 = (String) str;
//											// your IP is IPv6
//										}
//
//									}
//
//								} else {
//
//									ipHost = (String) ipObject;
//								}
//
//								ob.put("Hostip", ipHost);
//							} else {
//
//								if (objectip.containsKey("name")) {
//
//									ob.put("Hostip", objectip.get("name"));
//								} else {
//									ob.put("Hostip", "NA");
//								}
//								System.out.println("[INFO] String []" + ob);
//
//							}
//
//						} else {
//							ob.put("Hostip", "NA");
//						}
//						// ob.put("Message", sourceAsMap.get("message"));
//						if (sourceAsMap.containsKey("message")) {
//							ob.put("Message", sourceAsMap.get("message"));
//						} else {
//							ob.put("Message", "NA");
//						}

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

						String rulename = sourceAsMap.get("kibana.alert.rule.name").toString();
						if (sourceAsMap.containsKey("rule")) {
							Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("rule");
							if (objectprocess.containsKey("name")) {
								// Object executeObject = objectprocess.get("name");

								rulename = objectprocess.get("name").toString();
								System.out.println("name:::" + rulename);
								// ob.put("User", name);

							} else {
								rulename = "NA";
								// ob.put("User", "NA");

							}

						}

						String reason = sourceAsMap.get("kibana.alert.reason").toString();

						if (sourceAsMap.containsKey("reason")) {
							Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("reason");
							if (objectprocess.containsKey("name")) {
								// Object executeObject = objectprocess.get("name");

								reason = objectprocess.get("name").toString();
								System.out.println("name:::" + rulename);
								// ob.put("User", name);

							} else {
								reason = "NA";
								// ob.put("User", "NA");

							}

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

							String status2 = sourceAsMap.get("kibana.alert.workflow_status").toString();
							if (status2.equalsIgnoreCase("open")) {

								ob.put("Action", "<a href='#'onclick='RuleDescription1(\""
										+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
										+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
										+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.risk_score").toString() + "\""
										+ ",\"" + id + "\"" + ",\"" + sourceAsMap.get("kibana.alert.reason").toString()

										+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.workflow_status").toString()

										+ "\")'" + ">" + "<i class='fas fa-indent' onclick='myaction(this,\"" + id
										+ "\",\"" + executable + "\", \"" + ipV4 + "\" ,\"" + name + "\" ,\"" + ipHost
										+ "\",\"" + targetUserName
										+ "\" )' style='color: indianred;cursor: pointer;' title='Action' ></i>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<i class='fa fa-solid fa-check' onclick='addtocase(this, \""
										+ id + "\", \"" + rulename + "\" ,\"" + reason
										+ "\")' style='color: white; cursor: pointer;' title='Add to instance'></i></a>");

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
							if (status2.equalsIgnoreCase("open")) {
								ob.put("Action", "<a href='#'onclick='RuleDescription1(\""
										+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
										+ capitalizeFirstLetter(
												sourceAsMap.get("kibana.alert.rule.severity").toString())
										+ "\"" + ",\"" + score + "\"" + ",\"" + id + "\"" + ",\""
										+ sourceAsMap.get("kibana.alert.reason").toString() + "\"" + ",\""
										+ sourceAsMap.get("kibana.alert.workflow_status").toString() + "\")'" + ">"
										+ "<i class='fas fa-indent' onclick='myaction(this,\"" + id + "\",\""
										+ executable + "\", \"" + ipV4 + "\" ,\"" + name + "\" ,\"" + ipHost + "\",\""
										+ targetUserName
										+ "\" )' style='color: indianred;cursor: pointer;' title='Action' ></i>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<i class='fa fa-solid fa-check' onclick='addtocase(this, \""
										+ id + "\", \"" + rulename + "\" ,\"" + reason
										+ "\")' style='color: white; cursor: pointer;' title='Add to instance'></i></a>");
							} else if (status2 != null && status2.trim().equalsIgnoreCase("closed")) {
								Object actionsObj = sourceAsMap.get("alert.rule.actions");

								String actions = (actionsObj != null) ? actionsObj.toString() : "";

								ob.put("Action", actions);
							}
							ob.put("Risk", "NA");
						}

						if (sourceAsMap.containsKey("kibana.alert.status")) {

							System.out.println("inside alert status");
//						System.out.println("status"+sourceAsMap.get("kibana.alert.status").toString());
							ob.put("status", sourceAsMap.get("kibana.alert.status").toString());
						} else {

							ob.put("status", "open");
						}
						if (sourceAsMap.containsKey("kibana.alert.workflow_status")) {
							System.out.println("inside workflow status");
							System.out.println("status" + sourceAsMap.get("kibana.alert.workflow_status").toString());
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

			// System.out.println("json allindices finalllll>>>>>>>>>>>>>>" + arr);

		} catch (Exception e) {
			e.printStackTrace();
		}
		ElasticConnectionNew.closeconnection();
		// System.out.println("viewAllEventListing42 particular alert:" + arr);
		return arr;
	}

	public JSONArray IncidentDetailsOnclick(String ruleCategory) {

		System.out.println("hiii" + ruleCategory);

		JSONArray arr = new JSONArray();

		ElasticConnectionNew ElasticConnectionNew = new ElasticConnectionNew();
		try {

			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();

			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();

			RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").gte("now/d").lt("now");
			boolQuery.must(rangeQuery);

			TermQueryBuilder categoryQuery = QueryBuilders.termQuery("event.category", ruleCategory);
			boolQuery.must(categoryQuery);

			searchSourceBuilder.query(boolQuery);
			searchSourceBuilder.sort("@timestamp");
			searchSourceBuilder.size(400);

			SearchResponse searchResponse = null;
//			
			String[] indices = ElasticConnectionNew.indexExistNames();
			String indexname = "";
			for (String action : indices) {
				// indexname = action;
//				if(indexname.equalsIgnoreCase(AppData.ALERT_INDEX))
//				{
				boolQuery.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));
				searchSourceBuilder.query(boolQuery);
				searchResponse = ElasticConnectionNew.searchrequest(searchSourceBuilder, action);

				if (searchResponse != null) {
					SearchHits hits = searchResponse.getHits();

					for (SearchHit hit : hits.getHits()) {
						JSONObject ob = new JSONObject();
						String id = hit.getId();
						Map<String, Object> sourceAsMap = hit.getSourceAsMap();

						// Extract rulename and DateTime
						String rulename = sourceAsMap.get("kibana.alert.rule.name").toString();
						if (sourceAsMap.containsKey("rule")) {
							Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("rule");
							if (objectprocess.containsKey("name")) {
								// Object executeObject = objectprocess.get("name");

								rulename = objectprocess.get("name").toString();
								System.out.println("name:::" + rulename);
								// ob.put("User", name);

							} else {
								rulename = "NA";

							}

						}

						ob.put("rulename", rulename);

						String isoInstantString = sourceAsMap.get("@timestamp").toString();
						Instant instant = Instant.parse(isoInstantString);
						ZoneId indianTimeZone = ZoneId.of("Asia/Kolkata");
						ZonedDateTime indianTimestamp = instant.atZone(indianTimeZone);
						DateTimeFormatter indianTimestampFormat = DateTimeFormatter
								.ofPattern("dd-MM-yyyy HH:mm:ss.SSS");
						String indianTimestampString = indianTimestamp.format(indianTimestampFormat);
						ob.put("DateTime", indianTimestampString);

						arr.put(ob);
					}

				}

			}

		} catch (Exception e) {
			e.printStackTrace();
		}
		ElasticConnectionNew.closeconnection();
		// System.out.println("viewAllEventListing42 particular alert:" + arr);
		return arr;
	}

	public JSONArray Rulelistingonclick(String timerange, int page) {

		System.out.println("timerange222 " + timerange);
		int pageSize = 5000;
		int from = (page - 1) * pageSize;

		JSONArray arr = new JSONArray();

		ElasticConnectionNew ElasticConnectionNew = new ElasticConnectionNew();
		try {

			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();

			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();

			RangeQueryBuilder rangeQuery = ElasticConnectionNew.createRangeQuery(timerange); // End of the current day
//		RangeQueryBuilder rangeQuery = null;

//		rangeQuery = QueryBuilders.rangeQuery("@timestamp").gte("now/d").lt("now");

			boolQuery.must(rangeQuery);
			// boolQuery.must(termsQuery1);
			boolQuery.must(QueryBuilders.matchAllQuery());
//		searchSourceBuilder.query(boolQuery);

			searchSourceBuilder.sort("@timestamp", SortOrder.DESC);

//			searchSourceBuilder.size(400);

			searchSourceBuilder.size(pageSize);
			searchSourceBuilder.from(from);

			SearchResponse searchResponse = null;

			String[] indices = ElasticConnectionNew.indexExistNames();
			String indexname = "";
			for (String action : indices) {

				// indexname = action;
//			if(indexname.equalsIgnoreCase(AppData.ALERT_INDEX))
//			{
				boolQuery.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));
				searchSourceBuilder.query(boolQuery);
				searchResponse = ElasticConnectionNew.searchrequest(searchSourceBuilder, action);

				if (searchResponse != null) {
					SearchHits hits = searchResponse.getHits();

					for (SearchHit hit : hits.getHits()) {

						JSONObject ob = new JSONObject();
						String id = hit.getId(); // Get document ID
						String index1 = hit.getIndex();
						// ob.put("type1", "<i class='fa fa-solid fa-expand'></i>");
						ob.put("ProcessTree",
								"<a href='#' data-toggle='modal' data-target='#actionTakenModel'onclick='openParentTreeModal(\""
										+ id + "\")'><i class='fa fa-solid fa-eye' style='color: #2196F3;'  title='Logs'></i></a>");
						ob.put("Type1",
								"<a href='#' data-toggle='modal' data-target='#actionTakenModel'onclick='myFunction(\""
										+ id + "\")'><i class='fa fa-solid fa-expand' title='Logs'></i></a>");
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
									    "<font color='#ffb216' style='cursor:pointer' onclick='RuleDescription(\""
									            + sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
									            + action + "\",\"" + id + "\")'>"
									            + capitalizeFirstLetter(sourceAsMap.get("kibana.alert.rule.name").toString())
									    + "</font>");

							} else if (sourceAsMap.get("kibana.alert.rule.severity").toString()
									.equalsIgnoreCase("medium")) {
								ob.put("severity",
										"<font color='#ffb216'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.severity").toString())
												+ "</font>");
								ob.put("rulename",
									    "<font color='#ffb216' style='cursor:pointer' onclick='RuleDescription(\""
									            + sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
									            + action + "\",\"" + id + "\")'>"
									            + capitalizeFirstLetter(sourceAsMap.get("kibana.alert.rule.name").toString())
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
									    "<font color='#ffb216' style='cursor:pointer' onclick='RuleDescription(\""
									            + sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
									            + action + "\",\"" + id + "\")'>"
									            + capitalizeFirstLetter(sourceAsMap.get("kibana.alert.rule.name").toString())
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
									    "<font color='#ffb216' style='cursor:pointer' onclick='RuleDescription(\""
									            + sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
									            + action + "\",\"" + id + "\")'>"
									            + capitalizeFirstLetter(sourceAsMap.get("kibana.alert.rule.name").toString())
									    + "</font>");
//						
							}

						}
						ob.put("id", id);

						String executable = null;
//					if(indexname.equalsIgnoreCase(AppData.ALERT_INDEX))
//					{
						if (sourceAsMap.containsKey("process")) {

							// executable = executable.replace("\\", "\\\\");
							Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("process");
							if (objectprocess.containsKey("executable")) {
								// Object executeObject = objectprocess.get("executable");

								executable = objectprocess.get("executable").toString().replace("\\", "\\\\");
								// System.out.println("executable:::"+executable);
//								ob.put("Path", executable);

							}
						} else {
							executable = "NA";
//							ob.put("Path", "NA");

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

//						if (sourceAsMap.containsKey("logger_ip")) {
//							ipHost = sourceAsMap.get("logger_ip").toString();
//
//							ipHost = ipHost.replaceAll("\\[", "").replaceAll("\\]", "");
//							ob.put("Hostip", sourceAsMap.get("logger_ip").toString().replaceAll("\\[", "")
//									.replaceAll("\\]", ""));
//							
//							System.out.println("hosssssssttttttttttttttttt " + ipHost);
//						} else {
//							ipHost = "NA";
//							ob.put("Hostip", "NA");
//						}

//						if (sourceAsMap.containsKey("host")) {
//							Map<Object, Object> objectip = (Map<Object, Object>) sourceAsMap.get("host");
//
//							Object ipObject = objectip.get("ip");
//
//							if (ipObject != null) {
//								System.out.println("[INFO] NOT NULL []" + ipObject);
//
//								// Handle JSONArray
//								if (ipObject instanceof JSONArray) {
//									for (Object str : (JSONArray) ipObject) {
//										try {
//											InetAddress address = InetAddress.getByName((String) str);
//											if (address instanceof Inet4Address) {
//												ipHost = address.getHostAddress();
//												break; // Stop after getting the first valid IPv4 address
//											}
//										} catch (Exception e) {
//											System.out.println("[ERROR] Unable to resolve IP for: " + str);
//										}
//									}
//								}
//
//								// Handle String array
//								else if (ipObject instanceof String[]) {
//									for (String str : (String[]) ipObject) {
//										try {
//											InetAddress address = InetAddress.getByName(str);
//											if (address instanceof Inet4Address) {
//												ipHost = address.getHostAddress();
//												break;
//											}
//										} catch (Exception e) {
//											System.out.println("[ERROR] Unable to resolve IP for: " + str);
//										}
//									}
//								}
//								// Handle ArrayList
//								else if (ipObject instanceof ArrayList) {
//									for (String str : (ArrayList<String>) ipObject) {
//										try {
//											InetAddress address = InetAddress.getByName(str);
//											if (address instanceof Inet4Address) {
//												ipHost = address.getHostAddress();
//												break;
//											}
//										} catch (Exception e) {
//											System.out.println("[ERROR] Unable to resolve IP for: " + str);
//										}
//									}
//								}
//								// Handle single string case
//								else {
//									try {
//										InetAddress address = InetAddress.getByName((String) ipObject);
//										if (address instanceof Inet4Address) {
//											ipHost = address.getHostAddress();
//										}
//									} catch (Exception e) {
//										System.out.println("[ERROR] Unable to resolve IP for: " + ipObject);
//									}
//								}
//
//								ob.put("Hostip", ipHost);
//							} else {
//								if (objectip.containsKey("name")) {
//									try {
//										InetAddress address = InetAddress.getByName((String) objectip.get("name"));
//										ob.put("Hostip", address.getHostAddress());
//									} catch (Exception e) {
//										ob.put("Hostip", "NA");
//										System.out.println(
//												"[ERROR] Unable to resolve IP for host name: " + objectip.get("name"));
//									}
//								} else {
//									ob.put("Hostip", "NA");
//								}
//								System.out.println("[INFO] String []" + ob);
//							}
//						} else {
//							ob.put("Hostip", "NA");
//						}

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

									ob.put("Hostip", encryptedIp); // encrypted IP
									ob.put("FullHostip", ipHost); // original IP
								} else {
									ob.put("Hostip", "NA");
									ob.put("FullHostip", "NA");
								}

//								if (ipHost != null && !ipHost.isEmpty()) {
//									ob.put("Hostip", ipHost); // directly store original IP
//									ob.put("FullHostip", ipHost); // keep same as Hostip (if you still want both fields)
//								} else {
//									ob.put("Hostip", "NA");
//									ob.put("FullHostip", "NA");
//								}

								// HOST IP (Hardcoded 192.168.0.236)
//								String ipHost1 = "192.168.0.236"; // hardcoded IP
//								if (ipHost1 != null && !ipHost1.isEmpty()) {
//									String encryptedIp;
//									try {
//										encryptedIp = Base64.getEncoder().encodeToString(ipHost1.getBytes());
//									} catch (Exception e) {
//										encryptedIp = "ENC_ERR";
//									}
//									ob.put("Hostip", encryptedIp); // encrypted IP
//									ob.put("FullHostip", ipHost1); // original IP
//								} else {
//									ob.put("Hostip", "NA");
//									ob.put("FullHostip", "NA");
//								}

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

										ob.put("Hostip", encryptedIp);
										ob.put("FullHostip", ipHost);

									} catch (Exception e) {
										ob.put("Hostip", "NA");
										ob.put("FullHostip", "NA");
										System.out.println(
												"[ERROR] Unable to resolve IP for host name: " + objectip.get("name"));
									}
								} else {
									ob.put("Hostip", "NA");
									ob.put("FullHostip", "NA");
								}
								System.out.println("[INFO] String []" + ob);
							}
						} else {
							ob.put("Hostip", "NA");
							ob.put("FullHostip", "NA");
						}

//					if (sourceAsMap.containsKey("host")) {
//						Map<Object, Object> objectip = (Map<Object, Object>) sourceAsMap.get("host");
//
//						Object ipObject = objectip.get("ip");
//						// String ipV4 = "NA";
//						if (ipObject != null) {
//							System.out.println("[INFO] NOT NULL []" + ipObject);
//							if (ipObject instanceof JSONArray) {
//
//								System.out.println("[INFO] String []" + ipObject);
//
//								for (Object str : (JSONArray) ipObject) {
//									System.out.println("" + str);
//
//									InetAddress address = InetAddress.getByName((String) str);
//
//									if (address instanceof Inet4Address) {
//										ipHost = (String) str;
//										// your IP is IPv4
//									} else if (address instanceof Inet6Address) {
//										// ipv6 = (String) str;
//										// your IP is IPv6
//									}
//
//								}
//							} else if (ipObject instanceof String[]) {
//
//								System.out.println("--->" + ipObject);
//								for (String str : (String[]) ipObject) {
//									System.out.println("" + str);
//
//									InetAddress address = InetAddress.getByName((String) str);
//
//									if (address instanceof Inet4Address) {
//										ipHost = (String) str;
//										// your IP is IPv4
//									} else if (address instanceof Inet6Address) {
//										// ipv6 = (String) str;
//										// your IP is IPv6
//									}
//								}
//							} else if (ipObject instanceof ArrayList) {
//
//								for (String str : (ArrayList<String>) ipObject) {
//									System.out.println("" + str);
//
//									InetAddress address = InetAddress.getByName((String) str);
//
//									if (address instanceof Inet4Address) {
//										ipHost = (String) str;
//										// your IP is IPv4
//									} else if (address instanceof Inet6Address) {
//										// ipv6 = (String) str;
//										// your IP is IPv6
//									}
//
//								}
//
//							} else {
//
//								ipHost = (String) ipObject;
//							}
//
//							ob.put("Hostip", ipHost);
//						} else {
//
//							if (objectip.containsKey("name")) {
//
//								ob.put("Hostip", objectip.get("name"));
//							} else {
//								ob.put("Hostip", "NA");
//							}
//							System.out.println("[INFO] String []" + ob);
//
//						}
//
//					} else {
//						ob.put("Hostip", "NA");
//					}

//					 ob.put("Message", sourceAsMap.get("message"));
//					if (sourceAsMap.containsKey("message")) {
//						ob.put("Message", sourceAsMap.get("message"));
//					} else {
//						ob.put("Message", "NA");
//					}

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

//					String severity1 = "NA"; // Default value if not found
//					if (sourceAsMap.containsKey("kibana.alert.rule.severity")) {
//					    severity1 = sourceAsMap.get("kibana.alert.rule.severity").toString();
//					    System.out.println("severity:::" + severity1);
//					} else {
//					    // Handle case where 'kibana.alert.rule.severity' is not found
//					    severity1 = "NA";
//					}

						String reason = sourceAsMap.get("kibana.alert.reason").toString();
						if (sourceAsMap.containsKey("reason")) {
							Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("reason");
							if (objectprocess.containsKey("name")) {
								// Object executeObject = objectprocess.get("name");

								reason = objectprocess.get("name").toString();
								System.out.println("name:::" + rulename);
								// ob.put("User", name);

							} else {
								reason = "NA";
								// ob.put("User", "NA");
							}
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

//					ob.put("type", "alert");

						if (sourceAsMap.containsKey("kibana.alert.risk_score")) {
							String status2 = sourceAsMap.get("kibana.alert.workflow_status").toString();
							if (status2.equalsIgnoreCase("open")) {

								ob.put("Action", "<a href='#'onclick='RuleDescription1(\""
										+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
										+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
										+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.risk_score").toString() + "\""
										+ ",\"" + id + "\"" + ",\"" + sourceAsMap.get("kibana.alert.reason").toString()

										+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.workflow_status").toString()

										+ "\")'" + ">" + "<i class='fas fa-indent' onclick='myaction(this,\"" + id
										+ "\",\"" + executable + "\", \"" + ipV4 + "\" ,\"" + name + "\" ,\"" + ipHost
										+ "\",\"" + targetUserName + "\", \""
										+ (sourceAsMap.get("kibana.alert.rule.severity").toString())
										+ "\")' style='color: indianred;cursor: pointer;' title='Action' ></i>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</a>");

							} else if (status2 != null && status2.trim().equalsIgnoreCase("closed")) {

								Object actionsObj = sourceAsMap.get("alert.rule.actions");

								String actions = (actionsObj != null) ? actionsObj.toString() : "";

								ob.put("Action", actions);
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
								ob.put("Action", "<a href='#'onclick='RuleDescription1(\""
										+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
										+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
										+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.risk_score").toString() + "\""
										+ ",\"" + id + "\"" + ",\"" + sourceAsMap.get("kibana.alert.reason").toString()

										+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.workflow_status").toString()

										+ "\")'" + ">" + "<i class='fas fa-indent' onclick='myaction(this,\"" + id
										+ "\",\"" + executable + "\", \"" + ipV4 + "\" ,\"" + name + "\" ,\"" + ipHost
										+ "\",\"" + targetUserName + "\", \""
										+ (sourceAsMap.get("kibana.alert.rule.severity").toString())
										+ "\")' style='color: indianred;cursor: pointer;' title='Action' ></i>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<i class='fa fa-solid fa-check' onclick='addtocase(this, \""
										+ id + "\", \"" + rulename + "\" ,\"" + reason
										+ "\")' style='color: white; cursor: pointer;' title='Alerts Info'></i></a>");
							} else if (status2 != null && status2.trim().equalsIgnoreCase("closed")) {
								Object actionsObj = sourceAsMap.get("alert.rule.actions");

								String actions = (actionsObj != null) ? actionsObj.toString() : "";

								ob.put("Action", actions);
							}
							ob.put("Risk", "NA");
						}

						if (sourceAsMap.containsKey("kibana.alert.status")) {

							// System.out.println("inside alert status");
//					System.out.println("status"+sourceAsMap.get("kibana.alert.status").toString());
							ob.put("status", sourceAsMap.get("kibana.alert.status").toString());
						} else {

							ob.put("status", "open");
						}
						if (sourceAsMap.containsKey("kibana.alert.workflow_status")) {
							System.out.println("inside workflow status");
							System.out.println("status" + sourceAsMap.get("kibana.alert.workflow_status").toString());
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

			// System.out.println("json allindices finalllll>>>>>>>>>>>>>>" + arr);

		} catch (Exception e) {
			e.printStackTrace();
		}
		ElasticConnectionNew.closeconnection();
		// System.out.println("viewAllEventListing42 particular alert:" + arr);
		return arr;
	}

	public JSONArray rulelisting2(String rulename, String id1) {
		JSONArray arr = new JSONArray();
		System.out.println("rulename:::::" + rulename);

		String[] indices = ElasticConnection.indexExistNames();

		for (String index : indices) {
			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();
			RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");
			// boolQuery.must(rangeQuery);

			if (index.equalsIgnoreCase(ElasticConnection.ALERT_INDEX)) {
				// System.out.println("inside ::::::::::::alert index");
				boolQuery.must(QueryBuilders.termsQuery("kibana.alert.rule.name", rulename.trim()));
				boolQuery.must(QueryBuilders.termsQuery("_id", id1));
				boolQuery.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));
			} else {
				// System.out.println("alert not index");
				boolQuery.must(QueryBuilders.termsQuery("kibana.alert.rule.name", rulename));
				boolQuery.must(QueryBuilders.termsQuery("_id", id1));
			}

			searchSourceBuilder.sort("@timestamp", SortOrder.DESC);
			searchSourceBuilder.size(200);
			searchSourceBuilder.query(boolQuery);

			try {
				SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder, index);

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
						ob.put("rulename",
								"<a href='#' style='color:white;'onclick='viewrulename(\""
										+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\"" + id + "\")'>"
										+ sourceAsMap.get("kibana.alert.rule.name").toString() + "</a>");
						// ob.put("rulename", "<a href='#'
						// Onclick=''>"+sourceAsMap.get("kibana.alert.rule.name").toString()+"</a>");
						ob.put("id", id);

						if (sourceAsMap.containsKey("ip_ADDRESS")) {
							ob.put("Hostip", sourceAsMap.get("ip_ADDRESS").toString());
						} else if (sourceAsMap.containsKey("sourceip")) {
							ob.put("Hostip", sourceAsMap.get("sourceip").toString());
						} else {

//						System.out.println("source" + sourceAsMap);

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
						if (sourceAsMap.containsKey("source")) {
							Map<Object, Object> object4 = (Map<Object, Object>) sourceAsMap.get("source");
							if (object4.containsKey("ip")) {
								// System.out.println(" event.action is present in the HashMap.");

								ob.put("srcip", object4.get("ip"));
							} else {
								// System.out.println( "event.action is not present in the HashMap.");
								ob.put("srcip", "NA");
							}
						} else {
							// System.out.println( "event.action is not present in the HashMap.");
							ob.put("srcip", "NA");
						}
						if (sourceAsMap.containsKey("destination")) {
							Map<Object, Object> object4 = (Map<Object, Object>) sourceAsMap.get("destination");
							if (object4.containsKey("ip")) {
								// System.out.println(" event.action is present in the HashMap.");

								ob.put("destip", object4.get("ip"));
							} else {
								// System.out.println( "event.action is not present in the HashMap.");
								ob.put("destip", "NA");
							}
						} else {
							// System.out.println( "event.action is not present in the HashMap.");
							ob.put("destip", "NA");
						}
						if (sourceAsMap.containsKey("message")) {
							ob.put("Message", sourceAsMap.get("message").toString().replaceAll("\\s+", " ")
									.replaceAll("(.{100})", "$1\n"));
						} else {
							ob.put("Message", "NA");
						}
						if (sourceAsMap.containsKey("kibana.alert.workflow_status")) {
							ob.put("Status", sourceAsMap.get("kibana.alert.workflow_status").toString());
						} else {
							ob.put("Status", "NA");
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

//    						object.put("rulename","<font color='#ffb216' onclick='viewrulename(\"" + computerName+ "\")'>"+ capitalizeFirstLetter(computerName)+ "</font>");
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

		return arr;
	}

	public String ChangeStatus1(String status, String id, String indexname) {

		String result = "";
		SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();

		try {

			System.out.println("id:" + id);
			String updatedDocumentJson = "";

			updatedDocumentJson = "{ \"kibana.alert.workflow_status\": \"" + status + "\" }";

			UpdateResponse updateResponse = null;
			UpdateRequest updateRequest = new UpdateRequest(indexname, id).doc(updatedDocumentJson, XContentType.JSON);

			try {
				updateResponse = ElasticConnectionNew.getConnection().update(updateRequest, RequestOptions.DEFAULT);

			} catch (Exception e) {

				e.printStackTrace();
				result = "success";

			}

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

	public JSONArray viewallhost(String timerange) {

		Map<String, Long> hostIpCountMap = new HashMap<>();
		JSONArray hostIpCount = new JSONArray();
//	List<String> list = DeviceType.list;
		HashMap<String, String> hmip = DeviceType.hmip;
		String deviceType = "";

		try {

			System.out.println("inside viewallhost try");

			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();
			RangeQueryBuilder rangeQuery = ElasticConnectionNew.createRangeQuery(timerange);
			boolQuery.must(rangeQuery);
			searchSourceBuilder.query(boolQuery);
			searchSourceBuilder.sort("@timestamp", SortOrder.DESC);

			CompositeAggregationBuilder compositeAgg = AggregationBuilders
					.composite("ip_counts", Arrays.asList(new TermsValuesSourceBuilder("hostIp").field("host.ip")))
					.size(10000);

			searchSourceBuilder.aggregation(compositeAgg);
			searchSourceBuilder.size(0);

			Map<String, Object> afterKey = null;

			while (true) {

				if (afterKey != null) {
					compositeAgg.aggregateAfter(afterKey);
				}

				SearchResponse searchResponse = ElasticConnectionNew.searchrequest(searchSourceBuilder);
				CompositeAggregation compositeAggregation = searchResponse.getAggregations().get("ip_counts");
				List<? extends CompositeAggregation.Bucket> buckets = compositeAggregation.getBuckets();

				if (buckets.isEmpty()) {
					// System.out.println("buckets.isEmpty():" + buckets.isEmpty());
					break;
				}

				for (CompositeAggregation.Bucket bucket : buckets) {

					// System.out.println("inside viewallhost CompositeAggregation loop");
					// Assuming the bucket key is of type Map<String, Object> for composite
					// aggregation
					Map<String, Object> key = bucket.getKey();
					String hostIp = (String) key.get("hostIp");
					// System.out.println("hostIP value::" + hostIp);
					long count = bucket.getDocCount();

					InetAddress address = InetAddress.getByName(hostIp);
					if (address instanceof Inet4Address) {
						// System.out.println("inside viewallhost CompositeAggregation loop");
						System.out
								.println("!hostIpCountMap.containsKey(hostIp):" + !hostIpCountMap.containsKey(hostIp));

						if (!hostIpCountMap.containsKey(hostIp)) {

							// System.out.println("hostIpCountMap::::"+hostIpCountMap+ "hostIp"+hostIp);

							if (hmip.containsKey(hostIp)) {
								deviceType = hmip.get(hostIp);
								System.out.println("deviceType != null:" + deviceType != null);

								if (deviceType != null) {
									hostIpCountMap.put(hostIp, count);
								}
							}
						}
					}
				}

				afterKey = compositeAggregation.afterKey();
			}

		} catch (Exception e) {

			e.printStackTrace();

		} finally {
			ElasticConnectionNew.closeconnection();
		}

		Map<String, Long> sortedHostIpCountMap = hostIpCountMap.entrySet().stream()
				.sorted(Map.Entry.<String, Long>comparingByValue().reversed()).limit(10)
				.collect(Collectors.toMap(Map.Entry::getKey, Map.Entry::getValue, (e1, e2) -> e1, LinkedHashMap::new));

		for (Map.Entry<String, Long> entry : sortedHostIpCountMap.entrySet()) {
			String hostIp = entry.getKey();
			long count = entry.getValue();

			if (count > 0) {
				JSONObject obj = new JSONObject();
				obj.put("y", count);
				obj.put("onclick",
						"<a href='#' style='color:white;' onclick='viewhostip(\"" + hostIp + "\")'>" + hostIp + "</a>");
				hostIpCount.put(obj);
			}
		}
		return hostIpCount;
	}

	public JSONArray viewallhost_bk(String timerange) {
		Map<String, Long> hostIpCountMap = new HashMap<>();
		JSONArray hostIpCount = new JSONArray();
		List<String> list = DeviceType.list;

		try {

			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			RangeQueryBuilder rangeQuery = ElasticConnectionNew.createRangeQuery(timerange);
			searchSourceBuilder.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));
			BoolQueryBuilder boolQuery1 = QueryBuilders.boolQuery().must(rangeQuery);
			searchSourceBuilder.query(boolQuery1);
			searchSourceBuilder.trackTotalHits(true);
			searchSourceBuilder.aggregation(AggregationBuilders.terms("ip_counts").field("host.ip")).size(2000);

			SearchResponse searchResponse = ElasticConnectionNew.searchrequest(searchSourceBuilder);

			Aggregations aggregations = searchResponse.getAggregations();
			Terms ipCounts = aggregations.get("ip_counts");

			for (Terms.Bucket bucket : ipCounts.getBuckets()) {
				String hostIp = bucket.getKeyAsString();
				long count = bucket.getDocCount();
				// System.out.println(hostIp1+ ":" + count);
				InetAddress address = InetAddress.getByName((String) hostIp);

				if (address instanceof Inet4Address) {
					hostIp = (String) hostIp;
					// System.out.println("hostIp:" + hostIp);
					if (hostIpCountMap.containsKey(hostIp)) {
						hostIpCountMap.put(hostIp, count);
					}

				} else if (address instanceof Inet6Address) {
					// ipv6 = (String) str;
					// your IP is IPv6
				}

			}

		} catch (Exception e) {
			e.printStackTrace();
			System.err.println("Error connecting to Elasticsearch: " + e.getMessage());
		}

		Map<String, Long> sortedHostIpCountMap = hostIpCountMap.entrySet().stream()
				.sorted(Map.Entry.<String, Long>comparingByValue().reversed())
				.collect(Collectors.toMap(Map.Entry::getKey, Map.Entry::getValue, (e1, e2) -> e1, LinkedHashMap::new));

		for (Map.Entry<String, Long> entry : sortedHostIpCountMap.entrySet()) {
			String hostIp = entry.getKey();
			long count = entry.getValue();
			if (count > 0) {
				JSONObject obj = new JSONObject();

				obj.put("y", count);
				obj.put("onclick", "<a href='#' style='color:white;' ' onclick='viewhostip(\"" + hostIp + "\")'>"
						+ hostIp + "</a>");
				hostIpCount.put(obj);
			}

		}

		ElasticConnectionNew.closeconnection();
		return hostIpCount;
	}

	public JSONArray TotalAlertSecurityCount(String timerange) {

		JSONArray arr = null;
		JSONObject ob = null;

		List<String> alleventdata = null;
		try {

			SearchSourceBuilder sourceBuilder = new SearchSourceBuilder();
			SearchSourceBuilder searchSourceBuilderBystatus = new SearchSourceBuilder();

			SearchSourceBuilder searchSourceBuilderByAlert = new SearchSourceBuilder();
			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();

			boolQuery.must(QueryBuilders.matchAllQuery());

			RangeQueryBuilder rangeQuery = ElasticConnectionNew.createRangeQuery(timerange);

			BoolQueryBuilder boolQueryAlert = QueryBuilders.boolQuery();

			boolQueryAlert.must(QueryBuilders.matchAllQuery());

			boolQuery.must(rangeQuery);
			boolQueryAlert.must(rangeQuery);

			searchSourceBuilderBystatus
					.aggregation(AggregationBuilders.terms("distinct_values").field("kibana.alert.rule.name.keyword"));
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

			boolQuery.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));
			searchSourceBuilderByAlert.query(boolQuery);
			SearchResponse searchResponseByAlert = ElasticConnectionNew.searchrequest(searchSourceBuilderByAlert,
					AppData.ALERT_INDEX);

			long sum = 0;

			arr = new JSONArray();
			if (searchResponseByAlert != null) {

				sum = searchResponseByAlert.getHits().getTotalHits().value;

			}

			SearchResponse searchResponseByCustom = ElasticConnectionNew.searchrequest(searchSourceBuilderBystatus,
					AppData.CUSTOM_ALERT_INDEX);
			long Customsum = 0;

			if (searchResponseByCustom != null) {

				Customsum = searchResponseByCustom.getHits().getTotalHits().value;

			}

			SearchResponse searchResponseByEDR = ElasticConnectionNew.searchrequest(searchSourceBuilderBystatus,
					AppData.EDR_INDEX);
			long EDRsum = 0;

			if (searchResponseByEDR != null) {

				EDRsum = searchResponseByEDR.getHits().getTotalHits().value;
			}

			SearchResponse searchResponseByAntiApt = ElasticConnectionNew.searchrequest(searchSourceBuilderBystatus,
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
		ElasticConnectionNew.closeconnection();
		return arr;

	}

	public JSONObject getOpenCloseCounts(String timerange) {
	    JSONObject result = new JSONObject();
	    
	    try {
	        // Modified version that passes index information
	        JSONArray listingData = getMttrorMttdlisting(timerange);
	        
	        // Initialize counters
	        Map<String, Long> openCounts = new HashMap<>();
	        Map<String, Long> closedCounts = new HashMap<>();
	        
	        openCounts.put("ALERT_INDEX", 0L);
	        openCounts.put("CUSTOM_ALERT_INDEX", 0L);
	        openCounts.put("ANTIAPT_INDEX", 0L);
	        openCounts.put("EDR_INDEX", 0L);
	        
	        closedCounts.put("ALERT_INDEX", 0L);
	        closedCounts.put("CUSTOM_ALERT_INDEX", 0L);
	        closedCounts.put("ANTIAPT_INDEX", 0L);
	        closedCounts.put("EDR_INDEX", 0L);
	        
	        // Iterate through alerts
	        for (int i = 0; i < listingData.length(); i++) {
	            JSONObject alert = listingData.getJSONObject(i);
	            
	            // Get status and index type
	            String status = alert.optString("status", "open").toLowerCase();
	            String indexType = alert.optString("indexType", "ALERT_INDEX");
	            
	            // Increment appropriate counter
	            if ("open".equals(status)) {
	                openCounts.put(indexType, openCounts.get(indexType) + 1);
	            } else if ("closed".equals(status)) {
	                closedCounts.put(indexType, closedCounts.get(indexType) + 1);
	            }
	        }
	        
	        // Populate result
	        result.put("openAlertIndex", openCounts.get("ALERT_INDEX"));
	        result.put("closedAlertIndex", closedCounts.get("ALERT_INDEX"));
	        result.put("openCustomIndex", openCounts.get("CUSTOM_ALERT_INDEX"));
	        result.put("closedCustomIndex", closedCounts.get("CUSTOM_ALERT_INDEX"));
	        result.put("openANTIAPT", openCounts.get("ANTIAPT_INDEX"));
	        result.put("closedANTIAPT", closedCounts.get("ANTIAPT_INDEX"));
	        result.put("openEDR", openCounts.get("EDR_INDEX"));
	        result.put("closedEDR", closedCounts.get("EDR_INDEX"));
	        
	        // Calculate totals
	        long totalOpen = openCounts.values().stream().mapToLong(Long::longValue).sum();
	        long totalClosed = closedCounts.values().stream().mapToLong(Long::longValue).sum();
	        
	        result.put("OpenCount", totalOpen);
	        result.put("ClosedCount", totalClosed);
	        
	        // Print debug info
	        System.out.println("Open Alert Index Count: " + openCounts.get("ALERT_INDEX"));
	        System.out.println("Closed Alert Index Count: " + closedCounts.get("ALERT_INDEX"));
	        System.out.println("Open Custom Index Count: " + openCounts.get("CUSTOM_ALERT_INDEX"));
	        System.out.println("Closed Custom Index Count: " + closedCounts.get("CUSTOM_ALERT_INDEX"));
	        System.out.println("Open ANTIAPT Index Count: " + openCounts.get("ANTIAPT_INDEX"));
	        System.out.println("Closed ANTIAPT Index Count: " + closedCounts.get("ANTIAPT_INDEX"));
	        System.out.println("Open EDR Index Count: " + openCounts.get("EDR_INDEX"));
	        System.out.println("Closed EDR Index Count: " + closedCounts.get("EDR_INDEX"));
	        System.out.println("Total Open Count: " + totalOpen);
	        System.out.println("Total Closed Count: " + totalClosed);
	        
	    } catch (Exception e) {
	        System.err.println("Error in getOpenCloseCounts: " + e.getMessage());
	        e.printStackTrace();
	    }
	    
	    return result;
	}

	public int checkElasticConnection(String elasticsearchIp, int elasticport, String username, String password) {
		RestHighLevelClient client = null;

		try {
			RestClientBuilder builder = RestClient.builder(new HttpHost(elasticsearchIp, elasticport, "http"))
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

			boolean isConnected = client.ping(RequestOptions.DEFAULT);

			if (isConnected) {

				System.out.println("Connected to Elastic database");
				return 1;
			} else {

				System.out.println("Failed to connect to Elastic database");
				return 0;
			}

		} catch (Exception e) {
			// Connection failed
			e.printStackTrace();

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
					boolQuery1.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));

				} else {
					termsAggregation = AggregationBuilders.terms("kibana_alert_rule_name_count" + j)
							.field("kibana.alert.rule.name").size(2000);
				}

				searchSourceBuilder.query(boolQuery1);
				searchSourceBuilder.aggregation(termsAggregation);
				SearchResponse searchResponse = ElasticConnectionNew.searchrequest(searchSourceBuilder, index2);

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

			Map<String, Long> sortedHostIpCountMap = hostIpCountMap.entrySet().stream()
					.sorted(Map.Entry.<String, Long>comparingByValue().reversed()).limit(10) // Limit to the top 10
																								// values
					.collect(Collectors.toMap(Map.Entry::getKey, Map.Entry::getValue, (e1, e2) -> e1,
							LinkedHashMap::new));

			for (Map.Entry<String, Long> entry : sortedHostIpCountMap.entrySet()) {
				String combinedKey = entry.getKey();

				long count = entry.getValue();

				StringBuilder sb = new StringBuilder();
				String[] s = combinedKey.split("~");
				combinedKey = s[0];

				for (int i = 0; i < combinedKey.length(); i++) {

					if (i > 0 && (i % 25 == 0)) {

						if (Character.isLetterOrDigit(combinedKey.charAt(i))
								&& Character.isLetterOrDigit(combinedKey.charAt(i - 1))) {
							sb.append("-");
						}

					}
					sb.append(combinedKey.charAt(i));
				}
				String rulename = sb.toString();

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

	public JSONArray getMTTData() {

		JSONArray finalArray = new JSONArray();
		JSONArray arr = new JSONArray(); // initialize to avoid returning null
		JSONObject ob = null;

		try {

			SearchSourceBuilder sourceBuilder = new SearchSourceBuilder();

			sourceBuilder.fetchSource(
					new String[] { "kibana.alert.rule.name", "kibana.alert.original_event.created", "event.ingested" },
					null);

			sourceBuilder.query(
					QueryBuilders.boolQuery().must(QueryBuilders.existsQuery("kibana.alert.original_event.created"))
							.must(QueryBuilders.existsQuery("event.ingested")));

			sourceBuilder.size(1000);

			// Execute the search request
			SearchResponse searchResponse = ElasticConnection.searchrequest(sourceBuilder, AppData.ALERT_INDEX);
			SearchHits hits = searchResponse.getHits();

			System.out.println("--------------------------------------------------------");

			Map<String, List<Long>> dailyMTTDs = new TreeMap<>();
			SimpleDateFormat dateOnly = new SimpleDateFormat("yyyy-MM-dd");

			long totalMTTD = 0;
			int totalValid = 0;

			for (SearchHit hit : hits) {
				Map<String, Object> doc = hit.getSourceAsMap();
				String ruleName = (String) doc.get("kibana.alert.rule.name");
				Long originalCreated = parseDate(doc.get("kibana.alert.original_event.created"));
				Long ingested = parseDate(doc.get("event.ingested"));

				if (originalCreated != null && ingested != null) {
					long mttd = Math.abs(ingested - originalCreated);
					String dateKey = dateOnly.format(new Date(originalCreated));
					dailyMTTDs.computeIfAbsent(dateKey, k -> new ArrayList<>()).add(mttd);

					totalMTTD += mttd;
					totalValid++;

					// Uncomment for per-event logs
					System.out.println("Rule: " + ruleName);
					System.out.println(
							" - Raw original_event.created: " + doc.get("kibana.alert.original_event.created"));
					System.out.println(" - Raw event.ingested: " + doc.get("event.ingested"));
					System.out.println(" --> MTTD (ms): " + mttd + " | MTTD (sec): " + (mttd / 1000.0));
					System.out.println();
				}
			}

			System.out.println("--------------------------------------------------------");
			JSONObject countObj = new JSONObject();
			if (dailyMTTDs.isEmpty()) {
				System.out.println("❌ No valid MTTD values could be calculated.");
			} else {
				System.out.println("📊 Daily MTTD Summary:");
//				JSONObject graphObj = new JSONObject();
				for (Map.Entry<String, List<Long>> entry : dailyMTTDs.entrySet()) {
					String date = entry.getKey();
					List<Long> mttds = entry.getValue();
					double avg = mttds.stream().mapToLong(Long::longValue).average().orElse(0) / 1000.0;
					System.out.printf(" - %s | Alerts: %d | Avg MTTD: %.2f seconds%n", date, mttds.size(), avg);

					JSONObject graphObj = new JSONObject(); // ✅ create new object inside loop
					graphObj.put("date", date);
					graphObj.put("avg", avg);
					arr.put(graphObj);
				}

				System.out.println("\n📈 Overall MTTD Summary:");
				double overallAvg = totalValid > 0 ? (totalMTTD / 1000.0) / totalValid : 0;
//				String formattedAvg = String.format("%.1f", overallAvg);
				overallAvg = Math.round(overallAvg * 10.0) / 10.0;
				System.out.printf(" - Total Valid Alerts: %d%n", totalValid);
				System.out.printf(" - Overall Average MTTD: %.2f seconds%n", overallAvg);
				JSONArray array = new JSONArray();
				countObj.put("avgMTTD", overallAvg);
				array.put(countObj);
//				arr.put(array);
				finalArray.put(array);

			}
			finalArray.put(arr);

		} catch (Exception e) {
			e.printStackTrace(); // Better than empty catch block
		} finally {
			ElasticConnection.closeconnection();
		}

		System.out.println("MTTD data Array " + finalArray);

		return finalArray;
	}

	private static Long parseDate(Object obj) {
		if (obj instanceof String) {
			try {
				return Instant.parse((String) obj).toEpochMilli();
			} catch (Exception e) {
				return null;
			}
		}
		return null;
	}
	
	

	public JSONArray getMttrorMttdlisting(String timerange) {

		System.out.println("timrrange " + timerange);

		JSONArray arr = new JSONArray();

		ElasticConnectionNew ElasticConnectionNew = new ElasticConnectionNew();
		try {

			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();

			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();

			RangeQueryBuilder rangeQuery = ElasticConnectionNew.createRangeQuery(timerange); // End of the current day

//		RangeQueryBuilder rangeQuery = null;
//		rangeQuery = QueryBuilders.rangeQuery("@timestamp").gte("now/d").lt("now");

			boolQuery.must(rangeQuery);
			// boolQuery.must(termsQuery1);
			boolQuery.must(QueryBuilders.matchAllQuery());
//		searchSourceBuilder.query(boolQuery);

			searchSourceBuilder.sort("@timestamp", SortOrder.DESC);
			searchSourceBuilder.size(400);

			SearchResponse searchResponse = null;
//		
			String[] indices = ElasticConnectionNew.indexExistNames();
			String indexname = "";
			for (String action : indices) {
				// indexname = action;
//			if(indexname.equalsIgnoreCase(AppData.ALERT_INDEX))
//			{
				boolQuery.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));
				searchSourceBuilder.query(boolQuery);
				searchResponse = ElasticConnectionNew.searchrequest(searchSourceBuilder, action);

				if (searchResponse != null) {
					SearchHits hits = searchResponse.getHits();

					for (SearchHit hit : hits.getHits()) {

						JSONObject ob = new JSONObject();
						String id = hit.getId(); // Get document ID
						String index1 = hit.getIndex();
						// ob.put("type1", "<i class='fa fa-solid fa-expand'></i>");

						ob.put("Type1",
								"<a href='#' data-toggle='modal' data-target='#actionTakenModel'onclick='myFunction(\""
										+ id + "\")'><i class='fa fa-solid fa-expand' title='Logs'></i></a>");
						Map<String, Object> sourceAsMap = hit.getSourceAsMap();
						if (sourceAsMap.get("kibana.alert.reason") == null) {
							ob.put("alertreason", "NA");
						} else {
							ob.put("alertreason", sourceAsMap.get("kibana.alert.reason").toString());
						}

						// Your existing timestamp code
						String isoInstantString = sourceAsMap.get("@timestamp").toString();
						Instant instant = Instant.parse(isoInstantString);
						ZoneId indianTimeZone = ZoneId.of("Asia/Kolkata");
						ZonedDateTime indianTimestamp = instant.atZone(indianTimeZone);
						DateTimeFormatter indianTimestampFormat = DateTimeFormatter.ofPattern("dd-MM-yyyy HH:mm:ss.SSS");
						String indianTimestampString = indianTimestamp.format(indianTimestampFormat);

						ob.put("DateTime", indianTimestampString);
						ob.put("dateTime", indianTimestampString); // Make sure both names are consistent

						if (sourceAsMap.containsKey("kibana.alert.rule.severity")) {

							if (sourceAsMap.get("kibana.alert.rule.severity").toString().equalsIgnoreCase("low")) {

								ob.put("severity",
										"<font color='#607d3b;'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.severity").toString())
												+ "</font>");
								ob.put("rulename",
									    "<font color='#ffb216' style='cursor:pointer' onclick='RuleDescription(\""
									            + sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
									            + action + "\",\"" + id + "\")'>"
									            + capitalizeFirstLetter(sourceAsMap.get("kibana.alert.rule.name").toString())
									    + "</font>");

							} else if (sourceAsMap.get("kibana.alert.rule.severity").toString()
									.equalsIgnoreCase("medium")) {
								ob.put("severity",
										"<font color='#ffb216'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.severity").toString())
												+ "</font>");
								ob.put("rulename",
									    "<font color='#ffb216' style='cursor:pointer' onclick='RuleDescription(\""
									            + sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
									            + action + "\",\"" + id + "\")'>"
									            + capitalizeFirstLetter(sourceAsMap.get("kibana.alert.rule.name").toString())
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
									    "<font color='#ffb216' style='cursor:pointer' onclick='RuleDescription(\""
									            + sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
									            + action + "\",\"" + id + "\")'>"
									            + capitalizeFirstLetter(sourceAsMap.get("kibana.alert.rule.name").toString())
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
									    "<font color='#ffb216' style='cursor:pointer' onclick='RuleDescription(\""
									            + sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
									            + action + "\",\"" + id + "\")'>"
									            + capitalizeFirstLetter(sourceAsMap.get("kibana.alert.rule.name").toString())
									    + "</font>");
//						
							}

						}
						ob.put("id", id);

						String executable = null;
//					if(indexname.equalsIgnoreCase(AppData.ALERT_INDEX))
//					{
						if (sourceAsMap.containsKey("process")) {

							// executable = executable.replace("\\", "\\\\");
							Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("process");
							if (objectprocess.containsKey("executable")) {
								// Object executeObject = objectprocess.get("executable");

								executable = objectprocess.get("executable").toString().replace("\\", "\\\\");
								// System.out.println("executable:::"+executable);
//								ob.put("Path", executable);

							}
						} else {
							executable = "NA";
//							ob.put("Path", "NA");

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

//					String severity1 = "NA"; // Default value if not found
//					if (sourceAsMap.containsKey("kibana.alert.rule.severity")) {
//					    severity1 = sourceAsMap.get("kibana.alert.rule.severity").toString();
//					    System.out.println("severity:::" + severity1);
//					} else {
//					    // Handle case where 'kibana.alert.rule.severity' is not found
//					    severity1 = "NA";
//					}

						String reason = sourceAsMap.get("kibana.alert.reason").toString();
						if (sourceAsMap.containsKey("reason")) {
							Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("reason");
							if (objectprocess.containsKey("name")) {
								// Object executeObject = objectprocess.get("name");

								reason = objectprocess.get("name").toString();
								System.out.println("name:::" + rulename);
								// ob.put("User", name);

							} else {
								reason = "NA";
								// ob.put("User", "NA");
							}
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

//					ob.put("type", "alert");

						if (sourceAsMap.containsKey("kibana.alert.risk_score")) {
							String status2 = sourceAsMap.get("kibana.alert.workflow_status").toString();
							if (status2.equalsIgnoreCase("open")) {

								ob.put("Action", "<a href='#'onclick='RuleDescription1(\""
										+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
										+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
										+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.risk_score").toString() + "\""
										+ ",\"" + id + "\"" + ",\"" + sourceAsMap.get("kibana.alert.reason").toString()

										+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.workflow_status").toString()

										+ "\")'" + ">" + "<i class='fas fa-indent' onclick='myaction(this,\"" + id
										+ "\",\"" + executable + "\", \"" + ipV4 + "\" ,\"" + name + "\" ,\"" + ipHost
										+ "\",\"" + targetUserName + "\", \""
										+ (sourceAsMap.get("kibana.alert.rule.severity").toString())
										+ "\")' style='color: indianred;cursor: pointer;' title='Action' ></i>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<i class='fa fa-solid fa-check' onclick='addtocase(this, \""
										+ id + "\", \"" + rulename + "\" ,\"" + reason
										+ "\")' style='color: white; cursor: pointer;' title='Alerts Info'></i></a>");

							} else if (status2 != null && status2.trim().equalsIgnoreCase("closed")) {
								Object actionsObj = sourceAsMap.get("alert.rule.actions");

								String actions = (actionsObj != null) ? actionsObj.toString() : "";

								ob.put("Action", actions);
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
								ob.put("Action", "<a href='#'onclick='RuleDescription1(\""
										+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
										+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
										+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.risk_score").toString() + "\""
										+ ",\"" + id + "\"" + ",\"" + sourceAsMap.get("kibana.alert.reason").toString()

										+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.workflow_status").toString()

										+ "\")'" + ">" + "<i class='fas fa-indent' onclick='myaction(this,\"" + id
										+ "\",\"" + executable + "\", \"" + ipV4 + "\" ,\"" + name + "\" ,\"" + ipHost
										+ "\",\"" + targetUserName + "\", \""
										+ (sourceAsMap.get("kibana.alert.rule.severity").toString())
										+ "\")' style='color: indianred;cursor: pointer;' title='Action' ></i>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<i class='fa fa-solid fa-check' onclick='addtocase(this, \""
										+ id + "\", \"" + rulename + "\" ,\"" + reason
										+ "\")' style='color: white; cursor: pointer;' title='Alerts Info'></i></a>");
							} else if (status2 != null && status2.trim().equalsIgnoreCase("closed")) {
								Object actionsObj = sourceAsMap.get("alert.rule.actions");

								String actions = (actionsObj != null) ? actionsObj.toString() : "";

								ob.put("Action", actions);
							}
							ob.put("Risk", "NA");
						}

						if (sourceAsMap.containsKey("kibana.alert.status")) {

							// System.out.println("inside alert status");
//					System.out.println("status"+sourceAsMap.get("kibana.alert.status").toString());
							ob.put("status", sourceAsMap.get("kibana.alert.status").toString());
						} else {

							ob.put("status", "open");
						}
						if (sourceAsMap.containsKey("kibana.alert.workflow_status")) {
							System.out.println("inside workflow status");
							System.out.println("status" + sourceAsMap.get("kibana.alert.workflow_status").toString());
							ob.put("status", sourceAsMap.get("kibana.alert.workflow_status").toString());
						} else {
							ob.put("status", "open");
						}

						
						
						// Add closure time logic
						if (sourceAsMap.containsKey("kibana.alert.workflow_status")) {
						    String workflowStatus = sourceAsMap.get("kibana.alert.workflow_status").toString();
						    
						    if ("closed".equalsIgnoreCase(workflowStatus)) {
						        // Get closure time if available
						        if (sourceAsMap.containsKey("kibana.alert.end")) {
						            String closureTime = sourceAsMap.get("kibana.alert.end").toString();
						            // Format the closure time same as detection time
						            Instant closureInstant = Instant.parse(closureTime);
						            ZonedDateTime indianClosureTime = closureInstant.atZone(ZoneId.of("Asia/Kolkata"));
						            DateTimeFormatter formatter = DateTimeFormatter.ofPattern("dd-MM-yyyy HH:mm:ss.SSS");
						            String formattedClosureTime = indianClosureTime.format(formatter);
						            ob.put("closureTime", formattedClosureTime);
						        } else {
						            // If no closure time field, use current timestamp or leave empty
						            ob.put("closureTime", "");
						        }
						    } else {
						        // Empty for open alerts
						        ob.put("closureTime", "");
						    }
						} else {
						    ob.put("closureTime", "");
						}
						
						
						
						if (sourceAsMap.containsKey("message")) {
							ob.put("Message", sourceAsMap.get("message").toString().replaceAll("\\s+", " ")
									.replaceAll("(.{100})", "$1\n"));
						} else {
							ob.put("Message", "NA");
						}
						// Define date-time formatter
						DateTimeFormatter inputFormatter = DateTimeFormatter.ISO_DATE_TIME;
						DateTimeFormatter outputFormatter = DateTimeFormatter.ofPattern("dd-MM-yyyy HH:mm:ss.SS");

						if (sourceAsMap.containsKey("@timestamp")) {
							String lastLoginTime = sourceAsMap.get("@timestamp").toString();
							String formattedTime = "";
							try {
								ZonedDateTime zonedDateTime = ZonedDateTime.parse(lastLoginTime, inputFormatter);
								formattedTime = zonedDateTime.format(outputFormatter);
							} catch (Exception e) {
								System.out.println("Error parsing date: " + lastLoginTime);
								e.printStackTrace();
								formattedTime = "-";
							}
							ob.put("dateTime", formattedTime);
						} else {
							ob.put("dateTime", "-");
						}

						arr.put(ob);
					}
				}
			}
			// System.out.println("json allindices finalllll>>>>>>>>>>>>>>" + arr);
		} catch (Exception e) {
			e.printStackTrace();
		}
		ElasticConnectionNew.closeconnection();
		 System.out.println("viewAllEventListing42 particular alert:" + arr);
		return arr;
	}

	public String getKpireport() {
		System.out.println("In main method123123123");
		JSONArray arr = new JSONArray();
		DataCollectionNew dc = new DataCollectionNew();
		System.out.println("In main data");

		while (true) {
			String index = dc.getLatestMetricbeatIndex();
			if (index != null) {
				String result = dc.fetchDashboardData(index);
				System.out.println("index++++" + index);
				try {
					parseAndPrint(result);
					System.out.println("result++++ " + result);
				} catch (IOException e) {
					// TODO Auto-generated catch block
					e.printStackTrace();
				}
			} else {
				System.out.println("❌ Could not find Metricbeat index.");
			}
			try {
				Thread.sleep(INTERVAL_SECONDS * 1000);
			} catch (InterruptedException e) {
				// TODO Auto-generated catch block
				e.printStackTrace();
			}
		}
//	        return arr;
	}

	private static final int INTERVAL_SECONDS = 900; // 15 minutes
	private static final ObjectMapper mapper = new ObjectMapper();

//	public static void main(String[] args) throws IOException, InterruptedException {

//		DataCollectionNew dc = new DataCollectionNew();
//		System.out.println("▶️ In main method");
//
//		while (true) {
//			String index = dc.getLatestMetricbeatIndex();
//			if (index != null) {
//				String result = dc.fetchDashboardData(index);
//				parseAndPrint(result);
//			} else {
//				System.out.println("❌ Could not find Metricbeat index.");
//			}
//			Thread.sleep(INTERVAL_SECONDS * 1000);
//		}
//	}

	private String getLatestMetricbeatIndex() {
		System.out.println("In main getLatestMetricbeatIndex");
		try {
			SearchSourceBuilder sourceBuilder = new SearchSourceBuilder();
			sourceBuilder.query(QueryBuilders.matchAllQuery());
			sourceBuilder.size(10);

			SearchResponse response = ElasticConnection.searchrequest(sourceBuilder, "metricbeat-*");

			System.out.println("response++ " + response);
			for (SearchHit hit : response.getHits()) {
				String index = hit.getIndex();
				if (index.startsWith("metricbeat"))
					return index;
			}
		} catch (Exception e) {
			e.printStackTrace();
		}
		return null;
	}

	private String fetchDashboardData(String index) {
		System.out.println("In main fetchDashboardData");

		try {
			XContentBuilder builder = XContentFactory.jsonBuilder();
			builder.startObject();
			{
				// Set the 'size' outside the 'query' section
				builder.field("size", 0);
				// Query section
				builder.startObject("query");
				{
					builder.startObject("range");
					{
						builder.startObject("@timestamp");
						{
							builder.field("gte", "now-15m");
						}
						builder.endObject();
					}
					builder.endObject();
				}
				builder.endObject();

				// Aggregation section
				builder.startObject("aggs");
				{
					builder.startObject("system_overview");
					{
						builder.startObject("global").endObject();
						builder.startObject("aggs");
						{
							builder.startObject("cpu_avg").startObject("avg").field("field", "system.cpu.total.pct")
									.endObject().endObject();
							builder.startObject("mem_used").startObject("avg")
									.field("field", "system.memory.actual.used.pct").endObject().endObject();
							builder.startObject("disk_used").startObject("avg")
									.field("field", "system.filesystem.used.pct").endObject().endObject();
							builder.startObject("net_in").startObject("sum").field("field", "system.network.in.bytes")
									.endObject().endObject();
							builder.startObject("net_out").startObject("sum").field("field", "system.network.out.bytes")
									.endObject().endObject();
						}
						builder.endObject();
					}
					builder.endObject();

					builder.startObject("by_host");
					{
						builder.startObject("terms").field("field", "host.name").field("size", 100).endObject();
						builder.startObject("aggs");
						{
							builder.startObject("cpu_avg").startObject("avg").field("field", "system.cpu.total.pct")
									.endObject().endObject();
							builder.startObject("mem_used").startObject("avg")
									.field("field", "system.memory.actual.used.bytes").endObject().endObject();
							builder.startObject("mem_total").startObject("avg").field("field", "system.memory.total")
									.endObject().endObject();
							builder.startObject("net_in").startObject("sum").field("field", "system.network.in.bytes")
									.endObject().endObject();
							builder.startObject("net_out").startObject("sum").field("field", "system.network.out.bytes")
									.endObject().endObject();

							builder.startObject("disk_usage");
							{
								builder.startObject("terms").field("field", "system.filesystem.mount_point.keyword")
										.field("size", 10).endObject();
								builder.startObject("aggs");
								{
									builder.startObject("disk_used_pct").startObject("avg")
											.field("field", "system.filesystem.used.pct").endObject().endObject();
								}
								builder.endObject();
							}
							builder.endObject();
						}
						builder.endObject();
					}
					builder.endObject();
				}
				builder.endObject();
			}
			builder.endObject();

			// Convert the query to a JSON string
			String jsonQuery = XContentHelper.convertToJson(BytesReference.bytes(builder), false, XContentType.JSON);

			// Create the search query using the wrapperQuery with the JSON string
			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			searchSourceBuilder.query(QueryBuilders.wrapperQuery(jsonQuery));

			// Execute the search query
			SearchResponse response = ElasticConnection.searchrequest(searchSourceBuilder, index);
			System.out.println("response123456 " + response);
			return response.toString();

		} catch (Exception e) {
			e.printStackTrace();
			return "{}";
		}
	}

	private static void parseAndPrint(String json) throws IOException {
		JsonNode root = mapper.readTree(json);
		JsonNode system = root.path("aggregations").path("system_overview");
		JsonNode hosts = root.path("aggregations").path("by_host").path("buckets");

		int totalHosts = (hosts.isArray()) ? hosts.size() : 0;
		System.out.println("\n🔢 Total Hosts: " + totalHosts);

		double cpuUsedPct = system.path("cpu_avg").path("value").asDouble(0) * 100;
		double memUsedPct = system.path("mem_used").path("value").asDouble(0) * 100;
		double diskUsedPct = system.path("disk_used").path("value").asDouble(0) * 100;

		double netInBytes = system.path("net_in").path("value").asDouble(0);
		double netOutBytes = system.path("net_out").path("value").asDouble(0);

		double netInKBps = (netInBytes / 1024) / INTERVAL_SECONDS;
		double netOutKBps = (netOutBytes / 1024) / INTERVAL_SECONDS;

		double netInMB = netInBytes / 1024 / 1024;
		double netOutMB = netOutBytes / 1024 / 1024;

		System.out.println("\n📊 SYSTEM OVERVIEW (All Hosts)");
		System.out.printf("🖥️  CPU Usage:       %.2f%%\n", cpuUsedPct);
		System.out.printf("🧠 Memory Usage:     %.2f%%\n", memUsedPct);
		System.out.printf("💾 Disk Usage:       %.2f%%\n", diskUsedPct);

		System.out.printf("📡 Network In:       %.2f KB/s (%.2f MB total)\n", netInKBps, netInMB);
		System.out.printf("📡 Network Out:      %.2f KB/s (%.2f MB total)\n", netOutKBps, netOutMB);

		System.out.println("\n🔍 HOST-WISE OVERVIEW");
		if (!hosts.isArray() || hosts.size() == 0) {
			System.out.println("⚠️ No host-wise data available.");
			return;
		}

		for (JsonNode host : hosts) {
			String name = host.path("key").asText();
			double cpu = host.path("cpu_avg").path("value").asDouble(0) * 100;
			double memUsedBytes = host.path("mem_used").path("value").asDouble(0);
			double memTotalBytes = host.path("mem_total").path("value").asDouble(1);

			double memUsedGB = memUsedBytes / (1024 * 1024 * 1024);
			double memTotalGB = memTotalBytes / (1024 * 1024 * 1024);
			double memPct = (memUsedBytes / memTotalBytes) * 100;

			double netInBytesHost = host.path("net_in").path("value").asDouble(0);
			double netOutBytesHost = host.path("net_out").path("value").asDouble(0);

			double netInKBpsHost = (netInBytesHost / 1024) / INTERVAL_SECONDS;
			double netOutKBpsHost = (netOutBytesHost / 1024) / INTERVAL_SECONDS;

			double netInMBHost = netInBytesHost / 1024 / 1024;
			double netOutMBHost = netOutBytesHost / 1024 / 1024;

			System.out.println("\n🖥️ Host: " + name);
			System.out.printf("   CPU Usage:         %.2f%%\n", cpu);
			System.out.printf("   Memory Usage:      %.2f GB / %.2f GB (%.2f%%)\n", memUsedGB, memTotalGB, memPct);
			System.out.printf("   📡 Network In:      %.2f KB/s (%.2f MB total)\n", netInKBpsHost, netInMBHost);
			System.out.printf("   📡 Network Out:     %.2f KB/s (%.2f MB total)\n", netOutKBpsHost, netOutMBHost);

			System.out.println("   Disk Usage:");
			JsonNode disks = host.path("disk_usage").path("buckets");
			for (JsonNode disk : disks) {
				String mount = disk.path("key").asText();
				double usagePct = disk.path("disk_used_pct").path("value").asDouble(0) * 100;
				System.out.printf("     %s\t%.2f%%\n", mount, usagePct);
			}

			System.out.println("   Status: Active");
		}
	}

	public JSONArray cvedata() {
		JSONArray array = new JSONArray();

		try {
			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();
			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			boolQuery.must(QueryBuilders.matchAllQuery());
			searchSourceBuilder.query(boolQuery);
			searchSourceBuilder.size(2000);

			SearchRequest searchRequest = new SearchRequest("nvd-cves");
			searchRequest.source(searchSourceBuilder);

			SearchResponse searchResponse = ElasticConnection.getConnection().search(searchRequest,
					RequestOptions.DEFAULT);
			SearchHits hits = searchResponse.getHits();

			if (hits.getTotalHits().value > 0) {
				int sr_no = 0;
				for (SearchHit hit : hits.getHits()) {
					sr_no++;
					JSONObject ob = new JSONObject();
					Map<String, Object> source = hit.getSourceAsMap();

					ob.put("_index", hit.getIndex());
					ob.put("_score", hit.getScore());

					Map<String, Object> cve = (Map<String, Object>) source.get("cve");
					if (cve == null)
						continue;

					ob.put("cve.id", cve.get("id"));
					ob.put("cve.lastModified", cve.get("lastModified"));

					// Descriptions
					List<Map<String, Object>> descriptions = (List<Map<String, Object>>) cve.get("descriptions");
					if (descriptions != null) {
						for (Map<String, Object> desc : descriptions) {
							if ("en".equals(desc.get("lang"))) {
								ob.put("cve.descriptions.lang", desc.get("lang"));
								ob.put("cve.descriptions.value", desc.get("value"));
								break;
							}
						}
					}

					// Configurations -> Nodes
					List<Map<String, Object>> configurationsList = (List<Map<String, Object>>) cve
							.get("configurations");
					if (configurationsList != null && !configurationsList.isEmpty()) {
						Map<String, Object> configurations = configurationsList.get(0);
						List<Map<String, Object>> nodes = (List<Map<String, Object>>) configurations.get("nodes");

						if (nodes != null && !nodes.isEmpty()) {
							Map<String, Object> node = nodes.get(0);
							ob.put("cve.configurations.nodes.negate", node.get("negate"));
							ob.put("cve.configurations.nodes.operator", node.get("operator"));

							List<Map<String, Object>> cpeMatch = (List<Map<String, Object>>) node.get("cpeMatch");
							if (cpeMatch != null && !cpeMatch.isEmpty()) {
								Map<String, Object> cpe = cpeMatch.get(0);
								ob.put("cve.configurations.nodes.cpeMatch.criteria", cpe.get("criteria"));
								ob.put("cve.configurations.nodes.cpeMatch.matchCriteriaId", cpe.get("matchCriteriaId"));
								ob.put("cve.configurations.nodes.cpeMatch.vulnerable", cpe.get("vulnerable"));
							}
						}
					}

					// CVSS Metrics
					Map<String, Object> metrics = (Map<String, Object>) cve.get("metrics");
					if (metrics != null) {
						List<Map<String, Object>> cvssV2 = (List<Map<String, Object>>) metrics.get("cvssMetricV2");
						if (cvssV2 != null && !cvssV2.isEmpty()) {
							Map<String, Object> metric = cvssV2.get(0);
							ob.put("cve.metrics.cvssMetricV2.acInsufInfo", metric.get("acInsufInfo"));
							ob.put("cve.metrics.cvssMetricV2.baseSeverity", metric.get("baseSeverity"));

							Map<String, Object> cvssData = (Map<String, Object>) metric.get("cvssData");
							if (cvssData != null) {
								ob.put("cve.metrics.cvssMetricV2.cvssData.accessComplexity",
										cvssData.get("accessComplexity"));
								ob.put("cve.metrics.cvssMetricV2.cvssData.accessVector", cvssData.get("accessVector"));
								ob.put("cve.metrics.cvssMetricV2.cvssData.authentication",
										cvssData.get("authentication"));
								ob.put("cve.metrics.cvssMetricV2.cvssData.availabilityImpact",
										cvssData.get("availabilityImpact"));
								ob.put("cve.metrics.cvssMetricV2.cvssData.baseScore", cvssData.get("baseScore"));
								ob.put("cve.metrics.cvssMetricV2.cvssData.confidentialityImpact",
										cvssData.get("confidentialityImpact"));
								ob.put("cve.metrics.cvssMetricV2.cvssData.integrityImpact",
										cvssData.get("integrityImpact"));
								ob.put("cve.metrics.cvssMetricV2.cvssData.vectorString", cvssData.get("vectorString"));
								ob.put("cve.metrics.cvssMetricV2.cvssData.version", cvssData.get("version"));
							}

							ob.put("cve.metrics.cvssMetricV2.exploitabilityScore", metric.get("exploitabilityScore"));
							ob.put("cve.metrics.cvssMetricV2.impactScore", metric.get("impactScore"));
						}
					}

					array.put(ob);
				}
			}
		} catch (Exception e) {
			e.printStackTrace();
		}

		return array;
	}

	public JSONArray Rulelistingonclick1(String timerange) {

		System.out.println("timerange222 " + timerange);

		JSONArray arr = new JSONArray();

		ElasticConnectionNew ElasticConnectionNew = new ElasticConnectionNew();
		try {

			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();

			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();

			RangeQueryBuilder rangeQuery = ElasticConnectionNew.createRangeQuery(timerange); // End of the current day
			// RangeQueryBuilder rangeQuery = null;

			// rangeQuery = QueryBuilders.rangeQuery("@timestamp").gte("now/d").lt("now");

			boolQuery.must(rangeQuery);
			// boolQuery.must(termsQuery1);
			boolQuery.must(QueryBuilders.matchAllQuery());
			// searchSourceBuilder.query(boolQuery);

			searchSourceBuilder.sort("@timestamp", SortOrder.DESC);

			searchSourceBuilder.size(400);

			SearchResponse searchResponse = null;

			String[] indices = ElasticConnectionNew.indexExistNames();
			String indexname = "";
			for (String action : indices) {

				// indexname = action;
				// if(indexname.equalsIgnoreCase(AppData.ALERT_INDEX))
				// {
				boolQuery.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));
				searchSourceBuilder.query(boolQuery);
				searchResponse = ElasticConnectionNew.searchrequest(searchSourceBuilder, action);

				if (searchResponse != null) {
					SearchHits hits = searchResponse.getHits();

					for (SearchHit hit : hits.getHits()) {
						JSONObject ob = new JSONObject();
						String id = hit.getId(); // Get document ID
						String index1 = hit.getIndex();
						// ob.put("type1", "<i class='fa fa-solid fa-expand'></i>");

						ob.put("Type1",
								"<a href='#' data-toggle='modal' data-target='#actionTakenModel'onclick='myFunction(\""
										+ id + "\")'><i class='fa fa-solid fa-expand' title='Logs'></i></a>");
						Map<String, Object> sourceAsMap = hit.getSourceAsMap();

						System.out.println("sourceAsMapsourceAsMap " + sourceAsMap);
//						System.out.println(new JSONObject(sourceAsMap).toString(4));
						// ---------------- Per-field clickable icons ----------------

						// Extract hostname once
						String hostname = "NA";
						Object agentObj = sourceAsMap.get("agent");
						if (agentObj != null && agentObj instanceof Map) {
							Map<?, ?> agentMap = (Map<?, ?>) agentObj;
							Object hostNameObj = agentMap.get("hostname"); // or "name"
							if (hostNameObj != null) {
								hostname = hostNameObj.toString();
							}
						}

						// Initialize all system fields
						String hostNameField = "NA";
						String hostIpField = "NA";
						String loggerIpField = "NA";
						String macAddressField = "NA";
						String osField = "NA";
						String osVersionField = "NA";

						// NEW FIELDS - Add your additional fields here
						String agentVersionField = "NA";
						String agentTypeField = "NA";
						String eventActionField = "NA";
						String eventCategoryField = "NA";
						String cloudProviderField = "NA";
						String cloudRegionField = "NA";
						String filePathField = "NA";
						String fileNameField = "NA";
						String destinationIpField = "NA";
						String destinationPortField = "NA";
						String networkProtocolField = "NA";
						String userDomainField = "NA";
						String userIdField = "NA";

						// Hostname & OS info
						Object hostObj = sourceAsMap.get("host");
						if (hostObj != null && hostObj instanceof Map) {
							Map<?, ?> hostMap = (Map<?, ?>) hostObj;

							if (hostMap.get("name") != null)
								hostNameField = hostMap.get("name").toString();
							if (hostMap.get("ip") != null)
								hostIpField = hostMap.get("ip").toString();
							if (hostMap.get("mac") != null)
								macAddressField = hostMap.get("mac").toString();

							// SIMPLIFIED OS EXTRACTION - Remove problematic characters
							Object osObj = hostMap.get("os");
							if (osObj != null && osObj instanceof Map) {
								Map<?, ?> osMap = (Map<?, ?>) osObj;

								// Use a simpler format without semicolons and parentheses
								StringBuilder osBuilder = new StringBuilder();
								if (osMap.get("name") != null) {
									osBuilder.append(osMap.get("name").toString());
								}
								if (osMap.get("version") != null) {
									if (osBuilder.length() > 0)
										osBuilder.append(" ");
									osBuilder.append(osMap.get("version").toString());
								}
								if (osMap.get("build") != null) {
									if (osBuilder.length() > 0)
										osBuilder.append(" Build ");
									osBuilder.append(osMap.get("build").toString());
								}

								osField = osBuilder.toString();

								// If we still have a complex string, remove problematic characters
								if (osField.contains(";") || osField.contains("(") || osField.contains(")")) {
									osField = osField.replace(";", ",").replace("(", "[").replace(")", "]");
								}
							} else if (osObj != null) {
								osField = osObj.toString().replace(";", ",").replace("(", "[").replace(")", "]");
							} else {
								osField = "NA";
							}

							if (hostMap.get("os_version") != null)
								osVersionField = hostMap.get("os_version").toString();
						}

						// Extract new fields
						// Agent Information
						if (agentObj != null && agentObj instanceof Map) {
							Map<?, ?> agentMap = (Map<?, ?>) agentObj;
							if (agentMap.get("version") != null)
								agentVersionField = agentMap.get("version").toString();
							if (agentMap.get("type") != null)
								agentTypeField = agentMap.get("type").toString();
						}

						// Event Information
						if (sourceAsMap.get("event.action") != null)
							eventActionField = sourceAsMap.get("event.action").toString();
						if (sourceAsMap.get("event.category") != null)
							eventCategoryField = sourceAsMap.get("event.category").toString();

						// Cloud Information
						Object cloudObj = sourceAsMap.get("cloud");
						if (cloudObj != null && cloudObj instanceof Map) {
							Map<?, ?> cloudMap = (Map<?, ?>) cloudObj;
							if (cloudMap.get("provider") != null)
								cloudProviderField = cloudMap.get("provider").toString();
							if (cloudMap.get("region") != null)
								cloudRegionField = cloudMap.get("region").toString();
						}

						// File Information
						Object fileObj = sourceAsMap.get("file");
						if (fileObj != null && fileObj instanceof Map) {
							Map<?, ?> fileMap = (Map<?, ?>) fileObj;
							if (fileMap.get("path") != null)
								filePathField = fileMap.get("path").toString();
							if (fileMap.get("name") != null)
								fileNameField = fileMap.get("name").toString();
						}

						// Destination Network Information
						Object destinationObj = sourceAsMap.get("destination");
						if (destinationObj != null && destinationObj instanceof Map) {
							Map<?, ?> destinationMap = (Map<?, ?>) destinationObj;
							if (destinationMap.get("ip") != null)
								destinationIpField = destinationMap.get("ip").toString();
							if (destinationMap.get("port") != null)
								destinationPortField = destinationMap.get("port").toString();
						}

						// Network Information
						Object networkObj = sourceAsMap.get("network");
						if (networkObj != null && networkObj instanceof Map) {
							Map<?, ?> networkMap = (Map<?, ?>) networkObj;
							if (networkMap.get("protocol") != null)
								networkProtocolField = networkMap.get("protocol").toString();
						}

						// User Information
						Object userObj = sourceAsMap.get("user");
						if (userObj != null && userObj instanceof Map) {
							Map<?, ?> userMap = (Map<?, ?>) userObj;
							if (userMap.get("domain") != null)
								userDomainField = userMap.get("domain").toString();
							if (userMap.get("id") != null)
								userIdField = userMap.get("id").toString();
						}

						// Logger IP
						if (sourceAsMap.get("logger_ip") != null)
							loggerIpField = sourceAsMap.get("logger_ip").toString();

						// Status - Improved extraction
						String statusField = "NA";
						if (sourceAsMap.containsKey("kibana.alert.workflow_status")) {
							Object statusObj = sourceAsMap.get("kibana.alert.workflow_status");
							if (statusObj != null) {
								statusField = statusObj.toString();
								System.out.println("DEBUG: Found workflow_status: " + statusField);
							}
						} else if (sourceAsMap.containsKey("kibana.alert.status")) {
							Object statusObj = sourceAsMap.get("kibana.alert.status");
							if (statusObj != null) {
								statusField = statusObj.toString();
								System.out.println("DEBUG: Found alert status: " + statusField);
							}
						} else {
							statusField = "open"; // Default value
							System.out.println("DEBUG: Using default status: " + statusField);
						}

						// Make sure none of the fields are null
						if (hostNameField == null)
							hostNameField = "NA";
						if (hostIpField == null)
							hostIpField = "NA";
						if (loggerIpField == null)
							loggerIpField = "NA";
						if (macAddressField == null)
							macAddressField = "NA";
						if (osField == null)
							osField = "NA";
						if (osVersionField == null)
							osVersionField = "NA";
						if (statusField == null)
							statusField = "NA";
						if (agentVersionField == null)
							agentVersionField = "NA";
						if (agentTypeField == null)
							agentTypeField = "NA";
						if (eventActionField == null)
							eventActionField = "NA";
						if (eventCategoryField == null)
							eventCategoryField = "NA";
						if (cloudProviderField == null)
							cloudProviderField = "NA";
						if (cloudRegionField == null)
							cloudRegionField = "NA";
						if (filePathField == null)
							filePathField = "NA";
						if (fileNameField == null)
							fileNameField = "NA";
						if (destinationIpField == null)
							destinationIpField = "NA";
						if (destinationPortField == null)
							destinationPortField = "NA";
						if (networkProtocolField == null)
							networkProtocolField = "NA";
						if (userDomainField == null)
							userDomainField = "NA";
						if (userIdField == null)
							userIdField = "NA";

						// ... your existing code ...

						// Debug logs for system info BEFORE the loop
						System.out.println("=== SYSTEM INFO DEBUG ===");
						System.out.println("BEFORE LOOP - hostNameField: " + hostNameField);
						System.out.println("BEFORE LOOP - hostIpField: " + hostIpField);
						System.out.println("BEFORE LOOP - loggerIpField: " + loggerIpField);
						System.out.println("BEFORE LOOP - macAddressField: " + macAddressField);
						System.out.println("BEFORE LOOP - osField: " + osField);
						System.out.println("BEFORE LOOP - osVersionField: " + osVersionField);
						System.out.println("BEFORE LOOP - statusField: " + statusField);

						// Clean system info variables ONCE before the loop
						String cleanLoggerIp = escapeForJavaScript(loggerIpField);
						String cleanHostName = escapeForJavaScript(hostNameField);
						String cleanHostIp = escapeForJavaScript(hostIpField);
						String cleanMacAddress = escapeForJavaScript(macAddressField);
						String cleanOs = escapeForJavaScript(osField);
						String cleanOsVersion = escapeForJavaScript(osVersionField);
						String cleanStatus = escapeForJavaScript(statusField);

						// Clean new fields
						String cleanAgentVersion = escapeForJavaScript(agentVersionField);
						String cleanAgentType = escapeForJavaScript(agentTypeField);
						String cleanEventAction = escapeForJavaScript(eventActionField);
						String cleanEventCategory = escapeForJavaScript(eventCategoryField);
						String cleanCloudProvider = escapeForJavaScript(cloudProviderField);
						String cleanCloudRegion = escapeForJavaScript(cloudRegionField);
						String cleanFilePath = escapeForJavaScript(filePathField);
						String cleanFileName = escapeForJavaScript(fileNameField);
						String cleanDestinationIp = escapeForJavaScript(destinationIpField);
						String cleanDestinationPort = escapeForJavaScript(destinationPortField);
						String cleanNetworkProtocol = escapeForJavaScript(networkProtocolField);
						String cleanUserDomain = escapeForJavaScript(userDomainField);
						String cleanUserId = escapeForJavaScript(userIdField);

						System.out.println("CLEANED VALUES:");
						System.out.println("cleanHostName: " + cleanHostName);
						System.out.println("cleanHostIp: " + cleanHostIp);
						System.out.println("cleanLoggerIp: " + cleanLoggerIp);
						System.out.println("cleanMacAddress: " + cleanMacAddress);
						System.out.println("cleanOs: " + cleanOs);
						System.out.println("cleanOsVersion: " + cleanOsVersion);
						System.out.println("cleanStatus: " + cleanStatus);
						System.out.println("=== END SYSTEM INFO DEBUG ===");

						String cleanId = escapeForJavaScript(id);

						// Loop through fields and add fieldAction onclick for each
						for (Map.Entry<String, Object> entry : sourceAsMap.entrySet()) {
							String key = entry.getKey();
							Object rawValue = entry.getValue();
							String value = rawValue != null ? rawValue.toString() : "NA";

							// Enhanced escaping - ONLY for field-specific values
							String cleanKey = escapeForJavaScript(key);
							String cleanValue = escapeForJavaScript(value);

							// Create clickable field with ALL required parameters
							String clickableField = "<a href='#' style='cursor:pointer;color:#007bff;' "
									+ "onclick=\"fieldAction('" + cleanKey + "', '" + cleanValue + "', '" + cleanId
									+ "', '" + cleanLoggerIp + "', '" + cleanHostName + "', '" + cleanHostIp + "', '"
									+ cleanMacAddress + "', '" + cleanOs + "', '" + cleanOsVersion + "', '"
									+ cleanStatus + "')\">" + "<i class='fas fa-info-circle'></i></a> " + value;

							ob.put(key, clickableField);
						}

						// ... rest of your code ...

						// -----------------------------------------------------------------

						// ADD NEW FIELDS TO JSON OBJECT
						ob.put("agent_version", agentVersionField);
						ob.put("agent_type", agentTypeField);
						ob.put("event_action", eventActionField);
						ob.put("event_category", eventCategoryField);
						ob.put("cloud_provider", cloudProviderField);
						ob.put("cloud_region", cloudRegionField);
						ob.put("file_path", filePathField);
						ob.put("file_name", fileNameField);
						ob.put("destination_ip", destinationIpField);
						ob.put("destination_port", destinationPortField);
						ob.put("network_protocol", networkProtocolField);
						ob.put("user_domain", userDomainField);
						ob.put("user_id", userIdField);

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
							String severity = sourceAsMap.get("kibana.alert.rule.severity").toString();
							String ruleName = sourceAsMap.get("kibana.alert.rule.name").toString();

							// Optional reason field
							String reason = sourceAsMap.containsKey("kibana.alert.rule.reason")
									? sourceAsMap.get("kibana.alert.rule.reason").toString()
									: "N/A";

							// Prepare cleaned values
							String cleanRuleNameKey = escapeForJavaScript("kibana.alert.rule.name");
							String cleanRuleNameValue = escapeForJavaScript(ruleName);
							String cleanSeverity = escapeForJavaScript(severity);
							String cleanReason = escapeForJavaScript(reason);

							if (severity.equalsIgnoreCase("low")) {
								ob.put("severity",
										"<font color='#607d3b;'>" + capitalizeFirstLetter(severity) + "</font>");
								ob.put("rulename",
										"<font color='#607d3b' style='cursor:pointer' onclick=\"fieldAction('"
												+ cleanRuleNameKey + "', '" + cleanRuleNameValue + "', '" + cleanId
												+ "', '" + cleanLoggerIp + "', '" + cleanHostName + "', '" + cleanHostIp
												+ "', '" + cleanMacAddress + "', '" + cleanOs + "', '" + cleanOsVersion
												+ "', '" + cleanStatus + "', '" + cleanSeverity + "', '" + cleanReason
												+ "')\">" + capitalizeFirstLetter(ruleName) + "</font>");
							} else if (severity.equalsIgnoreCase("medium")) {
								ob.put("severity",
										"<font color='#ffb216'>" + capitalizeFirstLetter(severity) + "</font>");
								ob.put("rulename",
										"<font color='#ffb216' style='cursor:pointer' onclick=\"fieldAction('"
												+ cleanRuleNameKey + "', '" + cleanRuleNameValue + "', '" + cleanId
												+ "', '" + cleanLoggerIp + "', '" + cleanHostName + "', '" + cleanHostIp
												+ "', '" + cleanMacAddress + "', '" + cleanOs + "', '" + cleanOsVersion
												+ "', '" + cleanStatus + "', '" + cleanSeverity + "', '" + cleanReason
												+ "')\">" + capitalizeFirstLetter(ruleName) + "</font>");
							} else if (severity.equalsIgnoreCase("high")) {
								ob.put("severity",
										"<font color='#f38701;'>" + capitalizeFirstLetter(severity) + "</font>");
								ob.put("rulename",
										"<font color='#f38701' style='cursor:pointer' onclick=\"fieldAction('"
												+ cleanRuleNameKey + "', '" + cleanRuleNameValue + "', '" + cleanId
												+ "', '" + cleanLoggerIp + "', '" + cleanHostName + "', '" + cleanHostIp
												+ "', '" + cleanMacAddress + "', '" + cleanOs + "', '" + cleanOsVersion
												+ "', '" + cleanStatus + "', '" + cleanSeverity + "', '" + cleanReason
												+ "')\">" + capitalizeFirstLetter(ruleName) + "</font>");
							} else if (severity.equalsIgnoreCase("critical")) {
								ob.put("severity",
										"<font color='#a73333;'>" + capitalizeFirstLetter(severity) + "</font>");
								ob.put("rulename",
										"<font color='#a73333' style='cursor:pointer' onclick=\"fieldAction('"
												+ cleanRuleNameKey + "', '" + cleanRuleNameValue + "', '" + cleanId
												+ "', '" + cleanLoggerIp + "', '" + cleanHostName + "', '" + cleanHostIp
												+ "', '" + cleanMacAddress + "', '" + cleanOs + "', '" + cleanOsVersion
												+ "', '" + cleanStatus + "', '" + cleanSeverity + "', '" + cleanReason
												+ "')\">" + capitalizeFirstLetter(ruleName) + "</font>");
							}
						}

						ob.put("id", id);

						String executable = null;
						// if(indexname.equalsIgnoreCase(AppData.ALERT_INDEX))
						// {
						if (sourceAsMap.containsKey("process")) {

							// executable = executable.replace("\\", "\\\\");
							Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("process");
							if (objectprocess.containsKey("executable")) {
								// Object executeObject = objectprocess.get("executable");

								executable = objectprocess.get("executable").toString().replace("\\", "\\\\");
								// System.out.println("executable:::"+executable);
								// ob.put("Path", executable);

							}
						} else {
							executable = "NA";
							// ob.put("Path", "NA");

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

								if (ipHost != null && !ipHost.isEmpty()) {
									ob.put("Hostip", ipHost); // directly store original IP
									ob.put("FullHostip", ipHost); // keep same as Hostip (if you still want both fields)
								} else {
									ob.put("Hostip", "NA");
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

										ob.put("Hostip", encryptedIp);
										ob.put("FullHostip", ipHost);

									} catch (Exception e) {
										ob.put("Hostip", "NA");
										ob.put("FullHostip", "NA");
										System.out.println(
												"[ERROR] Unable to resolve IP for host name: " + objectip.get("name"));
									}
								} else {
									ob.put("Hostip", "NA");
									ob.put("FullHostip", "NA");
								}
								System.out.println("[INFO] String []" + ob);
							}
						} else {
							ob.put("Hostip", "NA");
							ob.put("FullHostip", "NA");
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

						String reason = sourceAsMap.get("kibana.alert.reason").toString();
						if (sourceAsMap.containsKey("reason")) {
							Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("reason");
							if (objectprocess.containsKey("name")) {
								// Object executeObject = objectprocess.get("name");

								reason = objectprocess.get("name").toString();
								System.out.println("name:::" + rulename);
								// ob.put("User", name);

							} else {
								reason = "NA";
								// ob.put("User", "NA");
							}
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

						// ob.put("type", "alert");

						if (sourceAsMap.containsKey("kibana.alert.risk_score")) {
							String status2 = sourceAsMap.get("kibana.alert.workflow_status").toString();
							if (status2.equalsIgnoreCase("open")) {

								ob.put("Action", "<a href='#'onclick='RuleDescription1(\""
										+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
										+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
										+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.risk_score").toString() + "\""
										+ ",\"" + id + "\"" + ",\"" + sourceAsMap.get("kibana.alert.reason").toString()

										+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.workflow_status").toString()

										+ "\")'" + ">" + "<i class='fas fa-indent' onclick='myaction(this,\"" + id
										+ "\",\"" + executable + "\", \"" + ipV4 + "\" ,\"" + name + "\" ,\"" + ipHost
										+ "\",\"" + targetUserName + "\", \""
										+ (sourceAsMap.get("kibana.alert.rule.severity").toString())
										+ "\")' style='color: indianred;cursor: pointer;' title='Action' ></i>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<i class='fa fa-solid fa-check' onclick='addtocase(this, \""
										+ id + "\", \"" + rulename + "\" ,\"" + reason
										+ "\")' style='color: white; cursor: pointer;' title='Alerts Info'></i></a>");

							} else if (status2 != null && status2.trim().equalsIgnoreCase("closed")) {

								Object actionsObj = sourceAsMap.get("alert.rule.actions");

								String actions = (actionsObj != null) ? actionsObj.toString() : "";

								ob.put("Action", actions);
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
								ob.put("Action", "<a href='#'onclick='RuleDescription1(\""
										+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
										+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
										+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.risk_score").toString() + "\""
										+ ",\"" + id + "\"" + ",\"" + sourceAsMap.get("kibana.alert.reason").toString()

										+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.workflow_status").toString()

										+ "\")'" + ">" + "<i class='fas fa-indent' onclick='myaction(this,\"" + id
										+ "\",\"" + executable + "\", \"" + ipV4 + "\" ,\"" + name + "\" ,\"" + ipHost
										+ "\",\"" + targetUserName + "\", \""
										+ (sourceAsMap.get("kibana.alert.rule.severity").toString())
										+ "\")' style='color: indianred;cursor: pointer;' title='Action' ></i>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<i class='fa fa-solid fa-check' onclick='addtocase(this, \""
										+ id + "\", \"" + rulename + "\" ,\"" + reason
										+ "\")' style='color: white; cursor: pointer;' title='Alerts Info'></i></a>");
							} else if (status2 != null && status2.trim().equalsIgnoreCase("closed")) {
								Object actionsObj = sourceAsMap.get("alert.rule.actions");
								String actions = (actionsObj != null) ? actionsObj.toString() : "";
								ob.put("Action", actions);
							}
							ob.put("Risk", "NA");
						}
						if (sourceAsMap.containsKey("kibana.alert.status")) {
							// System.out.println("inside alert status");
							// System.out.println("status"+sourceAsMap.get("kibana.alert.status").toString());
							ob.put("status", sourceAsMap.get("kibana.alert.status").toString());
						} else {
							ob.put("status", "open");
						}
						if (sourceAsMap.containsKey("kibana.alert.workflow_status")) {
							System.out.println("inside workflow status");
							System.out.println("status" + sourceAsMap.get("kibana.alert.workflow_status").toString());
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

			// System.out.println("json allindices finalllll>>>>>>>>>>>>>>" + arr);

		} catch (Exception e) {
			e.printStackTrace();
		}
		ElasticConnectionNew.closeconnection();
		// System.out.println("viewAllEventListing42 particular alert:" + arr);
		return arr;
	}

//	public JSONArray Rulelistingonclick1(String timerange) {
//
//		System.out.println("timerange222 " + timerange);
//
//		JSONArray arr = new JSONArray();
//
//		ElasticConnectionNew ElasticConnectionNew = new ElasticConnectionNew();
//		try {
//
//			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
//
//			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();
//
//			RangeQueryBuilder rangeQuery = ElasticConnectionNew.createRangeQuery(timerange); // End of the current day
//			// RangeQueryBuilder rangeQuery = null;
//
//			// rangeQuery = QueryBuilders.rangeQuery("@timestamp").gte("now/d").lt("now");
//
//			boolQuery.must(rangeQuery);
//			// boolQuery.must(termsQuery1);
//			boolQuery.must(QueryBuilders.matchAllQuery());
//			// searchSourceBuilder.query(boolQuery);
//
//			searchSourceBuilder.sort("@timestamp", SortOrder.DESC);
//
//			searchSourceBuilder.size(400);
//
//			SearchResponse searchResponse = null;
//
//			String[] indices = ElasticConnectionNew.indexExistNames();
//			String indexname = "";
//			for (String action : indices) {
//
//				// indexname = action;
//				// if(indexname.equalsIgnoreCase(AppData.ALERT_INDEX))
//				// {
//				boolQuery.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));
//				searchSourceBuilder.query(boolQuery);
//				searchResponse = ElasticConnectionNew.searchrequest(searchSourceBuilder, action);
//
//				if (searchResponse != null) {
//					SearchHits hits = searchResponse.getHits();
//
//					for (SearchHit hit : hits.getHits()) {
//						JSONObject ob = new JSONObject();
//						String id = hit.getId(); // Get document ID
//						String index1 = hit.getIndex();
//						// ob.put("type1", "<i class='fa fa-solid fa-expand'></i>");
//
//						ob.put("Type1",
//								"<a href='#' data-toggle='modal' data-target='#actionTakenModel'onclick='myFunction(\""
//										+ id + "\")'><i class='fa fa-solid fa-expand' title='Logs'></i></a>");
//						Map<String, Object> sourceAsMap = hit.getSourceAsMap();
//
//						System.out.println("sourceAsMapsourceAsMap " + sourceAsMap);
////						System.out.println(new JSONObject(sourceAsMap).toString(4));
//						// ---------------- Per-field clickable icons ----------------
//
//						// Extract hostname once
//						String hostname = "NA";
//						Object agentObj = sourceAsMap.get("agent");
//						if (agentObj != null && agentObj instanceof Map) {
//							Map<?, ?> agentMap = (Map<?, ?>) agentObj;
//							Object hostNameObj = agentMap.get("hostname"); // or "name"
//							if (hostNameObj != null) {
//								hostname = hostNameObj.toString();
//							}
//						}
//
//						// Initialize all system fields
//						String hostNameField = "NA";
//						String hostIpField = "NA";
//						String loggerIpField = "NA";
//						String macAddressField = "NA";
//						String osField = "NA";
//						String osVersionField = "NA";
//
//						// Hostname & OS info
//						Object hostObj = sourceAsMap.get("host");
//						if (hostObj != null && hostObj instanceof Map) {
//							Map<?, ?> hostMap = (Map<?, ?>) hostObj;
//
//							if (hostMap.get("name") != null)
//								hostNameField = hostMap.get("name").toString();
//							if (hostMap.get("ip") != null)
//								hostIpField = hostMap.get("ip").toString();
//							if (hostMap.get("mac") != null)
//								macAddressField = hostMap.get("mac").toString();
//
//							// SIMPLIFIED OS EXTRACTION - Remove problematic characters
//							Object osObj = hostMap.get("os");
//							if (osObj != null && osObj instanceof Map) {
//								Map<?, ?> osMap = (Map<?, ?>) osObj;
//
//								// Use a simpler format without semicolons and parentheses
//								StringBuilder osBuilder = new StringBuilder();
//								if (osMap.get("name") != null) {
//									osBuilder.append(osMap.get("name").toString());
//								}
//								if (osMap.get("version") != null) {
//									if (osBuilder.length() > 0)
//										osBuilder.append(" ");
//									osBuilder.append(osMap.get("version").toString());
//								}
//								if (osMap.get("build") != null) {
//									if (osBuilder.length() > 0)
//										osBuilder.append(" Build ");
//									osBuilder.append(osMap.get("build").toString());
//								}
//
//								osField = osBuilder.toString();
//
//								// If we still have a complex string, remove problematic characters
//								if (osField.contains(";") || osField.contains("(") || osField.contains(")")) {
//									osField = osField.replace(";", ",").replace("(", "[").replace(")", "]");
//								}
//							} else if (osObj != null) {
//								osField = osObj.toString().replace(";", ",").replace("(", "[").replace(")", "]");
//							} else {
//								osField = "NA";
//							}
//
//							if (hostMap.get("os_version") != null)
//								osVersionField = hostMap.get("os_version").toString();
//						}
//
//						// Logger IP
//						if (sourceAsMap.get("logger_ip") != null)
//							loggerIpField = sourceAsMap.get("logger_ip").toString();
//
//						// Status - Improved extraction
//						String statusField = "NA";
//						if (sourceAsMap.containsKey("kibana.alert.workflow_status")) {
//							Object statusObj = sourceAsMap.get("kibana.alert.workflow_status");
//							if (statusObj != null) {
//								statusField = statusObj.toString();
//								System.out.println("DEBUG: Found workflow_status: " + statusField);
//							}
//						} else if (sourceAsMap.containsKey("kibana.alert.status")) {
//							Object statusObj = sourceAsMap.get("kibana.alert.status");
//							if (statusObj != null) {
//								statusField = statusObj.toString();
//								System.out.println("DEBUG: Found alert status: " + statusField);
//							}
//						} else {
//							statusField = "open"; // Default value
//							System.out.println("DEBUG: Using default status: " + statusField);
//						}
//
//						// Make sure none of the fields are null
//						if (hostNameField == null)
//							hostNameField = "NA";
//						if (hostIpField == null)
//							hostIpField = "NA";
//						if (loggerIpField == null)
//							loggerIpField = "NA";
//						if (macAddressField == null)
//							macAddressField = "NA";
//						if (osField == null)
//							osField = "NA";
//						if (osVersionField == null)
//							osVersionField = "NA";
//						if (statusField == null)
//							statusField = "NA";
//
//						// ... your existing code ...
//
//						// Debug logs for system info BEFORE the loop
//						System.out.println("=== SYSTEM INFO DEBUG ===");
//						System.out.println("BEFORE LOOP - hostNameField: " + hostNameField);
//						System.out.println("BEFORE LOOP - hostIpField: " + hostIpField);
//						System.out.println("BEFORE LOOP - loggerIpField: " + loggerIpField);
//						System.out.println("BEFORE LOOP - macAddressField: " + macAddressField);
//						System.out.println("BEFORE LOOP - osField: " + osField);
//						System.out.println("BEFORE LOOP - osVersionField: " + osVersionField);
//						System.out.println("BEFORE LOOP - statusField: " + statusField);
//
//						// Clean system info variables ONCE before the loop
//						String cleanLoggerIp = escapeForJavaScript(loggerIpField);
//						String cleanHostName = escapeForJavaScript(hostNameField);
//						String cleanHostIp = escapeForJavaScript(hostIpField);
//						String cleanMacAddress = escapeForJavaScript(macAddressField);
//						String cleanOs = escapeForJavaScript(osField);
//						String cleanOsVersion = escapeForJavaScript(osVersionField);
//						String cleanStatus = escapeForJavaScript(statusField);
//
//						System.out.println("CLEANED VALUES:");
//						System.out.println("cleanHostName: " + cleanHostName);
//						System.out.println("cleanHostIp: " + cleanHostIp);
//						System.out.println("cleanLoggerIp: " + cleanLoggerIp);
//						System.out.println("cleanMacAddress: " + cleanMacAddress);
//						System.out.println("cleanOs: " + cleanOs);
//						System.out.println("cleanOsVersion: " + cleanOsVersion);
//						System.out.println("cleanStatus: " + cleanStatus);
//						System.out.println("=== END SYSTEM INFO DEBUG ===");
//
//						String cleanId = escapeForJavaScript(id);
//
//						// Loop through fields and add fieldAction onclick for each
//						for (Map.Entry<String, Object> entry : sourceAsMap.entrySet()) {
//							String key = entry.getKey();
//							Object rawValue = entry.getValue();
//							String value = rawValue != null ? rawValue.toString() : "NA";
//
//							// Enhanced escaping - ONLY for field-specific values
//							String cleanKey = escapeForJavaScript(key);
//							String cleanValue = escapeForJavaScript(value);
//
//							// Create clickable field with ALL required parameters
//							String clickableField = "<a href='#' style='cursor:pointer;color:#007bff;' "
//									+ "onclick=\"fieldAction('" + cleanKey + "', '" + cleanValue + "', '" + cleanId
//									+ "', '" + cleanLoggerIp + "', '" + cleanHostName + "', '" + cleanHostIp + "', '"
//									+ cleanMacAddress + "', '" + cleanOs + "', '" + cleanOsVersion + "', '"
//									+ cleanStatus + "')\">" + "<i class='fas fa-info-circle'></i></a> " + value;
//
//							ob.put(key, clickableField);
//						}
//
//						// ... rest of your code ...
//
//						// -----------------------------------------------------------------
//
//						if (sourceAsMap.get("kibana.alert.reason") == null) {
//							ob.put("alertreason", "NA");
//						} else {
//							ob.put("alertreason", sourceAsMap.get("kibana.alert.reason").toString());
//						}
//
//						String isoInstantString = sourceAsMap.get("@timestamp").toString(); // Example ISO Instant
//						Instant instant = Instant.parse(isoInstantString);
//
//						ZoneId indianTimeZone = ZoneId.of("Asia/Kolkata");
//						ZonedDateTime indianTimestamp = instant.atZone(indianTimeZone);
//
//						DateTimeFormatter indianTimestampFormat = DateTimeFormatter
//								.ofPattern("dd-MM-yyyy HH:mm:ss.SSS");
//
//						String indianTimestampString = indianTimestamp.format(indianTimestampFormat);
//						//
//						ob.put("DateTime", indianTimestampString);
//
//						if (sourceAsMap.containsKey("kibana.alert.rule.severity")) {
//							String severity = sourceAsMap.get("kibana.alert.rule.severity").toString();
//							String ruleName = sourceAsMap.get("kibana.alert.rule.name").toString();
//
//							// Optional reason field
//							String reason = sourceAsMap.containsKey("kibana.alert.rule.reason")
//									? sourceAsMap.get("kibana.alert.rule.reason").toString()
//									: "N/A";
//
//							// Prepare cleaned values
//							String cleanRuleNameKey = escapeForJavaScript("kibana.alert.rule.name");
//							String cleanRuleNameValue = escapeForJavaScript(ruleName);
//							String cleanSeverity = escapeForJavaScript(severity);
//							String cleanReason = escapeForJavaScript(reason);
//
//							if (severity.equalsIgnoreCase("low")) {
//								ob.put("severity",
//										"<font color='#607d3b;'>" + capitalizeFirstLetter(severity) + "</font>");
//								ob.put("rulename",
//										"<font color='#607d3b' style='cursor:pointer' onclick=\"fieldAction('"
//												+ cleanRuleNameKey + "', '" + cleanRuleNameValue + "', '" + cleanId
//												+ "', '" + cleanLoggerIp + "', '" + cleanHostName + "', '" + cleanHostIp
//												+ "', '" + cleanMacAddress + "', '" + cleanOs + "', '" + cleanOsVersion
//												+ "', '" + cleanStatus + "', '" + cleanSeverity + "', '" + cleanReason
//												+ "')\">" + capitalizeFirstLetter(ruleName) + "</font>");
//							} else if (severity.equalsIgnoreCase("medium")) {
//								ob.put("severity",
//										"<font color='#ffb216'>" + capitalizeFirstLetter(severity) + "</font>");
//								ob.put("rulename",
//										"<font color='#ffb216' style='cursor:pointer' onclick=\"fieldAction('"
//												+ cleanRuleNameKey + "', '" + cleanRuleNameValue + "', '" + cleanId
//												+ "', '" + cleanLoggerIp + "', '" + cleanHostName + "', '" + cleanHostIp
//												+ "', '" + cleanMacAddress + "', '" + cleanOs + "', '" + cleanOsVersion
//												+ "', '" + cleanStatus + "', '" + cleanSeverity + "', '" + cleanReason
//												+ "')\">" + capitalizeFirstLetter(ruleName) + "</font>");
//							} else if (severity.equalsIgnoreCase("high")) {
//								ob.put("severity",
//										"<font color='#f38701;'>" + capitalizeFirstLetter(severity) + "</font>");
//								ob.put("rulename",
//										"<font color='#f38701' style='cursor:pointer' onclick=\"fieldAction('"
//												+ cleanRuleNameKey + "', '" + cleanRuleNameValue + "', '" + cleanId
//												+ "', '" + cleanLoggerIp + "', '" + cleanHostName + "', '" + cleanHostIp
//												+ "', '" + cleanMacAddress + "', '" + cleanOs + "', '" + cleanOsVersion
//												+ "', '" + cleanStatus + "', '" + cleanSeverity + "', '" + cleanReason
//												+ "')\">" + capitalizeFirstLetter(ruleName) + "</font>");
//							} else if (severity.equalsIgnoreCase("critical")) {
//								ob.put("severity",
//										"<font color='#a73333;'>" + capitalizeFirstLetter(severity) + "</font>");
//								ob.put("rulename",
//										"<font color='#a73333' style='cursor:pointer' onclick=\"fieldAction('"
//												+ cleanRuleNameKey + "', '" + cleanRuleNameValue + "', '" + cleanId
//												+ "', '" + cleanLoggerIp + "', '" + cleanHostName + "', '" + cleanHostIp
//												+ "', '" + cleanMacAddress + "', '" + cleanOs + "', '" + cleanOsVersion
//												+ "', '" + cleanStatus + "', '" + cleanSeverity + "', '" + cleanReason
//												+ "')\">" + capitalizeFirstLetter(ruleName) + "</font>");
//							}
//						}
//
//						ob.put("id", id);
//
//						String executable = null;
//						// if(indexname.equalsIgnoreCase(AppData.ALERT_INDEX))
//						// {
//						if (sourceAsMap.containsKey("process")) {
//
//							// executable = executable.replace("\\", "\\\\");
//							Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("process");
//							if (objectprocess.containsKey("executable")) {
//								// Object executeObject = objectprocess.get("executable");
//
//								executable = objectprocess.get("executable").toString().replace("\\", "\\\\");
//								// System.out.println("executable:::"+executable);
//								// ob.put("Path", executable);
//
//							}
//						} else {
//							executable = "NA";
//							// ob.put("Path", "NA");
//
//						}
//
//						String ipV4 = "";
//						if (sourceAsMap.containsKey("source")) {
//							Map<Object, Object> objectip = (Map<Object, Object>) sourceAsMap.get("source");
//
//							Object ipObject = objectip.get("ip");
//							// String ipV4 = "NA";
//							if (ipObject != null) {
//								System.out.println("[INFO] NOT NULL []" + ipObject);
//								if (ipObject instanceof JSONArray) {
//
//									// System.out.println("[INFO] String []" + ipObject);
//
//									for (Object str : (JSONArray) ipObject) {
//										System.out.println("" + str);
//
//										InetAddress address = InetAddress.getByName((String) str);
//
//										if (address instanceof Inet4Address) {
//											ipV4 = (String) str;
//											// your IP is IPv4
//										} else if (address instanceof Inet6Address) {
//											// ipv6 = (String) str;
//											// your IP is IPv6
//										}
//
//									}
//								} else if (ipObject instanceof String[]) {
//
//									// System.out.println("--->" + ipObject);
//									for (String str : (String[]) ipObject) {
//										System.out.println("" + str);
//
//										InetAddress address = InetAddress.getByName((String) str);
//
//										if (address instanceof Inet4Address) {
//											ipV4 = (String) str;
//											// your IP is IPv4
//										} else if (address instanceof Inet6Address) {
//											// ipv6 = (String) str;
//											// your IP is IPv6
//										}
//									}
//								} else if (ipObject instanceof ArrayList) {
//
//									for (String str : (ArrayList<String>) ipObject) {
//										// System.out.println("" + str);
//
//										InetAddress address = InetAddress.getByName((String) str);
//
//										if (address instanceof Inet4Address) {
//											ipV4 = (String) str;
//											// your IP is IPv4
//										} else if (address instanceof Inet6Address) {
//											// ipv6 = (String) str;
//											// your IP is IPv6
//										}
//
//									}
//
//								} else {
//
//									ipV4 = (String) ipObject;
//								}
//
//								ob.put("Sourceip", ipV4);
//							} else {
//
//								if (objectip.containsKey("name")) {
//
//									ob.put("Sourceip", objectip.get("name"));
//								} else {
//									ob.put("Sourceip", "NA");
//								}
//								// System.out.println("[INFO] String []" + ob);
//
//							}
//
//						} else {
//							ob.put("Sourceip", "NA");
//						}
//
//						if (sourceAsMap.containsKey("message")) {
//							ob.put("Message", sourceAsMap.get("message"));
//						} else {
//							ob.put("Message", "NA");
//						}
//
//						String ipHost = "";
//
//						// if (sourceAsMap.containsKey("logger_ip")) {
//						// ipHost = sourceAsMap.get("logger_ip").toString();
//						//
//						// ipHost = ipHost.replaceAll("\\[", "").replaceAll("\\]", "");
//						// ob.put("Hostip", sourceAsMap.get("logger_ip").toString().replaceAll("\\[",
//						// "")
//						// .replaceAll("\\]", ""));
//						//
//						// System.out.println("hosssssssttttttttttttttttt " + ipHost);
//						// } else {
//						// ipHost = "NA";
//						// ob.put("Hostip", "NA");
//						// }
//
//						// if (sourceAsMap.containsKey("host")) {
//						// Map<Object, Object> objectip = (Map<Object, Object>) sourceAsMap.get("host");
//						//
//						// Object ipObject = objectip.get("ip");
//						//
//						// if (ipObject != null) {
//						// System.out.println("[INFO] NOT NULL []" + ipObject);
//						//
//						// // Handle JSONArray
//						// if (ipObject instanceof JSONArray) {
//						// for (Object str : (JSONArray) ipObject) {
//						// try {
//						// InetAddress address = InetAddress.getByName((String) str);
//						// if (address instanceof Inet4Address) {
//						// ipHost = address.getHostAddress();
//						// break; // Stop after getting the first valid IPv4 address
//						// }
//						// } catch (Exception e) {
//						// System.out.println("[ERROR] Unable to resolve IP for: " + str);
//						// }
//						// }
//						// }
//						//
//						// // Handle String array
//						// else if (ipObject instanceof String[]) {
//						// for (String str : (String[]) ipObject) {
//						// try {
//						// InetAddress address = InetAddress.getByName(str);
//						// if (address instanceof Inet4Address) {
//						// ipHost = address.getHostAddress();
//						// break;
//						// }
//						// } catch (Exception e) {
//						// System.out.println("[ERROR] Unable to resolve IP for: " + str);
//						// }
//						// }
//						// }
//						// // Handle ArrayList
//						// else if (ipObject instanceof ArrayList) {
//						// for (String str : (ArrayList<String>) ipObject) {
//						// try {
//						// InetAddress address = InetAddress.getByName(str);
//						// if (address instanceof Inet4Address) {
//						// ipHost = address.getHostAddress();
//						// break;
//						// }
//						// } catch (Exception e) {
//						// System.out.println("[ERROR] Unable to resolve IP for: " + str);
//						// }
//						// }
//						// }
//						// // Handle single string case
//						// else {
//						// try {
//						// InetAddress address = InetAddress.getByName((String) ipObject);
//						// if (address instanceof Inet4Address) {
//						// ipHost = address.getHostAddress();
//						// }
//						// } catch (Exception e) {
//						// System.out.println("[ERROR] Unable to resolve IP for: " + ipObject);
//						// }
//						// }
//						//
//						// ob.put("Hostip", ipHost);
//						// } else {
//						// if (objectip.containsKey("name")) {
//						// try {
//						// InetAddress address = InetAddress.getByName((String) objectip.get("name"));
//						// ob.put("Hostip", address.getHostAddress());
//						// } catch (Exception e) {
//						// ob.put("Hostip", "NA");
//						// System.out.println(
//						// "[ERROR] Unable to resolve IP for host name: " + objectip.get("name"));
//						// }
//						// } else {
//						// ob.put("Hostip", "NA");
//						// }
//						// System.out.println("[INFO] String []" + ob);
//						// }
//						// } else {
//						// ob.put("Hostip", "NA");
//						// }
//
//						if (sourceAsMap.containsKey("host")) {
//							Map<Object, Object> objectip = (Map<Object, Object>) sourceAsMap.get("host");
//
//							Object ipObject = objectip.get("ip");
//
//							if (ipObject != null) {
//								System.out.println("[INFO] NOT NULL []" + ipObject);
//
//								// Handle JSONArray
//								if (ipObject instanceof JSONArray) {
//									for (Object str : (JSONArray) ipObject) {
//										try {
//											InetAddress address = InetAddress.getByName((String) str);
//											if (address instanceof Inet4Address) {
//												ipHost = address.getHostAddress();
//												break; // Stop after getting the first valid IPv4 address
//											}
//										} catch (Exception e) {
//											System.out.println("[ERROR] Unable to resolve IP for: " + str);
//										}
//									}
//								}
//
//								// Handle String array
//								else if (ipObject instanceof String[]) {
//									for (String str : (String[]) ipObject) {
//										try {
//											InetAddress address = InetAddress.getByName(str);
//											if (address instanceof Inet4Address) {
//												ipHost = address.getHostAddress();
//												break;
//											}
//										} catch (Exception e) {
//											System.out.println("[ERROR] Unable to resolve IP for: " + str);
//										}
//									}
//								}
//								// Handle ArrayList
//								else if (ipObject instanceof ArrayList) {
//									for (String str : (ArrayList<String>) ipObject) {
//										try {
//											InetAddress address = InetAddress.getByName(str);
//											if (address instanceof Inet4Address) {
//												ipHost = address.getHostAddress();
//												break;
//											}
//										} catch (Exception e) {
//											System.out.println("[ERROR] Unable to resolve IP for: " + str);
//										}
//									}
//								}
//								// Handle single string case
//								else {
//									try {
//										InetAddress address = InetAddress.getByName((String) ipObject);
//										if (address instanceof Inet4Address) {
//											ipHost = address.getHostAddress();
//										}
//									} catch (Exception e) {
//										System.out.println("[ERROR] Unable to resolve IP for: " + ipObject);
//									}
//								}
//
//								// ✅ Encrypt IP before putting in JSON
//								// if (ipHost != null && !ipHost.isEmpty()) {
//								// String encryptedIp;
//								// try {
//								// encryptedIp = Base64.getEncoder().encodeToString(ipHost.getBytes());
//								// } catch (Exception e) {
//								// encryptedIp = "ENC_ERR";
//								// }
//								//
//								// ob.put("Hostip", encryptedIp); // encrypted IP
//								// ob.put("FullHostip", ipHost); // original IP
//								// } else {
//								// ob.put("Hostip", "NA");
//								// ob.put("FullHostip", "NA");
//								// }
//
//								if (ipHost != null && !ipHost.isEmpty()) {
//									ob.put("Hostip", ipHost); // directly store original IP
//									ob.put("FullHostip", ipHost); // keep same as Hostip (if you still want both fields)
//								} else {
//									ob.put("Hostip", "NA");
//									ob.put("FullHostip", "NA");
//								}
//
//							} else {
//								if (objectip.containsKey("name")) {
//									try {
//										InetAddress address = InetAddress.getByName((String) objectip.get("name"));
//
//										ipHost = address.getHostAddress(); // ✅ fixed (no redeclaration)
//
//										// ✅ Encrypt hostname resolved IP
//										String encryptedIp;
//										try {
//											encryptedIp = Base64.getEncoder().encodeToString(ipHost.getBytes());
//										} catch (Exception e) {
//											encryptedIp = "ENC_ERR";
//										}
//
//										ob.put("Hostip", encryptedIp);
//										ob.put("FullHostip", ipHost);
//
//									} catch (Exception e) {
//										ob.put("Hostip", "NA");
//										ob.put("FullHostip", "NA");
//										System.out.println(
//												"[ERROR] Unable to resolve IP for host name: " + objectip.get("name"));
//									}
//								} else {
//									ob.put("Hostip", "NA");
//									ob.put("FullHostip", "NA");
//								}
//								System.out.println("[INFO] String []" + ob);
//							}
//						} else {
//							ob.put("Hostip", "NA");
//							ob.put("FullHostip", "NA");
//						}
//
//						// if (sourceAsMap.containsKey("host")) {
//						// Map<Object, Object> objectip = (Map<Object, Object>) sourceAsMap.get("host");
//						//
//						// Object ipObject = objectip.get("ip");
//						// // String ipV4 = "NA";
//						// if (ipObject != null) {
//						// System.out.println("[INFO] NOT NULL []" + ipObject);
//						// if (ipObject instanceof JSONArray) {
//						//
//						// System.out.println("[INFO] String []" + ipObject);
//						//
//						// for (Object str : (JSONArray) ipObject) {
//						// System.out.println("" + str);
//						//
//						// InetAddress address = InetAddress.getByName((String) str);
//						//
//						// if (address instanceof Inet4Address) {
//						// ipHost = (String) str;
//						// // your IP is IPv4
//						// } else if (address instanceof Inet6Address) {
//						// // ipv6 = (String) str;
//						// // your IP is IPv6
//						// }
//						//
//						// }
//						// } else if (ipObject instanceof String[]) {
//						//
//						// System.out.println("--->" + ipObject);
//						// for (String str : (String[]) ipObject) {
//						// System.out.println("" + str);
//						//
//						// InetAddress address = InetAddress.getByName((String) str);
//						//
//						// if (address instanceof Inet4Address) {
//						// ipHost = (String) str;
//						// // your IP is IPv4
//						// } else if (address instanceof Inet6Address) {
//						// // ipv6 = (String) str;
//						// // your IP is IPv6
//						// }
//						// }
//						// } else if (ipObject instanceof ArrayList) {
//						//
//						// for (String str : (ArrayList<String>) ipObject) {
//						// System.out.println("" + str);
//						//
//						// InetAddress address = InetAddress.getByName((String) str);
//						//
//						// if (address instanceof Inet4Address) {
//						// ipHost = (String) str;
//						// // your IP is IPv4
//						// } else if (address instanceof Inet6Address) {
//						// // ipv6 = (String) str;
//						// // your IP is IPv6
//						// }
//						//
//						// }
//						//
//						// } else {
//						//
//						// ipHost = (String) ipObject;
//						// }
//						//
//						// ob.put("Hostip", ipHost);
//						// } else {
//						//
//						// if (objectip.containsKey("name")) {
//						//
//						// ob.put("Hostip", objectip.get("name"));
//						// } else {
//						// ob.put("Hostip", "NA");
//						// }
//						// System.out.println("[INFO] String []" + ob);
//						//
//						// }
//						//
//						// } else {
//						// ob.put("Hostip", "NA");
//						// }
//
//						// ob.put("Message", sourceAsMap.get("message"));
//						// if (sourceAsMap.containsKey("message")) {
//						// ob.put("Message", sourceAsMap.get("message"));
//						// } else {
//						// ob.put("Message", "NA");
//						// }
//
//						String name = null;
//						if (sourceAsMap.containsKey("user")) {
//
//							// String name;
//							Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("user");
//							if (objectprocess.containsKey("name")) {
//								// Object executeObject = objectprocess.get("name");
//
//								name = objectprocess.get("name").toString();
//								System.out.println("name:::" + name);
//								// ob.put("User", name);
//
//							}
//						} else {
//							name = "NA";
//							// ob.put("User", "NA");
//
//						}
//
//						String rulename = sourceAsMap.get("kibana.alert.rule.name").toString();
//						if (sourceAsMap.containsKey("rule")) {
//							Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("rule");
//							if (objectprocess.containsKey("name")) {
//								// Object executeObject = objectprocess.get("name");
//
//								rulename = objectprocess.get("name").toString();
//								// System.out.println("name:::" + rulename);
//								// ob.put("User", name);
//
//							} else {
//								rulename = "NA";
//								// ob.put("User", "NA");
//							}
//						}
//
//						String reason = sourceAsMap.get("kibana.alert.reason").toString();
//						if (sourceAsMap.containsKey("reason")) {
//							Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("reason");
//							if (objectprocess.containsKey("name")) {
//								// Object executeObject = objectprocess.get("name");
//
//								reason = objectprocess.get("name").toString();
//								System.out.println("name:::" + rulename);
//								// ob.put("User", name);
//
//							} else {
//								reason = "NA";
//								// ob.put("User", "NA");
//							}
//						}
//
//						String targetUserName = null;
//						if (sourceAsMap.containsKey("winlog") && sourceAsMap.get("winlog") instanceof Map) {
//							Map<Object, Object> winlogMap = (Map<Object, Object>) sourceAsMap.get("winlog");
//
//							if (winlogMap.containsKey("event_data") && winlogMap.get("event_data") instanceof Map) {
//								Map<Object, Object> eventDataMap = (Map<Object, Object>) winlogMap.get("event_data");
//
//								if (eventDataMap.containsKey("TargetUserName")) {
//									targetUserName = eventDataMap.get("TargetUserName").toString();
//								}
//							}
//						}
//
//						if (targetUserName != null) {
//							System.out.println("TargetUserName: " + targetUserName);
//						} else {
//							targetUserName = "NA";
//							// ob.put("User", "NA");
//						}
//
//						// ob.put("type", "alert");
//
//						if (sourceAsMap.containsKey("kibana.alert.risk_score")) {
//							String status2 = sourceAsMap.get("kibana.alert.workflow_status").toString();
//							if (status2.equalsIgnoreCase("open")) {
//
//								ob.put("Action", "<a href='#'onclick='RuleDescription1(\""
//										+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
//										+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
//										+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.risk_score").toString() + "\""
//										+ ",\"" + id + "\"" + ",\"" + sourceAsMap.get("kibana.alert.reason").toString()
//
//										+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.workflow_status").toString()
//
//										+ "\")'" + ">" + "<i class='fas fa-indent' onclick='myaction(this,\"" + id
//										+ "\",\"" + executable + "\", \"" + ipV4 + "\" ,\"" + name + "\" ,\"" + ipHost
//										+ "\",\"" + targetUserName + "\", \""
//										+ (sourceAsMap.get("kibana.alert.rule.severity").toString())
//										+ "\")' style='color: indianred;cursor: pointer;' title='Action' ></i>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<i class='fa fa-solid fa-check' onclick='addtocase(this, \""
//										+ id + "\", \"" + rulename + "\" ,\"" + reason
//										+ "\")' style='color: white; cursor: pointer;' title='Alerts Info'></i></a>");
//
//							} else if (status2 != null && status2.trim().equalsIgnoreCase("closed")) {
//
//								Object actionsObj = sourceAsMap.get("alert.rule.actions");
//
//								String actions = (actionsObj != null) ? actionsObj.toString() : "";
//
//								ob.put("Action", actions);
//							}
//							ob.put("Risk", sourceAsMap.get("kibana.alert.risk_score").toString());
//						}
//
//						System.out.println("Severity: " + sourceAsMap.get("kibana.alert.rule.severity"));
//
//						if (sourceAsMap.containsKey("kibana.alert.risk_score") == false) {
//							String score = "NA";
//
//							String status2 = sourceAsMap.get("kibana.alert.workflow_status").toString();
//							String severity = capitalizeFirstLetter(
//									sourceAsMap.get("kibana.alert.severity").toString());
//							System.out.println("Severity: " + severity);
//							if (status2.equalsIgnoreCase("open")) {
//								ob.put("Action", "<a href='#'onclick='RuleDescription1(\""
//										+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
//										+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
//										+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.risk_score").toString() + "\""
//										+ ",\"" + id + "\"" + ",\"" + sourceAsMap.get("kibana.alert.reason").toString()
//
//										+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.workflow_status").toString()
//
//										+ "\")'" + ">" + "<i class='fas fa-indent' onclick='myaction(this,\"" + id
//										+ "\",\"" + executable + "\", \"" + ipV4 + "\" ,\"" + name + "\" ,\"" + ipHost
//										+ "\",\"" + targetUserName + "\", \""
//										+ (sourceAsMap.get("kibana.alert.rule.severity").toString())
//										+ "\")' style='color: indianred;cursor: pointer;' title='Action' ></i>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<i class='fa fa-solid fa-check' onclick='addtocase(this, \""
//										+ id + "\", \"" + rulename + "\" ,\"" + reason
//										+ "\")' style='color: white; cursor: pointer;' title='Alerts Info'></i></a>");
//							} else if (status2 != null && status2.trim().equalsIgnoreCase("closed")) {
//								Object actionsObj = sourceAsMap.get("alert.rule.actions");
//								String actions = (actionsObj != null) ? actionsObj.toString() : "";
//								ob.put("Action", actions);
//							}
//							ob.put("Risk", "NA");
//						}
//						if (sourceAsMap.containsKey("kibana.alert.status")) {
//							// System.out.println("inside alert status");
//							// System.out.println("status"+sourceAsMap.get("kibana.alert.status").toString());
//							ob.put("status", sourceAsMap.get("kibana.alert.status").toString());
//						} else {
//							ob.put("status", "open");
//						}
//						if (sourceAsMap.containsKey("kibana.alert.workflow_status")) {
//							System.out.println("inside workflow status");
//							System.out.println("status" + sourceAsMap.get("kibana.alert.workflow_status").toString());
//							ob.put("status", sourceAsMap.get("kibana.alert.workflow_status").toString());
//						} else {
//							ob.put("status", "open");
//						}
//						if (sourceAsMap.containsKey("message")) {
//							ob.put("Message", sourceAsMap.get("message").toString().replaceAll("\\s+", " ")
//									.replaceAll("(.{100})", "$1\n"));
//						} else {
//							ob.put("Message", "NA");
//						}
//						arr.put(ob);
//					}
//				}
//			}
//
//			// System.out.println("json allindices finalllll>>>>>>>>>>>>>>" + arr);
//
//		} catch (Exception e) {
//			e.printStackTrace();
//		}
//		ElasticConnectionNew.closeconnection();
//		// System.out.println("viewAllEventListing42 particular alert:" + arr);
//		return arr;
//	}

	private String escapeForJavaScript(String input) {
		if (input == null) {
			return "NA";
		}

		String trimmed = input.trim();
		if (trimmed.isEmpty() || "null".equalsIgnoreCase(trimmed) || "undefined".equalsIgnoreCase(trimmed)) {
			return "NA";
		}

		// Enhanced escaping for JavaScript in HTML attributes
		// We need to escape characters that can break the JavaScript string
		return trimmed.replace("\\", "\\\\") // Escape backslashes first
				.replace("'", "\\'") // Escape single quotes - THIS IS CRITICAL
				.replace("\"", "\\\"") // Escape double quotes
				.replace("\n", "\\n") // Escape newlines
				.replace("\r", "\\r") // Escape carriage returns
				.replace("\t", "\\t") // Escape tabs
				.replace("/", "\\/") // Escape forward slashes
				// Don't escape semicolons and parentheses - they're fine in JavaScript strings
				.replace("<", "&lt;") // Escape HTML
				.replace(">", "&gt;"); // Escape HTML
	}

//	public JSONArray Rulelistingonclick1(String timerange) {
//		System.out.println("timerange222 " + timerange);
//
//		JSONArray arr = new JSONArray();
//
//		ElasticConnectionNew ElasticConnectionNew = new ElasticConnectionNew();
//		try {
//
//			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
//
//			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();
//
//			RangeQueryBuilder rangeQuery = ElasticConnectionNew.createRangeQuery(timerange); // End of the current day
//			
//
//			boolQuery.must(rangeQuery);
//			boolQuery.must(QueryBuilders.matchAllQuery());
//
//			searchSourceBuilder.sort("@timestamp", SortOrder.DESC);
//			searchSourceBuilder.size(400);
//
//			SearchResponse searchResponse = null;
//
//			String[] indices = ElasticConnectionNew.indexExistNames();
//			for (String action : indices) {
//				boolQuery.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));
//				searchSourceBuilder.query(boolQuery);
//				searchResponse = ElasticConnectionNew.searchrequest(searchSourceBuilder, action);
//
//				if (searchResponse != null) {
//					SearchHits hits = searchResponse.getHits();
//
//					for (SearchHit hit : hits.getHits()) {
//
//						JSONObject ob = new JSONObject();
//						String id = hit.getId(); // Get document ID
//						String index1 = hit.getIndex();
//
//						ob.put("Type1",
//								"<a href='#' data-toggle='modal' data-target='#actionTakenModel'onclick='myFunction(\""
//										+ id + "\")'><i class='fa fa-solid fa-expand' title='Logs'></i></a>");
//						Map<String, Object> sourceAsMap = hit.getSourceAsMap();
//						System.out.println("========== RAW JSON FROM ELASTIC ==========");
//						System.out.println(new JSONObject(sourceAsMap).toString(4)); // Pretty printed full JSON
//						System.out.println("===========================================");
//
//						// Extract hostname once
//						String hostname = "NA";
//						Object agentObj = sourceAsMap.get("agent");
//						if (agentObj != null && agentObj instanceof Map) {
//							Map<?, ?> agentMap = (Map<?, ?>) agentObj;
//							Object hostNameObj = agentMap.get("hostname"); // or "name"
//							if (hostNameObj != null) {
//								hostname = hostNameObj.toString();
//							}
//						}
//
//						// Initialize all system fields
//						String hostNameField = "NA";
//						String hostIpField = "NA";
//						String loggerIpField = "NA";
//						String macAddressField = "NA";
//						String osField = "NA";
//						String osVersionField = "NA";
//
//						// Hostname & OS info
//						Object hostObj = sourceAsMap.get("host");
//						if (hostObj != null && hostObj instanceof Map) {
//							Map<?, ?> hostMap = (Map<?, ?>) hostObj;
//
//							if (hostMap.get("name") != null)
//								hostNameField = hostMap.get("name").toString();
//							if (hostMap.get("ip") != null)
//								hostIpField = hostMap.get("ip").toString();
//							if (hostMap.get("mac") != null)
//								macAddressField = hostMap.get("mac").toString();
//
//							// PROPERLY EXTRACT OS INFORMATION - FIXED
//							Object osObj = hostMap.get("os");
//							if (osObj != null && osObj instanceof Map) {
//								Map<?, ?> osMap = (Map<?, ?>) osObj;
//								// Extract specific OS fields and format them properly
//								List<String> osDetails = new ArrayList<>();
//								if (osMap.get("name") != null)
//									osDetails.add("Name: " + osMap.get("name"));
//								if (osMap.get("version") != null)
//									osDetails.add("Version: " + osMap.get("version"));
//								if (osMap.get("build") != null)
//									osDetails.add("Build: " + osMap.get("build"));
//								if (osMap.get("platform") != null)
//									osDetails.add("Platform: " + osMap.get("platform"));
//								if (osMap.get("family") != null)
//									osDetails.add("Family: " + osMap.get("family"));
//								if (osMap.get("type") != null)
//									osDetails.add("Type: " + osMap.get("type"));
//								if (osMap.get("kernel") != null)
//									osDetails.add("Kernel: " + osMap.get("kernel"));
//
//								osField = String.join("; ", osDetails);
//							} else if (osObj != null) {
//								osField = osObj.toString();
//							}
//
//							if (hostMap.get("os_version") != null)
//								osVersionField = hostMap.get("os_version").toString();
//						}
//
//						// Logger IP
//						if (sourceAsMap.get("logger_ip") != null)
//							loggerIpField = sourceAsMap.get("logger_ip").toString();
//
//						// Status
//						String statusField = String.valueOf(sourceAsMap.getOrDefault("status", "NA"));
//
//						// Debug logs
//						System.out.println("DEBUG: hostNameField = " + hostNameField);
//						System.out.println("DEBUG: hostIpField = " + hostIpField);
//						System.out.println("DEBUG: loggerIpField = " + loggerIpField);
//						System.out.println("DEBUG: macAddressField = " + macAddressField);
//						System.out.println("DEBUG: osField = " + osField);
//						System.out.println("DEBUG: osVersionField = " + osVersionField);
//						System.out.println("DEBUG: statusField = " + statusField);
//
//						// Prepare cleaned values for ALL fieldAction calls
//						String cleanId = escapeForJavaScript(id);
//						String cleanLoggerIp = escapeForJavaScript(loggerIpField);
//						String cleanHostName = escapeForJavaScript(hostNameField);
//						String cleanHostIp = escapeForJavaScript(hostIpField);
//						String cleanMacAddress = escapeForJavaScript(macAddressField);
//						String cleanOs = escapeForJavaScript(osField);
//						String cleanOsVersion = escapeForJavaScript(osVersionField);
//						String cleanStatus = escapeForJavaScript(statusField);
//
//						// Convert the complete sourceAsMap to JSON string for the Raw JSON tab - DO
//						// THIS BEFORE THE FIELD LOOP
//						String completeJson = new JSONObject(sourceAsMap).toString();
//						System.out.println("completeJsoncompleteJson " + completeJson);
//						String cleanCompleteJson = Base64.getEncoder().encodeToString(completeJson.getBytes(StandardCharsets.UTF_8));
//
//						// Loop through fields and add fieldAction onclick for each
//						for (Map.Entry<String, Object> entry : sourceAsMap.entrySet()) {
//							String key = entry.getKey();
//							Object rawValue = entry.getValue();
//							String value = rawValue != null ? rawValue.toString() : "NA";
//
//							// Escape field-specific values
//							String cleanKey = escapeForJavaScript(key);
//							String cleanValue = escapeForJavaScript(value);
//
//							// Build the clickable icon with all parameters INCLUDING complete JSON
//							String clickableField = "<a href='#' style='cursor:pointer;color:#007bff;' "
//									+ "onclick=\"fieldAction('" + cleanKey + "', '" + cleanValue + "', '" + cleanId
//									+ "', '" + cleanLoggerIp + "', '" + cleanHostName + "', '" + cleanHostIp + "', '"
//									+ cleanMacAddress + "', '" + cleanOs + "', '" + cleanOsVersion + "', '"
//									+ cleanStatus + "', '" + cleanCompleteJson + "')\">"
//									+ "<i class='fas fa-info-circle'></i></a> " + value;
//
//							ob.put(key, clickableField);
//						}
//						// -----------------------------------------------------------------
//
//						if (sourceAsMap.get("kibana.alert.reason") == null) {
//							ob.put("alertreason", "NA");
//						} else {
//							ob.put("alertreason", sourceAsMap.get("kibana.alert.reason").toString());
//						}
//
//						String isoInstantString = sourceAsMap.get("@timestamp").toString(); // Example ISO Instant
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
//						ob.put("DateTime", indianTimestampString);
//
//						// FIXED: Severity and Rulename section with consistent fieldAction calls
//						if (sourceAsMap.containsKey("kibana.alert.rule.severity")) {
//							String severity = sourceAsMap.get("kibana.alert.rule.severity").toString();
//							String ruleName = sourceAsMap.get("kibana.alert.rule.name").toString();
//
//							// Prepare cleaned values for rulename fieldAction
//							String cleanRuleNameKey = escapeForJavaScript("kibana.alert.rule.name");
//							String cleanRuleNameValue = escapeForJavaScript(ruleName);
//
//							if (severity.equalsIgnoreCase("low")) {
//								ob.put("severity",
//										"<font color='#607d3b;'>" + capitalizeFirstLetter(severity) + "</font>");
//								ob.put("rulename",
//										"<font color='#607d3b' style='cursor:pointer' onclick=\"fieldAction('"
//												+ cleanRuleNameKey + "', '" + cleanRuleNameValue + "', '" + cleanId
//												+ "', '" + cleanLoggerIp + "', '" + cleanHostName + "', '" + cleanHostIp
//												+ "', '" + cleanMacAddress + "', '" + cleanOs + "', '" + cleanOsVersion
//												+ "', '" + cleanStatus + "', '" + cleanCompleteJson + "')\">"
//												+ capitalizeFirstLetter(ruleName) + "</font>");
//							} else if (severity.equalsIgnoreCase("medium")) {
//								ob.put("severity",
//										"<font color='#ffb216'>" + capitalizeFirstLetter(severity) + "</font>");
//								ob.put("rulename",
//										"<font color='#ffb216' style='cursor:pointer' onclick=\"fieldAction('"
//												+ cleanRuleNameKey + "', '" + cleanRuleNameValue + "', '" + cleanId
//												+ "', '" + cleanLoggerIp + "', '" + cleanHostName + "', '" + cleanHostIp
//												+ "', '" + cleanMacAddress + "', '" + cleanOs + "', '" + cleanOsVersion
//												+ "', '" + cleanStatus + "', '" + cleanCompleteJson + "')\">"
//												+ capitalizeFirstLetter(ruleName) + "</font>");
//							} else if (severity.equalsIgnoreCase("high")) {
//								ob.put("severity",
//										"<font color='#f38701;'>" + capitalizeFirstLetter(severity) + "</font>");
//								ob.put("rulename",
//										"<font color='#f38701' style='cursor:pointer' onclick=\"fieldAction('"
//												+ cleanRuleNameKey + "', '" + cleanRuleNameValue + "', '" + cleanId
//												+ "', '" + cleanLoggerIp + "', '" + cleanHostName + "', '" + cleanHostIp
//												+ "', '" + cleanMacAddress + "', '" + cleanOs + "', '" + cleanOsVersion
//												+ "', '" + cleanStatus + "', '" + cleanCompleteJson + "')\">"
//												+ capitalizeFirstLetter(ruleName) + "</font>");
//							} else if (severity.equalsIgnoreCase("critical")) {
//								ob.put("severity",
//										"<font color='#a73333;'>" + capitalizeFirstLetter(severity) + "</font>");
//								ob.put("rulename",
//										"<font color='#a73333' style='cursor:pointer' onclick=\"fieldAction('"
//												+ cleanRuleNameKey + "', '" + cleanRuleNameValue + "', '" + cleanId
//												+ "', '" + cleanLoggerIp + "', '" + cleanHostName + "', '" + cleanHostIp
//												+ "', '" + cleanMacAddress + "', '" + cleanOs + "', '" + cleanOsVersion
//												+ "', '" + cleanStatus + "', '" + cleanCompleteJson + "')\">"
//												+ capitalizeFirstLetter(ruleName) + "</font>");
//							}
//						}
//						ob.put("id", id);
//
//						String executable = "NA";
//						if (sourceAsMap.containsKey("process")) {
//							Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("process");
//							if (objectprocess.containsKey("executable")) {
//								executable = objectprocess.get("executable").toString().replace("\\", "\\\\");
//							}
//						}
//
//						String ipV4 = "";
//						if (sourceAsMap.containsKey("source")) {
//							Map<Object, Object> objectip = (Map<Object, Object>) sourceAsMap.get("source");
//							Object ipObject = objectip.get("ip");
//							if (ipObject != null) {
//								System.out.println("[INFO] NOT NULL []" + ipObject);
//								if (ipObject instanceof JSONArray) {
//									for (Object str : (JSONArray) ipObject) {
//										System.out.println("" + str);
//										InetAddress address = InetAddress.getByName((String) str);
//										if (address instanceof Inet4Address) {
//											ipV4 = (String) str;
//											break;
//										}
//									}
//								} else if (ipObject instanceof String[]) {
//									for (String str : (String[]) ipObject) {
//										System.out.println("" + str);
//										InetAddress address = InetAddress.getByName((String) str);
//										if (address instanceof Inet4Address) {
//											ipV4 = (String) str;
//											break;
//										}
//									}
//								} else if (ipObject instanceof ArrayList) {
//									for (String str : (ArrayList<String>) ipObject) {
//										InetAddress address = InetAddress.getByName((String) str);
//										if (address instanceof Inet4Address) {
//											ipV4 = (String) str;
//											break;
//										}
//									}
//								} else {
//									ipV4 = (String) ipObject;
//								}
//								ob.put("Sourceip", ipV4);
//							} else {
//								if (objectip.containsKey("name")) {
//									ob.put("Sourceip", objectip.get("name"));
//								} else {
//									ob.put("Sourceip", "NA");
//								}
//							}
//						} else {
//							ob.put("Sourceip", "NA");
//						}
//
//						if (sourceAsMap.containsKey("message")) {
//							ob.put("Message", sourceAsMap.get("message"));
//						} else {
//							ob.put("Message", "NA");
//						}
//
//						String ipHost = "";
//						if (sourceAsMap.containsKey("host")) {
//							Map<Object, Object> objectip = (Map<Object, Object>) sourceAsMap.get("host");
//							Object ipObject = objectip.get("ip");
//							if (ipObject != null) {
//								System.out.println("[INFO] NOT NULL []" + ipObject);
//								if (ipObject instanceof JSONArray) {
//									for (Object str : (JSONArray) ipObject) {
//										try {
//											InetAddress address = InetAddress.getByName((String) str);
//											if (address instanceof Inet4Address) {
//												ipHost = address.getHostAddress();
//												break;
//											}
//										} catch (Exception e) {
//											System.out.println("[ERROR] Unable to resolve IP for: " + str);
//										}
//									}
//								} else if (ipObject instanceof String[]) {
//									for (String str : (String[]) ipObject) {
//										try {
//											InetAddress address = InetAddress.getByName(str);
//											if (address instanceof Inet4Address) {
//												ipHost = address.getHostAddress();
//												break;
//											}
//										} catch (Exception e) {
//											System.out.println("[ERROR] Unable to resolve IP for: " + str);
//										}
//									}
//								} else if (ipObject instanceof ArrayList) {
//									for (String str : (ArrayList<String>) ipObject) {
//										try {
//											InetAddress address = InetAddress.getByName(str);
//											if (address instanceof Inet4Address) {
//												ipHost = address.getHostAddress();
//												break;
//											}
//										} catch (Exception e) {
//											System.out.println("[ERROR] Unable to resolve IP for: " + str);
//										}
//									}
//								} else {
//									try {
//										InetAddress address = InetAddress.getByName((String) ipObject);
//										if (address instanceof Inet4Address) {
//											ipHost = address.getHostAddress();
//										}
//									} catch (Exception e) {
//										System.out.println("[ERROR] Unable to resolve IP for: " + ipObject);
//									}
//								}
//
//								if (ipHost != null && !ipHost.isEmpty()) {
//									ob.put("Hostip", ipHost);
//									ob.put("FullHostip", ipHost);
//								} else {
//									ob.put("Hostip", "NA");
//									ob.put("FullHostip", "NA");
//								}
//							} else {
//								if (objectip.containsKey("name")) {
//									try {
//										InetAddress address = InetAddress.getByName((String) objectip.get("name"));
//										ipHost = address.getHostAddress();
//										String encryptedIp = Base64.getEncoder().encodeToString(ipHost.getBytes());
//										ob.put("Hostip", encryptedIp);
//										ob.put("FullHostip", ipHost);
//									} catch (Exception e) {
//										ob.put("Hostip", "NA");
//										ob.put("FullHostip", "NA");
//										System.out.println(
//												"[ERROR] Unable to resolve IP for host name: " + objectip.get("name"));
//									}
//								} else {
//									ob.put("Hostip", "NA");
//									ob.put("FullHostip", "NA");
//								}
//							}
//						} else {
//							ob.put("Hostip", "NA");
//							ob.put("FullHostip", "NA");
//						}
//
//						String name = "NA";
//						if (sourceAsMap.containsKey("user")) {
//							Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("user");
//							if (objectprocess.containsKey("name")) {
//								name = objectprocess.get("name").toString();
//								System.out.println("name:::" + name);
//							}
//						}
//
//						String rulename = sourceAsMap.get("kibana.alert.rule.name").toString();
//						if (sourceAsMap.containsKey("rule")) {
//							Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("rule");
//							if (objectprocess.containsKey("name")) {
//								rulename = objectprocess.get("name").toString();
//							} else {
//								rulename = "NA";
//							}
//						}
//
//						String reason = sourceAsMap.get("kibana.alert.reason").toString();
//						if (sourceAsMap.containsKey("reason")) {
//							Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("reason");
//							if (objectprocess.containsKey("name")) {
//								reason = objectprocess.get("name").toString();
//								System.out.println("name:::" + rulename);
//							} else {
//								reason = "NA";
//							}
//						}
//
//						String targetUserName = "NA";
//						if (sourceAsMap.containsKey("winlog") && sourceAsMap.get("winlog") instanceof Map) {
//							Map<Object, Object> winlogMap = (Map<Object, Object>) sourceAsMap.get("winlog");
//							if (winlogMap.containsKey("event_data") && winlogMap.get("event_data") instanceof Map) {
//								Map<Object, Object> eventDataMap = (Map<Object, Object>) winlogMap.get("event_data");
//								if (eventDataMap.containsKey("TargetUserName")) {
//									targetUserName = eventDataMap.get("TargetUserName").toString();
//								}
//							}
//						}
//
//						if (targetUserName != null) {
//							System.out.println("TargetUserName: " + targetUserName);
//						} else {
//							targetUserName = "NA";
//						}
//
//						// Action buttons section
//						if (sourceAsMap.containsKey("kibana.alert.risk_score")) {
//							String status2 = sourceAsMap.get("kibana.alert.workflow_status").toString();
//							if (status2.equalsIgnoreCase("open")) {
//								// Prepare cleaned values for action buttons
//								String cleanActionRuleName = escapeForJavaScript(
//										sourceAsMap.get("kibana.alert.rule.name").toString());
//								String cleanActionSeverity = escapeForJavaScript(
//										capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString()));
//								String cleanActionRiskScore = escapeForJavaScript(
//										sourceAsMap.get("kibana.alert.risk_score").toString());
//								String cleanActionReason = escapeForJavaScript(
//										sourceAsMap.get("kibana.alert.reason").toString());
//								String cleanActionWorkflowStatus = escapeForJavaScript(
//										sourceAsMap.get("kibana.alert.workflow_status").toString());
//								String cleanActionExecutable = escapeForJavaScript(executable);
//								String cleanActionIpV4 = escapeForJavaScript(ipV4);
//								String cleanActionName = escapeForJavaScript(name);
//								String cleanActionIpHost = escapeForJavaScript(ipHost);
//								String cleanActionTargetUserName = escapeForJavaScript(targetUserName);
//								String cleanActionRuleSeverity = escapeForJavaScript(
//										sourceAsMap.get("kibana.alert.rule.severity").toString());
//								String cleanActionRulename = escapeForJavaScript(rulename);
//								String cleanActionReason2 = escapeForJavaScript(reason);
//
//								ob.put("Action", "<a href='#' onclick=\"RuleDescription1('" + cleanActionRuleName
//										+ "','" + cleanActionSeverity + "','" + cleanActionRiskScore + "','" + cleanId
//										+ "','" + cleanActionReason + "','" + cleanActionWorkflowStatus + "')\">"
//										+ "<i class='fas fa-indent' onclick=\"myaction(this,'" + cleanId + "','"
//										+ cleanActionExecutable + "','" + cleanActionIpV4 + "','" + cleanActionName
//										+ "','" + cleanActionIpHost + "','" + cleanActionTargetUserName + "','"
//										+ cleanActionRuleSeverity
//										+ "')\" style='color: indianred;cursor: pointer;' title='Action' ></i>"
//										+ "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;"
//										+ "<i class='fa fa-solid fa-check' onclick=\"addtocase(this,'" + cleanId + "','"
//										+ cleanActionRulename + "','" + cleanActionReason2
//										+ "')\" style='color: white; cursor: pointer;' title='Alerts Info'></i></a>");
//							} else if (status2 != null && status2.trim().equalsIgnoreCase("closed")) {
//								Object actionsObj = sourceAsMap.get("alert.rule.actions");
//								String actions = (actionsObj != null) ? actionsObj.toString() : "";
//								ob.put("Action", actions);
//							}
//							ob.put("Risk", sourceAsMap.get("kibana.alert.risk_score").toString());
//						}
//
//						System.out.println("Severity: " + sourceAsMap.get("kibana.alert.rule.severity"));
//
//						if (!sourceAsMap.containsKey("kibana.alert.risk_score")) {
//							String status2 = sourceAsMap.get("kibana.alert.workflow_status").toString();
//							String severity = capitalizeFirstLetter(
//									sourceAsMap.get("kibana.alert.severity").toString());
//							System.out.println("Severity: " + severity);
//							if (status2.equalsIgnoreCase("open")) {
//								// Use the same cleaned values as above
//								String cleanActionRuleName = escapeForJavaScript(
//										sourceAsMap.get("kibana.alert.rule.name").toString());
//								String cleanActionSeverity = escapeForJavaScript(
//										capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString()));
//								String cleanActionRiskScore = "NA";
//								String cleanActionReason = escapeForJavaScript(
//										sourceAsMap.get("kibana.alert.reason").toString());
//								String cleanActionWorkflowStatus = escapeForJavaScript(
//										sourceAsMap.get("kibana.alert.workflow_status").toString());
//								String cleanActionExecutable = escapeForJavaScript(executable);
//								String cleanActionIpV4 = escapeForJavaScript(ipV4);
//								String cleanActionName = escapeForJavaScript(name);
//								String cleanActionIpHost = escapeForJavaScript(ipHost);
//								String cleanActionTargetUserName = escapeForJavaScript(targetUserName);
//								String cleanActionRuleSeverity = escapeForJavaScript(
//										sourceAsMap.get("kibana.alert.rule.severity").toString());
//								String cleanActionRulename = escapeForJavaScript(rulename);
//								String cleanActionReason2 = escapeForJavaScript(reason);
//
//								ob.put("Action", "<a href='#' onclick=\"RuleDescription1('" + cleanActionRuleName
//										+ "','" + cleanActionSeverity + "','" + cleanActionRiskScore + "','" + cleanId
//										+ "','" + cleanActionReason + "','" + cleanActionWorkflowStatus + "')\">"
//										+ "<i class='fas fa-indent' onclick=\"myaction(this,'" + cleanId + "','"
//										+ cleanActionExecutable + "','" + cleanActionIpV4 + "','" + cleanActionName
//										+ "','" + cleanActionIpHost + "','" + cleanActionTargetUserName + "','"
//										+ cleanActionRuleSeverity
//										+ "')\" style='color: indianred;cursor: pointer;' title='Action' ></i>"
//										+ "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;"
//										+ "<i class='fa fa-solid fa-check' onclick=\"addtocase(this,'" + cleanId + "','"
//										+ cleanActionRulename + "','" + cleanActionReason2
//										+ "')\" style='color: white; cursor: pointer;' title='Alerts Info'></i></a>");
//							} else if (status2 != null && status2.trim().equalsIgnoreCase("closed")) {
//								Object actionsObj = sourceAsMap.get("alert.rule.actions");
//								String actions = (actionsObj != null) ? actionsObj.toString() : "";
//								ob.put("Action", actions);
//							}
//							ob.put("Risk", "NA");
//						}
//						if (sourceAsMap.containsKey("kibana.alert.status")) {
//							ob.put("status", sourceAsMap.get("kibana.alert.status").toString());
//						} else {
//							ob.put("status", "open");
//						}
//						if (sourceAsMap.containsKey("kibana.alert.workflow_status")) {
//							System.out.println("inside workflow status");
//							System.out.println("status" + sourceAsMap.get("kibana.alert.workflow_status").toString());
//							ob.put("status", sourceAsMap.get("kibana.alert.workflow_status").toString());
//						} else {
//							ob.put("status", "open");
//						}
//						if (sourceAsMap.containsKey("message")) {
//							ob.put("Message", sourceAsMap.get("message").toString().replaceAll("\\s+", " ")
//									.replaceAll("(.{100})", "$1\n"));
//						} else {
//							ob.put("Message", "NA");
//						}
//						arr.put(ob);
//					}
//				}
//			}
//
//		} catch (Exception e) {
//			e.printStackTrace();
//		}
//		ElasticConnectionNew.closeconnection();
//		return arr;
//	}

	// Add this helper method to your class
//	private String escapeForJavaScript(String input) {
//		if (input == null || "NA".equals(input)) {
//			return "NA";
//		}
//
//		// Replace all problematic characters
//		return input.replace("\\", "\\\\").replace("'", "\\'").replace("\"", "\\\"").replace("\n", "\\n")
//				.replace("\r", "\\r").replace("\t", "\\t").replace("\b", "\\b").replace("\f", "\\f").replace("/", "\\/")
//				.replace("<", "&lt;").replace(">", "&gt;");
//	}

	public JSONArray RulelistingAlerts1(String severity, String timerange) {

		JSONArray arr = new JSONArray();
		ElasticConnectionNew ElasticConnectionNew = new ElasticConnectionNew();

		try {

			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();

			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();

			RangeQueryBuilder rangeQuery = ElasticConnectionNew.createRangeQuery(timerange); // End of the current day

			boolQuery.must(rangeQuery);

			boolQuery.must(QueryBuilders.matchAllQuery());

			searchSourceBuilder.sort("@timestamp", SortOrder.DESC);
			searchSourceBuilder.size(400);

			SearchResponse searchResponse = null;
//		
			String[] indices = ElasticConnectionNew.indexExistNames();
			String indexname = "";

			for (String action : indices) {
				indexname = action;

				if (indexname.equalsIgnoreCase(AppData.ALERT_INDEX)) {
					if (severity.equalsIgnoreCase("all")) {
						boolQuery.must(QueryBuilders.matchAllQuery());

					} else {
						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.severity", severity);
						boolQuery.must(termsQuery2);

					}

					boolQuery.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));
					// searchSourceBuilder.query(boolQuery);

				} else {
					if (severity.equalsIgnoreCase("all")) {
						boolQuery.must(QueryBuilders.matchAllQuery());
//						searchSourceBuilder.query(boolQuery);

					} else {
						TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.workflow_status",
								severity);
						boolQuery.must(termsQuery2);
//						searchSourceBuilder.query(boolQuery);
					}

				}
				searchSourceBuilder.query(boolQuery);
				searchResponse = ElasticConnectionNew.searchrequest(searchSourceBuilder, action);

				if (searchResponse != null) {
					SearchHits hits = searchResponse.getHits();

					for (SearchHit hit : hits.getHits()) {

						JSONObject ob = new JSONObject();
						String id = hit.getId(); // Get document ID
						String index1 = hit.getIndex();
						// ob.put("type1", "<i class='fa fa-solid fa-expand'></i>");

						ob.put("Type1",
								"<a href='#' data-toggle='modal' data-target='#actionTakenModel'onclick='myFunction(\""
										+ id + "\")'><i class='fa fa-solid fa-expand' title='Logs'></i></a>");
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
										"<font color='#607d3b' style='cursor:pointer' onclick='fieldAction(\""
												+ "kibana.alert.rule.name" + "\", \""
												+ sourceAsMap
														.get("kibana.alert.rule.name").toString().replace("\"", "\\\"")
												+ "\", \"" + id + "\", \""
												+ (sourceAsMap.get("logger_ip") != null ? sourceAsMap.get("logger_ip")
														: "NA")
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
										"<font color='#ffb216' style='cursor:pointer' onclick='fieldAction(\""
												+ "kibana.alert.rule.name" + "\", \""
												+ sourceAsMap
														.get("kibana.alert.rule.name").toString().replace("\"", "\\\"")
												+ "\", \"" + id + "\", \""
												+ (sourceAsMap.get("logger_ip") != null ? sourceAsMap.get("logger_ip")
														: "NA")
												+ "\")'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.name").toString())
												+ "</font>");
							} else if (sourceAsMap.get("kibana.alert.rule.severity").toString()
									.equalsIgnoreCase("high")) {
								ob.put("severity",
										"<font color='#f38701;'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.severity").toString())
												+ "</font>");
								ob.put("rulename",
										"<font color='#f38701' style='cursor:pointer' onclick='fieldAction(\""
												+ "kibana.alert.rule.name" + "\", \""
												+ sourceAsMap
														.get("kibana.alert.rule.name").toString().replace("\"", "\\\"")
												+ "\", \"" + id + "\", \""
												+ (sourceAsMap.get("logger_ip") != null ? sourceAsMap.get("logger_ip")
														: "NA")
												+ "\")'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.name").toString())
												+ "</font>");
							} else if (sourceAsMap.get("kibana.alert.rule.severity").toString()
									.equalsIgnoreCase("critical")) {
								ob.put("severity",
										"<font color='#a73333;'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.severity").toString())
												+ "</font>");
								ob.put("rulename",
										"<font color='#a73333' style='cursor:pointer' onclick='fieldAction(\""
												+ "kibana.alert.rule.name" + "\", \""
												+ sourceAsMap
														.get("kibana.alert.rule.name").toString().replace("\"", "\\\"")
												+ "\", \"" + id + "\", \""
												+ (sourceAsMap.get("logger_ip") != null ? sourceAsMap.get("logger_ip")
														: "NA")
												+ "\")'>"
												+ capitalizeFirstLetter(
														sourceAsMap.get("kibana.alert.rule.name").toString())
												+ "</font>");
							}
						}
						ob.put("id", id);

						String executable = null;
//					if(indexname.equalsIgnoreCase(AppData.ALERT_INDEX))
//					{
						if (sourceAsMap.containsKey("process")) {

							// executable = executable.replace("\\", "\\\\");
							Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("process");
							if (objectprocess.containsKey("executable")) {
								// Object executeObject = objectprocess.get("executable");

								executable = objectprocess.get("executable").toString().replace("\\", "\\\\");
								// System.out.println("executable:::"+executable);
//								ob.put("Path", executable);

							}
						} else {
							executable = "NA";
//							ob.put("Path", "NA");

						}

						String ipV4 = "";
						if (sourceAsMap.containsKey("source")) {
							Map<Object, Object> objectip = (Map<Object, Object>) sourceAsMap.get("source");

							Object ipObject = objectip.get("ip");
							// String ipV4 = "NA";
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

//						if (sourceAsMap.containsKey("host")) {
//							Map<Object, Object> objectip = (Map<Object, Object>) sourceAsMap.get("host");
//
//							Object ipObject = objectip.get("ip");
//							// String ipV4 = "NA";
//							if (ipObject != null) {
//								System.out.println("[INFO] NOT NULL []" + ipObject);
//								if (ipObject instanceof JSONArray) {
//
//									System.out.println("[INFO] String []" + ipObject);
//
//									for (Object str : (JSONArray) ipObject) {
//										System.out.println("" + str);
//
//										InetAddress address = InetAddress.getByName((String) str);
//
//										if (address instanceof Inet4Address) {
//											ipHost = (String) str;
//											// your IP is IPv4
//										} else if (address instanceof Inet6Address) {
//											// ipv6 = (String) str;
//											// your IP is IPv6
//										}
//
//									}
//								} else if (ipObject instanceof String[]) {
//
//									System.out.println("--->" + ipObject);
//									for (String str : (String[]) ipObject) {
//										System.out.println("" + str);
//
//										InetAddress address = InetAddress.getByName((String) str);
//
//										if (address instanceof Inet4Address) {
//											ipHost = (String) str;
//											// your IP is IPv4
//										} else if (address instanceof Inet6Address) {
//											// ipv6 = (String) str;
//											// your IP is IPv6
//										}
//									}
//								} else if (ipObject instanceof ArrayList) {
//
//									for (String str : (ArrayList<String>) ipObject) {
//										System.out.println("" + str);
//										InetAddress address = InetAddress.getByName((String) str);
//										if (address instanceof Inet4Address) {
//											ipHost = (String) str;
//											// your IP is IPv4
//										} else if (address instanceof Inet6Address) {
//											// ipv6 = (String) str;
//											// your IP is IPv6
//										}
//
//									}
//
//								} else {
//
//									ipHost = (String) ipObject;
//								}
//
//								ob.put("Hostip", ipHost);
//							} else {
//
//								if (objectip.containsKey("name")) {
//
//									ob.put("Hostip", objectip.get("name"));
//								} else {
//									ob.put("Hostip", "NA");
//								}
//								System.out.println("[INFO] String []" + ob);
//
//							}
//
//						} else {
//							ob.put("Hostip", "NA");
//						}
//						

						// ob.put("Message", sourceAsMap.get("message"));
						if (sourceAsMap.containsKey("message")) {
							ob.put("Message", sourceAsMap.get("message"));
						} else {
							ob.put("Message", "NA");
						}

						String name = null;
						if (sourceAsMap.containsKey("user")) {

							// String name;
							Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("user");
							if (objectprocess.containsKey("name")) {
								// Object executeObject = objectprocess.get("name");

								name = objectprocess.get("name").toString();
								// System.out.println("name:::"+name);
								// ob.put("User", name);

							}
						} else {
							name = "NA";
							// ob.put("User", "NA");

						}

						String rulename = sourceAsMap.get("kibana.alert.rule.name").toString();
						if (sourceAsMap.containsKey("rule")) {
							Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("rule");
							if (objectprocess.containsKey("name")) {
								// Object executeObject = objectprocess.get("name");

								rulename = objectprocess.get("name").toString();
								// System.out.println("name:::"+rulename);
								// ob.put("User", name);

							} else {
								rulename = "NA";
								// ob.put("User", "NA");

							}

						}

						String reason = sourceAsMap.get("kibana.alert.reason").toString();

						if (sourceAsMap.containsKey("reason")) {
							Map<Object, Object> objectprocess = (Map<Object, Object>) sourceAsMap.get("reason");
							if (objectprocess.containsKey("name")) {
								// Object executeObject = objectprocess.get("name");

								reason = objectprocess.get("name").toString();
								// System.out.println("name:::"+rulename);
								// ob.put("User", name);

							} else {
								reason = "NA";
								// ob.put("User", "NA");

							}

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

						if (sourceAsMap.containsKey("kibana.alert.risk_score")) {
							String status2 = sourceAsMap.get("kibana.alert.workflow_status").toString();
							if (status2.equalsIgnoreCase("open")) {

								ob.put("Action", "<a href='#'onclick='RuleDescription1(\""
										+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
										+ capitalizeFirstLetter(sourceAsMap.get("kibana.alert.severity").toString())
										+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.risk_score").toString() + "\""
										+ ",\"" + id + "\"" + ",\"" + sourceAsMap.get("kibana.alert.reason").toString()

										+ "\"" + ",\"" + sourceAsMap.get("kibana.alert.workflow_status").toString()
										+ "\")'" + ">" + "<i class='fas fa-indent' onclick='myaction(this,\"" + id
										+ "\",\"" + executable + "\", \"" + ipV4 + "\" ,\"" + name + "\" ,\"" + ipHost

										+ "\" ,\"" + targetUserName
										+ "\")' style='color: indianred;cursor: pointer;' title='Action' ></i>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<i class='fa fa-solid fa-check' onclick='addtocase(this, \""
										+ id + "\", \"" + rulename + "\" ,\"" + reason
										+ "\")' style='color: white; cursor: pointer;' title='Alerts Info'></i></a>");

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
							if (status2.equalsIgnoreCase("open")) {
								ob.put("Action", "<a href='#'onclick='RuleDescription1(\""
										+ sourceAsMap.get("kibana.alert.rule.name").toString() + "\",\""
										+ capitalizeFirstLetter(
												sourceAsMap.get("kibana.alert.rule.severity").toString())
										+ "\"" + ",\"" + score + "\"" + ",\"" + id + "\"" + ",\""
										+ sourceAsMap.get("kibana.alert.reason").toString() + "\"" + ",\""
										+ sourceAsMap.get("kibana.alert.workflow_status").toString() + "\")'" + ">"
										+ "<i class='fas fa-indent' onclick='myaction(this,\"" + id + "\",\""
										+ executable + "\", \"" + ipV4 + "\" ,\"" + name + "\" ,\"" + ipHost + "\",\""
										+ targetUserName
										+ "\")' style='color: indianred;cursor: pointer;' title='Action' ></i>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<i class='fa fa-solid fa-check' onclick='addtocase(this, \""
										+ id + "\", \"" + rulename + "\" ,\"" + reason
										+ "\")' style='color: white; cursor: pointer;' title='Alerts Info'></i></a>");
							} else if (status2 != null && status2.trim().equalsIgnoreCase("closed")) {
								Object actionsObj = sourceAsMap.get("alert.rule.actions");

								String actions = (actionsObj != null) ? actionsObj.toString() : "";

								ob.put("Action", actions);
							}
							ob.put("Risk", "NA");
						}

//					if (sourceAsMap.containsKey("ip_ADDRESS")) {
//
//						ob.put("Hostip", sourceAsMap.get("ip_ADDRESS").toString());
//					} else if (sourceAsMap.containsKey("sourceip")) {
//						ob.put("Hostip", sourceAsMap.get("sourceip").toString());
//					} else {
//
////						System.out.println("source" + sourceAsMap);
//
//						if (sourceAsMap.get("host") == null) {
//							ob.put("Hostip", "NA");
//						} else {
//
//							Map<Object, Object> host = (Map<Object, Object>) sourceAsMap.get("host");
//							String hostname = host.get("name").toString();
//
//							ob.put("Hostip", hostname);
//						}
//
//					}

						if (sourceAsMap.containsKey("kibana.alert.status")) {

							// System.out.println("inside alert status");
//					           System.out.println("status"+sourceAsMap.get("kibana.alert.status").toString());
							ob.put("status", sourceAsMap.get("kibana.alert.status").toString());
						} else {

							ob.put("status", "Open");
						}
						if (sourceAsMap.containsKey("kibana.alert.workflow_status")) {
							// System.out.println("inside workflow status");
							// System.out.println("status" +
							// sourceAsMap.get("kibana.alert.workflow_status").toString());
							ob.put("status", sourceAsMap.get("kibana.alert.workflow_status").toString());
						} else {
							ob.put("status", "Open");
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

			// System.out.println("json allindices finalllll>>>>>>>>>>>>>>" + arr);

		} catch (Exception e) {
			e.printStackTrace();
		}
		ElasticConnectionNew.closeconnection();
		// System.out.println("viewAllEventListing42 particular alert:" + arr);
		return arr;
	}
	
	
	//========================================================================================================
		 public String getProcessDetailsById(String documentId) {
		        JSONObject responseJson = new JSONObject();
		        JSONArray processTree = new JSONArray();

		        try {
		           // logger.info("Fetching process tree for document ID: {}", documentId);

		            String[] existIndex = ElasticConnection.indexExistNames();

		            // === Step 1: Get the initial process details by _id ===
		            JSONObject currentProcess = fetchProcessByDocumentId(documentId, existIndex);
		            if (currentProcess == null) {
		                responseJson.put("error", "No document found with id: " + documentId);
		                return responseJson.toString();
		            }

		            processTree.put(currentProcess);

		            // === Step 2: Traverse the parent processes until we hit the root ===
		            String parentEntityId = currentProcess.optString("process_parent_entity_id");

		            while (parentEntityId != null && !parentEntityId.equalsIgnoreCase("{00000000-0000-0000-0000-000000000000}")) {
		                JSONObject parentProcess = fetchProcessByEntityId(parentEntityId, "win*");

		                if (parentProcess == null) {
		                 //   logger.warn("No parent process found for entity_id: {}", parentEntityId);
		                    break;
		                }

		                processTree.put(parentProcess);

		                // Move to next parent
		                parentEntityId = parentProcess.optString("process_parent_entity_id");
		            }

		            responseJson.put("process_tree", processTree);
		            responseJson.put("tree_depth", processTree.length());
		            responseJson.put("start_document_id", documentId);

		        } catch (Exception e) {
		            //logger.error("Error building process tree for ID: {}", documentId, e);
		            responseJson.put("error", e.getMessage());
		        } finally {
		            ElasticConnection.closeconnection();
		        }

		        return responseJson.toString();
		    }


		    
		 // Fetch by Elasticsearch _id (first step)
		    private JSONObject fetchProcessByDocumentId(String documentId, String[] indices) {
		        try {
		            SearchSourceBuilder sourceBuilder = new SearchSourceBuilder()
		                .query(QueryBuilders.matchQuery("_id", documentId))
		                .size(1);

		            SearchResponse response = ElasticConnection.searchrequest(sourceBuilder, indices);

		            if (response.getHits().getHits().length > 0) {
		                SearchHit hit = response.getHits().getAt(0);
		                return extractProcessFields(hit.getSourceAsMap(), documentId);
		            }
		        } catch (Exception e) {
		           // logger.error("Error fetching process by document ID: {}", documentId, e);
		        }
		        return null;
		    }

		    // Fetch by process.entity_id (loop step)
		    private JSONObject fetchProcessByEntityId(String entityId, String indexPattern) {
		        try {
		            SearchSourceBuilder sourceBuilder = new SearchSourceBuilder()
		                .query(QueryBuilders.matchQuery("process.entity_id", entityId))
		                .size(1);

		            SearchRequest request = new SearchRequest(indexPattern);
		            request.source(sourceBuilder);

		            SearchResponse response = ElasticConnection.searchrequest(sourceBuilder, new String[]{indexPattern});

		            if (response.getHits().getHits().length > 0) {
		                SearchHit hit = response.getHits().getAt(0);
		                return extractProcessFields(hit.getSourceAsMap(), hit.getId());
		            }
		        } catch (Exception e) {
		          //  logger.error("Error fetching process by entity ID: {}", entityId, e);
		        }
		        return null;
		    }

		    
		    private JSONObject extractProcessFields(Map<String, Object> sourceMap, String documentId) {
		        JSONObject json = new JSONObject();

		        try {
		        json.put("document_id", documentId);
		        json.put("process_name", extractField(sourceMap, "process.name"));
		        json.put("process_entity_id", extractField(sourceMap, "process.entity_id"));
		        json.put("process_parent_entity_id", extractField(sourceMap, "process.parent.entity_id"));
		        json.put("process_executable", extractField(sourceMap, "process.executable"));
		        json.put("command_line", extractField(sourceMap, "process.command_line"));
		        json.put("working_directory", extractField(sourceMap, "process.working_directory"));
		        
		        json.put("parentPid", extractField(sourceMap, "process.parent.pid"));
		        
		        if(extractField(sourceMap, "host.ip")!= null && extractField(sourceMap, "host.ip") !=""  ) {
		        	json.put("Host.ip", extractField(sourceMap, "host.ip"));
		        } else {
		        	json.put("Host.ip", extractField(sourceMap, "logger_ip"));
		        }
		        
		        if(extractField(sourceMap, "user.name")!= null && extractField(sourceMap, "user.name") !=""  ) {
		        	json.put("user", extractField(sourceMap, "user.name"));
		        } else {
		        	json.put("user", extractField(sourceMap, "winlog.user.name"));
		        }
		        
		        if(extractField(sourceMap, "kibana.alert.severity")!= null && extractField(sourceMap, "kibana.alert.severity") !=""  ) {
		        	json.put("kibana.alert.severity", extractField(sourceMap, "kibana.alert.severity"));
		        } else {
		        	json.put("kibana.alert.severity", extractField(sourceMap, "kibana.alert.rule.severity"));
		        }
		        
//		        json.put("kibana.alert.severity", extractField(sourceMap, "kibana.alert.severity"));
		        json.put("kibana.alert.reason", extractField(sourceMap, "kibana.alert.reason"));
		        
		        java.text.SimpleDateFormat utcFormat = new java.text.SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'");
		        utcFormat.setTimeZone(TimeZone.getTimeZone("UTC"));
		        java.text.SimpleDateFormat localFormat = new java.text.SimpleDateFormat("yyyy-MM-dd HH:mm:ss.SSS");
		        localFormat.setTimeZone(TimeZone.getTimeZone("Asia/Kolkata"));
//		        java.text.SimpleDateFormat dateOnlyFormat = new java.text.SimpleDateFormat("yyyy-MM-dd");
		        
		        String timestampStr = extractField(sourceMap, "@timestamp");
	         java.util.Date parentDateFull = null;
	         String parentDateOnly = null;
	         if (!"null".equals(timestampStr)) {
	             try {
	                 parentDateFull = utcFormat.parse(timestampStr);
//	                 parentDateOnly = dateOnlyFormat.format(parentDateFull);
	                 String formattedTimestamp = localFormat.format(parentDateFull);
	                 json.put("timestamp", formattedTimestamp);
	             } catch (Exception e) {
	                 e.printStackTrace();
	             }
	         }

	         json.put("rule", extractField(sourceMap, "kibana.alert.rule.name"));
	        
		        } catch (Exception e) {
					System.out.println("excepp in fields extract");
					e.printStackTrace();
				}
		        return json;
		        
		    }

	//Helper method to extract field values from nested maps
	private String extractField(Map<String, Object> sourceMap, String fieldPath) {
	try {
	String[] fields = fieldPath.split("\\.");
	Map<String, Object> currentMap = sourceMap;

	for (int i = 0; i < fields.length - 1; i++) {
	 Object value = currentMap.get(fields[i]);
	 if (value instanceof Map) {
	     currentMap = (Map<String, Object>) value;
	 } else if (value instanceof List) {
	     List<?> list = (List<?>) value;
	     if (!list.isEmpty() && list.get(0) instanceof Map) {
	         currentMap = (Map<String, Object>) list.get(0);
	     } else {
	         return list.isEmpty() ? "" : String.valueOf(list.get(0));
	     }
	 } else {
	     return value != null ? String.valueOf(value) : "";
	 }
	}

	Object finalValue = currentMap.get(fields[fields.length - 1]);
	if (finalValue instanceof List) {
	 List<?> list = (List<?>) finalValue;
	 return list.isEmpty() ? "" : String.valueOf(list.get(0));
	}
	return finalValue != null ? String.valueOf(finalValue) : "";

	} catch (Exception e) {
	return "";
	}
	}

}