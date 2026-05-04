package ElasticSearch;

import java.io.IOException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

import org.apache.http.HttpHost;
import org.apache.http.auth.AuthScope;
import org.apache.http.auth.UsernamePasswordCredentials;
import org.apache.http.impl.client.BasicCredentialsProvider;
import org.elasticsearch.action.admin.indices.exists.indices.IndicesExistsRequest;
import org.elasticsearch.action.admin.indices.exists.indices.IndicesExistsResponse;
import org.elasticsearch.action.search.SearchRequest;
import org.elasticsearch.action.search.SearchResponse;
import org.elasticsearch.client.RequestOptions;
import org.elasticsearch.client.RestClient;
import org.elasticsearch.client.RestClientBuilder;
import org.elasticsearch.client.RestHighLevelClient;
import org.elasticsearch.client.indices.GetIndexRequest;
import org.elasticsearch.client.indices.GetIndexResponse;
import org.elasticsearch.index.query.QueryBuilders;
import org.elasticsearch.index.query.RangeQueryBuilder;
import org.elasticsearch.search.builder.SearchSourceBuilder;
import org.elasticsearch.search.sort.FieldSortBuilder;
import org.elasticsearch.search.sort.SortOrder;
import org.springframework.beans.factory.annotation.Autowired;

import ATM.AppData;

public class ElasticConnection {
	private static RestHighLevelClient client = null;

//	@Autowired
//	RestHighLevelClient esclient;
	public static String IPADDRESS = AppData.ELASTICSEARCHIP;
	public static String REQUESTTYPE = "http";
	public static int PORT = AppData.ELASTICSEARCHPORT;
	public static String USERNAME = AppData.ELASTICSEARCHUSERNAME;
	public static String PASSWORD = AppData.ELASTICSEARCHPASSWORD;
	public static String SCOPE_INDEX = AppData.SCOPE_INDEX;
	public static String ALERT_INDEX = AppData.ALERT_INDEX;
	public static String ALERT_CASES_INDEX = AppData.ALERT_CASES_INDEX;

	public static String CASE_INDEX = AppData.CASE_INDEX;
	public static String ANTIAPT_INDEX = AppData.ANTIAPT_INDEX;
	public static String EDR_INDEX = AppData.EDR_INDEX;
	//public static String CSV_INDEX = AppData.CSV_INDEX;
	public static String CUSTOM_ALERT_INDEX = AppData.CUSTOM_ALERT_INDEX;

	// kibana

	public static final String KIBANA_IP = AppData.KIBANA_IP;
	public static final String KIBANA_USERNAME = AppData.KIBANA_USERNAME;
	public static final String KIBANA_PASSWORD = AppData.KIBANA_PASSWORD;

//	public static final String EXCEL_DIRECTORY = AppData.file_Path;

//	public static final String JSON_INDEX = AppData.JSON_INDEX;
//	public static final String FILEPATH = AppData.FILEPATH;
	//public static final String EXCEL_INDEX = AppData.EXCEL_INDEX;

	public static synchronized RestHighLevelClient getConnection() {

		try {
			if (ElasticConnection.client == null) {

				RestClientBuilder builder = RestClient.builder(new HttpHost(IPADDRESS, PORT, REQUESTTYPE))
						.setHttpClientConfigCallback(httpClientBuilder -> {
							BasicCredentialsProvider credentialsProvider = new BasicCredentialsProvider();
							credentialsProvider.setCredentials(AuthScope.ANY,
									new UsernamePasswordCredentials(USERNAME, PASSWORD));
							return httpClientBuilder.setDefaultCredentialsProvider(credentialsProvider);
						}).setRequestConfigCallback(requestConfigBuilder -> {
							// Set the socket timeout to 60 seconds (60000 milliseconds)
							return requestConfigBuilder.setSocketTimeout(6000000 * 10);

						});
				ElasticConnection.client = new RestHighLevelClient(builder);
			}

		} catch (Exception e) {
			e.printStackTrace();
			System.out.println("Exception of elastic search connection:" + e);

		}
		return ElasticConnection.client;
	}

	public static synchronized void closeConnection() {
		if (client != null) {
			try {
				client.close();
				client = null; // Set to null to allow reconnection if needed
			} catch (IOException e) {
				e.printStackTrace();
			}
		}
	}

	static {
		Runtime.getRuntime().addShutdownHook(new Thread(ElasticConnection::closeConnection));
	}

	public boolean indexExists(RestHighLevelClient client, String indexName) throws IOException {
		GetIndexRequest request = new GetIndexRequest(indexName);
		return getConnection().indices().exists(request, RequestOptions.DEFAULT);
	}

	public SearchResponse searchrequest(SearchSourceBuilder source, String indexname) {
		SearchRequest searchRequest = null;
		SearchResponse searchResponse = null;

		try {

			searchRequest = new SearchRequest(indexname);

			searchRequest.source(source);

			searchResponse = getConnection().search(searchRequest, RequestOptions.DEFAULT);

//				return client;
		} catch (Exception e) {
			e.printStackTrace();
			System.out.println("Eception for indexname:" + e);
		}
		return searchResponse;
	}

	public SearchResponse searchrequest(SearchSourceBuilder source, String[] indexname) {
		SearchRequest searchRequest = null;
		SearchResponse searchResponse = null;

		try {

			searchRequest = new SearchRequest(indexname, source);

			searchResponse = getConnection().search(searchRequest, RequestOptions.DEFAULT);

//				return client;
		} catch (Exception e) {
			e.printStackTrace();
			System.out.println("Eception for indexname[]:" + e);
		}
		return searchResponse;
	}

	public void closeconnection() {
		try {
			// if (client != null) {
			// getConnection().close();
//				client=null;
			// }

		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	
	public SearchResponse searchrequest(SearchSourceBuilder source) {
		SearchRequest searchRequest = null;
		SearchResponse searchResponse = null;

		try {

			String indexPattern = "*";
			GetIndexRequest request = new GetIndexRequest("*");

			GetIndexResponse response = getConnection().indices().get(request, RequestOptions.DEFAULT);
			String[] indices = response.getIndices();

//			for (int i = 0; i < indices.length; i++) {
////				if (!indices[i].contains(".")) {
////					if (indexPattern.contentEquals("*")) {
////						indexPattern = indices[i];
////					} else {
//						indexPattern = indexPattern + "," + indices[i];
////					}
////					System.out.println("[INFO] index " + indices[i]);
////				}
//			}

			for (int i = 0; i < indices.length; i++) {
				if (!indices[i].contains(ElasticConnection.ALERT_INDEX)) {
					if (indexPattern.contentEquals("*")) {
						indexPattern = indices[i];
					} else {
						indexPattern = indexPattern + "," + indices[i];
					}
					//System.out.println("[INFO] index " + indices[i]);
				}
			}
			// System.out.println("[indexPattern]:" + indexPattern);
			searchRequest = new SearchRequest();
			searchRequest.indices(indexPattern);
			searchRequest.source(source);

			searchResponse = getConnection().search(searchRequest, RequestOptions.DEFAULT);

//				return client;
		} catch (Exception e) {
			e.printStackTrace();
			System.out.println("Eception for all indexname:" + e);
		}
		return searchResponse;
	}

	public static String getLogIndexes() {

		String indexPattern = "*";

		try {

			GetIndexRequest request = new GetIndexRequest("*");

			GetIndexResponse response = getConnection().indices().get(request, RequestOptions.DEFAULT);
			String[] indices = response.getIndices();

			for (int i = 0; i < indices.length; i++) {
				if (!indices[i].contains(ElasticConnection.ALERT_INDEX)) {
					if (indexPattern.contentEquals("*")) {
						indexPattern = indices[i];
					} else {
						indexPattern = indexPattern + "," + indices[i];
					}
				//	System.out.println("[INFO] index " + indices[i]);
				}
			}
		}

		catch (Exception e) {
			e.printStackTrace();
		}

		return indexPattern;

	}

	public RangeQueryBuilder createRangeQuery(String timerange) {
		RangeQueryBuilder rangeQuery = null;

		if (timerange.equals("Today") || timerange.equals("current")) {
			rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");
		} else if (timerange.contains("m")) {
			rangeQuery = QueryBuilders.rangeQuery("@timestamp").gte("now-" + timerange + "/m").lt("now");
		} else if (timerange.contains("h")) {
			rangeQuery = QueryBuilders.rangeQuery("@timestamp").gte("now-" + timerange + "/h").lt("now");
		} else if (timerange.contains("d")) {
			rangeQuery = QueryBuilders.rangeQuery("@timestamp").gte("now-" + timerange + "/d").lt("now");
		} else if (timerange.contains("w")) {
			rangeQuery = QueryBuilders.rangeQuery("@timestamp").gte("now-" + timerange + "/w").lt("now");
		} else if (timerange.contains("y")) {
			rangeQuery = QueryBuilders.rangeQuery("@timestamp").gte("now-" + timerange + "/y").lt("now");
		} else {
			rangeQuery = QueryBuilders.rangeQuery("@timestamp").format("yyyy-MM-dd'T'HH:mm:ss").gte("now/d").lt("now");
		}

		return rangeQuery;
	}
	
	 // ✅ Updated RangeQueryBuilder
	 public static RangeQueryBuilder createRangeQuery1(String timerange) {
	        RangeQueryBuilder rangeQuery;

	        String field = "timestamp"; // correct field name from your index

	        if (timerange == null || timerange.isEmpty()) {
	            rangeQuery = new RangeQueryBuilder(field)
	                    .from("now-24h/h")
	                    .to("now");
	        } else if (timerange.equalsIgnoreCase("Today") || timerange.equalsIgnoreCase("current")) {
	            rangeQuery = new RangeQueryBuilder(field)
	                    .from("now/d")
	                    .to("now");
	        } else if (timerange.endsWith("m")) {
	            rangeQuery = new RangeQueryBuilder(field)
	                    .gte("now-" + timerange + "/m")
	                    .lt("now");
	        } else if (timerange.endsWith("h")) {
	            rangeQuery = new RangeQueryBuilder(field)
	                    .gte("now-" + timerange + "/h")
	                    .lt("now");
	        } else if (timerange.endsWith("d")) {
	            rangeQuery = new RangeQueryBuilder(field)
	                    .gte("now-" + timerange + "/d")
	                    .lt("now");
	        } else if (timerange.endsWith("w")) {
	            rangeQuery = new RangeQueryBuilder(field)
	                    .gte("now-" + timerange + "/w")
	                    .lt("now");
	        } else if (timerange.endsWith("y")) {
	            rangeQuery = new RangeQueryBuilder(field)
	                    .gte("now-" + timerange + "/y")
	                    .lt("now");
	        } else {
	            // fallback for custom date range
	            rangeQuery = new RangeQueryBuilder(field)
	                    .format("yyyy-MM-dd'T'HH:mm:ss")
	                    .gte("now-30d/d")
	                    .lt("now");
	        }

	        System.out.println("\n---------------- Range Query ----------------");
	        System.out.println(rangeQuery.toString());
	        System.out.println("--------------------------------------------\n");

	        return rangeQuery;
	    }


	public RangeQueryBuilder createRangeQuerybk(String timerange) {
	    RangeQueryBuilder rangeQuery;

	    if (timerange == null || timerange.isEmpty() || timerange.equalsIgnoreCase("Today") || timerange.equalsIgnoreCase("current")) {
	        rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");
	    } else if (timerange.endsWith("m") || timerange.endsWith("h") || timerange.endsWith("d") ||
	               timerange.endsWith("w") || timerange.endsWith("y")) {

	        String unit = timerange.substring(timerange.length() - 1); // m, h, d, w, y
	        String number = timerange.substring(0, timerange.length() - 1);

	        rangeQuery = QueryBuilders.rangeQuery("@timestamp")
	                .gte("now-" + number + unit)
	                .lt("now");  // last N units from now
	    } else {
	        // fallback
	        rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");
	    }

	    return rangeQuery;
	}
	public String[] indexExistNames() {
		String[] indices = { AppData.ALERT_INDEX, AppData.CUSTOM_ALERT_INDEX, AppData.EDR_INDEX,
				AppData.ANTIAPT_INDEX };
		List<String> existingIndices = new ArrayList<>();

		for (int i = 0; i < indices.length; i++) {
			GetIndexRequest request = new GetIndexRequest(indices[i]);

			// Check if the index exists
			try {
				if (getConnection().indices().exists(request, RequestOptions.DEFAULT)) {
					existingIndices.add(indices[i]);

					// Print information about the field for each existing index
					// System.out.println("[INFO] fieldName for index " + indices[i]);

				} else {
					System.out.println("[WARNING] Index not found: " + indices[i]);
				}
			} catch (IOException e) {
				// TODO Auto-generated catch block
				e.printStackTrace();
				System.out.println("Eception for exist  indexname:" + e);
			}
		}

		// Convert the List to an array
		String[] indexArray = existingIndices.toArray(new String[0]);

		// Convert the StringBuilder to a String
		System.out.println("[INFO] Indices found: " + Arrays.toString(indexArray));

		return indexArray;
	}

//	public SearchResponse searchrequestindices(SearchSourceBuilder source, String tablename) {
//		SearchRequest searchRequest = null;
//		SearchResponse searchResponse = null;
//
//		try {
//
//			String indexPattern = "*";
//		System.out.println("tablename for filedname:"+tablename);
//		  // Split the tablename string by comma to get individual indices
//        String[] indices = tablename.split(",");
//        
//        // Add each index to the search request
//        for (int i = 0; i < indices.length; i++) {
//        	if (indexPattern.contentEquals("*")) {
//				indexPattern = indices[i];
//			} else {
//				indexPattern = indexPattern + "," + indices[i];
//			}
//        }
//        
//			searchRequest = new SearchRequest();
//			searchRequest.indices(indexPattern);
//			searchRequest.source(source);
//
//			searchResponse = getConnection().search(searchRequest, RequestOptions.DEFAULT);
//
////				return client;
//		} catch (Exception e) {
//			e.printStackTrace();
//		}
//		return searchResponse;
//	}
	public SearchResponse searchrequestindices(SearchSourceBuilder source, String tablename) {
		SearchRequest searchRequest = null;
		SearchResponse searchResponse = null;

		try {
			String[] indices = tablename.split(",");
			String indexPattern = String.join(",", indices);

			searchRequest = new SearchRequest();
			searchRequest.indices(indexPattern);
			searchRequest.source(source);

			searchResponse = getConnection().search(searchRequest, RequestOptions.DEFAULT);
		} catch (Exception e) {
			e.printStackTrace();
			System.out.println("Eception for e3lse  indexname:" + e);
		}
		return searchResponse;
	}

}