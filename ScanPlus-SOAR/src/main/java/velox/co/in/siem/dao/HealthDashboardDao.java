package velox.co.in.siem.dao;

import org.json.JSONArray;

public interface HealthDashboardDao {
	public JSONArray getDestIpDetails();

	public JSONArray getModalDetails();

	public JSONArray getlcount();

	public JSONArray getOnClickInfoDao(String type, String data);
}