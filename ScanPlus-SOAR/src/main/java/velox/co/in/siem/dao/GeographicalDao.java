package velox.co.in.siem.dao;

import java.util.ArrayList;

import javax.servlet.http.HttpSession;

import org.json.JSONArray;

import ElasticSearch.Conditions;
import ElasticSearch.Field_SET;
import ElasticSearch.QueryFilters;

public interface GeographicalDao {
	JSONArray getType();

	JSONArray getSubType(String type);

	JSONArray barchart(String ip);

	JSONArray logreportList(String value, String ip);

	JSONArray viewAllEventListing4(String value, String ip, String range,String range1, HttpSession session);

	JSONArray getAllEventListing(String value, String ip, String range, String range1, HttpSession session);

	JSONArray searchDAO(String query);
	JSONArray viewAllEventListing4(String kqlQuery);

	JSONArray getFilteredRecords(QueryFilters filter, ArrayList<Conditions> fieldFilters, Field_SET fieldofset);

	JSONArray loginfomodal(String ip, String sr_no);
	JSONArray viewAllEventListing4(String value, String ip, HttpSession session);
	JSONArray Showallthreats();
JSONArray listQuery();
	
	JSONArray EventsPerHour();

}
