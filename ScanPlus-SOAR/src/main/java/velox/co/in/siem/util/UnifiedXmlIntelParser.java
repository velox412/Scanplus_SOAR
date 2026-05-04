package velox.co.in.siem.util;

import org.springframework.web.multipart.MultipartFile;
import org.w3c.dom.*;

import javax.xml.parsers.DocumentBuilder;
import javax.xml.parsers.DocumentBuilderFactory;
import java.io.InputStream;
import java.sql.Timestamp;
import java.time.Instant;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.*;

public class UnifiedXmlIntelParser {

    public static List<Map<String, Object>> parse(MultipartFile file)
            throws Exception {

        InputStream is = file.getInputStream();

        DocumentBuilderFactory dbf = DocumentBuilderFactory.newInstance();
        DocumentBuilder db = dbf.newDocumentBuilder();
        Document doc = db.parse(is);

        doc.getDocumentElement().normalize();

        String rootName = doc.getDocumentElement().getNodeName();

        List<Map<String, Object>> list = new ArrayList<>();

        // ===============================
        // AUTO-DETECT SOURCE
        // ===============================
        if ("threatfox".equalsIgnoreCase(rootName)) {
            parseThreatFox(doc, list);
        } else if ("virustotal".equalsIgnoreCase(rootName)) {
            parseVirusTotal(doc, list);
        } else {
            throw new IllegalArgumentException("Unsupported XML root: " + rootName);
        }

        System.out.println("XML PARSER → FINAL RECORD COUNT = " + list.size());
        if (!list.isEmpty()) {
            System.out.println("XML PARSER → FIRST RECORD = " + list.get(0));
        }

        return list;
    }

    // ===============================
    // ThreatFox XML
    // ===============================
    private static void parseThreatFox(
            Document doc,
            List<Map<String, Object>> list) {

        NodeList nodes = doc.getElementsByTagName("ioc");

        for (int i = 0; i < nodes.getLength(); i++) {

            Element e = (Element) nodes.item(i);

            String indicator = clean(getTag(e, "ioc_value"));
            if (indicator == null) continue; // 🚫 SKIP INVALID ROW

            int confidence = parseIntSafe(
                    clean(getTag(e, "confidence_level")));

            Map<String, Object> map = new HashMap<>();

            map.put("source", "ThreatFox");
            map.put("intel_category", "IOC");
            map.put("indicator_value", indicator);
            map.put("indicator_type", clean(getTag(e, "ioc_type")));
            map.put("malware", clean(getTag(e, "malware_printable")));
            map.put("confidence", confidence);
            map.put("severity", severityFromConfidence(confidence));
            map.put("first_seen",
                    parseThreatFoxTs(clean(getTag(e, "first_seen_utc"))));
            map.put("last_seen",
                    parseThreatFoxTs(clean(getTag(e, "last_seen_utc"))));

            list.add(map);
        }
    }

    // ===============================
    // VirusTotal XML
    // ===============================
    private static void parseVirusTotal(
            Document doc,
            List<Map<String, Object>> list) {

        Element root = doc.getDocumentElement();

        String indicator = clean(getTag(root, "indicator"));
        if (indicator == null) return; // 🚫 SKIP INVALID

        int malicious =
                parseIntSafe(clean(getTag(root, "malicious")));

        long epoch =
                parseLongSafe(clean(getTag(root, "last_analysis_date")));

        Map<String, Object> map = new HashMap<>();

        map.put("source", "VirusTotal");
        map.put("intel_category", "IOC");
        map.put("indicator_value", indicator);
        map.put("indicator_type", clean(getTag(root, "indicator_type")));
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
    private static String getTag(Element e, String tag) {
        NodeList nl = e.getElementsByTagName(tag);
        if (nl.getLength() == 0) return null;
        return nl.item(0).getTextContent();
    }

    private static String clean(String v) {
        if (v == null) return null;
        v = v.trim();
        return (v.isEmpty() || v.equalsIgnoreCase("none")) ? null : v;
    }

    private static int parseIntSafe(String v) {
        try {
            return v == null ? 0 : Integer.parseInt(v);
        } catch (Exception e) {
            return 0;
        }
    }

    private static long parseLongSafe(String v) {
        try {
            return v == null ? 0 : Long.parseLong(v);
        } catch (Exception e) {
            return 0;
        }
    }

    private static Timestamp parseThreatFoxTs(String dt) {
        if (dt == null) return null;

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


