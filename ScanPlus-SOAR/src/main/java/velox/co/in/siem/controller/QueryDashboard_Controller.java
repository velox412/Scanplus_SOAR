package velox.co.in.siem.controller;

import java.io.PrintWriter;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;

import org.json.JSONArray;
import org.json.JSONObject;
import org.springframework.stereotype.Controller;
import org.springframework.ui.ModelMap;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;


import ElasticSearch.QueryDashboard_DaoImpl;
@Controller
@RequestMapping("/QueryDashboards")
public class QueryDashboard_Controller {
	
	@RequestMapping(value = { "/searchquerybuilder" }, method = RequestMethod.POST)
    public JSONArray searchquerybuildercontroller(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
    	

		System.out.print(" inside controllersearch by query ");

    	PrintWriter out2 = null;

		JSONArray command2 = null;
    	
    	try { 
    	String query = request.getParameter("query");
    	String FromDate = request.getParameter("FromDate");
    	String ToDate = request.getParameter("ToDate");
  // 	System.out.print("timerange:  "+timerange);
    //	System.out.print("in mid");
		out2 = response.getWriter();
	//	command2 = geographservice.searchservice(query);
		QueryDashboard_DaoImpl dc = new QueryDashboard_DaoImpl();
		command2 = dc.searchquerybuilderDAO(query,FromDate,ToDate);
//	System.out.println("json:::::::::"+command2);
		// //System.out.println("Command Listing: " + command1);
		out2.print(command2);
	} catch (Exception e) {
		// System.out.println("Exception in AddDCommandController CommandthreateSuccess
		// method: " + e);
	} finally {
		out2.close();
	}
	// }

	return null;

}
	
	
	@RequestMapping(value = { "/getfieldnames" }, method = RequestMethod.POST)
	public void getFieldName(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		try {
			System.out.println("in start of filedcomment:::");
			// DataCollection dc = new DataCollection();
			// System.out.println("in try block EventCount4t::: :::");
			QueryDashboard_DaoImpl dc = new QueryDashboard_DaoImpl();
			JSONArray filteredRecords = dc.getFieldName();

			// System.out.println("after filteredRecords of EventCount4t::::::");

			PrintWriter out = null;
			out = res.getWriter();
			out.print(filteredRecords);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}
	

	@RequestMapping(value = { "/getFieldsByIndex" }, method = RequestMethod.POST)
	public void getFieldsByIndex(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		try {			
			String indexName = request.getParameter("indexName");
			QueryDashboard_DaoImpl dc = new QueryDashboard_DaoImpl();
			JSONArray filteredRecords = dc.getFieldsByIndex( indexName );
			
			PrintWriter out = null;
			out = res.getWriter();
			out.print(filteredRecords.toString());
		} catch (Exception e) {
			e.printStackTrace();
		}
	}
	
	
	@RequestMapping(value = { "/getValByField" }, method = RequestMethod.POST)
	public void getValByField(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		try {
			QueryDashboard_DaoImpl dc = new QueryDashboard_DaoImpl();
			String field = request.getParameter("field");
			JSONArray filteredRecords = dc.getValByField(field);

			PrintWriter out = null;
			out = res.getWriter();
			out.print(filteredRecords);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}
	
	@RequestMapping(value = { "/getValueNames" }, method = RequestMethod.POST)
	public void getValueNames(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		try {
			System.out.println("in start of filedcomment:::");
			// DataCollection dc = new DataCollection();
			// System.out.println("in try block EventCount4t::: :::");
//			String queryValue = request.getParameter("queryValue");
			QueryDashboard_DaoImpl dc = new QueryDashboard_DaoImpl();
//			JSONArray filteredRecords = dc.getValueNames();
			String timerange = request.getParameter("timerange");
	    	String fromdate = request.getParameter("fromdate");
	    	String todate = request.getParameter("todate");
			
			   System.out.println("\nfromdate: " + fromdate + "\ntodate: " + todate);
			JSONObject	filteredRecords = dc.getFieldNamesAndValues(timerange, fromdate, todate);
			//JSONObject	filteredRecords = dc.getFieldNamesAndValues();

			 System.out.println("after filteredRecords of getFieldNamesAndValues ::: "+filteredRecords);

			PrintWriter out = null;
			out = res.getWriter();
			out.print(filteredRecords.toString());
		} catch (Exception e) {
			e.printStackTrace();
		}
	}
	
	
	// SQL query fields 
	@RequestMapping(value = { "/getAllFieldNames" }, method = RequestMethod.POST)
	public void getAllFieldNames(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		try {
			System.out.println("in start of filedcomment:::");
			QueryDashboard_DaoImpl dc = new QueryDashboard_DaoImpl();
			JSONObject	filteredRecords = dc.getAllFieldNames();
//			 System.out.println("after getFieldValues of getFieldValues ::: "+filteredRecords);

			PrintWriter out = null;
			out = res.getWriter();
			out.print(filteredRecords.toString());
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

}
