package velox.co.in.siem.dao;

import javax.servlet.http.HttpSession;

import org.json.JSONArray;

public interface DashboardDevieDao {
	public JSONArray getDevice1(HttpSession session); 
}
