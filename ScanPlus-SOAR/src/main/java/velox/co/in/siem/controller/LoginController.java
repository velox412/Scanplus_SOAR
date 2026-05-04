package velox.co.in.siem.controller;

import java.io.IOException;
import java.io.PrintWriter;
import java.math.BigInteger;
import java.security.MessageDigest;
import java.sql.Timestamp;
import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.HashMap;
import java.util.List;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;

import org.json.JSONArray;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.authentication.logout.SecurityContextLogoutHandler;
import org.springframework.stereotype.Controller;
import org.springframework.ui.ModelMap;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;

import org.springframework.web.servlet.ModelAndView;

import ATM.DeviceType;
import Encryption.EncryptionData;

import velox.co.in.siem.service.LoginService;

@Controller
@RequestMapping("/login")
public class LoginController {

	@Autowired
	LoginService loginService;

	@RequestMapping(value = { "/UserHomeDashboard" })
	public ModelAndView UserHomeDashboard() {
		ModelAndView m = new ModelAndView("DashboardHome");
		return m;
	}

	@RequestMapping(value = { "/siemhome" })
	public ModelAndView homeDashboard() {
		ModelAndView m = new ModelAndView("homeDashboard");
		return m;
	}

//	@RequestMapping(value = { "/loginNew" }, method = RequestMethod.POST)
//	public void getLogin(ModelMap model, HttpServletRequest request, HttpServletResponse response,
//			HttpSession session) {
//
//		PrintWriter out = null;
//		try {
//
////			DeviceType.hm = new HashMap<>();
//			out = response.getWriter();
//			String username = request.getParameter("username");
//			String Password = request.getParameter("password");
//			// String usertype = request.getParameter("usertype");
//			String userfullname = null;
////			//System.out.println("Username is = " + username);
////			//System.out.println("Password is = " + Password);
//
//			HashMap<String, String> hm = new HashMap<String, String>();
//			hm = loginService.getDeviceType();
//			DeviceType.hm = hm;
//			DeviceType.hmip = hm;
//
//			String final_response = loginService.getAuthentication(username, Password);
//			// System.out.println("FINAL RESPONSE: " + final_response);
//			String controller_response = null;
//			// System.out.println("From Service_IMPL_output response " + final_response);
//			String[] arrOfStr = final_response.split("~");
//			// System.out.println("Processed Password: " + arrOfStr[0]);
//			// System.out.println("Username: " + arrOfStr[1]);
//			userfullname = arrOfStr[1];
//			String arr_test = "NA";
//			String db_pass = arrOfStr[0];
//			EncryptionData st = new EncryptionData();
//			String DecryptPass = st.symmetricDecrypt(db_pass);
//
//			// System.out.println("The DB Password Is :- " + DecryptPass);
//			// System.out.println(" db_password : " + db_password);
//			arr_test = DecryptPass;
//			// System.out.println("vijayyyyyy mysql" + arr_test.toString());
//			// System.out.println("buffer " + buffer.toString());
//			String hashtext1 = arr_test.toString();
//			// System.out.println("hashtext" + hashtext1);
//			if (username.equals(userfullname)) {
//				//// System.out.println("Username matched");
//				if (Password.equals(hashtext1)) {
//					//// System.out.println("Password Matchedd");
//					controller_response = "success";
//				} else {
//					//// System.out.println("Password Not Matchedd");
//					controller_response = "error";
//				}
//
//			} else if (username.equals(null) || hashtext1.equals(null)) {
//				//// System.out.println("Username Not matched");
//				controller_response = "null";
//			} else {
//				// //System.out.println("Username Not matched");
//				controller_response = "error";
//			}
//
//			//// System.out.println("USER FULL NAME IS: " + controller_response);
//			//// System.out.println("USER TYPE IS: " + arrOfStr[0]);
//
//			if (controller_response.equalsIgnoreCase("success")) {
//				session.setAttribute("username", username);
//				out.print("user");
//
//				//// System.out.println("USER LOGIN SUCCESS");
//
////					return "/Dashboard";
//
//			} else if (controller_response.equalsIgnoreCase("error")) {
//				//// System.out.println("inside error");
//				out.print("error");
//
////				return "/login";
//			}
//		} catch (Exception e) {
//			e.printStackTrace();
//		}
//
//		finally {
//			out.close();
//		}
////		return null;
//
//	}

	@RequestMapping(value = { "/loginNew" }, method = RequestMethod.POST)
	public void getLogin(ModelMap model, HttpServletRequest request, HttpServletResponse response,
	        HttpSession session) {

	    PrintWriter out = null;
	    try {

	        //DeviceType.hm = new HashMap<>();
	        out = response.getWriter();
	        String username = request.getParameter("username");
	        String Password = request.getParameter("password");
	        // String usertype = request.getParameter("usertype");
	        String userfullname = null;
	        ////System.out.println("Username is = " + username);
	        ////System.out.println("Password is = " + Password);

	        HashMap<String, String> hm = new HashMap<String, String>();
	        hm = loginService.getDeviceType();
	        DeviceType.hm = hm;
	        DeviceType.hmip = hm;

	        String final_response = loginService.getAuthentication(username, Password);
	        // System.out.println("FINAL RESPONSE: " + final_response);
	        String controller_response = null;
	        // System.out.println("From Service_IMPL_output response " + final_response);
	        String[] arrOfStr = final_response.split("~");
	        // System.out.println("Processed Password: " + arrOfStr[0]);
	        // System.out.println("Username: " + arrOfStr[1]);
	        userfullname = arrOfStr[1];
	        String arr_test = "NA";
	        String db_pass = arrOfStr[0];
	        EncryptionData st = new EncryptionData();
	        String DecryptPass = st.symmetricDecrypt(db_pass);

	        // System.out.println("The DB Password Is :- " + DecryptPass);
	        // System.out.println(" db_password : " + db_password);
	        arr_test = DecryptPass;
	        // System.out.println("vijayyyyyy mysql" + arr_test.toString());
	        // System.out.println("buffer " + buffer.toString());
	        String hashtext1 = arr_test.toString();
	        // System.out.println("hashtext" + hashtext1);
	        
	        if (username.equals(userfullname)) {
	            //// System.out.println("Username matched");
	            if (Password.equals(hashtext1)) {
	                //// System.out.println("Password Matchedd");
	                controller_response = "success";
	                
	                // ✅ INSERT LOGIN AUDIT WITH IP NORMALIZATION FOR SUCCESS
	                loginService.saveLoginAudit(username, "Success", request);
	                
	            } else {
	                //// System.out.println("Password Not Matchedd");
	                controller_response = "error";
	                
	                // ✅ INSERT LOGIN AUDIT WITH IP NORMALIZATION FOR FAILURE
	                loginService.saveLoginAudit(username, "Failed", request);
	            }

	        } else if (username.equals(null) || hashtext1.equals(null)) {
	            //// System.out.println("Username Not matched");
	            controller_response = "null";
	            
	            // ✅ INSERT LOGIN AUDIT WITH IP NORMALIZATION FOR FAILURE
	            loginService.saveLoginAudit(username, "Failed", request);
	        } else {
	            // //System.out.println("Username Not matched");
	            controller_response = "error";
	            
	            // ✅ INSERT LOGIN AUDIT WITH IP NORMALIZATION FOR FAILURE
	            loginService.saveLoginAudit(username, "Failed", request);
	        }

	        //// System.out.println("USER FULL NAME IS: " + controller_response);
	        //// System.out.println("USER TYPE IS: " + arrOfStr[0]);

	        if (controller_response.equalsIgnoreCase("success")) {
	            session.setAttribute("username", username);
	            out.print("user");

	            //// System.out.println("USER LOGIN SUCCESS");

	            //return "/Dashboard";

	        } else if (controller_response.equalsIgnoreCase("error")) {
	            //// System.out.println("inside error");
	            out.print("error");

	            //return "/login";
	        }
	    } catch (Exception e) {
	        e.printStackTrace();
	        
	        // ✅ INSERT LOGIN AUDIT FOR EXCEPTION CASE
	        try {
	            String username = request.getParameter("username");
	            loginService.saveLoginAudit(username, "Error", request);
	        } catch (Exception ex) {
	            ex.printStackTrace();
	        }
	    }

	    finally {
	        out.close();
	    }
	    //return null;

	}
	
	
	@RequestMapping(value = { "/UserHome" }, method = RequestMethod.GET)
	public ModelAndView UserMasterView() {
		System.out.println("in UserMasterView method");
		HashMap<String, String> hm = new HashMap<String, String>();
		HashMap<Integer, String> values = new HashMap<Integer, String>();
		HashMap<Integer, String> l_level = new HashMap<Integer, String>();
		// HashMap<Integer, String> piechart_level = new HashMap<Integer, String>();
		hm = loginService.getDeviceType();
		System.out.println("loginService.getDeviceType(); ::" + loginService.getDeviceType());
		values = loginService.getSetparameter();
		System.out.println("loginService.getSetparameter()2 ::" + loginService.getSetparameter());
		l_level = loginService.getl_level();

		DeviceType.hm = hm;
		DeviceType.values = values;
		DeviceType.l_level = l_level;

		System.out.println(" values ...." + values);
		// List<detailsListing> DetailsList = DashboardEventService.getEventDetails();
		// System.out.println("The Thtreat Listing Is :- " + DetailsList);

//		ModelAndView m = new ModelAndView("home");
		ModelAndView m = new ModelAndView("homeDashboard");
		// model.addAttribute("eventdetails", DetailsList);
		return m;
	}

//	@RequestMapping(value = { "/LOGOUT" }, method = RequestMethod.GET)
//	public String getLoggedOut(ModelMap model, HttpServletRequest request, HttpServletResponse response,
//			HttpSession session) {
//		//// System.out.println("Inside Logout Controller ");
//		PrintWriter out = null;
//		SimpleDateFormat formatter = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
//		String ctime = null;
//		Date date = null;
//		String timestamp = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss").format(new java.util.Date());
//		try {
//			String username = session.getAttribute("username").toString();
//			loginService.getlogout(username);
//
//			//// System.out.println("username for logged out " + username);
//			session.removeAttribute("username");
//		} catch (Exception e) {
//			System.err.println("exception in date convert:" + e);
//		}
//
//		Authentication auth = SecurityContextHolder.getContext().getAuthentication();
//		if (auth != null) {
//			// new SecurityContextLogoutHandler().logout(request, response, auth);
//			// persistentTokenBasedRememberMeServices.logout(request, response, auth);
//			SecurityContextHolder.getContext().setAuthentication(null);
//			// new SecurityContextLogoutHandler().logout(request, null, null);
//			new SecurityContextLogoutHandler().logout(request, response, auth);
//		}
//		return "redirect:/login?logout";
//	}
	@RequestMapping(value = { "/LOGOUT" }, method = RequestMethod.GET)
	public String getLoggedOut(ModelMap model, HttpServletRequest request, HttpServletResponse response,
	        HttpSession session) {
	    //// System.out.println("Inside Logout Controller ");
	    PrintWriter out = null;
	    SimpleDateFormat formatter = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
	    String ctime = null;
	    Date date = null;
	    String timestamp = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss").format(new java.util.Date());
	    
	    try {
	        String username = session.getAttribute("username").toString();
	        
	        // ✅ Pass the HttpServletRequest to the service method
	        loginService.getlogout(username, request);
	        
	        //// System.out.println("username for logged out " + username);
	        session.removeAttribute("username");
	    } catch (Exception e) {
	        System.err.println("exception in date convert:" + e);
	    }

	    Authentication auth = SecurityContextHolder.getContext().getAuthentication();
	    if (auth != null) {
	        // new SecurityContextLogoutHandler().logout(request, response, auth);
	        // persistentTokenBasedRememberMeServices.logout(request, response, auth);
	        SecurityContextHolder.getContext().setAuthentication(null);
	        // new SecurityContextLogoutHandler().logout(request, null, null);
	        new SecurityContextLogoutHandler().logout(request, response, auth);
	    }
	    return "redirect:/login?logout";
	}
	@RequestMapping(value = { "/FlowDiagram/{hashValue}" })
	public String FlowDiagram(ModelMap model, @PathVariable("hashValue") String hashValue) {
		System.out.println("AppHach Value in details: " + hashValue);
		model.addAttribute("fileName", hashValue);
		return "/FlowDiagram";
	}

	@RequestMapping(value = { "/getFlowChartData/{data}" }, method = RequestMethod.GET)
	public void FlowDiagram(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			@PathVariable String data) {
		System.out.println("File Path :: " + data);
		String contextPath = request.getContextPath();
		try {
			response.sendRedirect(contextPath + "/login/FlowDiagram/" + data);
		} catch (IOException e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/dataFlowList" })
	public ModelAndView FlowDiagram1() {
		ModelAndView m = new ModelAndView("dataFlowList");
		return m;
	}

//	@RequestMapping(value = { "/getIP" }, method = RequestMethod.POST)
//	public JSONArray viewBranch(ModelMap model, HttpServletRequest request, HttpServletResponse response,
//			HttpSession session) {
//
//		PrintWriter out = null;
//
//		JSONArray command1 = null;
//
//		try {
//			out = response.getWriter();
//			command1 = loginService.getIP();
//			//System.out.println("Command Listing: " + command1);
//			out.print(command1);
//
//		} catch (Exception e) {
//			//System.out.println("Exception in AddDCommandController CommandthreateSuccess method: " + e);
//		} finally {
//			out.close();
//		}
//		// }
//
//		return null;
//
//	}

	@RequestMapping(value = { "/dataflowList/{rule}" }, method = RequestMethod.GET)
	public ModelAndView dataFlowlisting_rule(ModelMap model, @PathVariable("rule") String rule_val,
			HttpServletRequest request, HttpServletResponse response) {
		// //System.out.println("The IP is :- " + rule_val);
		model.addAttribute("rule_val", rule_val);
		ModelAndView m = new ModelAndView("dataFlowList");
		return m;

	}

//	controller
	@RequestMapping(path = "/managescope", method = RequestMethod.GET)
	public void managescope(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		String session_username = request.getParameter("session_username");
		System.out.println("session username " + session_username);
		try {
			JSONArray result = loginService.managescope(session_username);
			PrintWriter out = null;
			out = res.getWriter();
			out.print(result);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}
}
