package velox.co.in.siem.dao;

import java.util.HashMap;
import java.util.List;

import org.json.JSONArray;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpServletRequest;
public interface LoginDao {

	public String getAuthentication(String username, String Password);

	// public JSONArray getIP();
	public HashMap<String, String> getDeviceTypeDao();

	public HashMap<Integer, String> getsetparameterDao();

//	public String getlogout(String username);
	public String getlogout(String username, HttpServletRequest request);
	public HashMap<Integer, String> getl_level();

	public String getParameterByUsername(String user);

	public JSONArray getmanagescop(String session_username);

	public HashMap<String, String> getDeviceTypeDaodata();

	public String saveLoginAudit(String username, String status, HttpServletRequest request);
	
	public String getADVerified(String username);

}
