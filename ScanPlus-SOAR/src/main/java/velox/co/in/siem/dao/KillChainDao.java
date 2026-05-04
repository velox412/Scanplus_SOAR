package velox.co.in.siem.dao;

import org.elasticsearch.action.get.GetRequest;
import org.elasticsearch.action.get.GetResponse;
import org.elasticsearch.action.search.SearchRequest;
import org.elasticsearch.action.search.SearchResponse;
import org.elasticsearch.action.update.UpdateRequest;
import org.elasticsearch.action.update.UpdateResponse;
import org.elasticsearch.client.RequestOptions;
import org.elasticsearch.client.RestHighLevelClient;
import org.elasticsearch.index.query.BoolQueryBuilder;
import org.elasticsearch.index.query.QueryBuilders;
import org.elasticsearch.index.query.RangeQueryBuilder;
import org.elasticsearch.search.SearchHit;
import org.elasticsearch.search.aggregations.AggregationBuilders;
import org.elasticsearch.search.aggregations.bucket.histogram.DateHistogramAggregationBuilder;
import org.elasticsearch.search.aggregations.bucket.histogram.DateHistogramInterval;
import org.elasticsearch.search.aggregations.bucket.histogram.ParsedDateHistogram;
import org.elasticsearch.search.aggregations.bucket.histogram.Histogram;
import org.elasticsearch.search.aggregations.Aggregations;
import org.elasticsearch.search.builder.SearchSourceBuilder;
import org.json.JSONObject;
import org.json.JSONArray;
import org.springframework.stereotype.Repository;

import ElasticSearch.ElasticConnection;

import java.io.IOException;
import java.text.SimpleDateFormat;
import java.time.*;
import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.stream.Collectors;
import org.elasticsearch.action.DocWriteResponse;

@Repository
public class KillChainDao {
	ElasticConnection ElasticConnection = new ElasticConnection();
    // Configuration constants
    private static final String ALERT_INDEX = ".alerts-security.alerts-default";
    private static final String WINLOG_INDEX_PATTERN = "winlogbeat-*";
    private static final int CHILD_PROCESS_SEARCH_SIZE = 20;
    private static final Duration TIME_WINDOW = Duration.ofHours(1);

    private final RestHighLevelClient client;

    public KillChainDao() {
        this.client = ElasticConnection.getConnection();
    }

    public JSONObject getAlertData(String alertId) {
        JSONObject result = new JSONObject();
        try {
            // STEP 1: Use the CORRECT index pattern
            SearchRequest searchRequest = new SearchRequest(".internal.alerts-security.alerts-default-*");
            
            SearchSourceBuilder sourceBuilder = new SearchSourceBuilder();
            
            // STEP 2: Search by kibana.alert.uuid (this is the real unique ID)
            sourceBuilder.query(QueryBuilders.termQuery("kibana.alert.uuid", alertId));
            sourceBuilder.size(1);
            
            searchRequest.source(sourceBuilder);
            
            SearchResponse response = client.search(searchRequest, RequestOptions.DEFAULT);
            
            SearchHit[] hits = response.getHits().getHits();
            
            if (hits.length == 0) {
                result.put("error", "Alert not found with UUID: " + alertId);
                result.put("alert_id", alertId);
                return result;
            }
            
            SearchHit hit = hits[0];
            Map<String, Object> source = hit.getSourceAsMap();
            
            // STEP 3: Build structured JSON for frontend
            result = buildKillChainJson(source, alertId);
            
        } catch (Exception e) {
            e.printStackTrace();
            result.put("error", "Exception: " + e.getMessage());
            result.put("alert_id", alertId);
        }
        return result;
    }

    private JSONObject buildKillChainJson(Map<String, Object> source, String alertId) {
        JSONObject json = new JSONObject();
        
        try {
            // Root fields
            json.put("alert_id", alertId);
            
            // Basic Alert Info
            JSONObject basic = new JSONObject();
            basic.put("rule_name", getField(source, "kibana.alert.rule.name"));
            basic.put("alert_severity", getField(source, "kibana.alert.severity"));
            basic.put("host_name", getNestedField(source, "host", "hostname"));
            basic.put("user_name", getNestedField(source, "user", "name"));
            basic.put("logger_ip", getField(source, "logger_ip"));
            basic.put("workflow_status", getField(source, "kibana.alert.workflow_status"));
            basic.put("rule_description", getField(source, "kibana.alert.rule.description"));
            basic.put("event_action", getField(source, "event.action"));
            
            // === NEW FIELDS ADDED ===
            basic.put("alert_reason", getField(source, "kibana.alert.reason"));
            basic.put("event_module", getField(source, "kibana.alert.original_event.module"));
            
            // FIXED: Properly extract OS fields using the correct path host.os.name and host.os.type
            basic.put("os_type", getNestedField(source, "host.os", "type"));
            basic.put("os_name", getNestedField(source, "host.os", "name"));
            
            basic.put("event_type", getField(source, "event.type"));
            basic.put("risk_score", getField(source, "kibana.alert.risk_score"));
            // ========================
            
            json.put("basic_alert_info", basic);
            
            // Timestamps
            JSONObject timestamps = new JSONObject();
            timestamps.put("last_detected", getField(source, "kibana.alert.last_detected"));
            json.put("timestamps", timestamps);
            
            // Hash Info - FIXED: Use nested field extraction for process.hash
            JSONObject hashInfo = new JSONObject();
            hashInfo.put("process_md5_hash", getNestedField(source, "process.hash", "md5"));
            hashInfo.put("process_sha256_hash", getNestedField(source, "process.hash", "sha256"));
            json.put("hash_ioc_info", hashInfo);
            
            System.out.println("The hash info: " + hashInfo);
            
            // Debug: Print the entire process object to see the structure
            Object processObj = source.get("process");
            if (processObj != null) {
                System.out.println("Process object structure: " + processObj);
                if (processObj instanceof Map) {
                    Map<?, ?> processMap = (Map<?, ?>) processObj;
                    Object hashObj = processMap.get("hash");
                    System.out.println("Hash object: " + hashObj);
                    if (hashObj instanceof Map) {
                        Map<?, ?> hashMap = (Map<?, ?>) hashObj;
                        System.out.println("Hash map contents: " + hashMap);
                    }
                }
            }
            
            // Process Chain
            JSONObject processChain = new JSONObject();
            
            // Parent Process
            JSONObject parent = new JSONObject();
            parent.put("name", getField(source, "process.parent.name"));
            parent.put("pid", getField(source, "process.parent.pid"));
            parent.put("command_line", getField(source, "process.parent.command_line"));
            processChain.put("parent_process", parent);
            System.out.println("Parent process data is "+processChain);
            // Child Process
            JSONObject child = new JSONObject();
            child.put("name", getField(source, "process.name"));
            child.put("pid", getField(source, "process.pid"));
            child.put("command_line", getField(source, "process.command_line"));
            processChain.put("child_process", child);
            System.out.println("child process data is "+child);

            json.put("process_execution_chain", processChain);
            
            // MITRE ATT&CK - FIXED to handle multiple tactics with links
            JSONObject mitre = new JSONObject();
            addMitreInfo(mitre, source);
            json.put("mitre_attack_mapping", mitre);
            
            // Triage & Investigation
            JSONObject triage = new JSONObject();
            triage.put("triage_and_analysis", getField(source, "kibana.alert.rule.note"));
            triage.put("investigation_steps", "See triage note above");
            triage.put("false_positive_analysis", "Low likelihood of FP");
            triage.put("response_and_remediation", "Isolate host, kill process, scan for malware");
            json.put("triage_and_analysis", triage);
            
            // === THREAT INTEL INFORMATION - NEW SECTION ===
         // === THREAT INTEL SECTION - FIXED TO SHOW FULL VALUES ===
            JSONObject threatIntel = new JSONObject();

            try {
                // Debug: Print raw TIP fields directly from source map
                System.out.println("Raw TIP.Indicator from source: " + source.get("TIP.Indicator"));
                System.out.println("Raw TIP.Score from source: " + source.get("TIP.Score"));
                System.out.println("Raw TIP.Source from source: " + source.get("TIP.Source"));

                // TIP Indicator - Full value (e.g., "IP Address SHA-256")
                Object indicatorObj = source.get("TIP.Indicator");  // Use direct map access instead of getField()
                String indicator = "N/A";
                if (indicatorObj != null) {
                    if (indicatorObj instanceof List) {
                        @SuppressWarnings("unchecked")
                        List<Object> list = (List<Object>) indicatorObj;
                        indicator = String.join(", ", list.stream()
                                .map(obj -> obj != null ? obj.toString() : "N/A")
                                .toArray(String[]::new));
                    } else {
                        indicator = indicatorObj.toString().trim();
                    }
                }
                threatIntel.put("tip_indicator", indicator);

                // TIP Score
                Object scoreObj = source.get("TIP.Score");
                String score = (scoreObj != null) ? scoreObj.toString().trim() : "N/A";
                threatIntel.put("tip_score", score);

                // TIP Source - Full name (e.g., "Alien Vault Anomalies")
                Object sourceObj = source.get("TIP.Source");
                String sourceName = "N/A";
                if (sourceObj != null) {
                    if (sourceObj instanceof List) {
                        @SuppressWarnings("unchecked")
                        List<Object> list = (List<Object>) sourceObj;
                        sourceName = String.join(", ", list.stream()
                                .map(obj -> obj != null ? obj.toString() : "N/A")
                                .toArray(String[]::new));
                    } else {
                        sourceName = sourceObj.toString().trim();
                    }
                }
                threatIntel.put("tip_source", sourceName);

                json.put("threat_intel", threatIntel);
                System.out.println("Final Threat Intel Section: " + threatIntel.toString(2));

            } catch (Exception e) {
                e.printStackTrace();
                threatIntel.put("error", "Failed to parse Threat Intel: " + e.getMessage());
                json.put("threat_intel", threatIntel);
            }
            
            
            
            // Additional Fields
            JSONObject additional = new JSONObject();
            additional.put("threat_tactic_reference", getFirstFromList(source, "kibana.alert.rule.threat.tactic.reference"));
            additional.put("threat_technique_reference", getFirstFromList(source, "kibana.alert.rule.threat.technique.reference"));
            additional.put("threat_subtechnique_reference", getFirstFromList(source, "kibana.alert.rule.threat.technique.subtechnique.reference"));
            json.put("additional_fields", additional);
            
        } catch (Exception e) {
            e.printStackTrace();
            json.put("error", "Failed to parse alert data: " + e.getMessage());
        }
        
        System.out.println("The json is ---------->"+json);
        
        return json;
    }
    
 // Helper methods to extract TIP fields from Elasticsearch
//    private String getTIPIndicator(Map<String, Object> source) {
//        // Try multiple possible field locations for TIP.Indicator
//        String indicator = getField(source, "TIP.Indicator");
//        if ("NA".equals(indicator)) {
//            indicator = getField(source, "threat.indicator");
//        }
//        if ("NA".equals(indicator)) {
//            indicator = getField(source, "threat_intel.indicator");
//        }
//        if ("NA".equals(indicator)) {
//            indicator = getField(source, "indicator");
//        }
//        return indicator;
//    }
//
//    private String getTIPScore(Map<String, Object> source) {
//        // Try multiple possible field locations for TIP.Score
//        String score = getField(source, "TIP.Score");
//        if ("NA".equals(score)) {
//            score = getField(source, "threat.score");
//        }
//        if ("NA".equals(score)) {
//            score = getField(source, "threat_intel.score");
//        }
//        if ("NA".equals(score)) {
//            score = getField(source, "risk_score");
//        }
//        return score;
//    }
//
//    private String getTIPSource(Map<String, Object> source) {
//        // Try multiple possible field locations for TIP.Source
//        String tipSource = getField(source, "TIP.Source");
//        if ("NA".equals(tipSource)) {
//            tipSource = getField(source, "threat.source");
//        }
//        if ("NA".equals(tipSource)) {
//            tipSource = getField(source, "threat_intel.source");
//        }
//        if ("NA".equals(tipSource)) {
//            tipSource = getField(source, "event.provider");
//        }
//        return tipSource;
//    }
    
    
    private String getField(Map<String, Object> source, String field) {
        Object val = source.get(field);
        if (val == null) return "NA";
        if (val instanceof List && !((List<?>) val).isEmpty()) {
            return ((List<?>) val).get(0).toString();
        }
        return val.toString();
    }

    private String getNestedField(Map<String, Object> source, String parentPath, String childField) {
        try {
            // Split the parent path by dots to handle nested objects
            String[] pathParts = parentPath.split("\\.");
            Object current = source;
            
            // Navigate through the nested structure
            for (String part : pathParts) {
                if (current instanceof Map) {
                    current = ((Map<?, ?>) current).get(part);
                    if (current == null) {
                        return "NA";
                    }
                } else {
                    return "NA";
                }
            }
            
            // Now get the child field from the final nested object
            if (current instanceof Map) {
                Object childValue = ((Map<?, ?>) current).get(childField);
                if (childValue == null) {
                    return "NA";
                }
                if (childValue instanceof List && !((List<?>) childValue).isEmpty()) {
                    return ((List<?>) childValue).get(0).toString();
                }
                return childValue.toString();
            }
            
            return "NA";
            
        } catch (Exception e) {
            System.out.println("Error extracting nested field " + parentPath + "." + childField + ": " + e.getMessage());
            return "NA";
        }
    }

    private String getFirstFromList(Map<String, Object> source, String field) {
        Object val = source.get(field);
        if (val instanceof List && !((List<?>) val).isEmpty()) {
            return ((List<?>) val).get(0).toString();
        }
        return "NA";
    }

    private List<String> getListField(Map<String, Object> source, String field) {
        Object val = source.get(field);
        List<String> result = new ArrayList<>();
        if (val instanceof List) {
            for (Object item : (List<?>) val) {
                if (item != null) {
                    result.add(item.toString());
                }
            }
        }
        return result;
    }

    /**
     * Enhanced: Update alert status in Elasticsearch
     */
    public JSONObject updateAlertStatus(String alertId, String status) {
        JSONObject result = new JSONObject();

        try {
            SearchRequest searchRequest = new SearchRequest(".internal.alerts-security.alerts-default-*");
            SearchSourceBuilder sourceBuilder = new SearchSourceBuilder();
            sourceBuilder.query(QueryBuilders.termQuery("kibana.alert.uuid", alertId));
            sourceBuilder.size(1);
            searchRequest.source(sourceBuilder);

            SearchResponse searchResponse = client.search(searchRequest, RequestOptions.DEFAULT);
            SearchHit[] hits = searchResponse.getHits().getHits();

            if (hits.length == 0) {
                result.put("success", false);
                result.put("error", "Alert not found with UUID: " + alertId);
                return result;
            }

            SearchHit hit = hits[0];
            String indexName = hit.getIndex();
            String documentId = hit.getId();

            Map<String, Object> updatedFields = new HashMap<>();
            updatedFields.put("kibana.alert.workflow_status", status);
            updatedFields.put("kibana.alert.workflow_status_updated_at", Instant.now().toString());
            updatedFields.put("alert.rule.actions", "Successfully closed");

            UpdateRequest updateRequest = new UpdateRequest(indexName, documentId)
                    .doc(updatedFields);   // ← No Script

            UpdateResponse updateResponse = client.update(updateRequest, RequestOptions.DEFAULT);

            if (updateResponse.getResult() == DocWriteResponse.Result.UPDATED) {
                result.put("success", true);
                result.put("message", "Alert successfully closed");
                result.put("alertId", alertId);
                result.put("newStatus", status);
            } else {
                result.put("success", false);
                result.put("error", "Failed to update alert status");
            }

        } catch (Exception e) {
            e.printStackTrace();
            result.put("error", e.getMessage());
            result.put("success", false);
        }

        return result;
    }


    /**
     * NEW: Get daily alert counts for calendar view
     */
    public JSONObject getCalendarData(String startDate, String endDate) {
        JSONObject result = new JSONObject();
        try {
            RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp")
                    .gte(startDate + "T00:00:00.000Z")
                    .lte(endDate + "T23:59:59.999Z");

            DateHistogramAggregationBuilder dateHistogramAggregation = AggregationBuilders
                    .dateHistogram("daily_counts")
                    .field("@timestamp")
                    .calendarInterval(DateHistogramInterval.DAY)
                    .format("yyyy-MM-dd")
                    .minDocCount(0);

            BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();
            boolQuery.must(rangeQuery);
            boolQuery.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));

            SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder()
                    .query(boolQuery)
                    .aggregation(dateHistogramAggregation)
                    .size(0);

            SearchRequest searchRequest = new SearchRequest(ALERT_INDEX);
            searchRequest.source(searchSourceBuilder);

            SearchResponse searchResponse = client.search(searchRequest, RequestOptions.DEFAULT);
            Aggregations aggregations = searchResponse.getAggregations();
            
            if (aggregations != null) {
                ParsedDateHistogram histogram = aggregations.get("daily_counts");
                JSONObject dailyCounts = new JSONObject();
                
                for (Histogram.Bucket bucket : histogram.getBuckets()) {
                    String date = bucket.getKeyAsString();
                    long count = bucket.getDocCount();
                    dailyCounts.put(date, count);
                }
                
                result.put("dailyCounts", dailyCounts);
                result.put("totalAlerts", searchResponse.getHits().getTotalHits().value);
            }
            
        } catch (Exception e) {
            e.printStackTrace();
            result.put("error", e.getMessage());
        }
        return result;
    }

    /**
     * NEW: Get alert statistics for a specific date
     */
    public JSONObject getDateAlertStats(String date) {
        JSONObject result = new JSONObject();
        try {
            RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp")
                    .gte(date + "T00:00:00.000Z")
                    .lte(date + "T23:59:59.999Z");

            BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();
            boolQuery.must(rangeQuery);
            boolQuery.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));

            SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder()
                    .query(boolQuery)
                    .size(0);

            SearchRequest searchRequest = new SearchRequest(ALERT_INDEX);
            searchRequest.source(searchSourceBuilder);

            SearchResponse searchResponse = client.search(searchRequest, RequestOptions.DEFAULT);
            
            // Get total alerts
            long totalAlerts = searchResponse.getHits().getTotalHits().value;
            result.put("totalAlerts", totalAlerts);

            // Get alerts by severity (you might need to adjust these queries based on your data structure)
            long highSeverity = getAlertsBySeverity(date, "high");
            long mediumSeverity = getAlertsBySeverity(date, "medium");
            long openAlerts = getOpenAlerts(date);

            result.put("highSeverity", highSeverity);
            result.put("mediumSeverity", mediumSeverity);
            result.put("openAlerts", openAlerts);
            
        } catch (Exception e) {
            e.printStackTrace();
            result.put("error", e.getMessage());
        }
        return result;
    }

    /**
     * NEW: Get alerts for a specific date
     */
    public JSONObject getAlertsByDate(String date, int from, int size) {
        JSONObject result = new JSONObject();
        List<JSONObject> alerts = new ArrayList<>();
        
        try {
            RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp")
                    .gte(date + "T00:00:00.000Z")
                    .lte(date + "T23:59:59.999Z");

            BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();
            boolQuery.must(rangeQuery);
            boolQuery.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));

            SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder()
                    .query(boolQuery)
                    .from(from)
                    .size(size)
                    .sort("@timestamp", org.elasticsearch.search.sort.SortOrder.DESC);

            SearchRequest searchRequest = new SearchRequest(ALERT_INDEX);
            searchRequest.source(searchSourceBuilder);

            SearchResponse searchResponse = client.search(searchRequest, RequestOptions.DEFAULT);
            SearchHit[] hits = searchResponse.getHits().getHits();
            long totalHits = searchResponse.getHits().getTotalHits().value;

            for (SearchHit hit : hits) {
                Map<String, Object> sourceMap = hit.getSourceAsMap();
                JSONObject alert = createAlertSummary(sourceMap);
                alerts.add(alert);
            }

            result.put("alerts", alerts);
            result.put("total", totalHits);
            result.put("from", from);
            result.put("size", size);
            
        } catch (Exception e) {
            e.printStackTrace();
            result.put("error", e.getMessage());
        }
        return result;
    }

    /**
     * NEW: Assign alert to user
     */
    public JSONObject assignAlert(String alertId, String assignedTo) {
        JSONObject result = new JSONObject();
        try {
            // This is a simplified implementation
            // In a real scenario, you would update the alert in Elasticsearch
            result.put("success", true);
            result.put("message", "Alert assigned to: " + assignedTo);
            result.put("alertId", alertId);
            result.put("assignedTo", assignedTo);
        } catch (Exception e) {
            e.printStackTrace();
            result.put("error", e.getMessage());
            result.put("success", false);
        }
        return result;
    }

    // Helper methods for statistics
    private long getAlertsBySeverity(String date, String severity) throws IOException {
        RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp")
                .gte(date + "T00:00:00.000Z")
                .lte(date + "T23:59:59.999Z");

        BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();
        boolQuery.must(rangeQuery);
        boolQuery.must(QueryBuilders.termQuery("kibana.alert.severity", severity));
        boolQuery.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));

        SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder()
                .query(boolQuery)
                .size(0);

        SearchRequest searchRequest = new SearchRequest(ALERT_INDEX);
        searchRequest.source(searchSourceBuilder);

        SearchResponse searchResponse = client.search(searchRequest, RequestOptions.DEFAULT);
        return searchResponse.getHits().getTotalHits().value;
    }

    private long getOpenAlerts(String date) throws IOException {
        RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp")
                .gte(date + "T00:00:00.000Z")
                .lte(date + "T23:59:59.999Z");

        BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();
        boolQuery.must(rangeQuery);
        boolQuery.must(QueryBuilders.termQuery("kibana.alert.workflow_status", "open"));
        boolQuery.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));

        SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder()
                .query(boolQuery)
                .size(0);

        SearchRequest searchRequest = new SearchRequest(ALERT_INDEX);
        searchRequest.source(searchSourceBuilder);

        SearchResponse searchResponse = client.search(searchRequest, RequestOptions.DEFAULT);
        return searchResponse.getHits().getTotalHits().value;
    }

    // Existing helper methods remain the same...
    private JSONObject createAlertSummary(Map<String, Object> source) {
        JSONObject alert = new JSONObject();
        alert.put("alert_id", getFieldValue(source, "kibana.alert.uuid"));
        alert.put("rule_name", getFieldValue(source, "kibana.alert.rule.name"));
        alert.put("severity", getFieldValue(source, "kibana.alert.severity"));
        alert.put("source_ip", getFieldValue(source, "source.ip"));
        alert.put("destination_ip", getFieldValue(source, "destination.ip"));
        alert.put("timestamp", formatTimestamp(getFieldValue(source, "@timestamp")));
        alert.put("user_name", getNestedFieldValue(source, "user", "name"));
        alert.put("risk_score", getFieldValue(source, "kibana.alert.risk_score"));
        alert.put("workflow_status", getFieldValue(source, "kibana.alert.workflow_status"));
        alert.put("host_name", getNestedFieldValue(source, "host", "hostname"));
        return alert;
    }

    private String getFieldValue(Map<String, Object> fields, String fieldName) {
        Object value = fields.get(fieldName);
        if (value == null) return "NA";
        if (value instanceof List) {
            List<?> list = (List<?>) value;
            return list.isEmpty() ? "NA" : String.join(",", list.stream().map(Object::toString).collect(Collectors.toList()));
        }
        return value.toString();
    }

    private String getNestedFieldValue(Map<String, Object> fields, String parentField, String nestedField) {
        Object current = fields.get(parentField);
        if (current == null) return "NA";
        
        String[] nestedParts = nestedField.split("\\.");
        for (String part : nestedParts) {
            if (!(current instanceof Map)) return "NA";
            Map<?, ?> currentMap = (Map<?, ?>) current;
            current = currentMap.get(part);
            if (current == null) return "NA";
        }

        if (current instanceof List) {
            List<?> list = (List<?>) current;
            return list.isEmpty() ? "NA" : String.join(",", list.stream().map(Object::toString).collect(Collectors.toList()));
        }
        return current.toString();
    }

    private String formatTimestamp(String iso) {
        if (iso == null || "NA".equals(iso)) return "NA";
        Instant i = parseToInstant(iso);
        if (i == null) return iso;
        return i.atZone(ZoneId.of("Asia/Kolkata"))
                .format(DateTimeFormatter.ofPattern("dd-MM-yyyy HH:mm:ss.SSS"));
    }

    private Instant parseToInstant(String timeStr) {
        if (timeStr == null || timeStr.isEmpty() || "NA".equals(timeStr)) return null;
        List<DateTimeFormatter> formats = Arrays.asList(
            DateTimeFormatter.ISO_OFFSET_DATE_TIME,
            DateTimeFormatter.ISO_INSTANT,
            DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'").withZone(ZoneOffset.UTC),
            DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss'Z'").withZone(ZoneOffset.UTC)
        );
        for (DateTimeFormatter f : formats) {
            try {
                return Instant.from(f.parse(timeStr));
            } catch (Exception ignored) {}
        }
        try { return OffsetDateTime.parse(timeStr).toInstant(); } catch (Exception e) { return null; }
    }

    public void destroy() {
        if (this.client != null) {
            try {
                this.client.close();
            } catch (IOException e) {
                e.printStackTrace();
            }
        }
    }
    
    public JSONObject getTimeRangeData(String startDate, String endDate, int from, int size) {
        JSONObject result = new JSONObject();
        try {
            RangeQueryBuilder rangeQuery = QueryBuilders.rangeQuery("@timestamp")
                    .gte(startDate + "T00:00:00.000Z")
                    .lte(endDate + "T23:59:59.999Z");

            BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();
            boolQuery.must(rangeQuery);
            boolQuery.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));

            // Get total count
            SearchSourceBuilder countSourceBuilder = new SearchSourceBuilder()
                    .query(boolQuery)
                    .size(0);

            SearchRequest countRequest = new SearchRequest(ALERT_INDEX);
            countRequest.source(countSourceBuilder);

            SearchResponse countResponse = client.search(countRequest, RequestOptions.DEFAULT);
            long totalAlerts = countResponse.getHits().getTotalHits().value;
            result.put("totalAlerts", totalAlerts);

            // Get severity counts
            long highSeverity = getAlertsBySeverity(rangeQuery, "high");
            long mediumSeverity = getAlertsBySeverity(rangeQuery, "medium");
            long openAlerts = getOpenAlerts(rangeQuery);

            result.put("highSeverity", highSeverity);
            result.put("mediumSeverity", mediumSeverity);
            result.put("openAlerts", openAlerts);

            // Get alerts list
            SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder()
                    .query(boolQuery)
                    .from(from)
                    .size(size)
                    .sort("@timestamp", org.elasticsearch.search.sort.SortOrder.DESC);

            SearchRequest searchRequest = new SearchRequest(ALERT_INDEX);
            searchRequest.source(searchSourceBuilder);

            SearchResponse searchResponse = client.search(searchRequest, RequestOptions.DEFAULT);
            SearchHit[] hits = searchResponse.getHits().getHits();

            List<JSONObject> alerts = new ArrayList<>();
            for (SearchHit hit : hits) {
                Map<String, Object> sourceMap = hit.getSourceAsMap();
                JSONObject alert = createAlertSummary(sourceMap);
                alerts.add(alert);
            }

            result.put("alerts", alerts);
            result.put("from", from);
            result.put("size", size);
            result.put("total", totalAlerts);

        } catch (Exception e) {
            e.printStackTrace();
            result.put("error", e.getMessage());
        }
        return result;
    }
    private long getAlertsBySeverity(RangeQueryBuilder rangeQuery, String severity) throws IOException {
        BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();
        boolQuery.must(rangeQuery);
        boolQuery.must(QueryBuilders.termQuery("kibana.alert.severity", severity));
        boolQuery.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));

        SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder()
                .query(boolQuery)
                .size(0);

        SearchRequest searchRequest = new SearchRequest(ALERT_INDEX);
        searchRequest.source(searchSourceBuilder);

        SearchResponse searchResponse = client.search(searchRequest, RequestOptions.DEFAULT);
        return searchResponse.getHits().getTotalHits().value;
    }
    
    private long getOpenAlerts(RangeQueryBuilder rangeQuery) throws IOException {
        BoolQueryBuilder boolQuery = QueryBuilders.boolQuery();
        boolQuery.must(rangeQuery);
        boolQuery.must(QueryBuilders.termQuery("kibana.alert.workflow_status", "open"));
        boolQuery.mustNot(QueryBuilders.existsQuery("kibana.alert.building_block_type"));

        SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder()
                .query(boolQuery)
                .size(0);

        SearchRequest searchRequest = new SearchRequest(ALERT_INDEX);
        searchRequest.source(searchSourceBuilder);

        SearchResponse searchResponse = client.search(searchRequest, RequestOptions.DEFAULT);
        return searchResponse.getHits().getTotalHits().value;
    }

    private void addMitreInfo(JSONObject mitre, Map<String, Object> source) {
        Object threatObj = source.get("kibana.alert.rule.threat");
        
        // Get MITRE reference URLs from different field locations
        List<String> tacticReferences = getListField(source, "kibana.alert.rule.threat.tactic.reference");
        if (tacticReferences.isEmpty()) {
            tacticReferences = getListField(source, "signal.rule.threat.tactic.reference");
        }
        
        List<String> techniqueReferences = getListField(source, "kibana.alert.rule.threat.technique.reference");
        if (techniqueReferences.isEmpty()) {
            techniqueReferences = getListField(source, "signal.rule.threat.technique.reference");
        }
        
        List<String> subtechniqueReferences = getListField(source, "kibana.alert.rule.threat.technique.subtechnique.reference");
        if (subtechniqueReferences.isEmpty()) {
            subtechniqueReferences = getListField(source, "signal.rule.threat.technique.subtechnique.reference");
        }

        if (threatObj == null || !(threatObj instanceof List) || ((List<?>) threatObj).isEmpty()) {
            mitre.put("tactics", new JSONArray());
            mitre.put("techniques", new JSONArray());
            mitre.put("subtechniques", new JSONArray());
            return;
        }

        List<?> threatList = (List<?>) threatObj;
        JSONArray tacticsArray = new JSONArray();
        JSONArray techniquesArray = new JSONArray();
        JSONArray subtechniquesArray = new JSONArray();

        int tacticIndex = 0;
        int techniqueIndex = 0;
        int subtechniqueIndex = 0;

        for (Object item : threatList) {
            if (!(item instanceof Map)) continue;
            Map<?, ?> threatItem = (Map<?, ?>) item;

            // Tactic
            Object tacticObj = threatItem.get("tactic");
            if (tacticObj instanceof Map) {
                Map<?, ?> tactic = (Map<?, ?>) tacticObj;
                JSONObject tacticJson = new JSONObject();
                String tacticId = tactic.get("id") != null ? tactic.get("id").toString() : "NA";
                String tacticName = tactic.get("name") != null ? tactic.get("name").toString() : "NA";
                
                tacticJson.put("id", tacticId);
                tacticJson.put("name", tacticName);
                
                // Add reference URL if available
                if (tacticIndex < tacticReferences.size()) {
                    tacticJson.put("reference", tacticReferences.get(tacticIndex));
                } else {
                    // Generate default MITRE URL if reference not available
                    tacticJson.put("reference", "https://attack.mitre.org/tactics/" + tacticId + "/");
                }
                
                tacticsArray.put(tacticJson);
                tacticIndex++;
            }

            // Techniques + Subtechniques
            Object techniques = threatItem.get("technique");
            if (techniques instanceof List) {
                for (Object techObj : (List<?>) techniques) {
                    if (!(techObj instanceof Map)) continue;
                    Map<?, ?> tech = (Map<?, ?>) techObj;
                    
                    JSONObject techniqueJson = new JSONObject();
                    String techniqueId = tech.get("id") != null ? tech.get("id").toString() : "NA";
                    String techniqueName = tech.get("name") != null ? tech.get("name").toString() : "NA";
                    
                    techniqueJson.put("id", techniqueId);
                    techniqueJson.put("name", techniqueName);
                    
                    // Add reference URL if available
                    if (techniqueIndex < techniqueReferences.size()) {
                        techniqueJson.put("reference", techniqueReferences.get(techniqueIndex));
                    } else {
                        // Generate default MITRE URL if reference not available
                        techniqueJson.put("reference", "https://attack.mitre.org/techniques/" + techniqueId + "/");
                    }
                    
                    techniquesArray.put(techniqueJson);
                    techniqueIndex++;

                    Object subtechs = tech.get("subtechnique");
                    if (subtechs instanceof List) {
                        for (Object subObj : (List<?>) subtechs) {
                            if (!(subObj instanceof Map)) continue;
                            Map<?, ?> sub = (Map<?, ?>) subObj;
                            JSONObject subtechniqueJson = new JSONObject();
                            String subtechniqueId = sub.get("id") != null ? sub.get("id").toString() : "NA";
                            String subtechniqueName = sub.get("name") != null ? sub.get("name").toString() : "NA";
                            
                            subtechniqueJson.put("id", subtechniqueId);
                            subtechniqueJson.put("name", subtechniqueName);
                            
                            // Add reference URL if available
                            if (subtechniqueIndex < subtechniqueReferences.size()) {
                                subtechniqueJson.put("reference", subtechniqueReferences.get(subtechniqueIndex));
                            } else {
                                // Generate default MITRE URL if reference not available
                                subtechniqueJson.put("reference", "https://attack.mitre.org/techniques/" + 
                                    subtechniqueId.replace('.', '/') + "/");
                            }
                            
                            subtechniquesArray.put(subtechniqueJson);
                            subtechniqueIndex++;
                        }
                    }
                }
            }
        }

        mitre.put("tactics", tacticsArray);
        mitre.put("techniques", techniquesArray);
        mitre.put("subtechniques", subtechniquesArray);
        
        System.out.println("The mitre data is "+mitre);
    }

    private void addToList(Object value, List<String> target) {
        if (value instanceof List) {
            for (Object v : (List<?>) value) {
                if (v != null) target.add(v.toString());
            }
        } else if (value != null) {
            target.add(value.toString());
        }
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
  	        
//  	        json.put("kibana.alert.severity", extractField(sourceMap, "kibana.alert.severity"));
  	        json.put("kibana.alert.reason", extractField(sourceMap, "kibana.alert.reason"));
  	        
  	        java.text.SimpleDateFormat utcFormat = new java.text.SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'");
  	        utcFormat.setTimeZone(TimeZone.getTimeZone("UTC"));
  	        java.text.SimpleDateFormat localFormat = new java.text.SimpleDateFormat("yyyy-MM-dd HH:mm:ss.SSS");
  	        localFormat.setTimeZone(TimeZone.getTimeZone("Asia/Kolkata"));
//  	        java.text.SimpleDateFormat dateOnlyFormat = new java.text.SimpleDateFormat("yyyy-MM-dd");
  	        
  	        String timestampStr = extractField(sourceMap, "@timestamp");
           java.util.Date parentDateFull = null;
           String parentDateOnly = null;
           if (!"null".equals(timestampStr)) {
               try {
                   parentDateFull = utcFormat.parse(timestampStr);
//                   parentDateOnly = dateOnlyFormat.format(parentDateFull);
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