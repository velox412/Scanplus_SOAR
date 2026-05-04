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

import velox.co.in.siem.dao.MainMasterDao;

@RequestMapping("/MainMastercontroller")
@Controller
public class MainMastercontroller {

	@Autowired
	MainMasterDao MainMasterDao;

	@RequestMapping(value = { "/labelCount" }, method = RequestMethod.POST)
	public JSONArray labelCount(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		PrintWriter out = null;
		JSONArray command1 = null;
		request.getParameter("Name");

		String Type = "details";
		String Group = "labels";
		String Criteria = "pattern_version=\"2.1\"";
		String data = "pattern_type,spec_version,created,pattern_name,domain_name,pattern_version";

		try {

			out = response.getWriter();
			command1 = MainMasterDao.labelCount(Type, Group, Criteria, data);
			out.print(command1);
			
			////System.out.println("json DATA FOR LABEL COUNT IS ::::::>>>   " + command1);

		} catch (Exception e) {
			////System.out.println("Exception in labelCount controller method: " + e);
		} finally {
			out.close();
		}
		// }

		return null;

	}

}
