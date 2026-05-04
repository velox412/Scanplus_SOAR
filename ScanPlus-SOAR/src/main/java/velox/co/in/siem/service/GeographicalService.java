package velox.co.in.siem.service;

import java.util.ArrayList;

import javax.servlet.http.HttpSession;

import org.json.JSONArray;

import ElasticSearch.Conditions;
import ElasticSearch.Field_SET;
import ElasticSearch.QueryFilters;

public interface GeographicalService {

	JSONArray getType();

	JSONArray getSubType(String type);
	JSONArray viewAllEventListing4(String kqlQuery);
	
	JSONArray listQuery();

	JSONArray getAllEventListing(String value,String ip, String range,String range1, HttpSession session);

	JSONArray barchart(String ip);

//	JSONArray logreportList(String value, String ip);

	JSONArray viewAllEventListing4(String value, String ip, HttpSession session);
	
	//kql
	JSONArray searchservice(String query);

	JSONArray loginfomodal(String ip, String sr_no);

	JSONArray ShowallthreatsService();
	JSONArray EventsPerHour();
	
	
	JSONArray getFilteredRecords(QueryFilters filter, ArrayList<Conditions> fieldFilters, Field_SET fieldofset);

//	JSONArray viewAllsearchquerybuilder(String query, String timerange);




	



	

}
