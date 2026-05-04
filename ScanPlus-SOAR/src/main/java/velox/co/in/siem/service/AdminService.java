package velox.co.in.siem.service;

import java.util.List;

import org.json.JSONArray;
import org.springframework.web.multipart.MultipartFile;

import velox.co.in.siem.model.WorkFlow;
import velox.co.in.siem.model.add_device;
import velox.co.in.siem.model.login_scanplus;

public interface AdminService {
	public String SaveUser1(String loginUsername, String username, String encPass, String cpassword, String type,
			String firstname, String lastname, String email, String contact, String customerName, String lockStatus,
			int logiAttempt, String parameter, String userrights, String BranchName, String rght_click, String p1);

	public JSONArray viewUserList();

	public String DeleteUser(String srno, String username);

	public String resetPasswordApplicationUser(String usernameUser, String encPass, String p1);

	public String SaveNode(String username, String deviceip, String deviceid, String siteaddress, String location,
			String regionname, String city, String deviceid_1, String pincode, String customer, String subcustomer,
			String criticality, String asset, String description, String value);

	public JSONArray viewNodeList();

	public String Deletedevice(String device_ip);

	public String updateEditdevice(String deviceip_edit, String deviceid_edit, String location_edit,
			String regionname_edit, String city_edit, String pincode_edit, String customer_edit,
			String subcustomer_edit);

	public String Savebranch1(String loginUsername, String branch);

	public JSONArray viewBranchList();

	public String updateBranch(String branchUpdate, String sr_no);

	public String DeleteBranch(String userSrno);

	public JSONArray getbranchforalertconfig();

	public String Savealertconfig(String cname, String branchname1, String esc_mail, String func2, String esc_mailcc,
			String mailActive, String smsActive, String time);

	public String Savemailconfig(String hostname, String authentication, String port, String mailid, String senderid,
			String pass);

	public JSONArray listingmailconfig();

	public String manageUserService(String username);

	public String saveUpdateManageScopeService(String username, String userrights, String rght_click);

	public String Savenotification1(String loginUsername, String action, String SeverityName);

	public JSONArray viewnotificationList();

	public JSONArray getDeviceIP();

	public String Saverule(String rulename, String setsource, String setsevierity, String rulemsg, String ruleaction,
			String action1, String source_ip, String destination_ip, String source_port, String destination_port,
			String type, String count, String merg, String timepicker, String actionName);

	public JSONArray getActionEventSource(String actionType);

	public String Saveaction(String action_name, String action_tyrp, String event_source, String source_ip,
			String source_port, String protocol, String source_ip2, String username, String source_port2,
			String password, String activitystatus);

	public JSONArray viewRuleList();

	public String Saveaddaction(String action_id, String action_name, String action_type, String action_subtype,
			String msg, String param);

	public JSONArray editrule(String rulename);

	public String DeleteRule(String rule_name);

	public String Saveactionticket1(String loginUsername, String action);

	public JSONArray viewactionticketList();

	public String updatsetactionticket1(String actionEdit, String sr);

	public String updatesetnotification(String actionEdit, String severity_typeedit);

	public String Savesetparameter(String days, String month, String hours);

	public JSONArray listingsetparameterdashboard();

	public add_device getById(String ip);

	public String Saverule1(String rulename, String setsource, String eventtype, String hrs, String minutes,
			String action1, String source_ip, String destination_ip, String source_port, String destination_port,
			String event_flow, String count, String timepickerfrom, String timepickerto, String actionName);

	public JSONArray viewaRuleTree();

	public JSONArray getOnClickInfoService(String rule);

	public JSONArray geteventListing1();

	public String Saverule11(String rulename, String setsource, String eventtype, String hrs, String minutes,
			String action1, String source_ip, String source_port, String eventtype1, String count,
			String timepickerfrom, String timepickerto, String actionName, String user, String pass, String user1,
			String pass1, String event_flow, String application_name);

	public String Saveruleupdate(String rulename, String setsource, String eventtype, String hrs, String minutes,
			String action1, String source_ip, String source_port, String event_flow, String count,
			String timepickerfrom, String timepickerto, String actionName);

	public JSONArray viewBlacklistedIP();

	public String addFilterupdate(String eventsource, String custome_source_ip);

	public JSONArray addFilterList();

	public String updateEditFilterIP(String srnoEdit, String eventSrcEdit, String custIpEdit);

	public JSONArray connectorsList();

	public JSONArray connectorsListfornode();

	public JSONArray getlicnseData();

	public JSONArray getcompanytest();

	public JSONArray getuseractive();

	public JSONArray resultListofJquery(String jData);

	public JSONArray resultListforQueryBuilder(String jData, String timeperiod, String range, String range1,
			String parameter);

	public String Delete(String sr_no);

	public String searchresult(String JData, String Alias, String usertype);

	public JSONArray Laodsearchdata(String usertype);

	public JSONArray getAliasDetail();

	public String Querry_Data(String selectalias);

	public String VerifyQuerryData(String selectquerry, String selectalias);

	public String VerifyIpAddress(String ipAddressData);

	public String generateListing(String value, String filter, String groupID);

	public JSONArray jsTreeData(String contextPath);

	public String addGroupInCustomEventFilterGroup(String groupName);

	public JSONArray addListing(String checkdata);

	public JSONArray getAllEventListing(String value, String ip);

	public JSONArray getunreadeventViewerData11(String ip);

	public JSONArray listBySelectId(String sqlQuery);

	public String getEventSummaryDetailQuerry(String value);

	public String searchbarquerysave(String event, String username);

	public JSONArray getTopSuggestions(String username);

	public JSONArray viewAllEventListing();

	public JSONArray getAPIName();

	public JSONArray getEditConnectorData(String ipaddress);

	public String insertSyslogConnector(String ipaddress, String connectorType, String devicetype,
			String devicesubtype);

	public String insertAPIConnector(String ipaddress, String connectorType, String api);

	public String Add_SyslogSourceLog(String syslog_name, String syslog_sourceIp, String sysLog_port,
			String syslog_Logtype, String syslog_SubType, String sysLog_Version);

	public JSONArray getSyslogSourceList();

	public JSONArray createPieChart(String groupBy, String limit);

	public String SaveNode2(String username, String deviceip, String deviceid, String siteaddress, String location,
			String regionname, String city, String deviceid_1, String pincode, String customer, String subcustomer,
			String criticality, String asset, String description, String tenant, String devicesubtype);

	public JSONArray Filter8(String syslog);

	public String SaveGroupNames45(String groupName, String membersToBeAdded);

	public JSONArray ShowallGroupNames11();

	public JSONArray GroupListing52();

	public String delete_group45(String deletegroup5);

	public String edit_group45(String groupName, String membersToBeAdded, String datacategory1, String groupnames);

	public JSONArray viewgroupdetails45(String viewgroupname);

	public String saveSubmit45(String groupname40, String datacategory1);

	public String Groupchecked(String username);

	public JSONArray Playbooktree(String contextPath);

	public String setleveldashboard4(String l_level, String pie_Chart);

	public JSONArray lisitngsetLpieparameterdashbord();

	public String Userchecked(String usernameEditUser);

	public String updateEditUserApplicationUser(String usernameEditUser, String branch_names, String contactEditUser,
			String emailEditUser, String firstNameEditUser, String lastNameEditUser);

	public JSONArray getidQuerry(String checkdata, String range, String range1, String parameter);

	public JSONArray kjljson();

	public String Saveintigration(String action, String value, String type);

	public String saveactionable(String action, String type, String value);

	public String saveTpIntegration(String applicationName, String apiUrl, String apiKey, String usernameApp,
			String passwordApp, String scanning);

}
