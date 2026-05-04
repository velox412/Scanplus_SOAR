package velox.co.in.siem.service;

import org.json.JSONArray;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service("playbookservice")
public class SoarplaybookServiceImpl implements SoarplaybookService{
	
	@Autowired
	SoarplaybookDao soarplaybookdao;

	@Override
	public String saveplaybook(String playbookname, String playbookdis, String playbookaction, String playbookprocedure,
			String playbookOther, String type) {
		// TODO Auto-generated method stub
		return soarplaybookdao.saveplaybook(playbookname,playbookdis,playbookaction,playbookprocedure,playbookOther,type);
	}

	@Override
	public String updatePlayBook(String srno,String playbookname, String playbookdis, String playbookAction,
			String playbookProcedure, String playbookOther ) {
		// TODO Auto-generated method stub
		return soarplaybookdao.updatePlayBook(srno, playbookname, playbookdis, playbookAction, playbookProcedure,
				playbookOther);
	}

	@Override
	public String DeletePlaybook(String srno) {
		// TODO Auto-generated method stub
		return soarplaybookdao.DeletePlaybook(srno);
	}

	@Override
	public JSONArray gettopPlaybook() {
		// TODO Auto-generated method stub
		System.out.println("Enter in gettopPlaybook Service::");
		return soarplaybookdao.gettopPlaybook();
	}

	@Override
	public JSONArray viewPlaybook(String param) {
		// TODO Auto-generated method stub
		return soarplaybookdao.viewPlaybook(param);
	}

	@Override
	public JSONArray getTimePerIncident() {
		// TODO Auto-generated method stub
		return soarplaybookdao.getTimePerIncident();
	}

	@Override
	public JSONArray getFaultsCount() {
		// TODO Auto-generated method stub
		return soarplaybookdao.getFaultsCount();
	}

	@Override
	public JSONArray getAutomationRatio() {
		// TODO Auto-generated method stub
		return soarplaybookdao.getAutomationRatio();
	}

	@Override
	public JSONArray getFullyAutomationRatio() {
		// TODO Auto-generated method stub
		return soarplaybookdao.getFullyAutomationRatio();
	}

	@Override
	public JSONArray getPartiallyAutomationRatio() {
		// TODO Auto-generated method stub
		return soarplaybookdao.getPartiallyAutomationRatio();
	}

	@Override
	public JSONArray getIncidentInvistigation() {
		// TODO Auto-generated method stub
		return soarplaybookdao.getIncidentInvistigation();
	}

	@Override
	public JSONArray getPlaybookResponse(String rulestatus, String timerange) {
		// TODO Auto-generated method stub
		return soarplaybookdao.getPlaybookResponse(rulestatus, timerange);
	}

	@Override
	public JSONArray getcompletedplaybook() {
		// TODO Auto-generated method stub
		return  soarplaybookdao.getcompletedplaybook();
	}

	@Override
	public String saveplaybook1(String type ,String playbookname, String playbookdis, String playbookaction,
			String playbookprocedure, String playbookOther) {
		// TODO Auto-generated method stub
		return  soarplaybookdao.saveplaybook1(playbookname,playbookdis,playbookaction,playbookprocedure,playbookOther,type);
	}

	@Override
	public String updatePlayBooWorkFlowSave(String id, String playbookData) {
		// TODO Auto-generated method stub
		return soarplaybookdao.updatePlayBooWorkFlowSave(id,playbookData);
	}

	@Override
	public String savePlaybookWorkflow(String playbookName, String type, String description, String tag,
			String playbookStatus,String playbookUser) {
		// TODO Auto-generated method stub
		return soarplaybookdao.savePlaybookWorkflow(playbookName,type, description, tag, playbookStatus, playbookUser);
	}

	@Override
	public String savePlaybookNode(String nodeName, String integration, String type, String action, String actionType,
			String field) {
	
		return soarplaybookdao.savePlaybookNode(nodeName, integration, type, action, actionType, field);
	}

	

	@Override
	public String updatePlaybookNode(String sr_no,String nodeName, String integration, String type,
			String action, String actionType, String fieldManual,String fieldAutomation) {
		// TODO Auto-generated method stub
		return soarplaybookdao.updatePlaybookNode(sr_no, nodeName, integration, type, action, actionType,fieldManual,fieldAutomation);
	}


	@Override
	public String saveDrawFlowData(String nodeName){
		// TODO Auto-generated method stub
		return soarplaybookdao.saveDrawFlowData(nodeName);
	}

	@Override
	public String getRuleName(String sr_no) {
		// TODO Auto-generated method stub
		return soarplaybookdao.getRuleName(sr_no);
	}

	@Override
	public String getPlaybook() {
		// TODO Auto-generated method stub
		return soarplaybookdao.getPlaybook();
	}

	@Override
	public String saveAssignPlaybook(String srno, String playbook, String assignPlaybook) {
		// TODO Auto-generated method stub
		return soarplaybookdao.saveAssignPlaybook(srno, playbook, assignPlaybook);
	}

	@Override
	public String updatePlayBookWorkFlowSaveDatabase(String id, String playbookData) {
		// TODO Auto-generated method stub
		return soarplaybookdao.updatePlayBookWorkFlowSaveDatabase(id, playbookData);
	}

	@Override
	public String saveDrawFlowDataDatabase(String nodeName) {
		// TODO Auto-generated method stub
		return soarplaybookdao.saveDrawFlowDataDatabase(nodeName);
	}

	@Override
	public String saveActionActivity(String action, String type, String fields, String commnad) {
		// TODO Auto-generated method stub
		return soarplaybookdao.saveActionActivity(action, type, fields, commnad);
	}

	@Override
	public String saveNotConfiguredPlaybook(String srno, String playbook) {
		// TODO Auto-generated method stub
		return soarplaybookdao.saveNotConfiguredPlaybook(srno, playbook);
	}
	
	
	

	

}
