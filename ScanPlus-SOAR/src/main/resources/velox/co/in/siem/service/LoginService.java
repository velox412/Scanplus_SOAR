package velox.co.in.siem.service;

import java.util.HashMap;
import java.util.List;

import org.json.JSONArray;

public interface LoginService {

		public String getAuthentication(String username, String Password);

		public HashMap<String, String> getDeviceType();

		public HashMap<Integer, String> getSetparameter();
		
//		public HashMap<String, String> getDeviceTypeDaodata()
	
		//public JSONArray getIP();


}
