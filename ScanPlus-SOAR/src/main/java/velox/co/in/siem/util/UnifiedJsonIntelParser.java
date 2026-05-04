package velox.co.in.siem.util;

import org.json.JSONArray;
import org.json.JSONObject;
import org.springframework.web.multipart.MultipartFile;

import java.time.Instant;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.sql.Timestamp;
import java.util.*;

public class UnifiedJsonIntelParser {

    public static List<Map<String, Object>> parse(MultipartFile file)
            throws Exception {

        String content = new String(file.getBytes()).trim();

        JSONObject root = new JSONObject(content);

        List<Map<String, Object>> list = new ArrayList<>();

        // ===============================
        // AUTO-DETECT SOURCE
        // ===============================
        if (isVirusTotal(root)) {
            parseVirusTotal(root, list);
        } else {
            parseThreatFox(root, list);
        }

        System.out.println("JSON PARSER → FINAL RECORD COUNT = " + list.size());

        if (!list.isEmpty()) {
            System.out.println("JSON PARSER → FIRST RECORD = " + list.get(0));
        }

        return list;
    }

    // ===============================
    // DETECTION
    // ===============================
    private static boolean isVirusTotal(JSONObject root) {
        return root.has("data")
            && root.get("data") instanceof JSONObject
            && root.getJSONObject("data").has("attributes");
    }

    // ===============================
    // ThreatFox PARSER
    // ===============================
    private static void parseThreatFox(
            JSONObject root,
            List<Map<String, Object>> list) {

        Iterator<String> keys = root.keys();

        while (keys.hasNext()) {

            String id = keys.next();
            JSONArray arr = root.getJSONArray(id);

            for (int i = 0; i < arr.length(); i++) {

                JSONObject o = arr.getJSONObject(i);
                int confidence = o.optInt("confidence_level", 0);

                Map<String, Object> map = new HashMap<>();

                map.put("source", "ThreatFox");
                map.put("intel_category", "IOC");
                map.put("indicator_value", o.optString("ioc_value"));
                map.put("indicator_type", o.optString("ioc_type"));
                map.put("malware", o.optString("malware_printable", null));
                map.put("confidence", confidence);
                map.put("severity", severityFromConfidence(confidence));
                map.put("first_seen",
                        parseThreatFoxTs(o.optString("first_seen_utc")));
                map.put("last_seen",
                        parseThreatFoxTs(o.optString("last_seen_utc")));

                list.add(map);
            }
        }
    }

    // ===============================
    // VirusTotal PARSER
    // ===============================
    private static void parseVirusTotal(
            JSONObject root,
            List<Map<String, Object>> list) {

        JSONObject attributes =
            root.getJSONObject("data").getJSONObject("attributes");

        JSONObject stats =
            attributes.getJSONObject("last_analysis_stats");

        int malicious = stats.optInt("malicious", 0);
        long epoch = attributes.optLong("last_modification_date", 0);

        Map<String, Object> map = new HashMap<>();

        map.put("source", "VirusTotal");
        map.put("intel_category", "REPUTATION");
        map.put("indicator_value", root.getJSONObject("data").optString("id"));
        map.put("indicator_type", root.getJSONObject("data").optString("type"));
        map.put("malware", null);
        map.put("confidence", malicious);
        map.put("severity", severityFromMalicious(malicious));
        map.put("first_seen", null);
        map.put("last_seen",
                epoch > 0
                    ? Timestamp.from(Instant.ofEpochSecond(epoch))
                    : null);

        list.add(map);
    }

    // ===============================
    // HELPERS
    // ===============================
    private static Timestamp parseThreatFoxTs(String dt) {
        if (dt == null || dt.isEmpty() || dt.equals("null")) return null;

        DateTimeFormatter f =
            DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");

        return Timestamp.valueOf(LocalDateTime.parse(dt, f));
    }

    private static String severityFromConfidence(int c) {
        if (c >= 80) return "HIGH";
        if (c >= 50) return "MEDIUM";
        return "LOW";
    }

    private static String severityFromMalicious(int m) {
        if (m >= 20) return "HIGH";
        if (m >= 5) return "MEDIUM";
        return "LOW";
    }
}
