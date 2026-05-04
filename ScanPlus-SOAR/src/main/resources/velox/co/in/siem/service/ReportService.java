package velox.co.in.siem.service;

import org.json.JSONArray;

public interface ReportService {

	JSONArray getbranch();

	JSONArray getDevicePCName(String branchName1);

	JSONArray logreportList(String FromDate, String ToDate, String BranchName, String DeviceIP);

	JSONArray policyreportList(String fromDate, String toDate, String branchName, String deviceIP, String policyName);

	JSONArray severityreportList(String fromDate, String toDate, String branchName, String deviceIP,
			String severityName);
	JSONArray getuser();
	JSONArray getevents();
	JSONArray useractivityreportList(String fromDate, String toDate, String userName, String action);
	JSONArray areachart();
	JSONArray getActionName(String eventName1);

	JSONArray actiontakenreportList(String fromDate, String toDate, String BranchName, String DeviceIP);

}
