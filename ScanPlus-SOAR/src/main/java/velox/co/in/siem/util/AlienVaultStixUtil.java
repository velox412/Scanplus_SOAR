package velox.co.in.siem.util;

import org.json.*;
import java.io.*;
import java.net.*;
import java.time.Instant;
import java.util.*;
import java.sql.Timestamp;

public class AlienVaultStixUtil {

	private static final String[] OTX_ENDPOINTS = {
			"https://otx.alienvault.com/api/v1/pulses/subscribed?limit=50&sort=-modified",
			"https://otx.alienvault.com/api/v1/indicators/export" };

	// ================= ENTRY =================
	public static List<Map<String, Object>> fetchAndConvert(String apiKey) throws Exception {

		List<Map<String, Object>> list = new ArrayList<>();

		final int LIMIT = 4000; // 🔥 HARD LIMIT
		int count = 0;

		for (String endpoint : OTX_ENDPOINTS) {

			JSONArray items = fetch(endpoint, apiKey);

			for (int i = 0; i < items.length(); i++) {

				if (count >= LIMIT)
					break; // 🔥 STOP HERE

				JSONObject item = items.getJSONObject(i);

				if (item.has("indicators")) {
					count += processPulse(item, list, LIMIT - count);
				} else {
					if (buildIntel(item, null, list)) {
						count++;
					}
				}
			}

			if (count >= LIMIT)
				break; 
		}

		return list;
	}

	// ================= FETCH =================
	private static JSONArray fetch(String urlStr, String apiKey) throws Exception {

		HttpURLConnection conn = (HttpURLConnection) new URL(urlStr).openConnection();

		conn.setRequestProperty("X-OTX-API-KEY", apiKey);
		conn.setRequestProperty("Accept", "application/json");

		BufferedReader br = new BufferedReader(new InputStreamReader(conn.getInputStream()));

		StringBuilder sb = new StringBuilder();
		String line;
		while ((line = br.readLine()) != null)
			sb.append(line);

		JSONObject res = new JSONObject(sb.toString());
		return res.optJSONArray("results");
	}

	// ================= PULSE =================
	private static int processPulse(JSONObject pulse, List<Map<String, Object>> list, int remainingLimit) {

		JSONArray indicators = pulse.optJSONArray("indicators");
		if (indicators == null)
			return 0;

		int added = 0;

		for (int j = 0; j < indicators.length(); j++) {

			if (added >= remainingLimit)
				break;

			JSONObject ind = indicators.getJSONObject(j);

			if (buildIntel(ind, pulse, list)) {
				added++;
			}
		}

		return added;
	}

	// ================= DIRECT =================
	private static void processDirectIndicator(JSONObject ind, List<Map<String, Object>> list) {
		buildIntel(ind, null, list);
	}

	// ================= CORE BUILDER =================
	private static boolean buildIntel(JSONObject indicator,
            JSONObject pulse,
            List<Map<String, Object>> list)
{

		String value = indicator.optString("indicator");
		String type = indicator.optString("type");

		if (value.isEmpty() || type.isEmpty())
			return false;

		int confidence = deriveConfidence(indicator, pulse, null);
		String severity = deriveSeverity(indicator, pulse, null);

		JSONObject stix = buildStix(indicator, pulse);

		Map<String, Object> intel = new HashMap<>();
		intel.put("stix_id", stix.getString("id"));
		intel.put("stix_type", "indicator");
		intel.put("spec_version", "2.1");
		intel.put("name", stix.getString("name"));
		intel.put("source", "alienvault-otx");
		intel.put("indicator_value", value);
		intel.put("indicator_type", type);
		intel.put("confidence", confidence);
		intel.put("severity", severity);
		intel.put("tlp", pulse != null ? pulse.optString("tlp", "WHITE") : "WHITE");
		intel.put("raw_json", stix.toString());

		// feed times
		Timestamp first = parseOtxTime(indicator.optString("created"));
		Timestamp last = parseOtxTime(indicator.optString("modified"));
		intel.put("feed_first_seen", first);
		intel.put("feed_last_seen", last);

		list.add(intel);
		return true;
	}

	// ================= STIX =================
	private static JSONObject buildStix(JSONObject ind, JSONObject pulse) {

		String now = Instant.now().toString();
		String id = "indicator--" + UUID.randomUUID();

		JSONObject stix = new JSONObject();
		stix.put("type", "indicator");
		stix.put("id", id);
		stix.put("spec_version", "2.1");
		stix.put("created", now);
		stix.put("modified", now);
		stix.put("name", pulse != null ? pulse.optString("name") : "OTX Indicator");
		stix.put("pattern_type", "stix");
		stix.put("pattern", createPattern(ind.optString("type"), ind.optString("indicator")));
		stix.put("valid_from", now);

		return stix;
	}

	// ================= PATTERN =================
	private static String createPattern(String type, String val) {

		val = val.replace("'", "\\'");

		switch (type) {
		case "IPv4":
			return "[ipv4-addr:value = '" + val + "']";
		case "domain":
			return "[domain-name:value = '" + val + "']";
		case "URL":
			return "[url:value = '" + val + "']";
		case "FileHash-SHA256":
			return "[file:hashes.SHA256 = '" + val + "']";
		default:
			return "[artifact:payload_bin = '" + val + "']";
		}
	}

	// ================= TIME =================
	private static Timestamp parseOtxTime(String t) {
		try {
			if (t == null || t.isEmpty())
				return null;
			if (t.contains("."))
				t = t.substring(0, t.indexOf("."));
			t = t.replace("T", " ");
			return Timestamp.valueOf(t);
		} catch (Exception e) {
			return null;
		}
	}

	private static String deriveSeverity(JSONObject indicator, JSONObject pulse, JSONArray tags) {

		String value = indicator.optString("indicator", "").toLowerCase();
		String type = indicator.optString("type", "").toLowerCase();

		String text = value;

		if (pulse != null) {
			text += " " + pulse.optString("name", "").toLowerCase();
			text += " " + pulse.optString("description", "").toLowerCase();
		}

		if (tags != null) {
			text += " " + tags.toString().toLowerCase();
		}

		if (type.contains("sha256") || type.contains("sha1") || type.contains("md5"))
			return "critical";

		if (type.contains("url"))
			return "high";
		if (type.contains("ipv4") || type.contains("ipv6"))
			return "high";
		if (type.contains("email"))
			return "medium";

		if (text.contains("ransomware") || text.contains("apt") || text.contains("botnet") || text.contains("c2"))
			return "critical";

		if (text.contains("malware") || text.contains("trojan") || text.contains("exploit"))
			return "high";

		if (text.contains("phishing") || text.contains("credential"))
			return "medium";

		if (text.contains("spam") || text.contains("adware"))
			return "low";

		return "unknown";
	}

	private static int deriveConfidence(JSONObject indicator, JSONObject pulse, JSONArray tags) {

		String value = indicator.optString("indicator", "").toLowerCase();
		String type = indicator.optString("type", "").toLowerCase();

		String text = value;

		if (pulse != null) {
			text += " " + pulse.optString("name", "").toLowerCase();
			text += " " + pulse.optString("description", "").toLowerCase();
		}

		int score = 40; // base

		if (type.contains("sha256") || type.contains("sha1") || type.contains("md5"))
			score += 35;

		if (type.contains("url"))
			score += 25;
		if (type.contains("ipv4") || type.contains("ipv6"))
			score += 30;
		if (type.contains("domain"))
			score += 20;
		if (type.contains("email"))
			score += 20;

		if (text.contains("ransomware") || text.contains("apt") || text.contains("botnet") || text.contains("c2"))
			score += 35;

		if (text.contains("malware") || text.contains("trojan") || text.contains("exploit"))
			score += 25;

		if (text.contains("phishing") || text.contains("credential"))
			score += 20;

		if (score > 100)
			score = 100;
		if (score < 0)
			score = 0;

		return score;
	}

}