package velox.co.in.siem.service;

import org.json.JSONArray;

public interface GeographicalService {

	JSONArray getType();

	JSONArray getSubType(String type);

	JSONArray getAllEventListing(String value, String ip);

	JSONArray barchart(String ip);

	

}
