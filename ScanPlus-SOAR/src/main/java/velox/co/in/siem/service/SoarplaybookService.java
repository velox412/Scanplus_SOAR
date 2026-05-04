package velox.co.in.siem.service;

import org.json.JSONArray;
import org.json.JSONObject;

public interface SoarplaybookService {

	String saveplaybook(String playbookname, String playbookdis, String playbookaction, String playbookprocedure,
			String playbookOther, String type);

	String updatePlayBook(String srno,String playbookname, String playbookdis, String playbookAction, String playbookProcedure,
			String playbookOther);

	String DeletePlaybook(String srno);

	JSONArray gettopPlaybook();
	
	JSONArray getPlaybookResponse(String rulestatus, String timerange);

	JSONArray viewPlaybook(String param);

	JSONArray getTimePerIncident();

	JSONArray getFaultsCount();

	JSONArray getAutomationRatio();

	JSONArray getFullyAutomationRatio();

	JSONArray getPartiallyAutomationRatio();

	JSONArray getIncidentInvistigation();

	JSONArray getcompletedplaybook();

	String saveplaybook1(String type ,String playbookname, String playbookdis, String playbookaction, String playbookprocedure,
			String playbookOther);
	
	String updatePlayBooWorkFlowSave(String id, String playbookData);
	
	String updatePlayBookWorkFlowSaveDatabase(String id, String playbookData);
	
	String savePlaybookWorkflow(String playbookName, String type, String description, String tag, String playbookStatus, String playbookUser);
	
	String savePlaybookNode(String nodeName, String integration, String type, String action,String actionType, String field);
	
	
	
	

	String updatePlaybookNode(String sr_no, String nodeName, String integration, String type, String action, String actionType, String fieldManual,String fieldAutomation);

	String saveDrawFlowData(String nodeName);
	
	String saveDrawFlowDataDatabase(String nodeName);

	String getRuleName(String sr_no);

	String getPlaybook();

	String saveAssignPlaybook(String srno, String playbook, String assignPlaybook);
	
	String saveActionActivity(String action, String type, String fields, String commnad);
	
	String saveNotConfiguredPlaybook(String srno, String playbook);
}
