package velox.co.in.siem.service;

import org.json.JSONArray;

public interface DashboardListingService {
	public JSONArray getListingaction(String ip, String rule);
	public JSONArray getmappingservice();
	
	public JSONArray getListing(String ip);
	public JSONArray editmsg(String rulename);
	public String sendActionServices(String ip, String event_threat, String event_action, String foripaddress, String source_ip,String source_port, String srno);
//	public String sendActionServices(String ruleaction,String ip, String event_threat, String event_param, String event_value, String event_action, String foripaddress, String ruleaction11,String count, String source_ip, String source_port, String type, String timepicker);
	public JSONArray getActionname();
	public JSONArray geteventListing();
	public JSONArray geteventListing1();
	public JSONArray geteventactiondatailslist();
	public JSONArray getactiondetailslist(String action_id);
	
	public JSONArray footerlisting();
}
