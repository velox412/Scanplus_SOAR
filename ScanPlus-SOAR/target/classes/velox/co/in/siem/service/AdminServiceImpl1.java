package velox.co.in.siem.service;
import org.json.JSONArray;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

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
			int logiAttempt, String parameter, String userrights, String rght_click,String p1) {
		// TODO Auto-generated method stub
		return admin_dao.SaveUser(loginUsername, username, encPass, cpassword, type, firstname, lastname, email, contact, customerName, lockStatus, logiAttempt, parameter, userrights,rght_click,p1);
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
	public String resetPasswordApplicationUser(String usernameUser,String encPass, String p1)
	{
		return admin_dao.resetPasswordApplicationUser(usernameUser, encPass,p1);
	}
	@Override
	public String updateEditUserApplicationUser(String usernameEditUser, String contactEditUser, String emailEditUser,
			String firstNameEditUser, String lastNameEditUser) {
		// TODO Auto-generated method stub
		return admin_dao.updateEditUserApplicationUser(usernameEditUser, contactEditUser, emailEditUser, firstNameEditUser, lastNameEditUser);
	}
	@Override
	public String SaveNode(String username, String deviceip, String deviceid, String siteaddress, String location,
			String regionname, String city, String deviceid_1, String pincode, String customer, String subcustomer) {
		// TODO Auto-generated method stub
		return admin_dao.SaveNode(username, deviceip, deviceid, siteaddress, location, regionname, city, deviceid_1, pincode, customer, subcustomer);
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
		return admin_dao.updateEditdevice(deviceip_edit, deviceid_edit, location_edit, regionname_edit, city_edit, pincode_edit, customer_edit, subcustomer_edit);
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
	public String saveUpdateManageScopeService(String username,String userright, String rght_click) {
		// TODO Auto-generated method stub
		return admin_dao.UpdatemanageUserDao(username,userright,rght_click);
	}
	@Override
	public String Savenotification1(String loginUsername, String action,String SeverityName) {
		// TODO Auto-generated method stub
		return admin_dao. Savenotification1(loginUsername, action,SeverityName);
	}
	@Override
	public JSONArray viewnotificationList() {
		// TODO Auto-generated method stub
		return admin_dao. viewnotificationList();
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
		return admin_dao.Saverule(rulename, setsource, setsevierity, rulemsg, ruleaction, action1, source_ip, destination_ip, source_port, destination_port, type, count, merg, timepicker, actionName);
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
		return admin_dao.Saveaction(action_name, action_tyrp, event_source, source_ip, source_port, protocol, source_ip2, username, source_port2, password, activitystatus);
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
		return admin_dao.saveticketaction11(loginUsername,action);
	}
	@Override
	public JSONArray viewactionticketList() {
		// TODO Auto-generated method stub
		return admin_dao.viewactionticketList11();
	}
	@Override
	public String updatsetactionticket1(String actionEdit,String sr) {
		// TODO Auto-generated method stub
		return admin_dao.updatsetactionticket11(actionEdit,sr);
	}
	@Override
	public String Saveaddaction(String action_id,String action_name, String action_type, String action_subtype, String msg,
			String param) {
	
		return admin_dao.saveaddaction1(action_id,action_name,action_type,action_subtype,msg,param);
	}
	@Override
	
	public String Savesetparameter(String days, String month, String hours) {
		// TODO Auto-generated method stub
		return admin_dao.Savesetparameter1( days,month, hours);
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
	

}
