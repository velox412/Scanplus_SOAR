package velox.co.in.siem.service;

import org.json.JSONArray;

public interface DeviceTypeDashboardService {


	JSONArray getDeviceTypecount();

	JSONArray getDevicetypeDetails();

	JSONArray getDevicetypeeventDetails();

	JSONArray getOnClickInfodeviceService(String type, String data);

}
