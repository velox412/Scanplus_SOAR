package velox.co.in.siem.controller;

import java.io.IOException;
import java.io.PrintWriter;
import java.util.List;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;

import org.codehaus.jettison.json.JSONException;
import org.json.JSONArray;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.ModelMap;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.servlet.ModelAndView;

import com.itextpdf.text.log.SysoCounter;

import ElasticSearch.DataCollectionNew;
import velox.co.in.siem.dao.DashboardDao;
import velox.co.in.siem.dao.DashboardListingDao;
import velox.co.in.siem.service.DashboardService;
import velox.co.in.siem.service.LoginService;
import velox.co.in.siem.service.PlaybookService;
import velox.co.in.siem.service.SoarplaybookService;
import velox.co.in.siem.service.playbookserviceImpl;

@RequestMapping("/Playbook")
@Controller
public class PlayBookController {

	@Autowired
	private PlaybookService ser;

	@Autowired
	private SoarplaybookService playbookservice;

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

	@RequestMapping(value = { "/Playbook" }, method = RequestMethod.GET)
	public String Playbookshow(ModelMap model) {
		// System.out.println("In CreatePlaybook mapping");
		return "Playbookshow";

	}

	@RequestMapping(value = { "/playbookResponse" }, method = RequestMethod.GET)
	public String PlaybookResponse(ModelMap model) {
		// System.out.println("In CreatePlaybook mapping");
		// return "Playbookshow";
		return "PlaybookPage";

	}

	@RequestMapping(value = { "/CreatePlaybook" }, method = RequestMethod.GET)
	public String CreatePlaybook(ModelMap model) {
		// System.out.println("In CreatePlaybook mapping");
		return "playbook";
	}

	@RequestMapping(value = { "/getPlaybookStatus" }, method = RequestMethod.POST)
	public void getPlaybookStatus(ModelMap model, HttpServletRequest request, HttpServletResponse res) {
		String status = request.getParameter("status");
		String rulename = request.getParameter("rulename");

		String result = null;

		PrintWriter out = null;
		try {
			result = ser.getPlaybookStatus(status, rulename.trim());
			out = res.getWriter();
//			System.out.println("getPlaybookStatus " + result);
			out.print(result);

		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/getPlaybookAutomationStatus" }, method = RequestMethod.POST)
	public void getPlaybookAutomationStatus(ModelMap model, HttpServletRequest request, HttpServletResponse res) {
		String status = request.getParameter("status");
		String rulename = request.getParameter("rulename");

		String result = null;

		PrintWriter out = null;
		try {
			result = ser.getPlaybookAutomationStatus(status, rulename.trim());
			out = res.getWriter();
//			System.out.println(result);
			out.print(result);

		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/updatePlayBook" }, method = RequestMethod.POST)
	public void updatePlayBook(HttpServletRequest req, HttpServletResponse res) {

		PrintWriter out = null;
		try {
			out = res.getWriter();
			String srno = req.getParameter("srno");
			String playbookname = req.getParameter("playbookNames");
			String playbookdis = req.getParameter("playbookDis");
			String playbookaction = req.getParameter("playbookAction");
			String playbookprocedure = req.getParameter("playbookProcedure");
			String playbookOther = req.getParameter("playbookOther");

			String result = playbookservice.updatePlayBook(srno, playbookname, playbookdis, playbookaction,
					playbookprocedure, playbookOther);

			out.print(result);
		} catch (IOException e) {
			e.printStackTrace();
		} finally {
			out.close();
		}
	}

	@RequestMapping(value = { "/getEditPlaybook" }, method = RequestMethod.GET)
	public void getEditPlaybook(ModelMap model, HttpServletRequest request, HttpServletResponse res) {
		String srno = request.getParameter("srno");
		JSONArray result = null;

		PrintWriter out = null;
		try {

			result = ser.getEditPlaybook(srno);
			out = res.getWriter();
//			System.out.println(result);
			out.print(result);

		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/viewPlaybook" }, method = RequestMethod.GET)
	public void viewPlaybook(ModelMap model, HttpServletRequest request, HttpServletResponse res) {
		String param = request.getParameter("param");
		JSONArray result = null;

		PrintWriter out = null;
		try {

			result = playbookservice.viewPlaybook(param);
			out = res.getWriter();
//			System.out.println(result);
			out.print(result);

		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/gettopPlaybook" }, method = RequestMethod.POST)
	public void gettopPlaybook(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		JSONArray result = null;

		PrintWriter out = null;
		try {

			result = playbookservice.gettopPlaybook();
			out = res.getWriter();
//			System.out.println(result);
			out.print(result);

		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/deleteplaybook" }, method = RequestMethod.POST)
	public void DeletePlaybook(ModelMap model, HttpServletRequest request, HttpServletResponse res) {
		String srno = request.getParameter("srno");
		String result = null;

		PrintWriter out = null;
		try {

			result = playbookservice.DeletePlaybook(srno);
			out = res.getWriter();
//			System.out.println("result=" + result);
			out.print(result);

		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	////////////////////////////////////////////////////////////////////////////////////////////////////////////////

	@RequestMapping(value = { "/soarplaybooks" }, method = RequestMethod.GET)
	public String CreatePlaybooks(ModelMap model) {

		return "createplaybooks";
	}

	@RequestMapping(value = { "/ShowAllCases" }, method = RequestMethod.GET)
	public String ShowAllCases(ModelMap model) {

//		DataCollectionNew dc = new DataCollectionNew();
//		JSONArray logSource = dc.actionrule();
////		 Save the actionable data and get the result
//		String result = dashboard_dao.saveactionable(logSource);
//		System.out.println("Result of saving actionable data:::::::::::::::::" + result);

		return "ShowAllCases";
	}

	@RequestMapping(value = { "/casenameData/{name}" }, method = RequestMethod.GET)
	public ModelAndView casenameData(ModelMap model, @PathVariable("name") String name, HttpServletRequest request,
			HttpServletResponse response) {

		model.addAttribute("name", name);
		ModelAndView m = new ModelAndView("Case_name_data");
		return m;
	}

	@RequestMapping(value = { "/create" }, method = RequestMethod.GET)
	public String Create(ModelMap model, HttpServletRequest request) {
		String name = request.getParameter("name");
		model.addAttribute("name", name);
		return "create";
	}

	@RequestMapping(path = "/SaveCreatePlaybook", method = RequestMethod.POST)
	public void SaveCreatePlaybook(ModelMap model, HttpServletRequest request, HttpServletResponse res) {
		String playbookname = request.getParameter("playbookname");
		String playbookDis = request.getParameter("playbookDis");
		String result = null;
		PrintWriter out = null;

		try {

			result = ser.SaveCreatePlaybook(playbookname, playbookDis);
			out = res.getWriter();
			out.print(result);

		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	//////////////////////////////////////////////////////
	@RequestMapping(path = "/saveplaybook", method = RequestMethod.POST)
	public void saveplaybook(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		String playbookname = request.getParameter("playbookName");
		String playbookdis = request.getParameter("playbookDis");
		String playbookaction = request.getParameter("playbookAction");
		String playbookprocedure = request.getParameter("playbookProcedure");
		String playbookOther = request.getParameter("playbookOther");
		String type = request.getParameter("type");
		String result = null;

		PrintWriter out = null;
		try {

			result = playbookservice.saveplaybook(playbookname, playbookdis, playbookaction, playbookprocedure,
					playbookOther, type);
			out = res.getWriter();
			out.print(result);

		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/procedure" }, method = RequestMethod.POST)
	public void insertdata(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		String playbookname = request.getParameter("playbookname");
		String playbookDis = request.getParameter("playbookDis");
		String valkeyJsson = request.getParameter("valkeyJsson");
		String count = request.getParameter("count");

		String result = null;
		PrintWriter out = null;

		try {
			out = res.getWriter();
			String result1 = ser.insertdata2(playbookname, playbookDis, valkeyJsson, count);
			out.print(result1);

		} catch (Exception e) {
			e.printStackTrace();
		} finally {
			out.close();
		}
	}

	@RequestMapping(path = "/listing", method = RequestMethod.POST)
	public JSONArray addFilterList(HttpServletRequest request, HttpServletResponse response) throws IOException {

		try {

			JSONArray result = ser.addListing();
			PrintWriter out = null;
			out = response.getWriter();
			out.print(result);
		} catch (Exception e) {
			e.printStackTrace();
		}
		return null;

	}

	@RequestMapping(value = { "/playbook_task_assign" }, method = RequestMethod.POST)
	public void playbook_task_assign(ModelMap model, HttpServletRequest request, HttpServletResponse res,
			HttpSession session) {

		String final_playbook_task = request.getParameter("final_playbook_task");
		String assigntaskto = request.getParameter("assigntaskto");
		String username = session.getAttribute("username").toString();
		String case_name_data = request.getParameter("case_name_data");

		PrintWriter out = null;

		try {
			out = res.getWriter();
			String result1 = ser.playbook_task_assign(final_playbook_task, assigntaskto, username, case_name_data);
			out.print(result1);

		} catch (Exception e) {
			e.printStackTrace();
		} finally {
			out.close();
		}

	}

	@RequestMapping(value = { "/getloginuser" }, method = RequestMethod.GET)
	public void getloginuser(HttpSession session, HttpServletRequest request, HttpServletResponse response) {

		PrintWriter out = null;
		JSONArray array = null;
		try {

			out = response.getWriter();
			array = ser.getloginuser();
			out.print(array);
		} catch (Exception e) {
			e.printStackTrace();
		} finally {
			out.close();
		}
	}

	@RequestMapping(path = "/ShowPlaybook", method = RequestMethod.GET)

	public void ShowPlaybook(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		String sr_no = request.getParameter("sr_no");

		try {

			JSONArray result = ser.ShowPlaybook(sr_no);

			PrintWriter out = null;
			out = res.getWriter();
			out.print(result);
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	@RequestMapping(value = { "/SaveUpdate" }, method = RequestMethod.POST)
	public void SaveUpdate(ModelMap model, HttpServletRequest request, HttpServletResponse res) {
		String playbook_Dis = request.getParameter("playbook_Dis");
		String Playbook_name = request.getParameter("Playbook_name");
		String myJSON = request.getParameter("myJSON");

		String result = null;

		PrintWriter out = null;
		try {
			out = res.getWriter();
			String result1 = ser.SaveUpdate(playbook_Dis, Playbook_name, myJSON);
			out.print(result1);

		} catch (Exception e) {
			e.printStackTrace();
		} finally {
			out.close();
		}

	}

	@RequestMapping(value = { "/SaveCases" }, method = RequestMethod.POST)
	public void SaveCases(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		String case_Name = request.getParameter("case_Name");
		String case_priority = request.getParameter("case_priority");
		String case_Name_duetime = request.getParameter("case_Name_duetime");
		String case_summery = request.getParameter("case_summery");
		String sub_case_name = request.getParameter("Sub_Case_Name");
		String result = null;

		PrintWriter out = null;
		try {
			out = res.getWriter();
			String result1 = ser.SaveCases(case_Name, case_priority, case_Name_duetime, case_summery, sub_case_name);
			out.print(result1);

		} catch (Exception e) {
			e.printStackTrace();
		} finally {
			out.close();
		}

	}

	@RequestMapping(value = { "/getTimePerIncident" }, method = RequestMethod.POST)
	public void getTimePerIncident(ModelMap model, HttpServletRequest request, HttpServletResponse response) {
		PrintWriter out = null;
		JSONArray array = null;
		array = new JSONArray();
		try {
			out = response.getWriter();
			array = playbookservice.getTimePerIncident();
			out.print(array);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/getFaultsCount" }, method = RequestMethod.POST)
	public void getFaultsCount(ModelMap model, HttpServletRequest request, HttpServletResponse response) {
		PrintWriter out = null;
		JSONArray array = null;
		array = new JSONArray();
		try {
			out = response.getWriter();
			array = playbookservice.getFaultsCount();
			out.print(array);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/getAutomationRatio" }, method = RequestMethod.POST)
	public void getAutomationRatio(ModelMap model, HttpServletRequest request, HttpServletResponse response) {
		PrintWriter out = null;
		JSONArray array = null;
		array = new JSONArray();
		try {
			out = response.getWriter();
			array = playbookservice.getAutomationRatio();
			out.print(array);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/getFullyAutomationRatio" }, method = RequestMethod.POST)
	public void getFullyAutomationRatio(ModelMap model, HttpServletRequest request, HttpServletResponse response) {

		PrintWriter out = null;
		JSONArray array = null;
		array = new JSONArray();
		try {
			out = response.getWriter();
			array = playbookservice.getFullyAutomationRatio();
			out.print(array);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/getPartiallyAutomationRatio" }, method = RequestMethod.POST)
	public void getPartiallyAutomationRatio(ModelMap model, HttpServletRequest request, HttpServletResponse response) {

		PrintWriter out = null;
		JSONArray array = null;
		array = new JSONArray();
		try {
			out = response.getWriter();
			array = playbookservice.getPartiallyAutomationRatio();
			out.print(array);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/getIncidentInvistigation" }, method = RequestMethod.POST)
	public void getIncidentInvistigation(ModelMap model, HttpServletRequest request, HttpServletResponse response) {

		PrintWriter out = null;
		JSONArray array = null;
		array = new JSONArray();
		try {
			out = response.getWriter();
			array = playbookservice.getIncidentInvistigation();
			out.print(array);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/getPlaybookResponse" }, method = RequestMethod.POST)
	public void getPlaybookResponse(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		JSONArray array = null;
		PrintWriter out = null;

		try {
			String rulestatus = request.getParameter("rulestatus");
			String timerange = request.getParameter("time");
			array = new JSONArray();
			out = res.getWriter();
			array = playbookservice.getPlaybookResponse(rulestatus, timerange);

			out.print(array);

		} catch (Exception e) {

			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/assignTaskWithIncident" }, method = RequestMethod.POST)
	public void assignTaskWithIncident(ModelMap model, HttpServletRequest request, HttpServletResponse res,
			HttpSession session) {

		String assigntaskto = request.getParameter("assigntaskto");
		String username = session.getAttribute("username").toString();
		String case_name_data = request.getParameter("case_name_data");
		String incidantinput = request.getParameter("incidantinput");
		String taskID = request.getParameter("taskID");
		String description = request.getParameter("Description");

		PrintWriter out = null;

		try {
			out = res.getWriter();
			String result1 = ser.assignTaskWithIncident(assigntaskto, username, case_name_data, incidantinput, taskID,
					description);
			out.print(result1);

		} catch (Exception e) {
			e.printStackTrace();
		} finally {
			out.close();
		}

	}

	@RequestMapping(value = { "/getPlaybookRunning" }, method = RequestMethod.GET)
	public void getPlaybookRunning(ModelMap model, HttpServletRequest request, HttpServletResponse response) {
//		System.out.println("Playbookrunning:::::");
		PrintWriter out = null;
		try {
			out = response.getWriter();
			JSONArray result = ser.getPlaybookRunning();
			out.print(result);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/getcompletedplaybook" }, method = RequestMethod.POST)
	public void getcompletedplaybook(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		JSONArray array = null;
		PrintWriter out = null;

		try {

			array = new JSONArray();
			out = res.getWriter();
			array = playbookservice.getcompletedplaybook();
			out.print(array);

		} catch (Exception e) {

			e.printStackTrace();
		}
	}

	@RequestMapping(path = "/saveplaybook1", method = RequestMethod.POST)
	public void saveplaybook1(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		String type = request.getParameter("type");
		String playbookname = request.getParameter("playbookName");
		String playbookdis = request.getParameter("playbookDis");
		String playbookaction = request.getParameter("playbookAction");
		String playbookprocedure = request.getParameter("playbookProcedure");
		String playbookOther = request.getParameter("playbookOther");

		String result = null;

		PrintWriter out = null;
		try {

			result = playbookservice.saveplaybook1(type, playbookname, playbookdis, playbookaction, playbookprocedure,
					playbookOther);
			out = res.getWriter();
			out.print(result);

		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/CreatePlaybookWorkFlow" }, method = RequestMethod.GET)
	public String CreatePlaybookWorkflow(ModelMap model) {

		return "CreatePlaybookWorkFlow";
	}

	@RequestMapping(value = { "/showmatricsreport" }, method = RequestMethod.GET)
	public String showmatrixreport(ModelMap model) {

		return "KPIandMatrics_bk";
	}

	@RequestMapping(value = { "/MTTRMTTD" }, method = RequestMethod.GET)
	public String MttrsndMttd(ModelMap model) {

		return "MttrMttdReport";
	}

//	@RequestMapping(value = { "/KpiReport" })
//	public ModelAndView KPI() {
//		ModelAndView kpi = new ModelAndView("kpireport");
//		return kpi;
//	}

	@RequestMapping(value = { "/KpiReport" }, method = RequestMethod.GET)
	public String KPI(ModelMap model) {

		return "kpireport";
	}

	@RequestMapping(value = { "/viewPlaybookWorkflowList" }, method = RequestMethod.POST)
	public void viewPlaybookWorkflowList(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		JSONArray result = null;
		PrintWriter out = null;
		try {
			String counts = request.getParameter("count");
			result = ser.viewPlaybookWorkflowList(request, counts);
			out = response.getWriter();
//			System.out.println(result);
			out.print(result);

		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	@RequestMapping(value = { "/fetchTotalRulesCount" }, method = RequestMethod.GET)
	public void fetchTotalRulesCount(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		JSONObject result = null;
		PrintWriter out = null;
		try {

			result = ser.fetchTotalRulesCount();
			out = response.getWriter();
//			System.out.println(result);
			out.print(result);

		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	@RequestMapping(value = { "/getPlaybookDataList" }, method = RequestMethod.POST)
	public void getPlaybookDataList(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		JSONArray result = null;
		PrintWriter out = null;

		try {

			String id = request.getParameter("id");
			result = ser.getPlaybookDataList(id);
			out = res.getWriter();
//			System.out.println(result);
			out.print(result);

		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/updatePlayBooWorkFlowSave" }, method = RequestMethod.POST)
	public void updatePlayBooWorkFlowSave(HttpServletRequest req, HttpServletResponse res) {

		PrintWriter out = null;
		try {
			String id = req.getParameter("id");
			String playbookData = req.getParameter("playbookData");

			out = res.getWriter();

			String result = playbookservice.updatePlayBooWorkFlowSave(id, playbookData);

//			System.out.println(result);
			out.print(result);
		} catch (IOException e) {
			e.printStackTrace();
		} finally {
			out.close();
		}
	}

	@RequestMapping(value = { "/updatePlayBookWorkFlowSaveDatabase" }, method = RequestMethod.POST)
	public void updatePlayBookWorkFlowSaveDatabase(HttpServletRequest req, HttpServletResponse res) {

		PrintWriter out = null;
		try {
			String id = req.getParameter("id");
			String playbookData = req.getParameter("playbookData");

			out = res.getWriter();

			String result = playbookservice.updatePlayBookWorkFlowSaveDatabase(id, playbookData);

//			System.out.println(result);
			out.print(result);
		} catch (IOException e) {
			e.printStackTrace();
		} finally {
			out.close();
		}
	}

	@RequestMapping(path = "/deletePlaybookWorkFlow", method = RequestMethod.POST)

	public void DeletePlaybookWorkFlow(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		String id = request.getParameter("id");

		String result = null;
		PrintWriter out = null;
		try {

			result = ser.DeletePlaybookWorkFlow(id);

			out = res.getWriter();
			out.print(result);
		} catch (Exception e) {

			e.printStackTrace();
		} finally {
			out.close();
		}

	}

	@RequestMapping(path = "/savePlaybookWorkflow", method = RequestMethod.POST)
	public void savePlaybookWorkflow(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		String playbookName = request.getParameter("playbookName");
		String type = request.getParameter("type");
		String description = request.getParameter("description");
		String tag = request.getParameter("tag");
		// String date = request.getParameter("date");
		String playbookStatus = request.getParameter("playbookStatus");
		String playbookUser = request.getParameter("playbookUser");

		String result = null;

		PrintWriter out = null;
		try {

			result = playbookservice.savePlaybookWorkflow(playbookName, type, description, tag, playbookStatus,
					playbookUser);

			out = res.getWriter();
			out.print(result);

		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/getTypeAction" }, method = RequestMethod.POST)
	public void getTypeAction(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		String result = null;
		String valueofdata = request.getParameter("valueofdata");
		String fieldofdata = request.getParameter("fieldofdata");

		PrintWriter out = null;

		try {

			result = ser.getTypeAction(valueofdata, fieldofdata);
			out = res.getWriter();
//			System.out.println(result);
			out.print(result);

		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/getTypeActionFileds" }, method = RequestMethod.POST)
	public void getTypeActionFileds(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		String result = null;
		String valueofdata = request.getParameter("fieldofdata");

		PrintWriter out = null;

		try {
			result = ser.getTypeActionbyfield(valueofdata);
			out = res.getWriter();
//			System.out.println(result);
			out.print(result);

		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/getTypeAtumation" }, method = RequestMethod.POST)
	public void getTypeAtumation(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		String result = null;
		String valueofAutomation = request.getParameter("valueofAutomation");
		PrintWriter out = null;

		try {

			result = ser.getTypeAtumation(valueofAutomation);
			out = res.getWriter();
//			System.out.println(result);
			out.print(result);

		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/AlertList" }, method = RequestMethod.POST)
	public void Rulelistingonclick(ModelMap model, HttpServletRequest request, HttpServletResponse res,
			HttpSession session) {

		try {

			DataCollectionNew dc = new DataCollectionNew();
			JSONArray logSource = dc.AlertList();
			PrintWriter out = null;
			out = res.getWriter();
			out.print(logSource);
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	@RequestMapping(path = "/savePlaybookNode", method = RequestMethod.POST)
	public void savePlaybookNode(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		String nodeName = request.getParameter("nodeName");
		String integration = request.getParameter("integration");
		String type = request.getParameter("type");
		String action = request.getParameter("action");
		String actionType = request.getParameter("actionType");
		String field = request.getParameter("field");

		String result = null;

		PrintWriter out = null;
		try {

			result = playbookservice.savePlaybookNode(nodeName, integration, type, action, actionType, field);

			out = res.getWriter();
			out.print(result);

		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(path = "/saveDrawFlowDatanew", method = RequestMethod.POST)
	public void saveDrawFlowData2(ModelMap model, HttpServletRequest request, HttpServletResponse res) {
		String NodeName = request.getParameter("NodeName");

		String replace = NodeName.trim().replace("\\n", "").replace("\\", "").replaceAll("^\"|\"$", "");

		String result = null;

		PrintWriter out = null;
		try {

			JSONObject nodeData = new JSONObject(replace);

			result = playbookservice.saveDrawFlowData(replace);

			out = res.getWriter();
			out.print(result);

		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(path = "/saveDrawFlowDatabase", method = RequestMethod.POST)
	public void saveDrawFlowDataDatabase(ModelMap model, HttpServletRequest request, HttpServletResponse res) {
		String NodeName = request.getParameter("NodeName");

		String replace = NodeName.trim().replace("\\n", "").replace("\\", "").replaceAll("^\"|\"$", "");

		String result = null;

		PrintWriter out = null;
		try {

			result = playbookservice.saveDrawFlowDataDatabase(replace);

			out = res.getWriter();
			out.print(result);

		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/updatePlaybookNode" }, method = RequestMethod.POST)
	public void updatePlaybookNode(HttpServletRequest req, HttpServletResponse res) {
//		System.out.println("updatePlaybookNode::::::::::::::::");
		PrintWriter out = null;
		try {
			String sr_no = req.getParameter("sr_no");

			String nodeName = req.getParameter("nodeName");

			String integration = req.getParameter("integration");

			String type = req.getParameter("type");

			String action = req.getParameter("action");

			String actionType = req.getParameter("actionType");

			String fieldManual = req.getParameter("fieldManual");

			String fieldAutomation = req.getParameter("fieldAutomation");

			out = res.getWriter();

			String result = playbookservice.updatePlaybookNode(sr_no, nodeName, integration, type, action, actionType,
					fieldManual, fieldAutomation);

//			System.out.println(result);
			out.print(result);
		} catch (IOException e) {
			e.printStackTrace();
		} finally {
			out.close();
		}
	}

	@RequestMapping(value = { "/getPlaybookNodeSRNO" }, method = RequestMethod.POST)
	public void getPlaybookNodeSRNO(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		JSONArray result = null;

		PrintWriter out = null;

		try {

			result = ser.getPlaybookNodeSRNO();
			out = res.getWriter();
//			System.out.println(result);
			out.print(result);

		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/UpdateGetTypeAction" }, method = RequestMethod.POST)
	public void UpdateGetTypeAction(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		String result = null;
		String sr_no = request.getParameter("sr_no");
		String actionofdata = request.getParameter("actionofdata");

		PrintWriter out = null;

		try {

			result = ser.UpdateGetTypeAction(actionofdata, sr_no);
			out = res.getWriter();
//			System.out.println(result);
			out.print(result);

		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/UpdateGetTypeActionFileds" }, method = RequestMethod.POST)
	public void UpdateGetTypeActionFileds(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		String result = null;
		String updatefieldofdata = request.getParameter("updatefieldofdata");
		String sr_no = request.getParameter("sr_no");

		PrintWriter out = null;

		try {

			result = ser.UpdateGetTypeActionFileds(updatefieldofdata, sr_no);
			out = res.getWriter();
//			System.out.println(result);
			out.print(result);

		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/UpdateTypeActionFields" }, method = RequestMethod.POST)
	public void UpdateTypeActionFields(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		String result = null;
		String updatefieldAction = request.getParameter("updatefieldAction");
		String sr_no = request.getParameter("sr_no");

		PrintWriter out = null;

		try {

			result = ser.UpdateTypeActionFields(updatefieldAction, sr_no);
			out = res.getWriter();
//			System.out.println(result);
			out.print(result);

		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/UpdateTypeActionFieldsAutomation" }, method = RequestMethod.POST)
	public void UpdateTypeActionFieldsAutomation(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		String result = null;
		String updatefieldAction = request.getParameter("updatefieldAction");
		String sr_no = request.getParameter("sr_no");
		PrintWriter out = null;

		try {

			result = ser.UpdateTypeActionFieldsAutomation(updatefieldAction, sr_no);
			out = res.getWriter();
//			System.out.println(result);
			out.print(result);

		} catch (Exception e) {
			e.printStackTrace();
		}
	}

//	@RequestMapping(path = "/displayPlaybookComponent", method = RequestMethod.GET)
//	public void displayPlaybookComponent(ModelMap model, HttpServletRequest request, HttpServletResponse res) {
//		System.out.println("displayPlaybookComponent Controller::");
//		StringBuilder sb=null;
//		PrintWriter out = null;
//		try {
//
//			out = res.getWriter();
//			sb = ser.displayPlaybookComponent();
//			out.print(sb);
//		} catch (Exception e) {
//			e.printStackTrace();
//		}
//	}

	@RequestMapping(path = "/getPlaybookComponentData", method = RequestMethod.GET)
	public void getPlaybookComponentData(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		JSONObject jsonObject = null;
		PrintWriter out = null;
		try {
			String drawflowId = request.getParameter("drawflowId");
			jsonObject = ser.getPlaybookComponentData(drawflowId);
			// res.setContentType("application/json");
			out = res.getWriter();
			out.print(jsonObject);
		} catch (Exception e) {
			e.printStackTrace();
		} finally {
			if (out != null) {
				out.flush();
				out.close();
			}
		}
	}

	@RequestMapping(path = "/displayplaybookDatabase", method = RequestMethod.GET)
	public void displayplaybookDatabase(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		JSONObject jsonObject = null;
		PrintWriter out = null;
		try {
			String drawflowId = request.getParameter("drawflowId");
			jsonObject = ser.displayplaybookDatabase(drawflowId);

			out = res.getWriter();
			out.print(jsonObject);
		} catch (Exception e) {
			e.printStackTrace();
		} finally {
			if (out != null) {
				out.flush();
				out.close();
			}
		}
	}

	@RequestMapping(path = "/getRuleName", method = RequestMethod.GET)
	public void getRuleName(ModelMap model, HttpServletRequest request, HttpServletResponse res) {
//		System.out.println("getRuleName Controller::");
		String result = null;

		PrintWriter out = null;

		try {
			String sr_no = request.getParameter("sr_no");
			result = playbookservice.getRuleName(sr_no);
			out = res.getWriter();
//			System.out.println(result);
			out.print(result);

		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(path = "/getPlaybook", method = RequestMethod.GET)
	public void getPlaybook(ModelMap model, HttpServletRequest request, HttpServletResponse res) {
		String result = null;

		PrintWriter out = null;

		try {

			result = playbookservice.getPlaybook();
			out = res.getWriter();
//			System.out.println(result);
			out.print(result);

		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(path = "/saveAssignPlaybook", method = RequestMethod.POST)
	public void saveAssignPlaybook(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		String srno = request.getParameter("click_srno");
		String playbook = request.getParameter("playbook");
		String assignPlaybook = request.getParameter("assignPlaybook");

//		System.out.println("srno++" + srno + "playbook " + playbook + "assignPlaybook " + assignPlaybook);
		String result = null;

		PrintWriter out = null;
		try {

			result = playbookservice.saveAssignPlaybook(srno, playbook, assignPlaybook);
			out = res.getWriter();
			out.print(result);

		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/getPlaybookNameAutomation" }, method = RequestMethod.POST)
	public void getPlaybookNameAutomation(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		JSONArray result = null;

		PrintWriter out = null;

		try {
			String playbookName = request.getParameter("playbookName");

			result = ser.getPlaybookNameAutomation(playbookName);
			out = res.getWriter();
//			System.out.println(result);
			out.print(result);

		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/getPlaybookAutomationStatusChaange" }, method = RequestMethod.POST)
	public void getPlaybookAutomationStatusChange(ModelMap model, HttpServletRequest request, HttpServletResponse res) {
		String status = request.getParameter("status");
//		String playbookName = request.getParameter("playbookId");
		String playbookId = request.getParameter("playbookId");
		String userName = request.getParameter("userName");

//		System.out.println("status=" + status);
//		System.out.println("playbookName=" + playbookId);
//		System.out.println("userName=" + userName);

		String result = null;

		PrintWriter out = null;
		try {
			result = ser.getPlaybookAutomationStatusChange(status, playbookId, userName);
			out = res.getWriter();
//			System.out.println("getPlaybookAutomationStatusChaange " + result);
			out.print(result);

		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/getRuleNamePlaybookPichart" }, method = RequestMethod.POST)
	public void getRuleNamePlaybookPichart(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		PrintWriter out = null;

		try {
			String tag = request.getParameter("tag");
//			System.out.println("taggggg  " + tag);
			JSONArray result = ser.getRuleNamePlaybookPichart(tag);
			out = res.getWriter();

			out.print(result);

		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/getRuleNamePlaybookBarchart" }, method = RequestMethod.POST)
	public void getRuleNamePlayboobarchart(ModelMap model, HttpServletRequest request, HttpServletResponse res) {
		PrintWriter out = null;

		try {

			String tag = request.getParameter("tag");
//			System.out.println("taggggg  " + tag);
			JSONArray result = ser.getRuleNamePlaybookBarchart(tag);
			out = res.getWriter();

			out.print(result);

		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/getPlaybookResponseCount" }, method = RequestMethod.GET)
	public void getPlaybookResponseCount(ModelMap model, HttpServletRequest request, HttpServletResponse response) {

		PrintWriter out = null;
		try {
			out = response.getWriter();
			JSONArray result = ser.getPlaybookResponseCount();
			out.print(result);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/CasesOverview" }, method = RequestMethod.GET)
	public String CasesOverview(ModelMap model) {
		// System.out.println("In CreatePlaybook mapping");
		return "Casesview";

	}

	@RequestMapping(value = { "/CasePlaybookStatus" }, method = RequestMethod.POST)
	public void CasePlaybookStatus(ModelMap model, HttpServletRequest request, HttpServletResponse res) {
		PrintWriter out = null;
		String cases = request.getParameter("cases");

		try {

			JSONArray result = ser.CasePlaybookStatus(cases);
			out = res.getWriter();

			out.print(result);

		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/caseplaybookdata/{id}" }, method = RequestMethod.GET)
	public ModelAndView caseplaybookdata(ModelMap model, @PathVariable("id") String id, HttpServletRequest request,
			HttpServletResponse response) {
		model.addAttribute("id", id);
		ModelAndView m = new ModelAndView("Casesview");

		return m;
	}

	@RequestMapping(path = "/showSelectedCasesInfo", method = RequestMethod.GET)
	public void showSelectedCasesInfo(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		String casename = request.getParameter("casename");

		try {

			JSONArray result = ser.showSelectedCasesInfo(casename);

			PrintWriter out = null;
			out = res.getWriter();
			out.print(result);
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	@RequestMapping(value = { "/getPlaybookUsers" }, method = RequestMethod.POST)
	public void getPlaybookUsers(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		String result = null;

		PrintWriter out = null;

		try {

			result = ser.getPlaybookUsers();
			out = res.getWriter();
//			System.out.println(result);
			out.print(result);

		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/getPlayBookId" }, method = RequestMethod.POST)
	public JSONArray getPlayBookId(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		PrintWriter out = null;

		try {
			out = response.getWriter();
			String selectedId = request.getParameter("selectedId");

			JSONArray final_response = ser.getPlayBookId(selectedId);

			out.print(final_response);

		} catch (Exception e) {
			e.printStackTrace();
		} finally {
			out.close();
		}
		return null;
	}

	@RequestMapping(path = "/deletenode", method = RequestMethod.POST)
	public void deleteassignedtask(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		String deleteid = request.getParameter("deleteid");
		String result = null;
		PrintWriter out = null;
		try {
			result = ser.deletenode(deleteid);

			out = res.getWriter();
			out.print(result);
		} catch (Exception e) {

			e.printStackTrace();
		} finally {
			out.close();
		}
	}

	@RequestMapping(value = { "/getPlayBookDataByID" }, method = RequestMethod.POST)
	public JSONArray getPlayBookDataByID(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		PrintWriter out = null;

		try {
			out = response.getWriter();
			String playBid = request.getParameter("playBid");

			JSONArray final_response = ser.getPlayBookDataByID(playBid);

			out.print(final_response);

		} catch (Exception e) {
			e.printStackTrace();
		} finally {
			out.close();
		}
		return null;
	}

	@RequestMapping(value = { "/getIntegrationplaybook" }, method = RequestMethod.POST)
	public JSONArray getIntegrationplaybook(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		PrintWriter out = null;

		try {
			out = response.getWriter();
			JSONArray final_response = ser.getIntegrationplaybook();
			out.print(final_response);

		} catch (Exception e) {
			e.printStackTrace();
		} finally {
			out.close();
		}
		return null;
	}

	@RequestMapping(value = { "/getManualInputField" }, method = RequestMethod.POST)
	public JSONArray getManualInputField(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		PrintWriter out = null;

		try {
			out = response.getWriter();
			String values = request.getParameter("values");

			JSONArray final_response = ser.getManualInputField(values);
			out.print(final_response);

		} catch (Exception e) {
			e.printStackTrace();
		} finally {
			out.close();
		}
		return null;
	}

	@RequestMapping(value = { "/getAutomationInputField" }, method = RequestMethod.POST)
	public JSONArray getAutomationInputField(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		PrintWriter out = null;

		try {
			out = response.getWriter();
			String values = request.getParameter("values");

			JSONArray final_response = ser.getAutomationInputField(values);
			out.print(final_response);

		} catch (Exception e) {
			e.printStackTrace();
		} finally {
			out.close();
		}
		return null;
	}

	@RequestMapping(value = { "/getActionDataByType" }, method = RequestMethod.POST)
	public JSONArray getActionData(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		PrintWriter out = null;

		try {
			out = response.getWriter();
			String actionName = request.getParameter("actionName");

			JSONArray final_response = ser.getActionData(actionName);
			out.print(final_response);

		} catch (Exception e) {
			e.printStackTrace();
		} finally {
			out.close();
		}
		return null;
	}

	@RequestMapping(value = { "/getActionsByType" }, method = RequestMethod.POST)
	public JSONArray getActionsByType(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		PrintWriter out = null;

		try {
			out = response.getWriter();
			String actionName = request.getParameter("actionName");

			JSONArray final_response = ser.getActionsByType(actionName);

			out.print(final_response);

		} catch (Exception e) {
			e.printStackTrace();
		} finally {
			out.close();
		}
		return null;
	}

	@RequestMapping(value = { "/CaseManage" }, method = RequestMethod.GET)
	public ModelAndView CaseManage(ModelMap model, HttpServletRequest request, HttpServletResponse response) {

		ModelAndView m = new ModelAndView("CaseManage");

		return m;

	}

	@RequestMapping(value = { "/CaseManageOnclick" }, method = RequestMethod.POST)
	public void CaseManagementOnclick(ModelMap model, HttpServletRequest request, HttpServletResponse res,
			HttpSession session) {

		try {

			String timerange = request.getParameter("time");
			DataCollectionNew dc = new DataCollectionNew();
			JSONArray logSource = dc.CaseManagementOnclick(timerange);
			PrintWriter out = null;
			out = res.getWriter();
			out.print(logSource);
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	@RequestMapping(value = { "/getseveritypiechart" }, method = RequestMethod.POST)
	public void getseveritypiechart(ModelMap model, HttpServletRequest request, HttpServletResponse res) {
		PrintWriter out = null;
		try {
			JSONArray result = ser.getseveritypiechart();
			out = res.getWriter();
			out.print(result);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/getcvevulnerability" }, method = RequestMethod.POST)
	public void getcvevulnerability(ModelMap model, HttpServletRequest request, HttpServletResponse res) {
		PrintWriter out = null;
		try {
			JSONArray result = ser.getcvevulnerability();
			out = res.getWriter();
			out.print(result);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/getIocCounts" }, method = RequestMethod.POST)
	public void getosintcount(ModelMap model, HttpServletRequest request, HttpServletResponse res) {
		PrintWriter out = null;
		try {
			JSONArray result = ser.getosintcount();
			out = res.getWriter();
			out.print(result);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/getIPaddress" }, method = RequestMethod.POST)
	public void getIPaddress(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		PrintWriter out = null;

		try {

			JSONArray result = ser.getIPaddress();
			out = res.getWriter();

			out.print(result);

		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/TestPlaybook" }, method = RequestMethod.GET)
	public ModelAndView TestPlaybook(ModelMap model, HttpServletRequest request, HttpServletResponse response) {
		String playbookName = request.getParameter("playbookName");
		model.addAttribute("playbook_val", playbookName);
		ModelAndView m = new ModelAndView("TestPlaybook");

		return m;

	}

	@RequestMapping(path = "/saveActionActivity", method = RequestMethod.POST)
	public void saveActionActivity(ModelMap model, HttpServletRequest request, HttpServletResponse res) {
		String action = request.getParameter("action");
		String type = request.getParameter("type");
		String fields = request.getParameter("fields");
		String command = request.getParameter("command");

//		System.out.println("fieldssss " + fields);

		String result = null;
		PrintWriter out = null;

		try {

			result = playbookservice.saveActionActivity(action, type, fields, command);
			out = res.getWriter();
			out.print(result);

		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(path = "/deletePlaybookNodeDatabase", method = RequestMethod.POST)
	public void DeletePlaybookNodeDatabase(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		String id = request.getParameter("id");
		String nodename = request.getParameter("nodename");

		String result = null;
		PrintWriter out = null;
		try {

			result = ser.DeletePlaybookNodeDatabase(id, nodename);
			out = res.getWriter();
			out.print(result);
		} catch (Exception e) {

			e.printStackTrace();
		} finally {
			out.close();
		}

	}

	@RequestMapping(value = { "/getTestPlaybookData" }, method = RequestMethod.POST)
	public void getTestPlaybookData(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		JSONArray result = null;
		PrintWriter out = null;

		try {
			String playbookName = request.getParameter("playbookName");
			result = ser.getTestPlaybookData(playbookName);
			out = res.getWriter();
//			System.out.println(result);
			out.print(result);

		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/Integrations" }, method = RequestMethod.GET)
	public ModelAndView ToolIntegrations(ModelMap model, HttpServletRequest request, HttpServletResponse response) {

		ModelAndView m = new ModelAndView("Integrations");

		return m;

	}

	@RequestMapping(value = { "/getIntegrationList" }, method = RequestMethod.POST)
	public void getIntegrationList(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		JSONArray result = null;

		PrintWriter out = null;
		try {

			result = ser.getIntegrationList(request);
			out = response.getWriter();
//			System.out.println(result);
			out.print(result);

		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	@RequestMapping(value = { "/AppCentral" }, method = RequestMethod.GET)
	public ModelAndView AppCentral(ModelMap model, HttpServletRequest request, HttpServletResponse response) {

		ModelAndView m = new ModelAndView("AppCentral");

		return m;

	}

	@RequestMapping(path = "/getAppCentral", method = RequestMethod.GET)
	public void getAppCentral(ModelMap model, HttpServletRequest request, HttpServletResponse res,
			HttpSession session) {

		try {

			JSONArray result = ser.getAppCentral();

			PrintWriter out = null;
			out = res.getWriter();
			out.print(result);

		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	@RequestMapping(path = "/getAppCentralIntegration", method = RequestMethod.GET)
	public void getAppCentralIntegration(ModelMap model, HttpServletRequest request, HttpServletResponse res,
			HttpSession session) {
//		System.out.println("gukguyhgkjg");

		try {

			JSONArray result = ser.getAppCentralIntegration();
//			System.out.println("inside getAppCentral result " + result);
			PrintWriter out = null;
			out = res.getWriter();
			out.print(result);

		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	@RequestMapping(value = { "/getPlaybookAppCentralCount" }, method = RequestMethod.GET)
	public void getPlaybookAppCentralCount(ModelMap model, HttpServletRequest request, HttpServletResponse response) {
		PrintWriter out = null;
		try {
			out = response.getWriter();
			JSONArray result = ser.getPlaybookAppCentralCount();
			out.print(result);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(path = "/DeleteIntegration", method = RequestMethod.POST)
	public void DeleteIntegration(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		String id = request.getParameter("id");

		String result = null;
		PrintWriter out = null;
		try {

			result = ser.DeleteIntegration(id);
			// System.out.println("Delete In Controllere :- " + result);
			out = res.getWriter();
			out.print(result);
		} catch (Exception e) {
			System.out.println("[EXCEPTION IN DELETE FHDE SCHEDULAR POLICY CONTRLLER ] " + e);
			e.printStackTrace();
		} finally {
			out.close();
		}

	}

	@RequestMapping(value = { "/ScaningData" }, method = RequestMethod.GET)
	public ModelAndView ScaningData(ModelMap model, HttpServletRequest request, HttpServletResponse response) {

		ModelAndView m = new ModelAndView("ScaningData");

		return m;

	}

	@RequestMapping(value = { "/getScanDataList" }, method = RequestMethod.POST)
	public void getScanDataList(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		String hash = request.getParameter("hash");
		JSONArray result = null;

		PrintWriter out = null;
		try {

			result = ser.getScanDataList(hash);
			out = response.getWriter();
//			System.out.println(result);
			out.print(result);

		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	@RequestMapping(value = { "/getScanDataCount" }, method = RequestMethod.GET)
	public void getScanDataCount(ModelMap model, HttpServletRequest request, HttpServletResponse response) {
		PrintWriter out = null;
		try {
			out = response.getWriter();
			JSONArray result = ser.getScanDataCount();
			out.print(result);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(path = "/saveNotConfiguredPlaybook", method = RequestMethod.POST)
	public void saveNotConfiguredPlaybook(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		String srno = request.getParameter("srno");
		String playbook = request.getParameter("playbook");

		String result = null;

		PrintWriter out = null;
		try {

			result = playbookservice.saveNotConfiguredPlaybook(srno, playbook);
			out = res.getWriter();
			out.print(result);

		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/viewPlaybookWorksActive" }, method = RequestMethod.POST)
	public void viewPlaybookWorksActive(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		JSONArray result = null;

		PrintWriter out = null;
		try {

			result = ser.viewPlaybookWorksActive(request);
			out = response.getWriter();
//			System.out.println(result);
			out.print(result);

		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	@RequestMapping(value = { "/dataPass" }, method = RequestMethod.POST)
	public void dataPass(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		JSONArray result = null;
		String count = request.getParameter("countActive");
		PrintWriter out = null;
		try {

			result = ser.dataPass(count, request);
			out = response.getWriter();
//			System.out.println(result);
			out.print(result);

		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	@RequestMapping(value = { "/updateInstallationStatus" }, method = RequestMethod.POST)
	public void updateInstallationStatus(ModelMap model, HttpServletRequest request, HttpServletResponse res) {
		String integrationId = request.getParameter("integrationId");
		String statusText = request.getParameter("statusText");
		String result = null;

		PrintWriter out = null;
		try {

			result = ser.updateInstallationStatus(integrationId, statusText);

			out = res.getWriter();
			out.print(result);
		} catch (Exception e) {
			e.printStackTrace();

		}
	}

	@RequestMapping(value = { "/cvedata" }, method = RequestMethod.POST)
	public void cvedata(ModelMap model, HttpServletRequest request, HttpServletResponse res, HttpSession session) {

		try {

			DataCollectionNew dc = new DataCollectionNew();
			JSONArray logSource = dc.cvedata();

//			System.out.println("logSource11111111111" + logSource);
			PrintWriter out = null;
			out = res.getWriter();
			out.print(logSource);
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	@RequestMapping(value = "/fetchLatestCVEs", method = RequestMethod.POST)
	public void fetchLatestCVEs(ModelMap model, HttpServletRequest request, HttpServletResponse response) {
//        System.out.println("Inside controller fetchLatestCVEs");
		JSONObject result = new JSONObject();

		try {
			String message = ser.fetchLatestCveData();
			result.put("status", "success");
			result.put("message", message);
		} catch (Exception e) {
			result.put("status", "error");
			result.put("message", e.getMessage());
			e.printStackTrace();
		}

		try (PrintWriter out = response.getWriter()) {
			response.setContentType("application/json");
			out.print(result);
		} catch (Exception ex) {
			ex.printStackTrace();
		}
	}

}
