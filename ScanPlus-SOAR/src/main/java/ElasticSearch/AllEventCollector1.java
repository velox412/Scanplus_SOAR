package ElasticSearch;


import org.apache.http.HttpHost;
import org.apache.http.auth.AuthScope;
import org.apache.http.auth.UsernamePasswordCredentials;
import org.apache.http.impl.client.BasicCredentialsProvider;
import org.apache.http.util.EntityUtils;
import org.elasticsearch.action.search.SearchRequest;
import org.elasticsearch.action.search.SearchResponse;
import org.elasticsearch.action.update.UpdateRequest;
import org.elasticsearch.action.update.UpdateResponse;
import org.elasticsearch.client.RequestOptions;
import org.elasticsearch.client.RestClient;
import org.elasticsearch.client.RestClientBuilder;
import org.elasticsearch.client.RestHighLevelClient;
import org.elasticsearch.index.query.BoolQueryBuilder;
import org.elasticsearch.index.query.QueryBuilders;
import org.elasticsearch.index.query.RangeQueryBuilder;
import org.elasticsearch.index.query.TermQueryBuilder;
import org.elasticsearch.index.query.TermsQueryBuilder;
import org.elasticsearch.search.aggregations.AggregationBuilders;
import org.elasticsearch.search.builder.SearchSourceBuilder;
import org.json.JSONArray;
import org.json.JSONObject;
import org.elasticsearch.search.aggregations.bucket.histogram.DateHistogramAggregationBuilder;
import org.elasticsearch.search.aggregations.bucket.histogram.DateHistogramInterval;
import org.elasticsearch.search.aggregations.bucket.histogram.Histogram;
import org.elasticsearch.search.aggregations.bucket.terms.Terms;
import org.elasticsearch.search.aggregations.bucket.terms.TermsAggregationBuilder;
import org.elasticsearch.search.aggregations.metrics.Avg;
import org.elasticsearch.search.aggregations.metrics.Cardinality;
import org.elasticsearch.search.aggregations.metrics.Max;
import org.elasticsearch.search.aggregations.metrics.Min;
import org.elasticsearch.search.aggregations.metrics.Percentiles;
import org.elasticsearch.search.aggregations.metrics.Sum;

import java.io.IOException;
import java.net.Inet4Address;
import java.net.Inet6Address;
import java.net.InetAddress;
import java.nio.charset.StandardCharsets;
import java.text.SimpleDateFormat;
import java.time.Instant;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.OffsetDateTime;
import java.time.ZoneId;
import java.time.ZonedDateTime;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Calendar;
import java.util.Collections;
import java.util.Date;
import java.util.GregorianCalendar;
import java.util.List;

import org.apache.http.auth.AuthScope;
import org.apache.http.auth.UsernamePasswordCredentials;
import org.apache.http.impl.client.BasicCredentialsProvider;
import org.elasticsearch.client.indices.GetIndexRequest;
import org.elasticsearch.client.indices.GetIndexResponse;
import org.elasticsearch.common.xcontent.XContentType;
import org.elasticsearch.action.DocWriteResponse;
import org.elasticsearch.action.fieldcaps.FieldCapabilities;
import org.elasticsearch.action.fieldcaps.FieldCapabilitiesRequest;
import org.elasticsearch.action.fieldcaps.FieldCapabilitiesResponse;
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
import org.elasticsearch.search.sort.FieldSortBuilder;
import org.elasticsearch.search.sort.SortBuilders;
import org.elasticsearch.search.sort.SortOrder;
import org.json.JSONArray;
import org.json.JSONObject;

import com.fasterxml.jackson.databind.ObjectMapper;

import ATM.AppData;
import ATM.DeviceType;
import velox.co.in.siem.service.EklasticService;

import java.io.IOException;
import java.text.SimpleDateFormat;
import java.time.Instant;
import java.time.ZoneId;
import java.time.ZonedDateTime;
import java.time.format.DateTimeFormatter;
import java.time.format.DateTimeParseException;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.Iterator;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.TimeZone;
import java.util.logging.Logger;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import com.fasterxml.jackson.databind.JsonNode;

public class AllEventCollector1 {
	ElasticConnection ElasticConnection = new ElasticConnection();
	private static final Logger logger = Logger.getLogger(AllEventCollector.class.getName());

	public JSONArray queriesListByTags(String tagname) {
		System.out.println("queriesListByTagName:::::");
		JSONArray arr = new JSONArray();
		String result = null;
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

				String[] fieldsToFetch = { "query", "Title", "Tag", "Description" };
				SearchRequest searchRequest = new SearchRequest(indexName);
				SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
				TermQueryBuilder termBuilder = QueryBuilders.termQuery("Title.keyword", tagname.trim());
				BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();
				boolQuery.must(termBuilder);
				searchSourceBuilder.query(boolQuery);

				searchSourceBuilder.fetchSource(fieldsToFetch, null);
				searchRequest.source(searchSourceBuilder);

				SearchResponse searchResponse = ElasticConnection.getConnection().search(searchRequest,
						RequestOptions.DEFAULT);

				SearchHit[] hits = searchResponse.getHits().getHits();

				for (SearchHit hit : hits) {
					JSONObject ob = new JSONObject();
					Map<String, Object> sourceAsMap = hit.getSourceAsMap();
					String id = hit.getId();
					String query = sourceAsMap.get("query").toString();
					String description = sourceAsMap.get("Description").toString();
					String Title = sourceAsMap.get("Title").toString();
					String Tag = sourceAsMap.get("Tag").toString();
					ob.put("query", query);
					ob.put("id", id);
					ob.put("title", Title);
					ob.put("description", description);
					ob.put("tag", Tag);
					arr.put(ob);
//					System.out.println("query" + query);
//					if (query !="" || !query.isEmpty() || query.length() > 0) {
//						result = query;
//						break;
//					}

//					if (!uniqueQueries.contains(query)) {
//						arr.put(query);
//						uniqueQueries.add(query);
//					}
				}
//				System.out.println("final array:::::::" + arr);

			}

		} catch (Exception e) {
			e.printStackTrace();
		}

		System.out.println("response after tag name::" + result);
		return arr;
	}

	public String updateQuerywithTag(String query, String fromDate, String toDate, String Title, String Description,
			String Tags, String id) {

		String result = "null";

		try {

			String index = AppData.QUERY_INDEX;
			String type = "_doc"; // Use the appropriate type if you have one

			// Create an UpdateRequest
			UpdateRequest updateRequest = new UpdateRequest(index, id);

			Map<String, Object> updatedFields = new HashMap<>();
			updatedFields.put("query", query);
			updatedFields.put("Title", Title);
			updatedFields.put("Description", Description);
			updatedFields.put("Tag", Tags);

			// Set the fields to be updated in the updateRequest
			updateRequest.doc(updatedFields);

			// Perform the update operation
			UpdateResponse updateResponse = ElasticConnection.getConnection().update(updateRequest,
					RequestOptions.DEFAULT);

			// Check if the document was updated successfully
			System.out.println("updateResponse.getResult()::::" + updateResponse.getResult());
			System.out.println("DocWriteResponse.Result.UPDATED" + DocWriteResponse.Result.UPDATED);
			if (updateResponse.getResult() == DocWriteResponse.Result.UPDATED) {
				System.out.println("Document with ID " + id + " updated successfully");
				result = "success";
			} else if (updateResponse.getResult() == DocWriteResponse.Result.NOT_FOUND) {
				System.out.println("Document with ID " + id + " not found");
				result = "fail";
			}

		} catch (Exception e) {
			e.printStackTrace();
		}
		System.out.println("Update result: " + result);
		return result;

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
	
	
	public JSONArray getfieldnamesbyevent(String eventCategory) {
	    JSONArray fieldNamesArray = new JSONArray();
	    HashSet<String> uniqueFieldNames = new HashSet<>();

	    try {
	        SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();

	        BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();
	        RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");
	        boolQuery.must(rangeQuery);

	        // Add filter for event category if provided
	        if (eventCategory != null && !eventCategory.isEmpty()) {
	            boolQuery.must(QueryBuilders.termQuery("event.category", eventCategory));
	        }

	        searchSourceBuilder.query(boolQuery);
	        searchSourceBuilder.sort("@timestamp", SortOrder.DESC);
	        searchSourceBuilder.size(2000);

	        SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder);
	        SearchHits hits = searchResponse.getHits();

	        for (SearchHit hit : hits.getHits()) {
	            Map<String, Object> sourceAsMap = hit.getSourceAsMap();

	            // Collect all field names from the document
	            collectFieldNames("", sourceAsMap, uniqueFieldNames);
	        }

	        // Convert the unique field names set to JSONArray
	        for (String fieldName : uniqueFieldNames) {
	            fieldNamesArray.put(fieldName);
	        }

	    } catch (Exception e) {
	        e.printStackTrace();
	        System.err.println("Error connecting to Elasticsearch: " + e.getMessage());
	    }

	    ElasticConnection.closeconnection();
	    return fieldNamesArray;
	}



	private void collectFieldNames(String currentPath, Map<String, Object> fields, Set<String> fieldNames) {
	    for (Map.Entry<String, Object> entry : fields.entrySet()) {
	        String newPath = currentPath.isEmpty() ? entry.getKey() : currentPath + "." + entry.getKey();
	        
	        if (entry.getValue() instanceof Map) {
	            // Recursively process nested objects
	            collectFieldNames(newPath, (Map<String, Object>) entry.getValue(), fieldNames);
	        } else if (entry.getValue() instanceof List) {
	            // Handle arrays/lists - we'll just add the field name without array indices
	            fieldNames.add(newPath);
	        } else {
	            // Add the field path to our set
	            fieldNames.add(newPath);
	        }
	    }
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

	private static String extractTableName(String sqlQuery) {
		String tableName = null;

		String regex = "\\bFROM\\s+([a-zA-Z0-9_*\\-]+)";
		Pattern pattern = Pattern.compile(regex, Pattern.CASE_INSENSITIVE);
		Matcher matcher = pattern.matcher(sqlQuery);

		if (matcher.find()) {
			tableName = matcher.group(1);

			// Check if the tableName contains more than one asterisk
			if (tableName.indexOf("*") != tableName.lastIndexOf("*")) {
				// Replace the last asterisk with an empty string
				tableName = tableName.substring(0, tableName.lastIndexOf("*"));
			}
		}

		return tableName;
	}

//	private static String extractTableName(String sqlQuery) {
//		String tableName = null;
//		int indexOf = sqlQuery.indexOf("*");
//		String regex = "\\bFROM\\s+([a-zA-Z0-9_\\-]+)";
//		Pattern pattern = Pattern.compile(regex, Pattern.CASE_INSENSITIVE);
//		Matcher matcher = pattern.matcher(sqlQuery);
//
//		if(indexOf<0 ||indexOf==0 || indexOf==-1)
//		{
//			if (matcher.find()) {
//				tableName = matcher.group(1);
//			}
//		}
//		else
//		{
//			
//		}
//		
//
//		return tableName;
//	}

	public String queriesListByTag(String tagname) {
		JSONArray arr = new JSONArray();
		String result = null;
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

				String[] fieldsToFetch = { "query" };
				SearchRequest searchRequest = new SearchRequest(indexName);
				SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
				TermQueryBuilder termBuilder = QueryBuilders.termQuery("query.keyword", tagname.trim());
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
					String query = sourceAsMap.get("query").toString();
					if (query != "" || !query.isEmpty() || query.length() > 0) {
						result = query;
						break;
					}

//					if (!uniqueQueries.contains(query)) {
//						arr.put(query);
//						uniqueQueries.add(query);
//					}
				}

			}

		} catch (Exception e) {
			e.printStackTrace();
		}

		System.out.println("response after tag name::" + result);
		return result;
	}

	public JSONArray searchquerybuilderDAO_bk(String sqlQuery1, String FromDate, String toDate) {
		JSONArray arr = new JSONArray();

		System.out.println("inside searching method:::::");
		try {
			System.out.println("inside searching method:::::");

			String queriesListByTag = queriesListByTag(sqlQuery1);
			System.out.println("queriesListByTag:::::::::::::" + queriesListByTag);
			String savedQuery = null;
			String modifiedQuery = "";
			StringBuilder modifiedQuery1 = new StringBuilder();
			boolean flagtag = true;
			if (queriesListByTag != null) {
//				sqlQuery1 = queriesListByTag;

				sqlQuery1 = queriesListByTag;
				flagtag = false;

//				if (queriesListByTag.contains("*")) {
//					queriesListByTag = queriesListByTag.replace("*", "");
//				}

				int lastIndex = queriesListByTag.lastIndexOf("*");
				if (lastIndex != -1 && lastIndex == queriesListByTag.length() - 1) {
					// If last character is *, remove it
					queriesListByTag = queriesListByTag.substring(0, lastIndex);
				}

				System.out.println("query::::::::::" + queriesListByTag);

//				queriesListByTag=
			}

			System.out.println("flag::::::::::::" + flagtag);

			System.out.println("query:" + sqlQuery1 + "  " + "timerange:" + FromDate + ":" + toDate);
			SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd");

			String currentDate = sdf.format(new Date());
			if (FromDate == null || FromDate.equalsIgnoreCase(" ") || FromDate.equalsIgnoreCase("")) {

				FromDate = currentDate + "T00:00:00";

			}
			if (toDate == null || toDate.equalsIgnoreCase(" ") || toDate.equalsIgnoreCase("")) {
				System.out.println(" FromDate null ");
				toDate = currentDate + "T23:59:59";
			}
			String tableName = extractTableName(sqlQuery1);
			// String tableName="logs-*";
			if (tableName == null) {
				System.out.println("inside bad");
				arr.put("Bad");

				return arr;
			}

			System.out.println("tableName:" + tableName);

			System.out.println("flag value::::" + flagtag);

			String formattedTableName = "\\\"" + tableName + "\\\"";
			System.out.println("tableName1::::::s:" + formattedTableName);
			LocalDateTime istDateTime = LocalDateTime.parse(FromDate,
					DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss"));
			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();
			// Convert LocalDateTime to ISO 8601 timestamp in UTC
			String isoTimestamp = istDateTime.atZone(ZoneId.of("Asia/Kolkata")).withZoneSameInstant(ZoneId.of("UTC"))
					.format(DateTimeFormatter.ISO_INSTANT);
			LocalDateTime istDateTime1 = LocalDateTime.parse(toDate,
					DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss"));

			// Convert LocalDateTime to ISO 8601 timestamp in UTC
			String isoTimestamp1 = istDateTime1.atZone(ZoneId.of("Asia/Kolkata")).withZoneSameInstant(ZoneId.of("UTC"))
					.format(DateTimeFormatter.ISO_INSTANT);

			modifiedQuery = sqlQuery1.replaceAll(tableName, formattedTableName);

			String[] parts = modifiedQuery.split("\\s+"); // Split by whitespace

			boolean tableNameFound = false;
			boolean whereInserted = false;

			for (int i = 0; i < parts.length; i++) {
				String word = parts[i];
				// Append the current word to the query
				modifiedQuery1.append(word);

				// Check if the current word is the table name
				if (word.equalsIgnoreCase("\"" + tableName + "\"")) {
					tableNameFound = true;
					// Look ahead to see if the next word is WHERE
					if (i + 1 < parts.length && parts[i + 1].equalsIgnoreCase("where")) {
						// Do not append newWord1 here, it will be handled when WHERE is found
					} else {
						// If WHERE is not the next word, append newWord1
						modifiedQuery1.append(" ").append("where \"@timestamp\" > '" + isoTimestamp
								+ "'  and \"@timestamp\" < '" + isoTimestamp1 + "'");
						tableNameFound = false; // Reset flag as we've handled the table name
					}
				}
				// Check if the current word is WHERE and we've previously found the table name
				else if (word.equalsIgnoreCase("where") && tableNameFound) {
					modifiedQuery1.append(" ").append("\"@timestamp\" > '" + isoTimestamp + "'  and \"@timestamp\" < '"
							+ isoTimestamp1 + "' and");
					whereInserted = true;
					tableNameFound = false; // Reset flag as we've handled WHERE after the table name
				}

				// Add a space after each word, except the last one
				if (i < parts.length - 1) {
					modifiedQuery1.append(" ");
				}
			}

			if (tableNameFound && !whereInserted) {
				modifiedQuery1.append(
						"where \"@timestamp\" > '" + isoTimestamp + "'  and \"@timestamp\" < '" + isoTimestamp1 + "'");
				System.out.println("inside tableNameFound timestamp insert" + modifiedQuery1);
			}

			if (sqlQuery1.contains("*")) {
				if (sqlQuery1.contains("where")) {

					modifiedQuery1.append("and \"@timestamp\" > '" + isoTimestamp + "'  and \"@timestamp\" < '"
							+ isoTimestamp1 + "'");
				}
				if (!sqlQuery1.contains("where")) {
					modifiedQuery1.append("where \"@timestamp\" > '" + isoTimestamp + "'  and \"@timestamp\" < '"
							+ isoTimestamp1 + "'");
				}

				System.out.println("inside  sqlQuery1 timestamp insert" + modifiedQuery1);
			}

			modifiedQuery = replaceEndingAsterisks(modifiedQuery1.toString().replace("\"", "\\\""));

			// query
			System.out.println("Modified Query:::: " + modifiedQuery.toString().trim());

//			System.out.println("savedQuery :::: " + savedQuery.toString().trim());

//	        RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("docid").gt(threshold);

			String jsonQuery = null;
			if (flagtag == false) {

				System.out.println("inside false flag:::::" + flagtag);
				jsonQuery = replaceEndingAsterisks(queriesListByTag);

				System.out.println("formatted jsonquery::::::::::" + jsonQuery);
				jsonQuery = jsonQuery.replaceAll(tableName, formattedTableName);
				jsonQuery = jsonQuery.toString().replace("\"", "\\\"");

				int lastIndex = jsonQuery.lastIndexOf("*");

				int firstIndex = jsonQuery.indexOf("*");

				// Replacing the last * with an empty string
				if (lastIndex != firstIndex) {
					jsonQuery = jsonQuery.substring(0, lastIndex) + jsonQuery.substring(lastIndex + 1);
				}

				System.out.println("final json converted query:::::::" + jsonQuery);

			} else {
				System.out.println("inside true flag::::::::" + flagtag);

				jsonQuery = modifiedQuery;
				int lastIndex = jsonQuery.lastIndexOf("*");
				int firstIndex = jsonQuery.indexOf("*");

				if (lastIndex != firstIndex) {
					jsonQuery = jsonQuery.substring(0, lastIndex) + jsonQuery.substring(lastIndex + 1);
					System.out.println("jsonQuery:::::::::::::::::::::" + jsonQuery);

				}

			}
//			if (flagtag == false) {
//
//				System.out.println("jsonQuery replacing *:::::::" + jsonQuery);
//				jsonQuery = replaceEndingAsterisks(jsonQuery);
//				System.out.println("converted query replace trailing *"+jsonQuery);
//
//			}

			System.out.println("jsonQuery::::::sout" + jsonQuery);

			String jsonPayload = "{\"query\":\"" + jsonQuery + "\"}";
			;

			System.out.println("jsonPayload:::::::new " + jsonPayload.toString().trim());

			Request request = new Request("POST", "/_sql?format=json");
			request.setJsonEntity(jsonPayload);
			Response response = null;
			String result = "";
			// Execute the request
			try {

				response = ElasticConnection.getConnection().getLowLevelClient().performRequest(request);
				String responseBody = EntityUtils.toString(response.getEntity(), StandardCharsets.UTF_8);
				List<List<String>> columns = new ArrayList<>();
				List<List<String>> rows = new ArrayList<>();

				ObjectMapper objectMapper = new ObjectMapper();
				JsonNode rootNode = objectMapper.readTree(responseBody);
				Set<String> uniqueColumns = new LinkedHashSet<>(); // Use LinkedHashSet to preserve order
				// List<JsonNode> rows = new ArrayList<>();
				System.out.println("rootNode status:" + rootNode.get("status"));
				if (rootNode.has("rows") && rootNode.has("columns")) {
					// Extract columns
					for (JsonNode columnNode : rootNode.get("columns")) {
						List<String> columnsData = new ArrayList<>();
						for (JsonNode cellNode : columnNode) {
							columnsData.add(cellNode.asText());
						}

						// Add the first element (column name) to the set of unique columns
						uniqueColumns.add(columnsData.get(0));
					}

					// Add unique columns to the result list
					// columns.add(uniqueColumns);

					// Extract rows
					JsonNode rowsNode = rootNode.get("rows");
					for (JsonNode rowNode : rowsNode) {
						List<String> rowData = new ArrayList<>();
						for (JsonNode cellNode : rowNode) {
//							rowData.add(cellNode.asText());

							if (cellNode == null) {
//								System.out.println("inside null found");
								rowData.add("NA");
							} else {
//								System.out.println("inside not found");
//								System.out.println("cell value" + cellNode.asText());

								if (cellNode.asText() == "null" || cellNode.asText() == null) {
//									System.out.println("inside second null found");
									rowData.add("NA");
								} else {
									rowData.add(cellNode.asText());
								}

							}
						}
						// JsonNode rowJson = convertListToJson(rowData, objectMapper);
						rows.add(rowData);

					}
				}

				// Print columns and rows
//				System.out.println("Columns: " + uniqueColumns);
//				System.out.println("Rows: " + rows);

				JSONObject obj = new JSONObject();
				obj.put("columns", uniqueColumns);
				obj.put("rows", rows);
				arr.put(obj);

			} catch (Exception e) {
				result = "Bad";
				arr.put(result);
			}
//			System.out.println("response: " + arr);

			// Read and print the response

		} catch (Exception e) {
			e.printStackTrace();
			System.err.println("Error connecting to Elasticsearch: " + e.getMessage());
		}
		ElasticConnection.closeconnection();
//		System.out.println("response after query::::");
		return arr;
	}

	private static String replaceEndingAsterisks(String input) {
		// Replace all asterisks (*) at the end of the string with an empty string
		return input.replaceAll("\\*+$", "");
	}

	private static String replaceEndingAsterisksForexisting(String input) {
		int lastIndex = input.lastIndexOf("*");
		if (lastIndex != -1 && lastIndex == input.length() - 1) {
			// If last character is *, remove it
			return input.substring(0, lastIndex);
		}
		return input;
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
			logger.severe("Error connecting to Elasticsearch: " + e.getMessage());
		}
		ElasticConnection.closeconnection();
		// System.out.println("arr viewAllEventListingdistinctrule:"+arr);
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
			logger.severe(
					"Error connecting to Elasticsearch in viewAllEventListingDistinctRuleName: " + e.getMessage());
		} finally {
			ElasticConnection.closeconnection();
		}

		System.out.println("arr viewAllEventListingDistinctRuleName: " + arr);

		return arr;
	}

	public String viewAllEventListing4particulaidalert1(String documentId) {
		JSONArray arr = new JSONArray();
		String resultJson = " ";

		try {
			logger.info("Connected to Elasticsearch cluster.");

			// Create a search request to retrieve the document by _id
			SearchRequest searchRequest = new SearchRequest();
			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();

			// Use a match query to search for documents by _id
			searchSourceBuilder.query(QueryBuilders.matchQuery("_id", documentId));

			// searchRequest.source(searchSourceBuilder);

			// Execute the search request
//			SearchResponse searchResponseanti = ElasticConnection.searchrequest(searchSourceBuilder,
//					ElasticConnection.ANTIAPT_INDEX);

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
			// System.out.println("Document SOUT1: " + hitsList);
			ObjectMapper objectMapper = new ObjectMapper();

			// Convert the hitsMap to JSON string
			// resultJson = objectMapper.writeValueAsString(hitsMap);
			resultJson = objectMapper.writerWithDefaultPrettyPrinter().writeValueAsString(hitsList);
			resultJson = resultJson.substring(resultJson.indexOf("[") + 1, resultJson.lastIndexOf("]") - 1);
			resultJson = resultJson.replaceAll("kibana.", "");
//			 String searchTerm = "192.168.0.59";
//
//		        // Parse the JSON string
//		
//		        try {
//		            JsonNode rootNode = objectMapper.readTree(resultJson);
//
//		            // Search for the key or value
//		         searchJson(rootNode, searchTerm);
//		        } catch (Exception e) {
//		            e.printStackTrace();
//		        }
			// Print the JSON string containing all hits
			// System.out.println(resultJson);

			// System.out.println(objectMapper.writerWithDefaultPrettyPrinter().writeValueAsString(resultJson));

		} catch (IOException e) {
			e.printStackTrace();
			logger.severe("Error connecting to Elasticsearch: " + e.getMessage());
		}
		ElasticConnection.closeconnection();
		// System.out.println();
		return resultJson;
	}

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
			logger.severe("Error connecting to Elasticsearch: " + e.getMessage());
		}
		ElasticConnection.closeconnection();
		// System.out.println();
		return resultJson;

	}

	public JSONArray viewAllEventListing4_bk() {
		JSONArray arr = new JSONArray();
		// List<String> hostnames = DeviceType.list;
		// System.out.println("hostnames:"+hostnames);
		// for (String host : hostnames) {
		try {

//			SearchRequest searchRequest=

			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();

			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();

			// Add a "must" clause to match the host using a wildcard pattern on all fields
			List<String> list = DeviceType.list;
			TermsQueryBuilder termsQuery1 = null;

			// Apply the RangeQueryBuilder to filter by timestamp within a specified date
			// range

			RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");
			boolQuery.must(rangeQuery);
			boolQuery.must(QueryBuilders.existsQuery("message"));
			// boolQuery.must(termsQuery1);
			searchSourceBuilder.query(boolQuery);

			searchSourceBuilder.sort("@timestamp", SortOrder.DESC);
			searchSourceBuilder.size(500);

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
				OffsetDateTime offsetDateTime = OffsetDateTime.parse(isoInstantString);

				// Convert to Indian timezone
				ZonedDateTime indianTimestamp = offsetDateTime.atZoneSameInstant(ZoneId.of("Asia/Kolkata"));

				// Define the format for the Indian timestamp
				DateTimeFormatter indianTimestampFormat = DateTimeFormatter.ofPattern("dd-MM-yyyy HH:mm:ss.SSS");

				// Format the ZonedDateTime to the Indian timestamp format
				String indianTimestampString = indianTimestamp.format(indianTimestampFormat);

				// Use 'indianTimestampString' as needed
				// System.out.println("Indian Timestamp: " + indianTimestampString);

				if (sourceAsMap.get("message") != null) {

					JSONObject obj = new JSONObject();
					// obj.put("Message", sourceAsMap.get("message").toString().replaceAll("\\s+", "
					// "));
					obj.put("Message", sourceAsMap.get("message").toString().replaceAll("\\s+", " ")
							.replaceAll("(.{100})", "$1\n"));
					obj.put("DateTime", indianTimestampString);
					obj.put("Type1",
							"<a href='#' data-toggle='modal' data-target='#actionTakenModel'onclick='myFunction(\"" + id
									+ "\")'><i class='fa fa-solid fa-expand'></i></a>");
//					if (sourceAsMap.containsKey("host")) {
//					Map<Object, Object> objectip = (Map<Object, Object>) sourceAsMap.get("host");
//					
//					Object ipObject =	objectip.get("ip") ;
//                    String ipV4 ="NA" ;
//                    if (ipObject != null) {
//                    	   System.out.println("[INFO] NOT NULL []" + ipObject);
//                        if (ipObject instanceof JSONArray) {
//
//                          System.out.println("[INFO] String []" + ipObject);
//
//                            for (Object str : (JSONArray) ipObject) {
//                                System.out.println("" + str);
//
//                                InetAddress address = InetAddress.getByName((String) str);
//
//                                if (address instanceof Inet4Address) {
//                                	ipV4 = (String) str;
//                                    // your IP is IPv4
//                                } else if (address instanceof Inet6Address) {
//                                    //    ipv6 = (String) str;
//                                    // your IP is IPv6
//                                }
//
//                            }
//                        } else if(ipObject instanceof String[]){
//
//                        	  System.out.println("--->" + ipObject);
//                        	for (String str : (String[]) ipObject) {
//                                System.out.println("" + str);
//
//                                InetAddress address = InetAddress.getByName((String) str);
//
//                                if (address instanceof Inet4Address) {
//                                	ipV4 = (String) str;
//                                    // your IP is IPv4
//                                } else if (address instanceof Inet6Address) {
//                                    //    ipv6 = (String) str;
//                                    // your IP is IPv6
//                                }
//                        	}
//                        	} else if(ipObject instanceof ArrayList) {
//                        		
//                        		
//                        		for (String str : (ArrayList<String>) ipObject) {
//                                    System.out.println("" + str);
//
//                                    InetAddress address = InetAddress.getByName((String) str);
//
//                                    if (address instanceof Inet4Address) {
//                                    	ipV4 = (String) str;
//                                        // your IP is IPv4
//                                    } else if (address instanceof Inet6Address) {
//                                        //    ipv6 = (String) str;
//                                        // your IP is IPv6
//                                    }
//                        		
//                        	} 
//                        	
//                        } else {
//                            	
//                              	ipV4 = (String) ipObject;           
//                            }
//
//                        	
//                               	
//                        	
//            
//                        
//                    	obj.put("Hostip", ipV4);
//                    } else {
//                    	
//                    	
//                    	  System.out.println("[INFO] String []" + obj);
//                    }
//					
//					
//					}
//					else {
//						obj.put("Hostip", "NA");
//					}
					if (sourceAsMap.containsKey("host")) {
						Map<Object, Object> objectip = (Map<Object, Object>) sourceAsMap.get("host");

						Object ipObject = objectip.get("ip");
						String ipV4 = "NA";
						if (ipObject != null) {
							// System.out.println("[INFO] NOT NULL []" + ipObject);
							if (ipObject instanceof JSONArray) {

								// System.out.println("[INFO] String []" + ipObject);

								for (Object str : (JSONArray) ipObject) {
									// System.out.println("[INFO] JSONArray []" + str);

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
									// System.out.println("String[]::::::::::" + str);

									InetAddress address = InetAddress.getByName((String) str);

									if (address instanceof Inet4Address) {
										ipV4 = (String) str;

										// System.out.println("inside host ip Inet4Address::::::::::");
										// your IP is IPv4
									} else if (address instanceof Inet6Address) {
										// System.out.println("inside host ip Inet6Address::::::::::");
										// ipv6 = (String) str;
										// your IP is IPv6
									}
								}
							} else if (ipObject instanceof ArrayList) {

								for (String str : (ArrayList<String>) ipObject) {
									// System.out.println("host ArrayList::::::::::" + str);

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
								// System.out.println("inside string hostval::::::::::");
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
							// System.out.println("[INFO] hostname" + obj);

						}

					} else {
						obj.put("Hostip", "NA");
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
			}
			// Process the searchResponse here and add results to the JSONArray "arr"

		} catch (Exception e) {
			e.printStackTrace();
			System.out.println("All Event Listing error");
			System.err.println("Error connecting to Elasticsearch: " + e.getMessage());
		}
		// }
		// System.out.println( " [INFO] complete dataofrom els "+arr.toString());
		ElasticConnection.closeconnection();
		return arr;
	}

	public static String capitalizeFirstLetter(String input) {
		if (input == null || input.isEmpty()) {
			return input;
		}
		return input.substring(0, 1).toUpperCase() + input.substring(1);
	}

	private static String convertToDesiredFormat(String dynamicQuery) {
		// Split the dynamicQuery into parts using a regular expression to handle
		// various separators
		String[] parts = dynamicQuery.split(":(?=(?:[^\"]*\"[^\"]*\")*[^\"]*$)", 2);

		// Check if there are two parts (field and value)
		if (parts.length == 2) {
			String value = parts[1].trim(); // Get the value without leading/trailing spaces
			// Convert the value to uppercase and format it with double quotes
			String formattedValue = "\\\"" + value + "\\\"";
			return parts[0].trim() + ": " + formattedValue;
		} else {
			// If the query doesn't have the expected format, return it as-is
			return dynamicQuery;
		}
	}

//	public JSONArray searchDAO(String query) {
//		JSONArray arr = new JSONArray();
//
//		try {
//			System.out.println("query:" + query);
//			String formattedQuery = convertToDesiredFormat(query);
//			System.out.println("formattedQuery:" + formattedQuery);
//			// for (String host : hostnames) {
//			// Create a search source builder
//			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
//
//			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();
//
//			RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");
//			boolQuery.must(rangeQuery);
//			// boolQuery.must(QueryBuilders.termsQuery("host.ip.keyword", host));
//			// searchSourceBuilder.query(QueryBuilders.queryStringQuery(query));
//
//			// searchSourceBuilder.query(boolQuery);
////                 searchSourceBuilder.query(QueryBuilders.boolQuery()
////                 .must(QueryBuilders.queryStringQuery(formattedQuery))
////                 .filter(rangeQuery)); 
//			BoolQueryBuilder boolQueryBuilder = QueryBuilders.boolQuery();
//
//			// Split the user input into conditions
//			String[] conditions = query.split("\\s*(and|or)\\s*");
//
//			for (String condition : conditions) {
//				// Split each condition into field and value
//				String[] parts = condition.split(":", 2);
//
//				if (parts.length == 2) {
//					String field = parts[0].trim();
//					String value = parts[1].trim();
//
//					// Determine the operator based on the original user input
//					if (query.contains("or")) {
//						boolQueryBuilder.should(QueryBuilders.matchQuery(field, value));
//					} else if (query.contains("and")) {
//						boolQueryBuilder.must(QueryBuilders.matchQuery(field, value));
//					} else if (!(query.contains("and") || query.contains("or"))) {
//						boolQueryBuilder.must(QueryBuilders.matchQuery(field, value));
//
//					}
//				}
//			}
//
//			searchSourceBuilder.sort("@timestamp", SortOrder.DESC);
//			searchSourceBuilder.size(200);
//
//			searchSourceBuilder.query(boolQueryBuilder);
//
//			// Execute the search request
//			SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder);
//			SearchHits hits = searchResponse.getHits();
//			System.out.println("[INFO] total hist " + hits.getTotalHits());
//			if (hits.getTotalHits().value > 0) {
//
//				for (SearchHit hit : hits.getHits()) {
//					// Access and process each document
//					// String documentSource = hit.getSourceAsString();
//					String id = hit.getId();
//					Map<String, Object> sourceAsMap = hit.getSourceAsMap();
//					// System.out.println("[INFO] data "+id+" : "+sourceAsMap.toString());
//					String isoInstantString = sourceAsMap.get("@timestamp").toString(); // Example ISO Instant
//
//					// Parse the ISO Instant string into an Instant object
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
//
//					if (sourceAsMap.get("message") != null) {
//
//						JSONObject obj = new JSONObject();
//						// obj.put("Message", sourceAsMap.get("message").toString());
//						// obj.put("Message", sourceAsMap.get("message").toString().replaceAll("\\s+", "
//						// "));
//						obj.put("Message", sourceAsMap.get("message").toString().replaceAll("\\s+", " ")
//								.replaceAll("(.{100})", "$1\n"));
//						obj.put("DateTime", indianTimestampString);
//						obj.put("Type1",
//								"<a href='#' data-toggle='modal' data-target='#actionTakenModel'onclick='myFunction(\""
//										+ id + "\")'><i class='fa fa-solid fa-expand'></i></a>");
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
//								obj.put("Hostip", ipV4);
//							} else {
//
//								if (objectip.containsKey("hostname")) {
//
//									obj.put("Hostip", objectip.get("hostname"));
//								} else if (objectip.containsKey("name")) {
//									obj.put("Hostip", objectip.get("name"));
//								} else {
//									obj.put("Hostip", "NA");
//								}
//								System.out.println("[INFO] String []" + obj);
//
//							}
//
//						} else {
//							obj.put("Hostip", "NA");
//						}
//						if (sourceAsMap.containsKey("event")) {
//							Map<Object, Object> object4 = (Map<Object, Object>) sourceAsMap.get("event");
//							if (object4.containsKey("action")) {
//								// System.out.println(" event.action is present in the HashMap.");
//								String capitalizedString = "";
//								if (object4.get("action").toString() == null) {
//									capitalizedString = "NA";
//								} else {
//									if (object4.get("action").toString().contains("(")) {
//
//										capitalizedString = object4.get("action").toString().substring(0,
//												object4.get("action").toString().indexOf("("));
//
//									} else {
//										capitalizedString = capitalizeFirstLetter(object4.get("action").toString());
//									}
//								}
//								obj.put("Action", capitalizedString);
//							} else {
//								// System.out.println( "event.action is not present in the HashMap.");
//								obj.put("Action", "NA");
//							}
//						} else {
//							// System.out.println( "event.action is not present in the HashMap.");
//							obj.put("Action", "NA");
//						}
//						arr.put(obj);
//					}
//				}
//			} else {
//			}
//			// Process the searchResponse here and add results to the JSONArray "arr"
//			System.out.println("Search aaaaaaaaaaaarr:" + arr);
//		} catch (Exception e) {
//			e.printStackTrace();
//			System.err.println("Error connecting to Elasticsearch: " + e.getMessage());
//		}
//		ElasticConnection.closeconnection();
//		return arr;
//	}

	private static String modifyQuery(String inputText) {
		// Use regex to identify values after colon that are not numeric
		String modifiedQuery = inputText.replaceAll(":([^\\d]+)", ":\\\"$1\\\"");
		return modifiedQuery;
	}

	private static void searchJson(JsonNode node, String searchTerm) {
		if (node.isObject()) {
			// If the current node is an object, check if it contains the search term
			node.fields().forEachRemaining(entry -> {
				if (entry.getKey().contains(searchTerm) || entry.getValue().toString().contains(searchTerm)) {
					System.out.println("Key1: " + entry.getKey() + ", Value: " + entry.getValue());
				}

				// Recursively search the child nodes
				searchJson(entry.getValue(), searchTerm);
			});
		} else if (node.isArray()) {
			// If the current node is an array, iterate through the elements
			for (JsonNode element : node) {
				// Recursively search the child nodes
				searchJson(element, searchTerm);
			}
		}
	}

	
	public String insertQuerywithTag(String query, String FromDate, String toDate, String title, String Description,
			String tags) {
		String result = null;

		String indexName = AppData.QUERY_INDEX;
		String checkQuery = query;

		SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd");
		String query2 = null;

//		queryConver

		JSONArray queryfilters = null;

		if (query.contains("\"@timestamp\"")) {
			System.out.println("!query.contains(\"\"@timestamp\"\")" + !query.contains("\"@timestamp\""));

			if (query.contains("@timestamp")) {
				queryfilters = queryfilters(query, FromDate, toDate);
				if (queryfilters.length() > 0) {
					query2 = query;
				}

			} else {
				queryfilters = queryfilters(query, FromDate, toDate);
				if (queryfilters.length() > 0) {
					query2 = query;
				}
			}

		}

		else {
			System.out.println("query.contains(\"\"@timestamp\"\")" + query.contains("\"@timestamp\""));
			System.out.println("query:" + query + "fromdate:" + FromDate + "toDate:" + toDate);
			String currentDate = sdf.format(new Date());
			if (FromDate == null || FromDate.equalsIgnoreCase(" ") || FromDate.equalsIgnoreCase("")) {

				FromDate = currentDate + "T00:00:00";

			}
			if (toDate == null || toDate.equalsIgnoreCase(" ") || toDate.equalsIgnoreCase("")) {
				System.out.println(" FromDate null ");
				toDate = currentDate + "T23:59:59";
			}
			LocalDateTime istDateTime = LocalDateTime.parse(FromDate,
					DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss"));
			String isoTimestamp = istDateTime.atZone(ZoneId.of("Asia/Kolkata")).withZoneSameInstant(ZoneId.of("UTC"))
					.format(DateTimeFormatter.ISO_INSTANT);
			LocalDateTime istDateTime1 = LocalDateTime.parse(toDate,
					DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss"));

			String isoTimestamp1 = istDateTime1.atZone(ZoneId.of("Asia/Kolkata")).withZoneSameInstant(ZoneId.of("UTC"))
					.format(DateTimeFormatter.ISO_INSTANT);
			String modifiedQuery = "";
//			String querystr=;

			if (query.contains("where")) {
				query2 = query + " and \"@timestamp\" > '" + isoTimestamp + "' and \"@timestamp\" < '" + isoTimestamp1
						+ "'";
			} else {
				query2 = query + " where \"@timestamp\" > '" + isoTimestamp + "' and \"@timestamp\" < '" + isoTimestamp1
						+ "'";

			}
		}

//		if (checkQuery.contains("from")) {
//			String tableName = extractTableName(query);
//
//			System.out.println("tableName:" + tableName);
////			String formattedTableName = tableName;
//			String formattedTableName = tableName;
//
//			System.out.println("formattedTableName" + formattedTableName);
//
//			modifiedQuery = query.replaceAll(tableName, formattedTableName);
//			StringBuilder modifiedQuery1 = new StringBuilder();
//			String[] parts = modifiedQuery.split("\\s+"); // Split by whitespace
//
//			boolean tableNameFound = false;
//			boolean whereInserted = false;
//
//			for (int i = 0; i < parts.length; i++) {
//				String word = parts[i];
//				// Append the current word to the query
//				modifiedQuery1.append(word);
//
//				// Check if the current word is the table name
//				if (word.equalsIgnoreCase(tableName)) {
//					tableNameFound = true;
//					// Look ahead to see if the next word is WHERE
//					if (i + 1 < parts.length && parts[i + 1].equalsIgnoreCase("where")) {
//						// Do not append newWord1 here, it will be handled when WHERE is found
//
//					} else {
//						System.out.println("inside where not found ");
//
//						// If WHERE is not the next word, append newWord1
//						modifiedQuery1.append(" ").append("where \"@timestamp\" > '" + isoTimestamp
//								+ "'  and \"@timestamp\" < '" + isoTimestamp1 + "'");
//						tableNameFound = false; // Reset flag as we've handled the table name
//					}
//				}
//				// Check if the current word is WHERE and we've previously found the table name
//				else if (word.equalsIgnoreCase("where") && tableNameFound) {
//					System.out.println("word.equalsIgnoreCase(\"where\") && tableNameFound");
//					System.out.println("inside where  found query");
//					modifiedQuery1.append(" ").append("\"@timestamp\" > '" + isoTimestamp + "'  and \"@timestamp\" < '"
//							+ isoTimestamp1 + "' and");
//					whereInserted = true;
//					tableNameFound = false; // Reset flag as we've handled WHERE after the table name
//				}
//
//				// Add a space after each word, except the last one
//				if (i < parts.length - 1) {
//					modifiedQuery1.append(" ");
//				}
//			}
//
//			if (tableNameFound && !whereInserted) {
//				System.out.println("tableNameFound && !whereInserted");
//				modifiedQuery1.append(
//						"where \"@timestamp\" > '" + isoTimestamp + "'  and \"@timestamp\" < '" + isoTimestamp1 + "'");
//			}
//
//			modifiedQuery = modifiedQuery1.toString().trim();
//			System.out.println("Modified Query:::: " + modifiedQuery.toString().trim());
//
//		} else {
//			modifiedQuery = query;
//		}

//	      LocalDateTime istDateTimefromDate = LocalDateTime.parse(FromDate, DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss"));
//	        LocalDateTime istDateTimeTodate = LocalDateTime.parse(toDate, DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss"));

//		ZonedDateTime istZonedDateTime = istDateTime.atZone(ZoneId.of("Asia/Kolkata"));
//		ZonedDateTime istZonedDateTime1 = istDateTime1.atZone(ZoneId.of("Asia/Kolkata"));
//
//		ZonedDateTime utcZonedDateTime = istZonedDateTime.withZoneSameInstant(ZoneId.of("UTC"));
//		ZonedDateTime utcZonedDateTime1 = istZonedDateTime1.withZoneSameInstant(ZoneId.of("UTC"));
//
//		long daysDifference = ChronoUnit.DAYS.between(utcZonedDateTime.toLocalDate(), utcZonedDateTime1.toLocalDate());

		GetIndexRequest request = new GetIndexRequest(indexName);

		boolean indexExists = false;
		try {
			indexExists = ElasticConnection.getConnection().indices().exists(request, RequestOptions.DEFAULT);
		} catch (IOException e) {
			e.printStackTrace();
		}

		if (indexExists) {

			String[] fieldsToFetch = { "query", "Tag", "Title" };
			SearchRequest searchRequest = new SearchRequest(AppData.QUERY_INDEX);
			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			searchSourceBuilder.fetchSource(fieldsToFetch, null);

			String finalquery = query2.trim();
			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();

//			TermQueryBuilder QueryTerm = QueryBuilders.termQuery("query.keyword", modifiedQuery);
			TermQueryBuilder Tagterm = QueryBuilders.termQuery("Title.keyword", title.trim());
//			boolQuery.should(QueryTerm);
			boolQuery.should(Tagterm);
			searchSourceBuilder.trackTotalHits(true);
			searchSourceBuilder.query(boolQuery);

			searchRequest.source(searchSourceBuilder);

			SearchResponse searchResponse = null;
			long totalDocumentCountSum = 0;
			try {
				searchResponse = ElasticConnection.getConnection().search(searchRequest, RequestOptions.DEFAULT);
				totalDocumentCountSum = searchResponse.getHits().getTotalHits().value;
				System.out.println("total hits::::" + totalDocumentCountSum);
			} catch (IOException e1) {
				// TODO Auto-generated catch block
				e1.printStackTrace();
			}

			if (totalDocumentCountSum > 0) {
				result = "Duplicate found";
			} else if (totalDocumentCountSum == 0) {
				try {

					JSONObject jsonobject = new JSONObject();

					ZonedDateTime now = ZonedDateTime.now();
					DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'");
					String timestamp = formatter.format(now);
					String replacedquery = query2.trim(); // Regular expression to remove leading spaces
					System.out.println("replacedquery query:::" + replacedquery);
					jsonobject.put("query", replacedquery);
					jsonobject.put("timestamp", timestamp);
					jsonobject.put("Title", title);
					jsonobject.put("Description", Description);
					jsonobject.put("Tag", tags);
//					String tag = null;
//					System.out.println("replacedquery:::::" + replacedquery);
					System.out.println("replacedquery.contains(event.action=User Login Failed)"
							+ replacedquery.contains("event.action='User Login Failed'"));
					System.out.println("replacedquery.contains(event.action=User Login Success)"
							+ replacedquery.contains("event.action='User Login Success'"));

//					if (replacedquery.contains("event.action='User Login Failed'") == true) {
//						System.out.println("inside failed logins");
//						if (daysDifference == 1) {
//							tag = "Login Failed Today";
//						} else if (daysDifference > 1) {
//							tag = "Login Failed of last " + daysDifference + " Days";
//						} else {
//							tag = "Login Failed Today";
//						}
//
//					}
//
//					else if (replacedquery.contains("event.action='User Login Success'") == true) {
//
//						System.out.println("inside Success logins");
//						if (daysDifference == 1) {
//
//							tag = "Login Success Today";
//						} else if (daysDifference > 1) {
//							tag = "Login Success of last " + daysDifference + " Days";
//						} else {
//							tag = "Login Success Today";
//						}
//
//					}
//
//					else if (replacedquery.contains("event.action='Windows Firewall Setting Changed'")) {
//
//						System.out.println("inside Windows Firewall Setting Changed");
//
//						if (daysDifference == 1) {
//
//							tag = "Windows Firewall Setting Changed Off Events Today";
//						} else if (daysDifference > 1) {
//							tag = "Windows Firewall Setting Changed Off Events of last " + daysDifference + " Days";
//						} else {
//							tag = "Windows Firewall Setting Changed Off Events Today";
//						}
//
//					}
//
//					else if (replacedquery.contains("event.action='Application Terminated'")) {
//
//						System.out.println("inside Application Terminated");
//
//						if (daysDifference == 1) {
//
//							tag = "Application Closed Today";
//						} else if (daysDifference > 1) {
//							tag = "Application Closed  of last " + daysDifference + " Days";
//						} else {
//							tag = "Application Closed Today";
//						}
//					}
//
//					else {
//
//					}
//					if (tag != null) {
//						jsonobject.put("Tag", tag);
//					}

					System.out.println("final json array::" + jsonobject);

					IndexResponse indexResponse = null;
					IndexRequest indexRequest = null;

					try {
						indexRequest = new IndexRequest(AppData.QUERY_INDEX).source(jsonobject.toString(),
								XContentType.JSON);

						indexResponse = ElasticConnection.getConnection().index(indexRequest, RequestOptions.DEFAULT);

					} catch (Exception e) {
						result = "success";
						e.printStackTrace();
					}

				} catch (Exception e) {
					e.printStackTrace();
				}
			}

		}

		else {
			try {

				JSONObject jsobobject = new JSONObject();

				ZonedDateTime now = ZonedDateTime.now();
				DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'");
				String timestamp = formatter.format(now);
				String finalquery = query2.trim();
				System.out.println("finalquery query:::" + finalquery);
				// Regular expression to remove leading spaces

				jsobobject.put("query", finalquery);
				jsobobject.put("timestamp", timestamp);

				jsobobject.put("Title", title);
				jsobobject.put("Description", Description);
				jsobobject.put("Tag", tags);
//				System.out.println("finalquery:::::" + finalquery);

				System.out.println("final json array::" + jsobobject);

				IndexResponse indexResponse = null;
				IndexRequest indexRequest = null;

				try {
					indexRequest = new IndexRequest(AppData.QUERY_INDEX).source(jsobobject.toString(),
							XContentType.JSON);

					indexResponse = ElasticConnection.getConnection().index(indexRequest, RequestOptions.DEFAULT);

				} catch (Exception e) {
					result = "success";
					e.printStackTrace();
				}

			} catch (Exception e) {
				e.printStackTrace();
			}
		}

		return result;

	}

	public String insertQuerywithTag_bk(String query, String FromDate, String toDate, String title, String Description,
			String tags) {
		String result = null;

		String indexName = AppData.QUERY_INDEX;
		String checkQuery = query;

		SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd");
		System.out.println("query:" + query + "fromdate:" + FromDate + "toDate:" + toDate);
		String currentDate = sdf.format(new Date());
		if (FromDate == null || FromDate.equalsIgnoreCase(" ") || FromDate.equalsIgnoreCase("")) {

			FromDate = currentDate + "T00:00:00";

		}
		if (toDate == null || toDate.equalsIgnoreCase(" ") || toDate.equalsIgnoreCase("")) {
			System.out.println(" FromDate null ");
			toDate = currentDate + "T23:59:59";
		}
		LocalDateTime istDateTime = LocalDateTime.parse(FromDate, DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss"));
		String isoTimestamp = istDateTime.atZone(ZoneId.of("Asia/Kolkata")).withZoneSameInstant(ZoneId.of("UTC"))
				.format(DateTimeFormatter.ISO_INSTANT);
		LocalDateTime istDateTime1 = LocalDateTime.parse(toDate, DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss"));

		String isoTimestamp1 = istDateTime1.atZone(ZoneId.of("Asia/Kolkata")).withZoneSameInstant(ZoneId.of("UTC"))
				.format(DateTimeFormatter.ISO_INSTANT);
		String modifiedQuery = "";

		if (checkQuery.contains("from")) {
			String tableName = extractTableName(query);

			System.out.println("tableName:" + tableName);
//			String formattedTableName = tableName;
			String formattedTableName = tableName;

			System.out.println("formattedTableName" + formattedTableName);

			modifiedQuery = query.replaceAll(tableName, formattedTableName);
			StringBuilder modifiedQuery1 = new StringBuilder();
			String[] parts = modifiedQuery.split("\\s+"); // Split by whitespace

			boolean tableNameFound = false;
			boolean whereInserted = false;

			for (int i = 0; i < parts.length; i++) {
				String word = parts[i];
				// Append the current word to the query
				modifiedQuery1.append(word);

				// Check if the current word is the table name
				if (word.equalsIgnoreCase(tableName)) {
					tableNameFound = true;
					// Look ahead to see if the next word is WHERE
					if (i + 1 < parts.length && parts[i + 1].equalsIgnoreCase("where")) {
						// Do not append newWord1 here, it will be handled when WHERE is found

					} else {
						System.out.println("inside where not found ");

						// If WHERE is not the next word, append newWord1
						modifiedQuery1.append(" ").append("where \"@timestamp\" > '" + isoTimestamp
								+ "'  and \"@timestamp\" < '" + isoTimestamp1 + "'");
						tableNameFound = false; // Reset flag as we've handled the table name
					}
				}
				// Check if the current word is WHERE and we've previously found the table name
				else if (word.equalsIgnoreCase("where") && tableNameFound) {
					System.out.println("word.equalsIgnoreCase(\"where\") && tableNameFound");
					System.out.println("inside where  found query");
					modifiedQuery1.append(" ").append("\"@timestamp\" > '" + isoTimestamp + "'  and \"@timestamp\" < '"
							+ isoTimestamp1 + "' and");
					whereInserted = true;
					tableNameFound = false; // Reset flag as we've handled WHERE after the table name
				}

				// Add a space after each word, except the last one
				if (i < parts.length - 1) {
					modifiedQuery1.append(" ");
				}
			}

			if (tableNameFound && !whereInserted) {
				System.out.println("tableNameFound && !whereInserted");
				modifiedQuery1.append(
						"where \"@timestamp\" > '" + isoTimestamp + "'  and \"@timestamp\" < '" + isoTimestamp1 + "'");
			}

//			modifiedQuery = replaceEndingAsterisks(modifiedQuery1.toString().trim());

			modifiedQuery = modifiedQuery1.toString().replace("\"", "\\\"");
			System.out.println("Modified Query:::: " + replaceEndingAsterisks(modifiedQuery1.toString().trim()));

		} else {
			modifiedQuery = query;
		}

//	      LocalDateTime istDateTimefromDate = LocalDateTime.parse(FromDate, DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss"));
//	        LocalDateTime istDateTimeTodate = LocalDateTime.parse(toDate, DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss"));

//		ZonedDateTime istZonedDateTime = istDateTime.atZone(ZoneId.of("Asia/Kolkata"));
//		ZonedDateTime istZonedDateTime1 = istDateTime1.atZone(ZoneId.of("Asia/Kolkata"));
//
//		ZonedDateTime utcZonedDateTime = istZonedDateTime.withZoneSameInstant(ZoneId.of("UTC"));
//		ZonedDateTime utcZonedDateTime1 = istZonedDateTime1.withZoneSameInstant(ZoneId.of("UTC"));
//
//		long daysDifference = ChronoUnit.DAYS.between(utcZonedDateTime.toLocalDate(), utcZonedDateTime1.toLocalDate());

		GetIndexRequest request = new GetIndexRequest(indexName);

		boolean indexExists = false;
		try {
			indexExists = ElasticConnection.getConnection().indices().exists(request, RequestOptions.DEFAULT);
		} catch (IOException e) {
			e.printStackTrace();
		}

		if (indexExists) {

			String[] fieldsToFetch = { "query", "Tag", "Title" };
			SearchRequest searchRequest = new SearchRequest(AppData.QUERY_INDEX);
			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			searchSourceBuilder.fetchSource(fieldsToFetch, null);

			String finalquery = query.trim();
			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();

//			TermQueryBuilder QueryTerm = QueryBuilders.termQuery("query.keyword", modifiedQuery);
			TermQueryBuilder Tagterm = QueryBuilders.termQuery("Title.keyword", title.trim());
//			boolQuery.should(QueryTerm);
			boolQuery.should(Tagterm);
			searchSourceBuilder.trackTotalHits(true);
			searchSourceBuilder.query(boolQuery);

			searchRequest.source(searchSourceBuilder);

			SearchResponse searchResponse = null;
			long totalDocumentCountSum = 0;
			try {
				searchResponse = ElasticConnection.getConnection().search(searchRequest, RequestOptions.DEFAULT);
				totalDocumentCountSum = searchResponse.getHits().getTotalHits().value;
				System.out.println("total hits::::" + totalDocumentCountSum);
			} catch (IOException e1) {
				// TODO Auto-generated catch block
				e1.printStackTrace();
			}

			if (totalDocumentCountSum > 0) {
				result = "Duplicate found";
			} else if (totalDocumentCountSum == 0) {
				try {

					JSONObject jsonobject = new JSONObject();

					ZonedDateTime now = ZonedDateTime.now();
					DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'");
					String timestamp = formatter.format(now);
//					String replacedquery = modifiedQuery.trim(); // Regular expression to remove leading spaces
					String replacedquery = modifiedQuery.trim();
					replacedquery = replacedquery.replace("\\\"@timestamp\\\"", "\"@timestamp\"");

					System.out.println("replacedquery query:::" + replacedquery);
					jsonobject.put("query", replacedquery);
					jsonobject.put("timestamp", timestamp);
					jsonobject.put("Title", title);
					jsonobject.put("Description", Description);
					jsonobject.put("Tag", tags);
//					String tag = null;
//					System.out.println("replacedquery:::::" + replacedquery);
					System.out.println("replacedquery.contains(event.action=User Login Failed)"
							+ replacedquery.contains("event.action='User Login Failed'"));
					System.out.println("replacedquery.contains(event.action=User Login Success)"
							+ replacedquery.contains("event.action='User Login Success'"));

//					if (replacedquery.contains("event.action='User Login Failed'") == true) {
//						System.out.println("inside failed logins");
//						if (daysDifference == 1) {
//							tag = "Login Failed Today";
//						} else if (daysDifference > 1) {
//							tag = "Login Failed of last " + daysDifference + " Days";
//						} else {
//							tag = "Login Failed Today";
//						}
//
//					}
//
//					else if (replacedquery.contains("event.action='User Login Success'") == true) {
//
//						System.out.println("inside Success logins");
//						if (daysDifference == 1) {
//
//							tag = "Login Success Today";
//						} else if (daysDifference > 1) {
//							tag = "Login Success of last " + daysDifference + " Days";
//						} else {
//							tag = "Login Success Today";
//						}
//
//					}
//
//					else if (replacedquery.contains("event.action='Windows Firewall Setting Changed'")) {
//
//						System.out.println("inside Windows Firewall Setting Changed");
//
//						if (daysDifference == 1) {
//
//							tag = "Windows Firewall Setting Changed Off Events Today";
//						} else if (daysDifference > 1) {
//							tag = "Windows Firewall Setting Changed Off Events of last " + daysDifference + " Days";
//						} else {
//							tag = "Windows Firewall Setting Changed Off Events Today";
//						}
//
//					}
//
//					else if (replacedquery.contains("event.action='Application Terminated'")) {
//
//						System.out.println("inside Application Terminated");
//
//						if (daysDifference == 1) {
//
//							tag = "Application Closed Today";
//						} else if (daysDifference > 1) {
//							tag = "Application Closed  of last " + daysDifference + " Days";
//						} else {
//							tag = "Application Closed Today";
//						}
//					}
//
//					else {
//
//					}
//					if (tag != null) {
//						jsonobject.put("Tag", tag);
//					}

					System.out.println("final json array::" + jsonobject);

					IndexResponse indexResponse = null;
					IndexRequest indexRequest = null;

					try {
						indexRequest = new IndexRequest(AppData.QUERY_INDEX).source(jsonobject.toString(),
								XContentType.JSON);

						indexResponse = ElasticConnection.getConnection().index(indexRequest, RequestOptions.DEFAULT);

					} catch (Exception e) {
						result = "success";
						e.printStackTrace();
					}

				} catch (Exception e) {
					e.printStackTrace();
				}
			}

		}

		else {
			try {

				JSONObject jsobobject = new JSONObject();

				ZonedDateTime now = ZonedDateTime.now();
				DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'");
				String timestamp = formatter.format(now);

				String finalquery = modifiedQuery.trim();
				finalquery = finalquery.replace("\\\"@timestamp\\\"", "\"@timestamp\"");
				System.out.println("finalquery query:::" + finalquery);
				// Regular expression to remove leading spaces

				jsobobject.put("query", finalquery);
				jsobobject.put("timestamp", timestamp);

				jsobobject.put("Title", title);
				jsobobject.put("Description", Description);
				jsobobject.put("Tag", tags);
//				System.out.println("finalquery:::::" + finalquery);

				System.out.println("final json array::" + jsobobject);

				IndexResponse indexResponse = null;
				IndexRequest indexRequest = null;

				try {
					indexRequest = new IndexRequest(AppData.QUERY_INDEX).source(jsobobject.toString(),
							XContentType.JSON);

					indexResponse = ElasticConnection.getConnection().index(indexRequest, RequestOptions.DEFAULT);

				} catch (Exception e) {
					result = "success";
					e.printStackTrace();
				}

			} catch (Exception e) {
				e.printStackTrace();
			}
		}

		return result;

	}

//	public JSONArray viewAllEventListingdistinctrulename() {
//
//		JSONArray arr = new JSONArray();
//		try {
//			SearchRequest searchRequest = new SearchRequest();
//
//			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
//			searchSourceBuilder.query(QueryBuilders.matchAllQuery());
//
//			TermsAggregationBuilder aggregationBuilder = null;
//			String[] indices = ElasticConnection.indexExistNames();
//			String[] array;
//			for (int length = (array = indices).length, j = 0; j < length; ++j) {
//				String index2 = array[j];
//				if (index2.equalsIgnoreCase(AppData.ALERT_INDEX)) {
//					aggregationBuilder = AggregationBuilders.terms("distinct_values").field("kibana.alert.rule.name")
//							.size(100000);
//
//				} else {
//					aggregationBuilder = AggregationBuilders.terms("distinct_values")
//							.field("kibana.alert.rule.name.keyword").size(100000);
//				}
//
//				searchSourceBuilder.aggregation(aggregationBuilder);
//				searchRequest.source(searchSourceBuilder);
//				SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder, index2);
//
//				Terms distinctValues = searchResponse.getAggregations().get("distinct_values");
//				for (Terms.Bucket bucket : distinctValues.getBuckets()) {
//					String distinctValue = bucket.getKeyAsString();
//					arr.put(distinctValue);
//					System.out.println("Distinct Value rrrrrr: " + distinctValue);
//				}
//			}
//		} catch (Exception e) {
//			e.printStackTrace();
//			logger.severe(
//					"Error connecting to Elasticsearch in viewAllEventListingdistinctrulename: " + e.getMessage());
//		}
//		ElasticConnection.closeconnection();
//		System.out.println("arr viewAllEventListingdistinctrulename:" + arr);
//		return arr;
//
//	}

	// AllEventCollector1
	public JSONArray queryfilters(String query, String fromdate, String todate) {

		BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();
		String result = null;

		JSONArray arr = new JSONArray();
//			String query = null;
		String indexname = null;
		String fields = null;
		String conditions = null;
		String[] fieldsarr = null;
		if (query.contains("select")) {

			fields = query.substring(query.indexOf("select") + "select".length(), query.indexOf("from"));
			System.out.println("fields:::" + fields.trim());
			fieldsarr = fields.trim().split(",");
			System.out.println("fields" + fieldsarr);

		}
		JSONArray fieldcolarr = null;
		if (fieldsarr.length == 0 || fieldsarr == null) {
			fieldcolarr = new JSONArray();
		} else {
			fieldcolarr = new JSONArray(fieldsarr);
		}

		JSONObject column = new JSONObject();

		column.put("columns", fieldcolarr);
		if (query.contains("from") && query.contains("where")) {
			indexname = query.substring(query.indexOf("from") + "from".length() + 1, query.indexOf("where"));
			System.out.println("indexname" + indexname);

		}

		if (query.contains("from") && !query.contains("where")) {
			indexname = query.substring(query.indexOf("from") + "from".length() + 1, query.length());
			System.out.println("indexname" + indexname);

		}

		if (query.contains("where") && !query.contains("and") && !query.contains("or")) {
			System.out.println("inside where only");
			conditions = query.substring(query.indexOf("where") + "where".length(), query.length());
			System.out.println("conditions" + conditions);

			if (conditions.contains("=")) {
				String[] split = conditions.split("=");
				String field = split[0];
				String value = split[1];
				System.out.println(field + ":" + value);
				boolQuery.must(QueryBuilders.termQuery(field.trim(), value.replace("'", "").trim()));

			}

			if (conditions.contains(">")) {

				String[] split = conditions.split(">");
				String field = split[0];
				String value = split[1];
				System.out.println(field + ":" + value);

				LocalDateTime istDateTime = LocalDateTime.parse(value.trim(),
						DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss"));
				String isoTimestamp = istDateTime.atZone(ZoneId.of("Asia/Kolkata"))
						.withZoneSameInstant(ZoneId.of("UTC")).format(DateTimeFormatter.ISO_INSTANT);

				boolQuery.must(QueryBuilders.rangeQuery(field.trim()).gt(isoTimestamp.trim()));
			}

			if (conditions.contains("<")) {
				System.out.println("inside less and where");
				String[] split = conditions.split("<");
				String field = split[0];
				String value = split[1];
				System.out.println(field + ":" + value);
//				if(field=="@timestamp")

				LocalDateTime istDateTime = LocalDateTime.parse(value.trim(),
						DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss"));
				String isoTimestamp = istDateTime.atZone(ZoneId.of("Asia/Kolkata"))
						.withZoneSameInstant(ZoneId.of("UTC")).format(DateTimeFormatter.ISO_INSTANT);

				boolQuery.must(QueryBuilders.rangeQuery(field.trim()).lt(isoTimestamp));
			}
		}

		String andstring = query.substring(query.indexOf("where") + "where".length(), query.length());

		if (query.contains("where") && andstring.contains("and")) {

			conditions = query.substring(query.indexOf("where") + "where".length(), query.indexOf("and"));

			if (conditions.contains("=")) {
				String[] split = conditions.split("=");
				String field = split[0];
				String value = split[1];
				System.out.println(field + ":" + value);
				boolQuery.must(QueryBuilders.termQuery(field.trim(), value.replace("'", "").trim()));
			}

			if (conditions.contains(">")) {
				String[] split = conditions.split(">");
				String field = split[0];
				String value = split[1];
				System.out.println(field + ":" + value);
				LocalDateTime istDateTime = LocalDateTime.parse(value.trim(),
						DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss"));
				String isoTimestamp = istDateTime.atZone(ZoneId.of("Asia/Kolkata"))
						.withZoneSameInstant(ZoneId.of("UTC")).format(DateTimeFormatter.ISO_INSTANT);
				boolQuery.must(QueryBuilders.rangeQuery(field.trim()).gt(isoTimestamp.trim()));
			}

			if (conditions.contains("<")) {
				String[] split = conditions.split("<");
				String field = split[0];
				String value = split[1];
				System.out.println(field + ":" + value);
				LocalDateTime istDateTime = LocalDateTime.parse(value.trim(),
						DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss"));
				String isoTimestamp = istDateTime.atZone(ZoneId.of("Asia/Kolkata"))
						.withZoneSameInstant(ZoneId.of("UTC")).format(DateTimeFormatter.ISO_INSTANT);
				boolQuery.must(QueryBuilders.rangeQuery(field.trim()).lt(isoTimestamp));
			}

			if (query.contains("and")) {

				String conditions1 = query.substring(query.indexOf("and") + "and".length(), query.length());
				if (conditions1.contains("=")) {

					String[] split1 = conditions1.split("=");
					String field1 = split1[0];
					String value1 = split1[1];

					System.out.println(field1 + ":" + value1);
					boolQuery.must(QueryBuilders.termQuery(field1.trim(), value1.replace("'", "").trim()));
				}
				if (conditions1.contains(">")) {
					String[] split = conditions1.split(">");
					String field = split[0];
					String value = split[1];
					System.out.println(field + ":" + value);
					LocalDateTime istDateTime = LocalDateTime.parse(value.trim(),
							DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss"));
					String isoTimestamp = istDateTime.atZone(ZoneId.of("Asia/Kolkata"))
							.withZoneSameInstant(ZoneId.of("UTC")).format(DateTimeFormatter.ISO_INSTANT);
					boolQuery.must(QueryBuilders.rangeQuery(field.trim()).gt(isoTimestamp.trim()));
				}

				if (conditions1.contains("<")) {
					System.out.println("inside < query");
					String[] split = conditions1.split("<");
					String field = split[0];
					String value = split[1];
//					System.out.println(field + ":" + value);
					LocalDateTime istDateTime = LocalDateTime.parse(value.trim(),
							DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss"));
					String isoTimestamp = istDateTime.atZone(ZoneId.of("Asia/Kolkata"))
							.withZoneSameInstant(ZoneId.of("UTC")).format(DateTimeFormatter.ISO_INSTANT);
					boolQuery.must(QueryBuilders.rangeQuery(field.trim()).lt(isoTimestamp.trim()));
				}

			}

		}
		String orstring = query.substring(query.indexOf("where") + "where".length(), query.length());
		if (query.contains("where") && orstring.contains("or")) {

//			query.substring(0, 0)

			conditions = query.substring(query.indexOf("where") + "where".length(), query.indexOf("or"));

			if (conditions.contains("=")) {
				String[] split = conditions.split("=");
				String field = split[0];
				String value = split[1];
//					System.out.println(field + "::::" + value);

				boolQuery.should(QueryBuilders.termQuery(field.trim(), value.replace("'", "").trim()));
			}

			else if (conditions.contains(">")) {
				String[] split1 = conditions.split(">");
				String field1 = split1[0];
				String value1 = split1[1];
				System.out.println(field1 + ":" + value1);
				LocalDateTime istDateTime = LocalDateTime.parse(value1.trim(),
						DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss"));
				String isoTimestamp = istDateTime.atZone(ZoneId.of("Asia/Kolkata"))
						.withZoneSameInstant(ZoneId.of("UTC")).format(DateTimeFormatter.ISO_INSTANT);
				boolQuery.should(QueryBuilders.rangeQuery(field1.trim()).gt(isoTimestamp));
			}

			else if (conditions.contains("<")) {
				String[] split1 = conditions.split("<");
				String field1 = split1[0];
				String value1 = split1[1];
				System.out.println(field1 + ":" + value1);

				LocalDateTime istDateTime = LocalDateTime.parse(value1.trim(),
						DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss"));
				String isoTimestamp = istDateTime.atZone(ZoneId.of("Asia/Kolkata"))
						.withZoneSameInstant(ZoneId.of("UTC")).format(DateTimeFormatter.ISO_INSTANT);
				boolQuery.should(QueryBuilders.rangeQuery(field1.trim()).lt(isoTimestamp));
			} else {

			}

			if (query.contains("or")) {

				String conditions2 = query.substring(query.indexOf("or") + "or".length(), query.length());

				if (conditions2.contains("=")) {

					String[] split1 = conditions2.split("=");
					String field1 = split1[0];
					String value1 = split1[1];

					System.out.println(field1 + ":" + value1);
					boolQuery.should(QueryBuilders.termQuery(field1.trim(), value1.replace("'", "").trim()));
				} else if (conditions2.contains(">")) {
					String[] split1 = conditions2.split(">");
					String field1 = split1[0];
					String value1 = split1[1];
					System.out.println(field1 + ":" + value1);

					LocalDateTime istDateTime = LocalDateTime.parse(value1.trim(),
							DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss"));
					String isoTimestamp = istDateTime.atZone(ZoneId.of("Asia/Kolkata"))
							.withZoneSameInstant(ZoneId.of("UTC")).format(DateTimeFormatter.ISO_INSTANT);
					boolQuery.should(QueryBuilders.rangeQuery(field1.trim()).gt(isoTimestamp));
				}

				else if (conditions2.contains("<")) {
					String[] split1 = conditions2.split("<");
					String field1 = split1[0];
					String value1 = split1[1];
					System.out.println(field1 + ":" + value1);
					LocalDateTime istDateTime = LocalDateTime.parse(value1.trim(),
							DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss"));
					String isoTimestamp = istDateTime.atZone(ZoneId.of("Asia/Kolkata"))
							.withZoneSameInstant(ZoneId.of("UTC")).format(DateTimeFormatter.ISO_INSTANT);
					boolQuery.should(QueryBuilders.rangeQuery(field1.trim()).lt(isoTimestamp));
				} else {

				}

//				String[] split2 = conditions2.split("=");
//				String field2 = split2[0];
//				String value2 = split2[1];
////					System.out.println(field2 + "::::" + value2);
//				boolQuery.should(QueryBuilders.termQuery(field2.trim(), value2.replace("'", "").trim()));
			}

		}
		if (!query.contains("where")) {
			boolQuery.must(QueryBuilders.matchAllQuery());
		}

		System.out.println("boolean query::" + boolQuery);
//			SearchRequest searchRequest = null;
		SearchResponse searchResponse = null;

		fromdate += ".978Z";
		fromdate = fromdate.replaceAll("\\s", "");

		todate += ".978Z";
		todate = todate.replaceAll("\\s", "");

		RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").gte(fromdate).lte(todate);

		boolQuery.must(rangeQuery);

		SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
		searchSourceBuilder.query(boolQuery);
//			searchRequest = new SearchRequest(indexname.trim());
		searchSourceBuilder.fetchSource(fieldsarr, null);
		searchSourceBuilder.size(1000);
//			searchRequest.source(searchSourceBuilder);
		JSONArray arr2 = new JSONArray();

		try {
//				searchResponse = ElasticConnection.getConnection().search(searchRequest, RequestOptions.DEFAULT);
			searchResponse = ElasticConnection.searchrequest(searchSourceBuilder, indexname.trim());
			SearchHits hits = searchResponse.getHits();
			for (SearchHit hit : hits.getHits()) {
				Map<String, Object> sourceAsMap = hit.getSourceAsMap();
				List<String> allfields = new ArrayList<>();
				for (String str : fieldsarr) {
					String index = hit.getIndex();
					if (index == "filebeat-fortinet" || index == "filebeat-*") {
						if (str.contains(".")) {

							String str1 = str;
							String[] split = str1.split("\\.");

							Map<String, Object> currentMap = sourceAsMap;
							Object value = null;
							for (String key : split) {
								if (currentMap.containsKey(key)) {
									value = currentMap.get(key);
									if (value instanceof Map) {
										currentMap = (Map<String, Object>) value;
									} else {
										allfields.add(value.toString()); // Add the value to the list
									}
								} else {

//										System.out.println("Key not found: " + key);
									break;
								}
							}

						}

						else {
							if (sourceAsMap.containsKey(str)) {
								allfields.add(sourceAsMap.get(str).toString());
							} else {
								allfields.add("NA");
							}
						}
					} else {
						if (str.contains(".") && !str.contains("source.ip") && !str.contains("destination.ip")) {

							String str1 = str;
							String[] split = str1.split("\\.");

							Map<String, Object> currentMap = sourceAsMap;
							Object value = null;
							for (String key : split) {
								if (currentMap.containsKey(key)) {
									value = currentMap.get(key);
									if (value instanceof Map) {
										currentMap = (Map<String, Object>) value;
									} else {
										allfields.add(value.toString()); // Add the value to the list
									}
								} else {

//										System.out.println("Key not found: " + key);
									break;
								}
							}

						}

						else {
							if (sourceAsMap.containsKey(str)) {
								allfields.add(sourceAsMap.get(str).toString());
							} else {
								allfields.add("NA");
							}
						}
					}

				}

				JSONArray arr1 = new JSONArray();

				for (String field : allfields) {
					arr1.put(field);
				}
				arr2.put(arr1);

//					column.put(arr2);

			}

			column.put("rows", arr2);

			arr.put(column);

//				System.out.println("jsonarray response::" + arr);
		} catch (Exception e) {
			// TODO Auto-generated catch block
			result = "Bad";

			e.printStackTrace();
			return arr.put(result);
		}

		return arr;

	}

	public JSONArray searchquerybuilderDAO_final(String sqlQuery1, String FromDate, String toDate) {
		JSONArray arr = new JSONArray();

		System.out.println("inside searching method:::::");
		try {
			System.out.println("inside searching method:::::");
			String queryString = sqlQuery1;
			System.out.println("fromdate" + FromDate);
			System.out.println("sqlquery" + queryString);
			System.out.println("omdate" + toDate);
//				String fromDate = FromDate;
//				String ToDate = toDate;

			String queriesListByTag = queriesListByTag(sqlQuery1);
			System.out.println("queriesListByTag:::::::::::::" + queriesListByTag);
			String savedQuery = null;
			String modifiedQuery = "";
			StringBuilder modifiedQuery1 = new StringBuilder();
			boolean flagtag = true;
			if (queriesListByTag != null) {
//					sqlQuery1 = queriesListByTag;

				sqlQuery1 = queriesListByTag;
				flagtag = false;

//					if (queriesListByTag.contains("*")) {
//						queriesListByTag = queriesListByTag.replace("*", "");
//					}

				int lastIndex = queriesListByTag.lastIndexOf("*");
				if (lastIndex != -1 && lastIndex == queriesListByTag.length() - 1) {
					// If last character is *, remove it
					queriesListByTag = queriesListByTag.substring(0, lastIndex);
				}

				System.out.println("query::::::::::" + queriesListByTag);

//					queriesListByTag=
			}

			System.out.println("flag::::::::::::" + flagtag);

			System.out.println("query:" + sqlQuery1 + "  " + "timerange:" + FromDate + ":" + toDate);
			SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd");

			String currentDate = sdf.format(new Date());
			if (FromDate == null || FromDate.equalsIgnoreCase(" ") || FromDate.equalsIgnoreCase("")) {

				FromDate = currentDate + "T00:00:00";

			}
			if (toDate == null || toDate.equalsIgnoreCase(" ") || toDate.equalsIgnoreCase("")) {
				System.out.println(" FromDate null ");
				toDate = currentDate + "T23:59:59";
			}
			String tableName = extractTableName(sqlQuery1);
			// String tableName="logs-*";
			if (tableName == null) {
				System.out.println("inside bad");
				arr.put("Bad");

				return arr;
			}

			System.out.println("tableName:" + tableName);

			System.out.println("flag value::::" + flagtag);

			String formattedTableName = "\\\"" + tableName + "\\\"";
			System.out.println("tableName1::::::s:" + formattedTableName);
			LocalDateTime istDateTime = LocalDateTime.parse(FromDate,
					DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss"));
			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();
			// Convert LocalDateTime to ISO 8601 timestamp in UTC
			String isoTimestamp = istDateTime.atZone(ZoneId.of("Asia/Kolkata")).withZoneSameInstant(ZoneId.of("UTC"))
					.format(DateTimeFormatter.ISO_INSTANT);
			LocalDateTime istDateTime1 = LocalDateTime.parse(toDate,
					DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss"));

			// Convert LocalDateTime to ISO 8601 timestamp in UTC
			String isoTimestamp1 = istDateTime1.atZone(ZoneId.of("Asia/Kolkata")).withZoneSameInstant(ZoneId.of("UTC"))
					.format(DateTimeFormatter.ISO_INSTANT);

			modifiedQuery = sqlQuery1.replaceAll(tableName, formattedTableName);

			String[] parts = modifiedQuery.split("\\s+"); // Split by whitespace

			boolean tableNameFound = false;
			boolean whereInserted = false;

			for (int i = 0; i < parts.length; i++) {
				String word = parts[i];
				// Append the current word to the query
				modifiedQuery1.append(word);

				// Check if the current word is the table name
				if (word.equalsIgnoreCase("\"" + tableName + "\"")) {
					tableNameFound = true;
					// Look ahead to see if the next word is WHERE
					if (i + 1 < parts.length && parts[i + 1].equalsIgnoreCase("where")) {
						// Do not append newWord1 here, it will be handled when WHERE is found
					} else {
						// If WHERE is not the next word, append newWord1
						modifiedQuery1.append(" ").append(" where \"@timestamp\" > '" + isoTimestamp
								+ "'  and \"@timestamp\" < '" + isoTimestamp1 + "'");
						tableNameFound = false; // Reset flag as we've handled the table name
					}
				}
				// Check if the current word is WHERE and we've previously found the table name
				else if (word.equalsIgnoreCase("where") && tableNameFound) {
					modifiedQuery1.append(" ").append("\"@timestamp\" > '" + isoTimestamp + "'  and \"@timestamp\" < '"
							+ isoTimestamp1 + "' and");
					whereInserted = true;
					tableNameFound = false; // Reset flag as we've handled WHERE after the table name
				}

				// Add a space after each word, except the last one
				if (i < parts.length - 1) {
					modifiedQuery1.append(" ");
				}
			}

			if (tableNameFound && !whereInserted) {
//				modifiedQuery1

				modifiedQuery1.append(" ").append(
						"where \"@timestamp\" > '" + isoTimestamp + "'  and \"@timestamp\" < '" + isoTimestamp1 + "'");
				System.out.println("inside tableNameFound timestamp insert" + modifiedQuery1);
			}

			if (sqlQuery1.contains("*")) {
				if (sqlQuery1.contains("where")) {

					modifiedQuery1.append("and \"@timestamp\" > '" + isoTimestamp + "'  and \"@timestamp\" < '"
							+ isoTimestamp1 + "'");
				}
				if (!sqlQuery1.contains("where")) {
					if (sqlQuery1.contains("group by")) {

//						modifiedQuery1.append(" ").append(
//								"where \"@timestamp\" > '" + isoTimestamp + "'  and \"@timestamp\" < '" + isoTimestamp1 + "'");
						modifiedQuery1.append(" ").append("where \"@timestamp\" > '" + isoTimestamp
								+ "'  and \"@timestamp\" < '" + isoTimestamp1 + "'");
					}

				}

				System.out.println("inside  sqlQuery1 timestamp insert" + modifiedQuery1);
			}

			modifiedQuery = replaceEndingAsterisks(modifiedQuery1.toString().replace("\"", "\\\""));

			// query
			System.out.println("Modified Query:::: " + modifiedQuery.toString().trim());

//				System.out.println("savedQuery :::: " + savedQuery.toString().trim());
			String jsonQuery = null;
			if (flagtag == false) {

				System.out.println("inside false flag:::::" + flagtag);
				jsonQuery = replaceEndingAsterisks(queriesListByTag);

				System.out.println("formatted jsonquery::::::::::" + jsonQuery);
				jsonQuery = jsonQuery.replaceAll(tableName, formattedTableName);
				jsonQuery = jsonQuery.toString().replace("\"", "\\\"");

				int lastIndex = jsonQuery.lastIndexOf("*");

				int firstIndex = jsonQuery.indexOf("*");

				// Replacing the last * with an empty string
				if (lastIndex != firstIndex) {
					jsonQuery = jsonQuery.substring(0, lastIndex) + jsonQuery.substring(lastIndex + 1);
				}

				System.out.println("final json converted query:::::::" + jsonQuery);

			} else {
				System.out.println("inside true flag::::::::" + flagtag);

				jsonQuery = modifiedQuery;
				int lastIndex = jsonQuery.lastIndexOf("*");
				int firstIndex = jsonQuery.indexOf("*");

				if (lastIndex != firstIndex) {
					jsonQuery = jsonQuery.substring(0, lastIndex) + jsonQuery.substring(lastIndex + 1);
					System.out.println("jsonQuery:::::::::::::::::::::" + jsonQuery);

				}

			}
//				if (flagtag == false) {
			//
//					System.out.println("jsonQuery replacing *:::::::" + jsonQuery);
//					jsonQuery = replaceEndingAsterisks(jsonQuery);
//					System.out.println("converted query replace trailing *"+jsonQuery);
			//
//				}

			System.out.println("jsonQuery::::::sout" + jsonQuery);

			String jsonPayload = "{\"query\":\"" + jsonQuery + "\"}";
			;

			System.out.println("jsonPayload:::::::new " + jsonPayload.toString().trim());

			Request request = new Request("POST", "/_sql?format=json");
			request.setJsonEntity(jsonPayload);
			Response response = null;
			String result = "";
			// Execute the request
			try {

				response = ElasticConnection.getConnection().getLowLevelClient().performRequest(request);
				String responseBody = EntityUtils.toString(response.getEntity(), StandardCharsets.UTF_8);
				List<List<String>> columns = new ArrayList<>();
				List<List<String>> rows = new ArrayList<>();

				ObjectMapper objectMapper = new ObjectMapper();
				JsonNode rootNode = objectMapper.readTree(responseBody);
				Set<String> uniqueColumns = new LinkedHashSet<>(); // Use LinkedHashSet to preserve order
				// List<JsonNode> rows = new ArrayList<>();
				System.out.println("rootNode status:" + rootNode.get("status"));
				if (rootNode.has("rows") && rootNode.has("columns")) {
					// Extract columns
					for (JsonNode columnNode : rootNode.get("columns")) {
						List<String> columnsData = new ArrayList<>();
						for (JsonNode cellNode : columnNode) {
							columnsData.add(cellNode.asText());
						}

						// Add the first element (column name) to the set of unique columns
						uniqueColumns.add(columnsData.get(0));
					}

					// Add unique columns to the result list
					// columns.add(uniqueColumns);

					// Extract rows
					JsonNode rowsNode = rootNode.get("rows");
					for (JsonNode rowNode : rowsNode) {
						List<String> rowData = new ArrayList<>();
						for (JsonNode cellNode : rowNode) {
//								rowData.add(cellNode.asText());

							if (cellNode == null) {
//									System.out.println("inside null found");
								rowData.add("NA");
							} else {
//									System.out.println("inside not found");
//									System.out.println("cell value" + cellNode.asText());

								if (cellNode.asText() == "null" || cellNode.asText() == null) {
//										System.out.println("inside second null found");
									rowData.add("NA");
								} else {
									rowData.add(cellNode.asText());
								}

							}
						}
						// JsonNode rowJson = convertListToJson(rowData, objectMapper);
						rows.add(rowData);

					}
				}

				// Print columns and rows
//					System.out.println("Columns: " + uniqueColumns);
//					System.out.println("Rows: " + rows);

				JSONObject obj = new JSONObject();
				obj.put("columns", uniqueColumns);
				obj.put("rows", rows);
				arr.put(obj);

			} catch (Exception e) {
				e.printStackTrace();
				result = "Bad";
				arr.put(result);

				JSONArray queryconvertor = queryfilters(queryString, FromDate, toDate);
				if (queryconvertor.length() > 0) {
					return queryconvertor;
				} else {

					result = "Bad";
					arr.put(result);
					return arr;
				}
//					e.printStackTrace();
			}
//				System.out.println("response: " + arr);

			// Read and print the response

		} catch (Exception e) {
			e.printStackTrace();
			System.err.println("Error connecting to Elasticsearch: " + e.getMessage());
		}
		ElasticConnection.closeconnection();
//			System.out.println("response after query::::");
		return arr;
	}

	public JSONArray searchquerybuilderDAO(String sqlQuery1, String FromDate, String toDate) {
		JSONArray arr = new JSONArray();

		try {
			System.out.println("inside searching method:::::");

			String savedQuery = null;
			String modifiedQuery = "";
			StringBuilder modifiedQuery1 = new StringBuilder();
			boolean flagtag = true;

			System.out.println("query:" + sqlQuery1 + "  " + "timerange:" + FromDate + ":" + toDate);

			SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd");
			String currentDate = sdf.format(new Date());

			if (FromDate == null || FromDate.trim().isEmpty()) {
				FromDate = currentDate + "T00:00:00";
			}
			if (toDate == null || toDate.trim().isEmpty()) {
				toDate = currentDate + "T23:59:59";
			}

			String tableName = extractTableName(sqlQuery1);
			if (tableName == null) {
				arr.put("Bad");
				return arr;
			}

			System.out.println("tableName:" + tableName);

			String formattedTableName = "\\\"" + tableName + "\\\"";
			System.out.println("formattedTableName::::" + formattedTableName);
			LocalDateTime istDateTime = LocalDateTime.parse(FromDate,
					DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss"));
			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();

			String isoTimestamp = istDateTime.atZone(ZoneId.of("Asia/Kolkata")).withZoneSameInstant(ZoneId.of("UTC"))
					.format(DateTimeFormatter.ISO_INSTANT);

			LocalDateTime istDateTime1 = LocalDateTime.parse(toDate,
					DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss"));
			String isoTimestamp1 = istDateTime1.atZone(ZoneId.of("Asia/Kolkata")).withZoneSameInstant(ZoneId.of("UTC"))
					.format(DateTimeFormatter.ISO_INSTANT);
			System.out.println("sqlQuery1::::::::::::" + sqlQuery1);
			modifiedQuery = sqlQuery1.replace(tableName, formattedTableName);
			System.out.println("modifiedQuery::::1111" + modifiedQuery);
			String[] parts = modifiedQuery.split("\\s+");
			System.out.println("parts::::1111" + parts);
			boolean tableNameFound = false;
			boolean whereInserted = false;

			for (int i = 0; i < parts.length; i++) {
				String word = parts[i];
				System.out.println("word" + word);
				modifiedQuery1.append(word);
				System.out.println("modifiedQuery1::::2222" + modifiedQuery1);
				if (word.equalsIgnoreCase("\"" + tableName + "\"")) {
					tableNameFound = true;

					if (i + 1 < parts.length && parts[i + 1].equalsIgnoreCase("where")) {
						// Do not append WHERE again
						System.out.println("append WHERE again");
					} else {
						System.out.println("append not  WHERE again");
						modifiedQuery1.append(" ").append("where \"@timestamp\" > '" + isoTimestamp
								+ "' and \"@timestamp\" < '" + isoTimestamp1 + "'");
						tableNameFound = false;
					}
				} else if (word.equalsIgnoreCase("where") && tableNameFound) {
					modifiedQuery1.append(" ").append(
							"\"@timestamp\" > '" + isoTimestamp + "' and \"@timestamp\" < '" + isoTimestamp1 + "' and");
					whereInserted = true;
					tableNameFound = false;
				}

				if (i < parts.length - 1) {
					modifiedQuery1.append(" ");
				}
			}

			if (tableNameFound && !whereInserted) {
				modifiedQuery1.append(
						"where \"@timestamp\" > '" + isoTimestamp + "' and \"@timestamp\" < '" + isoTimestamp1 + "'");
			}

			System.out.println("Modified Query:::: " + modifiedQuery.toString().trim());

			String jsonQuery = null;

			jsonQuery = modifiedQuery;

			String jsonPayload = "{\"query\":\"" + jsonQuery + "\"}";
			System.out.println("jsonPayload:::::::new::::::: " + jsonPayload.toString().trim());

			Request request = new Request("POST", "/_sql?format=json");
			request.setJsonEntity(jsonPayload);
			Response response = null;
			String result = "";

			try {
				response = ElasticConnection.getConnection().getLowLevelClient().performRequest(request);
				String responseBody = EntityUtils.toString(response.getEntity(), StandardCharsets.UTF_8);
				List<List<String>> columns = new ArrayList<>();
				List<List<String>> rows = new ArrayList<>();

				ObjectMapper objectMapper = new ObjectMapper();
				JsonNode rootNode = objectMapper.readTree(responseBody);
				Set<String> uniqueColumns = new LinkedHashSet<>();
				System.out.println("rootNode status:" + rootNode.get("status"));
				if (rootNode.has("rows") && rootNode.has("columns")) {
					for (JsonNode columnNode : rootNode.get("columns")) {
						List<String> columnsData = new ArrayList<>();
						for (JsonNode cellNode : columnNode) {
							columnsData.add(cellNode.asText());
						}
						uniqueColumns.add(columnsData.get(0));
					}

					JsonNode rowsNode = rootNode.get("rows");
					for (JsonNode rowNode : rowsNode) {
						List<String> rowData = new ArrayList<>();
						for (JsonNode cellNode : rowNode) {
							if (cellNode == null || "null".equals(cellNode.asText())) {
								rowData.add("NA");
							} else {
								rowData.add(cellNode.asText());
							}
						}
						rows.add(rowData);
					}
				}

				JSONObject obj = new JSONObject();
				obj.put("columns", uniqueColumns);
				obj.put("rows", rows);
				arr.put(obj);

			} catch (Exception e) {
				e.printStackTrace();
				result = "Bad";
				arr.put(result);
			}
			System.out.println("response: " + arr);
		} catch (Exception e) {
			e.printStackTrace();
			System.err.println("Error connecting to Elasticsearch: " + e.getMessage());
		}
		ElasticConnection.closeconnection();
		System.out.println("response after query::::");
		return arr;
	}
	
	
	
	
	
	
	
	public JSONArray getfieldaggrigation() {
		// System.out.println(host);
		JSONArray jsonArray = new JSONArray();

//		List<String> hostnames = DeviceType.list;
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
               System.out.println("sourceAsMap:"+sourceAsMap);
				// Traverse the document structure to add field names to a JSONObject with dots
				JSONObject jsonObject = new JSONObject();
				traverseFields(jsonObject, "", sourceAsMap);

				// Add the JSONObject to the JSONArray
				String jsonStr = jsonObject.toString();

				// Check if the string representation already exists in the HashSet
				if (!uniqueJsonStrings.contains(jsonStr)) {
					uniqueJsonStrings.add(jsonStr);

					System.out.println("jsonObject:: "+jsonObject);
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

	public JSONArray getfieldforcount() {
	    JSONArray fieldList = new JSONArray();
        try  {
            FieldCapabilitiesRequest request = new FieldCapabilitiesRequest()
                    .fields("*", "*.*")    // Include subfields like user.name.keyword
                    .indices("*");         // Search across all indices

            FieldCapabilitiesResponse response = ElasticConnection.getConnection().fieldCaps(request, RequestOptions.DEFAULT);

            for (Map.Entry<String, Map<String, FieldCapabilities>> entry : response.get().entrySet()) {
                String fieldName = entry.getKey();
                Map<String, FieldCapabilities> types = entry.getValue();

                for (Map.Entry<String, FieldCapabilities> typeEntry : types.entrySet()) {
                    String type = typeEntry.getKey();
                    FieldCapabilities caps = typeEntry.getValue();

                    if (caps.isAggregatable()==true && isValidCardinalityType(type)) {
                    	//System.out.println("caps.isAggregatable()"+fieldName+":"+caps.isAggregatable());
                        fieldList.put(fieldName);
                        break; // No need to check other types for this field
                    }
                }
            }


        } catch (Exception e) {
            e.printStackTrace();
        }
        return fieldList;
	}

	   private static boolean isValidCardinalityType(String type) {
	        return type.equals("keyword") || type.equals("ip") ||
	               type.equals("long") || type.equals("integer") ||
	               type.equals("float") || type.equals("double");
	    }
	
	
	  
		   

		   public JSONObject getAllFieldNames() {
			    JSONObject result = new JSONObject();
			    JSONArray baseFields = new JSONArray();

			    final String[] importantIndices = {
			        AppData.windows_index, 
			        AppData.network_index,
			        AppData.linux_index,
			        AppData.AnomalyIndex
			    };

			    try {
			        FieldCapabilitiesRequest request = new FieldCapabilitiesRequest()
			            .indices("*")  // Or specific patterns like "winlogbeat-*"
			            .fields("*");

			        RequestOptions.Builder options = RequestOptions.DEFAULT.toBuilder();
			        options.setHttpAsyncResponseConsumerFactory(
			            new HttpAsyncResponseConsumerFactory
			                .HeapBufferedResponseConsumerFactory(30 * 1024 * 1024) // 30MB buffer
			        );

			        long startTime = System.currentTimeMillis();
			        FieldCapabilitiesResponse response = ElasticConnection.getConnection()
			            .fieldCaps(request, options.build());

			        response.get().keySet().parallelStream()
			               .forEach(baseFields::put);

			        System.out.println("Field fetch completed in " + 
			            (System.currentTimeMillis() - startTime) + "ms");

			        result.put("baseFields", baseFields);

			    } catch (Exception e) {
			        System.err.println("Field fetch error: " + e.getMessage());
			        // Return partial results if possible
			        result.put("error", "Partial results: " + e.getMessage());
			    } finally {
			        ElasticConnection.closeconnection();
			    }

			    return result;
			}

		   public JSONObject generateChartData(String chartType, String xAxis, String yAxis, String field, String dateRange, String time, int topRecords) {
			    JSONObject result = new JSONObject();
			    JSONObject data = new JSONObject();
			    JSONArray labels = new JSONArray();
			    JSONArray values = new JSONArray();

			    System.out.println("ChartType: " + chartType);  
			    System.out.println("XAxis: " + xAxis);
			    System.out.println("yAxis: " + yAxis);
			    System.out.println("field: " + field);
			    System.out.println("daterange: " + dateRange);
			    System.out.println("time: " + time);
			    System.out.println("toprecord: " + topRecords);

			    try {
			        SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			        BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();
			        
			        // Apply time range filter
			        String[] dates = dateRange.split(" - ");
			        String fromDate = dates[0];
			        String toDate = dates.length > 1 ? dates[1] : "now";
			        RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from(fromDate).to(toDate);
			        boolQuery.must(rangeQuery);

			        // Set up aggregation based on chart type
			        if ("pie".equals(chartType) || "doughnut".equals(chartType)) {
			            // For pie/doughnut charts, aggregate on the specified field
			            if (field == null || field.isEmpty()) {
			                throw new IllegalArgumentException("Field is required for pie/doughnut charts");
			            }

			            // Use keyword version of the field for aggregations
			            String aggregationField = getAggregationFieldName(field);
			            TermsAggregationBuilder termsAgg = AggregationBuilders.terms("by_field")
			                .field(aggregationField)
			                .size(topRecords);
			            searchSourceBuilder.aggregation(termsAgg);
			        } else {
			            // For bar/line/area/radar charts, aggregate on xAxis with yAxis metric
			            if (xAxis == null || yAxis == null || xAxis.isEmpty() || yAxis.isEmpty()) {
			                throw new IllegalArgumentException("Both xAxis and yAxis are required for " + chartType + " charts");
			            }

			            // Use keyword version of the field for aggregations
			            String aggregationField = getAggregationFieldName(xAxis);
			            TermsAggregationBuilder termsAgg = AggregationBuilders.terms("by_xAxis")
			                .field(aggregationField)
			                .size(topRecords);
			            
			            switch (yAxis.toLowerCase()) {
			                case "count":
			                    // Count is handled by terms aggregation
			                    break;
			                case "sum":
			                    String sumField = getAggregationFieldName(xAxis, false);
			                    termsAgg.subAggregation(AggregationBuilders.sum("sum_value").field(sumField));
			                    break;
			                case "average":
			                    String avgField = getAggregationFieldName(xAxis, false);
			                    termsAgg.subAggregation(AggregationBuilders.avg("avg_value").field(avgField));
			                    break;
			                case "min":
			                    String minField = getAggregationFieldName(xAxis, false);
			                    termsAgg.subAggregation(AggregationBuilders.min("min_value").field(minField));
			                    break;
			                case "max":
			                    String maxField = getAggregationFieldName(xAxis, false);
			                    termsAgg.subAggregation(AggregationBuilders.max("max_value").field(maxField));
			                    break;
			                case "median":
			                    String medianField = getAggregationFieldName(xAxis, false);
			                    termsAgg.subAggregation(AggregationBuilders.percentiles("median_value").field(medianField));
			                    break;
			                case "unique_count":
			                    String uniqueField = getAggregationFieldName(xAxis, false);
			                    termsAgg.subAggregation(AggregationBuilders.cardinality("unique_value").field(uniqueField));
			                    break;
			                default:
			                    throw new IllegalArgumentException("Unsupported aggregation type: " + yAxis);
			            }
			            searchSourceBuilder.aggregation(termsAgg);
			        }

			        searchSourceBuilder.query(boolQuery);
			        searchSourceBuilder.size(0); // We only need aggregations, not hits

			        // Print the query for debugging
			        System.out.println("Elasticsearch Query: " + searchSourceBuilder.toString());

			        // Execute search request
			        SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder);

			        // Process aggregation results
			        if ("pie".equals(chartType) || "doughnut".equals(chartType)) {
			            Terms terms = searchResponse.getAggregations().get("by_field");
			            if (terms != null) {
			                for (Terms.Bucket bucket : terms.getBuckets()) {
			                    labels.put(bucket.getKeyAsString());
			                    values.put(bucket.getDocCount());
			                }
			            }
			        } else {
			            Terms terms = searchResponse.getAggregations().get("by_xAxis");
			            if (terms != null) {
			                for (Terms.Bucket bucket : terms.getBuckets()) {
			                    labels.put(bucket.getKeyAsString());
			                    switch (yAxis.toLowerCase()) {
			                        case "count":
			                            values.put(bucket.getDocCount());
			                            break;
			                        case "sum":
			                            Sum sum = bucket.getAggregations().get("sum_value");
			                            values.put(sum != null ? sum.getValue() : 0);
			                            break;
			                        case "average":
			                            Avg avg = bucket.getAggregations().get("avg_value");
			                            values.put(avg != null ? avg.getValue() : 0);
			                            break;
			                        case "min":
			                            Min min = bucket.getAggregations().get("min_value");
			                            values.put(min != null ? min.getValue() : 0);
			                            break;
			                        case "max":
			                            Max max = bucket.getAggregations().get("max_value");
			                            values.put(max != null ? max.getValue() : 0);
			                            break;
			                        case "median":
			                            Percentiles percentiles = bucket.getAggregations().get("median_value");
			                            values.put(percentiles != null ? percentiles.percentile(50.0) : 0);
			                            break;
			                        case "unique_count":
			                            Cardinality cardinality = bucket.getAggregations().get("unique_value");
			                            values.put(cardinality != null ? cardinality.getValue() : 0);
			                            break;
			                    }
			                }
			            }
			        }

			        // Construct response
			        data.put("labels", labels);
			        data.put("data", values);
			        data.put("title", generateChartTitle(chartType, xAxis, yAxis, field));
			        result.put("success", true);
			        result.put("data", data);
			        // Print the raw Elasticsearch query as JSON for debugging
		            String queryJson = searchSourceBuilder.toString();
		            System.out.println("Elasticsearch Query (Java DSL): " + queryJson);

		            // === Print Kibana/DevTools-ready query ===
		            String devToolsQuery = "{\n" +
		                "  \"query\": " + boolQuery.toString() + ",\n" +
		                "  \"aggs\": " + searchSourceBuilder.aggregations().toString() + ",\n" +
		                "  \"size\": 0\n" +
		                "}";
		            System.out.println("\n======= COPY BELOW TO DEVTOOLS =======");
		            System.out.println("POST your_index_name/_search");
		            System.out.println(devToolsQuery);
		            System.out.println("=====================================\n");


			    } catch (Exception e) {
			        e.printStackTrace();
			        result.put("success", false);
			        result.put("message", "Error generating chart data: " + e.getMessage());
			    } finally {
			        ElasticConnection.closeconnection();
			    }

			    return result;
			}

			/**
			 * Helper method to get the correct field name for aggregation
			 * For text fields, use the .keyword version for terms aggregations
			 */
			private String getAggregationFieldName(String fieldName) {
			    return getAggregationFieldName(fieldName, true);
			}

			/**
			 * Helper method to get the correct field name for aggregation
			 * @param fieldName the original field name
			 * @param forTermsAggregation whether this is for terms aggregation (needs .keyword) or metric aggregation
			 */
			private String getAggregationFieldName(String fieldName, boolean forTermsAggregation) {
			    if (fieldName == null || fieldName.isEmpty()) {
			        return fieldName;
			    }
			    
			    // For terms aggregation, prefer .keyword version for text fields
			    if (forTermsAggregation) {
			        // Common field patterns that should use .keyword version
			        if (fieldName.contains(".event_data.") || 
			            fieldName.contains(".user.") || 
			            fieldName.endsWith("User") ||
			            fieldName.endsWith("Name") ||
			            fieldName.endsWith("Type") ||
			            fieldName.endsWith("Status") ||
			            fieldName.endsWith("Category")) {
			            return fieldName + ".keyword";
			        }
			    }
			    
			    return fieldName;
			}

			private String generateChartTitle(String chartType, String xAxis, String yAxis, String field) {
			    if ("pie".equals(chartType) || "doughnut".equals(chartType)) {
			        return "Distribution of " + (field != null ? field.replace(".", " ") : "Data");
			    } else {
			        return (yAxis != null ? yAxis.toUpperCase() : "Aggregation") + " of " + 
			               (xAxis != null ? xAxis.replace(".", " ") : "Data");
			    }
			}

			public JSONArray getNetworkData(String time) {
		        JSONArray jsonArray = new JSONArray();
		        HashSet<String> uniqueJsonStrings = new HashSet<>();

		        try {
		            SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();

		            // Build time range query based on the time parameter
		            BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();
		            RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp");
		            
		            // Set time range based on parameter
		            switch (time) {
		                case "Today": rangeQuery.from("now/d").to("now"); break;
		                case "1w": rangeQuery.from("now-7d/d").to("now"); break;
		                case "15m": rangeQuery.from("now-15m").to("now"); break;
		                case "30m": rangeQuery.from("now-30m").to("now"); break;
		                case "1h": rangeQuery.from("now-1h").to("now"); break;
		                case "24h": rangeQuery.from("now-24h").to("now"); break;
		                case "7d": rangeQuery.from("now-7d").to("now"); break;
		                case "30d": rangeQuery.from("now-30d").to("now"); break;
		                case "90d": rangeQuery.from("now-90d").to("now"); break;
		                case "1y": rangeQuery.from("now-365d").to("now"); break;
		                default: rangeQuery.from("now/d").to("now"); break;
		            }
		            
		            boolQuery.must(rangeQuery);
		            searchSourceBuilder.query(boolQuery);
		            searchSourceBuilder.sort("@timestamp", SortOrder.DESC);
		            searchSourceBuilder.size(1000);

		            // Execute the search request
		            SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder);

		            SearchHits hits = searchResponse.getHits();
		            for (SearchHit hit : hits.getHits()) {
		                Map<String, Object> sourceAsMap = hit.getSourceAsMap();
		                
		                // Transform to required format
		                JSONObject result = new JSONObject();
		                
		                // @timestamp
		                if (sourceAsMap.containsKey("@timestamp")) {
		                    result.put("@timestamp", sourceAsMap.get("@timestamp"));
		                }
		                
		                // network data
		                JSONObject networkObj = new JSONObject();
		                if (sourceAsMap.containsKey("network")) {
		                    Map<String, Object> networkMap = (Map<String, Object>) sourceAsMap.get("network");
		                    networkObj.put("protocol", getSafeString(networkMap, "protocol"));
		                    networkObj.put("bytes", getSafeLong(networkMap, "bytes"));
		                    networkObj.put("packets", getSafeLong(networkMap, "packets"));
		                }
		                result.put("network", networkObj);
		                
		                // source data
		                JSONObject sourceObj = new JSONObject();
		                if (sourceAsMap.containsKey("source")) {
		                    Map<String, Object> sourceMap = (Map<String, Object>) sourceAsMap.get("source");
		                    sourceObj.put("ip", getSafeString(sourceMap, "ip"));
		                    sourceObj.put("bytes", getSafeLong(sourceMap, "bytes"));
		                    sourceObj.put("packets", getSafeLong(sourceMap, "packets"));
		                    
		                    JSONObject sourceGeo = new JSONObject();
		                    if (sourceMap.containsKey("geo")) {
		                        Map<String, Object> geoMap = (Map<String, Object>) sourceMap.get("geo");
		                        sourceGeo.put("country_name", getSafeString(geoMap, "country_name"));
		                    }
		                    sourceObj.put("geo", sourceGeo);
		                }
		                result.put("source", sourceObj);
		                
		                // destination data
		                JSONObject destObj = new JSONObject();
		                if (sourceAsMap.containsKey("destination")) {
		                    Map<String, Object> destMap = (Map<String, Object>) sourceAsMap.get("destination");
		                    destObj.put("ip", getSafeString(destMap, "ip"));
		                    destObj.put("bytes", getSafeLong(destMap, "bytes"));
		                    
		                    JSONObject destGeo = new JSONObject();
		                    if (destMap.containsKey("geo")) {
		                        Map<String, Object> geoMap = (Map<String, Object>) destMap.get("geo");
		                        destGeo.put("country_name", getSafeString(geoMap, "country_name"));
		                    }
		                    destObj.put("geo", destGeo);
		                }
		                result.put("destination", destObj);
		                
		                // event data
		                JSONObject eventObj = new JSONObject();
		                if (sourceAsMap.containsKey("event")) {
		                    Map<String, Object> eventMap = (Map<String, Object>) sourceAsMap.get("event");
		                    eventObj.put("action", getSafeString(eventMap, "action"));
		                    
		                    if (eventMap.containsKey("type")) {
		                        Object typeObj = eventMap.get("type");
		                        if (typeObj instanceof List) {
		                            JSONArray typeArray = new JSONArray();
		                            for (Object item : (List) typeObj) {
		                                typeArray.put(item.toString());
		                            }
		                            eventObj.put("type", typeArray);
		                        }
		                    }
		                }
		                result.put("event", eventObj);
		                
		                // log data
		                JSONObject logObj = new JSONObject();
		                if (sourceAsMap.containsKey("log")) {
		                    Map<String, Object> logMap = (Map<String, Object>) sourceAsMap.get("log");
		                    logObj.put("level", getSafeString(logMap, "level"));
		                }
		                result.put("log", logObj);
		                
		                // TIP data
		                JSONObject tipObj = new JSONObject();
		                if (sourceAsMap.containsKey("TIP")) {
		                    Map<String, Object> tipMap = (Map<String, Object>) sourceAsMap.get("TIP");
		                    tipObj.put("Score", getSafeString(tipMap, "Score"));
		                } else {
		                    tipObj.put("Score", "0");
		                }
		                result.put("TIP", tipObj);
		                
		                // fortinet data
		                JSONObject fortinetObj = new JSONObject();
		                JSONObject firewallObj = new JSONObject();
		                if (sourceAsMap.containsKey("fortinet")) {
		                    Map<String, Object> fortinetMap = (Map<String, Object>) sourceAsMap.get("fortinet");
		                    if (fortinetMap.containsKey("firewall")) {
		                        Map<String, Object> firewallMap = (Map<String, Object>) fortinetMap.get("firewall");
		                        firewallObj.put("action", getSafeString(firewallMap, "action"));
		                        
		                        String crlevel = getSafeString(firewallMap, "crlevel");
		                        if (crlevel != null && !crlevel.isEmpty()) {
		                            firewallObj.put("crlevel", crlevel);
		                        }
		                    }
		                }
		                fortinetObj.put("firewall", firewallObj);
		                result.put("fortinet", fortinetObj);
		                
		                // Add to array if unique
		                String jsonStr = result.toString();
		                if (!uniqueJsonStrings.contains(jsonStr)) {
		                    uniqueJsonStrings.add(jsonStr);
		                    jsonArray.put(result);
		                }
		            }
		            
		            
		            
		            
		            
		            
		      
		            
		            
		            System.out.println("jsonArray fina;;;; "+jsonArray);
		        } catch (Exception e) {
		            e.printStackTrace();
		            System.err.println("Error getting network data: " + e.getMessage());
		        }

		        ElasticConnection.closeconnection();
		        return jsonArray;
		    }
			
			
			 // Helper methods
		    private String getSafeString(Map<String, Object> map, String key) {
		        if (map != null && map.containsKey(key)) {
		            Object value = map.get(key);
		            return value != null ? value.toString() : null;
		        }
		        return null;
		    }

		    private long getSafeLong(Map<String, Object> map, String key) {
		        if (map != null && map.containsKey(key)) {
		            Object value = map.get(key);
		            if (value instanceof Number) {
		                return ((Number) value).longValue();
		            } else if (value instanceof String) {
		                try {
		                    return Long.parseLong((String) value);
		                } catch (NumberFormatException e) {
		                    return 0L;
		                }
		            }
		        }
		        return 0L;
		    }


		   //  Network chart
		    
		    public JSONArray getNetworkActivityChart(String time) {
	    	    JSONArray jsonArray = new JSONArray();
	    	    
	    	    try {
	    	        SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
	    	        
	    	        // Build time range query based on the time parameter
	    	        BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();
	    	        RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp");
	    	        
	    	        // Set time range based on parameter
	    	        switch (time) {
	    	            case "Today": rangeQuery.from("now/d").to("now"); break;
	    	            case "1w": rangeQuery.from("now-7d/d").to("now"); break;
	    	            case "15m": rangeQuery.from("now-15m").to("now"); break;
	    	            case "30m": rangeQuery.from("now-30m").to("now"); break;
	    	            case "1h": rangeQuery.from("now-1h").to("now"); break;
	    	            case "24h": rangeQuery.from("now-24h").to("now"); break;
	    	            case "7d": rangeQuery.from("now-7d").to("now"); break;
	    	            case "30d": rangeQuery.from("now-30d").to("now"); break;
	    	            case "90d": rangeQuery.from("now-90d").to("now"); break;
	    	            case "1y": rangeQuery.from("now-365d").to("now"); break;
	    	            default: rangeQuery.from("now/d").to("now"); break;
	    	        }
	    	        
	    	        boolQuery.must(rangeQuery);
	    	        searchSourceBuilder.query(boolQuery);
	    	        searchSourceBuilder.size(10000);

	    	        // Execute the search request
	    	        SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder);

	    	        SearchHits hits = searchResponse.getHits();
	    	        
	    	        // Aggregate data based on time period
	    	        Map<String, JSONObject> activityMap = new HashMap<>();
	    	        
	    	        for (SearchHit hit : hits.getHits()) {
	    	            Map<String, Object> sourceAsMap = hit.getSourceAsMap();
	    	            
	    	            if (sourceAsMap.containsKey("@timestamp") && sourceAsMap.containsKey("network")) {
	    	                String timestamp = (String) sourceAsMap.get("@timestamp");
	    	                Map<String, Object> networkMap = (Map<String, Object>) sourceAsMap.get("network");
	    	                
	    	                long bytes = getSafeLong1(networkMap, "bytes");
	    	                long packets = getSafeLong1(networkMap, "packets");
	    	                
	    	                // Determine time bucket based on selected time range
	    	                String timeBucket = getTimeBucket(timestamp, time);
	    	                
	    	                if (!activityMap.containsKey(timeBucket)) {
	    	                    JSONObject item = new JSONObject();
	    	                    item.put("timeBucket", timeBucket);
	    	                    item.put("totalBytes", 0L);
	    	                    item.put("totalPackets", 0L);
	    	                    item.put("eventCount", 0);
	    	                    activityMap.put(timeBucket, item);
	    	                }
	    	                
	    	                JSONObject data = activityMap.get(timeBucket);
	    	                data.put("totalBytes", data.getLong("totalBytes") + bytes);
	    	                data.put("totalPackets", data.getLong("totalPackets") + packets);
	    	                data.put("eventCount", data.getInt("eventCount") + 1);
	    	            }
	    	        }
	    	        
	    	        // Fill missing time buckets for better visualization
	    	        activityMap = fillMissingTimeBuckets(activityMap, time);
	    	        
	    	        // Convert to JSON array and sort by time
	    	        List<JSONObject> sortedData = new ArrayList<>(activityMap.values());
	    	        sortedData.sort((a, b) -> {
	    	            // Special sorting for time-based data
	    	            if (isHourlyData(time)) {
	    	                return a.getString("timeBucket").compareTo(b.getString("timeBucket"));
	    	            } else {
	    	                // For date-based data, parse and compare as dates
	    	                try {
	    	                    DateTimeFormatter formatter = DateTimeFormatter.ofPattern("MMM dd");
	    	                    LocalDate dateA = LocalDate.parse(a.getString("timeBucket"), formatter);
	    	                    LocalDate dateB = LocalDate.parse(b.getString("timeBucket"), formatter);
	    	                    return dateA.compareTo(dateB);
	    	                } catch (Exception e) {
	    	                    return a.getString("timeBucket").compareTo(b.getString("timeBucket"));
	    	                }
	    	            }
	    	        });
	    	        
	    	        for (JSONObject data : sortedData) {
	    	            jsonArray.put(data);
	    	        }
	    	        
	    	    } catch (Exception e) {
	    	        e.printStackTrace();
	    	        System.err.println("Error getting network activity data: " + e.getMessage());
	    	    }

	    	    ElasticConnection.closeconnection();
	    	    return jsonArray;
	    	}

	    	private String getTimeBucket(String timestamp, String timeRange) {
	    	    try {
	    	        Instant instant = Instant.parse(timestamp);
	    	        ZonedDateTime zdt = instant.atZone(ZoneId.systemDefault());
	    	        
	    	        DateTimeFormatter formatter;
	    	        
	    	        // Show hourly data for short periods (Today, 15m, 30m, 1h, 24h)
	    	        // Show daily data for longer periods (7d, 30d, 90d, 1y, 1w)
	    	        if ("Today".equals(timeRange) || "15m".equals(timeRange) || "30m".equals(timeRange) || 
	    	            "1h".equals(timeRange) || "24h".equals(timeRange)) {
	    	            formatter = DateTimeFormatter.ofPattern("HH:00");
	    	        } else {
	    	            formatter = DateTimeFormatter.ofPattern("MMM dd");
	    	        }
	    	        
	    	        return zdt.format(formatter);
	    	    } catch (Exception e) {
	    	        return "Unknown";
	    	    }
	    	}

	    	private boolean isHourlyData(String timeRange) {
	    	    return "Today".equals(timeRange) || "15m".equals(timeRange) || "30m".equals(timeRange) || 
	    	           "1h".equals(timeRange) || "24h".equals(timeRange);
	    	}

	    	private Map<String, JSONObject> fillMissingTimeBuckets(Map<String, JSONObject> activityMap, String timeRange) {
	    	    Map<String, JSONObject> filledMap = new HashMap<>(activityMap);
	    	    
	    	    if (isHourlyData(timeRange)) {
	    	        // For hourly data, ensure we have all hours in the range
	    	        int hoursToShow = getHoursToShow(timeRange);
	    	        
	    	        // Get current hour to determine the starting point
	    	        ZonedDateTime now = ZonedDateTime.now();
	    	        
	    	        for (int i = hoursToShow - 1; i >= 0; i--) {
	    	            ZonedDateTime hourTime = now.minusHours(i);
	    	            String timeBucket = hourTime.format(DateTimeFormatter.ofPattern("HH:00"));
	    	            
	    	            if (!filledMap.containsKey(timeBucket)) {
	    	                JSONObject emptyData = new JSONObject();
	    	                emptyData.put("timeBucket", timeBucket);
	    	                emptyData.put("totalBytes", 0L);
	    	                emptyData.put("totalPackets", 0L);
	    	                emptyData.put("eventCount", 0);
	    	                filledMap.put(timeBucket, emptyData);
	    	            }
	    	        }
	    	    } else {
	    	        // For daily data
	    	        int daysToShow = getDaysToShow(timeRange);
	    	        LocalDate today = LocalDate.now();
	    	        
	    	        for (int i = daysToShow - 1; i >= 0; i--) {
	    	            LocalDate date = today.minusDays(i);
	    	            String timeBucket = date.format(DateTimeFormatter.ofPattern("MMM dd"));
	    	            
	    	            if (!filledMap.containsKey(timeBucket)) {
	    	                JSONObject emptyData = new JSONObject();
	    	                emptyData.put("timeBucket", timeBucket);
	    	                emptyData.put("totalBytes", 0L);
	    	                emptyData.put("totalPackets", 0L);
	    	                emptyData.put("eventCount", 0);
	    	                filledMap.put(timeBucket, emptyData);
	    	            }
	    	        }
	    	    }
	    	    
	    	    return filledMap;
	    	}

	    	private int getHoursToShow(String timeRange) {
	    	    switch (timeRange) {
	    	        case "15m": return 1; // Last hour
	    	        case "30m": return 1; // Last hour  
	    	        case "1h": return 1;  // Last hour
	    	        case "24h": return 24; // Last 24 hours
	    	        case "Today": return 24; // Today's 24 hours
	    	        default: return 24;
	    	    }
	    	}

	    	private int getDaysToShow(String timeRange) {
	    	    switch (timeRange) {
	    	        case "1w": return 7;   // Last 7 days
	    	        case "7d": return 7;   // Last 7 days
	    	        case "30d": return 30; // Last 30 days
	    	        case "90d": return 90; // Last 90 days
	    	        case "1y": return 365; // Last 365 days
	    	        default: return 7;
	    	    }
	    	}

	 

	    	private long getSafeLong1(Map<String, Object> map, String key) {
	    	    if (map != null && map.containsKey(key)) {
	    	        Object value = map.get(key);
	    	        if (value instanceof Number) {
	    	            return ((Number) value).longValue();
	    	        } else if (value instanceof String) {
	    	            try {
	    	                return Long.parseLong((String) value);
	    	            } catch (NumberFormatException e) {
	    	                return 0L;
	    	            }
	    	        }
	    	    }
	    	    return 0L;
	    	}
	    	
	    	public String insertQuerywithTag(String query, String FromDate, String toDate, String title, String Description,
	    			String tags, String label) {
	    		String result = null;

	    		String indexName = AppData.QUERY_INDEX;
	    		String checkQuery = query;

	    		SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd");
	    		// String query2 = null;
	    		System.out.println("fromdate1:" + FromDate);
	    		System.out.println("toDate1:" + toDate);
	    		System.out.println("label:" + label);
	    		System.out.println("query:" + query);
//	    		queryConver

	    		JSONArray queryfilters = null;

//	    		if (query.contains("\"@timestamp\"")) {
//	    			System.out.println("!query.contains(\"\"@timestamp\"\")" + !query.contains("\"@timestamp\""));
	    //
//	    			if (query.contains("@timestamp")) {
//	    				queryfilters = queryfilters(query, FromDate, toDate);
//	    				if (queryfilters.length() > 0) {
//	    					query2 = query;
//	    				}
	    //
//	    			} else {
//	    				queryfilters = queryfilters(query, FromDate, toDate);
//	    				if (queryfilters.length() > 0) {
//	    					query2 = query;
//	    				}
//	    			}
	    //
//	    		}

//	    		else {
//	    			System.out.println("query.contains(\"\"@timestamp\"\")" + query.contains("\"@timestamp\""));
	    		System.out.println("query:" + query + "fromdate:" + FromDate + "toDate:" + toDate);
	    		String currentDate = sdf.format(new Date());
	    		if (FromDate == null || FromDate.equalsIgnoreCase(" ") || FromDate.equalsIgnoreCase("")) {

	    			FromDate = currentDate + "T00:00:00";

	    		}
	    		if (toDate == null || toDate.equalsIgnoreCase(" ") || toDate.equalsIgnoreCase("")) {
	    			System.out.println(" FromDate null ");
	    			toDate = currentDate + "T23:59:59";
	    		}
	    		LocalDateTime istDateTime = LocalDateTime.parse(FromDate, DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss"));
	    		String isoTimestamp = istDateTime.atZone(ZoneId.of("Asia/Kolkata")).withZoneSameInstant(ZoneId.of("UTC"))
	    				.format(DateTimeFormatter.ISO_INSTANT);
	    		LocalDateTime istDateTime1 = LocalDateTime.parse(toDate, DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss"));

	    		String isoTimestamp1 = istDateTime1.atZone(ZoneId.of("Asia/Kolkata")).withZoneSameInstant(ZoneId.of("UTC"))
	    				.format(DateTimeFormatter.ISO_INSTANT);
//	    			String modifiedQuery = "";
////	    			String querystr=;
	    //
//	    			if (query.contains("where")) {
//	    				query2 = query + " and \"@timestamp\" > '" + isoTimestamp + "' and \"@timestamp\" < '" + isoTimestamp1
//	    						+ "'";
//	    			} else {
//	    				query2 = query + " where \"@timestamp\" > '" + isoTimestamp + "' and \"@timestamp\" < '" + isoTimestamp1
//	    						+ "'";
	    //
//	    			}
//	    		}

	    		GetIndexRequest request = new GetIndexRequest(indexName);

	    		boolean indexExists = false;
	    		try {
	    			indexExists = ElasticConnection.getConnection().indices().exists(request, RequestOptions.DEFAULT);
	    		} catch (IOException e) {
	    			e.printStackTrace();
	    		}
	    		String finalquery = query.trim();
	    		if (indexExists) {

	    			String[] fieldsToFetch = { "query", "Tag", "Title" };
	    			SearchRequest searchRequest = new SearchRequest(AppData.QUERY_INDEX);
	    			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
	    			searchSourceBuilder.fetchSource(fieldsToFetch, null);

	    			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();

//	    			TermQueryBuilder QueryTerm = QueryBuilders.termQuery("query.keyword", modifiedQuery);
	    			TermQueryBuilder Tagterm = QueryBuilders.termQuery("Title.keyword", title.trim());
//	    			boolQuery.should(QueryTerm);
	    			boolQuery.should(Tagterm);
	    			searchSourceBuilder.trackTotalHits(true);
	    			searchSourceBuilder.query(boolQuery);

	    			searchRequest.source(searchSourceBuilder);

	    			SearchResponse searchResponse = null;
	    			long totalDocumentCountSum = 0;
	    			try {
	    				searchResponse = ElasticConnection.getConnection().search(searchRequest, RequestOptions.DEFAULT);
	    				totalDocumentCountSum = searchResponse.getHits().getTotalHits().value;
	    				System.out.println("total hits::::" + totalDocumentCountSum);
	    			} catch (IOException e1) {
	    				// TODO Auto-generated catch block
	    				e1.printStackTrace();
	    			}

	    			if (totalDocumentCountSum > 0) {
	    				result = "Duplicate found";
	    			} else if (totalDocumentCountSum == 0) {
	    				try {

	    					JSONObject jsonobject = new JSONObject();

	    					ZonedDateTime now = ZonedDateTime.now();
	    					DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'");
	    					String timestamp = formatter.format(now);
	    					// String replacedquery = query2.trim(); // Regular expression to remove leading
	    					// spaces
	    					System.out.println("replacedquery query:::" + finalquery);
	    					jsonobject.put("query", finalquery);
	    					jsonobject.put("timestamp", timestamp);
	    					jsonobject.put("Title", title.trim());
	    					jsonobject.put("Description", Description);
	    					jsonobject.put("Tag", tags);

	    					jsonobject.put("Label", label);
	    					jsonobject.put("Fromdate", isoTimestamp);
	    					jsonobject.put("Todate", isoTimestamp1);
	    					System.out.println("final json array::" + jsonobject);

	    					IndexResponse indexResponse = null;
	    					IndexRequest indexRequest = null;

	    					try {
	    						indexRequest = new IndexRequest(AppData.QUERY_INDEX).source(jsonobject.toString(),
	    								XContentType.JSON);

	    						indexResponse = ElasticConnection.getConnection().index(indexRequest, RequestOptions.DEFAULT);

	    					} catch (Exception e) {
	    						result = "success";
	    						e.printStackTrace();
	    					}

	    				} catch (Exception e) {
	    					e.printStackTrace();
	    				}
	    			}

	    		}

	    		else {
	    			try {

	    				JSONObject jsobobject = new JSONObject();

	    				ZonedDateTime now = ZonedDateTime.now();
	    				DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'");
	    				String timestamp = formatter.format(now);
	    				// String finalquery = query.trim();
	    				System.out.println("finalquery query:::" + finalquery);
	    				// Regular expression to remove leading spaces

	    				jsobobject.put("query", finalquery);
	    				jsobobject.put("timestamp", timestamp);

	    				jsobobject.put("Title", title.trim());
	    				jsobobject.put("Description", Description);
	    				jsobobject.put("Tag", tags);
//	    				System.out.println("finalquery:::::" + finalquery);
	    				jsobobject.put("Label", label);
	    				jsobobject.put("Fromdate", isoTimestamp);
	    				jsobobject.put("Todate", isoTimestamp1);
	    				System.out.println("final json array::" + jsobobject);

	    				IndexResponse indexResponse = null;
	    				IndexRequest indexRequest = null;

	    				try {
	    					indexRequest = new IndexRequest(AppData.QUERY_INDEX).source(jsobobject.toString(),
	    							XContentType.JSON);

	    					indexResponse = ElasticConnection.getConnection().index(indexRequest, RequestOptions.DEFAULT);

	    				} catch (Exception e) {
	    					result = "success";
	    					e.printStackTrace();
	    				}

	    			} catch (Exception e) {
	    				e.printStackTrace();
	    			}
	    		}

	    		return result;

	    	}
			
}
