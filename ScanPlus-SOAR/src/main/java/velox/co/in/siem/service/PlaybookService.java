package velox.co.in.siem.service;

import java.util.List;

import javax.servlet.http.HttpServletRequest;

import org.json.JSONArray;
import org.json.JSONObject;

public interface PlaybookService {

	public String SaveCreatePlaybook(String playbookname, String playbookDis);

	public String insertdata2(String playbookname, String playbookDis, String valkeyJsson, String count);

	public JSONArray addListing();

	public String playbook_task_assign(String final_playbook_task, String assigntaskto, String username,
			String case_name_data);

	public JSONArray getloginuser();

	public JSONArray ShowPlaybook(String sr_no);

	public String SaveUpdate(String playbook_Dis, String playbook_name, String myJSON);

	public String SaveCases(String case_Name, String case_priority, String case_Name_duetime, String case_summery,
			String sub_case_name);

	public JSONArray getEditPlaybook(String srno);

	public String getPlaybookStatus(String status, String rulename);

	public String getPlaybookAutomationStatus(String status, String rulename);

	JSONArray getPlaybookRunning();

	public JSONArray viewPlaybookWorkflowList(HttpServletRequest request, String counts);

	public JSONArray getPlaybookDataList(String id);

	public String DeletePlaybookWorkFlow(String id);

	public String getTypeAction(String valueofdata, String fieldofdata);

	public String getTypeActionbyfield(String valueofdata);

	public String getTypeAtumation(String valueofAutomation);

	public JSONArray getPlaybookNodeSRNO();

	public String UpdateGetTypeAction(String actionofdata, String sr_no);

	public String UpdateGetTypeActionFileds(String updatefieldofdata, String sr_no);

	public String UpdateTypeActionFields(String updatefieldAction, String sr_no);

	public String UpdateTypeActionFieldsAutomation(String updatefieldAction, String sr_no);

	// StringBuilder displayPlaybookComponent();

	public JSONObject getPlaybookComponentData(String drawflowId);

	public JSONObject displayplaybookDatabase(String drawflowId);

	public JSONArray getPlaybookNameAutomation(String playbookName);

	public String getPlaybookAutomationStatusChange(String status, String playbookId, String userName);

	public JSONArray getRuleNamePlaybookPichart(String tag);

	public JSONArray getRuleNamePlaybookBarchart(String tag);

	public JSONArray getPlaybookResponseCount();

	public JSONArray CasePlaybookStatus(String cases);

	public JSONArray showSelectedCasesInfo(String casename);

	public String getPlaybookUsers();

	public JSONArray getPlayBookId(String selectedId);

	public JSONArray getPlayBookDataByID(String playBid);

	public JSONArray getIntegrationplaybook();

	public JSONArray getManualInputField(String values);

	public JSONArray getAutomationInputField(String values);

	public JSONArray getActionData(String actionName);

	public JSONArray getActionsByType(String actionName);

	public JSONArray getseveritypiechart();

	public JSONArray getIPaddress();

	public String assignTaskWithIncident(String assigntaskto, String username, String case_name_data,
			String incidantinput, String taskID, String description);

	public String DeletePlaybookNodeDatabase(String id, String nodename);

	public JSONArray getTestPlaybookData(String playbookName);

	public String deletenode(String deleteid);

	public JSONArray getIntegrationList(HttpServletRequest request);

	public JSONArray getAppCentral();

	public JSONArray getAppCentralIntegration();

	public JSONArray getPlaybookAppCentralCount();

	public String DeleteIntegration(String id);

	public JSONArray getScanDataList(String hash);

	public JSONArray getScanDataCount();

	public JSONArray viewPlaybookWorksActive(HttpServletRequest request);

	public JSONArray dataPass(String count, HttpServletRequest request);

	public String updateInstallationStatus(String integrationId, String statusText);

	public JSONObject fetchTotalRulesCount();

	public JSONArray getcvevulnerability();

	public JSONArray getosintcount();

	public String fetchLatestCveData();


}
