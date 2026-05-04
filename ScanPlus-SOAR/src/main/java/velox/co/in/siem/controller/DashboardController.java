package velox.co.in.siem.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.ui.ModelMap;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.servlet.ModelAndView;

import ATM.AppData;
import ATM.DeviceType;
import ElasticSearch.AllEventCollector1;
import ElasticSearch.Conditions;
import ElasticSearch.DataCollection;
import ElasticSearch.DataCollectionNew;
import ElasticSearch.Field_SET;
import ElasticSearch.QueryFilters;

import java.io.IOException;
import java.io.PrintWriter;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;
import org.json.JSONArray;
import org.json.JSONObject;
import java.util.Arrays;

import velox.co.in.siem.service.LoginService;
import velox.co.in.siem.util.CsvReportGenerator;
import velox.co.in.siem.util.PdfReportGenerator;
import velox.co.in.siem.util.SystemHealthMonitor;
import velox.co.in.siem.service.DashboardService;
import velox.co.in.siem.dao.DashboardDao;
import velox.co.in.siem.dao.DashboardListingDao;
import velox.co.in.siem.dao.kpireportdatafetching;
import velox.co.in.siem.model.ImportResult;
import velox.co.in.siem.model.ImportResultSTIX;
import velox.co.in.siem.model.NvdData;
import velox.co.in.siem.model.SocShift;
import velox.co.in.siem.model.ThreatApi;


import java.net.InetAddress;
import java.net.*;
import java.util.Enumeration;

@Controller
@RequestMapping("/dashboard")
public class DashboardController {

	@Autowired
	DashboardService DashboardService;

	@Autowired
	LoginService loginService;

	@Autowired
	DashboardDao dashDao;

	@Autowired
	DashboardDao dashboard_dao;

	@Autowired
	DashboardListingDao dashboardlist_dao;
	
	@Autowired
	private PdfReportGenerator pdfReportGenerator;

	@RequestMapping(value = { "/active_user" }, method = RequestMethod.POST)
	public String active_user(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		PrintWriter out = null;
		JSONArray commandList = null;
		try {
			commandList = DashboardService.active_user();
			out = response.getWriter();
			out.print(commandList);
		} catch (Exception e) {
			// System.out.println("Exception in AddDCommandController getUserView method: "
			// + e);
		} finally {
			out.close();
		}

		return null;

	}

	@RequestMapping(value = { "/inactive_user" }, method = RequestMethod.POST)
	public String inactive_user(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		PrintWriter out = null;
		JSONArray commandList = null;
		try {
			commandList = DashboardService.inactive_user();
			out = response.getWriter();
			out.print(commandList);
		} catch (Exception e) {
			// System.out.println("Exception in AddDCommandController getUserView method: "
			// + e);
		} finally {
			out.close();
		}

		return null;

	}

	@RequestMapping(value = { "/lastloginlist" }, method = RequestMethod.POST)
	public String lastloginlist(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		// //System.out.println("Controller Of Total Event !!");
		String type = request.getParameter("type");
		PrintWriter out = null;
		JSONArray commandList = null;

		try {

			out = response.getWriter();
			commandList = DashboardService.lastloginlist(type);

			// //System.out.println("Command Listing: "+commandList);
			out.print(commandList);

		} catch (Exception e) {
			// System.out.println("Exception in AddDCommandController getUserView method: "
			// + e);
		} finally {
			out.close();
		}

		return null;

	}

	@RequestMapping(value = { "/dashboardunreadevent" }, method = RequestMethod.POST)
	public String getunreadeventViewerData1(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		// //System.out.println("Controller Of Total Event !!");
		String ip = request.getParameter("ip");
		//// System.out.println("ip ::::" + ip);
		PrintWriter out = null;
		JSONArray commandList = null;

		try {

			out = response.getWriter();
			commandList = DashboardService.getunreadeventViewerData11(ip);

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

	@RequestMapping(value = { "/dashboardTitle" }, method = RequestMethod.POST)
	public String dashboardTitle(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		// //System.out.println("Controller Of Total Event !!");
		String ip = request.getParameter("ip");
		PrintWriter out = null;
		JSONArray commandList = null;

		try {

			out = response.getWriter();
			commandList = DashboardService.dashboardTitle(ip);

			// System.out.println("Command Listing: "+commandList);
			out.print(commandList);

		} catch (Exception e) {
			// System.out.println("Exception in AddDCommandController CommandReportSuccess
			// method: " + e);
		} finally {
			out.close();
		}

		return null;

	}

	/*
	 * @RequestMapping(value = { "/reportTitle" }, method = RequestMethod.POST)
	 * public String reportTitle(ModelMap model, HttpServletRequest request,
	 * HttpServletResponse response, HttpSession session) {
	 * 
	 * // //System.out.println("Controller Of Total Event !!"); String FromDate =
	 * request.getParameter("FromDate"); String ToDate =
	 * request.getParameter("ToDate"); PrintWriter out = null; JSONArray commandList
	 * = null;
	 * 
	 * try {
	 * 
	 * out = response.getWriter(); commandList =
	 * DashboardService.reportTitle(FromDate,ToDate);
	 * 
	 * // //System.out.println("Command Listing: "+commandList);
	 * out.print(commandList);
	 * 
	 * } catch (Exception e) { System.out.
	 * println("Exception in AddDCommandController CommandReportSuccess method: " +
	 * e); } finally { out.close(); }
	 * 
	 * return null;
	 * 
	 * }
	 */

	@RequestMapping(value = { "/lastloginuser" }, method = RequestMethod.POST)
	public String lastloginuser(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		// //System.out.println("Inside the getThreate data1 ...!!!");
		PrintWriter out = null;
		// String ip = request.getParameter("ip");
		JSONArray command = null;

		try {

			out = response.getWriter();
			command = DashboardService.lastloginuser();

			// //System.out.println("Command Listing: "+command);
			out.print(command);

		} catch (Exception e) {
			// System.out.println("Exception in AddDCommandController CommandthreateSuccess
			// method: " + e);
		} finally {
			out.close();
		}

		return null;

	}

	@RequestMapping(value = { "/enableuser" }, method = RequestMethod.POST)
	public String enabledisableuser(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		// //System.out.println("Inside the getThreate data1 ...!!!");
		PrintWriter out = null;
		// String stat = request.getParameter("stat");
		JSONArray command = null;

		try {
			// //System.out.println("stat is"+stat);
			out = response.getWriter();
			command = DashboardService.enabledisableuser();

			// //System.out.println("Command Listing: "+command);
			out.print(command);

		} catch (Exception e) {
			// System.out.println("Exception in enabledisableuser CommandthreateSuccess
			// method: " + e);
		} finally {
			out.close();
		}

		return null;

	}

	@RequestMapping(value = { "/disableuser" }, method = RequestMethod.POST)
	public String disableuser(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		// //System.out.println("Inside the getThreate data1 ...!!!");
		PrintWriter out = null;
		// String stat = request.getParameter("stat");
		JSONArray command = null;

		try {
			// //System.out.println("stat is"+stat);
			out = response.getWriter();
			command = DashboardService.disableuser();

			// //System.out.println("Command Listing: "+command);
			out.print(command);

		} catch (Exception e) {
			// System.out.println("Exception in disableuser CommandthreateSuccess method: "
			// + e);
		} finally {
			out.close();
		}

		return null;

	}

	@RequestMapping(value = { "/userpasschange" }, method = RequestMethod.POST)
	public String userpasschange(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		// //System.out.println("Inside the getThreate data1 ...!!!");
		PrintWriter out = null;
		// String ip = request.getParameter("ip");
		JSONArray command = null;

		try {

			out = response.getWriter();
			command = DashboardService.userpasschange();

			// //System.out.println("Command Listing: "+command);
			out.print(command);

		} catch (Exception e) {
			// System.out.println("Exception in enabledisableuser CommandthreateSuccess
			// method: " + e);
		} finally {
			out.close();
		}

		return null;

	}

	@RequestMapping(value = { "/createaduser" }, method = RequestMethod.POST)
	public String createaduser(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		// //System.out.println("Inside the getThreate data1 ...!!!");
		PrintWriter out = null;
		// String ip = request.getParameter("ip");
		JSONArray command = null;

		try {

			out = response.getWriter();
			command = DashboardService.createaduser();

			// //System.out.println("Command Listing: "+command);
			out.print(command);

		} catch (Exception e) {
			// System.out.println("Exception in createaduser CommandthreateSuccess method: "
			// + e);
		} finally {
			out.close();
		}

		return null;

	}

	@RequestMapping(value = { "/deladuser" }, method = RequestMethod.POST)
	public String deladuser(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		// //System.out.println("Inside the getThreate data1 ...!!!");
		PrintWriter out = null;
		// String ip = request.getParameter("ip");
		JSONArray command = null;

		try {

			out = response.getWriter();
			command = DashboardService.deladuser();

			// //System.out.println("Command Listing: "+command);
			out.print(command);

		} catch (Exception e) {
			// System.out.println("Exception in deladuser CommandthreateSuccess method: " +
			// e);
		} finally {
			out.close();
		}

		return null;

	}

	@RequestMapping(value = { "/unlockuser" }, method = RequestMethod.POST)
	public String unlockuser(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		// //System.out.println("Inside the getThreate data1 ...!!!");
		PrintWriter out = null;
		// String ip = request.getParameter("ip");
		JSONArray command = null;

		try {

			out = response.getWriter();
			command = DashboardService.unlockuser();

			// //System.out.println("Command Listing: "+command);
			out.print(command);

		} catch (Exception e) {
			// System.out.println("Exception in deladuser CommandthreateSuccess method: " +
			// e);
		} finally {
			out.close();
		}

		return null;

	}

	@RequestMapping(value = { "/dashboardactiontaken" }, method = RequestMethod.POST)
	public String getCurrentActionCounts(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		// //System.out.println("Inside the getdevice data1 ...!!!");
		PrintWriter out = null;
		String ip = request.getParameter("ip");
		JSONArray command1 = null;

		try {

			out = response.getWriter();
			command1 = DashboardService.getActiontaken(ip);

			// //System.out.println("Command Listing: "+command1);
			out.print(command1);

		} catch (Exception e) {
			// System.out.println("Exception in AddDCommandController CommandthreateSuccess
			// method: " + e);
		} finally {
			out.close();
		}

		return null;

	}

	@RequestMapping(value = { "/dashboardbarchart" }, method = RequestMethod.POST)
	public String chartWise(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		// //System.out.println("Inside thebarchart data1 ...!!!");
		PrintWriter out = null;
		String ip = request.getParameter("ip");
		JSONArray commandchart = null;

		try {

			out = response.getWriter();
			commandchart = DashboardService.chart(ip);

			// //System.out.println("Command barchart:: "+commandchart);
			out.print(commandchart);

		} catch (Exception e) {
			// System.out.println("Exception in AddDCommandController CommandthreateSuccess
			// method: " + e);
		} finally {
			out.close();
		}
		return null;

	}

	@RequestMapping(value = { "/dashboarddevice112" }, method = RequestMethod.POST)
	public String mainWise(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		// //System.out.println("Inside the pie data1 ...!!!");
		PrintWriter out = null;
		String ip = request.getParameter("ip");
		JSONArray command11 = null;

		try {

			out = response.getWriter();
			command11 = DashboardService.assetCount(ip);

			// //System.out.println("Command Listing for piechart: "+command11);
			out.print(command11);

		} catch (Exception e) {
			// System.out.println("Exception in AddDCommandController CommandthreateSuccess
			// method: " + e);
		} finally {
			out.close();
		}
		return null;

	}

	@RequestMapping(value = { "alert_eventgenerated" }, method = RequestMethod.POST)
	public String getalertevents(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		PrintWriter out = null;

		JSONArray command1 = null;

		try {

			out = response.getWriter();
			command1 = DashboardService.getAlertevents();

			// //System.out.println("Command Listing dashboardthreateventdetails:
			// "+command1);
			out.print(command1);

		} catch (Exception e) {
			// System.out.println("Exception in AddDCommandController CommandthreateSuccess
			// method: " + e);
		} finally {
			out.close();
		}

		return null;

	}

	@RequestMapping(value = { "alert_notification" }, method = RequestMethod.POST)
	public String getalert(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		PrintWriter out = null;
		JSONArray command1 = null;

		try {

			out = response.getWriter();
			command1 = DashboardService.getAlert();

			// //System.out.println("Command Listing dashboardthreateventdetails:
			// "+command1);
			out.print(command1);

		} catch (Exception e) {
			// System.out.println("Exception in AddDCommandController CommandthreateSuccess
			// method: " + e);
		} finally {
			out.close();
		}

		return null;

	}

	@RequestMapping(value = { "alert_notification_update" }, method = RequestMethod.POST)
	public void updatealert(HttpServletRequest req, HttpServletResponse res) {

		PrintWriter out = null;
		try {

			String id = req.getParameter("id");

			out = res.getWriter();
			// //System.out.println("iddd" + id);
			String result = DashboardService.updatealert(id);
			out.print(result);
		} catch (IOException e) {
			e.printStackTrace();
		} finally {
			out.close();
		}
	}

	///////////////////////////////////////////////////////////////////////////////////////////
	@RequestMapping(value = { "/AutomationROISummary" }, method = RequestMethod.GET)
	public ModelAndView AutomationROISummary(ModelMap model, HttpServletRequest request, HttpServletResponse response) {
		// //System.out.println("The IP is :- " + ip_val);
		model.addAttribute("ip_val", "all");
		ModelAndView m = new ModelAndView("AutomationROISummary");
		return m;

	}

	@RequestMapping(value = { "/AlertCreation" })
	public ModelAndView AlertCreation() {
		ModelAndView m = new ModelAndView("AlertCreation");
		return m;
	}

	@RequestMapping(value = { "/Alerts" })
	public ModelAndView Alerts() {
		DeviceType.hmip = loginService.getDeviceTypeDaodata();
//			System.out.println("hmip:"+DeviceType.hmip);
		ModelAndView m = new ModelAndView("Alerts");
		return m;
	}

	@RequestMapping(value = { "/ActionReport" })
	public ModelAndView ActionReport() {
		ModelAndView m = new ModelAndView("ActionReport");
		// ModelAndView m = new ModelAndView("PlaybookPage");
		return m;
	}

	@RequestMapping(value = { "/Actionrule" })
	public ModelAndView Actionrule() {

//		DataCollectionNew dc = new DataCollectionNew();
//		JSONArray logSource = dc.actionrule();
//		 Save the actionable data and get the result
//		String result = dashboard_dao.saveactionable(logSource);
//		System.out.println("Result of saving actionable data:::::::::::::::::" + result);

		ModelAndView m = new ModelAndView("Actionrule");
		return m;
	}

	@RequestMapping(path = "/config", method = RequestMethod.GET)
	public void managescope(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		String methodName = request.getParameter("methodName");
//		System.out.println("session username " + session_username);
		try {
			JSONArray result = DashboardService.configured(methodName);
			PrintWriter out = null;
			out = res.getWriter();
			out.print(result);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/SLPReport" })
	public ModelAndView SLPReport() {
		ModelAndView m = new ModelAndView("SLPReport");
		// ModelAndView m = new ModelAndView("PlaybookPage");
		return m;
	}

	@RequestMapping(path = "/SLPReport123", method = RequestMethod.GET)
	public void SLPreport(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		String formdate = request.getParameter("formdate");
		String todate = request.getParameter("todate");
		String actiontype = request.getParameter("actiontype");
		String severity = request.getParameter("severity");

		try {
			JSONArray result = DashboardService.slpreport123(formdate, todate, actiontype, severity);
			PrintWriter out = null;
			out = res.getWriter();
			out.print(result);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(path = "/getseverity", method = RequestMethod.POST)
	public void getseveritydata(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		System.out.println("ShowPlaybook Controller::");
		JSONArray array = null;
		PrintWriter out = null;

		try {
//			String tag = request.getParameter("tag");
//			System.out.println("taggggg  " + tag);
			array = new JSONArray();
			out = res.getWriter();
			array = dashboard_dao.getseveritydata();
			out.print(array);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/TaskStatus" })
	public ModelAndView taskliststatus() {
		ModelAndView m = new ModelAndView("taskListStatus");
		// ModelAndView m = new ModelAndView("PlaybookPage");
		return m;
	}

	@RequestMapping(path = "/getAssignstatus", method = RequestMethod.POST)
	public void getAssignstatus(ModelMap model, HttpServletRequest request, HttpServletResponse res) {
		System.out.println("++++inside++++++");

		try {
			String session_username = request.getParameter("session_username");
			JSONArray result = dashboard_dao.getAssignstatus(session_username);
			System.out.println("resutlassignstatus " + result);
			PrintWriter out = null;
			out = res.getWriter();
			out.print(result);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(path = "/getTaskTable", method = RequestMethod.GET)
	public void getTaskTable(ModelMap model, HttpServletRequest request, HttpServletResponse res) {
		System.out.println("inn getTaskTable");

		try {

			String session_username = request.getParameter("session_username");
			String timerange = request.getParameter("time");
			System.out.println("inn session_username" + session_username);

			JSONArray result = dashboard_dao.getTaskTable(timerange, session_username);
			System.out.println("inside getTaskTable result " + result);

			PrintWriter out = null;
			out = res.getWriter();
			out.print(result);
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	@RequestMapping(path = "/deleteassignedtask", method = RequestMethod.POST)
	public void deleteassignedtask(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		String id = request.getParameter("id");
		String result = null;
		PrintWriter out = null;
		try {

			result = dashboard_dao.deleteassignedtask(id);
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

//	@RequestMapping(path = "/getPieChartData", method = RequestMethod.POST)
//	public void getPieChartData(ModelMap model, HttpServletRequest request, HttpServletResponse res) {
//		System.out.println("+++++++ssssssssssssss++++");
//
//		try {
//			String session_username = request.getParameter("session_username");
////			JSONObject result = dashboard_dao.getPieChartData(session_username);
//			System.out.println("the username is "+session_username);
//			JSONArray result = dashboard_dao.getPieChartData(session_username);
//			PrintWriter out = null;
//			out = res.getWriter();
//			out.print(result);
//			System.out.println("the result is"+result);
//			
//		} catch (Exception e) {
//			e.printStackTrace();
//		}
//	}
	
	//updated code
	
	@RequestMapping(path = "/getPieChartData", method = RequestMethod.POST)
	@ResponseBody  // ← IMPORTANT: This tells Spring to write directly to response
	public JSONArray getPieChartData(@RequestParam("session_username") String session_username,
	                                 HttpServletResponse response) {
	    System.out.println("+++++++ getPieChartData called +++++++");
	    System.out.println("Received session_username: [" + session_username + "]");

	    JSONArray result = new JSONArray();
	    try {
	        if (session_username == null || session_username.trim().isEmpty()) {
	            System.out.println("WARNING: session_username is null or empty!");
	            response.setStatus(HttpServletResponse.SC_BAD_REQUEST);
	            return result; // empty array
	        }

	        result = dashboard_dao.getPieChartData(session_username.trim());
	        System.out.println("Returning pie chart data: " + result.toString());

	    } catch (Exception e) {
	        e.printStackTrace();
	        response.setStatus(HttpServletResponse.SC_INTERNAL_SERVER_ERROR);
	    }

	    // Set proper headers
	    response.setContentType("application/json");
	    response.setCharacterEncoding("UTF-8");
       System.out.println();
	    return result;  // Spring will convert JSONArray to JSON automatically
	}

	@RequestMapping(path = "/mediumsev", method = RequestMethod.GET)
	public void managescopemedium(ModelMap model, HttpServletRequest request, HttpServletResponse res) {
		String severity = request.getParameter("severity");
		try {
			JSONArray result = DashboardService.medium(severity);
			PrintWriter out = null;
			out = res.getWriter();
			out.print(result);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/analyticsDashboard" })
	public ModelAndView analyticsDashboard1() {
		ModelAndView m = new ModelAndView("AnalyticsDB");
		return m;
	}

	@RequestMapping(value = { "/Alerts_By_Name" }, method = RequestMethod.POST)
	public void Alerts_By_Name(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		try {
			SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd");
			String timestamp = "May 11, 2023 @ 12:46:14.620";

			QueryFilters qfilter = new QueryFilters();
			Conditions condition = new Conditions();

			condition.setFiltertype("@timestamp");
			condition.setOperator("=");
			condition.setValue(timestamp.replaceAll("@", "").replaceAll(",", ""));

			Conditions condition2 = new Conditions();
			condition2.setFiltertype("date");
			condition2.setOperator("=");
			condition2.setValue(timestamp.replaceAll("@", ""));

			Conditions condition3 = new Conditions();
			condition3.setFiltertype("groupBy");
			condition3.setOperator("=");
			condition3.setValue("@timestamp");
			ArrayList<Field_SET> fieldstoget = new ArrayList<Field_SET>();

			ArrayList<Conditions> listofconditions = new ArrayList<Conditions>();
			Field_SET setofield = new Field_SET();
			setofield.setFieldname("kibana.alert.rule.name");

			listofconditions.add(condition3);

			qfilter.setDate("2");
			qfilter.setTime("47");
			qfilter.setFieldFilters(listofconditions);
			fieldstoget.add(setofield);
//			fieldstoget.add(setofields);

			DataCollection dc = new DataCollection();
			// System.out.println("in try block DestinationIpPieChart :::");
			JSONArray filteredRecords = dc.Alerts_By_Name(qfilter, listofconditions, setofield);
			System.out.println("after filteredRecords  footertable:::");

			PrintWriter out = null;
			out = res.getWriter();
			out.print(filteredRecords.toString());
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

//	@RequestMapping(value = { "/Rulelisting" }, method = RequestMethod.POST)
//	public void Rulelisting(ModelMap model, HttpServletRequest request, HttpServletResponse res,
//			HttpSession session) {
//
//		try {
//			//System.out.println("inside viewAllEventListing4 methd::::::::::");
//			DataCollection dc = new DataCollection();
//			JSONArray logSource = dc.Rulelisting();
//			PrintWriter out = null;
//			out = res.getWriter();
//			out.print(logSource.toString());
//		} catch (Exception e) {
//			e.printStackTrace();
//		}
//
//	}

	@RequestMapping(value = { "/footertable" }, method = RequestMethod.POST)
	public void footertable(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		try {
			SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd");
			String timestamp = "May 11, 2023 @ 12:46:14.620";

			QueryFilters qfilter = new QueryFilters();
			Conditions condition = new Conditions();

			condition.setFiltertype("@timestamp");
			condition.setOperator("=");
			condition.setValue(timestamp.replaceAll("@", "").replaceAll(",", ""));

			Conditions condition2 = new Conditions();
			condition2.setFiltertype("date");
			condition2.setOperator("=");
			condition2.setValue(timestamp.replaceAll("@", ""));

			Conditions condition3 = new Conditions();
			condition3.setFiltertype("groupBy");
			condition3.setOperator("=");
			condition3.setValue("@timestamp");
			ArrayList<Field_SET> fieldstoget = new ArrayList<Field_SET>();

			ArrayList<Conditions> listofconditions = new ArrayList<Conditions>();
			Field_SET setofield = new Field_SET();
			setofield.setFieldname("kibana.alert.severity");

			listofconditions.add(condition3);

			qfilter.setDate("2");
			qfilter.setTime("47");
			qfilter.setFieldFilters(listofconditions);
			fieldstoget.add(setofield);
//			fieldstoget.add(setofields);

			DataCollection dc = new DataCollection();
			// System.out.println("in try block DestinationIpPieChart :::");
			JSONArray filteredRecords = dc.getfootertable(qfilter, listofconditions, setofield);
			System.out.println("after filteredRecords  footertable:::");

			PrintWriter out = null;
			out = res.getWriter();
			out.print(filteredRecords.toString());
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	// new severity piechat

//	@RequestMapping(value = { "/footertable" }, method = RequestMethod.POST)
//	public void all_counts_details_security(ModelMap model, HttpServletRequest request, HttpServletResponse res) {
//
//		try {
////			String status = request.getParameter("status");
//			//String timerange = request.getParameter("time");
//			// String level=request.getParameter("level");
//			DataCollection dc = new DataCollection();
//			// System.out.println("in try block 1st :::");
//			JSONArray filteredRecords = dc.getFilteredRecordsCount();
//			// System.out.println("after filteredRecords 1st:::");
//
//			PrintWriter out = null;
//			out = res.getWriter();
//			out.print(filteredRecords.toString());
//		} catch (Exception e) {
//			e.printStackTrace();
//		}
//
//	}

	@RequestMapping(value = { "/KPI" }, method = RequestMethod.GET)
	public ModelAndView KPI(ModelMap model, HttpServletRequest request, HttpServletResponse response) {
		// //System.out.println("The IP is :- " + ip_val);
		model.addAttribute("ip_val", "all");
		ModelAndView m = new ModelAndView("KPIandMatrics");
		return m;

	}

	//
	@RequestMapping(value = { "/cases" }, method = RequestMethod.POST)
	public JSONArray CaseData(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		PrintWriter out = null;
		JSONArray result = null;
		try {
			out = response.getWriter();
			result = dashboard_dao.CaseData();
			// System.out.println("result: " + result);
			out.print(result);
		} catch (Exception e) {
			// System.out.println("Exception in FilterData method: " + e);
			e.printStackTrace();
		} finally {
			out.close();
		}
		return null;
	}

//	@RequestMapping(value = { "/eventcount" }, method = RequestMethod.POST)
//	public JSONArray EventCount(ModelMap model, HttpServletRequest request, HttpServletResponse response,
//			HttpSession session) {
//		PrintWriter out = null;
//		JSONArray result = null;
//		try {
//			out = response.getWriter();
//			result = dashboard_dao.EventCount();
//			////System.out.println("result: " + result);
//			out.print(result);
//		} catch (Exception e) {
//			//System.out.println("Exception in EventCount  method: " + e);
//			e.printStackTrace();
//		} finally {
//			out.close();
//		}
//		return null;
//	}
//	//

	@RequestMapping(value = { "/apply_Action" }, method = RequestMethod.POST)
	public String apply_Action(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		// //System.out.println("Apply Action Controller !!!");
		String datasource = request.getParameter("datasource");
		String source_ip = request.getParameter("source_ip");
		String dest_ip = request.getParameter("dest_ip");
		// //System.out.println(datasource + " ## " + source_ip + " ## " + dest_ip);

		return null;

	}

	@RequestMapping(value = { "/allDevices" }, method = RequestMethod.POST)
	public String allDevices(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		// //System.out.println("All Devices Controller !!!");
		PrintWriter out = null;
		JSONArray array = null;
		try {
			out = response.getWriter();
			array = new JSONArray();
			array = DashboardService.getAllDevicesService();
			out.print(array);
		} catch (Exception e) {
			// System.out.println("[ERROR IN ALL DEVICE CONTROLLER] " + e);
			e.printStackTrace();
		} finally {
			out.close();
		}
		return null;
	}

	@RequestMapping(value = { "/home_ipwise/{ip}" }, method = RequestMethod.GET)
	public ModelAndView home_ipwise(ModelMap model, @PathVariable("ip") String ip_val, HttpServletRequest request,
			HttpServletResponse response) {
		// //System.out.println("The IP is :- " + ip_val);
		ModelAndView m = null;
		String responce = "";
		PrintWriter out = null;

		model.addAttribute("ip_val", ip_val);
		m = new ModelAndView("home_ipwise");

		return m;

	}

	@RequestMapping(value = { "/eventlisting_rule/{rule}" }, method = RequestMethod.GET)
	public ModelAndView eventlisting_rule(ModelMap model, @PathVariable("rule") String rule_val,
			HttpServletRequest request, HttpServletResponse response) {
		// //System.out.println("The IP is :- " + rule_val);
		model.addAttribute("rule_val", rule_val);
		ModelAndView m = new ModelAndView("eventdetails");
		return m;

	}

	@RequestMapping(value = { "/eventlisting_ruleRca/{rule}" }, method = RequestMethod.GET)
	public ModelAndView eventlisting_ruleRca(ModelMap model, @PathVariable("rule") String rule_val,
			HttpServletRequest request, HttpServletResponse response) {
		// //System.out.println("The IP is :- " + rule_val);
		model.addAttribute("rule_val", rule_val);
		ModelAndView m = new ModelAndView("eventdetailsforRca");
		return m;

	}

	@RequestMapping(value = { "/eventlisting_ip/{ip}" }, method = RequestMethod.GET)
	public ModelAndView eventlisting_ip(ModelMap model, @PathVariable("ip") String ip_val, HttpServletRequest request,
			HttpServletResponse response) {
		System.out.println("The IP is :- " + ip_val);
//		dashboardlist_dao.dashboardNotificationneww(ip_val); 
		model.addAttribute("ip_val", ip_val);
		ModelAndView m = new ModelAndView("eventdetails");
		return m;

	}

	@RequestMapping(value = { "/sourcelisting_ip/{ip}" }, method = RequestMethod.GET)
	public ModelAndView sourcelisting_ip(ModelMap model, @PathVariable("ip") String ip_val, HttpServletRequest request,
			HttpServletResponse response) {
		// //System.out.println("The IP is :- " + ip_val);
		model.addAttribute("ip_val", ip_val);
		ModelAndView m = new ModelAndView("eventsourcedetails");
		return m;

	}

	@RequestMapping(value = { "/destlisting_ip/{ip}" }, method = RequestMethod.GET)
	public ModelAndView destlisting_ip(ModelMap model, @PathVariable("ip") String ip_val, HttpServletRequest request,
			HttpServletResponse response) {
		// //System.out.println("The IP is :- " + ip_val);
		model.addAttribute("ip_val", ip_val);
		ModelAndView m = new ModelAndView("eventdestinationlisting");
		return m;

	}

	@RequestMapping(value = { "/DetailDataDashboard/{ip}" }, method = RequestMethod.GET)
	public ModelAndView DetailDataDashboard(ModelMap model, @PathVariable("ip") String valueofdetails,
			HttpServletRequest request, HttpServletResponse response) {

		model.addAttribute("valueofdetails", valueofdetails);
		ModelAndView m = new ModelAndView("DetailDataDashboard");
		return m;

	}

	@RequestMapping(value = { "/newdashboard" }, method = RequestMethod.GET)
	public ModelAndView allhostView(ModelMap model, HttpServletRequest request, HttpServletResponse response) {

		// List<detailsListing> DetailsList = DashboardEventService.getEventDetails();
		// //System.out.println("The Thtreat Listing Is :- " + DetailsList);
		// model.addAttribute("eventactiondetails", DetailsList);

		ModelAndView m = new ModelAndView("eventactiondetails");

		return m;

	}

	@RequestMapping(value = { "/activeUserList" }, method = RequestMethod.GET)
	public ModelAndView activeUserList(ModelMap model, HttpServletRequest request, HttpServletResponse response) {

		// List<detailsListing> DetailsList = DashboardEventService.getEventDetails();
		// //System.out.println("The Thtreat Listing Is :- " + DetailsList);
		// model.addAttribute("eventactiondetails", DetailsList);

		ModelAndView m = new ModelAndView("activeUserList");

		return m;

	}

	@RequestMapping(value = { "/geoipmappingdashboardhome" })
	public ModelAndView adminhome() {
		ModelAndView m = new ModelAndView("GeographicalMapHome");
		return m;
	}

	@RequestMapping(value = { "/activedirectoryhome" })
	public ModelAndView ADhome() {
		ModelAndView m = new ModelAndView("ActiveDirectoryHome");
		return m;
	}

	@RequestMapping(value = { "/rcadashboardhome" })
	public ModelAndView RCAHome() {
		ModelAndView m = new ModelAndView("RCADashboard");
		return m;
	}

	@RequestMapping(value = { "/getLockedUserDetails" }, method = RequestMethod.POST)
	public String getLockedUserDetails(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		// System.out.println("Inside the getLockedUserDetails ...!!!");
		PrintWriter out = null;
		JSONArray command1 = null;
		try {
			out = response.getWriter();
			command1 = dashDao.getLockedUserDetails();
			out.print(command1);
		} catch (Exception e) {
			// System.out.println("Exception in getLockedUserDetails method: " + e);
		} finally {
			out.close();
		}
		return null;
	}

	@RequestMapping(value = { "/rcaSourceIpList" }, method = RequestMethod.POST)
	public String rcaSourceIpList(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		PrintWriter out = null;

		JSONArray command1 = null;

		try {
			// //System.out.println("inside rcaSourceIpList controller");
			out = response.getWriter();
			command1 = dashDao.rcaSourceIpList();

			// //System.out.println("Command Listing dashboardthreateventdetails:
			// "+command1);
			out.print(command1);

		} catch (Exception e) {
			// System.out.println("Exception in rcaSourceIpList method: " + e);
		} finally {
			out.close();
		}

		return null;

	}

	@RequestMapping(value = { "/rcaSourceIPView" }, method = RequestMethod.POST)
	public String rcaSourceIPView(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		// //System.out.println("Controller Of Total Event !!");
		String sip = request.getParameter("sip");
		// System.out.println("sip.. " + sip);
		PrintWriter out = null;
		JSONArray commandList = null;

		try {

			out = response.getWriter();
			commandList = dashDao.rcaSourceIPView(sip);

			// //System.out.println("Command Listing: "+commandList);
			out.print(commandList);

		} catch (Exception e) {
			// System.out.println("Exception in AddDCommandController getUserView method: "
			// + e);
		} finally {
			out.close();
		}

		return null;

	}

	@RequestMapping(value = { "/getSuspiciousListing" }, method = RequestMethod.POST)
	public JSONArray viewAllEventListing(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		PrintWriter out = null;

		JSONArray command1 = null;

		try {
			String value = request.getParameter("value");

			String ip = request.getParameter("ip");
			// System.out.println("IP:::::::" + ip);

			out = response.getWriter();
			command1 = dashDao.getAllEventListing(value, ip);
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

	@RequestMapping(value = { "/getType" }, method = RequestMethod.POST)
	public JSONArray viewType(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		PrintWriter out = null;

		JSONArray command1 = null;

		try {
			out = response.getWriter();
			command1 = dashDao.getType();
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

	@RequestMapping(value = { "/getSourceIp" }, method = RequestMethod.POST)
	public JSONArray getSourceIp(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		PrintWriter out = null;

		JSONArray command1 = null;

		try {
			out = response.getWriter();
			command1 = dashDao.getSourceIp();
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

	@RequestMapping(value = { "/downloadlog" }, method = RequestMethod.POST)
	public JSONArray downloadlog(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		PrintWriter out = null;

		JSONArray command1 = null;

		try {

			String event_threat = request.getParameter("event_threat");
			String event_name = request.getParameter("event_name");
			String ip = request.getParameter("ip");
			// System.out.println("The event_threat :- " + event_threat + " " + event_name);
			out = response.getWriter();
			command1 = dashDao.downloadlog(event_threat, event_name, ip);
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

	@RequestMapping(value = { "/ADuserLock" }, method = RequestMethod.POST)
	public String ADuserLock(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		// //System.out.println("Controller Of Total Event !!");

		PrintWriter out = null;
		JSONArray commandList = null;

		try {
			commandList = dashDao.ADuserLock();
			out = response.getWriter();
			// //System.out.println("Command Listing: "+commandList);
			out.print(commandList);

		} catch (Exception e) {
			// System.out.println("Exception in AddDCommandController getUserView method: "
			// + e);
		} finally {
			out.close();
		}

		return null;

	}

	@RequestMapping(value = { "/ADuserUnLock" }, method = RequestMethod.POST)
	public String ADuserUnLock(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		// System.out.println("Controller Of Total Event !!");

		PrintWriter out = null;
		JSONArray commandList = null;

		try {
			commandList = dashDao.ADuserUnLock();
			out = response.getWriter();
			// //System.out.println("Command Listing: "+commandList);
			out.print(commandList);

		} catch (Exception e) {
			// System.out.println("Exception in AddDCommandController getUserView method: "
			// + e);
		} finally {
			out.close();
		}

		return null;

	}

	@RequestMapping(value = { "/ADUserLogon" }, method = RequestMethod.POST)
	public String ADUserLogon(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		// //System.out.println("Controller Of Total Event !!");

		PrintWriter out = null;
		JSONArray commandList = null;

		try {
			commandList = dashDao.ADUserLogon();
			out = response.getWriter();
			// //System.out.println("Command Listing: "+commandList);
			out.print(commandList);

		} catch (Exception e) {
			// System.out.println("Exception in AddDCommandController getUserView method: "
			// + e);
		} finally {
			out.close();
		}

		return null;

	}

	@RequestMapping(value = { "/ADUserReset" }, method = RequestMethod.POST)
	public String ADUserReset(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		// //System.out.println("Controller Of Total Event !!");

		PrintWriter out = null;
		JSONArray commandList = null;

		try {
			commandList = dashDao.ADUserReset();
			out = response.getWriter();
			// //System.out.println("Command Listing: "+commandList);
			out.print(commandList);

		} catch (Exception e) {
			// System.out.println("Exception in AddDCommandController getUserView method: "
			// + e);
		} finally {
			out.close();
		}

		return null;

	}

	@RequestMapping(value = { "/Severity" }, method = RequestMethod.GET)
	public void TotalHost(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		try {
			// System.out.println("in start of try block of log source :::");

			SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd");
			String timestamp = "May 11, 2023 @ 12:46:14.620";

			QueryFilters qfilter = new QueryFilters();
			Conditions condition = new Conditions();

			condition.setFiltertype("@timestamp");
			condition.setOperator("=");
			condition.setValue(timestamp.replaceAll("@", "").replaceAll(",", ""));

			Conditions condition2 = new Conditions();
			condition2.setFiltertype("date");
			condition2.setOperator("=");
			condition2.setValue(timestamp.replaceAll("@", ""));

			Conditions condition3 = new Conditions();
			condition3.setFiltertype("groupBy");
			condition3.setOperator("=");
			condition3.setValue("@timestamp");
			ArrayList<Field_SET> fieldstoget = new ArrayList<Field_SET>();

			List<Conditions> listofconditions = new ArrayList<Conditions>();
			Field_SET setofield = new Field_SET();
			// setofield.setFieldname("host.ip.keyword");
			setofield.setFieldname("kibana.alert.severity");

			listofconditions.add(condition3);

			qfilter.setDate("2");
			qfilter.setTime("47");
			qfilter.setFieldFilters(listofconditions);
			fieldstoget.add(setofield);
//			fieldstoget.add(setofields);

			DataCollection dc = new DataCollection();
			// System.out.println("in try block of log source :::");
			JSONArray filteredRecords = dc.getFilteredRecords11(qfilter, listofconditions, setofield);
			// System.out.println("after filteredRecords of log source :::");

			PrintWriter out = null;
			out = res.getWriter();
			out.print(filteredRecords.toString());
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	@RequestMapping(value = { "/topthreat" }, method = RequestMethod.GET)
	public void topthreat(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		try {
			// System.out.println("in start of try block of log source :::");

			SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd");
			String timestamp = "May 11, 2023 @ 12:46:14.620";

			QueryFilters qfilter = new QueryFilters();
			Conditions condition = new Conditions();

			condition.setFiltertype("@timestamp");
			condition.setOperator("=");
			condition.setValue(timestamp.replaceAll("@", "").replaceAll(",", ""));

			Conditions condition2 = new Conditions();
			condition2.setFiltertype("date");
			condition2.setOperator("=");
			condition2.setValue(timestamp.replaceAll("@", ""));

			Conditions condition3 = new Conditions();
			condition3.setFiltertype("groupBy");
			condition3.setOperator("=");
			condition3.setValue("@timestamp");
			ArrayList<Field_SET> fieldstoget = new ArrayList<Field_SET>();

			List<Conditions> listofconditions = new ArrayList<Conditions>();
			Field_SET setofield = new Field_SET();
			// setofield.setFieldname("host.ip.keyword");
			setofield.setFieldname("kibana.alert.rule.name");

			listofconditions.add(condition3);

			qfilter.setDate("2");
			qfilter.setTime("47");
			qfilter.setFieldFilters(listofconditions);
			fieldstoget.add(setofield);
//			fieldstoget.add(setofields);

			DataCollection dc = new DataCollection();
			// System.out.println("in try block of log source :::");
			JSONArray filteredRecords = dc.getFilteredRecords11(qfilter, listofconditions, setofield);
			// System.out.println("after filteredRecords of log source :::");

			PrintWriter out = null;
			out = res.getWriter();
			out.print(filteredRecords.toString());
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	@RequestMapping(value = { "/totalthreat" }, method = RequestMethod.POST)
	public void EventCount4(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		try {
			// System.out.println("in start of EventCount4t:::");

			ArrayList<Field_SET> fieldstoget = new ArrayList<Field_SET>();

			ArrayList<Conditions> listofconditions = new ArrayList<Conditions>();
			Field_SET setofield = new Field_SET();
			setofield.setFieldname("kibana.alert.rule.name");
			fieldstoget.add(setofield);

			DataCollection dc = new DataCollection();
			// System.out.println("in try block EventCount4t::: :::");
			JSONArray filteredRecords = dc.getFilteredRecordsThreats(setofield);

			// System.out.println("after filteredRecords of EventCount4t::::::");

			PrintWriter out = null;
			out = res.getWriter();
			out.print(filteredRecords.toString());
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	@RequestMapping(value = { "/Threatpie" }, method = RequestMethod.GET)
	public void sourceip(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		try {
			// System.out.println("in start of try block of log source :::");

			SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd");
			String timestamp = "May 11, 2023 @ 12:46:14.620";

			QueryFilters qfilter = new QueryFilters();
			Conditions condition = new Conditions();

			condition.setFiltertype("@timestamp");
			condition.setOperator("=");
			condition.setValue(timestamp.replaceAll("@", "").replaceAll(",", ""));

			Conditions condition2 = new Conditions();
			condition2.setFiltertype("date");
			condition2.setOperator("=");
			condition2.setValue(timestamp.replaceAll("@", ""));

			Conditions condition3 = new Conditions();
			condition3.setFiltertype("groupBy");
			condition3.setOperator("=");
			condition3.setValue("@timestamp");
			ArrayList<Field_SET> fieldstoget = new ArrayList<Field_SET>();

			List<Conditions> listofconditions = new ArrayList<Conditions>();
			Field_SET setofield = new Field_SET();
			// setofield.setFieldname("host.ip.keyword");
			setofield.setFieldname("kibana.alert.rule.name");

			listofconditions.add(condition3);

			qfilter.setDate("2");
			qfilter.setTime("47");
			qfilter.setFieldFilters(listofconditions);
			fieldstoget.add(setofield);
//			fieldstoget.add(setofields);

			DataCollection dc = new DataCollection();
			// System.out.println("in try block of log source :::");
			JSONArray filteredRecords = dc.getFilteredRecords111(qfilter, listofconditions, setofield);
			// System.out.println("after filteredRecords of log source :::");

			PrintWriter out = null;
			out = res.getWriter();
			out.print(filteredRecords.toString());
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	@RequestMapping(value = { "/ADUserStatus" }, method = RequestMethod.POST)
	public String ADUserStatus(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		// System.out.println("Controller Of ADUserStatus !!");

		PrintWriter out = null;
		JSONArray commandList = null;

		try {
			commandList = dashDao.ADUserStatus();
			out = response.getWriter();
			// //System.out.println("Command Listing: "+commandList);
			out.print(commandList);

		} catch (Exception e) {
			// System.out.println("Exception in AddDCommandController getUserView method: "
			// + e);
		} finally {
			out.close();
		}

		return null;

	}

	@RequestMapping(value = { "/ADuserStatusListing" }, method = RequestMethod.POST)
	public String ADuserStatusListing(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		// //System.out.println("Controller Of Total Event !!");

		PrintWriter out = null;
		JSONArray commandList = null;

		try {
			String status = request.getParameter("status");
			// //System.out.println("ADuserStatusListing Status "+status);
			commandList = dashDao.ADuserStatusListing(status);
			out = response.getWriter();
			// //System.out.println("Command Listing: "+commandList);
			out.print(commandList);

		} catch (Exception e) {
			// System.out.println("Exception in AddDCommandController getUserView method: "
			// + e);
		} finally {
			out.close();
		}

		return null;

	}

	@RequestMapping(value = { "/EventPieChart" }, method = RequestMethod.POST)
	public void EventPieChart(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		try {

			DataCollectionNew dc = new DataCollectionNew();
			// System.out.println("in try block 1st :::");
			String timerange = request.getParameter("time");
			System.out.println("timerange EventPieChart :::" + timerange);
			JSONArray filteredRecords = dc.getListofalerts(timerange);
			// System.out.println("after filteredRecords 1st:::");

			PrintWriter out = null;
			out = res.getWriter();
			out.print(filteredRecords.toString());
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	@RequestMapping(value = { "/severitypie" }, method = RequestMethod.POST)
	public void severity(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		try {
			// System.out.println("in start of try block EventPieChart:::");

			SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd");
			String timestamp = "May 11, 2023 @ 12:46:14.620";

			QueryFilters qfilter = new QueryFilters();
			Conditions condition = new Conditions();

			condition.setFiltertype("@timestamp");
			condition.setOperator("=");
			condition.setValue(timestamp.replaceAll("@", "").replaceAll(",", ""));

			Conditions condition2 = new Conditions();
			condition2.setFiltertype("date");
			condition2.setOperator("=");
			condition2.setValue(timestamp.replaceAll("@", ""));

			Conditions condition3 = new Conditions();
			condition3.setFiltertype("groupBy");
			condition3.setOperator("=");
			condition3.setValue("@timestamp");
			ArrayList<Field_SET> fieldstoget = new ArrayList<Field_SET>();

			ArrayList<Conditions> listofconditions = new ArrayList<Conditions>();
			Field_SET setofield = new Field_SET();
			setofield.setFieldname("kibana.alert.severity");
			listofconditions.add(condition3);

			qfilter.setDate("2");
			qfilter.setTime("47");

			fieldstoget.add(setofield);
			qfilter.setFieldFilters(listofconditions);

			DataCollection dc = new DataCollection();
			// System.out.println("in try block 1st :::");

			JSONArray filteredRecords = dc.getFilteredRecords(qfilter, listofconditions, setofield);
			// System.out.println("after filteredRecords 1st:::");

			PrintWriter out = null;
			out = res.getWriter();
			out.print(filteredRecords.toString());
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	@RequestMapping(value = { "/EventPieChart2" }, method = RequestMethod.POST)
	public String getEventPieChart2(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		PrintWriter out = null;
		JSONArray command1 = null;

		try {
			String FromDate = request.getParameter("FromDate");
			String ToDate = request.getParameter("ToDate");
			String device_ip = request.getParameter("device_ip");
			out = response.getWriter();
			command1 = dashboard_dao.getEventPieChart2(FromDate, ToDate, device_ip);

			out.print(command1);
		} catch (Exception e) {
			// System.out.println("Exception in getEventPieChart2 controller method: " + e);
		} finally {
			out.close();
		}
		return null;

	}

	@RequestMapping(value = { "/SourceIpPieChart2" }, method = RequestMethod.POST)
	public String getSourceIpPieChart2(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		PrintWriter out = null;
		JSONArray command1 = null;
		try {
			String FromDate = request.getParameter("FromDate");
			String ToDate = request.getParameter("ToDate");
			String device_ip = request.getParameter("device_ip");
			out = response.getWriter();
			command1 = dashboard_dao.getSourceIpPieChart2(FromDate, ToDate, device_ip);
			out.print(command1);
		} catch (Exception e) {
			// System.out.println("Exception in getSourceIpPieChart2 controller method: " +
			// e);
		} finally {
			out.close();
		}
		return null;

	}

//	@RequestMapping(value = { "/DestinationIpPieChart" }, method = RequestMethod.POST)
//	public String getDestinationIpPieChart(ModelMap model, HttpServletRequest request, HttpServletResponse response,
//			HttpSession session) {
//		
//
//		PrintWriter out = null;
//		JSONArray command1 = null;
//		try {
//			Object attribute = session.getAttribute("parameter");
//			String branch = attribute.toString();
//			out = response.getWriter();
//			command1 = dashboard_dao.getDestinationIpPieChart(branch);
//			out.print(command1);
//		} catch (Exception e) {
//			//System.out.println("Exception in AddDCommandController HostPieChart method: " + e);
//		} finally {
//			out.close();
//		}
//		return null;
//
//	
//		
//		
//		
//	}

	@RequestMapping(value = { "/DestinationIpPieChart2" }, method = RequestMethod.POST)
	public String getDestinationIpPieChart2(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		PrintWriter out = null;
		JSONArray command1 = null;
		try {
			String FromDate = request.getParameter("FromDate");
			String ToDate = request.getParameter("ToDate");
			String device_ip = request.getParameter("device_ip");
			out = response.getWriter();
			command1 = dashboard_dao.getDestinationIpPieChart2(FromDate, ToDate, device_ip);
			out.print(command1);
		} catch (Exception e) {
			// System.out.println("Exception in AddDCommandController HostPieChart method: "
			// + e);
		} finally {
			out.close();
		}
		return null;

	}

	@RequestMapping(path = "/GetPlaybook", method = RequestMethod.GET)
	public void GetPlaybook(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		String rule = request.getParameter("rule");
		System.out.println("inside GetPlaybook rule " + rule);
		try {

			JSONArray result = dashboard_dao.GetPlaybook(rule);

			System.out.println("inside GetPlaybook result " + result);

			PrintWriter out = null;
			out = res.getWriter();
			out.print(result);
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	@RequestMapping(path = "/ShowallPlaybooks", method = RequestMethod.GET)
	public void ShowallPlaybooks(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		try {
			JSONArray result = dashboard_dao.ShowallPlaybooks();
			// System.out.println("inside ShowallPlaybooks result " + result);
			PrintWriter out = null;
			out = res.getWriter();
			out.print(result);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(path = "/showallcasess", method = RequestMethod.GET)
	public void showallcasess(ModelMap model, HttpServletRequest request, HttpServletResponse res,
			HttpSession session) {
//		System.out.println("gukguyhgkjg");
		try {
			// Object para = session.getAttribute("parameter");
			// String parameter = para.toString();
			JSONArray result = dashboard_dao.showallcasess();
//			System.out.println("inside showallcasess result " + result);
			PrintWriter out = null;
			out = res.getWriter();
			out.print(result);
			// System.out.println("Command Listing dashboardthreateventdetails: " +
			// command1);
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	@RequestMapping(path = "/showallrules", method = RequestMethod.GET)
	public void showallrule(ModelMap model, HttpServletRequest request, HttpServletResponse res, HttpSession session) {

		try {
			String severitytag = request.getParameter("severitytag");
			JSONArray result = dashboard_dao.showallrule(severitytag);
//			System.out.println("inside showallcasess result " + result);
			PrintWriter out = null;
			out = res.getWriter();
			out.print(result);

			// System.out.println("Command Listing dashboardthreateventdetails: " +
			// command1);

		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	@RequestMapping(path = "/showSelectedCasess", method = RequestMethod.GET)
	public void showSelectedCasess(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		String case_name_data = request.getParameter("case_name_data");

		try {
			JSONArray result = dashboard_dao.showSelectedCasess(case_name_data);
			// System.out.println("inside showallcasess result " + result);
			PrintWriter out = null;
			out = res.getWriter();
			out.print(result);
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	@RequestMapping(path = "/checkfortask", method = RequestMethod.GET)
	public void checkfortask(ModelMap model, HttpServletRequest request, HttpServletResponse res) {
		String session_username = request.getParameter("session_username");
		try {

			JSONArray result = dashboard_dao.checkfortask(session_username);
			// System.out.println("inside checkfortask result " + result);
			PrintWriter out = null;
			out = res.getWriter();
			out.print(result);
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	@RequestMapping(path = "/taskStatus", method = RequestMethod.GET)
	public void taskStatus(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		String sr_no = request.getParameter("sr_no");
		String updateStatus = request.getParameter("updateStatus");
		System.out.println("Innn updateStatus+++++++++ " + updateStatus);
		try {
			String result = DashboardService.taskStatus(sr_no, updateStatus);
			System.out.println("result+++++ " + result);
			PrintWriter out = null;
			out = res.getWriter();
			out.print(result);

		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(path = "/SmartAction", method = RequestMethod.GET)
	public void SmartAction(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		String rule1 = request.getParameter("rule1");
		String sr_no = request.getParameter("sr_no");

		try {

			JSONArray result = dashboard_dao.SmartAction(rule1, sr_no);

			// System.out.println("inside SmartAction result " + result);

			PrintWriter out = null;
			out = res.getWriter();
			out.print(result);
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	@RequestMapping(value = { "/InsertApprove" }, method = RequestMethod.POST)
	public void insertApprove(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		// System.out.println("I am in InsertApprove Controller");
		String threatt = request.getParameter("threatt");
		String smartactionn = request.getParameter("smartactionn");
		String sr_no = request.getParameter("sr_no");

		// System.out.println("threatt from js=" + threatt);
		// System.out.println("smartactionn from js=" + smartactionn);
		// System.out.println("sr_no from js=" + sr_no);
		String result = null;

		PrintWriter out = null;
		try {
			String username1 = session.getAttribute("username").toString();
			out = response.getWriter();
			String result1 = dashboard_dao.insertApprove(threatt, smartactionn, username1, sr_no);
			out.print(result1);

		} catch (Exception e) {
			// System.out.println("Exception in InsertApprove Controller : " + e);
		} finally {
			out.close();
		}
	}

	@RequestMapping(value = { "/mitrepichartip" }, method = RequestMethod.POST)
	public String mitrepichartip(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		PrintWriter out = null;
		JSONArray command1 = null;
		try {
			out = response.getWriter();
			command1 = dashboard_dao.mitrepichartip();
			out.print(command1);
		} catch (Exception e) {
			// System.out.println("Exception in AddDCommandController HostPieChart method: "
			// + e);
		} finally {
			out.close();
		}
		return null;

	}

	@RequestMapping(value = { "/MITREDashboard" }, method = RequestMethod.GET)
	public ModelAndView MITREDashboard() {

		ModelAndView m = new ModelAndView("MITREDashboard");

		return m;

	}

	@RequestMapping(value = { "/AddEventSrc1" }, method = RequestMethod.GET)
	public String addEventSource(ModelMap model) {
		// System.out.println("In addEventSource mapping");
		return "Ads";
	}

	@RequestMapping(value = { "/UnparsedMessages" }, method = RequestMethod.GET)
	public String UnparsedMessages(ModelMap model) {
		// System.out.println("In UnparsedMessages mapping");
		return "unparsedData";
	}

	@RequestMapping(value = { "/SecurityDashboard" }, method = RequestMethod.GET)
	public ModelAndView SecurityDashboard(ModelMap model, HttpServletRequest request, HttpServletResponse response) {
		// //System.out.println("The IP is :- " + ip_val);
		model.addAttribute("ip_val", "all");
		ModelAndView m = new ModelAndView("SecurityDashboard");
		return m;

	}

	@RequestMapping(value = { "/CyberResonance" })
	public ModelAndView CyberResonance() {
		ModelAndView m = new ModelAndView("CyberResonance");
		return m;
	}

	@RequestMapping(value = { "/CyberRisk" })
	public ModelAndView CyberRisk() {
		ModelAndView m = new ModelAndView("CyberRiskMap");
		return m;
	}

	@RequestMapping(value = { "/DashboardML" })
	public ModelAndView DashboardML() {
		ModelAndView m = new ModelAndView("DashboardML");
		return m;
	}

	@RequestMapping(value = { "/backupConfig1" }, method = RequestMethod.GET)
	public String backupConfig(ModelMap model) {
		// System.out.println("In backupConfig mapping");
		return "backupConfig";
	}

	@RequestMapping(value = { "/CreateTenant1" }, method = RequestMethod.GET)
	public String CreateTenant(ModelMap model) {
		// System.out.println("In CreateTenant mapping");
		return "CreateTenant";
	}

	@RequestMapping(value = { "/CreateUser1" }, method = RequestMethod.GET)
	public String CreateUser1(ModelMap model) {
		// System.out.println("In CreateUser1 mapping");
		return "createuser";
	}

	@RequestMapping(value = { "/Escalationmatrix1" }, method = RequestMethod.GET)
	public String Escalation(ModelMap model) {
		// System.out.println("In Escalation mapping");
		return "Escaltionmatrix";
	}

	@RequestMapping(value = { "/TIP1" }, method = RequestMethod.GET)
	public String TIP(ModelMap model) {
		// System.out.println("In TIP mapping");
		return "tip";
	}

	@RequestMapping(value = { "/dashboardevent" }, method = RequestMethod.POST)
	public String geteventViewerData1(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		String ip = request.getParameter("ip");
		PrintWriter out = null;
		JSONArray commandList = null;

		try {
			Object para = session.getAttribute("parameter");
			String parameter = para.toString();
			out = response.getWriter();
			commandList = DashboardService.geteventViewerData11(ip, parameter);
//			System.out.println("commandList_13-09"+commandList);
			out.print(commandList);

		} catch (Exception e) {
			// //System.out.println("Exception in AddDCommandController CommandReportSuccess
			// method: " + e);
		} finally {
			out.close();
		}
		return null;
	}

	@RequestMapping(value = { "/dashboardADuser" }, method = RequestMethod.POST)
	public String getUserView(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		// System.out.println("Controller Of Total Event !!");

		PrintWriter out = null;
		JSONArray commandList = null;

		try {
			commandList = DashboardService.getUserView();
			out = response.getWriter();
			// //System.out.println("Command Listing: "+commandList);
			out.print(commandList);

		} catch (Exception e) {
			// System.out.println("Exception in AddDCommandController getUserView method: "
			// + e);
		} finally {
			out.close();
		}

		return null;

	}

	@RequestMapping(value = { "/offensesSummary/{rule}" }, method = RequestMethod.GET)
	public ModelAndView offensesSummary(ModelMap model, @PathVariable("rule") String rule_val,
			HttpServletRequest request, HttpServletResponse response) {
		// //System.out.println("The IP is :- " + rule_val);eventdetails
		model.addAttribute("rule_val", rule_val);
		ModelAndView m = new ModelAndView("offensesSummary");
		return m;

	}

	@RequestMapping(value = { "/offenseSummeryDetails" }, method = RequestMethod.POST)
	public String offenseSummeryDetails(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		PrintWriter out = null;
		JSONArray array = null;
		try {
			String rule = request.getParameter("rule");
			Object para = session.getAttribute("parameter");
			String parameter = para.toString();
			array = new JSONArray();
			out = response.getWriter();
			array = dashboard_dao.offenseSummeryDetails(rule, parameter);
			out.print(array);

		} catch (Exception e) {
			// System.out.println("Exception in AddDCommandController offenseSummeryDetails
			// method: " + e);
		} finally {
			out.close();
		}
		return null;

	}

	/*
	 * @RequestMapping(value = { "/reportTitle" }, method = RequestMethod.POST)
	 * public String reportTitle(ModelMap model, HttpServletRequest request,
	 * HttpServletResponse response, HttpSession session) {
	 * 
	 * // //System.out.println("Controller Of Total Event !!"); String FromDate =
	 * request.getParameter("FromDate"); String ToDate =
	 * request.getParameter("ToDate"); PrintWriter out = null; JSONArray commandList
	 * = null;
	 * 
	 * try {
	 * 
	 * out = response.getWriter(); commandList =
	 * DashboardService.reportTitle(FromDate,ToDate);
	 * 
	 * // //System.out.println("Command Listing: "+commandList);
	 * out.print(commandList);
	 * 
	 * } catch (Exception e) { System.out.
	 * println("Exception in AddDCommandController CommandReportSuccess method: " +
	 * e); } finally { out.close(); }
	 * 
	 * return null;
	 * 
	 * }
	 */

	@RequestMapping(value = { "/eventlisting_ipdata/{ip}" }, method = RequestMethod.GET)
	public ModelAndView eventlisting_ipdata(ModelMap model, @PathVariable("ip") String ip_val,
			HttpServletRequest request, HttpServletResponse response) {
		// //System.out.println("The IP is :- " + ip_val);
		model.addAttribute("ip_val", ip_val);
		ModelAndView m = new ModelAndView("eventdetailsdata");
		return m;

	}

	@RequestMapping(value = { "/mitrepichartDis" }, method = RequestMethod.POST)
	public String mitrepichartDis(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		PrintWriter out = null;
		JSONArray command1 = null;
		try {
			out = response.getWriter();
			command1 = dashboard_dao.mitrepichartDis();
			out.print(command1);
		} catch (Exception e) {
			// System.out.println("Exception in AddDCommandController HostPieChart method: "
			// + e);
		} finally {
			out.close();
		}
		return null;

	}

	@RequestMapping(value = { "/attckdispiechartData" }, method = RequestMethod.POST)
	public String attckdispiechartData(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		PrintWriter out = null;
		JSONArray command1 = null;
		try {
			out = response.getWriter();
			command1 = dashboard_dao.attckdispiechartData();
			out.print(command1);
		} catch (Exception e) {
			// System.out.println("Exception in AddDCommandController HostPieChart method: "
			// + e);
		} finally {
			out.close();
		}
		return null;

	}

	@RequestMapping(value = { "/PiechartCasedispri" }, method = RequestMethod.POST)
	public String PiechartCasedispri(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		PrintWriter out = null;
		JSONArray command1 = null;
		try {
			out = response.getWriter();
			command1 = dashboard_dao.PiechartCasedispri();
			out.print(command1);
		} catch (Exception e) {
			// System.out.println("Exception in AddDCommandController HostPieChart method: "
			// + e);
		} finally {
			out.close();
		}
		return null;

	}

	@RequestMapping(value = { "/downloadHTML" }, method = RequestMethod.POST)
	public void downloadHTML(ModelMap model, HttpServletRequest request, HttpServletResponse response) {
		String htmlString = request.getParameter("htmlString");
		String name = request.getParameter("name");
		String reportName = request.getParameter("reportName");

		// System.out.println("html data==" + htmlString);
		PrintWriter out = null;

		try {
			out = response.getWriter();
			String status = dashboard_dao.downloadHTMLService(htmlString, name, reportName);
			out.print(status);
		} catch (Exception e) {
			// System.out.println("Exception in FDHC Controller getIPAddress Method: " + e);
		}
	}

	@RequestMapping(value = { "/ShowUnparserList" }, method = RequestMethod.POST)
	public String ShowUnparserList(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		// //System.out.println("Inside the eventdatailslist1 ...!!!");
		PrintWriter out = null;

		JSONArray command1 = null;

		try {
			out = response.getWriter();
			command1 = dashboard_dao.ShowUnparserList();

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

	@RequestMapping(value = { "/ShowEditUnparserinfo" }, method = RequestMethod.POST)
	public String ShowEditUnparserinfo(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		// //System.out.println("Inside the eventdatailslist1 ...!!!");
		PrintWriter out = null;

		JSONArray command1 = null;

		String i = request.getParameter("i");

		try {
			out = response.getWriter();
			command1 = dashboard_dao.ShowEditUnparserinfo(i);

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

	@RequestMapping(value = { "/SAVE" }, method = RequestMethod.POST)
	public JSONArray SAVE(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		PrintWriter out = null;
		String result = null;
		try {

			String srno = request.getParameter("srno");
			String msg = request.getParameter("msg");
			String username = session.getAttribute("username").toString();
			// System.out.println("srno from js: " + srno);
			out = response.getWriter();
			result = dashboard_dao.SAVE(srno, msg, username);
			// System.out.println("result: " + result);
			out.print(result);
		} catch (Exception e) {
			// System.out.println("Exception in SAVE method: " + e);
			e.printStackTrace();
		} finally {
			out.close();
		}
		return null;
	}

	@RequestMapping(value = { "/getdashboardparameter" }, method = RequestMethod.POST)
	public String getdashboardparameter(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		PrintWriter out = null;
		JSONArray commandList = null;
		try {
			commandList = dashboard_dao.getdashboardparameter();
			out = response.getWriter();
			out.print(commandList);
		} catch (Exception e) {
			// System.out.println("Exception in AddDCommandController getUserView method: "
			// + e);
		} finally {
			out.close();
		}

		return null;

	}

	@RequestMapping(path = "/showallplaybook1", method = RequestMethod.GET)
	public void showallplaybook1(ModelMap model, HttpServletRequest request, HttpServletResponse res) {
		System.out.println("ShowPlaybook Controller::");
		JSONArray array = null;
		PrintWriter out = null;
		try {
			String type = request.getParameter("type");
			array = new JSONArray();
			out = res.getWriter();
			array = dashboard_dao.showallplaybook1(type);
			out.print(array);
			System.out.println("arraayyyyyyyy" + array);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	//
	@RequestMapping(value = { "/distinctsourceipdestip" }, method = RequestMethod.POST)
	public JSONArray Distinctsourceipdestip12(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		PrintWriter out = null;
		JSONArray result = null;
		try {
			Object para = session.getAttribute("parameter");
			String parameter = para.toString();
			out = response.getWriter();
			result = dashboard_dao.Distinctsourceipdestip12(parameter);
			out.print(result);
			// //System.out.println("Command Listing dashboardthreateventdetails: " +
			// command1);

		} catch (Exception e) {
			// System.out.println("Exception in Distinctsourceipdestip12 method: " + e);
			e.printStackTrace();
		} finally {
			out.close();
		}
		return null;
	}

	@RequestMapping(value = { "/getactionreportListing" }, method = RequestMethod.GET)
	public void getDownLinkListing(ModelMap model, HttpServletRequest request, HttpServletResponse response) {

		PrintWriter out = null;
		try {
			String timerange = request.getParameter("time");
			String formdate = request.getParameter("formdate");
			String todate = request.getParameter("todate");

			System.out.println("Action Report Timerange:::" + timerange);
			out = response.getWriter();
			out.print(DashboardService.getactionreportListing(timerange, formdate, todate));
		} catch (Exception e) {
			e.printStackTrace();
		} finally {
			out.close();
		}
	}

	@RequestMapping(value = { "/getloginoditlist" }, method = RequestMethod.GET)
	public void getloginoditlist(ModelMap model, HttpServletRequest request, HttpServletResponse response) {

		System.out.println("inside controller.......");
		PrintWriter out = null;
		try {
			String timerange = request.getParameter("time");
			String formdate = request.getParameter("formdate");
			String todate = request.getParameter("todate");

			System.out.println("Login Report Timerange:::" + timerange);
			out = response.getWriter();
			out.print(DashboardService.getloginoditlist(timerange, formdate, todate));
		} catch (Exception e) {
			e.printStackTrace();
		} finally {
			out.close();
		}
	}

	@RequestMapping(value = { "/getExecutedPlaybooksActionListing" }, method = RequestMethod.GET)
	public void getExecutedPlaybooksAndActionListing(ModelMap model, HttpServletRequest request,
			HttpServletResponse response) {

		System.out.println("inside controller getExecutedPlaybooksAndActionListing ");
		JSONArray array = null;
		PrintWriter out = null;
		try {
			String timerange = request.getParameter("time");
			System.out.println("PlaybookTimerange:::" + timerange);
			out = response.getWriter();
			array = DashboardService.getExecutedPlaybooksAndAction(timerange);
			out.print(array);
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	@RequestMapping(value = { "/executedActionListing" }, method = RequestMethod.GET)
	public void executedActionListingdata(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		JSONArray array = null;
		PrintWriter out = null;
		try {
			String action = request.getParameter("action");
			System.out.println("chart datatatatattatatatataa :" + action);

			array = new JSONArray();
			out = response.getWriter();
			array = DashboardService.executedActionListing(action);
			out.print(array);
		} catch (Exception e) {
			System.out.println("[ERROR] :: " + e);
		} finally {
			out.close();
		}
	}

	// shivam
	@RequestMapping(value = { "/insertAlertDetails" }, method = RequestMethod.POST)
	public void saveUser(ModelMap model, HttpServletRequest request, HttpServletResponse response) {
		System.out.println("Entered In insertAlertDetails Controller");
		PrintWriter out = null;
		try {
			out = response.getWriter();
			String status = request.getParameter("status");
			String incidentType = request.getParameter("incidentType");
			String severityOrpriority1 = request.getParameter("severityOrpriority1");
			String detectionMethod = request.getParameter("detectionMethod");
			String incidentOccured = request.getParameter("incidentOccured");
			String severityOrpriority2 = request.getParameter("severityOrpriority2");
			String assignedUser = request.getParameter("assignedUser");
			String assignedGroup = request.getParameter("assignedGroup");
			String summary = request.getParameter("summary");

			System.out.println("Enter status" + status + "Enter incidentType" + incidentType
					+ "Enter Your severityOrpriority1" + severityOrpriority1 + "User detectionMethod" + detectionMethod
					+ "Enter Your incidentOccured" + incidentOccured + "Enter Your severityOrpriority2"
					+ severityOrpriority2 + "Enter Your assignedUser" + assignedUser + "Enter Your assignedGroup"
					+ assignedGroup + "Enter Your summary" + summary);
			String savedata = DashboardService.insertAlertDetails(status, incidentType, severityOrpriority1,
					detectionMethod, incidentOccured, severityOrpriority2, assignedUser, assignedGroup, summary);
			System.out.println("Value in SAVEDATA:::=====" + savedata);
			out.print(savedata);

		} catch (Exception e) {
			System.out.println("problem in controller ABCDDDDDDD");
			e.printStackTrace();
		}

	}

	@RequestMapping(value = { "/integrationDataView" })
	public ModelAndView integrationDataShow() {
		ModelAndView m = new ModelAndView("Integrationdata");
		return m;
	}

	@RequestMapping(value = { "/getIntegrationStatus" }, method = RequestMethod.GET)
	public void getIntegrationStatus(ModelMap model, HttpServletRequest request, HttpServletResponse res) {
		System.out.println("Enter in getIntegrationStatus Controller::");
		JSONArray result = null;

		PrintWriter out = null;
		try {

			result = DashboardService.getIntegrationStatus();

			out = res.getWriter();
			System.out.println(result);
			out.print(result);

		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/dashboarddevice_new" }, method = RequestMethod.POST)
	public void dashboarddevice_new(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		try {
			// System.out.println("in start of EventCount4t:::");
			DataCollection dc = new DataCollection();
			// System.out.println("in try block EventCount4t::: :::");
			JSONArray filteredRecords = dc.dashboarddevice_new();

			// System.out.println("after filteredRecords of EventCount4t::::::");

			PrintWriter out = null;
			out = res.getWriter();
			out.print(filteredRecords.toString());
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	@RequestMapping(value = { "/distinctrisk" }, method = RequestMethod.POST)
	public void distinctrisk(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		try {

			DataCollection dc = new DataCollection();
			String timerange = request.getParameter("time");
			JSONArray filteredRecords = dc.getdistinctrisk(timerange);

			// System.out.println("after filteredRecords of EventCount4t::::::");

			PrintWriter out = null;
			out = res.getWriter();
			out.print(filteredRecords.toString());
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	@RequestMapping(value = { "/totalevent" }, method = RequestMethod.POST)
	public void TotalAlertSecurityCount(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		try {
			JSONArray totalAlertSecurityCount = new JSONArray();
			String timerange = request.getParameter("time");
			DataCollectionNew dc = new DataCollectionNew();

			totalAlertSecurityCount = dc.TotalAlertSecurityCount(timerange);

			PrintWriter out = null;
			out = res.getWriter();
			out.print(totalAlertSecurityCount.toString());
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	@RequestMapping(value = { "/getIntegrationHealth" }, method = RequestMethod.GET)
	public void getIntegrationHealth(ModelMap model, HttpServletRequest request, HttpServletResponse res) {
		System.out.println("Enter in getIntegrationStatus Controller::");
		JSONArray result = null;

		PrintWriter out = null;
		try {

			result = DashboardService.getIntegrationHealth();

			out = res.getWriter();
			System.out.println(result);
			out.print(result);

		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/getIntegrationLogs" }, method = RequestMethod.GET)
	public void getIntegrationLogs(ModelMap model, HttpServletRequest request, HttpServletResponse res) {
		System.out.println("Enter in getIntegrationStatus Controller::");
		JSONArray result = null;

		PrintWriter out = null;
		try {

			result = DashboardService.getIntegrationLogs();

			out = res.getWriter();
			System.out.println(result);
			out.print(result);

		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/getIntegrationUsage" }, method = RequestMethod.GET)
	public void getIntegrationUsage(ModelMap model, HttpServletRequest request, HttpServletResponse res) {
		System.out.println("Enter in getIntegrationUsage Controller::");
		JSONArray result = null;

		PrintWriter out = null;
		try {

			result = DashboardService.getIntegrationUsage();

			out = res.getWriter();
			System.out.println(result);
			out.print(result);

		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/getIntegrationStatusListing" }, method = RequestMethod.GET)
	public JSONObject getIntegrationStatusListing(ModelMap model, HttpServletRequest request,
			HttpServletResponse response) {

		System.out.println("inside controller getIntegrationStatusListing ");
		PrintWriter out = null;
		try {
			out = response.getWriter();
			JSONArray data = DashboardService.getIntegrationStatusListing();
			out.print(data);
		} catch (Exception e) {
			e.printStackTrace();
		}
		return null;
	}

	@RequestMapping(value = { "/workFlow" })
	public ModelAndView WorkFlowData() {
		ModelAndView m = new ModelAndView("WorkFlowData");
		return m;
	}

	@RequestMapping(value = { "/getEditPlaybook" }, method = RequestMethod.GET)
	public void getEditPlaybook(ModelMap model, HttpServletRequest request, HttpServletResponse res) {
		String srno = request.getParameter("srno");
		System.out.println("srno=" + srno);
		JSONArray result = null;

		PrintWriter out = null;
		try {

			result = DashboardService.getEditPlaybook(srno);

			out = res.getWriter();
			System.out.println(result);
			out.print(result);

		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/Rulelisting1" }, method = RequestMethod.POST)
	public void Rulelisting1(ModelMap model, HttpServletRequest request, HttpServletResponse res, HttpSession session) {

		try {
			// System.out.println("inside viewAllEventListing4 methd::::::::::");
			String rulename = request.getParameter("rule");
			DataCollection dc = new DataCollection();
			JSONArray logSource = dc.rulelisting(rulename);
			PrintWriter out = null;
			out = res.getWriter();
			out.print(logSource.toString());
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	@RequestMapping(value = { "/AlertSummaryList" }, method = RequestMethod.GET)
	public ModelAndView AlertSummaryList(ModelMap model, HttpServletRequest request, HttpServletResponse response) {
		String rule = request.getParameter("rule");
		model.addAttribute("rule_val", rule);
		ModelAndView m = new ModelAndView("RuleListing");
		return m;

	}

	@RequestMapping(value = { "/statusListingdata" }, method = RequestMethod.GET)
	public void statusListingdata(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		System.out.println("statusListingdata:::::::");
		JSONArray array = null;
		PrintWriter out = null;
		try {
			String status = request.getParameter("status");
			System.out.println("chart status :" + status);

			array = new JSONArray();
			out = response.getWriter();
			array = DashboardService.statusListingdata(status);
			out.print(array);
		} catch (Exception e) {
			System.out.println("[ERROR] :: " + e);
		} finally {
			out.close();
		}
	}

	@RequestMapping(value = { "/Rulelistingon" }, method = RequestMethod.POST)
	public void Rulelistingonclick(ModelMap model, HttpServletRequest request, HttpServletResponse res,
			HttpSession session) {

		try {
			// System.out.println("inside viewAllEventListing4 methd::::::::::");

			String pageParam = request.getParameter("page");
			int page = 1;
			if (pageParam != null && !pageParam.isEmpty()) {
				page = Integer.parseInt(pageParam);
			}

//			String severity = request.getParameter("severity");
			String timerange = request.getParameter("time");
			DataCollectionNew dc = new DataCollectionNew();
			JSONArray logSource = dc.Rulelistingonclick(timerange, page);
			PrintWriter out = null;
			out = res.getWriter();
			out.print(logSource);
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	@RequestMapping(value = { "/Rulelistingon1" }, method = RequestMethod.POST)
	public void Rulelistingonclick1(ModelMap model, HttpServletRequest request, HttpServletResponse res,
			HttpSession session) {

		try {
			// System.out.println("inside viewAllEventListing4 methd::::::::::");

//			String severity = request.getParameter("severity");
			String timerange = request.getParameter("time");
			DataCollectionNew dc = new DataCollectionNew();
			JSONArray logSource = dc.Rulelistingonclick1(timerange);
			PrintWriter out = null;
			out = res.getWriter();
			out.print(logSource);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/getAllEventListingparticularidalert" }, method = RequestMethod.POST)
	public void getAllEventListingparticularidalert(ModelMap model, HttpServletRequest request, HttpServletResponse res,
			HttpSession session) {

		try {
			String id = request.getParameter("id");
			// String type=request.getParameter("type");
			System.out.println("inside viewAllEventListing4 methd alert::::::::::" + id);
//			DataCollection dc = new DataCollection();
//String logSource = dc.viewAllEventListing4particulaid(id,type);
			DataCollectionNew dc = new DataCollectionNew();
			String logSource = dc.viewAllEventListing4particulaidalert(id);
			PrintWriter out = null;
			out = res.getWriter();
			// logSource=logSource.replaceAll("[", "");
			// logSource=logSource.replaceAll("]", "");
			out.print(logSource);
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	@RequestMapping(value = { "/ChangeStatus" }, method = RequestMethod.POST)
	public void ChangeStatus(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		try {

			String status = request.getParameter("status");
			String id = request.getParameter("id");
			DataCollectionNew dc = new DataCollectionNew();
			// System.out.println("in try block DestinationIpPieChart :::");
			String filteredRecords = dc.ChangeStatus(status, id);
			System.out.println("after filteredRecords  footertable:::" + filteredRecords);

			PrintWriter out = null;
			out = res.getWriter();
			out.print(filteredRecords.toString());
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	@RequestMapping(value = { "/integrationdata" }, method = RequestMethod.GET)
	public void integrationListingdata(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		System.out.println("statusListingdata:::::::");
		JSONArray array = null;
		PrintWriter out = null;
		try {
			String status = request.getParameter("status");
			System.out.println("chart status :" + status);

			array = new JSONArray();
			out = response.getWriter();
			array = DashboardService.integrationListingdata(status);
			out.print(array);
		} catch (Exception e) {
			System.out.println("[ERROR] :: " + e);
		} finally {
			out.close();
		}
	}

	@RequestMapping(value = { "/RulelistingStatus" }, method = RequestMethod.POST)
	public void Rulelisting(ModelMap model, HttpServletRequest request, HttpServletResponse res, HttpSession session) {

		try {
			String status = request.getParameter("status");
			String timerange = request.getParameter("time");
			// System.out.println("inside viewAllEventListing4 methd::::::::::");
			DataCollectionNew dc = new DataCollectionNew();
			JSONArray logSource = dc.RulelistingStatus(status, timerange);
			PrintWriter out = null;
			out = res.getWriter();
			out.print(logSource.toString());
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	@RequestMapping(value = { "/PopupAlertRule" }, method = RequestMethod.POST)
	public void PopupAlertRule(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		try {

			DataCollectionNew dc = new DataCollectionNew();
			// System.out.println("in try block 1st :::");

			JSONArray filteredRecords = dc.PopupAlertRule();
			// System.out.println("after filteredRecords 1st:::");

			PrintWriter out = null;
			out = res.getWriter();
			out.print(filteredRecords);
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	@RequestMapping(value = { "/openClosedCount" }, method = RequestMethod.GET)
	public void distinct(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		try {
			// String status = request.getParameter("status");
			JSONObject filteredRecords = new JSONObject();
			DataCollectionNew dc = new DataCollectionNew();
			String timerange = request.getParameter("time");
			System.out.println("timerange openclosed:::" + timerange);

			// JSONArray filteredRecords = dc.getListofalertsbystatus(timerange);
			filteredRecords = dc.getOpenCloseCounts(timerange);
			// System.out.println("after filteredRecords 1st:::");

			PrintWriter out = null;
			out = res.getWriter();
			out.print(filteredRecords.toString());
		} catch (Exception e) {
			e.printStackTrace();
		}

	}


	@RequestMapping(value = { "/RulelistingAlerts" }, method = RequestMethod.POST)
	public void RulelistingAlerts(ModelMap model, HttpServletRequest request, HttpServletResponse res,
			HttpSession session) {

		try {

			String severity = request.getParameter("severity");

			// System.out.println("inside viewAllEventListing4 methd::::::::::");
			String timerange = request.getParameter("time");
			DataCollectionNew dc = new DataCollectionNew();
			JSONArray logSource = dc.RulelistingAlerts(severity, timerange);
			PrintWriter out = null;
			out = res.getWriter();
			out.print(logSource.toString());
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

//	@RequestMapping(value = { "/Alertstatus/{status}" }, method = RequestMethod.GET)
//	public ModelAndView AlertStatus(ModelMap model, @PathVariable("status") String status_val,
//			HttpServletRequest request, HttpServletResponse response) {
//		System.out.println("The IP is :- " + status_val);
//		model.addAttribute("status_val", status_val);
//		ModelAndView m = new ModelAndView("StatusListing");
//		return m;
//
//	}

	@RequestMapping(value = { "/Alertstatus" }, method = RequestMethod.GET)
	public ModelAndView AlertStatus(ModelMap model, HttpServletRequest request, HttpServletResponse response) {
		String status = request.getParameter("status");
		// String count=request.getParameter("count");
		// System.out.println("rule in AlertSummaryList:"+rule);
		model.addAttribute("status_val", status);

//     System.out.println("indexName in AlertSummaryList:"+indexName);
		ModelAndView m = new ModelAndView("StatusListing");
		return m;
	}

	@RequestMapping(value = { "/RulelistingAlerts1" }, method = RequestMethod.POST)
	public void RulelistingAlerts1(ModelMap model, HttpServletRequest request, HttpServletResponse res,
			HttpSession session) {

		try {
			String severity = request.getParameter("severity");
			// System.out.println("inside viewAllEventListing4 methd::::::::::");
			String timerange = request.getParameter("time");
			DataCollectionNew dc = new DataCollectionNew();
			JSONArray logSource = dc.RulelistingAlerts1(severity, timerange);
			PrintWriter out = null;
			out = res.getWriter();
			out.print(logSource.toString());
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/RulelistingRulename" }, method = RequestMethod.POST)
	public void RulelistingRulename(ModelMap model, HttpServletRequest request, HttpServletResponse res,
			HttpSession session) {

		try {
			// System.out.println("inside viewAllEventListing4 methd::::::::::");
			String rulename = request.getParameter("rule");
			DataCollection dc = new DataCollection();
			JSONArray logSource = dc.rulelistingRulename(rulename);
			PrintWriter out = null;
			out = res.getWriter();
			out.print(logSource.toString());
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

//	@RequestMapping(value = { "/checkElasticConnection" }, method = RequestMethod.GET)
//	public void checkElasticConnection(ModelMap model, HttpServletRequest request, HttpServletResponse res) {
//	    try {
//	        // Retrieve connection details from properties or configuration
//	        String elasticsearchip = "192.168.0.150"; // Replace with your actual Elasticsearch IP
//	        String elasticport = "9200"; // Replace with your actual Elasticsearch port
//	        String username = "elastic"; // Replace with your actual Elasticsearch username
//	        String password = "elastic"; // Replace with your actual Elasticsearch password
//
//	        DataCollection dc = new DataCollection();
//	        int connectionStatus = dc.checkElasticConnection(elasticsearchip, elasticport, username, password);
//
//	        PrintWriter out = res.getWriter();
//	        out.print(connectionStatus);
//	    } catch (Exception e) {
//	        e.printStackTrace();
//	    }
//	}

	public static String IPADDRESS = AppData.ELASTICSEARCHIP;
	public static int PORT = AppData.ELASTICSEARCHPORT;
	public static String USERNAME = AppData.ELASTICSEARCHUSERNAME;
	public static String PASSWORD = AppData.ELASTICSEARCHPASSWORD;

	@RequestMapping(value = { "/checkElasticConnection" }, method = RequestMethod.GET)
	public void checkElasticConnection(ModelMap model, HttpServletRequest request, HttpServletResponse res) {
		try {
			// Retrieve connection details from AppData
			String[] elasticsearchIps = { IPADDRESS };
			int elasticport = PORT;
			String username = USERNAME;
			String password = PASSWORD;

			PrintWriter out = res.getWriter();
			for (String elasticsearchIp : elasticsearchIps) {
				DataCollectionNew dc = new DataCollectionNew();
				int connectionStatus = dc.checkElasticConnection(elasticsearchIp, elasticport, username, password);

				String result = String.valueOf(connectionStatus).trim();
				out.println("IP: " + elasticsearchIp + ", Status: " + result);
			}
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/HostPieChart" }, method = RequestMethod.POST)
	public void HostPieChart(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		try {
			// System.out.println("in start of try block of log source :::");
			JSONArray logSource = new JSONArray();
			String timerange = request.getParameter("time");
			System.out.println("timerange EventPieChart :::" + timerange);
			DataCollectionNew dc = new DataCollectionNew();

			logSource = dc.viewallhost(timerange);

			PrintWriter out = null;
			out = res.getWriter();
			out.print(logSource.toString());
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	@RequestMapping(value = { "/flowy" }, method = RequestMethod.GET)
	public String flowy(ModelMap model) {
		// System.out.println("In CreatePlaybook mapping");
		return "FlowyMaster";
	}

	@RequestMapping(value = { "/drawflow" }, method = RequestMethod.GET)
	public String drawflow(ModelMap model) {
		// System.out.println("In CreatePlaybook mapping");
		return "DrawFlow";
	}

	@RequestMapping(value = { "/host_ip/{ip}" }, method = RequestMethod.GET)
	public ModelAndView hostlisting_ip(ModelMap model, @PathVariable("ip") String ip_val, HttpServletRequest request,
			HttpServletResponse response) {
//		System.out.println("The IP is :- " + ip_val);
		model.addAttribute("ip_val", ip_val);
		ModelAndView m = new ModelAndView("Hostsummary");
		return m;

	}

	@RequestMapping(value = { "/dashboardiplisting" }, method = RequestMethod.POST)
	public void getipListing(ModelMap model, HttpServletRequest request, HttpServletResponse res, HttpSession session) {

		try {
			String ip = request.getParameter("ip");
//			System.out.println("dashboardiplisting ip:" + ip);

			// DataCollection dc = new DataCollection();
			DataCollection dc = new DataCollection();
			JSONArray logSource = dc.getipListing(ip);
			PrintWriter out = null;
			out = res.getWriter();
			out.print(logSource.toString());
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	@RequestMapping(value = { "/getAllEventListingdistinctrulename" }, method = RequestMethod.POST)
	public void getAllEventListingdistinctrulename(ModelMap model, HttpServletRequest request, HttpServletResponse res,
			HttpSession session) {

		try {
			System.out.println("in rulename imp fileds");
			DataCollectionNew dc = new DataCollectionNew();
			JSONArray logSource = dc.viewAllEventListingdistinctrulename();
			PrintWriter out = null;
			out = res.getWriter();
			// logSource=logSource.replaceAll("[", "");
			// logSource=logSource.replaceAll("]", "");
			out.print(logSource);
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	@RequestMapping(value = { "/getAllEventListingparticularid" }, method = RequestMethod.POST)
	public void getAllEventListingparticularid(ModelMap model, HttpServletRequest request, HttpServletResponse res,
			HttpSession session) {

		try {
			String id = request.getParameter("id");
			// String type=request.getParameter("type");
			System.out.println("inside viewAllEventListing4 methd::::::::::" + id);
			// DataCollection dc = new DataCollection();
			// String logSource = dc.viewAllEventListing4particulaid(id,type);
			DataCollectionNew dc = new DataCollectionNew();
			String logSource = dc.viewAllEventListing4particulaid(id);
			PrintWriter out = null;
			out = res.getWriter();
			// logSource=logSource.replaceAll("[", "");
			// logSource=logSource.replaceAll("]", "");
			out.print(logSource);
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	@RequestMapping(value = { "/getAllEventListingdistinctrule" }, method = RequestMethod.POST)
	public void getAllEventListingdistinctrule(ModelMap model, HttpServletRequest request, HttpServletResponse res,
			HttpSession session) {

		try {

			DataCollectionNew dc = new DataCollectionNew();
			JSONArray logSource = dc.viewAllEventListingdistinctrule();
			PrintWriter out = null;
			out = res.getWriter();
			// logSource=logSource.replaceAll("[", "");
			// logSource=logSource.replaceAll("]", "");
			out.print(logSource);
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	@RequestMapping(path = "/showallplaybook123", method = RequestMethod.GET)
	public void showallplaybook123(ModelMap model, HttpServletRequest request, HttpServletResponse res) {
		System.out.println("ShowPlaybook Controller::");
		JSONArray array = null;
		PrintWriter out = null;
		try {
//		String type = request.getParameter();
			array = new JSONArray();
			out = res.getWriter();
			array = dashboard_dao.showallplaybook123();
			out.print(array);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(path = "/getactionrule", method = RequestMethod.GET)
	public void showactionrule(ModelMap model, HttpServletRequest request, HttpServletResponse res) {
		System.out.println("ShowPlaybook Controller::");
		JSONArray array = null;
		PrintWriter out = null;
		try {
			String tag = request.getParameter("tag");
			System.out.println("taggggg  " + tag);
			array = new JSONArray();
			out = res.getWriter();
			array = dashboard_dao.showactionrule(tag);
			out.print(array);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(path = "/getactionrule2", method = RequestMethod.GET)
	public void showactionrule2(ModelMap model, HttpServletRequest request, HttpServletResponse res) {
		System.out.println("ShowPlaybook Controller::");
		JSONArray array = null;
		PrintWriter out = null;
		try {
			array = new JSONArray();
			out = res.getWriter();
			array = dashboard_dao.showactionrule2();
			out.print(array);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(path = "/rulechart", method = RequestMethod.GET)
	public void rulechart(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		System.out.println("innnnn pie chart Controller : ");
		PrintWriter out = null;

		try {
			out = response.getWriter();
			HttpSession htt = request.getSession(true);

//		String uname = (String) htt.getAttribute("username");
//		String userfullname = (String) session.getAttribute("fullname");
//		String role = (String) session.getAttribute("role");

			JSONObject result = dashboard_dao.rulechar();
			System.out.println("Result value in Groupchecked: " + result);
			out.print(result);
		} catch (Exception e) {
			e.printStackTrace();
			System.out.println("Exception in Groupchecked Controller : " + e);
		}
	}

	// insert code
	@RequestMapping(value = { "/getactionrule12" }, method = RequestMethod.POST)
	public void insert(ModelMap model, HttpServletRequest request, HttpServletResponse res, HttpSession session) {
		try {
			DataCollectionNew dc = new DataCollectionNew();
			JSONArray logSource = dc.actionrule();
			// Save the actionable data and get the result
			String result = dashboard_dao.saveactionable(logSource);
			System.out.println("Result of saving actionable data:::::::::::::::::" + result);
			// Print the result to the response
			PrintWriter out = res.getWriter();
			if (result == null) {
				out.print("error");
			} else {
				out.print(result);
			}
		} catch (Exception e) {
			// Handle exceptions gracefully
			e.printStackTrace();
			// You might want to log the exception or return a meaningful error message here
		}
	}

	@RequestMapping(value = { "/RuleInfo" }, method = RequestMethod.POST)
	public void RuleInfo(ModelMap model, HttpServletRequest request, HttpServletResponse res, HttpSession session) {

		try {

			String id = request.getParameter("id");

			System.out.println("id>>>::::" + id);

			DataCollectionNew dc = new DataCollectionNew();
			JSONArray logSource = dc.RuleInfo(id);
			PrintWriter out = null;
			out = res.getWriter();
			out.print(logSource);
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	@RequestMapping(value = { "/RecentIncident" })
	public ModelAndView RecentIncident(ModelMap model, HttpServletRequest request, HttpServletResponse response) {
		ModelAndView m = new ModelAndView("RecentIncident");
		return m;
	}

	@RequestMapping(value = { "/Vulnerability" })
	public ModelAndView Vulnerabilitydashboard() {
		ModelAndView m = new ModelAndView("Vulnerabilitydashboard");
		return m;
	}

	@RequestMapping(path = "/vulnerabilitydata", method = RequestMethod.GET)
	public void vulnerability(ModelMap model, HttpServletRequest request, HttpServletResponse res) {
		System.out.println("Mitre_vulnerabilities Controller::");
		JSONArray array = null;
		PrintWriter out = null;
		try {
			array = new JSONArray();
			out = res.getWriter();
			array = dashboard_dao.vulnerability();
			System.out.println("vulnerability++++array " + array);
			out.print(array);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	// cve datatable

	@RequestMapping(path = "/vulnerabilitytabledata", method = RequestMethod.GET)
	public void vulnerabilitytabledata(ModelMap model, HttpServletRequest request, HttpServletResponse res) {
		// System.out.println("vulnerabilitytabledata");

		JSONArray dataArray = new JSONArray();
		JSONObject responseObj = new JSONObject();

		try {
			PrintWriter out = res.getWriter();

			String pageParam = request.getParameter("page");
			int page = 1;
			if (pageParam != null && !pageParam.isEmpty()) {
				page = Integer.parseInt(pageParam);
			}

			// Get vulnerability data
			dataArray = dashboard_dao.vulnerabilitytabledata(page);

			// Get last fetched timestamp
			Date lastFetched = dashboard_dao.getLatestCreatedAt(); // Make sure this method works as expected
			String formattedTime = new SimpleDateFormat("dd/MM/yyyy, hh:mm:ss a").format(lastFetched);

			// Add data and timestamp to response
			responseObj.put("data", dataArray);
			responseObj.put("lastFetched", formattedTime);

			out.print(responseObj.toString());
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(path = "/getosinttabledata", method = RequestMethod.GET)
	public void getosinttabledata(HttpServletRequest request, HttpServletResponse res) {
		JSONObject responseObj = new JSONObject();
		JSONArray dataArray = new JSONArray();

		try {
			PrintWriter out = res.getWriter();
			int page = 1;
			String pageParam = request.getParameter("page");
			if (pageParam != null && !pageParam.isEmpty()) {
				page = Integer.parseInt(pageParam);
			}

			dataArray = dashboard_dao.getosinttabledata(page);
			Date lastFetched = dashboard_dao.getLatestCreatedAt();
			String formattedTime = new SimpleDateFormat("dd/MM/yyyy, hh:mm:ss a").format(lastFetched);

			responseObj.put("data", dataArray);
			responseObj.put("lastFetched", formattedTime);

			out.print(responseObj.toString());
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(path = "/IPaddressTables", method = RequestMethod.POST)
	public void IPaddressTables(ModelMap model, HttpServletRequest request, HttpServletResponse res) {
		System.out.println("IPaddressTables Controller::");
		JSONArray array = null;
		PrintWriter out = null;
		String ipadd = request.getParameter("ipadd");

		try {
			array = dashboard_dao.IPaddressTables(ipadd);
			// System.out.println("IPaddressTables++++array " + array);

			// Set the response type to JSON
			res.setContentType("application/json");
			out = res.getWriter();
			out.print(array);
			out.flush();
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(path = "/severityTable", method = RequestMethod.POST)
	public void severityTable(ModelMap model, HttpServletRequest request, HttpServletResponse res) {
		System.out.println("severityTable Controller::");
		JSONArray array = null;
		PrintWriter out = null;
		String sevid = request.getParameter("sevid");

		try {
			array = dashboard_dao.severityTable(sevid);
			// System.out.println("IPaddressTables++++array " + array);

			// Set the response type to JSON
			res.setContentType("application/json");
			out = res.getWriter();
			out.print(array);
			out.flush();
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/Rulelisting2" }, method = RequestMethod.POST)
	public void Rulelisting2(ModelMap model, HttpServletRequest request, HttpServletResponse res, HttpSession session) {

		try {
			// System.out.println("inside viewAllEventListing4 methd::::::::::");
			String rulename = request.getParameter("rule");
			String id = request.getParameter("id");
			// String indexName = request.getParameter("indexName");
			System.out.println("rulename2::::" + rulename);
			System.out.println("id2::::" + id);
			DataCollectionNew dc = new DataCollectionNew();
			JSONArray logSource = dc.rulelisting2(rulename, id);
			PrintWriter out = null;
			out = res.getWriter();
			out.print(logSource.toString());
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	@RequestMapping(value = { "/ChangeStatus1" }, method = RequestMethod.POST)
	public void ChangeStatus1(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		try {

			String status = request.getParameter("status");
			String id = request.getParameter("id");
			String index = request.getParameter("index");
			DataCollectionNew dc = new DataCollectionNew();
			System.out.println("index:::" + index);
			String filteredRecords = dc.ChangeStatus1(status, id, index);
			System.out.println("after filteredRecords  footertable:::" + filteredRecords);

			PrintWriter out = null;
			out = res.getWriter();
			out.print(filteredRecords.toString());
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	@RequestMapping(value = { "/updateIncident" }, method = RequestMethod.POST)
	public void updatePlaybookNode(HttpServletRequest req, HttpServletResponse res) {

		PrintWriter out = null;
		try {

			String SR_NO = req.getParameter("srno");
			System.out.println(":::::::::::::" + SR_NO);

			String assign_to = req.getParameter("assign_to");
			System.out.println(":::::::::::::: " + assign_to);

			String assign_date = req.getParameter("assign_date");
			System.out.println("::::::::::::: " + assign_date);

			String status = req.getParameter("status");
			System.out.println("::::::::::::: " + status);

			String playbook_type = req.getParameter("playbook_type");
			System.out.println("::::::::::::: " + playbook_type);

			String casename = req.getParameter("casename");
			System.out.println("::::::::::::: " + casename);

			out = res.getWriter();
			String result = dashboard_dao.updatePlaybookNode(SR_NO, assign_to, assign_date, status, playbook_type,
					casename);
//			System.out.println(result);
			out.print(result);

		} catch (Exception e) {
			e.printStackTrace();
		} finally {
			out.close();
		}
	}

	@RequestMapping(path = "/getPlaybookActiveGraph", method = RequestMethod.POST)
	public void getPlaybookActiveGraph(ModelMap model, HttpServletRequest request, HttpServletResponse res) {
		System.out.println("++++getPlaybookActiveGraph++++++");

		try {
			JSONArray result = dashboard_dao.getPlaybookActiveGraph();
			System.out.println("resutgetPlaybookActiveGraph " + result);
			PrintWriter out = null;
			out = res.getWriter();
			out.print(result);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(path = "/completeBar", method = RequestMethod.POST)
	public void completeBar(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		String Status = request.getParameter("Status");
		String session_username = request.getParameter("session_username");
//		System.out.println("session username " + session_username);
		try {
			JSONArray result = DashboardService.completeBar(Status, session_username);
			PrintWriter out = null;
			out = res.getWriter();
			out.print(result);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(path = "/enableDisableDetails", method = RequestMethod.POST)
	public void enableDisableDetails(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		String Status = request.getParameter("Status");
		String username = request.getParameter("username");
//		System.out.println("session username " + session_username);
		try {
			JSONArray result = DashboardService.enableDisableDetails(Status, username);
			PrintWriter out = null;
			out = res.getWriter();
			out.print(result);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/getInstanceCount" }, method = RequestMethod.GET)
	public JSONObject getInstanceCount(ModelMap model, HttpServletRequest request, HttpServletResponse response) {

		System.out.println("inside controller getInstanceCount ");
		PrintWriter out = null;
		try {
			out = response.getWriter();
			JSONArray data = DashboardService.getInstanceCount();
			out.print(data);
		} catch (Exception e) {
			e.printStackTrace();
		}
		return null;
	}

	@RequestMapping(path = "/notificationCount", method = RequestMethod.GET)
	public void notificationCount(ModelMap model, HttpServletRequest request, HttpServletResponse res) {
		String session_username = request.getParameter("session_username");
		try {

			JSONArray result = dashboard_dao.notificationCount(session_username);
			// System.out.println("inside checkfortask result " + result);
			PrintWriter out = null;
			out = res.getWriter();
			out.print(result);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/getfieldnames" }, method = RequestMethod.POST)
	public void getFieldName(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		try {
			System.out.println("in start of filedcomment:::");
			// DataCollection dc = new DataCollection();
			// System.out.println("in try block EventCount4t::: :::");
			DataCollection dc = new DataCollection();
			JSONArray filteredRecords = dc.getFieldName();

			// System.out.println("after filteredRecords of EventCount4t::::::");

			PrintWriter out = null;
			out = res.getWriter();
			out.print(filteredRecords);
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	@RequestMapping(value = { "/getMTTData" }, method = RequestMethod.GET)
	public void getMTTData(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		try {
			// String status = request.getParameter("status");
			JSONArray filteredRecords = new JSONArray();
			DataCollectionNew dc = new DataCollectionNew();
//			String timerange = request.getParameter("time");
//			System.out.println("getMTTData:::" + timerange);

			filteredRecords = dc.getMTTData();
			// System.out.println("after filteredRecords 1st:::");

			PrintWriter out = null;
			out = res.getWriter();
			out.print(filteredRecords.toString());
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	

	
//	@RequestMapping(value = { "/getKpireport" }, method = RequestMethod.GET)
//	public void getkpireport(ModelMap model, HttpServletRequest request, HttpServletResponse res) {
//		System.out.println("In main getKpireport");
//
//		try {
//			// String status = request.getParameter("status");
////			JSONArray filteredRecords = new JSONArray();
//			DataCollectionNew dc = new DataCollectionNew();
////			String timerange = request.getParameter("time");
////			System.out.println("getMTTData:::" + timerange);
//
//			String filteredRecords = dc.getKpireport();
//			// System.out.println("after filteredRecords 1st:::");
//
//			PrintWriter out = null;
//			out = res.getWriter();
//			out.print(filteredRecords.toString());
//		} catch (Exception e) {
//			e.printStackTrace();
//		}
//
//	}

	@RequestMapping(value = { "/getKpireport" }, method = RequestMethod.GET)
	public void getkpireport(ModelMap model, HttpServletRequest request, HttpServletResponse res) {
		System.out.println("In main getKpireport");

		try {
			kpireportdatafetching abc = new kpireportdatafetching();
			String filteredRecords = abc.getSystemOverview(); // fetch metrics

			res.setContentType("application/json");
			res.setCharacterEncoding("UTF-8");
			PrintWriter out = res.getWriter();
			out.print(filteredRecords);
			out.flush();
		} catch (Exception e) {
			e.printStackTrace();
			res.setStatus(HttpServletResponse.SC_INTERNAL_SERVER_ERROR);
		}
	}

	@RequestMapping(value = { "/MTTRorMTTDlisting" }, method = RequestMethod.GET)
	public void getMTTRorMTTDlisting(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		try {

			JSONArray filteredRecords = new JSONArray();
			String timerange = request.getParameter("time");
			DataCollectionNew dc = new DataCollectionNew();
			filteredRecords = dc.getMttrorMttdlisting(timerange);
			PrintWriter out = null;
			out = res.getWriter();
			out.print(filteredRecords.toString());
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	// Shift Management System
	@RequestMapping(value = { "/uploadShiftReport" })
	public ModelAndView report() {
		ModelAndView m = new ModelAndView("report");
		return m;
	}

	@RequestMapping(value = { "/uploadShiftReport" }, method = RequestMethod.POST)
	@ResponseBody
	public String uploadShiftReport(@RequestParam("file") MultipartFile file) {
		System.out.println("Received file: " + file.getOriginalFilename());
		String response = DashboardService.processShiftFile(file);
		System.out.println("Processing response: " + response);
		return response;
	}

	@RequestMapping(value = { "/getEmployeeShiftDetails" }, method = RequestMethod.GET)
	public void getEmployeeShiftDetails(HttpServletResponse response) {
//		System.out.println("gettinggggggg");
		response.setContentType("application/json");
		PrintWriter out = null;
		try {
			out = response.getWriter();
			out.print(DashboardService.getEmployeeShiftDetails());
		} catch (Exception e) {
			e.printStackTrace();
		} finally {
			if (out != null) {
				System.out.println("divya" + out);
				out.close();
			}
		}
	}
	//soc
		@RequestMapping(value = { "/SOCShift" })
		public ModelAndView SOCShift() {
			ModelAndView m = new ModelAndView("SOCShiftManage");
			return m;
		}
		
	@RequestMapping(value = { "/osint" })
	public ModelAndView osintsvetrendsdb() {
		ModelAndView o = new ModelAndView("osintcvetrendsdb");
		return o;
	}

	@RequestMapping(value = { "/cve" })
	public ModelAndView cvedashboard() {
		ModelAndView c = new ModelAndView("cvedashboard");
		return c;
	}

	@RequestMapping(value = { "/osintdb" })
	public ModelAndView osintdashboard() {
		ModelAndView g = new ModelAndView("osintdashboard");
		return g;
	}

	@RequestMapping(value = { "/Integration" })
	public ModelAndView addTpIntegration() {
//		DataCollectionNew dc = new DataCollectionNew();
//		JSONArray logSource = dc.cvedata();
//		System.out.println("lololo " + logSource);
		ModelAndView d = new ModelAndView("addTpIntegration");
		return d;
	}
	@RequestMapping(value = { "/ThreadDataSoar" })
	public ModelAndView ThreadData() {
		ModelAndView m = new ModelAndView("threatintel");
		return m;
	}

	@RequestMapping(value = "/refreshosint", method = RequestMethod.POST)
	@ResponseBody
	public String refreshOsintData() {
		try {
			DashboardService.fetchAndStoreFromThreatFox();
			return "success";
		} catch (Exception e) {
			e.printStackTrace();
			return "error";
		}
	}

	@RequestMapping(value = "/refreshcve", method = RequestMethod.POST)
	@ResponseBody
	public String refreshcveData() {
		try {
			DashboardService.fetchAndStoreFromnvd();
			return "success";
		} catch (Exception e) {
			e.printStackTrace();
			return "error";
		}
	}

	@RequestMapping(value = { "/PeriodicReporting" })
	public ModelAndView PeriodicReporting() {
		ModelAndView m = new ModelAndView("PeriodicReporting");
		return m;
	}

	// Periodic Reporting form submission
	@RequestMapping(value = "/saveOrUpdatePeriodicReport", method = RequestMethod.POST)
	public void saveOrUpdatePeriodicReport(HttpServletRequest request, HttpServletResponse response) {
		
		 String id = request.getParameter("id"); // ⭐ ADD
	    String reportName = request.getParameter("reportName");
	    String reportType = request.getParameter("reportType");
	    String scheduleTime = request.getParameter("scheduleTime");
	    String scheduleDays = request.getParameter("scheduleDays"); // ⭐ NEW
	    String recipientName = request.getParameter("recipientName");
	    String recipientEmail = request.getParameter("recipientEmail");

	    try {
	        String result = DashboardService.saveOrUpdatePeriodicReport(
	        		   id,  reportName, reportType, scheduleTime, scheduleDays,  recipientName, recipientEmail
	        );

	        PrintWriter out = response.getWriter();
	        out.print(result);

	    } catch (Exception e) {
	        e.printStackTrace();
	    }
	}

	// Loading Periodic Reports into the DataTable
	@RequestMapping(value = "/getPeriodicReports", method = RequestMethod.POST)
	public void getPeriodicReports(HttpServletRequest request, HttpServletResponse response) {

		try {
			JSONArray reportsArray = DashboardService.getPeriodicReports();

			PrintWriter out = response.getWriter();
			out.print(reportsArray.toString());

		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	/// Delete option for the Periodic Report
	@RequestMapping(value = "/deletePeriodicReport", method = RequestMethod.POST)
	public void deletePeriodicReport(HttpServletRequest request, HttpServletResponse response) throws IOException {
		int id = Integer.parseInt(request.getParameter("id"));
		System.out.println("in the controllerrrrrr periodic" + id);
		String result = DashboardService.deleteReport(id);
		response.getWriter().write(result);
	}

	// Edit option for the Periodic Report
	@RequestMapping(value = "/getPeriodicReportById", method = RequestMethod.POST)
	public void getPeriodicReportById(HttpServletRequest request, HttpServletResponse response) {

		try {
			String id = request.getParameter("id");
			System.out.println("controlerrrrrrrr get details id:" + id.toString());
			JSONArray reportArray = DashboardService.getPeriodicReportById(id);
			System.out.println("controlerrr periodc result" + reportArray);
			PrintWriter out = response.getWriter();
			out.print(reportArray.toString());

		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	// status button toggle
	@RequestMapping(value = { "/updateReportStatus" }, method = RequestMethod.POST)
	public void updateReportStatus(HttpServletRequest request, HttpServletResponse res) {
		PrintWriter out = null;
		try {
			int reportId = Integer.parseInt(request.getParameter("reportId"));
			String status = request.getParameter("status");

			boolean updated = DashboardService.updateReportStatus(reportId, status);

			out = res.getWriter();
			if (updated) {
				out.print("success");
			} else {
				out.print("failed");
			}

		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/MailConfiguration1" })
	public ModelAndView MailConfiguration1() {
		ModelAndView m = new ModelAndView("MailConfiguration1");
		return m;
	}

	@RequestMapping(value = { "/createdynamicdashboard" }, method = RequestMethod.GET)
	public ModelAndView createdynamicdashboard() {
		ModelAndView m = new ModelAndView("createdynamicdashboard");
		return m;
	}

	@RequestMapping(value = { "/DashboardView" }, method = RequestMethod.GET)
	public ModelAndView DashboardView() {
		ModelAndView m = new ModelAndView("DashboardView");
		return m;
	}

	@RequestMapping(value = "/generateChart", method = RequestMethod.POST)
	@ResponseBody
	public void generateChart(@RequestParam(value = "chartType", required = true) String chartType,
			@RequestParam(value = "xAxis", required = false) String xAxis,
			@RequestParam(value = "yAxis", required = false) String yAxis,
			@RequestParam(value = "field", required = false) String field,
			@RequestParam(value = "dateRange", required = true) String dateRange,
			@RequestParam(value = "time", required = true) String time,
			@RequestParam(value = "topRecords", defaultValue = "10") int topRecords, HttpServletResponse response) {

		System.out.println("-------- " + xAxis + "  " + yAxis + "  " + "----" + field);
		try {
			response.setContentType("application/json");
			response.setCharacterEncoding("UTF-8");
			AllEventCollector1 dc = new AllEventCollector1();
			JSONObject result = dc.generateChartData(chartType, xAxis, yAxis, field, dateRange, time, topRecords);
			System.out.println(result);
			PrintWriter out = response.getWriter();
			out.print(result.toString());
			out.flush();
		} catch (Exception e) {
			e.printStackTrace();
			try {
				JSONObject errorResponse = new JSONObject();
				errorResponse.put("success", false);
				errorResponse.put("message", "Error generating chart data: " + e.getMessage());
				PrintWriter out = response.getWriter();
				out.print(errorResponse.toString());
				out.flush();
			} catch (Exception ex) {
				ex.printStackTrace();
			}
		}
	}

	@RequestMapping(value = "/getVTResponseByIP", method = RequestMethod.GET)
	public void getVTResponseByIP(HttpServletRequest request, HttpServletResponse response) {

		// System.out.println("Inside controller getVTResponseByIP");

		try {
			String ip = request.getParameter("ipaddress");
			JSONArray arr = DashboardService.getVTResponseByIP(ip);

			PrintWriter out = response.getWriter();
			out.print(arr.toString());
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/getProcessDetails" }, method = RequestMethod.POST)
	public void getProcessDetails(ModelMap model, HttpServletRequest request, HttpServletResponse res,
			HttpSession session) {

		try {
			String id = request.getParameter("id");
			System.out.println("Inside getProcessDetails method for ID: " + id);

//	        AllEventCollector1 dc = new AllEventCollector1();
			DataCollectionNew dc = new DataCollectionNew();
			String processDetails = dc.getProcessDetailsById(id);

			PrintWriter out = res.getWriter();
			out.print(processDetails);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}
	
	
	
	 // divya 
	

	@RequestMapping(value = "/saveApi", method = RequestMethod.POST)
	@ResponseBody
	public String saveApi(@RequestBody ThreatApi api) {
	    DashboardService.saveApi(api);
	    return "success";
	}

	@RequestMapping(value = "/getApis", method = RequestMethod.GET)
	@ResponseBody
	public List<ThreatApi> getApis() {
	    return DashboardService.getAllApis();
	}

	@RequestMapping(value = "/fetchThreatData", method = RequestMethod.GET)
	@ResponseBody
	public ResponseEntity<String> fetchThreatData(@RequestParam("id") int id) {
	    ThreatApi api = DashboardService.getApiById(id);

	    if (api == null) {
	        return ResponseEntity.badRequest().body("API not found");
	    }

	    String apiName = api.getName().trim().toLowerCase();

	    try {
	        switch (apiName) {
	            case "threatfox":
	                DashboardService.fetchAllThreatFoxData(api.getUrl(), api.getAuthKey(), api);
	                break;

	            case "nvd":
	                DashboardService.fetchAllNvdData(api.getUrl(), api.getAuthKey(), api);
	                break;

	            default:
	                return ResponseEntity.badRequest().body("Unsupported API Name");
	        }
	    } catch (Exception ex) {
	        ex.printStackTrace();
	        return ResponseEntity.status(500).body("Error: " + ex.getMessage());
	    }

	    return ResponseEntity.ok("SUCCESS");
	}

	@RequestMapping(value = "/getThreatDataFromDB", method = RequestMethod.GET)
	@ResponseBody
	public Map<String, Object> getThreatDataFromDB(
	        @RequestParam("apiName") String apiName,
	        @RequestParam(defaultValue = "1") int page,
	        @RequestParam(defaultValue = "100") int size) {

	    Map<String, Object> response = new HashMap<>();

	    try {
	        List<?> data;
	        long totalRecords;

	        if (apiName.toLowerCase().contains("threatfox")) {
	            if (size > 100000) {
	                data = DashboardService.getThreatDataFromDB();
	                totalRecords = data.size();
	            } else {
	                data = DashboardService.getThreatDataPage(page, size);
	                totalRecords = DashboardService.getThreatDataCount();
	            }
	        }
	        else if (apiName.toLowerCase().contains("nvd")) {
	            if (size > 100000) {
	                data = DashboardService.getNvdDataFromDB();
	                totalRecords = data.size();
	            } else {
	                data = DashboardService.getNvdDataPage(page, size);
	                totalRecords = DashboardService.getNvdDataCount();
	            }
	        }
	        else {
	            response.put("data", Collections.emptyList());
	            response.put("totalRecords", 0);
	            response.put("page", page);
	            response.put("size", size);
	            return response;
	        }

	        int totalPages = (int) Math.ceil((double) totalRecords / size);

	        response.put("data", data);
	        response.put("totalRecords", totalRecords);
	        response.put("page", page);
	        response.put("size", size);
	        response.put("totalPages", totalPages);

	        System.out.println(" Returning " + data.size() + " records for API: " + apiName);

	    } catch (Exception e) {
	        e.printStackTrace();
	        response.put("error", e.getMessage());
	        response.put("data", Collections.emptyList());
	        response.put("totalRecords", 0);
	    }

	    return response;
	}

	@RequestMapping(value = "/searchThreatLocal", method = RequestMethod.GET)
	@ResponseBody
	public ResponseEntity<?> searchThreatLocal(
	        @RequestParam("query") String query,
	        @RequestParam("apiName") String apiName) {
	    
	    try {
	        System.out.println(" LOCAL SEARCH - Query: " + query + ", API: " + apiName);
	        
	        String normalizedApiName = apiName.toLowerCase().trim();
	        List<?> results;
	        
	    
	        if (normalizedApiName.contains("threatfox")) {
	            results = DashboardService.searchThreatFoxLocal(query);
	            System.out.println(" ThreatFox local search: " + results.size() + " results");
	        } else if (normalizedApiName.contains("nvd")) {
	            results = DashboardService.searchNvdLocal(query);
	            System.out.println(" NVD local search: " + results.size() + " results");
	        } else {
	            return ResponseEntity.badRequest().body("Unsupported API name: " + apiName);
	        }
	        
	        return ResponseEntity.ok(results);
	        
	    } catch (Exception e) {
	        System.err.println(" Error in local search: " + e.getMessage());
	        e.printStackTrace();
	        return ResponseEntity.status(500).body("Error: " + e.getMessage());
	    }
	}

	
	@RequestMapping(value = "/searchThreatGlobal", method = RequestMethod.GET)
	@ResponseBody
	public ResponseEntity<?> searchThreatGlobal(
	        @RequestParam("query") String query,
	        @RequestParam("apiName") String apiName,
	        @RequestParam("apiId") int apiId) {
	    
	    try {
	        System.out.println(" GLOBAL SEARCH - Query: " + query + ", API: " + apiName);
	        
	        ThreatApi api = DashboardService.getApiById(apiId);
	        if (api == null) {
	            return ResponseEntity.badRequest().body("API configuration not found");
	        }
	        
	        String normalizedApiName = apiName.toLowerCase().trim();
	        List<?> results;
	        
	       
	        if (normalizedApiName.contains("threatfox")) {
	            results = DashboardService.searchThreatFoxGlobalDirectly(query, api);
	            System.out.println(" ThreatFox global search: " + results.size() + " results (direct from API)");
	        } else if (normalizedApiName.contains("nvd")) {
	            results = DashboardService.searchNvdGlobalDirectly(query, api);
	            System.out.println(" NVD global search: " + results.size() + " results (direct from API)");
	            
	            if (!results.isEmpty()) {
	                NvdData firstResult = (NvdData) results.get(0);
	                System.out.println(" First result: " + firstResult.getCveId());
	                System.out.println("   Description: " + firstResult.getDescription().substring(0, Math.min(100, firstResult.getDescription().length())));
	            }
	            
	        } else {
	            return ResponseEntity.badRequest().body("Unsupported API name: " + apiName);
	        }
	        
	        System.out.println("Returning " + results.size() + " results to frontend");
	        
	  
	        return ResponseEntity.ok(results);
	        
	    } catch (Exception e) {
	        System.err.println(" Error in global search: " + e.getMessage());
	        e.printStackTrace();
	        return ResponseEntity.status(500).body("Error: " + e.getMessage());
	    }
	}
	
	
	
	
	//Sysytem Monitor 
	@RequestMapping(value = { "/HealthReport" })
	public ModelAndView HealthReport() {
		ModelAndView m = new ModelAndView("HealthReport");
		return m;
	}
	
	
	//system health
	@RequestMapping(value = "/getSystemHealth", method = RequestMethod.POST)
	public String getSystemHealth(HttpServletResponse response) {

	    PrintWriter out = null;
	    System.out.println("inside controllerrrrrrrrrrrr system health");
	    try {
	        JSONArray result = DashboardService.getSystemHealth();
	        out = response.getWriter();
	        out.print(result);
	    } catch (Exception e) {
	        e.printStackTrace();
	    } finally {
	        if (out != null) out.close();
	    }

	    return null;
	}

	
	@RequestMapping(value = "/getSystemHealthdisk", method = RequestMethod.POST)
	public String getSystemHealthdisk(HttpServletResponse response) {

	    PrintWriter out = null;

	    try {
	        JSONArray arr = DashboardService.getSystemHealthdisk();
	        out = response.getWriter();
	        out.print(arr);

	    } catch (Exception e) {
	        e.printStackTrace();
	    } finally {
	        if (out != null) out.close();
	    }

	    return null;
	}
	
	@RequestMapping(value = "/getDefenderFirewallStatus", method = RequestMethod.POST)
	public String getDefenderFirewallStatus(HttpServletResponse response) {

	    PrintWriter out = null;

	    try {
	        JSONArray arr = DashboardService.getDefenderFirewallStatus();
	        out = response.getWriter();
	        out.print(arr);

	    } catch (Exception e) {
	        e.printStackTrace();
	    } finally {
	        if (out != null) out.close();
	    }

	    return null;
	}
	
	@RequestMapping(value = "/getOSInfo", method = RequestMethod.POST)
	public String getOSInfo(HttpServletResponse response) {

	    PrintWriter out = null;

	    try {
	        JSONArray arr = DashboardService.getOSInfo();
	        out = response.getWriter();
	        out.print(arr);

	    } catch (Exception e) {
	        e.printStackTrace();
	    } finally {
	        if (out != null) out.close();
	    }

	    return null;
	}
	
	private String getServerIP() {

	    try {
	        Enumeration<NetworkInterface> nets = NetworkInterface.getNetworkInterfaces();

	        while (nets.hasMoreElements()) {
	            NetworkInterface ni = nets.nextElement();

	            // Skip loopback, virtual or DOWN interfaces
	            if (!ni.isUp() || ni.isLoopback() || ni.isVirtual()) continue;

	            Enumeration<InetAddress> addrs = ni.getInetAddresses();

	            while (addrs.hasMoreElements()) {
	                InetAddress addr = addrs.nextElement();

	                if (!addr.isLoopbackAddress() && addr instanceof java.net.Inet4Address) {
	                    return addr.getHostAddress();   // return first IPv4
	                }
	            }
	        }

	    } catch (Exception ignored) {}

	    return "Unknown";
	}

	@RequestMapping(value = "/getSystemIP", method = RequestMethod.POST)
	public String getSystemIP(HttpServletResponse response) {

	    PrintWriter out = null;

	    try {
	        out = response.getWriter();
	        out.print(getServerIP());

	    } catch (Exception e) {
	        e.printStackTrace();
	    } finally {
	        if (out != null) out.close();
	    }

	    return null;
	}


	
	@ResponseBody
	@RequestMapping(value = "/getLiveCpuRam", method = RequestMethod.POST)
	public String getLiveCpuRam() {

	    try {
	        double cpu = SystemHealthMonitor.getOverallCpu();
	        double ram = SystemHealthMonitor.getUsedMemoryPercent();

	        JSONObject obj = new JSONObject();
	        obj.put("cpu", cpu);
	        obj.put("ram", ram);

	        return obj.toString();

	    } catch (Exception e) {
	        e.printStackTrace();
	        return "{}";
	    }
	}
	@RequestMapping(value = { "/QueryDashboardd" }, method = RequestMethod.GET)
	public String event(ModelMap model) {
		//// System.out.println("In AllEvent mapping");
		return "QueryDashboard";
	}
	
	//multipart report
	@RequestMapping(value = { "/MultiTypeReport" })
	public ModelAndView MultiTypeReport() {
		ModelAndView m = new ModelAndView("MultiTypeReport");
		return m;
	}
	
	@RequestMapping(value = "/downloadPdf", method = RequestMethod.POST)
	public void downloadPdf(HttpServletRequest request, HttpServletResponse response) {

	    try {
	        String reportType = request.getParameter("reportType");
	        String reportName = request.getParameter("reportName");  // ⭐ NEW
	        String[] selectedColumns = request.getParameterValues("columns[]");
	        String logoBase64 = request.getParameter("logoBase64");

	        if (selectedColumns == null) return;

	        List<String> uiColumns = Arrays.asList(selectedColumns);

	        List<Map<String, Object>> data;

	        switch (reportType) {
            case "action":
                data = DashboardService.fetchActionReport(uiColumns);
                break;

            case "sla":
                data = DashboardService.fetchSlaReport(uiColumns);
                break;

            case "periodic":     // ⭐ NEW
                data = DashboardService.fetchPeriodicReport(uiColumns);
                break;

            default:
                data = new ArrayList<>();
        }

	        byte[] pdfBytes = pdfReportGenerator.generateDynamicPdf(selectedColumns, data, logoBase64,reportName );

	        response.setContentType("application/pdf");
	        response.setHeader("Content-Disposition", "attachment; filename=" + reportType + "_Report.pdf");
	        response.getOutputStream().write(pdfBytes);

	    } catch (Exception e) {
	        e.printStackTrace();
	    }
	}

	
	@RequestMapping(value = "/downloadCsv", method = RequestMethod.POST)
	public void downloadCsv(HttpServletRequest request, HttpServletResponse response) {

	    try {
	        String reportType = request.getParameter("reportType");
	        String reportName = request.getParameter("reportName"); 
	        String[] selectedColumns = request.getParameterValues("columns[]");

	        List<String> uiColumns = Arrays.asList(selectedColumns);

	        List<Map<String, Object>> data;


	        switch (reportType) {
	            case "action":
	                data = DashboardService.fetchActionReport(uiColumns);
	                break;

	            case "sla":
	                data = DashboardService.fetchSlaReport(uiColumns);
	                break;

	            case "periodic":
	                data = DashboardService.fetchPeriodicReport(uiColumns);
	                break;

	            default:
	                data = new ArrayList<>();
	        }

	        String csv = CsvReportGenerator.generateCsv(uiColumns, data, reportName);

	        response.setContentType("text/csv");
	        response.setHeader("Content-Disposition", "attachment; filename=" + reportType + "_Report.csv");
	        response.getWriter().write(csv);

	    } catch (Exception e) {
	        e.printStackTrace();
	    }
	}
	
	
///SOC

	////
	/**
	 * Upload SOC Shift File
	 */
	@RequestMapping(value = "/uploadSOCShift", method = RequestMethod.POST)
	@ResponseBody
	public String uploadSOCShift(@RequestParam("file") MultipartFile file) {
	    try {
	        System.out.println("========================================");
	        System.out.println("FILE UPLOAD REQUEST RECEIVED");
	        
	        if (file == null || file.isEmpty()) {
	            return "Please select a file to upload.";
	        }
	        
	        String filename = file.getOriginalFilename();
	        if (filename == null || filename.trim().isEmpty()) {
	            return "Invalid file name.";
	        }
	        
	        if (!filename.contains(".")) {
	            return "File must have an extension.";
	        }
	        
	        String extension = filename.substring(filename.lastIndexOf(".")).toLowerCase();
	        
	        System.out.println("File: " + filename);
	        System.out.println("Extension: " + extension);
	        
	        // List of allowed extensions
	        List<String> allowed = Arrays.asList(".pdf", ".xls", ".xlsx", ".csv", ".txt");
	        
	        if (!allowed.contains(extension)) {
	            String error = "Error: invalid file type. Please upload PDF, Excel, CSV, or TXT file.";
	            System.out.println(error);
	            return error;
	        }
	        
	        System.out.println("File validation passed, processing...");
	        String result = DashboardService.processSOCShiftFile(file);
	        
	        System.out.println("Result: " + result);
	        System.out.println("========================================");
	        
	        return result;
	        
	    } catch (Exception e) {
	        System.err.println("ERROR: " + e.getMessage());
	        e.printStackTrace();
	        return "Error uploading file: " + e.getMessage();
	    }
	}

	/**
	 * Delete Shift - FIXED
	 */
	@RequestMapping(value = "/delete/{id}", method = RequestMethod.DELETE)
	@ResponseBody
	public ResponseEntity<Map<String, Object>> deleteShift(@PathVariable Long id) {
	    Map<String, Object> response = new HashMap<>();
	    
	    System.out.println("========================================");
	    System.out.println("DELETE REQUEST RECEIVED");
	    System.out.println("Shift ID: " + id);
	    System.out.println("========================================");
	    
	    try {
	        // Validate ID
	        if (id == null || id <= 0) {
	            response.put("status", "error");
	            response.put("message", "Invalid shift ID: " + id);
	            return ResponseEntity.badRequest().body(response);
	        }
	        
	        // Check if exists
	        SocShift existingShift = DashboardService.getShiftById(id);
	        if (existingShift == null) {
	            System.out.println("Shift not found: " + id);
	            response.put("status", "error");
	            response.put("message", "Shift not found with ID: " + id);
	            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
	        }
	        
	        System.out.println("Found shift: " + existingShift.getEmployeeName());
	        
	        // Perform delete
	        boolean deleted = DashboardService.deleteShift(id);
	        
	        if (deleted) {
	            System.out.println("✓ Delete successful");
	            response.put("status", "success");
	            response.put("message", "Shift deleted successfully");
	            response.put("deleted", true);
	            return ResponseEntity.ok(response);
	        } else {
	            System.out.println("✗ Delete failed");
	            response.put("status", "error");
	            response.put("message", "Failed to delete shift");
	            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
	        }
	        
	    } catch (Exception e) {
	        System.err.println("DELETE ERROR: " + e.getMessage());
	        e.printStackTrace();
	        response.put("status", "error");
	        response.put("message", "Error deleting shift: " + e.getMessage());
	        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
	    }
	}

	/**
	 * Get all shifts
	 */
	@RequestMapping(value = "/all", method = RequestMethod.GET)
	@ResponseBody
	public ResponseEntity<Map<String, Object>> getAllShifts() {
	    Map<String, Object> response = new HashMap<>();
	    try {
	        List<SocShift> shifts = DashboardService.getAllShifts();
	        response.put("status", "success");
	        response.put("data", shifts);
	        return ResponseEntity.ok(response);
	    } catch (Exception e) {
	        response.put("status", "error");
	        response.put("message", "Failed to retrieve shifts: " + e.getMessage());
	        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
	    }
	}

	/**
	 * Get shift by ID
	 */
	@RequestMapping(value = "/get/{id}", method = RequestMethod.GET)
	@ResponseBody
	public ResponseEntity<Map<String, Object>> getShiftById(@PathVariable Long id) {
	    Map<String, Object> response = new HashMap<>();
	    try {
	        SocShift shift = DashboardService.getShiftById(id);
	        if (shift != null) {
	            response.put("status", "success");
	            response.put("data", shift);
	            return ResponseEntity.ok(response);
	        } else {
	            response.put("status", "error");
	            response.put("message", "Shift not found");
	            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
	        }
	    } catch (Exception e) {
	        response.put("status", "error");
	        response.put("message", "Error retrieving shift: " + e.getMessage());
	        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
	    }
	}

	/**
	 * Save new shift
	 */
	@RequestMapping(value = "/save", method = RequestMethod.POST)
	@ResponseBody
	public ResponseEntity<Map<String, Object>> saveShift(@RequestBody SocShift shift) {
	    Map<String, Object> response = new HashMap<>();
	    try {
	        SocShift savedShift = DashboardService.saveShift(shift);
	        response.put("status", "success");
	        response.put("message", "Shift saved successfully");
	        response.put("data", savedShift);
	        return ResponseEntity.ok(response);
	    } catch (Exception e) {
	        e.printStackTrace();
	        response.put("status", "error");
	        response.put("message", "Failed to save shift: " + e.getMessage());
	        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
	    }
	}

	/**
	 * Update existing shift
	 */
	@RequestMapping(value = "/update/{id}", method = RequestMethod.PUT)
	@ResponseBody
	public ResponseEntity<Map<String, Object>> updateShift(
	        @PathVariable Long id, 
	        @RequestBody SocShift shift) {
	    Map<String, Object> response = new HashMap<>();
	    try {
	        shift.setId(id);
	        SocShift updatedShift = DashboardService.updateShift(shift);
	        if (updatedShift != null) {
	            response.put("status", "success");
	            response.put("message", "Shift updated successfully");
	            response.put("data", updatedShift);
	            return ResponseEntity.ok(response);
	        } else {
	            response.put("status", "error");
	            response.put("message", "Shift not found");
	            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
	        }
	    } catch (Exception e) {
	        e.printStackTrace();
	        response.put("status", "error");
	        response.put("message", "Failed to update shift: " + e.getMessage());
	        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
	    }
	}

	/**
	 * Get analysts roster
	 */
	@RequestMapping(value = "/analysts", method = RequestMethod.GET)
	@ResponseBody
	public ResponseEntity<Map<String, Object>> getAnalystsRoster() {
	    Map<String, Object> response = new HashMap<>();
	    try {
	        List<Map<String, Object>> analysts = DashboardService.getAnalystsRoster();
	        response.put("status", "success");
	        response.put("data", analysts);
	        return ResponseEntity.ok(response);
	    } catch (Exception e) {
	        response.put("status", "error");
	        response.put("message", "Failed to retrieve analysts: " + e.getMessage());
	        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
	    }
	}

	/**
	 * Get statistics
	 */
	@RequestMapping(value = "/stats", method = RequestMethod.GET)
	@ResponseBody
	public ResponseEntity<Map<String, Object>> getStatistics() {
	    Map<String, Object> response = new HashMap<>();
	    try {
	        Map<String, Object> stats = DashboardService.getStatistics();
	        response.put("status", "success");
	        response.put("data", stats);
	        return ResponseEntity.ok(response);
	    } catch (Exception e) {
	        response.put("status", "error");
	        response.put("message", "Failed to retrieve statistics: " + e.getMessage());
	        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
	    }
	}
	@RequestMapping(value = "/analysts-roster", method = RequestMethod.GET)
	@ResponseBody
	public ResponseEntity<Map<String, Object>> getAnalystsRosterFromTasks() {
	    Map<String, Object> response = new HashMap<>();
	    try {
	        List<Map<String, Object>> analysts = DashboardService.getAnalystsRosterFromTasks();
	        response.put("status", "success");
	        response.put("data", analysts);
	        return ResponseEntity.ok(response);
	    } catch (Exception e) {
	        response.put("status", "error");
	        response.put("message", "Failed to retrieve analysts: " + e.getMessage());
	        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
	    }
	}

	/**
	 * Get analyst performance details
	 */
	@RequestMapping(value = "/analyst-performance/{analystName}", method = RequestMethod.GET)
	@ResponseBody
	public ResponseEntity<Map<String, Object>> getAnalystPerformance(@PathVariable String analystName) {
	    Map<String, Object> response = new HashMap<>();
	    try {
	        Map<String, Object> performance = DashboardService.getAnalystPerformance(analystName);
	        response.put("status", "success");
	        response.put("data", performance);
	        return ResponseEntity.ok(response);
	    } catch (Exception e) {
	        response.put("status", "error");
	        response.put("message", "Failed to retrieve performance: " + e.getMessage());
	        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
	    }
	}
	

	//ImportIntelFeeds
	@RequestMapping(value = { "/ImportIntelFeeds" })
	public ModelAndView ImportIntelFeeds() {
		ModelAndView m = new ModelAndView("ImportIntelFeeds");
		return m;
	}
	
	@RequestMapping(value = "/getIntelFeeds", method = RequestMethod.POST)
	public String getIntelFeeds(HttpServletResponse response) {

	    PrintWriter out = null;

	    try {
	        out = response.getWriter();
	        JSONArray arr = DashboardService.getIntelFeeds();
	        out.print(arr.toString());
	    } catch (Exception e) {
	        e.printStackTrace();
	    } finally {
	        if (out != null) out.close();
	    }
	    return null;
	}
	
	
	@RequestMapping(value = "/importIntelFeed", method = RequestMethod.POST)
	public String importIntelFeed(
			   @RequestParam("file") MultipartFile file,
	            @RequestParam("format") String format,
	            @RequestParam("source") String source,
	            HttpServletResponse response) {
		//System.out.println("IMPORT HIT → " + format + " → " + file.getOriginalFilename());

	    PrintWriter out = null;

	    try {
	        out = response.getWriter();   
	        ImportResult result = DashboardService.importIntelFeed(file, format, source);
	        if (result == ImportResult.SUCCESS) {
	            out.print("success");
	        } else if (result == ImportResult.DUPLICATE) {
	            out.print("duplicate");
	        } else if (result == ImportResult.PARTIAL) {
	            out.print("partial");
	        }

	    } catch (Exception e) {
	        e.printStackTrace();
	        out.print("error");
	    } finally {
	        if (out != null) out.close();
	    }

	    return null; 
	}
	
	//intel Exchange STIX 
	@RequestMapping(value = { "/ThreatIntelExchange" })
	public ModelAndView ThreatIntelExchange() {
		ModelAndView m = new ModelAndView("ThreatIntelExchange");
		return m;
	}
	
	
	@RequestMapping(value = "/importIntelFeedStix", method = RequestMethod.POST)
	public void importIntelFeedStix(HttpServletRequest request,
	                                HttpServletResponse response) {

	    response.setContentType("application/json");
	    System.out.println("inside the stix controller");
	    try (PrintWriter out = response.getWriter()) {

	        String taxiiUrl = request.getParameter("taxiiUrl");
	        String authType = request.getParameter("authType");
	        String apiKey   = request.getParameter("apiKey");
	        String username = request.getParameter("username");

	        ImportResultSTIX result =
	            DashboardService.importFeed(taxiiUrl, authType, apiKey, username);

	        JSONObject json = new JSONObject();
	        json.put("inserted", result.getInserted());
	        json.put("updated", result.getUpdated());
	        System.out.println("coming outfrom  the stix controller");
	        out.print(json.toString());

	    } catch (Exception e) {
	        e.printStackTrace();
	    }
	}

	
	@RequestMapping(value = "/getStixdata", method = RequestMethod.POST)
	public String getStixdata(HttpServletResponse response) {

	    PrintWriter out = null;

	    try {
	        out = response.getWriter();
	        JSONArray arr = DashboardService.getStixdata();
	        out.print(arr.toString());
	    } catch (Exception e) {
	        e.printStackTrace();
	    } finally {
	        if (out != null) out.close();
	    }
	    return null;
	}
	
}
