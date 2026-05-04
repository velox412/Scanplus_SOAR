package velox.co.in.siem.controller;


import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.ui.ModelMap;
import org.springframework.web.bind.annotation.*;

import velox.co.in.siem.dao.KillChainDao;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;

import java.io.PrintWriter;

@RestController
@RequestMapping("/kill")
public class KillChainController {

    @Autowired
    private KillChainDao killchaindao;

    private void sendJsonResponse(HttpServletResponse response, JSONObject json) {
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");
        try (PrintWriter out = response.getWriter()) {
            out.print(json.toString());
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    @RequestMapping(value = "/KillChainData", method = {RequestMethod.POST, RequestMethod.GET})
    public void KillChainData(HttpServletRequest request, HttpServletResponse response) {
        String mainId = request.getParameter("mainId");
        System.out.println("in KillChainData param " + mainId);

        JSONObject alertData = killchaindao.getAlertData(mainId);
        sendJsonResponse(response, alertData);
    }

    @RequestMapping(value = "/CalendarData", method = {RequestMethod.POST, RequestMethod.GET})
    public void CalendarData(HttpServletRequest request, HttpServletResponse response) {
        String startDate = request.getParameter("startDate");
        String endDate = request.getParameter("endDate");

        JSONObject calendarData = killchaindao.getCalendarData(startDate, endDate);
        sendJsonResponse(response, calendarData);
    }

    @RequestMapping(value = "/DateAlertStats", method = {RequestMethod.POST, RequestMethod.GET})
    public void DateAlertStats(HttpServletRequest request, HttpServletResponse response) {
        String date = request.getParameter("date");

        JSONObject stats = killchaindao.getDateAlertStats(date);
        sendJsonResponse(response, stats);
    }

    @RequestMapping(value = "/AlertsByDate", method = {RequestMethod.POST, RequestMethod.GET})
    public void AlertsByDate(HttpServletRequest request, HttpServletResponse response) {
        String date = request.getParameter("date");
        String fromStr = request.getParameter("from");
        String sizeStr = request.getParameter("size");

        int from = (fromStr != null) ? Integer.parseInt(fromStr) : 0;
        int size = (sizeStr != null) ? Integer.parseInt(sizeStr) : 10;

        JSONObject alerts = killchaindao.getAlertsByDate(date, from, size);
        sendJsonResponse(response, alerts);
    }

    @RequestMapping(value = "/UpdateAlertStatus", method = {RequestMethod.POST, RequestMethod.GET})
    public void UpdateAlertStatus(HttpServletRequest request, HttpServletResponse response) {
        String alertId = request.getParameter("alertId");
        String status = request.getParameter("status");

        JSONObject result = killchaindao.updateAlertStatus(alertId, status);
        sendJsonResponse(response, result);
    }

    @RequestMapping(value = "/AssignAlert", method = {RequestMethod.POST, RequestMethod.GET})
    public void AssignAlert(HttpServletRequest request, HttpServletResponse response) {
        String alertId = request.getParameter("alertId");
        String assignedTo = request.getParameter("assignedTo");

        JSONObject result = killchaindao.assignAlert(alertId, assignedTo);
        sendJsonResponse(response, result);
    }

    @RequestMapping(value = "/TimeRangeData", method = {RequestMethod.POST, RequestMethod.GET})
    public void TimeRangeData(HttpServletRequest request, HttpServletResponse response) {
        String startDate = request.getParameter("startDate");
        String endDate = request.getParameter("endDate");
        String fromStr = request.getParameter("from");
        String sizeStr = request.getParameter("size");

        int from = (fromStr != null) ? Integer.parseInt(fromStr) : 0;
        int size = (sizeStr != null) ? Integer.parseInt(sizeStr) : 20;

        JSONObject timeRangeData = killchaindao.getTimeRangeData(startDate, endDate, from, size);
        sendJsonResponse(response, timeRangeData);
    }
    
    @RequestMapping(value = { "/getProcessDetails" }, method = RequestMethod.POST)
	public void getProcessDetails(ModelMap model, HttpServletRequest request,
	        HttpServletResponse res, HttpSession session) {

	    try {
	        String id = request.getParameter("id");
	        System.out.println("Inside getProcessDetails method for ID: " + id);
	        String processDetails = killchaindao.getProcessDetailsById(id);
	        
	        PrintWriter out = res.getWriter();
	        out.print(processDetails);
	    } catch (Exception e) {
	        e.printStackTrace();
	    }
	}
}