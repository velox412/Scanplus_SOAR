package velox.co.in.siem.service;

import org.json.JSONArray;

public interface AllMasterService {

	public String saveadIntegration(String username, String password, String hostname, String port, String domainname);
	public JSONArray adddetailsListing(String userlist);
	public String testadIntegration(String username, String password, String hostname, String domainname, String port);
	public String UpdateAdIntegration(String username, String password, String host, int port_no,
			String dName);
	
	public String DeleteList(String username);
	
	public String adintegtestlist(String username);
	public String FetchADusers(String username);
	
	public JSONArray getsyncloglisting(String userlist);
	
	
}
