package velox.co.in.siem.service;


import org.json.JSONArray;

public interface HealthDashboardService {
	public JSONArray getDestIpDetails();

	public JSONArray getModalDetails();

	public JSONArray getlcount();

	public JSONArray getOnClickInfoService(String type, String data);
}
