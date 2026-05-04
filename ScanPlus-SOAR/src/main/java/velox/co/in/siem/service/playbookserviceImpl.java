package velox.co.in.siem.service;

import java.sql.PreparedStatement;
import java.time.ZonedDateTime;
import java.time.format.DateTimeFormatter;

import javax.servlet.http.HttpServletRequest;
import javax.sql.DataSource;

import org.json.JSONArray;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import velox.co.in.siem.dao.playbookDao;

import java.net.HttpURLConnection;
import java.net.URL;
import java.sql.*;
import java.io.InputStreamReader;
import java.io.BufferedReader;

@Service("PlaybookService")

public class playbookserviceImpl implements PlaybookService {

	@Autowired
	playbookDao dao;

	@Autowired
	private DataSource dataSource;

	@Override
	public String SaveCreatePlaybook(String playbookname, String playbookDis) {
		// TODO Auto-generated method stub
		return dao.SaveCreatePlaybook(playbookname, playbookDis);
	}

	@Override
	public String insertdata2(String playbookname, String playbookDis, String valkeyJsson, String count) {
		// TODO Auto-generated method stub
		return dao.insertdata2(playbookname, playbookDis, valkeyJsson, count);
	}

	@Override
	public JSONArray addListing() {
		// TODO Auto-generated method stub
		return dao.addListing();
	}

	@Override
	public String playbook_task_assign(String final_playbook_task, String assigntaskto, String username,
			String case_name_data) {
		// TODO Auto-generated method stub
		return dao.playbook_task_assign(final_playbook_task, assigntaskto, username, case_name_data);
	}

	@Override
	public JSONArray getloginuser() {
		// TODO Auto-generated method stub
		return dao.getloginuser();
	}

	@Override
	public JSONArray ShowPlaybook(String sr_no) {
		// TODO Auto-generated method stub
		return dao.addListing(sr_no);
	}

	@Override
	public String SaveUpdate(String playbook_Dis, String playbook_name, String myJSON) {
		// TODO Auto-generated method stub
		return dao.SaveUpdate(playbook_Dis, playbook_name, myJSON);
	}

	@Override
	public String SaveCases(String case_Name, String case_priority, String case_Name_duetime, String case_summery,
			String sub_case_name) {
		// TODO Auto-generated method stub
		return dao.SaveCases(case_Name, case_priority, case_Name_duetime, case_summery, sub_case_name);
	}

	@Override
	public JSONArray getEditPlaybook(String srno) {
		// TODO Auto-generated method stub
		return dao.getEditPlaybook(srno);
	}

	@Override
	public String getPlaybookStatus(String status, String rulename) {
		// TODO Auto-generated method stub
		return dao.getPlaybookStatus(status, rulename);
	}

	@Override
	public String getPlaybookAutomationStatus(String status, String rulename) {
		// TODO Auto-generated method stub
		return dao.getPlaybookAutomationStatus(status, rulename);
	}

	@Override
	public JSONArray getPlaybookRunning() {
		// TODO Auto-generated method stub
		return dao.getPlaybookRunning();
	}

	@Override
	public JSONArray viewPlaybookWorkflowList(HttpServletRequest request, String counts) {
		// TODO Auto-generated method stub
		return dao.viewPlaybookWorkflowList(request, counts);
	}

	@Override
	public JSONArray getPlaybookDataList(String id) {
		// TODO Auto-generated method stub
		return dao.getPlaybookDataList(id);
	}

	@Override
	public String DeletePlaybookWorkFlow(String id) {
		// TODO Auto-generated method stub
		return dao.DeletePlaybookWorkFlow(id);
	}

	@Override
	public String getTypeAction(String valueofdata, String fieldofdata) {
		// TODO Auto-generated method stub
		return dao.getTypeAction(valueofdata, fieldofdata);
	}

	@Override
	public String getTypeActionbyfield(String valueofdata) {
		// TODO Auto-generated method stub
		return dao.getTypeActionbyfield(valueofdata);
	}

	@Override
	public String getTypeAtumation(String valueofAutomation) {
		// TODO Auto-generated method stub
		return dao.getTypeAtumation(valueofAutomation);
	}

	@Override
	public JSONArray getPlaybookNodeSRNO() {
		// TODO Auto-generated method stub
		return dao.getPlaybookNodeSRNO();
	}

	@Override
	public String UpdateGetTypeAction(String actionofdata, String sr_no) {
		// TODO Auto-generated method stub
		return dao.UpdateGetTypeAction(actionofdata, sr_no);
	}

	@Override
	public String UpdateGetTypeActionFileds(String updatefieldofdata, String sr_no) {
		// TODO Auto-generated method stub
		return dao.UpdateGetTypeActionFileds(updatefieldofdata, sr_no);
	}

	@Override
	public String UpdateTypeActionFields(String updatefieldAction, String sr_no) {
		// TODO Auto-generated method stub
		return dao.UpdateTypeActionFields(updatefieldAction, sr_no);
	}

	@Override
	public JSONObject getPlaybookComponentData(String drawflowId) {
		// TODO Auto-generated method stub
		return dao.getPlaybookComponentData(drawflowId);
	}

	@Override
	public String UpdateTypeActionFieldsAutomation(String updatefieldAction, String sr_no) {
		// TODO Auto-generated method stub
		return dao.UpdateTypeActionFieldsAutomation(updatefieldAction, sr_no);
	}

	@Override
	public JSONArray getPlaybookNameAutomation(String playbookName) {
		// TODO Auto-generated method stub
		return dao.getPlaybookNameAutomation(playbookName);
	}

	@Override
	public String getPlaybookAutomationStatusChange(String status, String playbookId, String userName) {
		// TODO Auto-generated method stub
		return dao.getPlaybookAutomationStatusChange(status, playbookId, userName);
	}

	@Override
	public JSONArray getRuleNamePlaybookPichart(String tag) {
		// TODO Auto-generated method stub
		return dao.getRuleNamePlaybookPichart(tag);
	}

	@Override
	public JSONArray getRuleNamePlaybookBarchart(String tag) {
		// TODO Auto-generated method stub
		return dao.getRuleNamePlaybookBarchart(tag);
	}

	@Override
	public JSONArray getPlaybookResponseCount() {
		// TODO Auto-generated method stub
		return dao.getPlaybookResponseCount();
	}

	@Override
	public JSONArray CasePlaybookStatus(String cases) {
		// TODO Auto-generated method stub
		return dao.CasePlaybookStatus(cases);
	}

	@Override
	public JSONArray showSelectedCasesInfo(String casename) {
		// TODO Auto-generated method stub
		return dao.showSelectedCasesInfo(casename);
	}

	@Override
	public String getPlaybookUsers() {
		// TODO Auto-generated method stub
		return dao.getPlaybookUsers();
	}

	@Override
	public JSONArray getPlayBookId(String selectedId) {
		// TODO Auto-generated method stub
		return dao.getPlayBookId(selectedId);
	}

	@Override
	public JSONArray getPlayBookDataByID(String playBid) {
		// TODO Auto-generated method stub
		return dao.getPlayBookDataByID(playBid);
	}

	@Override
	public JSONArray getIntegrationplaybook() {
		// TODO Auto-generated method stub
		return dao.getIntegrationplaybook();
	}

	@Override
	public JSONArray getManualInputField(String values) {
		// TODO Auto-generated method stub
		return dao.getManualInputField(values);
	}

	@Override
	public JSONArray getAutomationInputField(String values) {
		// TODO Auto-generated method stub
		return dao.getAutomationInputField(values);
	}

	@Override
	public JSONArray getActionData(String actionName) {
		// TODO Auto-generated method stub
		return dao.getActionData(actionName);
	}

	@Override
	public JSONArray getActionsByType(String actionName) {
		// TODO Auto-generated method stub
		return dao.getActionsByType(actionName);
	}

	@Override
	public JSONArray getseveritypiechart() {
		// TODO Auto-generated method stub
		return dao.getseveritypiechart();
	}

	@Override
	public JSONArray getIPaddress() {
		// TODO Auto-generated method stub
		return dao.getIPaddress();
	}

	@Override
	public String assignTaskWithIncident(String assigntaskto, String username, String case_name_data,
			String incidantinput, String taskID, String description) {
		// TODO Auto-generated method stub
		return dao.assignTaskWithIncident(assigntaskto, username, case_name_data, incidantinput, taskID, description);
	}

	@Override
	public JSONObject displayplaybookDatabase(String drawflowId) {
		// TODO Auto-generated method stub
		return dao.displayplaybookDatabase(drawflowId);
	}

	@Override
	public String DeletePlaybookNodeDatabase(String id, String nodename) {
		// TODO Auto-generated method stub
		return dao.DeletePlaybookNodeDatabase(id, nodename);
	}

	@Override
	public JSONArray getTestPlaybookData(String playbookName) {
		// TODO Auto-generated method stub
		return dao.getTestPlaybookData(playbookName);
	}

	@Override
	public String deletenode(String deleteid) {
		// TODO Auto-generated method stub
		return dao.deletenode(deleteid);
	}

	@Override
	public JSONArray getIntegrationList(HttpServletRequest request) {
		// TODO Auto-generated method stub
		return dao.getIntegrationList(request);
	}

	@Override
	public JSONArray getAppCentral() {
		// TODO Auto-generated method stub
		return dao.getAppCentral();
	}

	@Override
	public JSONArray getAppCentralIntegration() {
		// TODO Auto-generated method stub
		return dao.getAppCentralIntegration();
	}

	@Override
	public JSONArray getPlaybookAppCentralCount() {
		// TODO Auto-generated method stub
		return dao.getPlaybookAppCentralCount();
	}

	@Override
	public String DeleteIntegration(String id) {
		// TODO Auto-generated method stub
		return dao.DeleteIntegration(id);
	}

	@Override
	public JSONArray getScanDataList(String hash) {
		// TODO Auto-generated method stub
		return dao.getScanDataList(hash);
	}

	@Override
	public JSONArray getScanDataCount() {
		// TODO Auto-generated method stub
		return dao.getScanDataCount();
	}

	@Override
	public JSONArray viewPlaybookWorksActive(HttpServletRequest request) {
		// TODO Auto-generated method stub
		return dao.viewPlaybookWorksActive(request);
	}

	@Override
	public JSONArray dataPass(String count, HttpServletRequest request) {
		// TODO Auto-generated method stub
		return dao.dataPass(count, request);
	}

	@Override
	public String updateInstallationStatus(String integrationId, String statusText) {
		// TODO Auto-generated method stub
		return dao.updateInstallationStatus(integrationId, statusText);
	}

	@Override
	public JSONObject fetchTotalRulesCount() {
		// TODO Auto-generated method stub
		return dao.fetchTotalRulesCount();
	}

	@Override
	public JSONArray getcvevulnerability() {
		// TODO Auto-generated method stub
		return dao.getcvevulnerability();
	}

	@Override
	public JSONArray getosintcount() {
		// TODO Auto-generated method stub
		return dao.getosintcount();
	}

	@Override
	public String fetchLatestCveData() {
		int startIndex = 0;
		int resultsPerPage = 2000;
		int totalResults;

		try {
			ZonedDateTime now = ZonedDateTime.now(java.time.ZoneOffset.UTC).withNano(0);
			ZonedDateTime sevenDaysAgo = now.minusDays(7);
			DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'");
			String lastModStart = sevenDaysAgo.format(formatter);
			String lastModEnd = now.format(formatter);

			do {
				String apiUrl = "https://services.nvd.nist.gov/rest/json/cves/2.0" + "?resultsPerPage=" + resultsPerPage
						+ "&startIndex=" + startIndex + "&lastModStartDate=" + lastModStart + "&lastModEndDate="
						+ lastModEnd;

				URL url = new URL(apiUrl);
				HttpURLConnection conn = (HttpURLConnection) url.openConnection();
				conn.setRequestMethod("GET");

				if (conn.getResponseCode() != 200) {
					throw new RuntimeException("HTTP GET Request Failed with Error code : " + conn.getResponseCode());
				}

				// Read input stream into a string
				BufferedReader reader = new BufferedReader(new InputStreamReader(conn.getInputStream()));
				StringBuilder jsonText = new StringBuilder();
				String line;
				while ((line = reader.readLine()) != null) {
					jsonText.append(line);
				}
				reader.close();

				JSONObject root = new JSONObject(jsonText.toString());
				JSONArray vulnerabilities = root.getJSONArray("vulnerabilities");
				totalResults = root.getInt("totalResults");

				for (int i = 0; i < vulnerabilities.length(); i++) {
					try {
						JSONObject vulnObj = vulnerabilities.getJSONObject(i).getJSONObject("cve");

						String cveId = vulnObj.getString("id");
						String published = vulnObj.getString("published").replace("T", " ").replace("Z", "");
						String lastModified = vulnObj.getString("lastModified").replace("T", " ").replace("Z", "");
						String status = vulnObj.getString("vulnStatus");
						String description = vulnObj.getJSONArray("descriptions").getJSONObject(0).getString("value");

						if (!vulnObj.has("metrics"))
							continue;
						JSONObject metrics = vulnObj.getJSONObject("metrics");
						if (!metrics.has("cvssMetricV2"))
							continue;

						JSONArray cvssMetricV2Array = metrics.getJSONArray("cvssMetricV2");
						if (cvssMetricV2Array.length() == 0)
							continue;

						JSONObject cvssData = cvssMetricV2Array.getJSONObject(0).getJSONObject("cvssData");

						float baseScore = (float) cvssData.getDouble("baseScore");
						String severity = cvssMetricV2Array.getJSONObject(0).getString("baseSeverity");
						String accessVector = cvssData.getString("accessVector");
						String accessComplexity = cvssData.getString("accessComplexity");
						String authentication = cvssData.getString("authentication");
						String confImpact = cvssData.getString("confidentialityImpact");
						String integImpact = cvssData.getString("integrityImpact");
						String availImpact = cvssData.getString("availabilityImpact");

						insertIntoDatabase(cveId, published, lastModified, status, description, baseScore, severity,
								accessVector, accessComplexity, authentication, confImpact, integImpact, availImpact);

					} catch (Exception e) {
						System.err.println("Error parsing a CVE entry: " + e.getMessage());
					}
				}

				startIndex += resultsPerPage;
				Thread.sleep(6000);

			} while (startIndex < totalResults);

		} catch (Exception e) {
			e.printStackTrace();
			return "Error occurred: " + e.getMessage();
		}

		return "Latest CVE data fetched and updated successfully.";
	}

	public void insertIntoDatabase(String cveId, String published, String lastModified, String status,
			String description, float baseScore, String severity, String accessVector, String accessComplexity,
			String authentication, String confImpact, String integImpact, String availImpact) {

		String query = "INSERT INTO Cve_vulnerabilities (CVE_ID, Published_Date, Last_Modified, Status, Description_EN, Base_Score, "
				+ "Severity, Access_Vector, Access_Complexity, Authentication, Confidentiality_Impact, Integrity_Impact, Availability_Impact) "
				+ "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) " + "ON DUPLICATE KEY UPDATE "
				+ "Published_Date = VALUES(Published_Date), " + "Last_Modified = VALUES(Last_Modified), "
				+ "Status = VALUES(Status), " + "Description_EN = VALUES(Description_EN), "
				+ "Base_Score = VALUES(Base_Score), " + "Severity = VALUES(Severity), "
				+ "Access_Vector = VALUES(Access_Vector), " + "Access_Complexity = VALUES(Access_Complexity), "
				+ "Authentication = VALUES(Authentication), "
				+ "Confidentiality_Impact = VALUES(Confidentiality_Impact), "
				+ "Integrity_Impact = VALUES(Integrity_Impact), " + "Availability_Impact = VALUES(Availability_Impact)";

		try (Connection conn = dataSource.getConnection(); PreparedStatement ps = conn.prepareStatement(query)) {

			ps.setString(1, cveId);
			ps.setString(2, published);
			ps.setString(3, lastModified);
			ps.setString(4, status);
			ps.setString(5, description);
			ps.setFloat(6, baseScore);
			ps.setString(7, severity);
			ps.setString(8, accessVector);
			ps.setString(9, accessComplexity);
			ps.setString(10, authentication);
			ps.setString(11, confImpact);
			ps.setString(12, integImpact);
			ps.setString(13, availImpact);

			ps.executeUpdate();

		} catch (SQLException e) {
			System.err.println("DB Insert error: " + e.getMessage());
		}
	}

}
