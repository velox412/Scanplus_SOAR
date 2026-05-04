package velox.co.in.siem.service;

import org.json.JSONArray;
import org.json.simple.JSONObject;

public interface DashboardService {
	public JSONArray geteventViewerData11(String ip);
	public JSONArray getunreadeventViewerData11(String ip);

	public JSONArray assetCount(String ip);

	public JSONArray chart(String ip);

	public JSONArray getAllDevicesService();

	public JSONArray getAlert();
	public JSONArray getAlertevents();
	

	public String updatealert(String id);

	public JSONArray getActiontaken(String ip);
	
	public String lastloginuser();
	
	public JSONArray getExecutedPlaybooksAndAction();
	

}
