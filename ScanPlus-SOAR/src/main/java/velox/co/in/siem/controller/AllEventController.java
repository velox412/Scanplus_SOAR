package velox.co.in.siem.controller;

import java.io.PrintWriter;
import java.util.Objects;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;

import org.json.JSONArray;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.ModelMap;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import velox.co.in.siem.service.EventsService;


@RequestMapping("/Events")
@Controller
public class AllEventController {

	@Autowired
	private EventsService ser;

	@RequestMapping(value = { "/allEvent" }, method = RequestMethod.GET)
	public String event(ModelMap model) {
		////System.out.println("In AllEvent  mapping");
		return "AllEvent";
	}
	
	@RequestMapping(value = { "/custom_report" }, method = RequestMethod.GET)
	public String custom_report1(ModelMap model) {
		////System.out.println("In custom_report1  mapping");
		return "customreport";
	}

	
	@RequestMapping(value = { "/Filter" }, method = RequestMethod.POST)
	public JSONArray FilterData(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		PrintWriter out = null;
		JSONArray result= null;
		try {
			String value = request.getParameter("value");
			////System.out.println("value from js: " + value);
			String FromDate = request.getParameter("FromDate");
			////System.out.println("FromDate from js: " + FromDate);
			String ToDate = request.getParameter("ToDate");
			////System.out.println("ToDate from js: " + ToDate);
			String Timeperiod = request.getParameter("Timeperiod");
			////System.out.println("Timeperiod from js: " + Timeperiod);
			out = response.getWriter();
			
			result = ser.FilterData(value,FromDate,ToDate,Timeperiod);
			//////System.out.println("result: " + result);
			out.print(result);
		} catch (Exception e) {
			////System.out.println("Exception in FilterData  method: " + e);
			e.printStackTrace();
		} finally {
			out.close();
		}
		return null;
	}

	
	
	
	/*
	 * @RequestMapping(value = { "/logreportlisting" }, method = RequestMethod.POST)
	 * public JSONArray logreportlisting(ModelMap model, HttpServletRequest request,
	 * HttpServletResponse response, HttpSession session) {
	 * ////System.out.println("Inside the logreportlisting  ...!!!"); PrintWriter out =
	 * null;
	 * 
	 * JSONArray command1 = null;
	 * 
	 * try { command1 = new JSONArray(); out = response.getWriter(); String data =
	 * request.getParameter("data");
	 * ////System.out.println("data from logreportlisting:: "+data); command1 =
	 * ser.logreportlisting(data); ////System.out.println("command1: " + command1);
	 * out.print(command1);
	 * 
	 * } catch (Exception e) {
	 * ////System.out.println("Exception in logreportlisting  logreportlisting method: "
	 * + e); } finally { out.close(); }
	 * 
	 * 
	 * return null;
	 * 
	 * }
	 */
	@RequestMapping(value = { "/SAVE" }, method = RequestMethod.POST)
	public JSONArray SAVE(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		PrintWriter out = null;
		String result= null;
		try {
			String username1 = session.getAttribute("username").toString();
			String value = request.getParameter("value");
			String iinputt = request.getParameter("iinputt");
			String fromDate = request.getParameter("FromDate");
			String toDate = request.getParameter("ToDate");

			////System.out.println("value from js: " + value);
			////System.out.println("iinputt= "+iinputt);
			////System.out.println("FromDate from js: " + fromDate);
			////System.out.println("ToDate= "+toDate);

			
			
			
			out = response.getWriter();
			result = ser.SAVE(value,username1,iinputt,fromDate,toDate);
			////System.out.println("result: " + result);
			out.print(result);
		} catch (Exception e) {
			////System.out.println("Exception in SAVE  method: " + e);
			e.printStackTrace();
		} finally {
			out.close();
		}
		return null;
	}
	
	@RequestMapping(value = { "/alias" }, method = RequestMethod.POST)
	public void aliaslisting(HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		////System.out.println("aliaslisting Controller :: ");
		PrintWriter out = null;
		JSONArray resultArray = null;
		try {
			out = response.getWriter();
			resultArray = new JSONArray();
			resultArray = ser.aliaslisting();
			out.print(resultArray);
			////System.out.println("resultArray from controller:" + resultArray);
		} catch (Exception e) {
			////System.out.println("[ERROR] aliaslisting Controller :: " + e);
			e.printStackTrace();
		} finally {
			out.close();
		}
		
	}
	
	
	@RequestMapping(value = { "/savedCustomReport" }, method = RequestMethod.POST)
	public JSONArray savedReportlisting(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		////System.out.println("Inside the savedReportlisting  ...!!!");
		PrintWriter out = null;

		JSONArray command1 = null;

		try {
			command1 = new JSONArray();
			out = response.getWriter();
			String Alias = request.getParameter("alias1");
			////System.out.println("data from savedReportlisting:: "+Alias);
			command1 = ser.savedReportlisting(Alias);
			////System.out.println("command1 rom savedreportlisting: " + command1);
			out.print(command1);

		} catch (Exception e) {
			////System.out.println("Exception in savedReportlisting  method: " + e);
		} finally {
			out.close();
		}
		

		return null;

	}
	
	@RequestMapping(value = { "/adminviewuserlisting" }, method = RequestMethod.POST)
	public JSONArray viewUserList(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		// ////System.out.println("Inside the getdevice data1 ...!!!");
		PrintWriter out = null;

		JSONArray command1 = null;

		try {
			out = response.getWriter();
			command1 = ser.viewUserList();

		////System.out.println("Command Listing: "+command1);
			out.print(command1);

		} catch (Exception e) {
			////System.out.println("Exception in AddDCommandController CommandthreateSuccess method: " + e);
		} finally {
			out.close();
		}
		

		return null;

	}
	
	@RequestMapping(value = { "/viewreport1" }, method = RequestMethod.POST)
	public JSONArray viewreport(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {
		////System.out.println("Inside the viewreport1listing  ...!!!");
		PrintWriter out = null;
		JSONArray command1 = null;
		String query="";

		try {
			command1 = new JSONArray();
			out = response.getWriter();
			//String Alias = request.getParameter("alias1");
            //System.out.println("data from viewreport1listing:: "+Alias);
			command1 = ser.viewreport(query);
	        //System.out.println("command1 rom viewreport1listing: " + command1);
			out.print(command1);
			
		} catch (Exception e) {
			////System.out.println("Exception in viewreport1listing  method: " + e);
		} finally {
			out.close();
		}
		return null;
	}

}
