package ElasticSearch;

import java.io.IOException;
import org.elasticsearch.client.indices.GetMappingsRequest;
import org.elasticsearch.client.indices.GetMappingsResponse;
import org.elasticsearch.cluster.metadata.MappingMetadata;
import org.elasticsearch.common.collect.ImmutableOpenMap;
import java.io.IOException;
import java.util.List;
import java.util.Map;


import java.nio.charset.StandardCharsets;
import java.text.SimpleDateFormat;
import java.time.Instant;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.ZonedDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collection;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import org.apache.http.util.EntityUtils;
import org.elasticsearch.ElasticsearchStatusException;
import org.elasticsearch.action.fieldcaps.FieldCapabilities;
import org.elasticsearch.action.fieldcaps.FieldCapabilitiesRequest;
import org.elasticsearch.action.fieldcaps.FieldCapabilitiesResponse;
import org.elasticsearch.action.search.ClearScrollRequest;
import org.elasticsearch.action.search.SearchRequest;
import org.elasticsearch.action.search.SearchResponse;
import org.elasticsearch.action.search.SearchScrollRequest;
import org.elasticsearch.client.HttpAsyncResponseConsumerFactory;
import org.elasticsearch.client.Request;
import org.elasticsearch.client.RequestOptions;
import org.elasticsearch.client.Response;
import org.elasticsearch.client.RestHighLevelClient;
import org.elasticsearch.core.TimeValue;
import org.elasticsearch.index.query.BoolQueryBuilder;
import org.elasticsearch.index.query.QueryBuilders;
import org.elasticsearch.index.query.RangeQueryBuilder;
import org.elasticsearch.search.SearchHit;
import org.elasticsearch.search.SearchHits;
import org.elasticsearch.search.aggregations.AggregationBuilders;
import org.elasticsearch.search.aggregations.bucket.terms.Terms;
import org.elasticsearch.search.builder.SearchSourceBuilder;
import org.elasticsearch.search.sort.SortOrder;
import org.json.JSONArray;
import org.json.JSONObject;

import com.carrotsearch.hppc.cursors.ObjectCursor;
import com.carrotsearch.hppc.cursors.ObjectObjectCursor;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

import ATM.AppData;
import ATM.DeviceType;

import org.elasticsearch.index.query.QueryBuilder;

public class QueryDashboard_DaoImpl {

	ElasticConnection ElasticConnection = new ElasticConnection();
	public JSONArray searchquerybuilderDAO(String sqlQuery1, String FromDate, String toDate) {
	    JSONArray arr = new JSONArray();

	    try {
	        SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd");
	        DateTimeFormatter outputFormatter = DateTimeFormatter.ofPattern("dd-MM-yyyy HH:mm:ss");
	        ZoneId indianZone = ZoneId.of("Asia/Kolkata");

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

	        System.out.println("Original Query: " + sqlQuery1);

	        // Clean quotes/backticks from query
	        String cleanQuery = sqlQuery1.replaceAll("[`']", "");

	        String formattedTableName = "\"" + tableName + "\"";
	        String modifiedQuery = cleanQuery.replace(tableName, formattedTableName);
	        System.out.println("Modified Query (before WHERE): " + modifiedQuery);

	        // Convert timestamps IST -> UTC
	        LocalDateTime istStart = LocalDateTime.parse(FromDate, DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss"));
	        String isoStart = istStart.atZone(ZoneId.of("Asia/Kolkata"))
	                .withZoneSameInstant(ZoneId.of("UTC")).format(DateTimeFormatter.ISO_INSTANT);

	        LocalDateTime istEnd = LocalDateTime.parse(toDate, DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss"));
	        String isoEnd = istEnd.atZone(ZoneId.of("Asia/Kolkata"))
	                .withZoneSameInstant(ZoneId.of("UTC")).format(DateTimeFormatter.ISO_INSTANT);

	        // Declare timestampCondition outside so it can be used later
	        String timestampCondition = null;

	        // Check if timestamp condition already exists in the query
//	        if (sqlQuery1.contains("\"@timestamp\" > '") || sqlQuery1.contains("\"@timestamp\" < '")) {
//	            // Timestamp condition already present, so skip adding it
//	            timestampCondition = "";
//	        } else {
	            timestampCondition = "\"@timestamp\" > '" + isoStart + "' AND \"@timestamp\" < '" + isoEnd + "'";
	       // }
	            String lowerQuery = modifiedQuery.toLowerCase();
		        int whereIndex = lowerQuery.indexOf(" where ");
		        int insertPos = modifiedQuery.length();
		        int[] clausePositions = {lowerQuery.indexOf(" group by "), lowerQuery.indexOf(" order by "), lowerQuery.indexOf(" limit ")};
		        for (int pos : clausePositions) {
		            if (pos > 0) insertPos = Math.min(insertPos, pos);
		        }

		        // Build the final query, only add timestampCondition if not empty
		        String finalQuery;
		        if (timestampCondition == null || timestampCondition.isEmpty()) {
		            finalQuery = modifiedQuery;
		        } else {
		            if (whereIndex != -1) {
		                finalQuery = modifiedQuery.replaceFirst("(?i)where", "WHERE " + timestampCondition + " AND");
		            } else {
		                finalQuery = modifiedQuery.substring(0, insertPos) + " WHERE " + timestampCondition + " " + modifiedQuery.substring(insertPos);
		            }
		        }

		        // Properly quote multi-word literals in WHERE clause
		        finalQuery = finalQuery.replaceAll(
		                "(?i)(\\b\\w+\\b)\\s*=\\s*([^'\\s][^\\n]*?)(\\s+(AND|OR|ORDER BY|GROUP BY|LIMIT)|$)",
		                "$1='$2'$3"
		        );

		        // Dynamically quote any @-prefixed column anywhere in query
		        Pattern atColumnPattern = Pattern.compile("(?<!\")(@[a-zA-Z0-9_\\.]+)");
		        Matcher matcher = atColumnPattern.matcher(finalQuery);
		        StringBuffer sb = new StringBuffer();
		        while (matcher.find()) {
		            String col = matcher.group(1);
		            matcher.appendReplacement(sb, "\"" + col + "\"");
		        }
		        matcher.appendTail(sb);
		        finalQuery = sb.toString();

		        // Escape quotes for JSON payload
		        String jsonPayload = "{\"query\":\"" + finalQuery.replace("\"", "\\\"") + "\"}";
		        System.out.println("JSON Payload: " + jsonPayload);
	    

	        // Find positions for WHERE, GROUP BY, ORDER BY, LIMIT clauses
	    

	        // Execute Elasticsearch SQL request
	        Request request = new Request("POST", "/_sql?format=json");
	        request.setJsonEntity(jsonPayload);
	        Response response = ElasticConnection.getConnection().getLowLevelClient().performRequest(request);
	        String responseBody = EntityUtils.toString(response.getEntity(), StandardCharsets.UTF_8);

	        ObjectMapper objectMapper = new ObjectMapper();
	        JsonNode rootNode = objectMapper.readTree(responseBody);

	        Set<String> uniqueColumns = new LinkedHashSet<>();
	        List<List<String>> rows = new ArrayList<>();

	        if (rootNode.has("columns") && rootNode.has("rows")) {
	            for (JsonNode columnNode : rootNode.get("columns")) {
	                uniqueColumns.add(columnNode.get("name").asText());
	            }

	            for (JsonNode rowNode : rootNode.get("rows")) {
	                List<String> rowData = new ArrayList<>();
	                for (JsonNode cellNode : rowNode) {
	                    String value = cellNode.asText();

	                    // Convert ISO timestamp to IST format
	                    if (value.matches("\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}\\.\\d{3}Z")) {
	                        try {
	                            Instant instant = Instant.parse(value);
	                            ZonedDateTime indianTime = instant.atZone(indianZone);
	                            value = outputFormatter.format(indianTime);
	                        } catch (Exception ignored) {}
	                    }

	                    rowData.add(value);
	                }
	                rows.add(rowData);
	            }
	        }

	        JSONObject obj = new JSONObject();
	        obj.put("columns", uniqueColumns);
	        obj.put("rows", rows);
	        arr.put(obj);

	        System.out.println("Response: " + arr);

	    } catch (Exception e) {
	        e.printStackTrace();
	        arr.put("Bad");
	    }

	    ElasticConnection.closeconnection();
	    return arr;
	}

//	public JSONArray searchquerybuilderDAO(String sqlQuery1, String FromDate, String toDate) {
//	    JSONArray arr = new JSONArray();
//
//	    try {
//	        SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd");
//	        DateTimeFormatter outputFormatter = DateTimeFormatter.ofPattern("dd-MM-yyyy HH:mm:ss");
//	        ZoneId indianZone = ZoneId.of("Asia/Kolkata");
//
//	        String currentDate = sdf.format(new Date());
//	        if (FromDate == null || FromDate.trim().isEmpty()) {
//	            FromDate = currentDate + "T00:00:00";
//	        }
//	        if (toDate == null || toDate.trim().isEmpty()) {
//	            toDate = currentDate + "T23:59:59";
//	        }
//
//	        String tableName = extractTableName(sqlQuery1);
//	        if (tableName == null) {
//	            arr.put("Bad");
//	            return arr;
//	        }
//
//	        System.out.println("Original Query: " + sqlQuery1);
//
//	        // Clean quotes/backticks from query
//	        String cleanQuery = sqlQuery1.replaceAll("[`']", "");
//
//	        String formattedTableName = "\"" + tableName + "\"";
//	        String modifiedQuery = cleanQuery.replace(tableName, formattedTableName);
//	        System.out.println("Modified Query (before WHERE): " + modifiedQuery);
//
//	        // Convert timestamps IST -> UTC
//	        LocalDateTime istStart = LocalDateTime.parse(FromDate, DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss"));
//	        String isoStart = istStart.atZone(ZoneId.of("Asia/Kolkata"))
//	                .withZoneSameInstant(ZoneId.of("UTC")).format(DateTimeFormatter.ISO_INSTANT);
//
//	        LocalDateTime istEnd = LocalDateTime.parse(toDate, DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss"));
//	        String isoEnd = istEnd.atZone(ZoneId.of("Asia/Kolkata"))
//	                .withZoneSameInstant(ZoneId.of("UTC")).format(DateTimeFormatter.ISO_INSTANT);
//
//	        String timestampCondition = "\"@timestamp\" > '" + isoStart + "' AND \"@timestamp\" < '" + isoEnd + "'";
//
//	        // Insert WHERE or append timestamp condition
//	        String lowerQuery = modifiedQuery.toLowerCase();
//	        int whereIndex = lowerQuery.indexOf(" where ");
//	        int insertPos = modifiedQuery.length();
//	        int[] clausePositions = {lowerQuery.indexOf(" group by "), lowerQuery.indexOf(" order by "), lowerQuery.indexOf(" limit ")};
//	        for (int pos : clausePositions) {
//	            if (pos > 0) insertPos = Math.min(insertPos, pos);
//	        }
//
//	        String finalQuery;
//	        if (whereIndex != -1) {
//	            finalQuery = modifiedQuery.replaceFirst("(?i)where", "WHERE " + timestampCondition + " AND");
//	        } else {
//	            finalQuery = modifiedQuery.substring(0, insertPos) + " WHERE " + timestampCondition + " " + modifiedQuery.substring(insertPos);
//	        }
//
//	        // Properly quote multi-word literals in WHERE
//	        finalQuery = finalQuery.replaceAll(
//	                "(?i)(\\b\\w+\\b)\\s*=\\s*([^'\\s][^\\n]*?)(\\s+(AND|OR|ORDER BY|GROUP BY|LIMIT)|$)",
//	                "$1='$2'$3"
//	        );
//
//	        // Dynamically quote any @-prefixed column anywhere
//	        Pattern atColumnPattern = Pattern.compile("(?<!\")(@[a-zA-Z0-9_\\.]+)");
//	        Matcher matcher = atColumnPattern.matcher(finalQuery);
//	        StringBuffer sb = new StringBuffer();
//	        while (matcher.find()) {
//	            String col = matcher.group(1);
//	            matcher.appendReplacement(sb, "\"" + col + "\"");
//	        }
//	        matcher.appendTail(sb);
//	        finalQuery = sb.toString();
//
//	        // Escape quotes for JSON payload
//	        String jsonPayload = "{\"query\":\"" + finalQuery.replace("\"", "\\\"") + "\"}";
//	        System.out.println("JSON Payload: " + jsonPayload);
//
//	        // Execute request
//	        Request request = new Request("POST", "/_sql?format=json");
//	        request.setJsonEntity(jsonPayload);
//	        Response response = ElasticConnection.getConnection().getLowLevelClient().performRequest(request);
//	        String responseBody = EntityUtils.toString(response.getEntity(), StandardCharsets.UTF_8);
//
//	        ObjectMapper objectMapper = new ObjectMapper();
//	        JsonNode rootNode = objectMapper.readTree(responseBody);
//
//	        Set<String> uniqueColumns = new LinkedHashSet<>();
//	        List<List<String>> rows = new ArrayList<>();
//
//	        if (rootNode.has("columns") && rootNode.has("rows")) {
//	            for (JsonNode columnNode : rootNode.get("columns")) {
//	                uniqueColumns.add(columnNode.get("name").asText());
//	            }
//
//	            for (JsonNode rowNode : rootNode.get("rows")) {
//	                List<String> rowData = new ArrayList<>();
//	                for (JsonNode cellNode : rowNode) {
//	                    String value = cellNode.asText();
//
//	                    // Convert ISO timestamp to IST
//	                    if (value.matches("\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}\\.\\d{3}Z")) {
//	                        try {
//	                            Instant instant = Instant.parse(value);
//	                            ZonedDateTime indianTime = instant.atZone(indianZone);
//	                            value = outputFormatter.format(indianTime);
//	                        } catch (Exception ignored) {}
//	                    }
//
//	                    rowData.add(value);
//	                }
//	                rows.add(rowData);
//	            }
//	        }
//
//	        JSONObject obj = new JSONObject();
//	        obj.put("columns", uniqueColumns);
//	        obj.put("rows", rows);
//	        arr.put(obj);
//
//	        System.out.println("Response: " + arr);
//
//	    } catch (Exception e) {
//	        e.printStackTrace();
//	        arr.put("Bad");
//	    }
//
//	    ElasticConnection.closeconnection();
//	    return arr;
//	}


//	public JSONArray searchquerybuilderDAO(String sqlQuery1, String FromDate, String toDate) {
//		JSONArray arr = new JSONArray();
//
//		try {
//			System.out.println("query:" + sqlQuery1 + "  " + "timerange:" + FromDate + ":" + toDate);
//			SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd");
//
//			
//
//			DateTimeFormatter inputFormatter = DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss.SSSX");
//			DateTimeFormatter outputFormatter = DateTimeFormatter.ofPattern("dd-MM-yyyy HH:mm:ss");
//
//			ZoneId indianZone = ZoneId.of("Asia/Kolkata");
//			
//			String currentDate = sdf.format(new Date());
//			if (FromDate == null || FromDate.equalsIgnoreCase(" ") || FromDate.equalsIgnoreCase("")) {
//
//				FromDate = currentDate + "T00:00:00";
//
//			}
//			if (toDate == null || toDate.equalsIgnoreCase(" ") || toDate.equalsIgnoreCase("")) {
//				System.out.println(" FromDate null ");
//				toDate = currentDate + "T23:59:59";
//			}
//			String tableName = extractTableName(sqlQuery1);
//			if (tableName == null) {
//				arr.put("Bad");
//				return arr;
//			}
//
//			System.out.println("tableName:" + tableName);
//			String cleanQuery = sqlQuery1.replaceAll("[`'\"]", "");
//			System.out.println("cleanQuery:" + cleanQuery);
//			String formattedTableName = "\"" + tableName + "\""; // use only single-layer quote
//			System.out.println("formattedTableName: " + formattedTableName);
//			LocalDateTime istDateTime = LocalDateTime.parse(FromDate,
//					DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss"));
//			BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();
//// Convert LocalDateTime to ISO 8601 timestamp in UTC
//			String isoTimestamp = istDateTime.atZone(ZoneId.of("Asia/Kolkata")).withZoneSameInstant(ZoneId.of("UTC"))
//					.format(DateTimeFormatter.ISO_INSTANT);
//			LocalDateTime istDateTime1 = LocalDateTime.parse(toDate,
//					DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss"));
//
//// Convert LocalDateTime to ISO 8601 timestamp in UTC
//			String isoTimestamp1 = istDateTime1.atZone(ZoneId.of("Asia/Kolkata")).withZoneSameInstant(ZoneId.of("UTC"))
//					.format(DateTimeFormatter.ISO_INSTANT);
//			String modifiedQuery = "";
//			//modifiedQuery = sqlQuery1.replaceAll(tableName, formattedTableName);
//			//System.out.println("modifiedQuery:"+modifiedQuery);
//			 modifiedQuery = cleanQuery.replace(tableName, formattedTableName);
//			System.out.println("modifiedQuery (before WHERE): " + modifiedQuery);
//			StringBuilder modifiedQuery1 = new StringBuilder();
//			//String[] parts = modifiedQuery.split("\\s+"); // Split by whitespace
//
//			boolean tableNameFound = false;
//			boolean whereInserted = false;
//
//	        String timestampCondition = "\"@timestamp\" > '" + isoTimestamp + "' AND \"@timestamp\" < '" + isoTimestamp1 + "'";
//
//	        String lowerQuery = modifiedQuery.toLowerCase();
//	        int whereIndex = lowerQuery.indexOf(" where ");
//	        int insertPos = modifiedQuery.length();
//
//	        int[] clausePositions = {
//	            lowerQuery.indexOf(" group by "),
//	            lowerQuery.indexOf(" order by "),
//	            lowerQuery.indexOf(" limit ")
//	        };
//
//	        for (int pos : clausePositions) {
//	            if (pos > 0) insertPos = Math.min(insertPos, pos);
//	        }
//	        String finalQuery ="";
//	        if (whereIndex != -1) {
//	        	 finalQuery =modifiedQuery.replaceFirst("(?i)where", "WHERE " + timestampCondition + " AND");
//	        } else {
//	       	 finalQuery = modifiedQuery.substring(0, insertPos) + " WHERE " + timestampCondition + " " + modifiedQuery.substring(insertPos);
//	        }
//			System.out.println("Modified Query: " + finalQuery.toString().trim());
//
//		 finalQuery = finalQuery.toString().replace("\"", "\\\""); // Escape double quotes within the SQL
//																				// query
//
////		 finalQuery = finalQuery.replaceAll("(?i)(?<=\\s)@timestamp(?=\\s|>|<|=)", "\\\\\"@timestamp\\\\\"");
//		 
//		// Before sending to ES, ensure literals are wrapped in single quotes
//		// finalQuery = finalQuery.replaceAll("(?i)(event\\.action)=([^\\s]+(\\s[^\\s]+)*)", "$1='$2'");
//		// Wrap only non-numeric values after '=' in single quotes
//		// finalQuery = finalQuery.replaceAll("(?i)(\\b\\w+\\b)\\s*=\\s*([^'\\s][^\\s]*)", "$1='$2'");
//		// Wrap everything after '=' until the next AND/OR/order by/group by/limit
//		 //finalQuery = finalQuery.replaceAll("(?i)(\\b\\w+\\b)\\s*=\\s*([^'\\s][^\\s]*(?:\\s[^\\s]+)*)", "$1='$2'");
//
//			String jsonPayload = "{\"query\":\"" + finalQuery + "\"}";
//
//			System.out.println("JSON Payload: " + jsonPayload);
//
//			Request request = new Request("POST", "/_sql?format=json");
//			request.setJsonEntity(jsonPayload);
//			Response response = null;
//			String result = "";
//			// Execute the request
//			try {
//
//				response = ElasticConnection.getConnection().getLowLevelClient().performRequest(request);
//				String responseBody = EntityUtils.toString(response.getEntity(), StandardCharsets.UTF_8);
//				List<List<String>> columns = new ArrayList<>();
//				List<List<String>> rows = new ArrayList<>();
//
//				ObjectMapper objectMapper = new ObjectMapper();
//				JsonNode rootNode = objectMapper.readTree(responseBody);
//				Set<String> uniqueColumns = new LinkedHashSet<>(); // Use LinkedHashSet to preserve order
//				// List<JsonNode> rows = new ArrayList<>();
//				System.out.println("rootNode status:" + rootNode.get("status"));
//				if (rootNode.has("rows") && rootNode.has("columns")) {
//					// Extract columns
//					for (JsonNode columnNode : rootNode.get("columns")) {
//						List<String> columnsData = new ArrayList<>();
//						for (JsonNode cellNode : columnNode) {
//							columnsData.add(cellNode.asText());
//						}
//
//						// Add the first element (column name) to the set of unique columns
//						uniqueColumns.add(columnsData.get(0));
//					}
//
//					// Add unique columns to the result list
//					// columns.add(uniqueColumns);
//
//					// Extract rows
//					JsonNode rowsNode = rootNode.get("rows");
//					for (JsonNode rowNode : rowsNode) {
//						List<String> rowData = new ArrayList<>();
//						for (JsonNode cellNode : rowNode) {
//							String value = cellNode.asText();
//
//							// Check if the value looks like an ISO timestamp
//							if (value.matches("\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}\\.\\d{3}Z")) {
//								try {
//									Instant instant = Instant.from(inputFormatter.parse(value));
//									ZonedDateTime indianTime = instant.atZone(indianZone);
//									value = outputFormatter.format(indianTime);
//								} catch (Exception e) {
//									// Fallback: keep original value
//								}
//							}
//
//							rowData.add(value);
//						}
//						// JsonNode rowJson = convertListToJson(rowData, objectMapper);
//						rows.add(rowData);
//
//					}
//				}
//
//				// Print columns and rows
//				System.out.println("Columns: " + uniqueColumns);
//				System.out.println("Rows: " + rows);
//
//				JSONObject obj = new JSONObject();
//				obj.put("columns", uniqueColumns);
//				obj.put("rows", rows);
//				arr.put(obj);
//
//			} catch (Exception e) {
//				result = "Bad";
//				arr.put(result);
//			}
//			System.out.println("response: " + arr);
//
//			// Read and print the response
//
//		} catch (Exception e) {
//			e.printStackTrace();
//			System.err.println("Error connecting to Elasticsearch: " + e.getMessage());
//		}
//		ElasticConnection.closeconnection();
//		return arr;
//	}


	private static String extractTableName(String sqlQuery) {
	    String tableName = null;
	    // Include * and also allow for optional quotes around the table name
	    String regex = "\\bFROM\\s+[`'\"]?([a-zA-Z0-9_\\-.*]+)[`'\"]?";
	    Pattern pattern = Pattern.compile(regex, Pattern.CASE_INSENSITIVE);
	    Matcher matcher = pattern.matcher(sqlQuery);

	    if (matcher.find()) {
	        tableName = matcher.group(1);
	    }

	    return tableName;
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
				// System.out.println("sourceAsMap:"+sourceAsMap);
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

//			System.out.println("arr:" + jsonArray);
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
	
	
	// 
		public JSONArray getFieldsByIndex(String indexName) {
		    JSONArray result = new JSONArray();
		    JSONObject obj = new JSONObject();
		    
		    try {
		    	if(!(indexName.contentEquals("") || indexName == null)) {
		        FieldCapabilitiesRequest request = new FieldCapabilitiesRequest()
		            .indices(indexName)
		            .fields("*");
		        
		        FieldCapabilitiesResponse response = ElasticConnection.getConnection()
		            .fieldCaps(request, RequestOptions.DEFAULT);
		        
		        for (String field : response.get().keySet()) {
		        	obj.put(field, "");	            
		        }
		        result.put(obj);
		     }
		    } catch (Exception e) {
		        e.printStackTrace();
		        System.err.println("Error getting fields from index '" + indexName + "': " + e.getMessage());
		    } finally {
		        ElasticConnection.closeconnection();
		    }
		    return result;
		}

		
		
		public JSONArray getValByField(String field) {
		    JSONArray jsonArray = new JSONArray();
		    HashSet<String> uniqueValues = new HashSet<>();

		    try {
		        SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();

		        BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();
		        RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp").from("now/d").to("now");
		        boolQuery.must(rangeQuery);
		        searchSourceBuilder.query(boolQuery);
		        searchSourceBuilder.sort("@timestamp", SortOrder.DESC);
		        searchSourceBuilder.size(10000);
		        
		        searchSourceBuilder.fetchSource(new String[]{field}, null);

		        SearchResponse searchResponse = ElasticConnection.searchrequest(searchSourceBuilder);

		        SearchHits hits = searchResponse.getHits();
		        for (SearchHit hit : hits.getHits()) {
		            Map<String, Object> sourceAsMap = hit.getSourceAsMap();
		            
		            Object fieldValue = getNestedFieldValue(sourceAsMap, field);
		            
		            if (fieldValue != null) {
		                if (fieldValue instanceof Collection) {
		                    for (Object item : (Collection<?>) fieldValue) {
		                        addUniqueValue(jsonArray, uniqueValues, item.toString());
		                    }
		                } else {
		                    addUniqueValue(jsonArray, uniqueValues, fieldValue.toString());
		                }
		            }
		        }
		    } catch (Exception e) {
		        e.printStackTrace();
		        System.err.println("Error connecting to Elasticsearch: " + e.getMessage());
		    } finally {
		        ElasticConnection.closeconnection();
		    }
		    return jsonArray;
		}

		private Object getNestedFieldValue(Map<String, Object> sourceMap, String field) {
		    String[] fieldParts = field.split("\\.");
		    Map<String, Object> currentMap = sourceMap;
		    
		    for (int i = 0; i < fieldParts.length - 1; i++) {
		        Object value = currentMap.get(fieldParts[i]);
		        if (value instanceof Map) {
		            currentMap = (Map<String, Object>) value;
		        } else {
		            return null;
		        }
		    }
		    
		    return currentMap.get(fieldParts[fieldParts.length - 1]);
		}

		private void addUniqueValue(JSONArray jsonArray, HashSet<String> uniqueValues, String value) {
		    if (!uniqueValues.contains(value)) {
		        uniqueValues.add(value);
		        jsonArray.put(value);
		    }
		}

		
		
		// get Values
//		public JSONObject getFieldNamesAndValues() {
//		    JSONObject result = new JSONObject();
//		    JSONArray baseFields = new JSONArray();
//		    JSONObject fieldValues = new JSONObject();
//		    JSONArray operators = new JSONArray(new String[]{"AND", "OR"});
//
//		    try {
//		        Set<String> allFields = getAllFieldNamesFromIndex1();
//		        
//		        for (String field : allFields) {
//		            baseFields.put(field);
//		            fieldValues.put(field, new JSONArray());
//		        }
//
//		        Map<String, Set<Object>> fieldValueMap = new HashMap<>();
//		        for (String field : allFields) {
//		            fieldValueMap.put(field, new HashSet<>());
//		        }
//
//		        SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
//		        BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();
//		        
//		        searchSourceBuilder.query(boolQuery);
//		        searchSourceBuilder.size(1000); 
//		    	
//		        // Create search request with index name
//		        SearchRequest searchRequest = new SearchRequest("winlogbeat-*, filebeat-*,log-*");
//		        
////		        SearchRequest searchRequest = new SearchRequest(AppData.windows_index , AppData.network_index , AppData.linux_index);
//		        searchRequest.source(searchSourceBuilder);
//
//		        SearchResponse searchResponse = ElasticConnection.getConnection().search(searchRequest, RequestOptions.DEFAULT);
//		        SearchHits hits = searchResponse.getHits();
//
//		        for (SearchHit hit : hits.getHits()) {
//		            Map<String, Object> sourceAsMap = hit.getSourceAsMap();
//		            collectFieldValues1(sourceAsMap, "", fieldValueMap, allFields);
//		        }
//
//		        for (Map.Entry<String, Set<Object>> entry : fieldValueMap.entrySet()) {
//		            JSONArray valuesArray = fieldValues.getJSONArray(entry.getKey());
//		            for (Object value : entry.getValue()) {
//		            	//System.out.println("vealue:"+value);
//		                if (value != null) {
//		                    //valuesArray.put(value.toString());
//		                	  valuesArray.put("\"" + value.toString().replace("\"", "\\\"") + "\"");
//		                }
//		            }
//		        }
//
//		    } catch (Exception e) {
//		        e.printStackTrace();
//		        System.err.println("Error connecting to Elasticsearch: " + e.getMessage());
//		    }
//
//		    result.put("baseFields", baseFields);
//		    result.put("fieldValues", fieldValues);
//		    result.put("operators", operators);
//
////		    System.out.println("Final JSONObject : " + result);
//		    ElasticConnection.closeconnection();
//		    return result;
//		}
//		
		

		

//		public JSONObject getFieldNamesAndValues() {
//		    JSONObject result = new JSONObject();
//		    JSONArray baseFields = new JSONArray();
//		    JSONObject fieldValues = new JSONObject();
//		    JSONArray operators = new JSONArray(new String[]{"AND", "OR"});
//
//		    try {
//		        Set<String> allFields = getAllFieldNamesFromIndex1();
//		        Map<String, Set<Object>> fieldValueMap = new HashMap<>();
//
//		        for (String field : allFields) {
//		            fieldValueMap.put(field, new HashSet<>());
//		        }
//
//		        // Create search request for scroll
//		        SearchRequest searchRequest = new SearchRequest("winlogbeat-*, filebeat-*,log-*");
//		        SearchSourceBuilder sourceBuilder = new SearchSourceBuilder();
//		        sourceBuilder.query(QueryBuilders.matchAllQuery());
//		        sourceBuilder.size(500); // batch size
//
//		        searchRequest.source(sourceBuilder);
//		        searchRequest.scroll(TimeValue.timeValueMinutes(2L)); // keep context alive
//
//		    
//		        SearchResponse searchResponse = ElasticConnection.getConnection().search(searchRequest, RequestOptions.DEFAULT);
//
//		        String scrollId = searchResponse.getScrollId();
//		        SearchHits hits = searchResponse.getHits();
//
//		        while (hits != null && hits.getHits().length > 0) {
//		            for (SearchHit hit : hits.getHits()) {
//		                Map<String, Object> doc = hit.getSourceAsMap();
//		                collectFieldValues1(doc, "", fieldValueMap, allFields);
//		            }
//
//		            // Fetch next scroll
//		            SearchScrollRequest scrollRequest = new SearchScrollRequest(scrollId);
//		            scrollRequest.scroll(TimeValue.timeValueMinutes(2L));
//		            searchResponse = ElasticConnection.getConnection().scroll(scrollRequest, RequestOptions.DEFAULT);
//		            scrollId = searchResponse.getScrollId();
//		            hits = searchResponse.getHits();
//		        }
//
//		        // Clear scroll context
//		        ClearScrollRequest clearScrollRequest = new ClearScrollRequest();
//		        clearScrollRequest.addScrollId(scrollId);
//		        ElasticConnection.getConnection().clearScroll(clearScrollRequest, RequestOptions.DEFAULT);
//
//		        // Add only fields with values
//		        for (Map.Entry<String, Set<Object>> entry : fieldValueMap.entrySet()) {
//		            String field = entry.getKey();
//		            Set<Object> values = entry.getValue();
//
//		            if (!values.isEmpty()) {
//		                baseFields.put(field);
//		                JSONArray valuesArray = new JSONArray();
//		                for (Object val : values) {
//		                    valuesArray.put("\"" + val.toString().replace("\"", "\\\"") + "\"");
//		                }
//		                fieldValues.put(field, valuesArray);
//		            }
//		        }
//
//		    } catch (Exception e) {
//		        e.printStackTrace();
//		        System.err.println("Error retrieving values: " + e.getMessage());
//		    }
//
//		    result.put("baseFields", baseFields);
//		    result.put("fieldValues", fieldValues);
//		    result.put("operators", operators);
//		    ElasticConnection.closeconnection();
//		    return result;
//		}

//		private Set<String> getAllFieldNamesFromIndex1() throws Exception {
//		    Set<String> fieldNames = new HashSet<>();
//		    
//		    FieldCapabilitiesRequest request = new FieldCapabilitiesRequest()
////		    	.indices("winlogbeat-*, filebeat-*,logs-*")
//		    	.indices(AppData.windows_index , AppData.network_index, AppData.linux_index)
//		        .fields("*");
//		    
//		    FieldCapabilitiesResponse response = ElasticConnection.getConnection()
//		        .fieldCaps(request, RequestOptions.DEFAULT);
//		    
//		    fieldNames.addAll(response.get().keySet());
//		    
//		    return fieldNames;
//		}
		

	
//		private Set<String> getAllFieldNamesFromIndex1() throws Exception {
//		    Set<String> fieldNames = new HashSet<>();
//		    
//		    // List of desired fields to include
//		    String[] desiredFields = {
//		    	    "event.action",
//		    	    "event.category",
//		    	    "event.code",
//		    	    "event.dataset",
//		    	    "event.hash",
//		    	    "event.kind",
//		    	    "event.module",
//		    	    "event.outcome",
//		    	    "event.provider",
//		    	    "event.type",
//		    	    "destination.as.organization.name",
//		    	    "destination.geo.city_name",
//		    	    "destination.geo.country_name",
//		    	    "destination.geo.region_iso_code",
//		    	    "destination.ip",
//		    	    "destination.packets",
//		    	    "destination.port",
//		    	    "destination.port",
//		    	    "destination.process.args",
//		    	    "dns.question.name",
//		    	    "dns.question.registered_domain",
//		    	    "dns.question.registered_domain",
//		    	    "dns.question.subdomain",
//		    	    "domainname",
//		    	    "file.Compression",
//		    	    "file.directory",
//		    	    "file.directory",
//		    	    "file.hash.sha1",
//		    	    "file.hash.sha256",
//		    	    "file.hash.sha256",
//		    	    "file.name",
//		    	    "file.path",
//		    	    "host.geo.country_name",
//		    	    "host.hostname",
//		    	    "host.hostname",
//		    	    "host.id",
//		    	    "host.ip",
//		    	    "host.name",
//		    	    "http.request.method",
//		    	    "http.response.body.content",
//		    	    "logger_ip",
//		    	    "logger_ip.keyword",
//		    	    "network.bytes",
//		    	    "network.connected_to.keyword",
//		    	    "network.dns.keyword",
//		    	    "network.packets",
//		    	    "network.port.keyword",
//		    	    "network.protocol",
//		    	    "network.transport",
//		    	    "network.transport.keyword",
//		    	    "network.type",
//		    	    "network.type.keyword",
//		    	    "package.size",
//		    	    "process.args",
//		    	    "process.args.keyword",
//		    	    "process.args_count",
//		    	    "process.command_line",
//		    	    "process.command_line.keyword",
//		    	    "process.entity_id",
//		    	    "process.entity_id.keyword",
//		    	    "process.executable",
//		    	    "process.hash.md5.keyword",
//		    	    "process.hash.sha256",
//		    	    "process.parent.CommandLine.keyword",
//		    	    "process.parent.args",
//		    	    "process.parent.args.keyword",
//		    	    "source.bytes",
//		    	    "source.bytes.keyword",
//		    	    "source.geo.city_name.keyword",
//		    	    "source.geo.country_iso_code",
//		    	    "source.geo.country_iso_code.keyword",
//		    	    "source.geo.location.lat",
//		    	    "source.geo.location.lon",
//		    	    "source.geo.region_iso_code",
//		    	    "source.geo.region_name",
//		    	    "source.ip",
//		    	    "source.packets",
//		    	    "source.port",
//		    	    "winlog.event_id.keyword"
//		    	};
//
//		    
//		    FieldCapabilitiesRequest request = new FieldCapabilitiesRequest()
//		        .indices("winlogbeat-*, filebeat-*,log-*")  //AppData.windows_index , AppData.network_index, AppData.linux_index
////		        .indices(AppData.windows_index + ", " + AppData.network_index + "," + AppData.linux_index)
//		        .fields(desiredFields);
//		    
//		    FieldCapabilitiesResponse response = ElasticConnection.getConnection()
//		        .fieldCaps(request, RequestOptions.DEFAULT);
//		    
//		    fieldNames.addAll(response.get().keySet());
//		    
//		    return fieldNames;
//		}
		
		
		private void collectFieldValues1(Map<String, Object> fields, String prefix, Map<String, Set<Object>> fieldValueMap,
				Set<String> targetFields) {
			for (Map.Entry<String, Object> entry : fields.entrySet()) {
				String fieldName = entry.getKey();
				Object fieldValue = entry.getValue();
				String fullFieldName = prefix.isEmpty() ? fieldName : prefix + "." + fieldName;

				boolean isTargetField = targetFields.contains(fullFieldName)
//						|| targetFields.contains(fullFieldName + ".keyword");
						|| targetFields.contains(fullFieldName + "");

				if (isTargetField && fieldValue != null) {
					String targetFieldName = targetFields.contains(fullFieldName) ? fullFieldName
//							: fullFieldName + ".keyword";
							: fullFieldName + "";

					if (fieldValue instanceof Collection) {
						for (Object item : (Collection<?>) fieldValue) {
							addValueToFieldMap1(fieldValueMap, targetFieldName, item);
						}
					} else {
						addValueToFieldMap1(fieldValueMap, targetFieldName, fieldValue);
					}
				}

				if (fieldValue instanceof Map) {
					collectFieldValues1((Map<String, Object>) fieldValue, fullFieldName, fieldValueMap, targetFields);
				} else if (fieldValue instanceof List) {
					for (Object item : (List<?>) fieldValue) {
						if (item instanceof Map) {
							collectFieldValues1((Map<String, Object>) item, fullFieldName, fieldValueMap, targetFields);
						} else if (!isTargetField) {
							String potentialKeywordField = fullFieldName + "";
							if (targetFields.contains(potentialKeywordField)) {
								addValueToFieldMap1(fieldValueMap, potentialKeywordField, item);
							}
						}
					}
				}
			}
		}

		private void addValueToFieldMap1(Map<String, Set<Object>> fieldValueMap, String fieldName, Object value) {
			if (value == null)
				return;
			if (!fieldValueMap.containsKey(fieldName)) {
				fieldValueMap.put(fieldName, new HashSet<>());
			}
			Object valueToAdd = value;
			if (value instanceof Number) {
				valueToAdd = value.toString();
			}

			fieldValueMap.get(fieldName).add(valueToAdd);
		}

		
		
		// SQL query fields 
		
		public JSONObject getAllFieldNames() {
		    JSONObject result = new JSONObject();
		    JSONArray baseFields = new JSONArray();
		    JSONArray operators = new JSONArray(new String[]{"and", "or", "not"});

		    // 1. Predefined configurations
		    final String[] importantIndices = {
		        AppData.windows_index, 
		        AppData.network_index,
		        AppData.linux_index,
		        AppData.AnomalyIndex
		    };

		    try {
		        // 2. Create request with proper timeout handling
		        FieldCapabilitiesRequest request = new FieldCapabilitiesRequest()
		            .indices("*")  // Or specific patterns like "winlogbeat-*"
		            .fields("*");

		        // 3. Set timeout at the client level
		        RequestOptions.Builder options = RequestOptions.DEFAULT.toBuilder();
		        options.setHttpAsyncResponseConsumerFactory(
		            new HttpAsyncResponseConsumerFactory
		                .HeapBufferedResponseConsumerFactory(30 * 1024 * 1024) // 30MB buffer
		        );

		        // 4. Execute with optimized settings
		        long startTime = System.currentTimeMillis();
		        FieldCapabilitiesResponse response = ElasticConnection.getConnection()
		            .fieldCaps(request, options.build());

		        // 5. Parallel processing of fields
		        response.get().keySet().parallelStream()
		               .forEach(baseFields::put);

		        System.out.println("Field fetch completed in " + 
		            (System.currentTimeMillis() - startTime) + "ms");

		        // 6. Build result
		        result.put("tablenames", new JSONArray(importantIndices));
		        result.put("baseFields", baseFields);
		        result.put("operators", operators);

		    } catch (Exception e) {
		        System.err.println("Field fetch error: " + e.getMessage());
		        // Return partial results if possible
		        result.put("error", "Partial results: " + e.getMessage());
		    } finally {
		        ElasticConnection.closeconnection();
		    }

		    return result;
		}
		
		
		
		// Last Updated Query Suggestion
		
		
//		public JSONObject getFieldNamesAndValues(String timerange, String fromDate, String toDate) throws IOException {
//		     String dateField = "@timestamp";
//		        SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd");
//		        String currentDate = sdf.format(new Date());
//
//		        if (fromDate == null || fromDate.trim().isEmpty()) {
//		            fromDate = currentDate + "T00:00:00";
//		        }
//		        if (toDate == null || toDate.trim().isEmpty()) {
//		            System.out.println("FromDate is null or empty");
//		            toDate = currentDate + "T23:59:59";
//		        }
//		        RangeQueryBuilder dateRangeQuery=null;
//		        if(timerange !=null)
//		        {
//		        	 dateRangeQuery = ElasticConnection.createRangeQuery(timerange);
//		    	    //	boolQuery.must(rangeQuery);
//		        }
//		        else {
//		        	  dateRangeQuery = QueryBuilders.rangeQuery(dateField)
//		  	                .from(fromDate)
//		  	                .to(toDate)
//		  	                .includeLower(true)
//		  	                .includeUpper(true);
//		        }
//
//		    List<String> indices = Arrays.asList("winlogbeat-*", "filebeat-*", "logs-*");
//		    List<String> fields = Arrays.asList(
//		    		"host.ip","host.hostname","host.name","host.id","host.mac","host.os.type","host.os.version","host.os.name",
//	        		"user.name","user_id","host.architecture","logger_ip","event.category","event.action",
//	        		"event.outcome","event.type","event.module","event.code","event.kind","event.original","event.ingested",
//	        		"event.dataset","event.provider","source.ip","source.port","source.bytes",
//	        		"source.geo.city_name","source.geo.country_name","source.geo.country_iso_code","source.geo.location",
//	        		"source.geo.continent_code","source.geo.continent_name","source.packets","source.proccess.name",
//	        		"source.proccess.args","source.proccess.executable","source.proccess.parent.ArgsCount","source.proccess.parent.CommandLine",
//	        		"source.proccess.parent.Executable","source.registered_domain","source.subdomain",
//	        		"destination.ip","destination.port","destination.bytes","destination.geo.city_name","destination.geo.country_name",
//	        		"destination.geo.country_iso_code","destination.geo.location","destination.geo.continent_code",
//	        		"destination.geo.continent_name","destination.packets","destination.proccess.name","destination.proccess.args",
//	        		"destination.proccess.executable","destination.proccess.parent.ArgsCount","destination.proccess.parent.CommandLine",
//	        		"destination.proccess.parent.Executable","destination.registered_domain","@timestamp",
//	        		"winlog.computer_name","winlog.event_id","winlog.logon.type","winlog.provider_name",
//	        		"winlog.event_data.TargetUserName","winlog.event_data.TargetUserSid","winlog.event_data.TargetUser",
//	        		"winlog.event_data.ImageName","winlog.event_data.ImagePath","winlog.event_data.Application",
//	        		"winlog.task","winlog.event_data.URL","file.created","file.name",
//	        		"file.path","file.hash.sha256","file.hash.md5","file.extension","file.type","file.accessed",
//	        		"file.size","process.name","proccess.args","proccess.args_count","proccess.command_line",
//	        		"proccess.entity_id","proccess.executable","proccess.hash.sha256",
//	        		"proccess.hash.md5","proccess.parent.args","proccess.parent.args.count","proccess.parent.command_line",
//	        		"proccess.parent.entity_id","proccess.parent.executable","proccess.parent.hash.sha256",
//	        		"proccess.parent.hash.md5","proccess.parent.name","proccess.parent.user.name",
//	        		"proccess.parent.user.id","proccess.user.name","proccess.user.id",	"network.packets",
//	        		"network.bytes","network.name","network.protocol","network.direction",
//	        		"network.transport","network.type","host.network.egress.packets",
//	        		"host.network.ingress.packets","http.request.bytes","http.response.bytes","http.request.body.bytes",
//	        		"http.response.body.bytes","event.url","url.domain","url.extension",	"url.path","url.oringinal",
//	        		"url.query","url.port",	"url.registered_domain",
//	        		"url_status","dns.question.registered_domain",
//	        		"dns.question.name","dns.question.type","dns.question.subdomain",
//	        		"dns.question.top_level.domain","dns.resolved_ip",
//	        		"dns.answers.name","dns.answers.protocol",
//	        		"dns.answers.type","packet.size","dhcpv4.client_ip","dhcpv4.option.domain_name","dhcpv4.option.hostname","dhcpv4.option.message"
//	     
//		    );
//
//		    JSONObject result = new JSONObject();
//		    JSONArray baseFields = new JSONArray();
//		    JSONObject fieldValues = new JSONObject();
//		    JSONArray operators = new JSONArray(new String[]{"AND", "OR"});
//
//		    RestHighLevelClient client = ElasticConnection.getConnection();
//
//		    for (String field : fields) {
//		        String finalField = resolveKeywordField(client, indices, field);
//		        System.out.println("\n=== ✅ Unique values for field: " + finalField + " ===");
//
//		        List<String> uniqueValues = fetchUniqueValues(client, indices, finalField,dateRangeQuery);
//		        if (uniqueValues.isEmpty()) {
//		            System.out.println("❌ No data found for field: " + finalField);
//		            continue;
//		        } else {
//		            uniqueValues.forEach(val -> System.out.println(" - " + val));
//		        }
//
//		        // ✅ Add to baseFields and fieldValues
//		        baseFields.put(field);
//		        JSONArray valuesArray = new JSONArray();
//		        for (String val : uniqueValues) {
//		           // valuesArray.put(val.replace("\"", "\\\""));
//		        	valuesArray.put(val);
//		        }
//		        fieldValues.put(field, valuesArray);
//		    }
//
//		    result.put("baseFields", baseFields);
//		    result.put("fieldValues", fieldValues);
//		    result.put("operators", operators);
//
//		    ElasticConnection.closeconnection();
//		    return result;
//		}
//
//		private static String resolveKeywordField(RestHighLevelClient client, List<String> indices, String field) throws IOException {
//		    GetMappingsRequest request = new GetMappingsRequest().indices(indices.toArray(new String[0]));
//		    GetMappingsResponse response = client.indices().getMapping(request, RequestOptions.DEFAULT);
//		    Map<String, MappingMetadata> mappings = response.mappings();  // ✅ correct type
//
//		    for (Map.Entry<String, MappingMetadata> entry : mappings.entrySet()) {
//		        MappingMetadata mappingMetadata = entry.getValue();
//		        Map<String, Object> mapping = mappingMetadata.getSourceAsMap();
//		        if (isKeywordField(mapping, field)) {
//		            System.out.println("ℹ️ Using .keyword for: " + field);
//		            return field + ".keyword";
//		        }
//		    }
//		    return field;
//		}
//
//
//
//		// ✅ Traverses mapping to check if field has 'keyword'
//		private static boolean isKeywordField(Map<String, Object> mapping, String field) {
//		    String[] parts = field.split("\\.");
//		    Map<String, Object> current = mapping;
//
//		    for (String part : parts) {
//		        if (!current.containsKey("properties")) return false;
//		        current = (Map<String, Object>) ((Map<String, Object>) current.get("properties")).get(part);
//		        if (current == null) return false;
//		    }
//
//		    if (current.containsKey("fields")) {
//		        Map<String, Object> fields = (Map<String, Object>) current.get("fields");
//		        return fields.containsKey("keyword");
//		    }
//		    return false;
//		}
//
//		// ✅ Fetch unique values using terms aggregation
//		private static List<String> fetchUniqueValues(RestHighLevelClient client, List<String> indices, String field, RangeQueryBuilder dateRangeQuery) throws IOException {
//		    SearchRequest searchRequest = new SearchRequest(indices.toArray(new String[0]));
//
//		   // RangeQueryBuilder timeRange = QueryBuilders.rangeQuery("@timestamp").gte("now-7d/d");
//		    SearchSourceBuilder sourceBuilder = new SearchSourceBuilder()
//		            .query(dateRangeQuery)
//		            .aggregation(AggregationBuilders.terms("unique_values").field(field).size(1000))
//		            .size(0);
//
//		    searchRequest.source(sourceBuilder);
//		    SearchResponse response = client.search(searchRequest, RequestOptions.DEFAULT);
//
//		    List<String> results = new ArrayList<>();
//		    Terms terms = response.getAggregations().get("unique_values");
//		    if (terms != null) {
//		        for (Terms.Bucket bucket : terms.getBuckets()) {
//		            results.add(bucket.getKeyAsString());
//		        }
//		    }
//		    return results;
//		}
		
		
		
		public JSONObject getFieldNamesAndValues(String timerange, String fromDate, String toDate) throws IOException {
		    JSONObject result = new JSONObject();
		    try {
			     String dateField = "@timestamp";
			        SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd");
			        String currentDate = sdf.format(new Date());

			        if (fromDate == null || fromDate.trim().isEmpty()) {
			            fromDate = currentDate + "T00:00:00";
			        }
			        if (toDate == null || toDate.trim().isEmpty()) {
			            System.out.println("FromDate is null or empty");
			            toDate = currentDate + "T23:59:59";
			        }
			        RangeQueryBuilder dateRangeQuery=null;
			        if(timerange !=null)
			        {
			        	 dateRangeQuery = ElasticConnection.createRangeQuery(timerange);
			    	    //	boolQuery.must(rangeQuery);
			        }
			        else {
			        	  dateRangeQuery = QueryBuilders.rangeQuery(dateField)
			  	                .from(fromDate)
			  	                .to(toDate)
			  	                .includeLower(true)
			  	                .includeUpper(true);
			        }

			    List<String> indices = Arrays.asList("winlogbeat-*", "filebeat-*", "logs-*");
			    List<String> fields = Arrays.asList(
			    		"host.ip","host.hostname","host.name","host.id","host.mac","host.os.type","host.os.version","host.os.name",
		        		"user.name","user_id","host.architecture","logger_ip","event.category","event.action",
		        		"event.outcome","event.type","event.module","event.code","event.kind","event.original","event.ingested",
		        		"event.dataset","event.provider","source.ip","source.port","source.bytes",
		        		"source.geo.city_name","source.geo.country_name","source.geo.country_iso_code","source.geo.location",
		        		"source.geo.continent_code","source.geo.continent_name","source.packets","source.proccess.name",
		        		"source.proccess.args","source.proccess.executable","source.proccess.parent.ArgsCount","source.proccess.parent.CommandLine",
		        		"source.proccess.parent.Executable","source.registered_domain","source.subdomain",
		        		"destination.ip","destination.port","destination.bytes","destination.geo.city_name","destination.geo.country_name",
		        		"destination.geo.country_iso_code","destination.geo.location","destination.geo.continent_code",
		        		"destination.geo.continent_name","destination.packets","destination.proccess.name","destination.proccess.args",
		        		"destination.proccess.executable","destination.proccess.parent.ArgsCount","destination.proccess.parent.CommandLine",
		        		"destination.proccess.parent.Executable","destination.registered_domain","@timestamp",
		        		"winlog.computer_name","winlog.event_id","winlog.logon.type","winlog.provider_name",
		        		"winlog.event_data.TargetUserName","winlog.event_data.TargetUserSid","winlog.event_data.TargetUser",
		        		"winlog.event_data.ImageName","winlog.event_data.ImagePath","winlog.event_data.Application",
		        		"winlog.task","winlog.event_data.URL","file.created","file.name",
		        		"file.path","file.hash.sha256","file.hash.md5","file.extension","file.type","file.accessed",
		        		"file.size","process.name","proccess.args","proccess.args_count","proccess.command_line",
		        		"proccess.entity_id","proccess.executable","proccess.hash.sha256",
		        		"proccess.hash.md5","proccess.parent.args","proccess.parent.args.count","proccess.parent.command_line",
		        		"proccess.parent.entity_id","proccess.parent.executable","proccess.parent.hash.sha256",
		        		"proccess.parent.hash.md5","proccess.parent.name","proccess.parent.user.name",
		        		"proccess.parent.user.id","proccess.user.name","proccess.user.id",	"network.packets",
		        		"network.bytes","network.name","network.protocol","network.direction",
		        		"network.transport","network.type","host.network.egress.packets",
		        		"host.network.ingress.packets","http.request.bytes","http.response.bytes","http.request.body.bytes",
		        		"http.response.body.bytes","event.url","url.domain","url.extension",	"url.path","url.oringinal",
		        		"url.query","url.port",	"url.registered_domain",
		        		"url_status","dns.question.registered_domain",
		        		"dns.question.name","dns.question.type","dns.question.subdomain",
		        		"dns.question.top_level.domain","dns.resolved_ip",
		        		"dns.answers.name","dns.answers.protocol",
		        		"dns.answers.type","packet.size","dhcpv4.client_ip","dhcpv4.option.domain_name","dhcpv4.option.hostname","dhcpv4.option.message"
		     
			    );

			  
			    JSONArray baseFields = new JSONArray();
			    JSONObject fieldValues = new JSONObject();
			    JSONArray operators = new JSONArray(new String[]{"AND", "OR"});

			    RestHighLevelClient client = ElasticConnection.getConnection();
		        
		        for (String field : fields) {
		            String finalField = resolveKeywordField(client, indices, field);

		            try {
		                List<String> uniqueValues = fetchUniqueValues(client, indices, finalField, dateRangeQuery);
		                if (uniqueValues.isEmpty()) {
		                    continue;
		                } else {
//		                    uniqueValues.forEach(val -> System.out.println(" - " + val));
		                }

		                // ✅ Add to baseFields and fieldValues
		                baseFields.put(field);
		                JSONArray valuesArray = new JSONArray();
		                for (String val : uniqueValues) {
		                    valuesArray.put(val);
		                }
		                fieldValues.put(field, valuesArray);
		            } catch (ElasticsearchStatusException e) {
		                // Try without .keyword suffix if there was a conflict
		                try {
		                    List<String> uniqueValues = fetchUniqueValues(client, indices, field, dateRangeQuery);
		                    if (!uniqueValues.isEmpty()) {
		                        baseFields.put(field);
		                        JSONArray valuesArray = new JSONArray();
		                        for (String val : uniqueValues) {
		                            valuesArray.put(val);
		                        }
		                        fieldValues.put(field, valuesArray);
		                    }
		                } catch (Exception ex) {
		                }
		            }
		        }

		        result.put("baseFields", baseFields);
		        result.put("fieldValues", fieldValues);
		        result.put("operators", operators);

		    } catch (Exception e) {
		        System.out.println("in exception getFieldNamesAndValues ;; 21");
		        e.printStackTrace();
		    }
		    ElasticConnection.closeconnection();
		    return result;
		}

		private static String resolveKeywordField(RestHighLevelClient client, List<String> indices, String field) throws IOException {
		    GetMappingsRequest request = new GetMappingsRequest().indices(indices.toArray(new String[0]));
		    GetMappingsResponse response = client.indices().getMapping(request, RequestOptions.DEFAULT);
		    Map<String, MappingMetadata> mappings = response.mappings();

		    boolean hasKeywordField = false;
		    boolean hasNonKeywordField = false;

		    // Check all indices to see if field exists as keyword or non-keyword
		    for (Map.Entry<String, MappingMetadata> entry : mappings.entrySet()) {
		        String indexName = entry.getKey();
		        MappingMetadata mappingMetadata = entry.getValue();
		        Map<String, Object> mapping = mappingMetadata.getSourceAsMap();
		        
		        if (hasKeywordFieldInMapping(mapping, field)) {
		            hasKeywordField = true;
		        } else if (hasFieldInMapping(mapping, field)) {
		            hasNonKeywordField = true;
		        }
		    }

		    // If some indices have keyword field and others don't, avoid using .keyword
		    if (hasKeywordField && hasNonKeywordField) {
		        return field;
		    }
		    
		    // If all indices have keyword field, use it
		    if (hasKeywordField) {
		        return field + ".keyword";
		    }
		    
		    return field;
		}

		// ✅ Check if field exists as keyword in mapping
		private static boolean hasKeywordFieldInMapping(Map<String, Object> mapping, String field) {
		    String[] parts = field.split("\\.");
		    Map<String, Object> current = mapping;

		    for (String part : parts) {
		        if (!current.containsKey("properties")) return false;
		        current = (Map<String, Object>) ((Map<String, Object>) current.get("properties")).get(part);
		        if (current == null) return false;
		    }

		    if (current.containsKey("fields")) {
		        Map<String, Object> fields = (Map<String, Object>) current.get("fields");
		        return fields.containsKey("keyword");
		    }
		    return false;
		}

		// ✅ Check if field exists in mapping (any type)
		private static boolean hasFieldInMapping(Map<String, Object> mapping, String field) {
		    String[] parts = field.split("\\.");
		    Map<String, Object> current = mapping;

		    for (String part : parts) {
		        if (!current.containsKey("properties")) return false;
		        Map<String, Object> properties = (Map<String, Object>) current.get("properties");
		        current = (Map<String, Object>) properties.get(part);
		        if (current == null) return false;
		    }
		    return true;
		}

		// ✅ Fetch unique values using terms aggregation (unchanged)
		private static List<String> fetchUniqueValues(RestHighLevelClient client, List<String> indices, String field, RangeQueryBuilder dateRangeQuery) throws IOException {
		    SearchRequest searchRequest = new SearchRequest(indices.toArray(new String[0]));
		    SearchSourceBuilder sourceBuilder = new SearchSourceBuilder()
		            .query(dateRangeQuery)
		            .aggregation(AggregationBuilders.terms("unique_values").field(field).size(1000))
		            .size(0);

		    searchRequest.source(sourceBuilder);
		    SearchResponse response = client.search(searchRequest, RequestOptions.DEFAULT);

		    List<String> results = new ArrayList<>();
		    Terms terms = response.getAggregations().get("unique_values");
		    if (terms != null) {
		        for (Terms.Bucket bucket : terms.getBuckets()) {
		            results.add(bucket.getKeyAsString());
		        }
		    }
		    return results;
		}
		
}
