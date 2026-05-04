package velox.co.in.siem.service;

import org.json.JSONArray;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import AgentCommunication.ParamAgentCommunication;

@Service("soarservice")
public class SoarServiceImpl implements SoarService {

	@Autowired
	SoarDao soardao;

	@Override
	public JSONArray getassethealth() {
		// TODO Auto-generated method stub
		return soardao.getassethealth();
	}

	@Override
	public String saveactionable(String action, String type, String clientip, String suspicious, String id,
			String indexname, String password, String rename) {
		String Response = "";
		try {

			ParamAgentCommunication agent = new ParamAgentCommunication();
			JSONObject obj = new JSONObject();

			obj.put("Action", action);
			obj.put("CLIENTIP", clientip);
			obj.put("TYPE", type);
			obj.put("SUSPICIOUS", suspicious);
			obj.put("ID", id);
			obj.put("IndexName", indexname);
			obj.put("Password", password);
			obj.put("rename", rename);

			JSONArray jsonArray = new JSONArray();
			jsonArray.put(obj);

			// responce = com.requestFor("ACTIONSENDER=" + array1.toString());
			Response = agent.setRequest("ACTIONSENDER=" + jsonArray.toString(), clientip);
			System.out.print("Response: " + Response);

		} catch (Exception e) {
			e.printStackTrace();
			Response = "error";
			// TODO: handle exception
		}
		return Response;
	}

	@Override
	public String requestInsertForAgent(String jsonString) {
		// TODO Auto-generated method stub
		return soardao.requestInsertForAgent(jsonString);
	}

	@Override
	public String sendRequestofServer(String requerdstr) {
		// TODO Auto-generated method stub
		return soardao.sendRequestofServer(requerdstr);
	}

	@Override
	public JSONArray showPlaybookInfo(String rulename) {
		// TODO Auto-generated method stub
		return soardao.showPlaybookInfo(rulename);
	}

	@Override
	public JSONArray getPlaybookResponseDropdown(String playbookName) {
		// TODO Auto-generated method stub
		return soardao.getPlaybookResponseDropdown(playbookName);
	}

	@Override
	public String sendRequestofRunTestPlaybook(String requerdstr) {
		// TODO Auto-generated method stub
		return soardao.sendRequestofRunTestPlaybook(requerdstr);
	}

	@Override
	public String getHashData(String hash) {

		return soardao.getHashData(hash);
	}

	@Override
	public JSONArray getHashBaseValue(String hash) {
		// TODO Auto-generated method stub
		return soardao.getHashBaseValue(hash);
	}

	@Override
	public String saveIntegrationData(String integrationName, String containment, String enrichment,
			String notification, String description, String version, String installation, String imagePath) {

		return soardao.saveIntegrationData(integrationName, containment, enrichment, notification, description, version,
				installation, imagePath);
	}

	@Override
	public String sendRequestofServer1(String requerdstr) {
		// TODO Auto-generated method stub
		return soardao.sendRequestofServer1(requerdstr);
	}

	@Override
	public String requestInsertForAgent1(String jsonString) {
		// TODO Auto-generated method stub
		return soardao.requestInsertForAgent1(jsonString);
	}
	
	

}
