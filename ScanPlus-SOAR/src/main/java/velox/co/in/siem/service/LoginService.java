package velox.co.in.siem.service;

import java.util.HashMap;
import java.util.List;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpServletRequest;
import org.json.JSONArray;

public interface LoginService {

	public String getAuthentication(String username, String Password);

	public HashMap<String, String> getDeviceType();

	public HashMap<Integer, String> getSetparameter();

//	public String getlogout(String username);
	public String getlogout(String username, HttpServletRequest request);
	
	public HashMap<Integer, String> getl_level();

	public String getParameterByUsername(String user);

	public JSONArray managescope(String session_username);

	public HashMap<String, String> getDeviceTypeDaodata();

	// public JSONArray getIP();
	public String saveLoginAudit(String username, String status, HttpServletRequest request);
	public String getAuthentication(String username, String password, String activitydash1);

}
