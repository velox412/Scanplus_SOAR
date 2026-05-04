package velox.co.in.siem.util;

import org.json.*;
import java.io.*;
import java.net.*;
import java.time.Instant;
import java.util.*;
import java.sql.Timestamp;


public class ThreatFoxStixUtil {

    private static final String API_URL = "https://threatfox-api.abuse.ch/api/v1/";

    // ================= MAIN METHOD USED BY CONTROLLER =================
    public static List<Map<String, Object>> fetchAndConvert(String apiKey)
            throws Exception {

        JSONArray iocs = fetchThreatFoxIOCs(apiKey);
        List<Map<String, Object>> list = new ArrayList<>();

        int LIMIT = 2000;
        int count = 0;

        for (int i = 0; i < iocs.length(); i++) {

            if (count >= LIMIT) break;

            JSONObject ioc = iocs.getJSONObject(i);

            String value = ioc.optString("ioc");
            String type  = ioc.optString("ioc_type");

            if (value == null || value.isEmpty()) continue;

            JSONObject stix = buildStix(ioc);

            Map<String, Object> intel = new HashMap<>();
            intel.put("stix_id", stix.getString("id"));
            intel.put("stix_type", "indicator");
            intel.put("spec_version", "2.1");
            intel.put("name", "ThreatFox IOC");
            intel.put("source", "abuse-ch-threatfox");
            intel.put("indicator_value", value);
            intel.put("indicator_type", type);
            intel.put("confidence", ioc.optInt("confidence_level", 50));
            intel.put("severity", mapSeverity(ioc.optInt("confidence_level", 50)));
            intel.put("tlp", "white");
            intel.put("raw_json", stix.toString());

            // 🔥 feed timestamps
            intel.put("feed_first_seen",
                    parseThreatFoxTime(ioc.optString("first_seen")));
            intel.put("feed_last_seen",
                    parseThreatFoxTime(ioc.optString("last_seen")));

            list.add(intel);
            count++;
        }

        return list;
    }

    // ================= FETCH =================
    private static JSONArray fetchThreatFoxIOCs(String apiKey)
            throws Exception {

        URL url = new URL(API_URL);
        HttpURLConnection conn = (HttpURLConnection) url.openConnection();

        conn.setRequestMethod("POST");
        conn.setDoOutput(true);
        conn.setRequestProperty("Content-Type", "application/json");
        conn.setRequestProperty("Auth-Key", apiKey);

        String body = "{ \"query\": \"get_iocs\", \"limit\": 1000 }";

        OutputStream os = conn.getOutputStream();
        os.write(body.getBytes("UTF-8"));
        os.close();

        BufferedReader br = new BufferedReader(
                new InputStreamReader(conn.getInputStream()));

        StringBuilder response = new StringBuilder();
        String line;
        while ((line = br.readLine()) != null)
            response.append(line);

        JSONObject json = new JSONObject(response.toString());
        return json.getJSONArray("data");
    }

    // ================= STIX BUILDER =================
    private static JSONObject buildStix(JSONObject src) {

        String now = Instant.now().toString();
        String stixId = "indicator--" + UUID.randomUUID();

        String value = src.optString("ioc");
        String type  = src.optString("ioc_type");

        JSONObject stix = new JSONObject();
        stix.put("type", "indicator");
        stix.put("id", stixId);
        stix.put("spec_version", "2.1");
        stix.put("created", now);
        stix.put("modified", now);
        stix.put("name", "ThreatFox IOC");
        stix.put("pattern_type", "stix");
        stix.put("pattern", createPattern(type, value));
        stix.put("valid_from", now);

        JSONArray markingRefs = new JSONArray();
        markingRefs.put("marking-definition--tlp-white");
        stix.put("object_marking_refs", markingRefs);

        return stix;
    }

    // ================= PATTERN =================
    private static String createPattern(String type, String value) {

        switch (type.toLowerCase()) {
            case "ip":
            case "ip:port":
                return "[ipv4-addr:value = '" + value + "']";
            case "domain":
                return "[domain-name:value = '" + value + "']";
            case "url":
                return "[url:value = '" + value + "']";
            case "md5_hash":
                return "[file:hashes.MD5 = '" + value + "']";
            case "sha1_hash":
                return "[file:hashes.SHA1 = '" + value + "']";
            case "sha256_hash":
                return "[file:hashes.SHA256 = '" + value + "']";
            default:
                return "[artifact:payload_bin = '" + value + "']";
        }
    }

    // ================= SEVERITY =================
    private static String mapSeverity(int confidence) {
        if (confidence >= 90) return "critical";
        if (confidence >= 70) return "high";
        if (confidence >= 40) return "medium";
        return "low";
    }

    // ================= TIME PARSER =================
    private static Timestamp parseThreatFoxTime(String time) {
        try {
            if (time == null || time.trim().isEmpty()) return null;
            time = time.replace(" UTC", "").trim();
            return Timestamp.valueOf(time);
        } catch (Exception e) {
            return null;
        }
    }
}



