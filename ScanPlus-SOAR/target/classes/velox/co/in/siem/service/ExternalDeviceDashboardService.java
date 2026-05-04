package velox.co.in.siem.service;

import org.json.JSONArray;

public interface ExternalDeviceDashboardService {

	JSONArray getExternaldeviceDetails();

	JSONArray getexternaldevicecount();

	JSONArray getOnClickInfoexternaldeviceService(String type, String data);

}
