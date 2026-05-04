package ElasticSearch;



import org.apache.http.HttpHost;
import org.apache.http.auth.AuthScope;
import org.apache.http.auth.UsernamePasswordCredentials;
import org.apache.http.impl.client.BasicCredentialsProvider;
import org.elasticsearch.action.search.SearchRequest;
import org.elasticsearch.action.search.SearchResponse;
import org.elasticsearch.client.RequestOptions;
import org.elasticsearch.client.RestClient;
import org.elasticsearch.client.RestClientBuilder;
import org.elasticsearch.client.RestHighLevelClient;
import org.elasticsearch.index.query.BoolQueryBuilder;
import org.elasticsearch.index.query.QueryBuilders;
import org.elasticsearch.index.query.RangeQueryBuilder;
import org.elasticsearch.index.query.TermsQueryBuilder;
import org.elasticsearch.search.aggregations.AggregationBuilders;
import org.elasticsearch.search.builder.SearchSourceBuilder;
import org.json.JSONArray;
import org.json.JSONObject;
import org.elasticsearch.search.aggregations.bucket.histogram.DateHistogramAggregationBuilder;
import org.elasticsearch.search.aggregations.bucket.histogram.DateHistogramInterval;
import org.elasticsearch.search.aggregations.bucket.histogram.Histogram;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.Inet4Address;
import java.net.Inet6Address;
import java.net.InetAddress;
import java.net.ProtocolException;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.text.SimpleDateFormat;
import java.time.Instant;
import java.time.LocalDate;
import java.time.OffsetDateTime;
import java.time.ZoneId;
import java.time.ZonedDateTime;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.Date;
import java.util.List;

import org.apache.http.auth.AuthScope;
import org.apache.http.auth.UsernamePasswordCredentials;
import org.apache.http.impl.client.BasicCredentialsProvider;
import org.elasticsearch.client.indices.GetIndexRequest;
import org.elasticsearch.client.indices.GetIndexResponse;
import org.elasticsearch.action.DocWriteResponse;
import org.elasticsearch.action.index.IndexRequest;
import org.elasticsearch.action.index.IndexResponse;
import org.elasticsearch.action.search.*;
import org.elasticsearch.client.*;
import org.elasticsearch.core.TimeValue;
import org.elasticsearch.index.query.BoolQueryBuilder;
import org.elasticsearch.index.query.QueryBuilders;
import org.elasticsearch.index.query.RangeQueryBuilder;
import org.elasticsearch.search.SearchHit;
import org.elasticsearch.search.SearchHits;
import org.elasticsearch.search.aggregations.AggregationBuilders;
import org.elasticsearch.search.aggregations.bucket.histogram.DateHistogramAggregationBuilder;
import org.elasticsearch.search.aggregations.bucket.histogram.DateHistogramInterval;
import org.elasticsearch.search.aggregations.bucket.histogram.Histogram;
import org.elasticsearch.search.builder.SearchSourceBuilder;
import org.elasticsearch.search.sort.SortBuilders;
import org.elasticsearch.search.sort.SortOrder;
import org.json.JSONArray;
import org.json.JSONObject;

import com.fasterxml.jackson.databind.ObjectMapper;

import ATM.AppData;
import ATM.DeviceType;

import java.io.IOException;
import java.text.SimpleDateFormat;
import java.time.Instant;
import java.time.ZoneId;
import java.time.ZonedDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.Date;
import java.util.HashMap;
import java.util.Iterator;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.logging.Logger;

public class AllEventCollector {

	private static final Logger logger = Logger.getLogger(AllEventCollector.class.getName());

	ElasticConnection ElasticConnection = new ElasticConnection();

	public JSONArray viewAllEventListing4() {
		JSONArray arr = new JSONArray();
		List<String> hostnames = DeviceType.list;
		for (String host : hostnames) {
			try {
				// Create a search request to retrieve events
				SearchRequest searchRequest = new SearchRequest();

				// Use wildcard to match all indices

				// String indexPattern =
				// "apm-*-transaction*,auditbeat-*,endgame-*,filebeat-*,logs-*,packetbeat-*,traces-apm*,winlogbeat-*,-*elastic-cloud-logs-*";

				// Create a search source builder
				SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();

				BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();

				// Add a "must" clause to match the host using a wildcard pattern on all fields
				boolQuery.must(QueryBuilders.queryStringQuery("*" + host + "*").defaultField("*"));

				// Apply the RangeQueryBuilder to filter by timestamp within a specified date
				// range
				RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");
				boolQuery.must(rangeQuery);

				searchSourceBuilder.query(boolQuery);

				searchSourceBuilder.sort("@timestamp", SortOrder.DESC);
				searchSourceBuilder.size(200);
				searchRequest.source(searchSourceBuilder);

				// Execute the search request
				SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder);
				SearchHits hits = searchResponse.getHits();
				System.out.println("[INFO] total hist " + hits.getTotalHits());
				for (SearchHit hit : hits.getHits()) {
					// Access and process each document
					// String documentSource = hit.getSourceAsString();
					String id = hit.getId();
					Map<String, Object> sourceAsMap = hit.getSourceAsMap();
					// System.out.println("[INFO] data "+id+" : "+sourceAsMap.toString());
					String isoInstantString = sourceAsMap.get("@timestamp").toString(); // Example ISO Instant

					// Parse the ISO Instant string into an Instant object
//					Instant instant = Instant.parse(isoInstantString);
//
//					// Convert the Instant to the Indian timestamp format
//					ZoneId indianTimeZone = ZoneId.of("Asia/Kolkata");
//					ZonedDateTime indianTimestamp = instant.atZone(indianTimeZone);
//
//					// Define the format for the Indian timestamp
//					DateTimeFormatter indianTimestampFormat = DateTimeFormatter.ofPattern("dd-MM-yyyy HH:mm:ss.SSS");
//
//					// Format the ZonedDateTime to the Indian timestamp format
//					String indianTimestampString = indianTimestamp.format(indianTimestampFormat);

					OffsetDateTime offsetDateTime = OffsetDateTime.parse(isoInstantString);

					// Convert to Indian timezone
					ZonedDateTime indianTimestamp = offsetDateTime.atZoneSameInstant(ZoneId.of("Asia/Kolkata"));

					// Define the format for the Indian timestamp
					DateTimeFormatter indianTimestampFormat = DateTimeFormatter.ofPattern("dd-MM-yyyy HH:mm:ss.SSS");

					// Format the ZonedDateTime to the Indian timestamp format
					String indianTimestampString = indianTimestamp.format(indianTimestampFormat);

					// Use 'indianTimestampString' as needed
					System.out.println("Indian Timestamp: " + indianTimestampString);
					
					
					// System.out.println(flattenedObject.toString(4));
					JSONObject obj = new JSONObject();
					obj.put("DateTime", indianTimestampString);
					obj.put("Type1",
							"<a href='#' data-toggle='modal' data-target='#actionTakenModel'onclick='myFunction(\"" + id
									+ "\")'><i class='fa fa-solid fa-expand'></i></a>");

					if (sourceAsMap.get("message") == null) {
						obj.put("Message", "N/A");
					} else {
						obj.put("Message", sourceAsMap.get("message").toString());
					}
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
				// Process the searchResponse here and add results to the JSONArray "arr"

			} catch (Exception e) {
				e.printStackTrace();
				System.err.println("Error connecting to Elasticsearch: " + e.getMessage());
			}
		}
		// System.out.println( " [INFO] complete dataofrom els "+arr.toString());
		ElasticConnection.closeconnection();
		return arr;
	}

//	public JSONArray viewAllEventListingbyaction(String action) {
//		JSONArray arr = new JSONArray();
//		List<String> hostnames = DeviceType.list;
//		
//		try  {
//			// Create a search request to retrieve events
//			SearchRequest searchRequest = new SearchRequest();
//
//			// Use wildcard to match all indices
//			 
//		//	String indexPattern = "apm-*-transaction*,auditbeat-*,endgame-*,filebeat-*,logs-*,packetbeat-*,traces-apm*,winlogbeat-*,-*elastic-cloud-logs-*";
//
//			// Create a search source builder
//			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
//
//			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();
//			if(action.equalsIgnoreCase("all")) {
//				boolQuery.must(QueryBuilders.matchAllQuery());
//			}
//			else {
//			TermsQueryBuilder
//			termsQuery2 = QueryBuilders.termsQuery("event.action.keyword", action);
//			boolQuery.must(termsQuery2);
//			}
//
//			// Add a "must" clause to match the host using a wildcard pattern on all fields
////			boolQuery.must(QueryBuilders.queryStringQuery("*" + host + "*").defaultField("*"));
//		
//
//			// Apply the RangeQueryBuilder to filter by timestamp within a specified date
//			// range
//			RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");
//			boolQuery.must(rangeQuery);
//
//			searchSourceBuilder.query(boolQuery);
//
//			searchSourceBuilder.sort("@timestamp", SortOrder.DESC);
//			searchSourceBuilder.size(200);
//			searchRequest.source(searchSourceBuilder);
//
//			
//			// Execute the search request
//			SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder);
//	SearchHits  hits=		 searchResponse.getHits() ;
//	System.out.println("[INFO] total hist "+hits.getTotalHits());
//			for (SearchHit hit : hits.getHits()) {
//				// Access and process each document
//				// String documentSource = hit.getSourceAsString();
//				String id = hit.getId();
//				Map<String, Object> sourceAsMap = hit.getSourceAsMap();
//			//	System.out.println("[INFO] data "+id+" : "+sourceAsMap.toString());
//				String isoInstantString = sourceAsMap.get("@timestamp").toString(); // Example ISO Instant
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
//				// System.out.println(flattenedObject.toString(4));
//				JSONObject obj = new JSONObject();
//				obj.put("DateTime", indianTimestampString);
//				obj.put("Type1", "<a href='#' data-toggle='modal' data-target='#actionTakenModel'onclick='myFunction(\""
//						+ id + "\")'><i class='fa fa-solid fa-expand'></i></a>");
//				
//				if (sourceAsMap.get("message") == null) {
//					obj.put("Message", "N/A");
//				} else {
//					//obj.put("Message", sourceAsMap.get("message").toString());
//					obj.put("Message", sourceAsMap.get("message").toString().replaceAll("\\s+", " "));
//				}
//				 if (sourceAsMap.containsKey("event")) {
//						Map<Object, Object> object4 = (Map<Object, Object>) sourceAsMap.get("event");
//					 if(object4.containsKey("action") ){
//			            //System.out.println(" event.action is present in the HashMap.");
//						 String capitalizedString = "";
//							if(object4.get("action").toString()==null) {
//								capitalizedString="NA";
//							}
//							else {
//							if (object4.get("action").toString().contains("(")) {
//
//								capitalizedString = object4.get("action").toString().substring(0,
//										object4.get("action").toString().indexOf("("));
//
//							} else {
//								capitalizedString = capitalizeFirstLetter(object4.get("action").toString());
//							}
//							}
//							obj.put("Action", capitalizedString);
//					 }
//					 else {
//				           // System.out.println( "event.action is not present in the HashMap.");
//				        	obj.put("Action", "NA");
//				        }
//			        } else {
//			           // System.out.println( "event.action is not present in the HashMap.");
//			        	obj.put("Action", "NA");
//			        }
//				arr.put(obj);
//			}
//			// Process the searchResponse here and add results to the JSONArray "arr"
//
//		} catch (Exception e) {
//			e.printStackTrace();
//			System.err.println("Error connecting to Elasticsearch: " + e.getMessage());
//		}
//		
//		// System.out.println( " [INFO] complete dataofrom els "+arr.toString());
//		ElasticConnection.closeconnection();
//		return arr;
//	}

	public JSONArray viewAllEventListing4(String hostidss) {
		JSONArray arr = new JSONArray();
		List<String> hostnames = DeviceType.list;
		for (String host : hostnames) {
			try {
				// Create a search request to retrieve events
				SearchRequest searchRequest = new SearchRequest();

				// Use wildcard to match all indices
				String indexPattern = "*";
				// String indexPattern =
				// "apm-*-transaction*,auditbeat-*,endgame-*,filebeat-*,logs-*,packetbeat-*,traces-apm*,winlogbeat-*,-*elastic-cloud-logs-*";

				// Create a search source builder
				SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();

				BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();

				// Add a "must" clause to match the host using a wildcard pattern on all fields
				boolQuery.must(QueryBuilders.queryStringQuery("*" + host + "*").defaultField("*"));

				// Apply the RangeQueryBuilder to filter by timestamp within a specified date
				// range
				RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");
				boolQuery.must(rangeQuery);

				searchSourceBuilder.query(boolQuery);

				searchSourceBuilder.sort("@timestamp", SortOrder.DESC);
				searchSourceBuilder.size(200);
				searchRequest.source(searchSourceBuilder);

				// Execute the search request
				SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder);
				SearchHits hits = searchResponse.getHits();
				System.out.println("[INFO] total hist " + hits.getTotalHits());
				for (SearchHit hit : hits.getHits()) {
					// Access and process each document
					// String documentSource = hit.getSourceAsString();
					String id = hit.getId();
					Map<String, Object> sourceAsMap = hit.getSourceAsMap();
					// System.out.println("[INFO] data "+id+" : "+sourceAsMap.toString());
					String isoInstantString = sourceAsMap.get("@timestamp").toString(); // Example ISO Instant

					// Parse the ISO Instant string into an Instant object
//					Instant instant = Instant.parse(isoInstantString);
//
//					// Convert the Instant to the Indian timestamp format
//					ZoneId indianTimeZone = ZoneId.of("Asia/Kolkata");
//					ZonedDateTime indianTimestamp = instant.atZone(indianTimeZone);
//
//					// Define the format for the Indian timestamp
//					DateTimeFormatter indianTimestampFormat = DateTimeFormatter.ofPattern("dd-MM-yyyy HH:mm:ss.SSS");
//
//					// Format the ZonedDateTime to the Indian timestamp format
//					String indianTimestampString = indianTimestamp.format(indianTimestampFormat);

					// System.out.println(flattenedObject.toString(4));
					
					 OffsetDateTime offsetDateTime = OffsetDateTime.parse(isoInstantString);

						// Convert to Indian timezone
					ZonedDateTime indianTimestamp = offsetDateTime.atZoneSameInstant(ZoneId.of("Asia/Kolkata"));

					// Define the format for the Indian timestamp
					DateTimeFormatter indianTimestampFormat = DateTimeFormatter.ofPattern("dd-MM-yyyy HH:mm:ss.SSS");

					// Format the ZonedDateTime to the Indian timestamp format
					String indianTimestampString = indianTimestamp.format(indianTimestampFormat);

					// Use 'indianTimestampString' as needed
					System.out.println("Indian Timestamp: " + indianTimestampString);
					JSONObject obj = new JSONObject();
					obj.put("DateTime", indianTimestampString);
					obj.put("Type1",
							"<a href='#' data-toggle='modal' data-target='#actionTakenModel'onclick='myFunction(\"" + id
									+ "\")'><i class='fa fa-solid fa-expand'></i></a>");

					if (sourceAsMap.get("message") == null) {
						obj.put("Message", "N/A");
					} else {
						obj.put("Message", sourceAsMap.get("message").toString());
					}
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
				// Process the searchResponse here and add results to the JSONArray "arr"

			} catch (Exception e) {
				e.printStackTrace();
				System.err.println("Error connecting to Elasticsearch: " + e.getMessage());
			}
		}
		// System.out.println( " [INFO] complete dataofrom els "+arr.toString());
		ElasticConnection.closeconnection();
		return arr;
	}

//	public JSONArray viewAllEventListing4(String hostids , int snagita_sagar) {
//		JSONArray arr = new JSONArray();
//		List<String> hostnames = DeviceType.list;
//		for (String host : hostnames) {
//		try (RestHighLevelClient client = ElasticConnection.getConnection()) {
//			// Create a search request to retrieve events
//			SearchRequest searchRequest = new SearchRequest();
//
//			// Use wildcard to match all indices
//			 String indexPattern = "*";
//		//	String indexPattern = "apm-*-transaction*,auditbeat-*,endgame-*,filebeat-*,logs-*,packetbeat-*,traces-apm*,winlogbeat-*,-*elastic-cloud-logs-*";
//
//			// Create a search source builder
//			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
//
//			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();
//
//			// Add a "must" clause to match the host using a wildcard pattern on all fields
//			boolQuery.must(QueryBuilders.queryStringQuery("*" + host + "*").defaultField("*"));
//
//			// Apply the RangeQueryBuilder to filter by timestamp within a specified date
//			// range
//			RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");
//			boolQuery.must(rangeQuery);
//
//			searchSourceBuilder.query(boolQuery);
//
//			searchSourceBuilder.sort("@timestamp", SortOrder.DESC);
//			searchSourceBuilder.size(200);
//			searchRequest.source(searchSourceBuilder);
//
//			// Search across all indices
//			
//		    GetIndexRequest request = new GetIndexRequest("*");
//            GetIndexResponse response = client.indices().get(request, RequestOptions.DEFAULT);
//            String[] indices = response.getIndices();
//            for (int i = 0; i < indices.length; i++) {
//                if (!indices[i].contains(".")) {
//                	if(indexPattern.contentEquals("*")) {
//                		indexPattern =indices[i] ;
//                	}else {
//                		indexPattern = indexPattern+","+indices[i] ;
//                	}
//                    System.out.println("[INFO] index " + indices[i]);
//                }
//            }
//
//			searchRequest.indices(indexPattern);
//
//			// Execute the search request
//			SearchResponse searchResponse = client.search(searchRequest, RequestOptions.DEFAULT);
//	SearchHits  hits=		 searchResponse.getHits() ;
//	System.out.println("[INFO] total hist "+hits.getTotalHits());
//			for (SearchHit hit : hits.getHits()) {
//				// Access and process each document
//				// String documentSource = hit.getSourceAsString();
//				String id = hit.getId();
//				Map<String, Object> sourceAsMap = hit.getSourceAsMap();
//				System.out.println("[INFO] data "+id+" : "+sourceAsMap.toString());
//				String isoInstantString = sourceAsMap.get("@timestamp").toString(); // Example ISO Instant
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
//				// System.out.println(flattenedObject.toString(4));
//				JSONObject obj = new JSONObject();
//				obj.put("DateTime", indianTimestampString);
//				obj.put("Type1", "<a href='#' data-toggle='modal' data-target='#actionTakenModel'onclick='myFunction(\""
//						+ id + "\")'><i class='fa fa-solid fa-expand'></i></a>");
//				
//				if (sourceAsMap.get("message") == null) {
//					obj.put("Message", "N/A");
//				} else {
//					obj.put("Message", sourceAsMap.get("message").toString());
//				}
//				 if (sourceAsMap.containsKey("event")) {
//						Map<Object, Object> object4 = (Map<Object, Object>) sourceAsMap.get("event");
//					 if(object4.containsKey("action") ){
//			            //System.out.println(" event.action is present in the HashMap.");
//						 String capitalizedString = "";
//							if(object4.get("action").toString()==null) {
//								capitalizedString="NA";
//							}
//							else {
//							if (object4.get("action").toString().contains("(")) {
//
//								capitalizedString = object4.get("action").toString().substring(0,
//										object4.get("action").toString().indexOf("("));
//
//							} else {
//								capitalizedString = capitalizeFirstLetter(object4.get("action").toString());
//							}
//							}
//							obj.put("Action", capitalizedString);
//					 }
//					 else {
//				           // System.out.println( "event.action is not present in the HashMap.");
//				        	obj.put("Action", "NA");
//				        }
//			        } else {
//			           // System.out.println( "event.action is not present in the HashMap.");
//			        	obj.put("Action", "NA");
//			        }
//				arr.put(obj);
//			}
//			// Process the searchResponse here and add results to the JSONArray "arr"
//
//		} catch (Exception e) {
//			e.printStackTrace();
//			System.err.println("Error connecting to Elasticsearch: " + e.getMessage());
//		}
//		}
//		// System.out.println( " [INFO] complete dataofrom els "+arr.toString());
//		return arr;
//	}
	public String viewAllEventListing4particulaid(String documentId) {

		// Replace with your Elasticsearch password
		JSONArray arr = new JSONArray();
		String resultJson = " ";

		try {
			logger.info("Connected to Elasticsearch cluster.");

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

				
				 OffsetDateTime offsetDateTime = OffsetDateTime.parse(isoInstantString);

				// Convert to Indian timezone
				ZonedDateTime indianTimestamp = offsetDateTime.atZoneSameInstant(ZoneId.of("Asia/Kolkata"));

				// Define the format for the Indian timestamp
				DateTimeFormatter indianTimestampFormat = DateTimeFormatter.ofPattern("dd-MM-yyyy HH:mm:ss.SSS");

				// Format the ZonedDateTime to the Indian timestamp format
				String indianTimestampString = indianTimestamp.format(indianTimestampFormat);

				// Use 'indianTimestampString' as needed
				System.out.println("Indian Timestamp: " + indianTimestampString);
				
				// Create a map for the hit details
				Map<String, Object> hitDetails = new HashMap<>();
				hitDetails.put("index", index);
				hitDetails.put("score", score);
				hitDetails.put("version", version);
				hitDetails.put("fields", fields);
				hitsList.add(hitDetails);
			}

			// logger.info("Document: " + hitsList);
			// System.out.println("Document SOUT: " + hitsList);
			ObjectMapper objectMapper = new ObjectMapper();

			// Convert the hitsMap to JSON string
			// resultJson = objectMapper.writeValueAsString(hitsMap);
			resultJson = objectMapper.writerWithDefaultPrettyPrinter().writeValueAsString(hitsList);
			resultJson = resultJson.substring(resultJson.indexOf("[") + 1, resultJson.lastIndexOf("]") - 1);
			// Print the JSON string containing all hits
			System.out.println(resultJson);

			// System.out.println(objectMapper.writerWithDefaultPrettyPrinter().writeValueAsString(resultJson));

		} catch (IOException e) {
			e.printStackTrace();
			logger.severe("Error connecting to Elasticsearch: " + e.getMessage());
		}
		ElasticConnection.closeconnection();
		return resultJson;

	}

	public JSONArray EventsPerHour() {
		JSONArray hourlyCounts = new JSONArray();
		List<String> hostnames = DeviceType.list;

		for (String host : hostnames) {
			try {

				SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd");
				String currentDate = sdf.format(new Date());

				List<Long> allHourCounts = new ArrayList<>(Collections.nCopies(24, 0L));

				DateHistogramAggregationBuilder dateHistogramAggregation = AggregationBuilders
						.dateHistogram("hours_wise_data").field("@timestamp")
						.calendarInterval(DateHistogramInterval.HOUR).format("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'")
						.minDocCount(1);

				SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder()
						.query(QueryBuilders.boolQuery()
								.filter(QueryBuilders.rangeQuery("@timestamp").gte(currentDate + "T00:00:00.000Z")
										.lte(currentDate + "T23:59:59.999Z"))
								.must(QueryBuilders.queryStringQuery("*" + host + "*").defaultField("*")))
						.aggregation(dateHistogramAggregation);

				SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder);

				List<Long> indexHourlyCounts = getHourlyCounts(searchResponse);

				for (int i = 0; i < 24; i++) {
					allHourCounts.set(i, allHourCounts.get(i) + indexHourlyCounts.get(i));
				}

				List<String> allHours = new ArrayList<>();
				for (int i = 0; i < 24; i++) {
					allHours.add(String.format("%02d:00", i));
				}

				for (int i = 0; i < 24; i++) {
					JSONObject hourCount = new JSONObject();
					hourCount.put("name", allHours.get(i));
					hourCount.put("count", allHourCounts.get(i));

					hourlyCounts.put(hourCount);
				}
			} catch (Exception e) {
				e.printStackTrace();
			}
		}
		ElasticConnection.closeconnection();
		return hourlyCounts;
	}

	private static List<Long> getHourlyCounts(SearchResponse response) {
		List<Long> hourlyCounts = new ArrayList<>(Collections.nCopies(24, 0L));

		Histogram histogramAggregation = response.getAggregations().get("hours_wise_data");

		for (Histogram.Bucket entry : histogramAggregation.getBuckets()) {
			String dateString = entry.getKeyAsString();
			Instant instant = Instant.parse(dateString);
			ZoneId zoneId = ZoneId.of("Asia/Kolkata"); // Adjust to your time zone
			ZonedDateTime zonedDateTime = instant.atZone(zoneId);
			int hour = zonedDateTime.getHour();

			hourlyCounts.set(hour, hourlyCounts.get(hour) + entry.getDocCount());
		}

		return hourlyCounts;
	}

	public static String capitalizeFirstLetter(String input) {
		if (input == null || input.isEmpty()) {
			return input;
		}
		return input.substring(0, 1).toUpperCase() + input.substring(1);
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

	public JSONArray searchDAO(String query) {

		JSONArray arr = new JSONArray();

		try {
			// Create a search request to retrieve events

			// Create a search source builder
			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();

			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();

			RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");
			boolQuery.must(rangeQuery);
			boolQuery.must(QueryBuilders.queryStringQuery(query).defaultField("*"));

			searchSourceBuilder.query(boolQuery);

			searchSourceBuilder.sort("@timestamp", SortOrder.DESC);
			searchSourceBuilder.size(200);

			// Execute the search request
			SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder);
			for (SearchHit hit : searchResponse.getHits().getHits()) {
				// Access and process each document
				// String documentSource = hit.getSourceAsString();
				String id = hit.getId();
				Map<String, Object> sourceAsMap = hit.getSourceAsMap();
				String isoInstantString = sourceAsMap.get("@timestamp").toString(); // Example ISO Instant

				// Parse the ISO Instant string into an Instant object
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

				// System.out.println(flattenedObject.toString(4));
				 OffsetDateTime offsetDateTime = OffsetDateTime.parse(isoInstantString);

				// Convert to Indian timezone
				ZonedDateTime indianTimestamp = offsetDateTime.atZoneSameInstant(ZoneId.of("Asia/Kolkata"));

				// Define the format for the Indian timestamp
				DateTimeFormatter indianTimestampFormat = DateTimeFormatter.ofPattern("dd-MM-yyyy HH:mm:ss.SSS");

				// Format the ZonedDateTime to the Indian timestamp format
				String indianTimestampString = indianTimestamp.format(indianTimestampFormat);

				// Use 'indianTimestampString' as needed
				System.out.println("Indian Timestamp: " + indianTimestampString);
				JSONObject obj = new JSONObject();
				obj.put("DateTime", indianTimestampString);
				obj.put("Type1", "<a href='#' data-toggle='modal' data-target='#actionTakenModel'onclick='myFunction(\""
						+ id + "\")'><i class='fa fa-solid fa-expand'></i></a>");

				if (sourceAsMap.get("message") == null) {
					obj.put("Message", "N/A");
				} else {
					obj.put("Message", sourceAsMap.get("message").toString());
				}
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
					}
				} else {
					// System.out.println( "event.action is not present in the HashMap.");
					obj.put("action", "NA");
				}
				arr.put(obj);
			}
			// Process the searchResponse here and add results to the JSONArray "arr"
			System.out.println("Search aaaaaaaaaaaarr:" + arr);
		} catch (Exception e) {
			e.printStackTrace();
			System.err.println("Error connecting to Elasticsearch: " + e.getMessage());
		}
		ElasticConnection.closeconnection();
		return arr;
	}

	public JSONArray getFieldName() {
		// System.out.println(host);
		JSONArray jsonArray = new JSONArray();

		List<String> hostnames = DeviceType.list;

		for (String host : hostnames) {
			try {
				// Create a search request to retrieve events
				SearchRequest searchRequest = new SearchRequest();

				// Use wildcard to match all indices
				// String indexPattern = "*";

				// String indexPattern =
				// "apm-*-transaction*,auditbeat-*,endgame-*,filebeat-*,logs-*,packetbeat-*,traces-apm*,winlogbeat-*,-*elastic-cloud-logs-*";

				// Create a search source builder
				SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();

				BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();

				// Add a "must" clause to match the host using a wildcard pattern on all fields
				boolQuery.must(QueryBuilders.queryStringQuery("*" + host + "*").defaultField("*"));

				// Apply the RangeQueryBuilder to filter by timestamp within a specified date
				// range
				RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");
				boolQuery.must(rangeQuery);

				searchSourceBuilder.query(boolQuery);

				// searchSourceBuilder.sort("@timestamp", SortOrder.DESC);
				searchSourceBuilder.size(1);
				searchRequest.source(searchSourceBuilder);

				SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder);

				SearchHits hits = searchResponse.getHits();
				if (hits.getTotalHits().value > 0) {
					// System.out.println("hits.getTotalHits().value:"+hits.getTotalHits().value);
					SearchHit firstHit = hits.getAt(0);
					// System.out.println("firstHit:"+firstHit);
					Map<String, Object> sourceAsMap = firstHit.getSourceAsMap();

					// Traverse the document structure to add field names to a JSONObject with dots
					JSONObject jsonObject = new JSONObject();
					traverseFields(jsonObject, "", sourceAsMap);

					// Add the JSONObject to the JSONArray
					jsonArray.put(jsonObject);
					// Rest of your code to process the hit
				} else {
					// Handle the case when there are no hits
					System.out.println("not get firstHit:");
				}
				// SearchHit firstHit = searchResponse.getHits().getAt(0);

				// Process the searchResponse here and add results to the JSONArray "arr"

			} catch (Exception e) {
				e.printStackTrace();
				System.err.println("Error connecting to Elasticsearch: " + e.getMessage());
			}
		}
		ElasticConnection.closeconnection();
		// System.out.println("arr:"+jsonArray);
		return jsonArray;
	}

	public JSONArray viewAllEventListingbyaction(String action) {
		JSONArray arr = new JSONArray();
		List<String> hostnames = DeviceType.list;

		try {
			// Create a search request to retrieve events
			SearchRequest searchRequest = new SearchRequest();

			// Use wildcard to match all indices

			// String indexPattern =
			// "apm-*-transaction*,auditbeat-*,endgame-*,filebeat-*,logs-*,packetbeat-*,traces-apm*,winlogbeat-*,-*elastic-cloud-logs-*";

			// Create a search source builder
			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();

			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();
			if (action.equalsIgnoreCase("all")) {
				boolQuery.must(QueryBuilders.matchAllQuery());
			} else {
				TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("event.action.keyword", action);
				boolQuery.must(termsQuery2);
			}

			// Add a "must" clause to match the host using a wildcard pattern on all fields
//				boolQuery.must(QueryBuilders.queryStringQuery("*" + host + "*").defaultField("*"));

			// Apply the RangeQueryBuilder to filter by timestamp within a specified date
			// range
			RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");
			boolQuery.must(rangeQuery);

			searchSourceBuilder.query(boolQuery);

			searchSourceBuilder.sort("@timestamp", SortOrder.DESC);
			searchSourceBuilder.size(200);
			searchRequest.source(searchSourceBuilder);

			// Execute the search request
			SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder);
			SearchHits hits = searchResponse.getHits();
			System.out.println("[INFO] total hist " + hits.getTotalHits());
			for (SearchHit hit : hits.getHits()) {
				// Access and process each document
				// String documentSource = hit.getSourceAsString();
				String id = hit.getId();
				Map<String, Object> sourceAsMap = hit.getSourceAsMap();
				// System.out.println("[INFO] data "+id+" : "+sourceAsMap.toString());
				String isoInstantString = sourceAsMap.get("@timestamp").toString(); // Example ISO Instant

				// Parse the ISO Instant string into an Instant object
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

				// System.out.println(flattenedObject.toString(4));
				
				 OffsetDateTime offsetDateTime = OffsetDateTime.parse(isoInstantString);

				// Convert to Indian timezone
				ZonedDateTime indianTimestamp = offsetDateTime.atZoneSameInstant(ZoneId.of("Asia/Kolkata"));

				// Define the format for the Indian timestamp
				DateTimeFormatter indianTimestampFormat = DateTimeFormatter.ofPattern("dd-MM-yyyy HH:mm:ss.SSS");

				// Format the ZonedDateTime to the Indian timestamp format
				String indianTimestampString = indianTimestamp.format(indianTimestampFormat);

				// Use 'indianTimestampString' as needed
				System.out.println("Indian Timestamp: " + indianTimestampString);
				JSONObject obj = new JSONObject();
				obj.put("DateTime", indianTimestampString);
				obj.put("Type1", "<a href='#' data-toggle='modal' data-target='#actionTakenModel'onclick='myFunction(\""
						+ id + "\")'><i class='fa fa-solid fa-expand'></i></a>");

				if (sourceAsMap.get("message") == null) {
					obj.put("Message", "N/A");
				} else {
					obj.put("Message", sourceAsMap.get("message").toString());
				}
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
				if (sourceAsMap.containsKey("host")) {
					Map<Object, Object> objectip = (Map<Object, Object>) sourceAsMap.get("host");

					Object ipObject = objectip.get("ip");
					String ipV4 = "NA";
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

						obj.put("Hostip", ipV4);
					} else {

						if (objectip.containsKey("hostname")) {

							obj.put("Hostip", objectip.get("hostname"));
						} else if (objectip.containsKey("name")) {
							obj.put("Hostip", objectip.get("name"));
						} else {
							obj.put("Hostip", "NA");
						}
						System.out.println("[INFO] String []" + obj);

					}

				} else {
					obj.put("Hostip", "NA");
				}
				arr.put(obj);
			}
			// Process the searchResponse here and add results to the JSONArray "arr"

		} catch (Exception e) {
			e.printStackTrace();
			System.err.println("Error connecting to Elasticsearch: " + e.getMessage());
		}

		// System.out.println( " [INFO] complete dataofrom els "+arr.toString());
		ElasticConnection.closeconnection();
		return arr;
	}

	public JSONArray viewAllEventListingbyactionalert(String action) {

		JSONArray arr = null;

		try {

			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();

			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();

//					SearchRequest searchRequest = new SearchRequest(".alerts-security.alerts-default");

			TermsQueryBuilder termsQuery2 = QueryBuilders.termsQuery("kibana.alert.rule.name.keyword", action);
			// Apply the RangeQueryBuilder to filter by timestamp within a specified date
			// range
			// RangeQueryBuilder rangeQuery =
			// QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");
			String currentDate = LocalDate.now().format(DateTimeFormatter.ISO_LOCAL_DATE);

			// Create a RangeQueryBuilder for the date range comparison
			RangeQueryBuilder rangeQuery = null; // End of the current day

			rangeQuery = QueryBuilders.rangeQuery("@timestamp").gte("now/d").lt("now");

			boolQuery.must(rangeQuery);
			// boolQuery.must(termsQuery1);
			boolQuery.must(termsQuery2);
			searchSourceBuilder.query(boolQuery);

			searchSourceBuilder.sort("@timestamp", SortOrder.DESC);
			searchSourceBuilder.size(200);

			// searchSourceBuilder.fetchSource(fieldsToFetch, null);

//					searchRequest.source(sourceBuilder);
//					alleventdata = new ArrayList<>();
			SearchResponse searchResponse =null;
			if (action.contains("EDR")) {
				searchResponse = ElasticConnection.searchrequest(searchSourceBuilder, ElasticConnection.EDR_INDEX);
			} else {
				searchResponse = ElasticConnection.searchrequest(searchSourceBuilder, ElasticConnection.ANTIAPT_INDEX);
			}
	
		//	SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder, indices);
			SearchHits hits = searchResponse.getHits();
			JSONObject ob = null;
			arr = new JSONArray();
			System.out.println(
					"searchResponse.getHits().getTotalHits().value" + searchResponse.getHits().getTotalHits().value);
			if (searchResponse.getHits().getTotalHits().value > 0) {

				for (SearchHit hit : hits.getHits()) {

					ob = new JSONObject();
					String id = hit.getId(); // Get document ID
					// ob.put("type1", "<i class='fa fa-solid fa-expand'></i>");
					ob.put("Type1",
							"<a href='#' data-toggle='modal' data-target='#actionTakenModel'onclick='myFunction1(\""
									+ id + "\")'><i class='fa fa-solid fa-expand'></i></a>");
					Map<String, Object> sourceAsMap = hit.getSourceAsMap();
					ob.put("alertreason", sourceAsMap.get("kibana.alert.reason").toString());
					
					String isoInstantString = sourceAsMap.get("@timestamp").toString(); // Example ISO Instant

					// Parse the ISO Instant string into an Instant object
//					Instant instant = Instant.parse(isoInstantString);
//
//					// Convert the Instant to the Indian timestamp format
//					ZoneId indianTimeZone = ZoneId.of("Asia/Kolkata");
//					ZonedDateTime indianTimestamp = instant.atZone(indianTimeZone);
//
//					// Define the format for the Indian timestamp
//					DateTimeFormatter indianTimestampFormat = DateTimeFormatter.ofPattern("dd-MM-yyyy HH:mm:ss.SSS");
//
//					// Format the ZonedDateTime to the Indian timestamp format
//					String indianTimestampString = indianTimestamp.format(indianTimestampFormat);
					
					 OffsetDateTime offsetDateTime = OffsetDateTime.parse(isoInstantString);

					// Convert to Indian timezone
					ZonedDateTime indianTimestamp = offsetDateTime.atZoneSameInstant(ZoneId.of("Asia/Kolkata"));

					// Define the format for the Indian timestamp
					DateTimeFormatter indianTimestampFormat = DateTimeFormatter.ofPattern("dd-MM-yyyy HH:mm:ss.SSS");

					// Format the ZonedDateTime to the Indian timestamp format
					String indianTimestampString = indianTimestamp.format(indianTimestampFormat);

					// Use 'indianTimestampString' as needed
					System.out.println("Indian Timestamp: " + indianTimestampString);
					ob.put("DateTime", indianTimestampString);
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
							ob.put("Action", capitalizedString);
						} else {
							// System.out.println( "event.action is not present in the HashMap.");
							ob.put("Action", "NA");
						}
					} else {
						// System.out.println( "event.action is not present in the HashMap.");
						ob.put("Action", "NA");
					}

					ob.put("rulename", sourceAsMap.get("kibana.alert.rule.name").toString());
					// ob.put("severity", sourceAsMap.get("kibana.alert.severity").toString());
					ob.put("id", id);

					ob.put("type", "alert");
//							int objectrisk = (int) sourceAsMap.get("kibana.alert.risk_score");
//							ob.put("risk", objectrisk);
					//
//							Map<Object, Object> object2 = (Map<Object, Object>) sourceAsMap.get("host");
					//
//							String hostname = (String) object2.get("hostname");

					if (action.contains("EDR")) {
						if (sourceAsMap.containsKey("host")) {
							Map<Object, Object> object4 = (Map<Object, Object>) sourceAsMap.get("host");
							if (object4.containsKey("ip")) {

								ob.put("Hostip", object4.get("ip").toString());
							} else {
								// System.out.println( "event.action is not present in the HashMap.");
								ob.put("Hostip", "NA");
							}
						} else {
							// System.out.println( "event.action is not present in the HashMap.");
							ob.put("Hostip", "NA");
						}
						ob.put("Hostip", sourceAsMap.get("ip_ADDRESS").toString());
					} else {
						ob.put("Hostip", sourceAsMap.get("sourceip").toString());
					}
					if (sourceAsMap.containsKey("message")) {
						// ob.put("Message", sourceAsMap.get("message").toString());
						ob.put("Message", sourceAsMap.get("message").toString().replaceAll("\\s+", " ")
								.replaceAll("(.{100})", "$1\n"));
					} else {
						ob.put("Message", "NA");
					}
					arr.put(ob);

				}
				System.out.println("json antiaptiarray" + arr);

			}
//					
		} catch (Exception e) {
			e.printStackTrace();
		}
		ElasticConnection.closeconnection();
		return arr;
	}

	

	public JSONArray viewthreatsummarydashboardalert(String parameter) {
		// TODO Auto-generated method stub
		return null;
	}
	
	
	
	
	public JSONArray saveRule(String ruleJson) throws Exception {
	   

//	    try {
//	        System.out.println("Parsing rule JSON...");
//	        JSONObject ruleConfig = new JSONObject(ruleJson);
//
//	        // Extract necessary fields from the rule configuration
//	        JSONArray indexPatterns = ruleConfig.getJSONArray("index"); // Handle index as an array
//	        String indexPattern = indexPatterns.getString(0); // Use the first index pattern
//	        String ruleName = ruleConfig.getString("name");
//	        String ruleDescription = ruleConfig.getString("description");
//	        String ruleType = ruleConfig.getString("type");
//	        String ruleLanguage = ruleConfig.getString("language");
//	        String ruleQuery = ruleConfig.getString("query");
//
//	        System.out.println("Index pattern: " + indexPattern);
//	        System.out.println("Rule name: " + ruleName);
//	        System.out.println("Rule description: " + ruleDescription);
//	        System.out.println("Rule type: " + ruleType);
//	        System.out.println("Rule language: " + ruleLanguage);
//	        System.out.println("Rule query: " + ruleQuery);
//
//	        // Create an IndexRequest to add the rule as a document
//	        IndexRequest request = new IndexRequest(indexPattern)
//	                .id(UUID.randomUUID().toString()) // Generate a unique ID for the document
//	                .source(ruleConfig.toMap()); // Use the rule configuration as the document source
//	        System.out.println("IndexRequest created with ID: " + request.id());
//
//	        // Get the Elasticsearch client from ElasticConnection
//	        RestHighLevelClient client = elasticConnection.getConnection();
//	        System.out.println("Elasticsearch client acquired.");
//
//	        // Execute the request
//	        IndexResponse response = client.index(request, RequestOptions.DEFAULT);
//	        System.out.println("Index response received. Result: " + response.getResult());
//
//	        // Process the response
//	        if (response.getResult() == DocWriteResponse.Result.CREATED || response.getResult() == DocWriteResponse.Result.UPDATED) {
//	            arr.put("Rule added successfully");
//	            System.out.println("Rule added successfully.");
//	        } else {
//	            arr.put("Failed to add rule");
//	            System.out.println("Failed to add rule.");
//	        }
//	    } catch (Exception e) {
//	        String errorMessage = "Error: " + e.getMessage();
//	        arr.put(errorMessage);
//	        System.out.println(errorMessage);
//	    }
		 String kibanaUrl = "http://"+AppData.KIBANA_IP+":"+AppData.KIBANA_PORT+"/api/detection_engine/rules/_bulk_create";
System.out.println("ruleJson:"+ruleJson);
	        // Wrap the single JSON rule in an array as required by _bulk_create API
	        JSONArray rulesArray = new JSONArray();
	        rulesArray.put(new JSONObject(ruleJson));

	        URL url = new URL(kibanaUrl);
	        HttpURLConnection conn = (HttpURLConnection) url.openConnection();

	        // Basic Auth setup
	        String username = AppData.KIBANA_USERNAME;
	        String password = AppData.KIBANA_PASSWORD;
	        String basicAuth = "Basic " + java.util.Base64.getEncoder()
	                .encodeToString((username + ":" + password).getBytes(StandardCharsets.UTF_8));

	        conn.setRequestMethod("POST");
	        conn.setDoOutput(true);
	        conn.setRequestProperty("Authorization", basicAuth);
	        conn.setRequestProperty("kbn-xsrf", "true"); // Required by Kibana API
	        conn.setRequestProperty("Content-Type", "application/json");

	        // Send JSON payload
	        try (OutputStream os = conn.getOutputStream()) {
	            byte[] input = rulesArray.toString().getBytes(StandardCharsets.UTF_8);
	            os.write(input, 0, input.length);
	        }

	        // Read the response
	        int responseCode = conn.getResponseCode();
	        BufferedReader br;
	System.out.println("responseCode:"+responseCode);
	        if (responseCode >= 200 && responseCode < 300) {
	            br = new BufferedReader(new InputStreamReader(conn.getInputStream(), StandardCharsets.UTF_8));
	        } else {
	            br = new BufferedReader(new InputStreamReader(conn.getErrorStream(), StandardCharsets.UTF_8));
	        }

	        StringBuilder response = new StringBuilder();
	        String responseLine;

	        while ((responseLine = br.readLine()) != null) {
	            response.append(responseLine.trim());
	        }
	        br.close();

	        // Convert response string to JSONArray
	        return new JSONArray("[" + response.toString() + "]");
	 
	}


}
