package velox.co.in.siem.util;

import org.springframework.web.multipart.MultipartFile;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.sql.Timestamp;
import java.time.Instant;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.*;

public class UnifiedCsvIntelParser {

    public static List<Map<String, Object>> parse(MultipartFile file)
            throws Exception {

        List<Map<String, Object>> list = new ArrayList<>();

        BufferedReader br =
                new BufferedReader(new InputStreamReader(file.getInputStream()));

        // ===============================
        // READ HEADER
        // ===============================
        String headerLine = br.readLine();
        if (headerLine == null) return list;

        String[] headers = headerLine.toLowerCase().replace("\"", "").split(",", -1);

        Map<String, Integer> indexMap = new HashMap<>();
        for (int i = 0; i < headers.length; i++) {
            indexMap.put(headers[i].trim(), i);
        }

        boolean isVirusTotal = indexMap.containsKey("indicator")
                            && indexMap.containsKey("malicious");

        boolean isThreatFox = indexMap.containsKey("ioc_value")
                           && indexMap.containsKey("ioc_type");

        String line;
        while ((line = br.readLine()) != null) {

            String[] row = line.split(",(?=(?:[^\"]*\"[^\"]*\")*[^\"]*$)", -1);

            Map<String, Object> map;

            if (isVirusTotal) {
                map = parseVirusTotalRow(row, indexMap);
            } else if (isThreatFox) {
                map = parseThreatFoxRow(row, indexMap);
            } else {
                continue; // 🚫 unknown CSV
            }

            // 🚫 HARD SKIP IF NO IOC
            if (map.get("indicator_value") == null) continue;

            list.add(map);
        }

        System.out.println("CSV PARSER → FINAL RECORD COUNT = " + list.size());
        if (!list.isEmpty()) {
            System.out.println("CSV PARSER → FIRST RECORD = " + list.get(0));
        }

        return list;
    }

    // ===============================
    // ThreatFox CSV
    // ===============================
    private static Map<String, Object> parseThreatFoxRow(
            String[] row,
            Map<String, Integer> map) {

        Map<String, Object> m = new HashMap<>();

        String indicator = clean(row, map, "ioc_value");
        if (indicator == null) return m;

        int confidence = parseInt(clean(row, map, "confidence_level"));

        m.put("source", "ThreatFox");
        m.put("intel_category", "IOC");
        m.put("indicator_value", indicator);
        m.put("indicator_type", clean(row, map, "ioc_type"));
        m.put("malware", clean(row, map, "malware_printable"));
        m.put("confidence", confidence);
        m.put("severity", severityFromConfidence(confidence));
        m.put("first_seen", parseTs(clean(row, map, "first_seen_utc")));
        m.put("last_seen", parseTs(clean(row, map, "last_seen_utc")));

        return m;
    }

    // ===============================
    // VirusTotal CSV
    // ===============================
    private static Map<String, Object> parseVirusTotalRow(
            String[] row,
            Map<String, Integer> map) {

        Map<String, Object> m = new HashMap<>();

        String indicator = clean(row, map, "indicator");
        if (indicator == null) return m;

        int malicious = parseInt(clean(row, map, "malicious"));
        long epoch = parseLong(clean(row, map, "last_analysis_date"));

        m.put("source", "VirusTotal");
        m.put("intel_category", "IOC");
        m.put("indicator_value", indicator);
        m.put("indicator_type", clean(row, map, "indicator_type"));
        m.put("malware", null);
        m.put("confidence", malicious);
        m.put("severity", severityFromMalicious(malicious));
        m.put("first_seen", null);
        m.put("last_seen",
                epoch > 0 ? Timestamp.from(Instant.ofEpochSecond(epoch)) : null);

        return m;
    }

    // ===============================
    // HELPERS
    // ===============================
    private static String clean(String[] row, Map<String, Integer> map, String key) {
        Integer idx = map.get(key);
        if (idx == null || idx >= row.length) return null;

        String v = row[idx].replace("\"", "").trim();
        return (v.isEmpty() || v.equalsIgnoreCase("none")) ? null : v;
    }

    private static int parseInt(String v) {
        try {
            return v == null ? 0 : Integer.parseInt(v);
        } catch (Exception e) {
            return 0;
        }
    }

    private static long parseLong(String v) {
        try {
            return v == null ? 0 : Long.parseLong(v);
        } catch (Exception e) {
            return 0;
        }
    }

    private static Timestamp parseTs(String dt) {
        if (dt == null || dt.contains("#")) return null;

        try {
            DateTimeFormatter f =
                    DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");
            return Timestamp.valueOf(LocalDateTime.parse(dt, f));
        } catch (Exception e) {
            return null;
        }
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




