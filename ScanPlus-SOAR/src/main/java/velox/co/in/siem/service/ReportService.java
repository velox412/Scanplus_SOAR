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

	JSONArray getActionName(String eventName1);

	JSONArray actiontakenreportList(String fromDate, String toDate, String BranchName, String DeviceIP);

	JSONArray applyGetIpAddresses(String branch, String ip);

	String GetIpToRunPolicy(String atmid);

	String applyApplicationPolicy(String ipaddress);

	JSONArray misreportList(String fromDate, String toDate, String branchName, String deviceIP);

	JSONArray MitreList(String fromDate, String toDate, String branchName, String deviceIP, String subtypeName);

	JSONArray getType();

	JSONArray viewSubtype(String typeNameName1);

	JSONArray UserAuthenticationList(String fromDate, String toDate, String typeName, String subtype);

	JSONArray AnomalyList(String fromDate, String toDate, String branchName, String deviceIP);

	JSONArray NetworkList(String fromDate, String toDate, String branchName, String deviceIP);

	JSONArray ActiveDirList(String fromDate, String toDate, String branchName, String deviceIP);

	JSONArray getBranchName(String branchName1);

	JSONArray RemediationList(String fromDate, String toDate, String branchName, String deviceIP);

	JSONArray ShareFileList(String fromDate, String toDate, String branchName, String deviceIP);

	JSONArray getDNSip();

	JSONArray DNSReportList(String fromDate, String toDate, String deviceIP, String subtypeName);

	JSONArray getcomplianceIP();

	JSONArray ComplianceReportList(String fromDate, String toDate, String deviceIP, String typeName);

	JSONArray ThreatCorrList(String fromDate, String toDate, String deviceIP);

	JSONArray getAllDeviceIp();

	JSONArray ActiveDirectoryList(String fromDate, String toDate, String deviceIP);

	JSONArray UserEventReportList(String fromDate, String toDate, String userName, String deviceIP);

	JSONArray EventLogReport(String user_name, String event_name);

	JSONArray getIpEvents();

	JSONArray EvetsAlllisting(String fromDate, String toDate, String UserName,String DeviceIP);

	JSONArray EvetsAssignlisting(String ip);

	JSONArray Showallip();

	JSONArray geteventsoccuredcount(String fromDate, String toDate, String device_ip);

	JSONArray SharefileListing777(String lastsevendays);

	String getBranch_createuser();

	JSONArray areachart(String parameter);

	JSONArray getBranchinNode();



	

	

}
