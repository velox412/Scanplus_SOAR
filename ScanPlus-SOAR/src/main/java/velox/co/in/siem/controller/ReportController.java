package velox.co.in.siem.controller;

import java.io.PrintWriter;
import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.List;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;

import org.json.JSONArray;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.ModelMap;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.servlet.ModelAndView;

import velox.co.in.siem.dao.ReportDao;
import velox.co.in.siem.service.AdminService;
import velox.co.in.siem.service.ReportService;

@Controller
@RequestMapping("/report")
public class ReportController {
	private static final String String = null;
	@Autowired
	ReportService service;

	@Autowired
	ReportDao report_dao;

	@RequestMapping(value = ("/logreport"))
	public ModelAndView logreport() {
		ModelAndView m = new ModelAndView("SysLogReport");
		return m;

	}
	
	@RequestMapping(value = ("/Siemreport"))
	public ModelAndView SiemReport() {
		ModelAndView m = new ModelAndView("siemReport");
		return m;

	}
	
	@RequestMapping(value = ("/CaseReport"))
	public ModelAndView CaseReport() {
		ModelAndView m = new ModelAndView("CaseReport");
		return m;

	}

	@RequestMapping(value = ("/policylog"))
	public ModelAndView policylogreport() {
		ModelAndView m = new ModelAndView("PolicyLogReport");
		return m;

	}

	@RequestMapping(value = ("/severitylog"))
	public ModelAndView severitylogreport() {
		ModelAndView m = new ModelAndView("SeverityLogReport");
		return m;

	}

	@RequestMapping(value = ("/usereventlog"))
	public ModelAndView usereventreport() {
		ModelAndView m = new ModelAndView("UserEventReport");
		return m;

	}

	@RequestMapping(value = ("/mitrelog"))
	public ModelAndView mitreloglogreport() {
		ModelAndView m = new ModelAndView("MitreLogReport");
		return m;

	}

	@RequestMapping(value = ("/dnsreportlog"))
	public ModelAndView dnsreportlog() {
		ModelAndView m = new ModelAndView("DNSReport");
		return m;

	}

	@RequestMapping(value = ("/compliancereportlog"))
	public ModelAndView compliancereportlog() {
		ModelAndView m = new ModelAndView("ComplianceReport");
		return m;

	}

	@RequestMapping(value = ("/threatcorrreport"))
	public ModelAndView threatcorrreport() {
		ModelAndView m = new ModelAndView("ThreatCorrReport");
		return m;

	}

	@RequestMapping(value = ("/anomalylog"))
	public ModelAndView anomalylogreport() {
		ModelAndView m = new ModelAndView("AnomalyLogReport");
		return m;

	}

	@RequestMapping(value = ("/networklog"))
	public ModelAndView networklogreport() {
		ModelAndView m = new ModelAndView("NetworkLogReport");
		return m;

	}

	@RequestMapping(value = ("/activedirlog"))
	public ModelAndView activedirlogreport() {
		ModelAndView m = new ModelAndView("ActiveDirLogReport");
		return m;

	}

	@RequestMapping(value = ("/sharefilelog"))
	public ModelAndView sharefilelogreport() {
		ModelAndView m = new ModelAndView("ShareFileLogReport");
		return m;

	}

	@RequestMapping(value = ("/remediationlog"))
	public ModelAndView remediationreport() {
		ModelAndView m = new ModelAndView("RemediationLogReport");
		return m;

	}

	@RequestMapping(value = ("/useractivityreport"))
	public ModelAndView Useractivityreport() {
		ModelAndView m = new ModelAndView("UserActivityReport");
		return m;

	}
	@RequestMapping(value = ("/userEventreport"))
	public ModelAndView userEventreport() {
		ModelAndView m = new ModelAndView("UserEventActivityReport");
		return m;

	}

	@RequestMapping(value = ("/userauthenticationreport"))
	public ModelAndView Userauthenticationreport() {
		ModelAndView m = new ModelAndView("UserAuthenticationReport");
		return m;

	}

	@RequestMapping(value = ("/actiontakenreport"))
	public ModelAndView ActionTakenReport() {
		ModelAndView m = new ModelAndView("ActionTakenReport");
		return m;

	}

//	@RequestMapping(value = ("/misreport"))
//	public ModelAndView MISReport() {
//		ModelAndView m = new ModelAndView("MISReport");
//		return m;
//
//	}
	@RequestMapping(value = { "/getBranch" }, method = RequestMethod.POST)
	public JSONArray viewBranch(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		PrintWriter out = null;

		JSONArray command1 = null;

		try {
			out = response.getWriter();
			command1 = service.getbranch();
			// //System.out.println("Command Listing: " + command1);
			out.print(command1);

		} catch (Exception e) {
			//System.out.println("Exception in AddDCommandController CommandthreateSuccess method: " + e);
		} finally {
			out.close();
		}
		// }

		return null;

	}
	@RequestMapping(value = { "/getBranchinNode" }, method = RequestMethod.POST)
	public JSONArray getBranchinNode(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		PrintWriter out = null;

		JSONArray command1 = null;

		try {
			out = response.getWriter();
			command1 = service.getBranchinNode();
			// //System.out.println("Command Listing: " + command1);
			out.print(command1);

		} catch (Exception e) {
			//System.out.println("Exception in AddDCommandController CommandthreateSuccess method: " + e);
		} finally {
			out.close();
		}
		// }

		return null;

	}
	
	
	
	@RequestMapping(value = { "/getBranch_createuser" }, method = RequestMethod.POST)
	public JSONArray getBranch_createuser(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		PrintWriter out = null;

		String command1 = null;

		try {
			out = response.getWriter();
			command1 = service.getBranch_createuser();
			// //System.out.println("Command Listing: " + command1);
			out.print(command1);

		} catch (Exception e) {
			//System.out.println("Exception in AddDCommandController CommandthreateSuccess method: " + e);
		} finally {
			out.close();
		}
		// }

		return null;

	}
	
	@RequestMapping(value = { "/getIpEvents" }, method = RequestMethod.POST)
	public JSONArray getIpEvents(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		PrintWriter out = null;

		JSONArray command1 = null;

		try {
			out = response.getWriter();
			command1 = service.getIpEvents();
			// //System.out.println("Command Listing: " + command1);
			out.print(command1);

		} catch (Exception e) {
			//System.out.println("Exception in AddDCommandController CommandthreateSuccess method: " + e);
		} finally {
			out.close();
		}
		// }

		return null;

	}

	@RequestMapping(value = { "/geteventsreport" }, method = RequestMethod.POST)
	public JSONArray viewEvents(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		PrintWriter out = null;

		JSONArray command1 = null;

		try {
			out = response.getWriter();
			command1 = service.getevents();
			// //System.out.println("Command Listing: " + command1);
			out.print(command1);

		} catch (Exception e) {
			//System.out.println("Exception in AddDCommandController CommandthreateSuccess method: " + e);
		} finally {
			out.close();
		}
		// }

		return null;

	}

	@RequestMapping(value = { "/getUsernameForReport" }, method = RequestMethod.POST)
	public JSONArray viewUser(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		PrintWriter out = null;

		JSONArray command1 = null;

		try {
			out = response.getWriter();
			command1 = service.getuser();
			// //System.out.println("Command Listing: " + command1);
			out.print(command1);

		} catch (Exception e) {
			//System.out.println("Exception in AddDCommandController CommandthreateSuccess method: " + e);
		} finally {
			out.close();
		}
		// }

		return null;

	}

	@RequestMapping(value = { "/getTypenameForReport" }, method = RequestMethod.POST)
	public JSONArray viewType(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		PrintWriter out = null;

		JSONArray command1 = null;

		try {
			out = response.getWriter();
			command1 = service.getType();
			//System.out.println("Command Listing: " + command1);
			out.print(command1);

		} catch (Exception e) {
			//System.out.println("Exception in AddDCommandController CommandthreateSuccess method: " + e);
		} finally {
			out.close();
		}
		// }

		return null;

	}

	@RequestMapping(value = { "/getDevicePCName" }, method = RequestMethod.POST)
	public JSONArray viewDevice(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		PrintWriter out = null;

		JSONArray command1 = null;

		try {
			// String branchname = request.getParameter("branchname");
			// //System.out.println("Branch Name:" + branchname);

			String branchName1 = request.getParameter("branchname");
			// //System.out.println("The Branch :- " + branchName1 + " ###" + branchName1);
			out = response.getWriter();
			command1 = service.getDevicePCName(branchName1);
			// //System.out.println("Command Listing: " + command1);
			out.print(command1);

		} catch (Exception e) {
			//System.out.println("Exception in AddDCommandController CommandthreateSuccess method: " + e);
		} finally {
			out.close();
		}
		// }

		return null;

	}

	@RequestMapping(value = { "/getDNSip" }, method = RequestMethod.POST)
	public JSONArray getDNSip(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		PrintWriter out = null;

		JSONArray command1 = null;

		try {
			// String branchname = request.getParameter("branchname");
			// //System.out.println("Branch Name:" + branchname);

			String branchName1 = request.getParameter("branchname");
			// //System.out.println("The Branch :- " + branchName1 + " ###" + branchName1);
			out = response.getWriter();
			command1 = service.getDNSip();
			// //System.out.println("Command Listing: " + command1);
			out.print(command1);

		} catch (Exception e) {
			//System.out.println("Exception in AddDCommandController CommandthreateSuccess method: " + e);
		} finally {
			out.close();
		}
		// }

		return null;

	}

	@RequestMapping(value = { "/getcomplianceIP" }, method = RequestMethod.POST)
	public JSONArray getcomplianceIP(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		PrintWriter out = null;

		JSONArray command1 = null;

		try {
			// String branchname = request.getParameter("branchname");
			// //System.out.println("Branch Name:" + branchname);

			// String branchName1 = request.getParameter("branchname");
			// //System.out.println("The Branch :- " + branchName1 + " ###" + branchName1);
			out = response.getWriter();
			command1 = service.getcomplianceIP();
			// //System.out.println("Command Listing: " + command1);
			out.print(command1);

		} catch (Exception e) {
			//System.out.println("Exception in AddDCommandController CommandthreateSuccess method: " + e);
		} finally {
			out.close();
		}
		// }

		return null;

	}

	@RequestMapping(value = { "/getBranchName" }, method = RequestMethod.POST)
	public JSONArray viewbranch(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		PrintWriter out = null;

		JSONArray command1 = null;

		try {
			// String branchname = request.getParameter("branchname");
			// //System.out.println("Branch Name:" + branchname);

			String branchName1 = request.getParameter("branchname");
			//System.out.println("The Branch :- " + branchName1);
			out = response.getWriter();
			command1 = service.getBranchName(branchName1);
			// //System.out.println("Command Listing: " + command1);
			out.print(command1);

		} catch (Exception e) {
			//System.out.println("Exception in getBranchName CommandthreateSuccess method: " + e);
		} finally {
			out.close();
		}
		// }

		return null;

	}

	@RequestMapping(value = { "/getSubTypeName" }, method = RequestMethod.POST)
	public JSONArray viewSubtype(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		PrintWriter out = null;

		JSONArray command1 = null;

		try {
			// String branchname = request.getParameter("branchname");

			String typeNameName1 = request.getParameter("typeName");
			//System.out.println("Type Name:" + typeNameName1);

			// //System.out.println("The Branch :- " + branchName1 + " ###" + branchName1);
			out = response.getWriter();
			command1 = service.viewSubtype(typeNameName1);
			// //System.out.println("Command Listing: " + command1);
			out.print(command1);

		} catch (Exception e) {
			//System.out.println("Exception in AddDCommandController CommandthreateSuccess method: " + e);
		} finally {
			out.close();
		}
		// }

		return null;

	}

	@RequestMapping(value = { "/getActionName" }, method = RequestMethod.POST)
	public JSONArray viewActionName(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		PrintWriter out = null;

		JSONArray command1 = null;

		try {
			// String branchname = request.getParameter("branchname");
			// //System.out.println("Branch Name:" + branchname);

			String eventName1 = request.getParameter("eventName");
			// //System.out.println("The actionname :- " + eventName1 + " ###" + eventName1);
			out = response.getWriter();
			command1 = service.getActionName(eventName1);
			// //System.out.println("Command Listing: " + command1);
			out.print(command1);

		} catch (Exception e) {
			//System.out.println("Exception in AddDCommandController CommandthreateSuccess method: " + e);
		} finally {
			out.close();
		}
		// }

		return null;

	}

	@RequestMapping(value = { "/logreportlisting" }, method = RequestMethod.POST)
	public JSONArray viewUserList(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		//System.out.println("Inside the getdevice data1 ...!!!");
		PrintWriter out = null;

		JSONArray command1 = null;

		try {
			command1 = new JSONArray();
			out = response.getWriter();
			String FromDate = request.getParameter("FromDate");
			String ToDate = request.getParameter("ToDate");
			String BranchName = request.getParameter("BranchName");
			String DeviceIP = request.getParameter("DeviceIP");
			// //System.out.println("fromDate,ToDate,BranchName,DeviceIP: " + FromDate +
			// ToDate + BranchName + DeviceIP);
			command1 = service.logreportList(FromDate, ToDate, BranchName, DeviceIP);

			// //System.out.println("Command Listing: " + command1);
			// //System.out.println("Command Listing length controller: " +
			// command1.length());
			out.print(command1);

		} catch (Exception e) {
			//System.out.println("Exception in AddDCommandController CommandthreateSuccess method: " + e);
		} finally {
			out.close();
		}
		// }

		return null;

	}
	
	@RequestMapping(value = { "/EvetsAlllisting" }, method = RequestMethod.POST)
	public JSONArray EvetsAlllisting(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		//System.out.println("Inside the EvetsAlllisting data...!!!");
		PrintWriter out = null;

		JSONArray command1 = null;

		try {

			out = response.getWriter();
			String FromDate = request.getParameter("FromDate");
			String ToDate = request.getParameter("ToDate");
			String UserName = request.getParameter("UserName");
			String DeviceIP = request.getParameter("DeviceIP");
			//String SeverityName = request.getParameter("SeverityName");
//			 //System.out.println("fromDate,ToDate,UserName,DeviceIP: " + FromDate + ToDate + UserName + DeviceIP);
			command1 = service.EvetsAlllisting(FromDate, ToDate, UserName, DeviceIP);

			// //System.out.println("Command Listing: " + command1);
			out.print(command1);

		} catch (Exception e) {
			//System.out.println("Exception in AddDCommandController EvetsAlllisting method: " + e);
		} finally {
			out.close();
		}
		// }

		return null;

	}
	
	
	
	
	@RequestMapping(value = { "/EvetsAssignlisting" }, method = RequestMethod.POST)
	public JSONArray EvetsAssignlisting(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		//System.out.println("Inside the EvetsAssignlisting data...!!!");
		PrintWriter out = null;

		JSONArray command1 = null;

		try {

			out = response.getWriter();
			String Ip = request.getParameter("Ip");
			
			command1 = service.EvetsAssignlisting(Ip);

			// //System.out.println("Command Listing: " + command1);
			out.print(command1);

		} catch (Exception e) {
			//System.out.println("Exception in AddDCommandController EvetsAlllisting method: " + e);
		} finally {
			out.close();
		}
		// }

		return null;

	}
	
	
	

	@RequestMapping(value = { "/sharefilelisting" }, method = RequestMethod.POST)
	public JSONArray ShareFileList(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		//System.out.println("Inside the ShareFileList data1 ...!!!");
		PrintWriter out = null;
		JSONArray command1 = null;
		try {
			command1 = new JSONArray();
			out = response.getWriter();
			String FromDate = request.getParameter("FromDate");
			String ToDate = request.getParameter("ToDate");
			String BranchName = request.getParameter("BranchName");
			String DeviceIP = request.getParameter("DeviceIP");
			command1 = service.ShareFileList(FromDate, ToDate, BranchName, DeviceIP);
			out.print(command1);
		} catch (Exception e) {
			//System.out.println("Exception in ShareFileList CommandthreateSuccess method: " + e);
		} finally {
			out.close();
		}
		return null;
	}
	
	@RequestMapping(value = { "/sharefilelisting7777" }, method = RequestMethod.POST)
	public JSONArray SharefileListing777(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		//System.out.println("Inside the ShareFileList data1 ...!!!");
		PrintWriter out = null;
		JSONArray command1 = null;
		try {
			command1 = new JSONArray();
			out = response.getWriter();
			String lastsevendays = request.getParameter("lastsevendays");
			
			command1 = service.SharefileListing777(lastsevendays);
			out.print(command1);
		} catch (Exception e) {
			//System.out.println("Exception in ShareFileList CommandthreateSuccess method: " + e);
		} finally {
			out.close();
		}
		return null;
	}

	@RequestMapping(value = { "/PolicyLogReport" }, method = RequestMethod.POST)
	public JSONArray PolicyList(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		//System.out.println("Inside the getdevice data1 ...!!!");
		PrintWriter out = null;

		JSONArray command1 = null;

		try {

			out = response.getWriter();
			String FromDate = request.getParameter("FromDate");
			String ToDate = request.getParameter("ToDate");
			String BranchName = request.getParameter("BranchName");
			String DeviceIP = request.getParameter("DeviceIP");
			String PolicyName = request.getParameter("PolicyName");
			// //System.out.println("fromDate,ToDate,BranchName,DeviceIP: " + FromDate +
			// ToDate + BranchName + DeviceIP);
			command1 = service.policyreportList(FromDate, ToDate, BranchName, DeviceIP, PolicyName);

			// //System.out.println("Command Listing: "+command1);
			out.print(command1);

		} catch (Exception e) {
			//System.out.println("Exception in AddDCommandController CommandthreateSuccess method: " + e);
		} finally {
			out.close();
		}
		// }

		return null;

	}

	@RequestMapping(value = { "/ActionTakenReportList" }, method = RequestMethod.POST)
	public JSONArray ActionTakenList(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		//System.out.println("Inside the getdevice data1 ...!!!");
		PrintWriter out = null;

		JSONArray command1 = null;

		try {

			out = response.getWriter();
			String FromDate = request.getParameter("FromDate");
			String ToDate = request.getParameter("ToDate");
			String BranchName = request.getParameter("BranchName");
			String DeviceIP = request.getParameter("DeviceIP");

			// //System.out.println("fromDate,ToDate,BranchName,DeviceIP: " + FromDate +
			// ToDate + DeviceIP + DeviceIP);
			command1 = service.actiontakenreportList(FromDate, ToDate, BranchName, DeviceIP);

			// //System.out.println("Command Listing: " + command1);
			out.print(command1);

		} catch (Exception e) {
			//System.out.println("Exception in AddDCommandController CommandthreateSuccess method: " + e);
		} finally {
			out.close();
		}
		// }

		return null;

	}

//	@RequestMapping(value = { "/MISReportList" }, method = RequestMethod.POST)
//	public JSONArray MISReportList(ModelMap model, HttpServletRequest request, HttpServletResponse response,
//			HttpSession session) {
//		////System.out.println("Inside the getdevice data1 ...!!!");
//		PrintWriter out = null;
//
//	JSONArray command1 = null;
//
//		try {
//
//			out = response.getWriter();
//			String FromDate = request.getParameter("FromDate");
//			String ToDate = request.getParameter("ToDate");
//			String BranchName = request.getParameter("BranchName");
//			String DeviceIP = request.getParameter("DeviceIP");
//			
//		//	//System.out.println("fromDate,ToDate,BranchName,DeviceIP: " + FromDate + ToDate + BranchName + DeviceIP);
//			command1 = service.misreportList(FromDate, ToDate, BranchName, DeviceIP);
//
//			//System.out.println("Command Listing length controller: " + command1.length());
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
	@RequestMapping(value = { "/SeverityLogReportList" }, method = RequestMethod.POST)
	public JSONArray SeverityList(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		//System.out.println("Inside the getdevice data1 ...!!!");
		PrintWriter out = null;

		JSONArray command1 = null;

		try {

			out = response.getWriter();
			String FromDate = request.getParameter("FromDate");
			String ToDate = request.getParameter("ToDate");
			String BranchName = request.getParameter("BranchName");
			String DeviceIP = request.getParameter("DeviceIP");
			String SeverityName = request.getParameter("SeverityName");
			// //System.out.println("fromDate,ToDate,BranchName,DeviceIP: " + FromDate +
			// ToDate + BranchName + DeviceIP);
			command1 = service.severityreportList(FromDate, ToDate, BranchName, DeviceIP, SeverityName);

			// //System.out.println("Command Listing: " + command1);
			out.print(command1);

		} catch (Exception e) {
			//System.out.println("Exception in AddDCommandController CommandthreateSuccess method: " + e);
		} finally {
			out.close();
		}
		// }

		return null;

	}

	@RequestMapping(value = { "/useractivityreportlisting" }, method = RequestMethod.POST)
	public JSONArray UserActivityList(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		//System.out.println("Inside the getdevice data1 ...!!!");
		PrintWriter out = null;

		JSONArray command1 = null;

		try {

			out = response.getWriter();
			String FromDate = request.getParameter("FromDate");
			String ToDate = request.getParameter("ToDate");
			String userName = request.getParameter("userName");
			String action = request.getParameter("action");
			// //System.out.println("fromDate,ToDate,BranchName,DeviceIP: " + FromDate +
			// ToDate + userName + action);
			command1 = service.useractivityreportList(FromDate, ToDate, userName, action);

			// //System.out.println("Command Listing: "+command1);
			out.print(command1);

		} catch (Exception e) {
			//System.out.println("Exception in AddDCommandController CommandthreateSuccess method: " + e);
		} finally {
			out.close();
		}
		// }

		return null;

	}

	@RequestMapping(value = { "/userauthenticatereportlisting" }, method = RequestMethod.POST)
	public JSONArray UserAuthenticationList(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		//System.out.println("Inside the UserAuthenticationList data1 ...!!!");
		PrintWriter out = null;

		JSONArray command1 = null;

		try {

			out = response.getWriter();
			String FromDate = request.getParameter("FromDate");
			String ToDate = request.getParameter("ToDate");
			String typeName = request.getParameter("typeName");
			String subtype = request.getParameter("subtype");
			//System.out.println("fromDate,ToDate,typeName,subtype: " + FromDate + ToDate + typeName + subtype);
			command1 = service.UserAuthenticationList(FromDate, ToDate, typeName, subtype);

			// //System.out.println("Command Listing: "+command1);
			out.print(command1);

		} catch (Exception e) {
			//System.out.println("Exception in UserAuthenticationList CommandthreateSuccess method: " + e);
		} finally {
			out.close();
		} // }

		return null;

	}

	@RequestMapping(value = { "/reportareachart" }, method = RequestMethod.POST)
	public String chartWise(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		////System.out.println("Inside thebarchart data1 ...!!!");
		PrintWriter out = null;

		JSONArray commandchart = null;

		try {

			Object para = session.getAttribute("parameter");
			String parameter = para.toString();
			out = response.getWriter();
			commandchart = service.areachart(parameter);
			out.print(commandchart);
			
		} catch (Exception e) {
			//System.out.println("Exception in AddDCommandController CommandthreateSuccess method: " + e);
		} finally {
			out.close();
		}
		return null;

	}

	@RequestMapping(value = { "/scanninglisting" }, method = RequestMethod.POST)
	public void scanninglisting(ModelMap model, HttpServletRequest request, HttpServletResponse response) {
		//System.out.println("scanninglisting Success.....");

		String branch = request.getParameter("BranchName");
		String ip = request.getParameter("DeviceIP");
		JSONArray array = null;
		PrintWriter out = null;

		// //System.out.println("The branch list :- " + branch);
		// //System.out.println("The ip list :- " + ip);
		try {
			out = response.getWriter();
			array = new JSONArray();
			array = service.applyGetIpAddresses(branch, ip);
			// //System.out.println("IpAddress " + array);
			out.print(array);
		} catch (Exception e) {
			//System.out.println("Exception in apply maintenance policy controller :- " + e);
			e.printStackTrace();
		} finally {
			out.close();
		}
//		return "/ATM/parameter/applyingApplicationWhitelistPolicy";
	}

	@RequestMapping(value = { "/GetIpToRunPolicy" }, method = { RequestMethod.POST })
	public void GetIpToRunPolicy(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession httpsession) {
		String atmid = request.getParameter("atmid");
		String srno = request.getParameter("srno");
		// //System.out.println("ip list :-" + atmid);
		String ipandoem = service.GetIpToRunPolicy(atmid);
		// //System.out.println("IP address and OEM::::" + ipandoem);
		String[] split = ipandoem.split("~");
		String ipAddress = split[0];
//		String oem = split[1];
		// //System.out.println("set val ip:::" + ipAddress);
		PrintWriter out = null;
//		String status = null;
		try {
			out = response.getWriter();
			//System.out.println("The responce is :- " + String.valueOf(srno) + "~" + ipAddress);
			out.print(String.valueOf(srno) + "~" + ipAddress);
		} catch (Exception e) {
			//System.out.println("Exception in apply maintenance policy :- " + e);
			e.printStackTrace();
		} finally {
			out.close();
		}
//		return "/ATM/parameter/applyingApplicationWhitelistPolicy";
	}

	@RequestMapping(value = { "/applyApplicationPolicy" }, method = RequestMethod.POST)
	public void applyApplicationPolicy(ModelMap model, HttpServletRequest req, HttpServletResponse res,
			HttpSession session) {
		PrintWriter out = null;
		String ipaddress = req.getParameter("ipaddress");
		// String policyname = req.getParameter("policyname");
		/// //System.out.println("policynames Issssssssssss:- " + policyname);
		// //System.out.println("ipaddress=" + ipaddress);
		String branchOemAndAtm = "", branch = "", oem = "", atmId = "";
		String ret = "", returnString = "";
		String username = "";
		try {

			ret = service.applyApplicationPolicy(ipaddress);
			// //System.out.println("Result is::::: " + ret);
			if (ret.equals("success")) {
				model.addAttribute("add", "success");
				returnString = "Successful";
				// //System.out.println("Adding to syslog...");
				SimpleDateFormat formatter1 = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
				String ctime1 = null;
				Date date1 = null;
				String timestamp1 = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss").format(new java.util.Date());
				try {
					DateFormat sdf1 = new SimpleDateFormat("HH:mm:ss");
					date1 = formatter1.parse(timestamp1);
					// //System.out.println("timstamp=" + date1);
					ctime1 = sdf1.format(date1);
				} catch (Exception e) {
					System.err.println("exception in date convert:" + e);
				}

			} else if (ret.equals("clientfail")) {
				// //System.out.println("clientfail return=" + ret);
				model.addAttribute("add", "clientfail");
				returnString = "Client Isn't Communicating";
				SimpleDateFormat formatter1 = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
				String ctime1 = null;
				Date date1 = null;
				String timestamp1 = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss").format(new java.util.Date());
				try {
					DateFormat sdf1 = new SimpleDateFormat("HH:mm:ss");
					date1 = formatter1.parse(timestamp1);
					//System.out.println("timstamp=" + date1);
					ctime1 = sdf1.format(date1);
				} catch (Exception e) {
					System.err.println("exception in date convert:" + e);
				}

			} else {
				model.addAttribute("add", "error");
				returnString = "An Error Occurred";
				SimpleDateFormat formatter1 = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
				String ctime1 = null;
				Date date1 = null;
				String timestamp1 = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss").format(new java.util.Date());
				try {
					DateFormat sdf1 = new SimpleDateFormat("HH:mm:ss");
					date1 = formatter1.parse(timestamp1);
					//System.out.println("timstamp=" + date1);
					ctime1 = sdf1.format(date1);
				} catch (Exception e) {
					System.err.println("exception in date convert:" + e);
				}

			}
			// //System.out.println("The value of returnString::::" + returnString);
			// //System.out.println("The values before the execution:::::");

			out = res.getWriter();
			out.print(returnString);
			//System.out.println("The response is:-----" + returnString);
		} catch (Exception e) {
			// TODO: handle exception
			//System.out.println("Exception occurred here::::" + e);
		}

	}

	/* Snehal Nikam */

	@RequestMapping(value = { "/MitreLogReportList" }, method = RequestMethod.POST)
	public JSONArray MitreList(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		//System.out.println("Inside the MitreList data1 ...!!!");
		PrintWriter out = null;

		JSONArray command1 = null;

		try {

			out = response.getWriter();
			String FromDate = request.getParameter("FromDate");
			String ToDate = request.getParameter("ToDate");
			String BranchName = request.getParameter("BranchName");
			String DeviceIP = request.getParameter("DeviceIP");
			String SubtypeName = request.getParameter("SubtypeName");
			//System.out.println("SubtypeName== " + SubtypeName);

			command1 = service.MitreList(FromDate, ToDate, BranchName, DeviceIP, SubtypeName);

			// //System.out.println("Command Listing: " + command1);
			out.print(command1);

		} catch (Exception e) {
			//System.out.println("Exception in MitreList CommandthreateSuccess method: " + e);
		} finally {
			out.close();
		}
		// }

		return null;

	}

	@RequestMapping(value = { "/AnomalyLogReportList" }, method = RequestMethod.POST)
	public JSONArray AnomalyList(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		//System.out.println("Inside the AnomalyList data1 ...!!!");
		PrintWriter out = null;

		JSONArray command1 = null;

		try {

			out = response.getWriter();
			String FromDate = request.getParameter("FromDate");
			String ToDate = request.getParameter("ToDate");
			String BranchName = request.getParameter("BranchName");
			String DeviceIP = request.getParameter("DeviceIP");

			command1 = service.AnomalyList(FromDate, ToDate, BranchName, DeviceIP);

			// //System.out.println("Command Listing: " + command1);
			out.print(command1);

		} catch (Exception e) {
			//System.out.println("Exception in AnomalyList CommandthreateSuccess method: " + e);
		} finally {
			out.close();
		}
		// }

		return null;

	}

	@RequestMapping(value = { "/NetworkLogReportList" }, method = RequestMethod.POST)
	public JSONArray NetworkList(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		//System.out.println("Inside the NetworkList data1 ...!!!");
		PrintWriter out = null;

		JSONArray command1 = null;

		try {

			out = response.getWriter();
			String FromDate = request.getParameter("FromDate");
			String ToDate = request.getParameter("ToDate");
			String BranchName = request.getParameter("BranchName");
			String DeviceIP = request.getParameter("DeviceIP");

			command1 = service.NetworkList(FromDate, ToDate, BranchName, DeviceIP);

			// //System.out.println("Command Listing: " + command1);
			out.print(command1);

		} catch (Exception e) {
			//System.out.println("Exception in NetworkList CommandthreateSuccess method: " + e);
		} finally {
			out.close();
		}
		// }

		return null;

	}

	@RequestMapping(value = { "/ActiveLogReportList" }, method = RequestMethod.POST)
	public JSONArray ActiveDirList(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		//System.out.println("Inside the ActiveDirList data1 ...!!!");
		PrintWriter out = null;

		JSONArray command1 = null;

		try {

			out = response.getWriter();
			String FromDate = request.getParameter("FromDate");
			String ToDate = request.getParameter("ToDate");
			String BranchName = request.getParameter("BranchName");
			String DeviceIP = request.getParameter("DeviceIP");

			command1 = service.ActiveDirList(FromDate, ToDate, BranchName, DeviceIP);

			// //System.out.println("Command Listing: " + command1);
			out.print(command1);

		} catch (Exception e) {
			//System.out.println("Exception in ActiveDirList CommandthreateSuccess method: " + e);
		} finally {
			out.close();
		}
		// }

		return null;

	}

	@RequestMapping(value = { "/remediationList" }, method = RequestMethod.POST)
	public JSONArray RemediationList(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		//System.out.println("Inside the RemediationList data1 ...!!!");
		PrintWriter out = null;

		JSONArray command1 = null;

		try {

			out = response.getWriter();
			String FromDate = request.getParameter("FromDate");
			String ToDate = request.getParameter("ToDate");
			String BranchName = request.getParameter("BranchName");
			String DeviceIP = request.getParameter("DeviceIP");

			// //System.out.println("fromDate,ToDate,BranchName,DeviceIP: " + FromDate +
			// ToDate + DeviceIP + DeviceIP);
			command1 = service.RemediationList(FromDate, ToDate, BranchName, DeviceIP);

			// //System.out.println("Command Listing: " + command1);
			out.print(command1);

		} catch (Exception e) {
			//System.out.println("Exception in RemediationList CommandthreateSuccess method: " + e);
		} finally {
			out.close();
		}
		// }

		return null;

	}

	@RequestMapping(value = ("/maliciousnetwork"))
	public ModelAndView maliciousnetwork() {
		ModelAndView m = new ModelAndView("MaliciousNetwork");
		return m;

	}

	@RequestMapping(value = { "/MaliciousNetworkListing" }, method = RequestMethod.POST)
	public JSONArray maliciousNetworkListing(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		//System.out.println("Inside the RemediationList data1 ...!!!");
		PrintWriter out = null;
		JSONArray command1 = null;
		try {
			out = response.getWriter();
			String FromDate = request.getParameter("FromDate");
			String ToDate = request.getParameter("ToDate");
			String BranchName = request.getParameter("BranchName");
			String DeviceIP = request.getParameter("DeviceIP");
			command1 = report_dao.maliciousNetworkListing(FromDate, ToDate, BranchName, DeviceIP);
			out.print(command1);
		} catch (Exception e) {
			//System.out.println("Exception in RemediationList CommandthreateSuccess method: " + e);
		} finally {
			out.close();
		}
		return null;

	}

	@RequestMapping(value = ("/filedeletionalert"))
	public ModelAndView filedeletionalert() {
		ModelAndView m = new ModelAndView("FileDeletionAlertReport");
		return m;

	}

	@RequestMapping(value = { "/FileDeletionListing" }, method = RequestMethod.POST)
	public JSONArray fileDeletionListing(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		//System.out.println("Inside the RemediationList data1 ...!!!");
		PrintWriter out = null;
		JSONArray command1 = null;
		try {
			out = response.getWriter();
			String FromDate = request.getParameter("FromDate");
			String ToDate = request.getParameter("ToDate");
			String BranchName = request.getParameter("BranchName");
			String DeviceIP = request.getParameter("DeviceIP");
			command1 = report_dao.fileDeletionListing(FromDate, ToDate, BranchName, DeviceIP);
			out.print(command1);
		} catch (Exception e) {
			//System.out.println("Exception in RemediationList CommandthreateSuccess method: " + e);
		} finally {
			out.close();
		}
		return null;

	}

	@RequestMapping(value = { "/TopShareFile" }, method = RequestMethod.POST)
	public String shareeventuserlist(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		//System.out.println("Inside the TopShareFile ...!!!");
		PrintWriter out = null;
		JSONArray command1 = null;
		try {
			String FromDate = request.getParameter("FromDate");
			String ToDate = request.getParameter("ToDate");
			out = response.getWriter();
			command1 = report_dao.getTopShareFile(FromDate, ToDate);
			out.print(command1);
		} catch (Exception e) {
			//System.out.println("Exception in TopShareFile method: " + e);
		} finally {
			out.close();
		}
		return null;

	}

	@RequestMapping(value = { "/MaliciousNetworkChart" }, method = RequestMethod.POST)
	public String MaliciousNetworkChart(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		PrintWriter out = null;
		JSONArray command1 = null;
		try {
			String FromDate = request.getParameter("FromDate");
			String ToDate = request.getParameter("ToDate");
			String DeviceIP = request.getParameter("DeviceIP");
			out = response.getWriter();
			command1 = report_dao.MaliciousNetworkChart(FromDate, ToDate, DeviceIP);

			// //System.out.println("Command Listing dashboardthreateventdetails: "+command1);
			out.print(command1);

		} catch (Exception e) {
			//System.out.println("Exception in ADdevicetypePie  method: " + e);
		} finally {
			out.close();
		}

		return null;

	}

	@RequestMapping(value = { "/getNatworkGhraph" }, method = RequestMethod.POST)
	public String getNatworkGhraph(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		//System.out.println("Inside thebarchart data1 ...!!!");
		PrintWriter out = null;
		JSONArray commandchart = null;
		try {
			String FromDate = request.getParameter("FromDate");
			String ToDate = request.getParameter("ToDate");
			String deviceIP = request.getParameter("DeviceIP");
			out = response.getWriter();
			commandchart = report_dao.getNatworkGhraph(FromDate, ToDate, deviceIP);
			out.print(commandchart);
		} catch (Exception e) {
			//System.out.println("Exception in AddDCommandController CommandthreateSuccess method: " + e);
		} finally {
			out.close();
		}
		return null;
	}

	@RequestMapping(value = { "/MaliciousNetworkDestIPChart" }, method = RequestMethod.POST)
	public String MaliciousNetworkDestIPChart(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		PrintWriter out = null;
		JSONArray command1 = null;
		try {
			String FromDate = request.getParameter("FromDate");
			String ToDate = request.getParameter("ToDate");
			String DeviceIP = request.getParameter("DeviceIP");
			out = response.getWriter();
			command1 = report_dao.MaliciousNetworkDestIPChart(FromDate, ToDate, DeviceIP);

			// //System.out.println("Command Listing dashboardthreateventdetails: "+command1);
			out.print(command1);

		} catch (Exception e) {
			//System.out.println("Exception in ADdevicetypePie  method: " + e);
		} finally {
			out.close();
		}

		return null;

	}

	@RequestMapping(value = { "/NetworkFileShareChart" }, method = RequestMethod.POST)
	public String NetworkFileShareChart(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		PrintWriter out = null;
		JSONArray command1 = null;
		try {
			String FromDate = request.getParameter("FromDate");
			String ToDate = request.getParameter("ToDate");
			String DeviceIP = request.getParameter("DeviceIP");
			out = response.getWriter();
			command1 = report_dao.NetworkFileShareChart(FromDate, ToDate, DeviceIP);

			// //System.out.println("Command Listing dashboardthreateventdetails: "+command1);
			out.print(command1);

		} catch (Exception e) {
			//System.out.println("Exception in ADdevicetypePie  method: " + e);
		} finally {
			out.close();
		}

		return null;

	}
	
	@RequestMapping(value = { "/NetworkFileShareChart777" }, method = RequestMethod.POST)
	public String NetworkfileshareChart777(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		PrintWriter out = null;
		JSONArray command1 = null;
		try {
			String lastsevendays = request.getParameter("lastsevendays");
			
			out = response.getWriter();
			command1 = report_dao.NetworkfileshareChart777(lastsevendays);

			// //System.out.println("Command Listing dashboardthreateventdetails: "+command1);
			out.print(command1);

		} catch (Exception e) {
			//System.out.println("Exception in ADdevicetypePie  method: " + e);
		} finally {
			out.close();
		}

		return null;

	}
	
	@RequestMapping(value = { "/NetworkShareFileTypeChart" }, method = RequestMethod.POST)
	public String NetworkShareFileTypeChart(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		PrintWriter out = null;
		JSONArray command1 = null;
		try {
			String FromDate = request.getParameter("FromDate");
			String ToDate = request.getParameter("ToDate");
			String DeviceIP = request.getParameter("DeviceIP");
			out = response.getWriter();
			command1 = report_dao.NetworkShareFileTypeChart(FromDate, ToDate, DeviceIP);

			// //System.out.println("Command Listing dashboardthreateventdetails: "+command1);
			out.print(command1);

		} catch (Exception e) {
			//System.out.println("Exception in ADdevicetypePie  method: " + e);
		} finally {
			out.close();
		}

		return null;

	}
	
	@RequestMapping(value = { "/NetworkShareFileTypeChart777" }, method = RequestMethod.POST)
	public String NetworkSharefileTypechart777(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		PrintWriter out = null;
		JSONArray command1 = null;
		try {
			String lastsevendays = request.getParameter("lastsevendays");
		
			out = response.getWriter();
			command1 = report_dao.NetworkSharefileTypechart777(lastsevendays);

			// //System.out.println("Command Listing dashboardthreateventdetails: "+command1);
			out.print(command1);

		} catch (Exception e) {
			//System.out.println("Exception in ADdevicetypePie  method: " + e);
		} finally {
			out.close();
		}

		return null;

	}
	
	
	

	@RequestMapping(value = { "/NetworkFileShareBarGhraph" }, method = RequestMethod.POST)
	public String NetworkFileShareBarGhraph(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		//System.out.println("Inside thebarchart data1 ...!!!");
		PrintWriter out = null;
		JSONArray commandchart = null;
		try {
			String FromDate = request.getParameter("FromDate");
			String ToDate = request.getParameter("ToDate");
			String deviceIP = request.getParameter("DeviceIP");
			out = response.getWriter();
			commandchart = report_dao.NetworkFileShareBarGhraph(FromDate, ToDate, deviceIP);
			out.print(commandchart);
		} catch (Exception e) {
			//System.out.println("Exception in AddDCommandController CommandthreateSuccess method: " + e);
		} finally {
			out.close();
		}
		return null;
	}

	@RequestMapping(value = { "/SharedFileChart" }, method = RequestMethod.POST)
	public String SharedFileChart(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		PrintWriter out = null;
		JSONArray command1 = null;
		try {
			String FromDate = request.getParameter("FromDate");
			String ToDate = request.getParameter("ToDate");
			String DeviceIP = request.getParameter("DeviceIP");
			out = response.getWriter();
			command1 = report_dao.SharedFileChart(FromDate, ToDate, DeviceIP);

			// //System.out.println("Command Listing dashboardthreateventdetails: "+command1);
			out.print(command1);

		} catch (Exception e) {
			//System.out.println("Exception in ADdevicetypePie  method: " + e);
		} finally {
			out.close();
		}

		return null;

	}

	@RequestMapping(value = { "/DNSReportList" }, method = RequestMethod.POST)
	public JSONArray DNSReportList(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		//System.out.println("Inside the DNSReportList data1 ...!!!");
		PrintWriter out = null;

		JSONArray command1 = null;

		try {

			out = response.getWriter();
			String FromDate = request.getParameter("FromDate");
			String ToDate = request.getParameter("ToDate");
			// String BranchName = request.getParameter("BranchName");
			String DeviceIP = request.getParameter("DeviceIP");
			String SubtypeName = request.getParameter("SubtypeName");
			//System.out.println("SubtypeName== " + SubtypeName);

			command1 = service.DNSReportList(FromDate, ToDate, DeviceIP, SubtypeName);

			// //System.out.println("Command Listing: " + command1);
			out.print(command1);

		} catch (Exception e) {
			//System.out.println("Exception in MitreList CommandthreateSuccess method: " + e);
		} finally {
			out.close();
		}
		// }

		return null;

	}

	@RequestMapping(value = { "/ComplianceReportList" }, method = RequestMethod.POST)
	public JSONArray ComplianceReportList(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		//System.out.println("Inside the ComplianceReportList data1 ...!!!");
		PrintWriter out = null;

		JSONArray command1 = null;

		try {

			out = response.getWriter();
			String FromDate = request.getParameter("FromDate");
			String ToDate = request.getParameter("ToDate");
			// String BranchName = request.getParameter("BranchName");
			String DeviceIP = request.getParameter("DeviceIP");
			String typeName = request.getParameter("typeName");
			//System.out.println("typeName== " + typeName);

			command1 = service.ComplianceReportList(FromDate, ToDate, DeviceIP, typeName);

			// //System.out.println("Command Listing: " + command1);
			out.print(command1);

		} catch (Exception e) {
			//System.out.println("Exception in MitreList CommandthreateSuccess method: " + e);
		} finally {
			out.close();
		}
		// }

		return null;

	}

	@RequestMapping(value = { "/ThreatCorrList" }, method = RequestMethod.POST)
	public JSONArray ThreatCorrList(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		//System.out.println("Inside the ComplianceReportList data1 ...!!!");
		PrintWriter out = null;

		JSONArray command1 = null;

		try {

			out = response.getWriter();
			String FromDate = request.getParameter("FromDate");
			String ToDate = request.getParameter("ToDate");
			// String BranchName = request.getParameter("BranchName");
			String DeviceIP = request.getParameter("DeviceIP");
			// String typeName = request.getParameter("typeName");
			// //System.out.println("typeName== " + typeName);

			command1 = service.ThreatCorrList(FromDate, ToDate, DeviceIP);

			// //System.out.println("Command Listing: " + command1);
			out.print(command1);

		} catch (Exception e) {
			//System.out.println("Exception in MitreList CommandthreateSuccess method: " + e);
		} finally {
			out.close();
		}
		// }

		return null;

	}

	@RequestMapping(value = { "/getAllDeviceIp" }, method = RequestMethod.POST)
	public JSONArray getAllDeviceIp(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		PrintWriter out = null;

		JSONArray command1 = null;

		try {

			out = response.getWriter();
			command1 = service.getAllDeviceIp();

			out.print(command1);

		} catch (Exception e) {
			//System.out.println("Exception in AddDCommandController CommandthreateSuccess method: " + e);
		} finally {
			out.close();
		}
		// }

		return null;

	}

	@RequestMapping(value = { "/ThreatcorrChart" }, method = RequestMethod.POST)
	public String ThreatcorrChart(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		PrintWriter out = null;
		JSONArray command1 = null;
		try {
			String FromDate = request.getParameter("FromDate");
			String ToDate = request.getParameter("ToDate");
			String DeviceIP = request.getParameter("DeviceIP");
			out = response.getWriter();
			command1 = report_dao.ThreatcorrChart(FromDate, ToDate, DeviceIP);

			// //System.out.println("Command Listing dashboardthreateventdetails: "+command1);
			out.print(command1);

		} catch (Exception e) {
			//System.out.println("Exception in ADdevicetypePie  method: " + e);
		} finally {
			out.close();
		}

		return null;

	}

	@RequestMapping(value = { "/ThreatCorreDestIPChart" }, method = RequestMethod.POST)
	public String ThreatCorreDestIPChart(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		PrintWriter out = null;
		JSONArray command1 = null;
		try {
			String FromDate = request.getParameter("FromDate");
			String ToDate = request.getParameter("ToDate");
			String DeviceIP = request.getParameter("DeviceIP");
			out = response.getWriter();
			command1 = report_dao.ThreatCorreDestIPChart(FromDate, ToDate, DeviceIP);

			// //System.out.println("Command Listing dashboardthreateventdetails: "+command1);
			out.print(command1);

		} catch (Exception e) {
			//System.out.println("Exception in ADdevicetypePie  method: " + e);
		} finally {
			out.close();
		}

		return null;

	}

	@RequestMapping(value = { "/getThreatcorrGhraph" }, method = RequestMethod.POST)
	public String getThreatcorrGhraph(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		//System.out.println("Inside thebarchart data1 ...!!!");
		PrintWriter out = null;
		JSONArray commandchart = null;
		try {
			String FromDate = request.getParameter("FromDate");
			String ToDate = request.getParameter("ToDate");
			String deviceIP = request.getParameter("DeviceIP");
			out = response.getWriter();
			commandchart = report_dao.getThreatcorrGhraph(FromDate, ToDate, deviceIP);
			out.print(commandchart);
		} catch (Exception e) {
			//System.out.println("Exception in AddDCommandController CommandthreateSuccess method: " + e);
		} finally {
			out.close();
		}
		return null;
	}

	@RequestMapping(value = { "/ActivDirectoryChart" }, method = RequestMethod.POST)
	public String ActivDirectoryChart(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		PrintWriter out = null;
		JSONArray command1 = null;
		try {
			String FromDate = request.getParameter("FromDate");
			String ToDate = request.getParameter("ToDate");
			String DeviceIP = request.getParameter("DeviceIP");
			out = response.getWriter();
			command1 = report_dao.ActivDirectoryChart(FromDate, ToDate, DeviceIP);

			// //System.out.println("Command Listing dashboardthreateventdetails: "+command1);
			out.print(command1);

		} catch (Exception e) {
			//System.out.println("Exception in ADdevicetypePie  method: " + e);
		} finally {
			out.close();
		}

		return null;

	}

	@RequestMapping(value = { "/ActiveDirectSouIPChart" }, method = RequestMethod.POST)
	public String ActiveDirectSouIPChart(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		PrintWriter out = null;
		JSONArray command1 = null;
		try {
			String FromDate = request.getParameter("FromDate");
			String ToDate = request.getParameter("ToDate");
			String DeviceIP = request.getParameter("DeviceIP");
			out = response.getWriter();
			command1 = report_dao.ActiveDirectSouIPChart(FromDate, ToDate, DeviceIP);

			// //System.out.println("Command Listing dashboardthreateventdetails: "+command1);
			out.print(command1);

		} catch (Exception e) {
			//System.out.println("Exception in ADdevicetypePie  method: " + e);
		} finally {
			out.close();
		}

		return null;

	}

	@RequestMapping(value = { "/ActiveDirectoryGhraph" }, method = RequestMethod.POST)
	public String ActiveDirectoryGhraph(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
//		//System.out.println("Inside ActiveDirectoryGhraph data1 ...!!!");
		PrintWriter out = null;
		JSONArray commandchart = null;
		try {
			String FromDate = request.getParameter("FromDate");
			String ToDate = request.getParameter("ToDate");
			String deviceIP = request.getParameter("DeviceIP");
			out = response.getWriter();
			commandchart = report_dao.ActiveDirectoryGhraph(FromDate, ToDate, deviceIP);
			out.print(commandchart);
		} catch (Exception e) {
			//System.out.println("Exception in AddDCommandController CommandthreateSuccess method: " + e);
		} finally {
			out.close();
		}
		return null;
	}

	@RequestMapping(value = { "/ActiveDirectoryList" }, method = RequestMethod.POST)
	public JSONArray ActiveDirectoryList(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
//		//System.out.println("Inside the ComplianceReportList data1 ...!!!");
		PrintWriter out = null;

		JSONArray command1 = null;

		try {

			out = response.getWriter();
			String FromDate = request.getParameter("FromDate");
			String ToDate = request.getParameter("ToDate");
			// String BranchName = request.getParameter("BranchName");
			String DeviceIP = request.getParameter("DeviceIP");
			// String typeName = request.getParameter("typeName");
			// //System.out.println("typeName== " + typeName);

			command1 = service.ActiveDirectoryList(FromDate, ToDate, DeviceIP);

			// //System.out.println("Command Listing: " + command1);
			out.print(command1);

		} catch (Exception e) {
			//System.out.println("Exception in MitreList CommandthreateSuccess method: " + e);
		} finally {
			out.close();
		}
		// }

		return null;

	}

	@RequestMapping(value = { "/getUser" }, method = RequestMethod.POST)
	public JSONArray getUser(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		PrintWriter out = null;

		JSONArray command1 = null;

		try {
			out = response.getWriter();
			command1 = report_dao.getUser();
			// //System.out.println("Command Listing: " + command1);
			out.print(command1);

		} catch (Exception e) {
			//System.out.println("Exception in AddDCommandController CommandthreateSuccess method: " + e);
		} finally {
			out.close();
		}
		// }

		return null;

	}
	@RequestMapping(value = { "/getDeviceIp1" }, method = RequestMethod.POST)
	public JSONArray getDeviceIp1(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		PrintWriter out = null;

		JSONArray command1 = null;

		try {
			// String branchname = request.getParameter("branchname");
			// //System.out.println("Branch Name:" + branchname);

			//String branchName1 = request.getParameter("branchname");
			// //System.out.println("The Branch :- " + branchName1 + " ###" + branchName1);
			out = response.getWriter();
			command1 = report_dao.getDeviceIp1();
			// //System.out.println("Command Listing: " + command1);
			out.print(command1);

		} catch (Exception e) {
			//System.out.println("Exception in AddDCommandController CommandthreateSuccess method: " + e);
		} finally {
			out.close();
		}
		// }

		return null;

	}
	
	
	@RequestMapping(value = { "/getUser1" }, method = RequestMethod.POST)
	public JSONArray getUser1(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		PrintWriter out = null;

		JSONArray command1 = null;

		try {
			out = response.getWriter();
			command1 = report_dao.getUser1();
			// //System.out.println("Command Listing: " + command1);
			out.print(command1);

		} catch (Exception e) {
			//System.out.println("Exception in AddDCommandController CommandthreateSuccess method: " + e);
		} finally {
			out.close();
		}
		// }

		return null;

	}
	@RequestMapping(value = { "/getDeviceIp" }, method = RequestMethod.POST)
	public JSONArray getDeviceip(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		PrintWriter out = null;

		JSONArray command1 = null;

		try {
			// String branchname = request.getParameter("branchname");
			// //System.out.println("Branch Name:" + branchname);

			//String branchName1 = request.getParameter("branchname");
			// //System.out.println("The Branch :- " + branchName1 + " ###" + branchName1);
			out = response.getWriter();
			command1 = report_dao.getDeviceip();
			// //System.out.println("Command Listing: " + command1);
			out.print(command1);

		} catch (Exception e) {
			//System.out.println("Exception in AddDCommandController CommandthreateSuccess method: " + e);
		} finally {
			out.close();
		}
		// }

		return null;

	}

	
	@RequestMapping(value = { "/UserEventReportList" }, method = RequestMethod.POST)
	public JSONArray UserEventReportList(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		//System.out.println("Inside the UserEventReportList data...!!!");
		PrintWriter out = null;

		JSONArray command1 = null;

		try {

			out = response.getWriter();
			String FromDate = request.getParameter("FromDate");
			String ToDate = request.getParameter("ToDate");
			String UserName = request.getParameter("UserName");
			String DeviceIP = request.getParameter("DeviceIP");
			//String SeverityName = request.getParameter("SeverityName");
//			 //System.out.println("fromDate,ToDate,UserName,DeviceIP: " + FromDate + ToDate + UserName + DeviceIP);
			command1 = service.UserEventReportList(FromDate, ToDate, UserName, DeviceIP);

			// //System.out.println("Command Listing: " + command1);
			out.print(command1);

		} catch (Exception e) {
			//System.out.println("Exception in AddDCommandController CommandthreateSuccess method: " + e);
		} finally {
			out.close();
		}
		// }

		return null;

	}
	@RequestMapping(value = { "/getUserEventOnEvent" }, method = RequestMethod.POST)
	public JSONArray getUserEventOnEvent(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		PrintWriter out = null;

		JSONArray command1 = null;

		try {
			out = response.getWriter();
			command1 = report_dao.getUserEventOnEvent();
			// //System.out.println("Command Listing: " + command1);
			out.print(command1);

		} catch (Exception e) {
			//System.out.println("Exception in AddDCommandController CommandthreateSuccess method: " + e);
		} finally {
			out.close();
		}
		// }

		return null;

	}
	@RequestMapping(value = { "/EventLogReport" }, method = RequestMethod.POST)
	public JSONArray EventLogReport(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		//System.out.println("Inside the getdevice data1 ...!!!");
		PrintWriter out = null;

		JSONArray command1 = null;

		try {

			out = response.getWriter();
			String user_name = request.getParameter("user_name");
			String event_name = request.getParameter("event_name");
			
			command1 = service.EventLogReport(user_name, event_name);

			out.print(command1);

		} catch (Exception e) {
			//System.out.println("Exception in AddDCommandController CommandthreateSuccess method: " + e);
		} finally {
			out.close();
		}

		return null;

	}
	@RequestMapping(value = { "/getEventForUser" }, method = RequestMethod.POST)
	public JSONArray getEventForUser(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		//System.out.println("Inside the getdevice data1 ...!!!");
		PrintWriter out = null;

		JSONArray command1 = null;

		try {

			out = response.getWriter();
			String user_name = request.getParameter("Username");
			
			command1 = report_dao.getEventForUser(user_name);

			out.print(command1);

		} catch (Exception e) {
			//System.out.println("Exception in AddDCommandController CommandthreateSuccess method: " + e);
		} finally {
			out.close();
		}

		return null;

	}
	
	@RequestMapping(path = "/Showallip", method = RequestMethod.GET)

	public void Showallip(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		try {

			JSONArray result = service.Showallip();

			//System.out.println("inside Showallip result " + result);

			PrintWriter out = null;
			out = res.getWriter();
			out.print(result);
		} catch (Exception e) {
			e.printStackTrace();
		}

	}
	
	
	@RequestMapping(value = { "/geteventsoccuredcount" }, method = RequestMethod.POST)
	public JSONArray geteventsoccuredcount(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		//System.out.println("Inside the geteventsoccuredcount  ...!!!");
		PrintWriter out = null;
		JSONArray command1 = null;
		try {
			command1 = new JSONArray();
			out = response.getWriter();
			String FromDate = request.getParameter("FromDate");
			String ToDate = request.getParameter("ToDate");
			String device_ip = request.getParameter("device_ip");
			
			command1 = service.geteventsoccuredcount(FromDate,ToDate,device_ip);
			//System.out.println("command1 rom geteventsoccuredcount: " + command1);
			out.print(command1);

		} catch (Exception e) {
			//System.out.println("Exception in geteventsoccuredcount  method: " + e);
		} finally {
			out.close();
		}
		return null;
	}
	
	
	
	

}
