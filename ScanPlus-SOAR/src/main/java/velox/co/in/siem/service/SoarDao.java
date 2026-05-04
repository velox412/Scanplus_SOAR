package velox.co.in.siem.service;

import org.json.JSONArray;
import org.springframework.web.multipart.MultipartFile;

public interface SoarDao {

	JSONArray getassethealth();
	
	String getRequestID();
	
	String requestInsertForAgent(String jsonString);
	
	String sendRequestofServer(String requerdstr);
	
	JSONArray showPlaybookInfo(String rulename);
	
	public JSONArray getPlaybookResponseDropdown(String playbookName);
	
	String sendRequestofRunTestPlaybook(String requerdstr);
	
	public String getHashData(String hash);
	
	public JSONArray getHashBaseValue(String hash);
	
	String saveIntegrationData(String integrationName, String containment, String enrichment, String notification,
			String description, String version, String installation, String imagePath);

	String sendRequestofServer1(String requerdstr);

	String requestInsertForAgent1(String jsonString);
	
	

}
