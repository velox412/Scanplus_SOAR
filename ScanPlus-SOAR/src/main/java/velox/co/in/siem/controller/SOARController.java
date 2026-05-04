package velox.co.in.siem.controller;

import java.io.File;
import java.io.PrintWriter;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;

import org.json.JSONArray;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.ModelMap;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.multipart.MultipartHttpServletRequest;

import ATM.AppData;
import ElasticSearch.DataCollectionNew;
import velox.co.in.siem.service.SoarService;

@RequestMapping("/Soar")
@Controller
public class SOARController {

	@Autowired
	private SoarService soarservice;

	@RequestMapping(value = { "/getassethealth" }, method = RequestMethod.POST)
	public void getassethealth(ModelMap model, HttpServletRequest request, HttpServletResponse res) {
//		System.out.println("inside topplaybookctrller");
		JSONArray result = null;

		PrintWriter out = null;
		try {

			result = soarservice.getassethealth();
			out = res.getWriter();
			System.out.println(result);
			out.print(result);

		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/block-ip" }, method = RequestMethod.POST)
	@ResponseBody
	public String blockIpAddress() {
		String ipAddressToBlock = "192.168.0.39";
		blockIp(ipAddressToBlock);
		return "IP address blocked: " + ipAddressToBlock;
	}

	private void blockIp(String ipAddress) {
		try {

			String[] command = { "netsh", "advfirewall", "firewall", "add", "rule", "name=BlockIP", "dir=in",
					"action=block", "remoteip=" + ipAddress };

//             "netsh", "advfirewall", "firewall", "add", "rule",
//             "name=BlockIP", "dir=in", "action=block", "remoteip=" + ipAddress
			ProcessBuilder processBuilder = new ProcessBuilder(command);
			Process process = processBuilder.start();

			// Wait for the process to complete
			int exitCode = process.waitFor();

			if (exitCode == 0) {
				System.out.println("IP address blocked successfully: " + ipAddress);
			} else {
				System.out.println("Failed to block IP address: " + ipAddress);
			}
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/saveaction" }, method = RequestMethod.POST)
	public void saveaction(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		PrintWriter out = null;
		try {
			out = response.getWriter();
			System.out.println("inside try saveaction");

			// System.out.println("AppData.SOAR_SERVER_IP::"+AppData.SOAR_SERVER_IP+"
			// AppData.SOAR_SERVER_PORT:: "+AppData.SOAR_SERVER_PORT);

			System.out.println("AppData.SOAR_SERVER_PORT:: " + AppData.SOAR_SERVER_PORT);

			String action = request.getParameter("Action");
			String Type = request.getParameter("type");
			String clientip = request.getParameter("clientip");
			String suspicious = request.getParameter("suspicious");
			String id = request.getParameter("id");
			String indexname = request.getParameter("index1");
			String password = request.getParameter("password");
			String rename = request.getParameter("rename");
//			String rule= request.getParameter("rule");

			System.out.println("ACTION :" + action);
			System.out.println("TYPES :" + Type);
			System.out.println("SUSPICIOUS  :" + suspicious);
			System.out.println("ID  :" + id);
			System.out.println("CLIENTIP  :" + clientip);
			System.out.println("PASSWORD " + password);
			System.out.println("RENAME" + rename);

			String result = soarservice.saveactionable(action, Type, clientip, suspicious, id, indexname, password,
					rename);
			System.out.println("result::" + result);

			out.print(result);
//			return result;

		} catch (Exception e) {
			e.printStackTrace();
//			return "error";

		}

	}

	@RequestMapping(value = { "/RequestInsertForApproval" }, method = RequestMethod.GET)
	public void requestInsertForAgent(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		String jsonString = request.getParameter("jsonString");
		// String requesterNote = request.getParameter("requesterNote");

		System.out.println("[INFO] Request controller requestInsertForData: " + jsonString);

		PrintWriter out = null;
		String result = null;
		try {
			out = response.getWriter();
			result = soarservice.requestInsertForAgent(jsonString);
			out.print(result);
		} catch (Exception e) {
			// TODO: handle exception
			System.out.println("Exception in addDriveToEncryption controller :- " + e);
			e.printStackTrace();
		} finally {
			out.close();
		}

	}

	@RequestMapping(value = { "/sendRequestofServer" }, method = RequestMethod.GET)
	public void sendRequestofServer(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession httpsession) {

		PrintWriter out = null;
		try {
			out = response.getWriter();
			String requerdstr = request.getParameter("requerString");
			out.print(soarservice.sendRequestofServer(requerdstr));
		} catch (Exception e) {
			e.printStackTrace();
			System.out.println("Exception in RequestApproval : sendRequestofServer : " + e);
		} finally {
			out.close();
		}
	}
	
	@RequestMapping(value = { "/RequestInsertForApproval1" }, method = RequestMethod.GET)
	public void requestInsertForAgent1(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		String jsonString = request.getParameter("jsonString");
		// String requesterNote = request.getParameter("requesterNote");

		System.out.println("[INFO] Request controller requestInsertForData: " + jsonString);

		PrintWriter out = null;
		String result = null;
		try {
			out = response.getWriter();
			result = soarservice.requestInsertForAgent1(jsonString);
			out.print(result);
		} catch (Exception e) {
			// TODO: handle exception
			System.out.println("Exception in addDriveToEncryption controller :- " + e);
			e.printStackTrace();
		} finally {
			out.close();
		}

	}
	
	@RequestMapping(value = { "/sendRequestofServer1" }, method = RequestMethod.GET)
	public void sendRequestofServer1(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession httpsession) {

		PrintWriter out = null;
		try {
			out = response.getWriter();
			String requerdstr = request.getParameter("requerString");
			out.print(soarservice.sendRequestofServer1(requerdstr));
		} catch (Exception e) {
			e.printStackTrace();
			System.out.println("Exception in RequestApproval : sendRequestofServer : " + e);
		} finally {
			out.close();
		}
	}

	@RequestMapping(value = { "/RuleIncidents" }, method = RequestMethod.POST)
	public void RuleIncidents(ModelMap model, HttpServletRequest request, HttpServletResponse res,
			HttpSession session) {

		try {
			// System.out.println("inside viewAllEventListing4 methd::::::::::");

//			String severity = request.getParameter("severity");
			String timerange = request.getParameter("time");
			DataCollectionNew dc = new DataCollectionNew();
			JSONArray logSource = dc.RuleIncidents(timerange);
			PrintWriter out = null;
			out = res.getWriter();
			out.print(logSource);
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	@RequestMapping(value = { "/RuleIncidentStatus" }, method = RequestMethod.POST)
	public void RuleIncidentStatus(ModelMap model, HttpServletRequest request, HttpServletResponse res,
			HttpSession session) {

		try {
			String status = request.getParameter("status");

			// System.out.println("inside viewAllEventListing4 methd::::::::::");
			String timerange = request.getParameter("time");
			DataCollectionNew dc = new DataCollectionNew();
			JSONArray logSource = dc.RuleIncidentStatus(status, timerange);
			PrintWriter out = null;
			out = res.getWriter();
			out.print(logSource.toString());
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	@RequestMapping(value = { "/RuleIncidentsCharts" }, method = RequestMethod.POST)
	public void RuleIncidentsCharts(ModelMap model, HttpServletRequest request, HttpServletResponse res,
			HttpSession session) {

		try {
			// System.out.println("inside viewAllEventListing4 methd::::::::::");

//			String severity = request.getParameter("severity");
			String timerange = request.getParameter("time");
			DataCollectionNew dc = new DataCollectionNew();
			JSONArray logSource = dc.RuleIncidentsCharts(timerange);
			PrintWriter out = null;
			out = res.getWriter();
			out.print(logSource);
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	@RequestMapping(value = { "/IncidentDetails" }, method = RequestMethod.POST)
	public void IncidentDetailsOnclick(ModelMap model, HttpServletRequest request, HttpServletResponse res,
			HttpSession session) {

		try {
			// System.out.println("inside viewAllEventListing4 methd::::::::::");

//			String severity = request.getParameter("severity");
			String ruleCategory = request.getParameter("ruleCategory");
			DataCollectionNew dc = new DataCollectionNew();
			JSONArray logSource = dc.IncidentDetailsOnclick(ruleCategory);
			PrintWriter out = null;
			out = res.getWriter();
			out.print(logSource);
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	@RequestMapping(path = "/showPlaybookInfo", method = RequestMethod.GET)

	public void showPlaybookInfo(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		String rulename = request.getParameter("rulename");

		try {

			JSONArray result = soarservice.showPlaybookInfo(rulename);

			// System.out.println("inside showallcasess result " + result);

			PrintWriter out = null;
			out = res.getWriter();
			out.print(result);
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	@RequestMapping(value = { "/getPlaybookdropdwon" }, method = RequestMethod.POST)
	public void getPlaybookResponseDropdown(ModelMap model, HttpServletRequest request, HttpServletResponse res) {
//		System.out.println("inside topplaybookctrller");
		System.out.println("Enter in gettopPlaybook Controller::");
		JSONArray array = null;
		PrintWriter out = null;

		try {
			String playbookName = request.getParameter("playbookName");
			array = new JSONArray();
			out = res.getWriter();
			array = soarservice.getPlaybookResponseDropdown(playbookName);

			out.print(array);

		} catch (Exception e) {
			System.out.println("[ERROR] :: " + e);
			e.printStackTrace();
		}
	}

	@RequestMapping(value = {
			"/sendRequestofRunTestPlaybook" }, method = RequestMethod.POST, consumes = "application/json")
	public void sendRequestofRunTestPlaybook(@RequestBody String requestBody, HttpServletResponse response) {
		PrintWriter out = null;
		try {
			out = response.getWriter();
			// Log the received JSON
			System.out.println("Received JSON: " + requestBody);

			// Process the JSON (pass it to your service)
			String result = soarservice.sendRequestofRunTestPlaybook(requestBody);

			// Send back the result
			out.print(result);
		} catch (Exception e) {
			e.printStackTrace();
			System.out.println("Exception in sendRequestofRunTestPlaybook: " + e);
		} finally {
			if (out != null) {
				out.close();
			}
		}
	}

	@RequestMapping(value = { "/getHash" }, method = RequestMethod.POST)
	public void getHash(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		String hash = request.getParameter("hash");
		String result = null;
		PrintWriter out = null;

		try {

			result = soarservice.getHashData(hash);
			out = res.getWriter();
			System.out.println(result);
			out.print(result);

		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(value = { "/getHashBaseValue" }, method = RequestMethod.GET)
	public void getHashBaseValue(ModelMap model, HttpServletRequest request, HttpServletResponse response) {

		String hash = request.getParameter("hash");
		PrintWriter out = null;
		try {
			out = response.getWriter();
			JSONArray result = soarservice.getHashBaseValue(hash);
			out.print(result);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@RequestMapping(path = "/saveIntegrationData", method = RequestMethod.POST)
	public void saveIntegrationData(ModelMap model, HttpServletRequest request, HttpServletResponse res) {
		String integrationName = request.getParameter("integrationName");
		String containment = request.getParameter("containment");
		String enrichment = request.getParameter("enrichment");
		String notification = request.getParameter("notification");
		String description = request.getParameter("description");
		String version = request.getParameter("version");
		String installation = request.getParameter("installation");

		MultipartHttpServletRequest multipartRequest = (MultipartHttpServletRequest) request;
		MultipartFile file = multipartRequest.getFile("file");

		String imagePath = null;
		String result = null;
		PrintWriter out = null;

		try {

			String fixedDirectory = "D:/SHUBHAM/SOAR BUSINESS BANK PROJECT/ScanPlus-SOAR/src/main/webapp/resources/LoginPage/images/";

			File dir = new File(fixedDirectory);
			if (!dir.exists()) {
				dir.mkdirs();
			}

			String fileName = file.getOriginalFilename();
			imagePath = fixedDirectory + File.separator + fileName;

			File existingFile = new File(imagePath);
			if (!existingFile.exists()) {

				file.transferTo(new File(imagePath));
			}

			result = soarservice.saveIntegrationData(integrationName, containment, enrichment, notification,
					description, version, installation, imagePath);

			out = res.getWriter();
			out.print(result);
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

}
