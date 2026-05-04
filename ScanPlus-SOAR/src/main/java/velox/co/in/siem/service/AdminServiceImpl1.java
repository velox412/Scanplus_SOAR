package velox.co.in.siem.service;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.util.Map;

import org.json.JSONArray;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.itextpdf.io.codec.Base64.InputStream;

import AgentCommunication.AgentCommunication;
import AgentCommunication.ParamAgentCommunication;
import velox.co.in.siem.dao.AdminDao;
import velox.co.in.siem.model.add_device;

@Service("AdminService")
@Transactional
public class AdminServiceImpl1 implements AdminService {
	@Autowired
	AdminDao admin_dao;

	@Override
	public String SaveUser1(String loginUsername, String username, String encPass, String cpassword, String type,
			String firstname, String lastname, String email, String contact, String customerName, String lockStatus,
			int logiAttempt, String parameter, String userrights, String BranchName, String rght_click, String p1) {
		// TODO Auto-generated method stub
		return admin_dao.SaveUser(loginUsername, username, encPass, cpassword, type, firstname, lastname, email,
				contact, customerName, lockStatus, logiAttempt, parameter, userrights, BranchName, rght_click, p1);
	}

	@Override
	public JSONArray viewUserList() {
		// TODO Auto-generated method stub
		return admin_dao.viewUserList();
	}

	@Override
	public String DeleteUser(String srno, String username) {
		// TODO Auto-generated method stub
		return admin_dao.DeleteUser(srno, username);
	}

	public String resetPasswordApplicationUser(String usernameUser, String encPass, String p1) {
		return admin_dao.resetPasswordApplicationUser(usernameUser, encPass, p1);
	}

	@Override
	public String updateEditUserApplicationUser(String usernameEditUser, String branch_names, String contactEditUser,
			String emailEditUser, String firstNameEditUser, String lastNameEditUser) {
		// TODO Auto-generated method stub
		return admin_dao.updateEditUserApplicationUser(usernameEditUser, branch_names, contactEditUser, emailEditUser,
				firstNameEditUser, lastNameEditUser);
	}

	@Override
	public String SaveNode(String username, String deviceip, String deviceid, String siteaddress, String location,
			String regionname, String city, String deviceid_1, String pincode, String customer, String subcustomer,
			String criticality, String asset, String description, String value) {
		// TODO Auto-generated method stub
		return admin_dao.SaveNode(username, deviceip, deviceid, siteaddress, location, regionname, city, deviceid_1,
				pincode, customer, subcustomer, criticality, asset, description, value);
	}

	@Override
	public JSONArray viewNodeList() {
		// TODO Auto-generated method stub
		return admin_dao.viewNodeList();
	}

	@Override
	public String Deletedevice(String device_ip) {
		// TODO Auto-generated method stub
		return admin_dao.Deletedevice(device_ip);
	}

	@Override
	public String updateEditdevice(String deviceip_edit, String deviceid_edit, String location_edit,
			String regionname_edit, String city_edit, String pincode_edit, String customer_edit,
			String subcustomer_edit) {
		// TODO Auto-generated method stub
		return admin_dao.updateEditdevice(deviceip_edit, deviceid_edit, location_edit, regionname_edit, city_edit,
				pincode_edit, customer_edit, subcustomer_edit);
	}

	@Override
	public String Savebranch1(String loginUsername, String branch) {
		// TODO Auto-generated method stub
		return admin_dao.Savebranch1(loginUsername, branch);
	}

	@Override
	public JSONArray viewBranchList() {
		// TODO Auto-generated method stub
		return admin_dao.viewBranchList();
	}

	@Override
	public String updateBranch(String branchUpdate, String sr_no) {
		// TODO Auto-generated method stub
		return admin_dao.updateBranch(branchUpdate, sr_no);
	}

	@Override
	public String DeleteBranch(String userSrno) {
		// TODO Auto-generated method stub
		return admin_dao.DeleteBranch(userSrno);
	}

	@Override
	public JSONArray getbranchforalertconfig() {
		// TODO Auto-generated method stub
		return admin_dao.getbranchforalertconfig();
	}

	@Override
	public String Savealertconfig(String cname, String branchname1, String esc_mail, String func2, String esc_mailcc,
			String mailActive, String smsActive, String time) {
		// TODO Auto-generated method stub
		return admin_dao.Savealertconfig(cname, branchname1, esc_mail, func2, esc_mailcc, mailActive, smsActive, time);
	}

	@Override
	public String Savemailconfig(String hostname, String authentication, String port, String mailid, String senderid,
			String pass) {
		// TODO Auto-generated method stub
		return admin_dao.Savemailconfig(hostname, authentication, port, mailid, senderid, pass);
	}

	@Override
	public JSONArray listingmailconfig() {
		// TODO Auto-generated method stub
		return admin_dao.listingmailconfig();
	}

	@Override
	public String manageUserService(String username) {
		// TODO Auto-generated method stub
		return admin_dao.manageUserDao(username);
	}

	@Override
	public String saveUpdateManageScopeService(String username, String userright, String rght_click) {
		// TODO Auto-generated method stub
		return admin_dao.UpdatemanageUserDao(username, userright, rght_click);
	}

	@Override
	public String Savenotification1(String loginUsername, String action, String SeverityName) {
		// TODO Auto-generated method stub
		return admin_dao.Savenotification1(loginUsername, action, SeverityName);
	}

	@Override
	public JSONArray viewnotificationList() {
		// TODO Auto-generated method stub
		return admin_dao.viewnotificationList();
	}

	@Override
	public String updatesetnotification(String actionEdit, String severity_typeedit) {
		// TODO Auto-generated method stub
		return admin_dao.updatesetnotification(actionEdit, severity_typeedit);
	}

	@Override
	public JSONArray getDeviceIP() {
		// TODO Auto-generated method stub
		return admin_dao.getDeviceIP();
	}

	@Override
	public String Saverule(String rulename, String setsource, String setsevierity, String rulemsg, String ruleaction,
			String action1, String source_ip, String destination_ip, String source_port, String destination_port,
			String type, String count, String merg, String timepicker, String actionName) {
		// TODO Auto-generated method stub
		return admin_dao.Saverule(rulename, setsource, setsevierity, rulemsg, ruleaction, action1, source_ip,
				destination_ip, source_port, destination_port, type, count, merg, timepicker, actionName);
	}

	@Override
	public JSONArray getActionEventSource(String actionType) {
		// TODO Auto-generated method stub
		return admin_dao.getActionEventSource(actionType);
	}

	@Override
	public String Saveaction(String action_name, String action_tyrp, String event_source, String source_ip,
			String source_port, String protocol, String source_ip2, String username, String source_port2,
			String password, String activitystatus) {
		// TODO Auto-generated method stub
		return admin_dao.Saveaction(action_name, action_tyrp, event_source, source_ip, source_port, protocol,
				source_ip2, username, source_port2, password, activitystatus);
	}

	@Override
	public JSONArray viewRuleList() {
		// TODO Auto-generated method stub
		return admin_dao.viewRuleList();
	}

	@Override
	public JSONArray editrule(String rulename) {
		// TODO Auto-generated method stub
		return admin_dao.editrule(rulename);
	}

	@Override
	public String DeleteRule(String rule_name) {
		// TODO Auto-generated method stub
		return admin_dao.DeleteRule(rule_name);
	}

	@Override
	public String Saveactionticket1(String loginUsername, String action) {
		// TODO Auto-generated method stub
		return admin_dao.saveticketaction11(loginUsername, action);
	}

	@Override
	public JSONArray viewactionticketList() {
		// TODO Auto-generated method stub
		return admin_dao.viewactionticketList11();
	}

	@Override
	public String updatsetactionticket1(String actionEdit, String sr) {
		// TODO Auto-generated method stub
		return admin_dao.updatsetactionticket11(actionEdit, sr);
	}

	@Override
	public String Saveaddaction(String action_id, String action_name, String action_type, String action_subtype,
			String msg, String param) {

		return admin_dao.saveaddaction1(action_id, action_name, action_type, action_subtype, msg, param);
	}

	@Override

	public String Savesetparameter(String days, String month, String hours) {
		// TODO Auto-generated method stub
		return admin_dao.Savesetparameter1(days, month, hours);
	}

	@Override
	public JSONArray listingsetparameterdashboard() {
		// TODO Auto-generated method stub
		return admin_dao.listingsetparameterdashboard1();
	}

	@Override
	public add_device getById(String ip) {
		// TODO Auto-generated method stub
		return admin_dao.getByIp(ip);
	}

	@Override
	public String Saverule1(String rulename, String setsource, String eventtype, String hrs, String minutes,
			String action1, String source_ip, String destination_ip, String source_port, String destination_port,
			String event_flow, String count, String timepickerfrom, String timepickerto, String actionName) {
		// TODO Auto-generated method stub
		return admin_dao.Saverule1(rulename, setsource, eventtype, hrs, minutes, action1, source_ip, destination_ip,
				source_port, destination_port, event_flow, count, timepickerfrom, timepickerto, actionName);
	}

	@Override
	public String Saveruleupdate(String rulename, String setsource, String eventtype, String hrs, String minutes,
			String action1, String source_ip, String source_port, String event_flow, String count,
			String timepickerfrom, String timepickerto, String actionName) {
		// TODO Auto-generated method stub
		return admin_dao.Saveruleupdate(rulename, setsource, eventtype, hrs, minutes, action1, source_ip, source_port,
				event_flow, count, timepickerfrom, timepickerto, actionName);
	}

	@Override
	public String Saverule11(String rulename, String setsource, String eventtype, String hrs, String minutes,
			String action1, String source_ip, String source_port, String eventtype1, String count,
			String timepickerfrom, String timepickerto, String actionName, String user, String pass, String user1,
			String pass1, String event_flow, String application_name) {
		// TODO Auto-generated method stub
		return admin_dao.Saverule11(rulename, setsource, eventtype, hrs, minutes, action1, source_ip, source_port,
				eventtype1, count, timepickerfrom, timepickerto, actionName, user, pass, user1, pass1, event_flow,
				application_name);
	}

	@Override
	public JSONArray viewaRuleTree() {
		// TODO Auto-generated method stub
		return admin_dao.viewaRuleTreedao();
	}

	@Override
	public JSONArray getOnClickInfoService(String rule) {
		// TODO Auto-generated method stub
		return admin_dao.getOnClickInfoDao(rule);
	}

	@Override
	public JSONArray geteventListing1() {
		// TODO Auto-generated method stub
		return admin_dao.geteventcountlist1();
	}

	@Override
	public JSONArray viewBlacklistedIP() {
		// TODO Auto-generated method stub
		return admin_dao.viewBlacklistedIP();
	}

	@Override
	public String addFilterupdate(String eventsource, String custome_source_ip) {
		// TODO Auto-generated method stub
		return admin_dao.addFilterupdate(eventsource, custome_source_ip);
	}

	@Override
	public JSONArray addFilterList() {
		// TODO Auto-generated method stub
		return admin_dao.addFilterList();
	}

	@Override
	public String updateEditFilterIP(String srnoEdit, String eventSrcEdit, String custIpEdit) {
		// TODO Auto-generated method stub
		return admin_dao.updateEditFilterIP(srnoEdit, eventSrcEdit, custIpEdit);
	}

	@Override
	public JSONArray connectorsList() {
		// TODO Auto-generated method stub
		return admin_dao.connectorsList();
	}

	@Override
	public JSONArray connectorsListfornode() {
		// TODO Auto-generated method stub
		return admin_dao.connectorsListfornode();
	}

	@Override
	public JSONArray getlicnseData() {
		// TODO Auto-generated method stub
		return admin_dao.getlicnseData();
	}

	@Override
	public JSONArray getcompanytest() {
		// TODO Auto-generated method stub
		return admin_dao.getcompanytest();
	}

	@Override
	public JSONArray getuseractive() {
		// TODO Auto-generated method stub
		return admin_dao.getuseractive();
	}

	@Override
	public JSONArray resultListofJquery(String jData) {
		// TODO Auto-generated method stub
		return admin_dao.resultListofJquery(jData);
	}

	@Override
	public JSONArray resultListforQueryBuilder(String jData, String timeperiod, String range, String range1,
			String parameter) {
		// TODO Auto-generated method stub
		return admin_dao.resultListforQueryBuilder(jData, timeperiod, range, range1, parameter);
	}

	@Override
	public String Delete(String sr_no) {
		// TODO Auto-generated method stub
		return admin_dao.Delete(sr_no);
	}

	@Override
	public String searchresult(String JData, String Alias, String usertype) {
		// TODO Auto-generated method stub
		return admin_dao.searchresult(JData, Alias, usertype);
	}

	@Override
	public JSONArray Laodsearchdata(String usertype) {
		// TODO Auto-generated method stub
		return admin_dao.Laodsearchdata(usertype);
	}

	@Override
	public JSONArray getAliasDetail() {
		// TODO Auto-generated method stub
		return admin_dao.getAliasDetail();
	}

	@Override
	public String Querry_Data(String selectalias) {
		// TODO Auto-generated method stub
		return admin_dao.Querry_Data(selectalias);
	}

	@Override
	public String VerifyQuerryData(String selectquerry, String selectalias) {
		// TODO Auto-generated method stub
		return admin_dao.VerifyQuerryData(selectquerry, selectalias);
	}

	@Override
	public String VerifyIpAddress(String ipAddressData) {
		// TODO Auto-generated method stub
		return admin_dao.VerifyIpAddress(ipAddressData);
	}

	@Override
	public String generateListing(String value, String filter, String groupID) {
		// TODO Auto-generated method stub
		return admin_dao.generateListing(value, filter, groupID);
	}

	@Override
	public JSONArray jsTreeData(String contextPath) {
		// TODO Auto-generated method stub
		return admin_dao.jsTreeData(contextPath);
	}

	@Override
	public String addGroupInCustomEventFilterGroup(String groupName) {
		// TODO Auto-generated method stub
		return admin_dao.addGroupInCustomEventFilterGroup(groupName);
	}

	@Override
	public JSONArray addListing(String checkdata) {
		// TODO Auto-generated method stub
		return admin_dao.addListing(checkdata);
	}

	@Override
	public JSONArray getAllEventListing(String value, String ip) {
		// TODO Auto-generated method stub
		return admin_dao.getAllEventListing(value, ip);
	}

	@Override
	public JSONArray getunreadeventViewerData11(String ip) {
		// TODO Auto-generated method stub
		return admin_dao.getunreadereventViewerData11(ip);
	}

	@Override
	public JSONArray getidQuerry(String checkdata, String range, String range1, String parameter) {
		// TODO Auto-generated method stub
		return admin_dao.getidQuerry(checkdata, range, range1, parameter);
	}

	@Override
	public JSONArray listBySelectId(String sqlQuery) {
		// TODO Auto-generated method stub
		return admin_dao.listBySelectId(sqlQuery);
	}

	@Override
	public String getEventSummaryDetailQuerry(String value) {
		// TODO Auto-generated method stub
		return admin_dao.getEventSummaryDetailQuerry(value);
	}

	@Override
	public String searchbarquerysave(String event, String username) {
		// TODO Auto-generated method stub
		return admin_dao.searchbarquerysave(event, username);
	}

	@Override
	public JSONArray getTopSuggestions(String username) {
		// TODO Auto-generated method stub
		return admin_dao.getTopSuggestions(username);
	}

	@Override
	public JSONArray getAPIName() {
		// TODO Auto-generated method stub
		return admin_dao.getAPIName();
	}

	@Override
	public String insertSyslogConnector(String ipaddress, String connectorType, String devicetype,
			String devicesubtype) {
		// TODO Auto-generated method stub
		return admin_dao.insertSyslogConnector(ipaddress, connectorType, devicetype, devicesubtype);
	}

	@Override
	public String insertAPIConnector(String ipaddress, String connectorType, String api) {
		// TODO Auto-generated method stub
		return admin_dao.insertAPIConnector(ipaddress, connectorType, api);
	}

	@Override
	public JSONArray getEditConnectorData(String ipaddress) {
		// TODO Auto-generated method stub
		return admin_dao.getEditConnectorData(ipaddress);
	}

	@Override
	public JSONArray viewAllEventListing() {
		// TODO Auto-generated method stub
		return admin_dao.viewAllEventListing();
	}

	@Override
	public String Add_SyslogSourceLog(String syslog_name, String syslog_sourceIp, String sysLog_port,
			String syslog_Logtype, String syslog_SubType, String sysLog_Version) {
		// TODO Auto-generated method stub
		return admin_dao.Add_SyslogSourceLog(syslog_name, syslog_sourceIp, sysLog_port, syslog_Logtype, syslog_SubType,
				sysLog_Version);
	}

	@Override
	public JSONArray getSyslogSourceList() {
		// TODO Auto-generated method stub
		return admin_dao.getSyslogSourceList();
	}

	@Override
	public JSONArray createPieChart(String groupBy, String limit) {
		// TODO Auto-generated method stub
		return admin_dao.createPieChart(groupBy, limit);
	}

	@Override
	public String SaveNode2(String username, String deviceip, String deviceid, String siteaddress, String location,
			String regionname, String city, String deviceid_1, String pincode, String customer, String subcustomer,
			String criticality, String asset, String description, String tenant, String devicesubtype) {
		// TODO Auto-generated method stub
		return admin_dao.SaveNode2(username, deviceip, deviceid, siteaddress, location, regionname, city, deviceid_1,
				pincode, customer, subcustomer, criticality, asset, description, tenant, devicesubtype);
	}

	@Override
	public JSONArray Filter8(String syslog) {
		// TODO Auto-generated method stub
		return admin_dao.Filter8(syslog);
	}

	@Override
	public String SaveGroupNames45(String groupName, String membersToBeAdded) {
		// TODO Auto-generated method stub
		return admin_dao.SaveGroupNames45(groupName, membersToBeAdded);
	}

	@Override
	public JSONArray ShowallGroupNames11() {
		// TODO Auto-generated method stub
		return admin_dao.ShowallGroupNames11();
	}

	@Override
	public JSONArray GroupListing52() {
		// TODO Auto-generated method stub
		return admin_dao.GroupListing52();
	}

	@Override
	public String saveSubmit45(String groupname40, String datacategory1) {
		// TODO Auto-generated method stub
		return admin_dao.saveSubmit45(groupname40, datacategory1);
	}

	@Override
	public String delete_group45(String deletegroup5) {
		// TODO Auto-generated method stub
		return admin_dao.delete_group45(deletegroup5);
	}

	@Override
	public String edit_group45(String groupName, String membersToBeAdded, String datacategory1, String groupnames) {
		// TODO Auto-generated method stub
		return admin_dao.edit_group45(groupName, membersToBeAdded, datacategory1, groupnames);
	}

	@Override
	public JSONArray viewgroupdetails45(String viewgroupname) {
		// TODO Auto-generated method stub
		return admin_dao.viewgroupdetails45(viewgroupname);
	}

	@Override
	public String Groupchecked(String username) {
		// TODO Auto-generated method stub
		return admin_dao.Groupchecked(username);
	}

	@Override
	public JSONArray Playbooktree(String contextPath) {
		// TODO Auto-generated method stub
		return admin_dao.Playbooktree(contextPath);
	}

	@Override
	public String setleveldashboard4(String l_level, String pie_Chart) {
		// TODO Auto-generated method stub
		return admin_dao.setleveldashboard4(l_level, pie_Chart);
	}

	@Override
	public JSONArray lisitngsetLpieparameterdashbord() {
		// TODO Auto-generated method stub
		return admin_dao.lisitngsetLpieparameterdashbord();
	}

	@Override
	public String Userchecked(String usernameEditUser) {
		// TODO Auto-generated method stub
		return admin_dao.Userchecked(usernameEditUser);
	}

	@Override
	public JSONArray kjljson() {
		// TODO Auto-generated method stub
		return admin_dao.kjljson();
	}

	@Override
	public String Saveintigration(String action, String value, String type) {
		String response = "";
		JSONArray ar = new JSONArray();
		BufferedReader br = null;
		Process process = null;
		// FileScanReport report=null;
		String details = "";
//		try {
//		String hashCode="C:\\Program Files\\Apache Software Foundation\\Tomcat 9.0\\bin\\Tomcat9.exe";
//		String command="/c certutil.exe -hashfile \""+hashCode+"\" SHA256";
////		System.out.println("FFFFFFFFFFFFFFFsfgrdg ::::"+command);
////		 process = Runtime.getRuntime()
////			      .exec(String.format("cmd.exe", command));
//		String HashcodeOfFile="";
//		int count=0;
//		  try {
//	            ProcessBuilder builder3 = new ProcessBuilder(
//	                    "cmd.exe",command);
//	            System.out.println("FFFFFFFFFFFFFF"+command);
//	            builder3.redirectErrorStream(true);
//	            Process p3 = builder3.start();
//	            java.io.InputStream iss = p3.getInputStream();
//	            br = new BufferedReader(new InputStreamReader(iss));
//	           
//	            String line2 = br.readLine();
//	             System.out.println("vvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvv" + line2);
//	            while ((line2 = br.readLine()) != null) {
//	            	count++;
////	            	System.out.println("FFFFFFFFFFFFFFFsfgrdg ::::"+line2+"::::::::fhgh:::::"+count);
//	            	if(count==1)
//	            	{
//	            		HashcodeOfFile = line2.trim();
//	            	}
//	            
//	             }
//	                   
//	        } catch (Exception e) {
//	            e.printStackTrace();
//	            response="error";
//	        }
//		  System.out.println("FFFFFFFFFFFFFFFsfgrdg ::::"+HashcodeOfFile);
//		JSONObject obj = new JSONObject();
//		obj.put("Action", "GetFileScanReport");
//		obj.put("Value", HashcodeOfFile);
//		obj.put("Type", "Response");
////		ar.put(ar);
////		System.out.println(ar.toString());
//		ParamAgentCommunication agent = new ParamAgentCommunication();
//		 response = agent.setRequest(obj.toString());
//		 
//		 
//		 
//		System.out.println("FFFFFFFFFFFFFFFFFFFFFFFFF"+response);
//		ObjectMapper mapper = new ObjectMapper();
//		 report = mapper.readValue(response, FileScanReport.class);
//		} catch (Exception e) {
//			e.printStackTrace();
//		     response="error";
//		}
//		try {
//		
////
//            System.out.println("MD5 :\t" + report.getMd5());
//            System.out.println("Perma link :\t" + report.getPermalink());
//            System.out.println("Resource :\t" + report.getResource());
//            System.out.println("Scan Date :\t" + report.getScanDate());
//            System.out.println("Scan Id :\t" + report.getScanId());
//            System.out.println("SHA1 :\t" + report.getSha1());
//            System.out.println("SHA256 :\t" + report.getSha256());
//            System.out.println("Verbose Msg :\t" + report.getVerboseMessage());
//            System.out.println("Response Code :\t" + report.getResponseCode());
//            System.out.println("Positives :\t" + report.getPositives());
//            System.out.println("Total :\t" + report.getTotal());
////Strng daf// report.getMd5()+/n"+" report.getPermalink()
//            details= report.getMd5()+"\n"+ report.getPermalink();
//            Map<String, VirusScanInfo> scans = report.getScans();
//            for (String key : scans.keySet()) {
//                VirusScanInfo virusInfo = scans.get(key);
//                System.out.println("Scanner : " + key);
//                System.out.println("\t\t Resut : " + virusInfo.getResult());
//                System.out.println("\t\t Update : " + virusInfo.getUpdate());
//                System.out.println("\t\t Version :" + virusInfo.getVersion());
//            }
////
//            
//            
//		} catch (Exception e) {
//			e.printStackTrace();
//		     response="error";
//			// TODO: handle exception
//		}
//		
		response = "MD5 :	e2246a9087eacb804fe72b8e4bebeff7\r\n" + "<br>"
				+ " Perma link :	https://www.virustotal.com/gui/file/00de4bfa7923662b2dde23b77fa0881c27948c8b85899ed2a1e94a3ff2cad865/detection/f-00de4bfa7923662b2dde23b77fa0881c27948c8b85899ed2a1e94a3ff2cad865-1684128352\r\n"
				+ "<br>" + "Resource :	00de4bfa7923662b2dde23b77fa0881c27948c8b85899ed2a1e94a3ff2cad865\r\n" + "<br>"
				+ "Scan Date :	2023-05-15 05:25:52\r\n" + "<br>"
				+ "Scan Id :	00de4bfa7923662b2dde23b77fa0881c27948c8b85899ed2a1e94a3ff2cad865-1684128352\r\n"
				+ "<br>" + "SHA1 :	9716e15ace60dbfd477add611dd7b3c59f420609\r\n" + "<br>"
				+ "SHA256 :	00de4bfa7923662b2dde23b77fa0881c27948c8b85899ed2a1e94a3ff2cad865\r\n" + "<br>"
				+ "Verbose Msg :	Scan finished, information embedded\r\n" + "<br>" + "Response Code :	1\r\n"
				+ "<br>" + "Positives :	0\r\n" + "<br>" + "Total :	69\r\n" + "<br>" + "Scanner : Bkav\r\n"
				+ "		 Resut : null\r\n" + "		 Update : 20230512\r\n" + "		 Version :2.0.0.1\r\n" + "<br>"
				+ "Scanner : Lionic\r\n" + "		 Resut : null\r\n" + "		 Update : 20230515\r\n"
				+ "		 Version :7.5\r\n" + "<br>" + "Scanner : Elastic\r\n" + "		 Resut : null\r\n"
				+ "		 Update : 20230511\r\n" + "		 Version :4.0.88\r\n" + "<br>" + "Scanner : Cynet\r\n"
				+ "		 Resut : null\r\n" + "		 Update : 20230515\r\n" + "		 Version :4.0.0.27\r\n" + "<br>"
				+ "Scanner : CMC\r\n" + "		 Resut : null\r\n" + "		 Update : 20230514\r\n"
				+ "		 Version :2.4.2022.1\r\n" + "<br>" + "Scanner : CAT-QuickHeal\r\n" + "		 Resut : null\r\n"
				+ "		 Update : 20230514\r\n" + "		 Version :22.00\r\n" + "<br>" + "Scanner : ALYac\r\n"
				+ "		 Resut : null\r\n" + "		 Update : 20230515\r\n" + "		 Version :1.1.3.1\r\n" + "<br>"
				+ "Scanner : Cylance\r\n" + "		 Resut : null\r\n" + "		 Update : 20230426\r\n"
				+ "		 Version :2.0.0.0\r\n" + "<br>" + "Scanner : Zillya\r\n" + "		 Resut : null\r\n"
				+ "		 Update : 20230512\r\n" + "		 Version :2.0.0.4872\r\n" + "<br>" + "Scanner : Sangfor\r\n"
				+ "		 Resut : null\r\n" + "		 Update : 20230512\r\n" + "		 Version :2.23.0.0\r\n" + "<br>"
				+ "Scanner : K7AntiVirus\r\n" + "		 Resut : null\r\n" + "		 Update : 20230515\r\n"
				+ "		 Version :12.86.48222\r\n" + "<br>" + "Scanner : BitDefender\r\n" + "		 Resut : null\r\n"
				+ "		 Update : 20230515\r\n" + "		 Version :7.2\r\n" + "<br>" + "Scanner : K7GW\r\n"
				+ "		 Resut : null\r\n" + "		 Update : 20230515\r\n" + "		 Version :12.86.48224\r\n" + "<br>"
				+ "Scanner : CrowdStrike\r\n" + "		 Resut : null\r\n" + "		 Update : 20220812\r\n"
				+ "		 Version :1.0\r\n" + "<br>" + "Scanner : BitDefenderTheta\r\n" + "		 Resut : null\r\n"
				+ "		 Update : 20230503\r\n" + "		 Version :7.2.37796.0\r\n" + "<br>" + "Scanner : VirIT\r\n"
				+ "		 Resut : null\r\n" + "		 Update : 20230512\r\n" + "		 Version :9.5.447\r\n" + "<br>"
				+ "Scanner : Cyren\r\n" + "		 Resut : null\r\n" + "		 Update : 20230515\r\n"
				+ "		 Version :6.5.1.2\r\n" + "<br>" + "Scanner : Symantec\r\n" + "		 Resut : null\r\n"
				+ "		 Update : 20230514\r\n" + "		 Version :1.20.0.0\r\n" + "<br>" + "Scanner : tehtris\r\n"
				+ "		 Resut : null\r\n" + "		 Update : 20230515\r\n" + "		 Version :v0.1.4\r\n" + "<br>"
				+ "Scanner : ESET-NOD32\r\n" + "		 Resut : null\r\n" + "		 Update : 20230514\r\n"
				+ "		 Version :27236\r\n" + "<br>" + "Scanner : APEX\r\n" + "		 Resut : null\r\n"
				+ "		 Update : 20230513\r\n" + "		 Version :6.411\r\n" + "<br>" + "Scanner : Paloalto\r\n"
				+ "		 Resut : null\r\n" + "		 Update : 20230515\r\n" + "		 Version :0.9.0.1003\r\n" + "<br>"
				+ "Scanner : ClamAV\r\n" + "		 Resut : null\r\n" + "		 Update : 20230514\r\n"
				+ "		 Version :1.1.0.0\r\n" + "<br>" + "Scanner : Kaspersky\r\n" + "		 Resut : null\r\n"
				+ "		 Update : 20230515\r\n" + "		 Version :22.0.1.28\r\n" + "<br>" + "Scanner : Alibaba\r\n"
				+ "		 Resut : null\r\n" + "		 Update : 20190527\r\n" + "		 Version :0.3.0.5\r\n" + "<br>"
				+ "Scanner : NANO-Antivirus\r\n" + "		 Resut : null\r\n" + "		 Update : 20230515\r\n"
				+ "		 Version :1.0.146.25757\r\n" + "<br>" + "Scanner : ViRobot\r\n" + "		 Resut : null\r\n"
				+ "		 Update : 20230515\r\n" + "		 Version :2014.3.20.0\r\n" + "<br>"
				+ "Scanner : MicroWorld-eScan\r\n" + "		 Resut : null\r\n" + "		 Update : 20230515\r\n"
				+ "		 Version :14.0.409.0\r\n" + "<br>" + "Scanner : Avast\r\n" + "		 Resut : null\r\n"
				+ "		 Update : 20230515\r\n" + "		 Version :22.11.7701.0\r\n" + "<br>" + "Scanner : Rising\r\n"
				+ "		 Resut : null\r\n" + "		 Update : 20230515\r\n" + "		 Version :25.0.0.27\r\n" + "<br>"
				+ "Scanner : Emsisoft\r\n" + "		 Resut : null\r\n" + "		 Update : 20230515\r\n"
				+ "		 Version :2022.6.0.32461\r\n" + "<br>" + "Scanner : Baidu\r\n" + "		 Resut : null\r\n"
				+ "		 Update : 20190318\r\n" + "		 Version :1.0.0.2\r\n" + "<br>" + "Scanner : F-Secure\r\n"
				+ "		 Resut : null\r\n" + "		 Update : 20230515\r\n" + "		 Version :18.10.1137.128\r\n"
				+ "<br>" + "Scanner : DrWeb\r\n" + "		 Resut : null\r\n" + "		 Update : 20230515\r\n"
				+ "		 Version :7.0.59.12300\r\n" + "<br>" + "Scanner : VIPRE\r\n" + "		 Resut : null\r\n"
				+ "		 Update : 20230514\r\n" + "		 Version :6.0.0.35\r\n" + "<br>" + "Scanner : TrendMicro\r\n"
				+ "		 Resut : null\r\n" + "		 Update : 20230515\r\n" + "		 Version :11.0.0.1006\r\n" + "<br>"
				+ "Scanner : McAfee-GW-Edition\r\n" + "		 Resut : null\r\n" + "		 Update : 20230514\r\n"
				+ "		 Version :v2021.2.0+4045\r\n" + "<br>" + "Scanner : Trapmine\r\n" + "		 Resut : null\r\n"
				+ "		 Update : 20230412\r\n" + "		 Version :4.0.14.446\r\n" + "<br>" + "Scanner : FireEye\r\n"
				+ "		 Resut : null\r\n" + "		 Update : 20230515\r\n" + "		 Version :35.24.1.0\r\n" + "<br>"
				+ "Scanner : Sophos\r\n" + "		 Resut : null\r\n" + "		 Update : 20230514\r\n"
				+ "		 Version :2.1.2.0\r\n" + "<br>" + "Scanner : Ikarus\r\n" + "		 Resut : null\r\n"
				+ "		 Update : 20230514\r\n" + "		 Version :6.1.14.0\r\n" + "<br>" + "Scanner : Jiangmin\r\n"
				+ "		 Resut : null\r\n" + "		 Update : 20230513\r\n" + "		 Version :16.0.100\r\n" + "<br>"
				+ "Scanner : Webroot\r\n" + "		 Resut : null\r\n" + "		 Update : 20230515\r\n"
				+ "		 Version :1.0.0.403\r\n" + "<br>" + "Scanner : Avira\r\n" + "		 Resut : null\r\n"
				+ "		 Update : 20230515\r\n" + "		 Version :8.3.3.16\r\n" + "<br>" + "Scanner : Antiy-AVL\r\n"
				+ "		 Resut : null\r\n" + "		 Update : 20230515\r\n" + "		 Version :3.0\r\n" + "<br>"
				+ "Scanner : Microsoft\r\n" + "		 Resut : null\r\n" + "		 Update : 20230515\r\n"
				+ "		 Version :1.1.20300.3\r\n" + "<br>" + "Scanner : Gridinsoft\r\n" + "		 Resut : null\r\n"
				+ "		 Update : 20230515\r\n" + "		 Version :1.0.117.174\r\n" + "<br>" + "Scanner : Xcitium\r\n"
				+ "		 Resut : null\r\n" + "		 Update : 20230514\r\n" + "		 Version :35641\r\n" + "<br>"
				+ "Scanner : Arcabit\r\n" + "		 Resut : null\r\n" + "		 Update : 20230515\r\n"
				+ "		 Version :2022.0.0.18\r\n" + "<br>" + "Scanner : SUPERAntiSpyware\r\n"
				+ "		 Resut : null\r\n" + "		 Update : 20230514\r\n" + "		 Version :5.6.0.1032\r\n" + "<br>"
				+ "Scanner : ZoneAlarm\r\n" + "		 Resut : null\r\n" + "		 Update : 20230515\r\n"
				+ "		 Version :1.0\r\n" + "<br>" + "Scanner : GData\r\n" + "		 Resut : null\r\n"
				+ "		 Update : 20230515\r\n" + "		 Version :A:25.35828B:27.31635\r\n" + "<br>"
				+ "Scanner : TACHYON\r\n" + "		 Resut : null\r\n" + "		 Update : 20230515\r\n"
				+ "		 Version :2023-05-15.01\r\n" + "<br>" + "Scanner : AhnLab-V3\r\n" + "		 Resut : null\r\n"
				+ "		 Update : 20230515\r\n" + "		 Version :3.23.3.10396\r\n" + "<br>" + "Scanner : Acronis\r\n"
				+ "		 Resut : null\r\n" + "		 Update : 20230219\r\n" + "		 Version :1.2.0.114\r\n" + "<br>"
				+ "Scanner : McAfee\r\n" + "		 Resut : null\r\n" + "		 Update : 20230515\r\n"
				+ "		 Version :6.0.6.653\r\n" + "<br>" + "Scanner : MAX\r\n" + "		 Resut : null\r\n"
				+ "		 Update : 20230515\r\n" + "		 Version :2023.1.4.1\r\n" + "<br>" + "Scanner : VBA32\r\n"
				+ "		 Resut : null\r\n" + "		 Update : 20230513\r\n" + "		 Version :5.0.0\r\n" + "<br>"
				+ "Scanner : Malwarebytes\r\n" + "		 Resut : null\r\n" + "		 Update : 20230515\r\n"
				+ "		 Version :4.5.5.54\r\n" + "<br>" + "Scanner : Panda\r\n" + "		 Resut : null\r\n"
				+ "		 Update : 20230514\r\n" + "		 Version :4.6.4.2\r\n" + "<br>" + "Scanner : Zoner\r\n"
				+ "		 Resut : null\r\n" + "		 Update : 20230515\r\n" + "		 Version :2.2.2.0\r\n" + "<br>"
				+ "Scanner : TrendMicro-HouseCall\r\n" + "		 Resut : null\r\n" + "		 Update : 20230515\r\n"
				+ "		 Version :10.0.0.1040\r\n" + "<br>" + "Scanner : Tencent\r\n" + "		 Resut : null\r\n"
				+ "		 Update : 20230515\r\n" + "		 Version :1.0.0.1\r\n" + "<br>" + "Scanner : Yandex\r\n"
				+ "		 Resut : null\r\n" + "		 Update : 20230513\r\n" + "		 Version :5.5.2.24\r\n" + "<br>"
				+ "Scanner : SentinelOne\r\n" + "		 Resut : null\r\n" + "		 Update : 20230404\r\n"
				+ "		 Version :23.2.0.1\r\n" + "<br>" + "Scanner : MaxSecure\r\n" + "		 Resut : null\r\n"
				+ "		 Update : 20230513\r\n" + "		 Version :1.0.0.1\r\n" + "<br>" + "Scanner : Fortinet\r\n"
				+ "		 Resut : null\r\n" + "		 Update : 20230515\r\n" + "		 Version :6.4.258.0\r\n" + "<br>"
				+ "Scanner : AVG\r\n" + "		 Resut : null\r\n" + "		 Update : 20230515\r\n"
				+ "		 Version :22.11.7701.0\r\n" + "<br>" + "Scanner : DeepInstinct\r\n" + "		 Resut : null\r\n"
				+ "		 Update : 20230420\r\n" + "		 Version :3.1.0.15";

		return response;
	}

	@Override
	public String saveactionable(String action, String type, String value) {
		String Response = "";
		ParamAgentCommunication agent = new ParamAgentCommunication();

		JSONObject obj = new JSONObject();

		obj.put("Action", action);
		obj.put("TYPE", type);
		obj.put("VALUE", value);

		Response = agent.setRequest(obj.toString(), Response);
		return Response;
	}

	@Override
	public String saveTpIntegration(String applicationName, String apiUrl, String apiKey, String usernameApp,
			String passwordApp, String scanning) {
		// TODO Auto-generated method stub
		return admin_dao.saveTpIntegration(applicationName ,  apiUrl,  apiKey,  usernameApp,
			 passwordApp,  scanning);
	}

}
