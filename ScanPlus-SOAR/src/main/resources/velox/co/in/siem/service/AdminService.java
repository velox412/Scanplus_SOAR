package velox.co.in.siem.service;
import java.util.List;

import org.json.JSONArray;

import velox.co.in.siem.model.add_device;
import velox.co.in.siem.model.login_scanplus;
public interface AdminService {
	public String SaveUser1(String loginUsername,String username, String encPass,String cpassword,String type,
			String firstname,String lastname,String email,String contact,String customerName,String lockStatus,
			int logiAttempt,String parameter, String userrights, String rght_click, String p1);

	public JSONArray viewUserList();

	public String DeleteUser(String srno, String username);
	public String resetPasswordApplicationUser(String usernameUser,String encPass, String p1);

	public String updateEditUserApplicationUser(String usernameEditUser, String contactEditUser, String emailEditUser,
			String firstNameEditUser, String lastNameEditUser);

	public String SaveNode(String username, String deviceip, String deviceid, String siteaddress, String location,
			String regionname, String city, String deviceid_1, String pincode, String customer, String subcustomer);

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
	public String Saveaddaction(String action_id,String action_name, String action_type, String action_subtype, String msg,
			String param);
	

	public JSONArray editrule(String rulename);

	public String DeleteRule(String rule_name);

	public String Saveactionticket1(String loginUsername, String action);

	public JSONArray viewactionticketList();

	public String updatsetactionticket1(String actionEdit, String sr);

	public String updatesetnotification(String actionEdit, String severity_typeedit);

	public String Savesetparameter(String days, String month, String hours);

	public JSONArray listingsetparameterdashboard();

	public add_device getById(String ip);
	
}
