package velox.co.in.siem.controller;

import java.io.BufferedOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.OutputStream;
import java.io.PrintWriter;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import javax.servlet.ServletContext;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;

import org.apache.commons.io.FileUtils;
import org.json.JSONArray;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Controller;
import org.springframework.ui.ModelMap;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.servlet.ModelAndView;

import com.google.gson.Gson;

import Encryption.EncryptionData;
import velox.co.in.siem.model.Dashboard;
import velox.co.in.siem.model.login_scanplus;
import velox.co.in.siem.model.mail_config;
import velox.co.in.siem.service.AdminService;
import velox.co.in.siem.service.DynamicDashboardService;

import Encryption.EncryptionData;
import velox.co.in.siem.model.Dashboard;
import velox.co.in.siem.model.DynamicChart;
import velox.co.in.siem.model.login_scanplus;
import velox.co.in.siem.model.mail_config;
import velox.co.in.siem.service.AdminService;
import velox.co.in.siem.service.DynamicDashboardService;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.google.gson.Gson;

@Controller
@RequestMapping("/admin")
public class AdminController {

	@Autowired
	AdminService service;

//	@Autowired
//	UploadDataService UploadData;
//	@Autowired
//	UploadSourceIPDataService uploadSourceIPDataService;
//	@Autowired
//	TestMailConfigService testmailservice;

	@Autowired
    private DynamicDashboardService dashboardService;
	
	
	@RequestMapping(value = { "/LoginAudit" })
	public ModelAndView loginaudit() {
		ModelAndView T = new ModelAndView("loginaudit");
		return T;
	}

	@RequestMapping(value = { "/adminuser" })
	public ModelAndView adminhome() {
		ModelAndView m = new ModelAndView("CreateApplicationUser");
		return m;
	}

	@RequestMapping(value = { "/adminapiinteg" })
	public ModelAndView adapiintegeration() {
		ModelAndView m = new ModelAndView("API_Integeration");
		return m;
	}

	@RequestMapping(value = { "/group1" })
	public ModelAndView CreateAssignGroup1() {
		ModelAndView m = new ModelAndView("CreateAssignGroup");
		return m;
	}

	@RequestMapping(value = { "/AssignTo" })
	public ModelAndView AssignTo45() {
		ModelAndView m = new ModelAndView("AssignTogroup");
		return m;
	}

	@RequestMapping(value = { "/FilterRuleMaster" })
	public ModelAndView FilterRuleMaster() {
		ModelAndView m = new ModelAndView("FilterRuleMaster");
		return m;
	}

	@RequestMapping(value = { "/FilterRuleMasterSoar" })
	public ModelAndView FilterRuleMasterSoar() {
		ModelAndView m = new ModelAndView("FilterRuleMasterSoar");
		return m;
	}

	@RequestMapping(value = { "/forwarder" })
	public ModelAndView forwarder() {
		ModelAndView m = new ModelAndView("Forwarder");
		return m;
	}

	@RequestMapping(value = { "/CustomParser" }, method = RequestMethod.GET)
	public String CustomParser(ModelMap model, HttpServletRequest request) {

		// System.out.println("In Create mapping");

		String name = request.getParameter("name");

		model.addAttribute("name", name);

		return "CustomParser";

	}

	@RequestMapping(value = { "/adminaddnode" })
	public ModelAndView addnodehome() {
		ModelAndView m = new ModelAndView("AddNode2");
		return m;
	}

	@RequestMapping(value = { "/adminaddnodeold" })
	public ModelAndView adminaddnodeold() {
		ModelAndView m = new ModelAndView("AddNode");
		return m;
	}

	@RequestMapping(value = { "/Vaintegration" })
	public ModelAndView Vaintegration() {
		ModelAndView m = new ModelAndView("VA");
		return m;
	}

	@RequestMapping(value = { "/webfilter" })
	public ModelAndView webfilter() {
		ModelAndView m = new ModelAndView("webfilter");
		return m;
	}

	@RequestMapping(value = { "/adminconnector" })
	public ModelAndView connectorhome() {
		ModelAndView m = new ModelAndView("connectorhome");
		return m;
	}

	@RequestMapping(value = { "/adminviewuser" })
	public ModelAndView adminview(ModelMap model, HttpServletRequest request, HttpServletResponse response) {

		ModelAndView m = new ModelAndView("ViewApplicationUser");

		return m;
	}

	@RequestMapping(value = { "/FilterPieChart" })
	public ModelAndView adminDashboard(ModelMap model, HttpServletRequest request, HttpServletResponse response) {

		ModelAndView m = new ModelAndView("FilterPiechart");

		return m;
	}

	@RequestMapping(value = { "/getDeviceIP" }, method = RequestMethod.POST)
	public JSONArray viewDevice(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		PrintWriter out = null;

		JSONArray command1 = null;

		try {

			String branchName1 = request.getParameter("branchname");
			// //System.out.println("The Branch :- " + branchName1 + " ###" + branchName1);
			out = response.getWriter();
			command1 = service.getDeviceIP();
			// //System.out.println("Command Listing: " + command1);
			out.print(command1);

		} catch (Exception e) {
			// System.out.println("Exception in AddDCommandController CommandthreateSuccess
			// method: " + e);
		} finally {
			out.close();
		}
		// }

		return null;

	}

	@RequestMapping(value = { "/getActionEventSource" }, method = RequestMethod.POST)
	public JSONArray viewActionEventSource(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		PrintWriter out = null;

		JSONArray command1 = null;

		try {

			String actionType = request.getParameter("actionType");
			// //System.out.println("Action Type IS :- " + actionType);

			out = response.getWriter();
			command1 = service.getActionEventSource(actionType);
			// //System.out.println("Command Listing: " + command1);
			out.print(command1);

		} catch (Exception e) {
			// System.out.println("Exception in AddDCommandController CommandthreateSuccess
			// method: " + e);
		} finally {
			out.close();
		}
		// }

		return null;

	}

//	@RequestMapping(value = { "/adminaddrule" })
//	public ModelAndView adminaddrule(ModelMap model, HttpServletRequest request, HttpServletResponse response) {
//
//		ModelAndView m = new ModelAndView("AddRule");
//
//		return m;
//	}
	@RequestMapping(value = { "/adminaddrule" })
	public ModelAndView adminaddrule(ModelMap model, HttpServletRequest request, HttpServletResponse response) {

		ModelAndView m = new ModelAndView("AddRule3");

		return m;
	}

	@RequestMapping(value = { "/adminaddGroup" })
	public ModelAndView adminaddGroup(ModelMap model, HttpServletRequest request, HttpServletResponse response) {

		ModelAndView m = new ModelAndView("AddGroup");

		return m;
	}

	@RequestMapping(value = { "/QueryBuilder" })
	public ModelAndView QueryBuilder(ModelMap model, HttpServletRequest request, HttpServletResponse response) {

		ModelAndView m = new ModelAndView("QueryBuilder");

		return m;
	}

	@RequestMapping(value = { "/AddConnector" })
	public ModelAndView addConnector() {
		ModelAndView m = new ModelAndView("AddConnector");
		return m;
	}

	@RequestMapping(value = { "/adminaddGroupTest" })
	public ModelAndView adminaddGroupTest(ModelMap model, HttpServletRequest request, HttpServletResponse response) {

		ModelAndView m = new ModelAndView("jQueryBulider");

		return m;
	}

	@RequestMapping(value = { "/adminaddaction" })
	public ModelAndView adminaddaction(ModelMap model, HttpServletRequest request, HttpServletResponse response) {

		ModelAndView m = new ModelAndView("allaction");

		return m;
	}

	@RequestMapping(value = { "/adminaddaction1" })
	public ModelAndView adminaddaction1(ModelMap model, HttpServletRequest request, HttpServletResponse response) {

		ModelAndView m = new ModelAndView("addaction");

		return m;
	}

	@RequestMapping(value = { "/adminviewnode" })
	public ModelAndView adminviewnode(ModelMap model, HttpServletRequest request, HttpServletResponse response) {

		ModelAndView m = new ModelAndView("ViewNode");

		return m;
	}

	@RequestMapping(value = { "/AddLogSource" })
	public ModelAndView AddLogSourceS(ModelMap model, HttpServletRequest request, HttpServletResponse response) {

		ModelAndView m = new ModelAndView("AddLogSource");

		return m;
	}

	@RequestMapping(value = { "/adminviewrule" })
	public ModelAndView adminviewrule(ModelMap model, HttpServletRequest request, HttpServletResponse response) {

		ModelAndView m = new ModelAndView("ViewRule");

		return m;
	}

	@RequestMapping(value = { "/adminviewruledesc" })
	public ModelAndView adminviewruledesc(ModelMap model, HttpServletRequest request, HttpServletResponse response) {

		ModelAndView m = new ModelAndView("viewruledescription");

		return m;
	}

	@RequestMapping(value = { "/adminalertconfig" })
	public ModelAndView adminalertconfig(ModelMap model, HttpServletRequest request, HttpServletResponse response) {

		ModelAndView m = new ModelAndView("AlertConfig");

		return m;
	}

	@RequestMapping(value = { "/adminmailconfig" })
	public ModelAndView adminmailconfig(ModelMap model, HttpServletRequest request, HttpServletResponse response) {

		ModelAndView m = new ModelAndView("MailConfiguration1");

		return m;
	}

	@RequestMapping(value = { "/adminsmsconfig" })
	public ModelAndView adminsmsconfig(ModelMap model, HttpServletRequest request, HttpServletResponse response) {

		ModelAndView m = new ModelAndView("adminsmsconfig");

		return m;
	}

	@RequestMapping(value = { "/adminaddbranch" })
	public ModelAndView adminaddbranch(ModelMap model, HttpServletRequest request, HttpServletResponse response) {

		ModelAndView m = new ModelAndView("AddBranch");

		return m;
	}

	@RequestMapping(value = { "/adminviewnbulkupload" })
	public ModelAndView adminviewupload(ModelMap model, HttpServletRequest request, HttpServletResponse response) {

		ModelAndView m = new ModelAndView("UploadDeviceData");

		return m;
	}

	@RequestMapping(value = { "/adminSourceIpBulkupload" })
	public ModelAndView adminSourceIpBulkupload(ModelMap model, HttpServletRequest request,
			HttpServletResponse response) {

		ModelAndView m = new ModelAndView("UploadSourceIpData");

		return m;
	}

	@RequestMapping(value = { "/adminviewSourceIP" })
	public ModelAndView adminviewSourceIP(ModelMap model, HttpServletRequest request, HttpServletResponse response) {

		ModelAndView m = new ModelAndView("ViewSourceIP");

		return m;
	}

	@RequestMapping(value = { "/AdAuthentication" })
	public ModelAndView AdAuthentication(ModelMap model, HttpServletRequest request, HttpServletResponse response) {

		ModelAndView m = new ModelAndView("AdAuthentication");

		return m;
	}

//	@RequestMapping(value = { "/adminviewnbulkuploadmitrerule" })
//	public ModelAndView adminviewnbulkuploadmitrerule(ModelMap model, HttpServletRequest request, HttpServletResponse response) {
//
//		ModelAndView m = new ModelAndView("UploadMitreRule");
//
//		return m;
//	}

	@RequestMapping(value = { "/device_details1" }, method = RequestMethod.POST)
	public JSONArray viewNodeList(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		// //System.out.println("Inside the getdevice data1 ...!!!");
		PrintWriter out = null;

		JSONArray command1 = null;

		try {
			out = response.getWriter();
			command1 = service.viewNodeList();

			// System.out.println("Command Listing: " + command1);
			out.print(command1);

		} catch (Exception e) {
			// System.out.println("Exception in AddDCommandController CommandthreateSuccess
			// method: " + e);
		} finally {
			out.close();
		}
		// }

		return null;

	}

	@RequestMapping(value = { "/filter" }, method = RequestMethod.POST)
	public JSONArray Filter8(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		// //System.out.println("Inside the Filter8 data1 ...!!!");
		PrintWriter out = null;
		JSONArray command1 = null;
		String syslog = request.getParameter("Syslog");
		// System.out.println("syslog== " + syslog);
		try {
			out = response.getWriter();
			command1 = service.Filter8(syslog);

			// System.out.println("Command Listing: " + command1);
			out.print(command1);

		} catch (Exception e) {
			// System.out.println("Exception in Filter8 : " + e);
		} finally {
			out.close();
		}
		// }

		return null;

	}

	@RequestMapping(value = { "/viewBlacklistedIP" }, method = RequestMethod.POST)
	public JSONArray viewBlacklistedIP(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		// System.out.println("Inside the viewBlacklistedIP ...!!!");
		PrintWriter out = null;
		JSONArray command1 = null;
		try {
			out = response.getWriter();
			command1 = service.viewBlacklistedIP();
			out.print(command1);
		} catch (Exception e) {
			// System.out.println("Exception in viewBlacklistedIP method: " + e);
		} finally {
			out.close();
		}
		return null;
	}

	@RequestMapping(value = { "/allrulelisting" }, method = RequestMethod.POST)
	public JSONArray viewRuleList(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		// //System.out.println("Inside the getdevice data1 ...!!!");
		PrintWriter out = null;

		JSONArray command1 = null;

		try {
			out = response.getWriter();
			command1 = service.viewRuleList();

			// //System.out.println("Command Listing: "+command1);
			out.print(command1);

		} catch (Exception e) {
			// System.out.println("Exception in AddDCommandController CommandthreateSuccess
			// method: " + e);
		} finally {
			out.close();
		}
		// }

		return null;

	}

	@RequestMapping(value = { "/adminviewuserlisting" }, method = RequestMethod.POST)
	public JSONArray viewUserList(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		// //System.out.println("Inside the getdevice data1 ...!!!");
		PrintWriter out = null;
		JSONArray command1 = null;

		try {
			out = response.getWriter();
			command1 = service.viewUserList();

			// //System.out.println("Command Listing: "+command1);
			out.print(command1);

		} catch (Exception e) {
			// System.out.println("Exception in AddDCommandController CommandthreateSuccess
			// method: " + e);
		} finally {
			out.close();
		}
		// }

		return null;

	}

	@RequestMapping(value = { "/viewRuleDetails" }, method = RequestMethod.POST)
	public JSONArray vieweeditruleList(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		// //System.out.println("Inside the getdevice data1 ...!!!");
		PrintWriter out = null;

		JSONArray command1 = null;
		String rulename = request.getParameter("rulename");
		// System.out.println("rulename " + rulename);
		try {
			out = response.getWriter();
			command1 = service.editrule(rulename);

			// //System.out.println("Command Listing: "+command1);
			out.print(command1);

		} catch (Exception e) {
			// System.out.println("Exception in AddDCommandController CommandthreateSuccess
			// method: " + e);
		} finally {
			out.close();
		}
		// }

		return null;

	}

	@RequestMapping(value = { "/branchDetails" }, method = RequestMethod.POST)
	public JSONArray viewBranchList(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		// //System.out.println("Inside the getdevice data1 ...!!!");
		PrintWriter out = null;

		JSONArray command1 = null;

		try {
			out = response.getWriter();
			command1 = service.viewBranchList();

			// //System.out.println("Command Listing: " + command1);
			out.print(command1);

		} catch (Exception e) {
			// System.out.println("Exception in AddDCommandController CommandthreateSuccess
			// method: " + e);
		} finally {
			out.close();
		}
		// }

		return null;

	}

	@RequestMapping(value = { "/addNewUser" }, method = RequestMethod.POST)
	public void addNewUser(HttpServletRequest request, HttpServletResponse response) throws IOException {

		PrintWriter out = null;
		try {
			out = response.getWriter();
			System.out.println("inside add new user java");
			HttpSession session = request.getSession(true);
			String loginUsername = null;
			loginUsername = session.getAttribute("username").toString();
			String username = request.getParameter("username");
			String password = request.getParameter("password");
			String cpassword = request.getParameter("cpassword");
			String type = request.getParameter("type");
			String firstname = request.getParameter("firstname");
			String lastname = request.getParameter("lastname");
			String email = request.getParameter("email");
			String contact = request.getParameter("contact");
			String userrights = request.getParameter("userrights");
			String BranchName = request.getParameter("BranchName");
			String rght_click = request.getParameter("rght_click");
			String customerName = "SIEM";
			String lockStatus = "False";
			int logiAttempt = 0;
			String parameter = "NA";
			BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();
			String p1 = passwordEncoder.encode(password);
			String encPass = EncryptionData.symmetricEncrypt(password);

			// System.out.println("branchname :::"+BranchName);
			// System.out.println("User
			// detaisl:"+username+password+cpassword+type+firstname+lastname+email+contact+encPass);

			String result = service.SaveUser1(loginUsername, username, encPass, cpassword, type, firstname, lastname,
					email, contact, customerName, lockStatus, logiAttempt, parameter, userrights, BranchName,
					rght_click, p1);
			out.print(result);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/Add_NewNode" }, method = RequestMethod.POST)
	public void addNewNode(HttpServletRequest request, HttpServletResponse response) throws IOException {

		PrintWriter out = null;
		try {
			out = response.getWriter();
			// System.out.println("inside add new user java");
			HttpSession session = request.getSession(true);
			String username = null;
			username = session.getAttribute("username").toString();

			String deviceip = request.getParameter("deviceip");
			String deviceid = request.getParameter("deviceid");
			String siteaddress = request.getParameter("siteaddress");
			String location = request.getParameter("location");
			String regionname = request.getParameter("regionname");
			String city = request.getParameter("city");
			String deviceid_1 = request.getParameter("deviceid_1");
			String pincode = request.getParameter("pincode");
			String customer = request.getParameter("customer");
			String subcustomer = request.getParameter("subcustomer");
			String criticality = request.getParameter("criticality");
			String asset = request.getParameter("asset");
			String description = request.getParameter("description");
			String value = request.getParameter("value");
			// System.out.println("value=" + value);
			String result = service.SaveNode(username, deviceip, deviceid, siteaddress, location, regionname, city,
					deviceid_1, pincode, customer, subcustomer, criticality, asset, description, value);
			out.print(result);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/Add_SyslogSourceLog" }, method = RequestMethod.POST)
	public void Add_SyslogSourceLog(HttpServletRequest request, HttpServletResponse response) throws IOException {

		PrintWriter out = null;
		try {
			out = response.getWriter();
			// System.out.println("inside Add_SyslogSourceLog java");

			String Syslog_name = request.getParameter("Syslog_name");
			String Syslog_sourceIp = request.getParameter("Syslog_sourceIp");
			String SysLog_port = request.getParameter("SysLog_port");
			String Syslog_Logtype = request.getParameter("Syslog_Logtype");
			String Syslog_SubType = request.getParameter("Syslog_SubType");
			String SysLog_Version = request.getParameter("SysLog_Version");

			String result = service.Add_SyslogSourceLog(Syslog_name, Syslog_sourceIp, SysLog_port, Syslog_Logtype,
					Syslog_SubType, SysLog_Version);
			out.print(result);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/deleteAppUser" }, method = RequestMethod.POST)
	public void deleteAppUser(HttpServletRequest req, HttpServletResponse res) {

		PrintWriter out = null;
		try {
			String userSrno = req.getParameter("userSrno");

			String srno = null;
			String username = null;
			String arr[] = userSrno.split("_");
			srno = arr[1];
			username = arr[0];
			// //System.out.println("srno :- " + srno + "username" + username);
			out = res.getWriter();

			String result = service.DeleteUser(srno, username);
			out.print(result);
		} catch (IOException e) {
			e.printStackTrace();
		} finally {
			out.close();
		}
	}

	@RequestMapping(value = { "/resetPasswordApplicationUser" }, method = RequestMethod.POST)
	public void resetPasswordApplicationUser(HttpServletRequest req, HttpServletResponse res) {

		PrintWriter out = null;
		try {

			String usernameUser = req.getParameter("usernameUser");

			String passwordUser = req.getParameter("passwordUser");

			String confirmPasswordUser = req.getParameter("confirmPasswordUser");

			String encPass = EncryptionData.symmetricEncrypt(passwordUser);
			BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();
			String p1 = passwordEncoder.encode(passwordUser);
			out = res.getWriter();

			String result = service.resetPasswordApplicationUser(usernameUser, encPass, p1);
			out.print(result);
		} catch (IOException e) {
			e.printStackTrace();
		} finally {
			out.close();
		}
	}

	@RequestMapping(value = { "/updateEditUserApplicationUser" }, method = RequestMethod.POST)
	public void updateEditUserApplicationUser(HttpServletRequest req, HttpServletResponse res) {

		PrintWriter out = null;
		try {

			String usernameEditUser = req.getParameter("usernameEditUser");
			String branch_names = req.getParameter("branch_names");
			String contactEditUser = req.getParameter("contactEditUser");

			String emailEditUser = req.getParameter("emailEditUser");
			String firstNameEditUser = req.getParameter("firstNameEditUser");
			String lastNameEditUser = req.getParameter("lastNameEditUser");
			out = res.getWriter();

			String result = service.updateEditUserApplicationUser(usernameEditUser, branch_names, contactEditUser,
					emailEditUser, firstNameEditUser, lastNameEditUser);
			out.print(result);
		} catch (IOException e) {
			e.printStackTrace();
		} finally {
			out.close();
		}
	}

	@RequestMapping(value = { "/updateEditFilterIP" }, method = RequestMethod.POST)
	public void updateEditFilterIP(HttpServletRequest req, HttpServletResponse res) {

		PrintWriter out = null;
		try {

			String srnoEdit = req.getParameter("srnoEdit");

			String eventSrcEdit = req.getParameter("eventSrcEdit");

			String custIpEdit = req.getParameter("custIpEdit");

			out = res.getWriter();

			String result = service.updateEditFilterIP(srnoEdit, eventSrcEdit, custIpEdit);
			out.print(result);
		} catch (IOException e) {
			e.printStackTrace();
		} finally {
			out.close();
		}
	}

	@RequestMapping(value = { "/delete_device" }, method = RequestMethod.POST)
	public void delete_device(HttpServletRequest req, HttpServletResponse res) {

		PrintWriter out = null;
		try {
			String device_ip = req.getParameter("device_ip");

			// System.out.println("srno :- " + device_ip);
			out = res.getWriter();

			String result = service.Deletedevice(device_ip);
			out.print(result);
		} catch (IOException e) {
			e.printStackTrace();
		} finally {
			out.close();
		}
	}

	@RequestMapping(value = { "/deleteRule" }, method = RequestMethod.POST)
	public void deleteRule(HttpServletRequest req, HttpServletResponse res) {

		PrintWriter out = null;
		try {
			String rule_name = req.getParameter("rulename");
			// System.out.println("rule_name :- " + rule_name);

			out = res.getWriter();

			String result = service.DeleteRule(rule_name);
			out.print(result);
		} catch (IOException e) {
			e.printStackTrace();
		} finally {
			out.close();
		}
	}

	@RequestMapping(value = { "/edit_device_details" }, method = RequestMethod.POST)
	public void EditDevice(HttpServletRequest req, HttpServletResponse res) {

		PrintWriter out = null;
		try {

			String deviceip_edit = req.getParameter("deviceip_edit");
			String deviceid_edit = req.getParameter("deviceid_edit");
			String location_edit = req.getParameter("location_edit");
			String regionname_edit = req.getParameter("regionname_edit");
			String city_edit = req.getParameter("city_edit");
			String pincode_edit = req.getParameter("pincode_edit");
			String customer_edit = req.getParameter("customer_edit");
			String subcustomer_edit = req.getParameter("subcustomer_edit");

			// System.out.println("devicetype:" + deviceid_edit);
			deviceid_edit = deviceid_edit.replaceAll("'", "");
			regionname_edit = regionname_edit.replaceAll("'", "");
			out = res.getWriter();

			String result = service.updateEditdevice(deviceip_edit, deviceid_edit, location_edit, regionname_edit,
					city_edit, pincode_edit, customer_edit, subcustomer_edit);
			out.print(result);
		} catch (IOException e) {
			e.printStackTrace();
		} finally {
			out.close();
		}
	}

	private static final int BUFFER_SIZE = 4096;

	/**
	 * Path of the file to be downloaded, relative to application's directory
	 */

	private String filePath = "C:\\VeloxData\\Total_Failed.xlsx";

	/**
	 * Method for handling file download request from client
	 */

	@RequestMapping(value = { "/download" }, method = RequestMethod.GET)
	public String doDownload(HttpServletRequest request, HttpServletResponse response) {

		// get absolute path of the application

		try {
			ServletContext context = request.getServletContext();
			// String appPath = context.getRealPath("");
			// //System.out.println("appPath = " + appPath);

			// construct the complete absolute path of the file
			String fullPath = filePath;
			File downloadFile = new File(fullPath);
			FileInputStream inputStream = new FileInputStream(downloadFile);

			// get MIME type of the file
			String mimeType = context.getMimeType(fullPath);
			if (mimeType == null) {
				// set to binary type if MIME mapping not found
				mimeType = "application/octet-stream";
			}
			// //System.out.println("MIME type: " + mimeType);

			// set content attributes for the response
			response.setContentType(mimeType);
			response.setContentLength((int) downloadFile.length());

			// set headers for the response
			String headerKey = "Content-Disposition";
			String headerValue = String.format("attachment; filename=\"%s\"", downloadFile.getName());
			response.setHeader(headerKey, headerValue);

			// get output stream of the response
			OutputStream outStream = response.getOutputStream();

			byte[] buffer = new byte[BUFFER_SIZE];
			int bytesRead = -1;

			// write bytes read from the input stream into the output stream
			while ((bytesRead = inputStream.read(buffer)) != -1) {
				outStream.write(buffer, 0, bytesRead);
			}

			inputStream.close();
			outStream.close();
		} catch (Exception e) {
			e.printStackTrace();
		}

		return "BulkUploadSuccess";

	}

	@RequestMapping(value = { "/addBranch" }, method = RequestMethod.POST)
	public void addbranches(HttpServletRequest request, HttpServletResponse response) throws IOException {

		PrintWriter out = null;
		try {
			out = response.getWriter();
			// System.out.println("inside add new user java");
			HttpSession session = request.getSession(true);
			String loginUsername = null;
			loginUsername = session.getAttribute("username").toString();
			String branch = request.getParameter("branch");

			String result = service.Savebranch1(loginUsername, branch);
			out.print(result);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/adminsetnotification" })
	public ModelAndView adminsetnotification(ModelMap model, HttpServletRequest request, HttpServletResponse response) {

		ModelAndView m = new ModelAndView("setnotification");

		return m;
	}

	@RequestMapping(value = { "/customFilterDashboard" })
	public ModelAndView customFilterDashboard(ModelMap model, HttpServletRequest request,
			HttpServletResponse response) {

		ModelAndView m = new ModelAndView("customFilterDashboard");
//		return m;
		return m;
	}

//	@RequestMapping(value = { "/customFilterDashboard" })
//	public ModelAndView customFilterDashboard(ModelMap model, HttpServletRequest request,
//			HttpServletResponse response) {
//
//		ModelAndView m = new ModelAndView("customFilterDashboardnew");
//
//		return m;
//	}

	@RequestMapping(value = { "/playbookTreedashboard" })
	public ModelAndView playbookTreedashboard(ModelMap model, HttpServletRequest request,
			HttpServletResponse response) {

		ModelAndView m = new ModelAndView("playbookTree");

		return m;
	}

//	@RequestMapping(value = { "/all_eventDashboard" })
//	public ModelAndView all_eventDashboard(ModelMap model, HttpServletRequest request, HttpServletResponse response) {
//
//		ModelAndView m = new ModelAndView("NewFiledemo");
//
//		return m;
//	}

	@RequestMapping(value = { "/all_eventDashboard" })
	public ModelAndView all_eventDashboard(ModelMap model, HttpServletRequest request, HttpServletResponse response) {

		ModelAndView m = new ModelAndView("AllRawEvent");

		return m;
	}

	@RequestMapping(value = { "/all_eventDashboard1" })
	public ModelAndView all_eventDashboard1(ModelMap model, HttpServletRequest request, HttpServletResponse response) {

		ModelAndView m = new ModelAndView("Actionalert");

		return m;
	}

	@RequestMapping(value = { "/all_eventDashboardData" })
	public ModelAndView all_eventDashboardData(ModelMap model, HttpServletRequest request,
			HttpServletResponse response) {

		ModelAndView m = new ModelAndView("AlertListing");

		return m;
	}

	@RequestMapping(value = { "/adminaddfilter" })
	public ModelAndView adminaddfilter(ModelMap model, HttpServletRequest request, HttpServletResponse response) {

		ModelAndView m = new ModelAndView("addfilter");

		return m;
	}

	@RequestMapping(value = { "/adminsetTicket" })
	public ModelAndView adminsetTicket(ModelMap model, HttpServletRequest request, HttpServletResponse response) {

		ModelAndView m = new ModelAndView("setTicketaction");

		return m;
	}

	@RequestMapping(value = { "/adminsetdashboard" })
	public ModelAndView adminsetdashboard(ModelMap model, HttpServletRequest request, HttpServletResponse response) {

		ModelAndView m = new ModelAndView("setdashboardparameter");

		return m;
	}

	@RequestMapping(value = { "/LPie_level" })
	public ModelAndView LPie_leveldashboard(ModelMap model, HttpServletRequest request, HttpServletResponse response) {

		ModelAndView m = new ModelAndView("lpie_level");

		return m;
	}

	@RequestMapping(value = { "/adminsetscanning" })
	public ModelAndView adminsetscanning(ModelMap model, HttpServletRequest request, HttpServletResponse response) {

		ModelAndView m = new ModelAndView("setScanning");

		return m;
	}

	@RequestMapping(value = { "delete_branch" }, method = RequestMethod.POST)
	public void deleteBranch(HttpServletRequest req, HttpServletResponse res) {

		PrintWriter out = null;
		try {
			String userSrno = req.getParameter("srno");
			// System.out.println(userSrno);
			out = res.getWriter();

			String result = service.DeleteBranch(userSrno);
			out.print(result);
		} catch (IOException e) {
			e.printStackTrace();
		} finally {
			out.close();
		}
	}

	@RequestMapping(value = { "/edit_Branch_details" }, method = RequestMethod.POST)
	public void EditBranch(HttpServletRequest req, HttpServletResponse res) {

		PrintWriter out = null;
		try {

			String branchUpdate = req.getParameter("branchUpdate");
			String sr_no = req.getParameter("sr_no");

			out = res.getWriter();

			String result = service.updateBranch(branchUpdate, sr_no);
			out.print(result);
		} catch (IOException e) {
			e.printStackTrace();
		} finally {
			out.close();
		}
	}

	@RequestMapping(value = { "/getBranchForAlertConfig" }, method = RequestMethod.POST)
	public JSONArray viewBranch(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		PrintWriter out = null;

		JSONArray command1 = null;

		try {
			out = response.getWriter();
			command1 = service.getbranchforalertconfig();
			// System.out.println("Command Listing: " + command1);
			out.print(command1);

		} catch (Exception e) {
			// System.out.println("Exception in AddDCommandController CommandthreateSuccess
			// method: " + e);
		} finally {
			out.close();
		}
		// }

		return null;

	}

	@RequestMapping(value = { "/insertalertconfig" }, method = RequestMethod.POST)
	public void addalertconfig(HttpServletRequest request, HttpServletResponse response) throws IOException {

		PrintWriter out = null;
		try {
			out = response.getWriter();

			HttpSession session = request.getSession(true);
			String username = null;
			username = session.getAttribute("username").toString();

			String cname = request.getParameter("cname");
			String branchname1 = request.getParameter("branchname1");
			String esc_mail = request.getParameter("esc_mail");
			String func2 = request.getParameter("func2");
			String esc_mailcc = request.getParameter("esc_mailcc");
			String mailActive = request.getParameter("mailActive");
			String smsActive = request.getParameter("smsActive");
			String time = request.getParameter("time");

			String result = service.Savealertconfig(cname, branchname1, esc_mail, func2, esc_mailcc, mailActive,
					smsActive, time);
			out.print(result);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/insertmailconfig" }, method = RequestMethod.POST)
	public void addmailconfig(HttpServletRequest request, HttpServletResponse response) throws IOException {

		PrintWriter out = null;
		try {
			out = response.getWriter();

			HttpSession session = request.getSession(true);
			String username = null;
			username = session.getAttribute("username").toString();

			String hostname = request.getParameter("hostname");
			String authentication = request.getParameter("authentication");
			String port = request.getParameter("port");
			String mailid = request.getParameter("mailid");
			String senderid = request.getParameter("senderid");

			String pass = request.getParameter("pass");

			String result = service.Savemailconfig(hostname, authentication, port, mailid, senderid, pass);
			out.print(result);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

//	@RequestMapping(value = { "/testmailconfig" }, method = RequestMethod.POST)
//	public String testmailConfig(ModelMap model, HttpServletRequest request, HttpServletResponse response) {
//		PrintWriter out = null;
//		String hostname = request.getParameter("hostname");
//
//		String authentication = request.getParameter("authentication");
//		String port = request.getParameter("port");
//		String mailid = request.getParameter("mailid");
//		String Senderid = request.getParameter("senderid");
//		String pass = request.getParameter("pass");
//		String usermail = request.getParameter("tomail");
//		// System.out.println("hostname in testmailconfig: " + hostname);
//		// System.out.println("usermail in testmailconfig: " + usermail);
//		String res = testmailservice.sendtestparamService(hostname, authentication, port, mailid, Senderid, pass,
//				usermail);
//		try {
//			out = response.getWriter();
//			if (res.equalsIgnoreCase("success")) {
//				out.print("success");
//			} else if (res.equalsIgnoreCase("fail")) {
//				out.print("fail");
//			}
//			mail_config mailconf = new mail_config();
//			model.addAttribute("adminmailconfig", mailconf);
//
//		} catch (Exception e) {
//			// System.out.println("Exception in MAil config test controller: " + e);
//		} finally {
//			out.close();
//		}
//		return "MailConfiguration1";
//	}

	@RequestMapping(value = { "/lisitngmailconfig" }, method = RequestMethod.POST)
	public JSONArray viewmailconfig(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		PrintWriter out = null;

		JSONArray command1 = null;

		try {
			out = response.getWriter();
			command1 = service.listingmailconfig();
			// //System.out.println("Command Listing: " + command1);
			out.print(command1);

		} catch (Exception e) {
			// System.out.println("Exception in AddDCommandController CommandthreateSuccess
			// method: " + e);
		} finally {
			out.close();
		}
		// }

		return null;

	}

	@RequestMapping(value = { "/lisitngsetparameterdashbord" }, method = RequestMethod.POST)
	public JSONArray viewsetparameterdashboard(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		PrintWriter out = null;

		JSONArray command1 = null;

		try {
			out = response.getWriter();
			command1 = service.listingsetparameterdashboard();
			// //System.out.println("Command Listing: " + command1);
			out.print(command1);

		} catch (Exception e) {
			// System.out.println("Exception in AddDCommandController CommandthreateSuccess
			// method: " + e);
		} finally {
			out.close();
		}
		// }

		return null;

	}

	@RequestMapping(value = { "/lisitngsetL_pieparameterdashbord" }, method = RequestMethod.POST)
	public JSONArray lisitngsetLpieparameterdashbord(ModelMap model, HttpServletRequest request,
			HttpServletResponse response, HttpSession session) {

		PrintWriter out = null;

		JSONArray command1 = null;

		try {
			out = response.getWriter();
			command1 = service.lisitngsetLpieparameterdashbord();
			// //System.out.println("Command Listing: " + command1);
			out.print(command1);

		} catch (Exception e) {
			// System.out.println("Exception in lisitngsetLpieparameterdashbord method: " +
			// e);
		} finally {
			out.close();
		}
		// }

		return null;

	}

	@RequestMapping(value = { "/Managescope" }, method = RequestMethod.POST)
	public void managescope(ModelMap model, HttpServletRequest request, HttpServletResponse response) {
		// //System.out.println("Inside deleteUser method");
		/*
		 * String srno = request.getParameter("id");
		 */
		String username = request.getParameter("username");

		PrintWriter out = null;
		try {
			out = response.getWriter();
			String result = service.manageUserService(username);
			// //System.out.println("Result value: " + result);
			out.print(result);
		} catch (Exception e) {
			// System.out.println("Exception in ApplicationUserController saveNewuser
			// method: " + e);
		}

	}

	@RequestMapping(value = { "/updateManagescope" }, method = RequestMethod.POST)
	public void updateManageScope(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		// //System.out.println("Inside updateUserSave method");

		String username = request.getParameter("username");
		String userrights = request.getParameter("userrights");
		String rght_click = request.getParameter("rght_click");

		// //System.out.println("username" + username);
		// //System.out.println("username" + userrights);
		// //System.out.println("username" + rght_click);

		PrintWriter out = null;
		try {
			out = response.getWriter();
			String result = service.saveUpdateManageScopeService(username, userrights, rght_click);
			// //System.out.println("Result value: " + result);
			out.print(result);
		} catch (Exception e) {
			// System.out.println("Exception in ApplicationUserController saveNewuser
			// method: " + e);
			e.printStackTrace();
		}

	}

	@RequestMapping(value = { "/addnotification" }, method = RequestMethod.POST)
	public void addnotification(HttpServletRequest request, HttpServletResponse response) throws IOException {

		PrintWriter out = null;
		try {
			out = response.getWriter();
			// //System.out.println("inside add new user java");
			HttpSession session = request.getSession(true);
			String loginUsername = null;
			loginUsername = session.getAttribute("username").toString();
			String action = request.getParameter("action");
			String SeverityName = request.getParameter("SeverityName");

			String result = service.Savenotification1(loginUsername, action, SeverityName);
			out.print(result);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/notificationDetails" }, method = RequestMethod.POST)
	public JSONArray viewnotificationList(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		// //System.out.println("Inside the getdevice data1 ...!!!");
		PrintWriter out = null;

		JSONArray command1 = null;

		try {
			out = response.getWriter();
			command1 = service.viewnotificationList();

			// //System.out.println("Command Listing: " + command1);
			out.print(command1);

		} catch (Exception e) {
			// System.out.println("Exception in AddDCommandController CommandthreateSuccess
			// method: " + e);
		} finally {
			out.close();
		}
		// }

		return null;

	}

	@RequestMapping(value = { "/updatesetnotification" }, method = RequestMethod.POST)
	public void uupdatesetnotification(HttpServletRequest req, HttpServletResponse res) {

		PrintWriter out = null;
		try {

			String actionEdit = req.getParameter("actionEdit");

			String severity_typeedit = req.getParameter("severity_typeedit");

			// //System.out.println("Dataa details:"+ severity_typeedit);
			out = res.getWriter();

			String result = service.updatesetnotification(actionEdit, severity_typeedit);
			out.print(result);
		} catch (IOException e) {
			e.printStackTrace();
		} finally {
			out.close();
		}
	}

	@RequestMapping(value = { "/addticketaction" }, method = RequestMethod.POST)
	public void addticketaction(HttpServletRequest request, HttpServletResponse response) throws IOException {

		PrintWriter out = null;
		try {
			out = response.getWriter();
			// //System.out.println("inside add new user java");
			HttpSession session = request.getSession(true);
			String loginUsername = null;
			loginUsername = session.getAttribute("username").toString();
			String action = request.getParameter("action");
			// String SeverityName = request.getParameter("SeverityName");

			String result = service.Saveactionticket1(loginUsername, action);
			out.print(result);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/ticketaticonDetails" }, method = RequestMethod.POST)
	public JSONArray viewactionticketList(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		// //System.out.println("Inside the getdevice data1 ...!!!");
		PrintWriter out = null;

		JSONArray command1 = null;

		try {
			out = response.getWriter();
			command1 = service.viewactionticketList();

			// //System.out.println("Command Listing: " + command1);
			out.print(command1);

		} catch (Exception e) {
			// System.out.println("Exception in AddDCommandController CommandthreateSuccess
			// method: " + e);
		} finally {
			out.close();
		}
		// }

		return null;

	}

	@RequestMapping(value = { "/updatesetactionticket" }, method = RequestMethod.POST)
	public void uupdatesetactionticket(HttpServletRequest req, HttpServletResponse res) {

		PrintWriter out = null;
		try {

			String actionEdit = req.getParameter("actionEdit");

			String sr = req.getParameter("sr_noedit");

			// //System.out.println("Dataa details:"+ actionEdit+"sr"+sr);
			out = res.getWriter();

			String result = service.updatsetactionticket1(actionEdit, sr);
			out.print(result);
		} catch (IOException e) {
			e.printStackTrace();
		} finally {
			out.close();
		}
	}

	@RequestMapping(value = { "/addrule" }, method = RequestMethod.POST)
	public void addRule(HttpServletRequest request, HttpServletResponse response) throws IOException {

		PrintWriter out = null;
		try {
			out = response.getWriter();
			// System.out.println("inside add new user java");
			HttpSession session = request.getSession(true);
			String username = null;
			username = session.getAttribute("username").toString();

			String rulename = request.getParameter("rulename");
			String setsource = request.getParameter("setsource");
			String setsevierity = request.getParameter("setsevierity");
			String rulemsg = request.getParameter("token");
			String ruleaction = request.getParameter("ruleaction");
			String action1 = request.getParameter("action1");
			String source_ip = request.getParameter("source_ip");
			String destination_ip = request.getParameter("destination_ip");
			String source_port = request.getParameter("source_port");
			String destination_port = request.getParameter("destination_port");
			String type = request.getParameter("type");
			String count = request.getParameter("count");
			String merg = request.getParameter("merg");
			String timepicker = request.getParameter("timepicker");
			String actionName = request.getParameter("actionName");

			// //System.out.println("timepicker" + timepicker);
			// //System.out.println("type" + type);
			// //System.out.println("source_ip" + source_ip);
			// //System.out.println("ruleaction" + ruleaction);
			// //System.out.println("rulename" + rulename);
			// //System.out.println("merg" + merg);
			// //System.out.println("destination_port" + destination_port);
			String result = service.Saverule(rulename, setsource, setsevierity, rulemsg, ruleaction, action1, source_ip,
					destination_ip, source_port, destination_port, type, count, merg, timepicker, actionName);
			out.print(result);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/addrule1" }, method = RequestMethod.POST)
	public void addRule1(HttpServletRequest request, HttpServletResponse response) throws IOException {

		PrintWriter out = null;
		try {
			out = response.getWriter();
			// //System.out.println("inside add new user java");
			HttpSession session = request.getSession(true);
			String username = null;
			username = session.getAttribute("username").toString();

			String rulename = request.getParameter("rulename");
			String setsource = request.getParameter("setsource");
			String eventtype = request.getParameter("eventtype");
			String hrs = request.getParameter("hrs");
			String minutes = request.getParameter("minutes");
			String action1 = request.getParameter("action1");
			String source_ip = request.getParameter("source_ip");
			String destination_ip = request.getParameter("destination_ip");
			String source_port = request.getParameter("source_port");
			String destination_port = request.getParameter("destination_port");
			String event_flow = request.getParameter("event_flow");
			String count = request.getParameter("count");
			String timepickerfrom = request.getParameter("timepickerfrom");
			String timepickerto = request.getParameter("timepickerto");
			String actionName = request.getParameter("actionName");

			// //System.out.println("timepickerfrom" + timepickerfrom);
//			//System.out.println("eventtype" + eventtype);
//			//System.out.println("source_ip" + source_ip);
//			//System.out.println("source_port" + source_port);
//			//System.out.println("event_flow" + event_flow);
//			//System.out.println("rulename" + rulename);
//			//System.out.println("timepickerfrom" + timepickerfrom);
//			//System.out.println("timepickerto" + timepickerto);
//			//System.out.println("destination_port" + destination_port);
//			//System.out.println("destination_ip" + destination_ip);
//			//System.out.println("actionName" + actionName);
//			//System.out.println("action1" + action1);
//			//System.out.println("hrs" + hrs);
//			//System.out.println("minutes" + minutes);
//			//System.out.println("setsource" + setsource);
//			//System.out.println("count" + count);
			String result = service.Saverule1(rulename, setsource, eventtype, hrs, minutes, action1, source_ip,
					destination_ip, source_port, destination_port, event_flow, count, timepickerfrom, timepickerto,
					actionName);
			out.print(result);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/addruleupdate" }, method = RequestMethod.POST)
	public void addRuleupdate(HttpServletRequest request, HttpServletResponse response) throws IOException {

		PrintWriter out = null;
		try {
			out = response.getWriter();
			// //System.out.println("inside add new user java");
			HttpSession session = request.getSession(true);
			String username = null;
			username = session.getAttribute("username").toString();

			String rulename = request.getParameter("rulename");
			String setsource = request.getParameter("setsource");
			String eventtype = request.getParameter("eventtype");
			String hrs = request.getParameter("hrs");
			String minutes = request.getParameter("minutes");
			String action1 = request.getParameter("action1");
			String source_ip = request.getParameter("source_ip");
			// String destination_ip = request.getParameter("destination_ip");
			String source_port = request.getParameter("source_port");
			// String destination_port = request.getParameter("destination_port");
			String event_flow = request.getParameter("event_flow");
			String count = request.getParameter("count");
			String timepickerfrom = request.getParameter("timepickerfrom");
			String timepickerto = request.getParameter("timepickerto");
			String actionName = request.getParameter("actionName");

			String result = service.Saveruleupdate(rulename, setsource, eventtype, hrs, minutes, action1, source_ip,
					source_port, event_flow, count, timepickerfrom, timepickerto, actionName);
			out.print(result);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/addfilterupdate" }, method = RequestMethod.POST)
	public void addFilterupdate(HttpServletRequest request, HttpServletResponse response) throws IOException {

		PrintWriter out = null;
		try {
			out = response.getWriter();

			HttpSession session = request.getSession(true);
			String username = null;
			username = session.getAttribute("username").toString();

			String eventsource = request.getParameter("eventsource");

			String custome_source_ip = request.getParameter("custome_source_ip");
			// System.out.println("inside addfilterupdate " + eventsource + " " +
			// custome_source_ip);

			String result = service.addFilterupdate(eventsource, custome_source_ip);
			out.print(result);
			// System.out.println("inside addfilterupdate result " + result);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/AddFilterListing" }, method = RequestMethod.POST)
	public JSONArray addFilterList(HttpServletRequest request, HttpServletResponse response) throws IOException {

		PrintWriter out = null;
		try {
			out = response.getWriter();

			HttpSession session = request.getSession(true);

			JSONArray result = service.addFilterList();
			out.print(result);
			// System.out.println("inside addfilterupdate result " + result);
		} catch (Exception e) {
			e.printStackTrace();
		}
		return null;
	}
//
//	@RequestMapping(value = { "/setparameterdashboard" }, method = RequestMethod.POST)
//	public void setparameterdashboard1(HttpServletRequest request, HttpServletResponse response) throws IOException {
//
//		PrintWriter out = null;
//		try {
//			out = response.getWriter();
//		
//			HttpSession session = request.getSession(true);
//			String username = null;
//		
//			String days = request.getParameter("days");
//			
//			String month = request.getParameter("month");
//
//			String hours = request.getParameter("hours");
//			
//
////			//System.out.println("hours" + hours);
////			//System.out.println("days" + days);
////			//System.out.println("month" +month);
//
//			String result = service.Savesetparameter(days, month, hours);
//			out.print(result);
//		} catch (Exception e) {
//			e.printStackTrace();
//		}
//	}
//	
//	@RequestMapping(value = { "/addrule1" }, method = RequestMethod.POST)
//	public void addRule1(HttpServletRequest request, HttpServletResponse response) throws IOException {
//
//		PrintWriter out = null;
//		try {
//			out = response.getWriter();
//			//System.out.println("inside add new user java");
//			HttpSession session = request.getSession(true);
//			String username = null;
//			username = session.getAttribute("username").toString();
//
//			String rulename = request.getParameter("rulename");
//			String setsource = request.getParameter("setsource");
//			String eventtype = request.getParameter("eventtype");
//			String eventtype1 = request.getParameter("eventtype1");
//			String hrs = request.getParameter("hrs");
//			String minutes = request.getParameter("minutes");
//			String action1 = request.getParameter("action1");
//			String source_ip = request.getParameter("source_ip");
//			String user1 = request.getParameter("username1");
//			String pass1 = request.getParameter("pass1");
//			String user = request.getParameter("username");
//			String pass = request.getParameter("pass");
//			String source_port = request.getParameter("source_port");
//			//String destination_port = request.getParameter("destination_port");
//			String event_flow = request.getParameter("event_flow");
//			String count = request.getParameter("count");
//			String timepickerfrom = request.getParameter("timepickerfrom");
//			String timepickerto = request.getParameter("timepickerto");
//			String actionName = request.getParameter("actionName");
//		String application_name=request.getParameter("application_name");
//
////			//System.out.println("timepickerfrom" + timepickerfrom);
////			//System.out.println("eventtype" + eventtype);
////			//System.out.println("source_ip" + source_ip);
////			//System.out.println("source_port" + source_port);
////		//System.out.println("eventtyp1" + eventtype1);
////			//System.out.println("rulename" + rulename);
//////			//System.out.println("timepickerfrom" + timepickerfrom);
////			//System.out.println("timepickerto" + timepickerto);
////			//System.out.println("username" + user);
////			//System.out.println("pass" + pass);
////			//System.out.println("username1" + user1);
////			//System.out.println("pass1" + pass1);
////			//System.out.println("actionName" + actionName);
////			//System.out.println("action1" + action1);
////			//System.out.println("hrs" + hrs);
////			//System.out.println("minutes" + minutes);
////						//System.out.println("application_name" + application_name);
////			//System.out.println("count" + count);
//			String result = service.Saverule11(rulename, setsource, eventtype, hrs, minutes, action1, source_ip,
//			source_port, eventtype1, count, timepickerfrom, timepickerto, actionName,user,pass,user1,pass1,event_flow,application_name);
//			out.print(result);
//		} catch (Exception e) {
//			e.printStackTrace();
//		}
//	}

	@RequestMapping(value = { "/setparameterdashboard" }, method = RequestMethod.POST)
	public void setparameterdashboard1(HttpServletRequest request, HttpServletResponse response) throws IOException {

		PrintWriter out = null;
		try {
			out = response.getWriter();

			HttpSession session = request.getSession(true);
			String username = null;

			String days = request.getParameter("days");

			String month = request.getParameter("month");

			String hours = request.getParameter("hours");

//			//System.out.println("hours" + hours);
//			//System.out.println("days" + days);
//			//System.out.println("month" +month);

			String result = service.Savesetparameter(days, month, hours);
			out.print(result);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/setleveldashboard" }, method = RequestMethod.POST)
	public void setleveldashboard4(HttpServletRequest request, HttpServletResponse response) throws IOException {

		PrintWriter out = null;
		try {
			out = response.getWriter();

			HttpSession session = request.getSession(true);
			String username = null;

			String L_level = request.getParameter("L_level");

			String Pie_Chart = request.getParameter("Pie_Chart");

//			//System.out.println("hours" + hours);
//			//System.out.println("days" + days);
//			//System.out.println("month" +month);

			String result = service.setleveldashboard4(L_level, Pie_Chart);
			out.print(result);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/sendAction" }, method = RequestMethod.POST)
	public void sendAction(HttpServletRequest request, HttpServletResponse response) throws IOException {

		PrintWriter out = null;
		try {
			out = response.getWriter();
			// System.out.println("inside add new user java");
			HttpSession session = request.getSession(true);
			// System.out.println("Inside Send Action Java !");
			String action_name = request.getParameter("action_name");
			String action_tyrp = request.getParameter("action_tyrp");
			String event_source = request.getParameter("event_source");
			String source_ip = request.getParameter("source_ip");
			String source_port = request.getParameter("source_port");
			String protocol = request.getParameter("protocol");
			String username = request.getParameter("username");
			String password = request.getParameter("password");
			String activitystatus = request.getParameter("activitystatus");
			// System.out.println("The Source IP is :- " + source_ip);
			String result = service.Saveaction(action_name, action_tyrp, event_source, source_ip, source_port, protocol,
					source_ip, username, source_port, password, activitystatus);
			out.print(result);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/sendActionnew" }, method = RequestMethod.POST)
	public void sendActionnew(HttpServletRequest request, HttpServletResponse response) throws IOException {

		PrintWriter out = null;
		try {
			out = response.getWriter();
			// //System.out.println("inside add new user java");
			HttpSession session = request.getSession(true);
			// //System.out.println("Inside Send Action Java !");
			String action_id = request.getParameter("action_id");
			String action_name = request.getParameter("action_name");
			String action_type = request.getParameter("action_type");
			String actionsubtype = request.getParameter("actionsubtype");
			String msg = request.getParameter("msg");
			String param = request.getParameter("param");

			String result = service.Saveaddaction(action_id, action_name, action_type, actionsubtype, msg, param);
			out.print(result);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/RuleTree" }, method = RequestMethod.POST)
	public JSONArray viewruletreeList(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		// //System.out.println("Inside the getdevice data1 ...!!!");
		PrintWriter out = null;

		JSONArray command1 = null;

		try {
			out = response.getWriter();
			command1 = service.viewaRuleTree();

			// //System.out.println("Command Listing: " + command1);
			out.print(command1);

		} catch (Exception e) {
			// System.out.println("Exception in AddDCommandController CommandthreateSuccess
			// method: " + e);
		} finally {
			out.close();
		}
		// }

		return null;

	}

	@RequestMapping(value = { "/onclickInfo" }, method = RequestMethod.POST)
	public String onclickInfo(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		// //System.out.println("onclickInfo Controller !!!");
		String rule = request.getParameter("rule");

		// //System.out.println(type + " : " + data);
		PrintWriter out = null;
		JSONArray array = null;
		try {
			out = response.getWriter();
			array = new JSONArray();
			array = service.getOnClickInfoService(rule);
			// //System.out.println("The Responce in controller :- " + array);
			out.print(array);
		} catch (Exception e) {
			// System.out.println("[ERROR IN INFO CONTROLLER] " + e);
			e.printStackTrace();
		} finally {
			out.close();
		}
		return null;
	}

	@RequestMapping(value = { "/eventdatailslist1" }, method = RequestMethod.POST)
	public String geteventListing1(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		// //System.out.println("Inside the eventdatailslist1 ...!!!");
		PrintWriter out = null;

		JSONArray command1 = null;

		try {
			out = response.getWriter();
			command1 = service.geteventListing1();

			// //System.out.println("Command Listing ofeventdatailslist : " + command1);

			out.print(command1);

		} catch (Exception e) {
			// System.out.println("Exception in AddDCommandController CommandthreateSuccess
			// method: " + e);
		} finally {
			out.close();
		}
		// }

		return null;

	}

	@RequestMapping(value = { "/connectorsList" }, method = RequestMethod.POST)
	public JSONArray connectorsList(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		// System.out.println("Inside the connectorsList ...!!!");
		PrintWriter out = null;
		JSONArray command1 = null;
		try {
			out = response.getWriter();
			command1 = service.connectorsList();
			out.print(command1);
		} catch (Exception e) {
			// System.out.println("Exception in connectorsList method: " + e);
		} finally {
			out.close();
		}
		return null;
	}

	@RequestMapping(value = { "/connectorsListfornode" }, method = RequestMethod.POST)
	public JSONArray connectorsListfornode(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		// System.out.println("Inside the connectorsListfornode ...!!!");
		PrintWriter out = null;
		JSONArray command1 = null;
		try {
			out = response.getWriter();
			command1 = service.connectorsListfornode();
			out.print(command1);
		} catch (Exception e) {
			// System.out.println("Exception in connectorsListfornode method: " + e);
		} finally {
			out.close();
		}
		return null;
	}

	@RequestMapping(value = { "/adminaddlic" })
	public ModelAndView adminaddlic(ModelMap model, HttpServletRequest request, HttpServletResponse response) {

		ModelAndView m = new ModelAndView("AddLicense");

		return m;
	}

	@RequestMapping(value = { "/getlicnseData" }, method = RequestMethod.POST)
	public void getlicnseData(HttpServletRequest request, HttpServletResponse response) throws IOException {
		JSONArray array = new JSONArray();
		PrintWriter out = null;
		try {
			out = response.getWriter();
			array = service.getlicnseData();
			out.print(array);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/getcompanytest" }, method = RequestMethod.POST)
	public void getcompanytest(HttpServletRequest request, HttpServletResponse response) throws IOException {
		JSONArray array = new JSONArray();
		PrintWriter out = null;
		try {
			out = response.getWriter();
			array = service.getcompanytest();
			out.print(array);
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	@RequestMapping(value = { "/useractive" }, method = RequestMethod.POST)
	public void getuseractive(HttpServletRequest request, HttpServletResponse response) throws IOException {
		JSONArray array = new JSONArray();
		PrintWriter out = null;
		try {
			out = response.getWriter();
			array = service.getuseractive();
			out.print(array);
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	@RequestMapping(value = { "/resultListofJquery" }, method = RequestMethod.POST)
	public JSONArray resultListofJquery(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		// System.out.println("Inside the resultListofJquery ...!!!");
		PrintWriter out = null;

		try {
			out = response.getWriter();
			String JData = request.getParameter("Jsondata");
			// System.out.println("resultListofJquery JData " + JData);
			JSONArray result = service.resultListofJquery(JData);
			out.print(result);
		} catch (Exception e) {
			// System.out.println("Exception in connectorsListfornode method: " + e);
		} finally {
			out.close();
		}
		return null;
	}

	@RequestMapping(value = { "/resultListforQueryBuilder" }, method = RequestMethod.POST)
	public JSONArray resultListforQueryBuilder(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		// //System.out.println("Inside the resultListofJquery ...!!!");
		PrintWriter out = null;

		try {
			Object para = session.getAttribute("parameter");
			String parameter = para.toString();
			out = response.getWriter();
			String JData = request.getParameter("Jsondata");
			String Timeperiod = request.getParameter("Timeperiod");

			String range = request.getParameter("range");
			String range1 = request.getParameter("range1");
			//// System.out.println("resultListofJquery JData " + JData + " " + Timeperiod);
			JSONArray result = service.resultListforQueryBuilder(JData, Timeperiod, range, range1, parameter);
			// System.out.println("resultListforQueryBuilder :::"+result);
			out.print(result);

		} catch (Exception e) {
			// System.out.println("Exception in connectorsListfornode method: " + e);
		} finally {
			out.close();
		}
		return null;
	}

	@RequestMapping(path = "/deleteUser", method = RequestMethod.POST)

	public void Delete(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		String Sr_no = request.getParameter("Sr_no");

		String result = null;
		PrintWriter out = null;
		try {

			result = service.Delete(Sr_no);
			// System.out.println("Delete In Controllere :- " + result);
			out = res.getWriter();
			out.print(result);
		} catch (Exception e) {
			// System.out.println("[EXCEPTION IN DELETE FHDE SCHEDULAR POLICY CONTRLLER ] "
			// + e);
			e.printStackTrace();
		} finally {
			out.close();
		}

	}

	@RequestMapping(path = "/Save_search_data", method = RequestMethod.POST)

	public void Save_search_data(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		// System.out.println("Inside the resultListofJquery ...!!!");
		PrintWriter out = null;

		try {
			out = response.getWriter();
			String JData = request.getParameter("Jsondata");
			String Alias = request.getParameter("Alias");
			// System.out.println("resultListofJquery JData " + JData);

			String usertype = session.getAttribute("username").toString();
			// System.out.println("User Type :::: " + usertype);

			String result2 = service.searchresult(JData, Alias, usertype);

			out.print(result2);
		} catch (Exception e) {
			// System.out.println("Exception in Save_search_data method: " + e);
		} finally {
			out.close();
		}

	}

	@RequestMapping(path = "/Laod_search_data", method = RequestMethod.GET)

	public void Laod_search_data(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		PrintWriter out = null;
		JSONArray array = null;
		try {

			out = response.getWriter();
			array = service.getAliasDetail();
			out.print(array);
		} catch (Exception e) {
			// System.out.println("Exception in regionList of FormFilterController " + e);
		} finally {
			out.close();
		}
	}

	@RequestMapping(value = { "/Querry_Data" }, method = RequestMethod.GET)
	public void Querry_Data(HttpSession session, HttpServletRequest request, HttpServletResponse response) {

		String Selectalias = request.getParameter("Selectalias");

		PrintWriter out = null;
		String array = null;
		try {

			out = response.getWriter();
			array = service.Querry_Data(Selectalias);
			out.print(array);
		} catch (Exception e) {
			// System.out.println("Exception in regionList of FormFilterController " + e);
		} finally {
			out.close();
		}
	}

	@RequestMapping(value = { "/VerifyQuerryData" }, method = RequestMethod.GET)
	public void Verify_Querry_Data(HttpSession session, HttpServletRequest request, HttpServletResponse response) {

		try {

			String Selectquerry = request.getParameter("Selectquerry");
			String Selectalias = request.getParameter("Selectalias");
			PrintWriter out = null;
			// System.out.println("controller queerryy ::: " + Selectalias);
			String result = service.VerifyQuerryData(Selectquerry, Selectalias);

			out = response.getWriter();

			out.print(result);

		} catch (Exception e) {
			// TODO: handle exception
		}

	}

	@RequestMapping(value = { "/VerifyIpAddress" }, method = RequestMethod.GET)
	public void VerifyIpAddress(HttpSession session, HttpServletRequest request, HttpServletResponse response) {

		try {

			String IpAddressData = request.getParameter("IpAddressData");
			PrintWriter out = null;

			String result = service.VerifyIpAddress(IpAddressData);

			out = response.getWriter();

			out.print(result);

		} catch (Exception e) {
			// TODO: handle exception
		}

	}

	@RequestMapping(value = { "/jsTreeData" }, method = RequestMethod.POST)
	public JSONArray jsTreeData(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		PrintWriter out = null;
		JSONArray array = null;
		try {
			array = new JSONArray();
			out = response.getWriter();
			String contextPath = request.getContextPath();
			// //System.out.println("contextPath :::"+contextPath);///SecureIT-SIEM
			array = service.jsTreeData(contextPath);
			out.print(array);
		} catch (Exception e) {
			// System.out.println("Exception in AddDCommandController jsTreeData method: " +
			// e);
		} finally {
			out.close();
		}
		return null;
	}

	//
	@RequestMapping(value = { "/Playbooktree" }, method = RequestMethod.POST)
	public JSONArray Playbooktree(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		PrintWriter out = null;
		JSONArray array = null;
		try {
			array = new JSONArray();
			out = response.getWriter();
			String contextPath = request.getContextPath();
			// //System.out.println("contextPath :::"+contextPath);///SecureIT-SIEM
			array = service.Playbooktree(contextPath);
			out.print(array);
		} catch (Exception e) {
			// System.out.println("Exception in Playbooktree method: " + e);
		} finally {
			out.close();
		}
		return null;
	}

	@RequestMapping(value = { "/addGroupInCustomEventFilterGroup" }, method = RequestMethod.POST)
	public JSONArray addGroupInCustomEventFilterGroup(ModelMap model, HttpServletRequest request,
			HttpServletResponse response, HttpSession session) {
		PrintWriter out = null;
		String result = null;
		try {
			String groupName = request.getParameter("groupName");
			out = response.getWriter();
			result = service.addGroupInCustomEventFilterGroup(groupName);
			out.print(result);
		} catch (Exception e) {
			// System.out.println("Exception in AddDCommandController
			// addGroupInCustomEventFilterGroup method: " + e);
		} finally {
			out.close();
		}
		return null;
	}

	@RequestMapping(value = { "/createPieChart" }, method = RequestMethod.POST)
	public JSONArray createPieChart(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		PrintWriter out = null;
		JSONArray array = null;
		try {
			String groupBy = request.getParameter("groupBy");
			String limit = request.getParameter("limit");
			out = response.getWriter();
			array = service.createPieChart(groupBy, limit);
			out.print(array);
		} catch (Exception e) {
			// System.out.println("Exception in AddDCommandController createPieChart method:
			// " + e);
		} finally {
			out.close();
		}
		return null;
	}

	@RequestMapping(value = { "/generateListing" }, method = RequestMethod.POST)
	public JSONArray generateListing(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		PrintWriter out = null;
		String result = null;
		try {
			String value = request.getParameter("value");
			// //System.out.println("value:::"+value);
			String filter = request.getParameter("filter");
			// System.out.println("filter:::"+filter);
			String groupID = request.getParameter("groupID");
			out = response.getWriter();
			result = service.generateListing(value, filter, groupID);

			out.print(result);
		} catch (Exception e) {
			// System.out.println("Exception in AddDCommandController generateListing
			// method: " + e);
		} finally {
			out.close();
		}
		return null;
	}

	@RequestMapping(path = "/listing", method = RequestMethod.POST)
	public JSONArray listing(HttpServletRequest request, HttpServletResponse response) throws IOException {

		String checkdata = request.getParameter("checkdata");

		PrintWriter out = null;

		JSONArray command1 = null;

		try {
			String value = request.getParameter("value");

			String ip = request.getParameter("ip");
			// System.out.println("IP:::::::" + ip);

			out = response.getWriter();
			command1 = service.getAllEventListing(value, ip);
			// //System.out.println("Command Listing: " + command1);
			out.print(command1);

		} catch (Exception e) {
			// System.out.println("Exception in AddDCommandController CommandthreateSuccess
			// method: " + e);
		} finally {
			out.close();
		}
		// }

		return null;

	}

	@RequestMapping(value = { "/dashboardunreadevent" }, method = RequestMethod.POST)
	public String getunreadeventViewerData1(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		// //System.out.println("Controller Of Total Event !!");
		String ip = request.getParameter("ip");
		PrintWriter out = null;
		JSONArray commandList = null;

		try {

			out = response.getWriter();
			commandList = service.getunreadeventViewerData11(ip);

			// //System.out.println("Command Listing: "+commandList);
			out.print(commandList);

		} catch (Exception e) {
			// System.out.println("Exception in AddDCommandController CommandReportSuccess
			// method: " + e);
		} finally {
			out.close();
		}

		return null;

	}

	@RequestMapping(path = "/getidQuerry", method = RequestMethod.POST)
	public JSONArray getidQuerry(HttpServletRequest request, HttpServletResponse response, HttpSession session)
			throws IOException {

		String checkdata = request.getParameter("checkdata");
		String range = request.getParameter("range");
		String range1 = request.getParameter("range1");

		PrintWriter out = null;
		JSONArray command1 = null;
		try {
			Object para = session.getAttribute("parameter");
			String parameter = para.toString();
			out = response.getWriter();
			command1 = service.getidQuerry(checkdata, range, range1, parameter);
			// //System.out.println("Command Listing: " + command1);
			out.print(command1);

		} catch (Exception e) {
			// System.out.println("Exception in AddDCommandController CommandthreateSuccess
			// method: " + e);
		} finally {
			out.close();
		}
		// }

		return null;

	}

	@RequestMapping(value = { "/listBySelectId" }, method = RequestMethod.POST)
	public JSONArray listBySelectId(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		// //System.out.println("Inside the resultListofJquery ...!!!");
		PrintWriter out = null;

		try {
			out = response.getWriter();
			String sqlQuery = request.getParameter("sqlQuery");

			JSONArray result = service.listBySelectId(sqlQuery);

			out.print(result);
		} catch (Exception e) {
			// System.out.println("Exception in connectorsListfornode method: " + e);
		} finally {
			out.close();
		}
		return null;
	}

	@RequestMapping(value = { "/getEventSummaryDetailQuerry" }, method = RequestMethod.POST)
	public JSONArray getEventSummaryDetailQuerry(ModelMap model, HttpServletRequest request,
			HttpServletResponse response, HttpSession session) {
		// System.out.println("Inside the getEventSummaryDetailQuerry ...!!!");
		PrintWriter out = null;

		try {
			out = response.getWriter();
			String value = request.getParameter("checkdata");
			String result = service.getEventSummaryDetailQuerry(value);
			// //System.out.println("result of getEventSummaryDetailQuerry:::"+result);
			out.print(result);
		} catch (Exception e) {
			// System.out.println("Exception in getEventSummaryDetailQuerry method: " + e);
		} finally {
			out.close();
		}
		return null;
	}

	@RequestMapping(value = { "/searchbarquerysave" }, method = RequestMethod.POST)
	public JSONArray searchbarquerysave(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		PrintWriter out = null;

		String command1 = null;

		String event = request.getParameter("event");

		String username = session.getAttribute("username").toString();

		try {

			// //System.out.println("Action Type IS :- " + actionType);

			out = response.getWriter();
			command1 = service.searchbarquerysave(event, username);
			// //System.out.println("Command Listing: " + command1);
			out.print(command1);

		} catch (Exception e) {
			// System.out.println("Exception in AddDCommandController CommandthreateSuccess
			// method: " + e);
		} finally {
			out.close();
		}
		// }

		return null;

	}

	@RequestMapping(value = { "/getTopSuggestions" }, method = RequestMethod.GET)
	public void getTopSuggestions(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		PrintWriter out = null;
		JSONArray array = null;
		String username = session.getAttribute("username").toString();

		try {

			out = response.getWriter();
			array = service.getTopSuggestions(username);
			out.print(array);
		} catch (Exception e) {
			// System.out.println("Exception in regionList of FormFilterController " + e);
		} finally {
			out.close();
		}
	}

	@RequestMapping(value = { "/getAddConnectorListing" }, method = RequestMethod.POST)
	public JSONArray viewAllEventListing(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		PrintWriter out = null;
		JSONArray array = null;
		try {
			out = response.getWriter();
			array = service.viewAllEventListing();
			out.print(array);

		} catch (Exception e) {
			e.printStackTrace();
			// System.out.println("Exception in getAddConnectorListing method: " + e);
		} finally {
			out.close();
		}
		return null;
	}

	@RequestMapping(value = { "/getSyslogSourceList" }, method = RequestMethod.POST)
	public JSONArray getSyslogSourceList(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		PrintWriter out = null;
		JSONArray array = null;
		try {
			out = response.getWriter();
			array = service.getSyslogSourceList();
			out.print(array);

		} catch (Exception e) {
			e.printStackTrace();
			// System.out.println("Exception in getSyslogSourceList method: " + e);
		} finally {
			out.close();
		}
		return null;
	}

	@RequestMapping(value = { "/getAPIName" }, method = RequestMethod.POST)
	public JSONArray getAPIName(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		PrintWriter out = null;
		JSONArray array = null;
		try {
			out = response.getWriter();
			array = service.getAPIName();
			out.print(array);
		} catch (Exception e) {
			// System.out.println("Exception in AddDCommandController getAPIName method: " +
			// e);
		} finally {
			out.close();
		}
		return null;
	}

	@RequestMapping(value = { "/getEditConnectorData" }, method = RequestMethod.POST)
	public JSONArray getEditConnectorData(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		PrintWriter out = null;
		JSONArray array = null;
		try {
			String ipaddress = request.getParameter("ipaddress");
			out = response.getWriter();
			array = service.getEditConnectorData(ipaddress);
			out.print(array);

		} catch (Exception e) {
			e.printStackTrace();
			// System.out.println("Exception in getEditConnectorData method: " + e);
		} finally {
			out.close();
		}
		return null;
	}

	@RequestMapping(value = { "/insertSyslogConnector" }, method = RequestMethod.POST)
	public JSONArray insertSyslogConnector(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		PrintWriter out = null;
		String result = null;
		try {
			String ipaddress = request.getParameter("ipaddress");
			String connectorType = request.getParameter("connectorType");
			String devicetype = request.getParameter("devicetype");
			String devicesubtype = request.getParameter("devicesubtype");
			out = response.getWriter();
			result = service.insertSyslogConnector(ipaddress, connectorType, devicetype, devicesubtype);
			out.print(result);
		} catch (Exception e) {
			// System.out.println("Exception in AddDCommandController insertSyslogConnector
			// method: " + e);
		} finally {
			out.close();
		}
		return null;
	}

	@RequestMapping(value = { "/insertAPIConnector" }, method = RequestMethod.POST)
	public JSONArray insertAPIConnector(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		PrintWriter out = null;
		String result = null;
		try {
			String ipaddress = request.getParameter("ipaddress");
			String connectorType = request.getParameter("connectorType");
			String api = request.getParameter("api");
			out = response.getWriter();
			result = service.insertAPIConnector(ipaddress, connectorType, api);
			out.print(result);
		} catch (Exception e) {
			// System.out.println("Exception in AddDCommandController insertAPIConnector
			// method: " + e);
		} finally {
			out.close();
		}
		return null;
	}

	@RequestMapping(value = { "/Add_NewNode2" }, method = RequestMethod.POST)
	public void addNewNode2(HttpServletRequest request, HttpServletResponse response) throws IOException {

		PrintWriter out = null;
		try {
			out = response.getWriter();
			// System.out.println("inside add new user java");
			HttpSession session = request.getSession(true);
			String username = null;
			username = session.getAttribute("username").toString();

			String deviceip = request.getParameter("deviceip");
			String deviceid = request.getParameter("deviceid");
			String siteaddress = request.getParameter("siteaddress");
			String location = request.getParameter("location");
			String regionname = request.getParameter("regionname");
			String city = request.getParameter("city");
			String deviceid_1 = request.getParameter("deviceid_1");
			String pincode = request.getParameter("pincode");
			String customer = request.getParameter("customer");
			String subcustomer = request.getParameter("subcustomer");
			String criticality = request.getParameter("criticality");
			String asset = request.getParameter("asset");
			String description = request.getParameter("description");
			String Tenant = request.getParameter("Tenant");
			String devicesubtype = request.getParameter("devicesubtype");

			String result = service.SaveNode2(username, deviceip, deviceid, siteaddress, location, regionname, city,
					deviceid_1, pincode, customer, subcustomer, criticality, asset, description, Tenant, devicesubtype);
			out.print(result);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/group" }, method = RequestMethod.POST)
	public JSONArray group78(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		PrintWriter out = null;

		JSONArray command1 = null;

		try {

			String branchName1 = request.getParameter("branchname");
			// //System.out.println("The Branch :- " + branchName1 + " ###" + branchName1);
			out = response.getWriter();
			command1 = service.getDeviceIP();
			// //System.out.println("Command Listing: " + command1);
			out.print(command1);

		} catch (Exception e) {
			// System.out.println("Exception in group78 ontroller method: " + e);
		} finally {
			out.close();
		}
		// }

		return null;

	}

	@RequestMapping(path = "/SaveGroupNames", method = RequestMethod.POST)

	public void SaveGroupNames45(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		String groupName = request.getParameter("groupName");
		String MembersToBeAdded = request.getParameter("MembersToBeAdded");

		String result = null;

		PrintWriter out = null;
		try {

			result = service.SaveGroupNames45(groupName, MembersToBeAdded);

			out = res.getWriter();
			out.print(result);

		} catch (Exception e) {

			// System.out.println("Exception in SaveGroupNames45 controller method: " + e);
			e.printStackTrace();
		} finally {
			out.close();
		}
	}

	@RequestMapping(path = "/ShowallGroupNames", method = RequestMethod.GET)

	public void ShowallGroupNames11(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		try {

			JSONArray result = service.ShowallGroupNames11();

			// System.out.println("inside ShowallGroupNames result " + result);

			PrintWriter out = null;
			out = res.getWriter();
			out.print(result);
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	@RequestMapping(value = { "/GroupListing" }, method = RequestMethod.POST)
	public JSONArray GroupListing52(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		// //System.out.println("Inside the GroupListing52 data1 ...!!!");
		PrintWriter out = null;

		JSONArray command1 = null;

		try {
			out = response.getWriter();
			command1 = service.GroupListing52();

			// System.out.println("GroupListing52 Listing: " + command1);
			out.print(command1);

		} catch (Exception e) {
			// System.out.println("Exception in GroupListing52Controller method: " + e);
		} finally {
			out.close();
		}

		return null;

	}

	@RequestMapping(value = { "/kjljson" }, method = RequestMethod.POST)
	public JSONArray kjljson(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		// //System.out.println("Inside the GroupListing52 data1 ...!!!");
		PrintWriter out = null;

		JSONArray command1 = null;

		try {
			out = response.getWriter();
			out.println("kjljson *********");
			command1 = service.kjljson();

			// System.out.println("GroupListing52 Listing: " + command1);
			out.print(command1);

		} catch (Exception e) {
			// System.out.println("Exception in GroupListing52Controller method: " + e);
		} finally {
			out.close();
		}

		return null;

	}

	@RequestMapping(path = "/saveSubmit", method = RequestMethod.POST)

	public void saveSubmit45(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		String groupname40 = request.getParameter("groupname40");

		String datacategory1 = request.getParameter("datacategory1");

		String result = null;

		PrintWriter out = null;
		try {

			result = service.saveSubmit45(groupname40, datacategory1);

			out = res.getWriter();
			out.print(result);

		} catch (Exception e) {

			// System.out.println("Exception in saveSubmit45 controller method: " + e);
			e.printStackTrace();
		} finally {
			out.close();
		}
	}

	@RequestMapping(value = { "/delete_group" }, method = RequestMethod.POST)
	public void delete_group45(HttpServletRequest req, HttpServletResponse res) {

		PrintWriter out = null;
		try {
			String deletegroup5 = req.getParameter("deletegroup5");

			// System.out.println("deletegroup5 :- " + deletegroup5);
			out = res.getWriter();

			String result = service.delete_group45(deletegroup5);
			out.print(result);
		} catch (IOException e) {
			e.printStackTrace();
		} finally {
			out.close();
		}
	}

	@RequestMapping(value = { "/edit_group" }, method = RequestMethod.POST)
	public void edit_group45(HttpServletRequest req, HttpServletResponse res) {

		PrintWriter out = null;
		try {

			String groupName = req.getParameter("groupName");
			// System.out.println("groupName= ::" + groupName);
			String MembersToBeAdded = req.getParameter("MembersToBeAdded");
			String datacategory1 = req.getParameter("datacategory1");
			String groupnames = req.getParameter("groupnames");

			out = res.getWriter();

			String result = service.edit_group45(groupName, MembersToBeAdded, datacategory1, groupnames);
			out.print(result);
		} catch (IOException e) {
			e.printStackTrace();
		} finally {
			out.close();
		}
	}

	@RequestMapping(path = "/viewgroupdetails", method = RequestMethod.GET)

	public void viewgroupdetails45(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		String viewgroupname = request.getParameter("viewgroupname");

		try {

			JSONArray result = service.viewgroupdetails45(viewgroupname);

			// System.out.println("inside viewgroupdetails45 result " + result);

			PrintWriter out = null;
			out = res.getWriter();
			out.print(result);
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	@RequestMapping(value = { "/groupcheck" }, method = RequestMethod.POST)
	public void Groupchecked(ModelMap model, HttpServletRequest request, HttpServletResponse response) {

		String username = request.getParameter("username");

		PrintWriter out = null;
		try {
			out = response.getWriter();
			String result = service.Groupchecked(username);
			// System.out.println("Result value in Groupchecked: " + result);
			out.print(result);
		} catch (Exception e) {
			// System.out.println("Exception in Groupchecked Controller : " + e);
		}

	}

	@RequestMapping(value = { "/Usercheck" }, method = RequestMethod.POST)
	public void Userchecked(ModelMap model, HttpServletRequest request, HttpServletResponse response) {

		String usernameEditUser = request.getParameter("usernameEditUser");

		PrintWriter out = null;
		try {
			out = response.getWriter();
			String result = service.Userchecked(usernameEditUser);
			// System.out.println("Result value in Groupchecked: " + result);
			out.print(result);
		} catch (Exception e) {
			// System.out.println("Exception in Groupchecked Controller : " + e);
		}

	}

	@RequestMapping(value = { "/AddApiIntegretion" }, method = RequestMethod.POST)
	public void AddApiIntegretion(HttpServletRequest request, HttpServletResponse response) throws IOException {

		PrintWriter out = null;
		try {
			out = response.getWriter();
			System.out.println("inside AddApiIntegretion java");
			HttpSession session = request.getSession(true);

			String activityname = request.getParameter("activityname");
			String URL = request.getParameter("URL");
			String urltype = request.getParameter("urltype");
			String username = request.getParameter("username");
			String password = request.getParameter("password");
			String Port = request.getParameter("Port");
			String Description = request.getParameter("Description");
			String secretkey = request.getParameter("secretkey");
			String keyvalue = request.getParameter("keyvalue");

			System.out.println("activityname : " + activityname);
			System.out.println("URL : " + URL);
			System.out.println("urltype : " + urltype);
			System.out.println("username : " + username);
			System.out.println("password : " + password);
			System.out.println("Port : " + Port);
			System.out.println("Description : " + Description);
			System.out.println("secretkey : " + secretkey);
			System.out.println("keyvalue : " + keyvalue);

//			String result = service.SaveUser1(loginUsername, username, encPass, cpassword, type, firstname, lastname,
//					email, contact, customerName, lockStatus, logiAttempt, parameter, userrights, BranchName,
//					rght_click, p1);
//			out.print(result);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/apiIntegeretionlisting" }, method = RequestMethod.POST)
	public JSONArray apiIntegeretionlisting(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		// //System.out.println("Inside the getdevice data1 ...!!!");
		PrintWriter out = null;

		JSONArray command1 = null;

		try {
			out = response.getWriter();
			// command1 = service.apiIntegeretionlisting();

			out.print(command1);

		} catch (Exception e) {
			// System.out.println("Exception in AddDCommandController CommandthreateSuccess
			// method: " + e);
		} finally {
			out.close();
		}
		// }

		return null;

	}

	@RequestMapping(value = { "/reqAddApiIntegretion" }, method = RequestMethod.POST)
	public JSONArray reqAddApiIntegretion(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		PrintWriter out = null;

		JSONArray command1 = null;
		try {
			System.out.println("DFDDDDDDDDDDDDDDDDDDD");
			out = response.getWriter();

			String action = "abcd";
			String value = "qwer";

			String Type = "get";
			// command1 = service.apiIntegeretionlisting();

			String result = service.Saveintigration(action, value, Type);
//			email, contact, customerName, lockStatus, logiAttempt, parameter, userrights, BranchName,
//			rght_click, p1);
			out.print(result);

		} catch (Exception e) {
			// System.out.println("Exception in AddDCommandController CommandthreateSuccess
			// method: " + e);
		} finally {
			out.close();
		}
		// }

		return null;

	}

//	@RequestMapping(value = { "/saveaction" }, method = RequestMethod.POST)
//	public JSONArray saveaction(ModelMap model, HttpServletRequest request, HttpServletResponse response,
//			HttpSession session) {
//
//		PrintWriter out = null;
//		try {
//			System.out.println("DFDDDDDDDDDDDDDDDDDDD");
//			String action = request.getParameter("Action");
//			String Type = request.getParameter("type");
//			String Value = request.getParameter("value");
//			
//			System.out.println("1111 :"+action);
//			System.out.println("2222 :"+Type);
//			System.out.println("3333  :"+Value);
//			String result = service.saveactionable(action, Type, Value );
//			out.print(result);
//
//		} catch (Exception e) {
//			e.printStackTrace();
//
//		} finally {
//			out.close();
//		}
//		return null;
//	}
//	

	@RequestMapping(value = { "/all_playbook" })
	public ModelAndView all_playbook_completed(ModelMap model, HttpServletRequest request,
			HttpServletResponse response) {

		ModelAndView p = new ModelAndView("allplaybook");
		return p;
	}

	@RequestMapping(value = { "/saveTpIntegration" }, method = RequestMethod.POST)
	public void saveTpIntegration(HttpServletRequest request, HttpServletResponse response) throws IOException {

		PrintWriter out = null;

		try {
			out = response.getWriter();
			System.out.println("inside saveTpConnector java");

			String applicationName = request.getParameter("applicationName");
			String apiUrl = request.getParameter("apiUrl");
			String apiKey = request.getParameter("apiKey");
			String usernameApp = request.getParameter("usernameApp");
			String passwordApp = request.getParameter("passwordApp");
			String scanning = request.getParameter("scanning");

			String result = service.saveTpIntegration(applicationName, apiUrl, apiKey, usernameApp, passwordApp,
					scanning);
			out.print(result);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}
	
	@RequestMapping(value = "/getDashboards", method = RequestMethod.GET)
    public void getDashboards(HttpServletResponse response) throws IOException {
        PrintWriter out = response.getWriter();
        response.setContentType("application/json");

        try {
            List<Dashboard> dashboards = dashboardService.getAllDashboards();

            // Convert to a format suitable for frontend
            List<Map<String, Object>> dashboardList = new ArrayList<>();
            ObjectMapper mapper = new ObjectMapper();
            for (Dashboard dashboard : dashboards) {
                Map<String, Object> dashboardMap = new HashMap<>();
                dashboardMap.put("id", dashboard.getFrontendId());
                dashboardMap.put("name", dashboard.getDashboardName());
                // Fetch charts for this dashboard
                List<DynamicChart> charts = dashboardService.getChartsForDashboard(dashboard.getFrontendId());
                Map<String, Object> chartsMap = new HashMap<>();
                for (DynamicChart chart : charts) {
                    Map<String, Object> chartData = new HashMap<>();
                    chartData.put("name", chart.getChartName());
                    chartData.put("category", chart.getCategory());
                    chartData.put("chartType", chart.getChartType());
                    chartData.put("field", chart.getField());
                    chartData.put("xAxis", chart.getXAxis());
                    chartData.put("yAxis", chart.getYAxis());
                    chartData.put("topRecords", chart.getTopRecords());
                    chartData.put("size", chart.getSize());
                    chartsMap.put("metric-" + chart.getId(), chartData);
                }
                dashboardMap.put("charts", chartsMap);
                dashboardMap.put("createdAt", dashboard.getCreatedAt());
                dashboardList.add(dashboardMap);
            }

            out.print("{\"success\": true, \"data\": " + new Gson().toJson(dashboardList) + "}");
        } catch (Exception e) {
            e.printStackTrace();
            out.print("{\"success\": false, \"message\": \"Failed to load dashboards: " + e.getMessage() + "\"}");
        }
    }
	
	@RequestMapping(value = "/deleteDashboardMetric", method = RequestMethod.POST)
    public void deleteDashboardMetric(@RequestBody Map<String, String> request, HttpServletResponse response) throws IOException {
        PrintWriter out = response.getWriter();
        response.setContentType("application/json");

        try {
            String dashboardId = request.get("dashboardId");
            String metricId = request.get("metricId");
            if (dashboardId == null || dashboardId.isEmpty() || metricId == null || metricId.isEmpty()) {
                out.print("{\"success\": false, \"message\": \"Dashboard ID and Metric ID are required\"}");
                return;
            }
            String result = dashboardService.deleteDashboardMetric(dashboardId, metricId);
            out.print("{\"success\": " + ("success".equals(result) ? "true" : "false") +
                    ", \"message\": \"" + result + "\"}");
        } catch (Exception e) {
            e.printStackTrace();
            out.print("{\"success\": false, \"message\": \"Failed to delete metric: " + e.getMessage() + "\"}");
        }
    }
	
	@RequestMapping(value = "/saveDashboard", method = RequestMethod.POST)
    public void saveDashboard(@RequestBody Map<String, Object> dashboardData, HttpServletResponse response) throws IOException {
        PrintWriter out = response.getWriter();
        response.setContentType("application/json");

        try {
            Dashboard dashboard = new Dashboard();
            dashboard.setDashboardName((String) dashboardData.get("name"));
            dashboard.setFrontendId((String) dashboardData.get("id"));
            dashboard.setCreatedAt((String) dashboardData.get("createdAt"));
            dashboard.setChartIds("[]"); // Initialize empty chart_ids as JSON array

            String result = dashboardService.saveDashboard(dashboard);
            out.print("{\"success\": " + ("success".equals(result) ? "true" : "false") +
                    ", \"message\": \"" + result + "\"}");
        } catch (Exception e) {
            e.printStackTrace();
            out.print("{\"success\": false, \"message\": \"Failed to save dashboard: " + e.getMessage() + "\"}");
        }
    }

	
	@RequestMapping(value = "/saveChart1", method = RequestMethod.POST)
    public void saveChart(@RequestBody Map<String, Object> chartData, HttpServletResponse response) throws IOException {
        PrintWriter out = response.getWriter();
        response.setContentType("application/json");

        try {
            DynamicChart chart = new DynamicChart();
            chart.setDashboardId((String) chartData.get("dashboardId"));
            chart.setChartName((String) chartData.get("chartName"));
            chart.setCategory((String) chartData.get("category"));
            chart.setChartType((String) chartData.get("chartType"));
            chart.setField((String) chartData.get("field"));
            chart.setXAxis((String) chartData.get("xAxis"));
            chart.setYAxis((String) chartData.get("yAxis"));
            chart.setTopRecords((String) chartData.get("topRecords"));
            chart.setSize(((Number) chartData.get("size")).intValue());
            chart.setCreatedAt((String) chartData.get("createdAt"));

            String result = dashboardService.saveChart1(chart);
            String[] resultParts = result.split(":");
            String status = resultParts[0];
            String chartId = resultParts.length > 1 ? resultParts[1] : "";
            out.print("{\"success\": " + ("success".equals(status) ? "true" : "false") +
                    ", \"message\": \"" + status + "\", \"chartId\": \"" + chartId + "\"}");
        } catch (Exception e) {
            e.printStackTrace();
            out.print("{\"success\": false, \"message\": \"Failed to save chart: " + e.getMessage() + "\"}");
        }
    }
	
	@RequestMapping(value = { "/AddAdIntegration" })
	public ModelAndView AddAdIntegration() {
		ModelAndView m = new ModelAndView("AddAdIntegration");
		return m;
	}
	
	
}
