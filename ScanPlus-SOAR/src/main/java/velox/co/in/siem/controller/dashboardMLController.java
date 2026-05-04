package velox.co.in.siem.controller;

import java.io.PrintWriter;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import org.json.JSONArray;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.ModelMap;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;

import velox.co.in.siem.dao.DashboardMLDao;

@Controller
@RequestMapping("/dashboardML")

public class dashboardMLController {

	@Autowired
	DashboardMLDao dashboard_dao;

	@RequestMapping(path = "/Showallthreats", method = RequestMethod.GET)

	public void Showallthreats(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		try {

			JSONArray result = dashboard_dao.Showallthreats();
			// System.out.println("inside ShowallPlaybooks result " + result);
			PrintWriter out = null;
			out = res.getWriter();
			out.print(result);
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

}
