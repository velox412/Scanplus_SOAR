package velox.co.in.siem.dao;

import javax.servlet.http.HttpSession;

import org.json.JSONArray;

public interface DashboardListingDao {


	public JSONArray getListing(String ip);

	public JSONArray editmsg(String rulename);

	public JSONArray suggestion(String ip, String event_threat, String event_action, String foripaddress,
			String source_ip, String source_port, String srno);

	public JSONArray getactionname1(String event_threat, String param);

	public JSONArray geteventcountlist();

	public JSONArray geteventcountlist1();

	public JSONArray footerlistingview();

	public JSONArray geteventactiondatailslistcount();

	public JSONArray getactiondetailslist(String action_idd);

	public JSONArray getmappingdao();

//	public JSONArray geteventsourceListing();
	public JSONArray getvaluesdetails(String values);

	public String checkipServicesdao(String ip);



	public JSONArray getsourceipchartDetailsdao(String ip);

	public JSONArray getsourceipchartDetailsdao1(String ip);

	public JSONArray getsourceipchartDetailsdaohrs(String ip);

	public JSONArray getipchartDetailsdaohrs(String ip);

	public JSONArray geteventcountlistsource();

	public JSONArray getsourceipdetails(String ip);

	public JSONArray dashboardIPReputtionDetails(String ip);

	public JSONArray getipdetails(String ip);

	public void deleteActionDao(String action_id);

	public JSONArray geteventuserListing1(String fromDate, String toDate, String typeName, String subtype);

	public JSONArray getsourceIpList(String fromDate, String toDate, String typeName, String subtype);

	public JSONArray shareeventuserlist(String fromDate, String toDate);

	public JSONArray sharesourceIpList(String fromDate, String toDate);

	public JSONArray activeUserDetailsList();

	public JSONArray mitreuserlist(String fromDate, String toDate);

	public JSONArray rcaeventdatailslist();

	public JSONArray getListingactionRca(String ip, String rule);

	public JSONArray cardtablefilterrulelisting();

	public JSONArray CardDetailsonclick(String sr_no);

	public JSONArray getListing2(String ip, HttpSession session);

	public JSONArray getdestinationipchartdashboardhrs(String ip);

	public JSONArray getdestipListing(String ip, String range, String range1, HttpSession session);

//	public JSONArray dashboardNotificationneww(String ip);

	public JSONArray getListingaction(String ip, String rule, String range, String range1, HttpSession session);

	public JSONArray getsourceipListing(String ip, String range, String range1, HttpSession session);

	public JSONArray getListing3(String ip, String parameter);

	public JSONArray dashboarderrormsglisting(String ip, String parameter, HttpSession session);

}
