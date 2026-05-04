	package velox.co.in.siem.controller;

import java.io.PrintWriter;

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

import velox.co.in.siem.service.HealthDashboardService;

@Controller
@RequestMapping("/healthdashboard")
public class HealthDashboardController {
	@Autowired
	HealthDashboardService HealthDashboardService;

	@RequestMapping(value = { "/healthdashboardhome" }, method = RequestMethod.GET)
	public ModelAndView userhome() {
		ModelAndView m = new ModelAndView("healthdashboard");
		return m;
	}
	
	
	@RequestMapping(value = { "/convertstats" }, method = RequestMethod.GET)
	public ModelAndView convertStatsPage() {
		ModelAndView m = new ModelAndView("convertstats");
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
	

	@RequestMapping(value = { "/healthdashboardreport" }, method = RequestMethod.GET)
	public ModelAndView reporthome() {
		ModelAndView m = new ModelAndView("dashboardreport");
		return m;
	}

	@RequestMapping(value = { "/healthdashboardadmin" }, method = RequestMethod.GET)
	public ModelAndView adminhome() {
		ModelAndView m = new ModelAndView("dashboardadmin");
		return m;
	}


	@RequestMapping(value = { "/healthdashboarddestip1" }, method = RequestMethod.POST)
	public String getThreatdetails(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		// //System.out.println("healthdashboarddestip ...!!!");
		PrintWriter out = null;

		JSONArray command1 = null;

		try {

			out = response.getWriter();
			command1 = HealthDashboardService.getDestIpDetails();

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

	@RequestMapping(value = { "/healthmodeldata" }, method = RequestMethod.POST)
	public String getModaldetails(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		//// System.out.println("healthdashboarddestip ...!!!");
		PrintWriter out = null;
		JSONArray command11 = null;
		try {

			out = response.getWriter();
			command11 = HealthDashboardService.getModalDetails();
			// //System.out.println("Command Listing dashboardthreateventdetails:
			// "+command11);
			out.print(command11);

		} catch (Exception e) {
			// System.out.println("Exception in AddDCommandController CommandthreateSuccess
			// method: " + e);
		} finally {
			out.close();
		}

		return null;

	}

	@RequestMapping(value = { "/healthdashboardcount" }, method = RequestMethod.POST)
	public String geteventViewerData1(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		//// System.out.println("Inside the
		//// geteventViewerData1geteventViewerData1geteventViewerData1 data1 ...!!!");
		PrintWriter out = null;

		JSONArray commandList = null;

		try {
			out = response.getWriter();
			commandList = HealthDashboardService.getlcount();
			out.print(commandList);

		} catch (Exception e) {
			// System.out.println("Exception in AddDCommandController CommandReportSuccess
			// method: " + e);
		} finally {
			out.close();
		}
		return null;

	}

	@RequestMapping(value = { "/onclickInfoHealth" }, method = RequestMethod.POST)
	public String onclickInfoHealth(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		//// System.out.println("onclickInfo Controller !!!");
		String type = request.getParameter("type");
		String data = request.getParameter("data");
		//// System.out.println(type + " : " + data);
		PrintWriter out = null;
		JSONArray array = null;
		try {
			out = response.getWriter();
			array = new JSONArray();
			array = HealthDashboardService.getOnClickInfoService(type, data);
			//// System.out.println("The Responce in controller :- " + array);
			out.print(array);
		} catch (Exception e) {
			// System.out.println("[ERROR IN INFO CONTROLLER] " + e);
			e.printStackTrace();
		} finally {
			out.close();
		}
		return null;
	}

}
