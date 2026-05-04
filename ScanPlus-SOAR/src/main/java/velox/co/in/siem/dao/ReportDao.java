package velox.co.in.siem.dao;

import org.json.JSONArray;

public interface ReportDao {
	JSONArray getbranch();

	JSONArray getDevicePCName(String branchName1);

	JSONArray logreportList(String FromDate, String ToDate, String BranchName, String DeviceIP);

	JSONArray policyreportList(String fromDate, String toDate, String branchName, String deviceIP, String policyName);

	JSONArray severityreportList(String fromDate, String toDate, String branchName, String deviceIP,
			String severityName);

	JSONArray getuser();

	JSONArray getviewevents();

	JSONArray useractivityreportList(String fromDate, String toDate, String userName, String action);

	JSONArray getActionName(String eventName1);

	JSONArray actiontakenreportListDao(String fromDate, String toDate, String BranchName, String DeviceIP);

	JSONArray applyGetIpAddressesDao(String branch, String ip);

	String GetIpToRunPolicyDao(String atmid);

	JSONArray misreportList(String fromDate, String toDate, String branchName, String deviceIP);

	JSONArray MitreList(String fromDate, String toDate, String branchName, String deviceIP, String subtype);

	JSONArray getType();

	JSONArray viewSubtype(String typeNameName1);

	JSONArray UserAuthenticationList(String fromDate, String toDate, String typeName, String subtype);

	JSONArray AnomalyList(String fromDate, String toDate, String branchName, String deviceIP);

	JSONArray NetworkList(String fromDate, String toDate, String branchName, String deviceIP);

	JSONArray ActiveDirList(String fromDate, String toDate, String branchName, String deviceIP);

	JSONArray getBranchName(String branchName1);

	JSONArray RemediationList(String fromDate, String toDate, String branchName, String deviceIP);

	JSONArray ShareFileList(String fromDate, String toDate, String branchName, String deviceIP);

	JSONArray maliciousNetworkListing(String fromDate, String toDate, String branchName, String deviceIP);

	JSONArray fileDeletionListing(String fromDate, String toDate, String branchName, String deviceIP);

	JSONArray getTopShareFile(String fromDate, String toDate);

	JSONArray MaliciousNetworkChart(String fromDate, String toDate, String deviceIP);

	JSONArray getNatworkGhraph(String fromDate, String toDate, String deviceIP);

	JSONArray MaliciousNetworkDestIPChart(String fromDate, String toDate, String deviceIP);

	JSONArray NetworkFileShareChart(String fromDate, String toDate, String deviceIP);

	JSONArray NetworkShareFileTypeChart(String fromDate, String toDate, String deviceIP);

	JSONArray NetworkFileShareBarGhraph(String fromDate, String toDate, String deviceIP);

	JSONArray SharedFileChart(String fromDate, String toDate, String deviceIP);

	JSONArray getDNSip();

	JSONArray DNSReportList(String fromDate, String toDate, String deviceIP, String subtypeName);

	JSONArray getcomplianceIP();

	JSONArray ComplianceReportList(String fromDate, String toDate, String deviceIP, String typeName);

	JSONArray ThreatCorrList(String fromDate, String toDate, String deviceIP);

	JSONArray getAllDeviceIp();

	JSONArray ThreatcorrChart(String fromDate, String toDate, String deviceIP);

	JSONArray ThreatCorreDestIPChart(String fromDate, String toDate, String deviceIP);

	JSONArray getThreatcorrGhraph(String fromDate, String toDate, String deviceIP);

	JSONArray ActivDirectoryChart(String fromDate, String toDate, String deviceIP);

	JSONArray ActiveDirectSouIPChart(String fromDate, String toDate, String deviceIP);

	JSONArray ActiveDirectoryGhraph(String fromDate, String toDate, String deviceIP);

	JSONArray ActiveDirectoryList(String fromDate, String toDate, String deviceIP);

	JSONArray getUser();

	JSONArray getDeviceip();

	JSONArray UserEventReportList(String fromDate, String toDate, String userName, String deviceIP);

	

	JSONArray EventLogReport(String user_name, String event_name);

	

	JSONArray getUserEventOnEvent();

	
	JSONArray getEventForUser(String user_name);

	JSONArray getIpEvents();

	JSONArray EvetsAlllisting(String fromDate, String toDate, String UserName, String DeviceIP);

	JSONArray EvetsAssignlisting(String ip);

	JSONArray getDeviceIp1();

	JSONArray getUser1();

	JSONArray Showallip();

	
	JSONArray geteventsoccuredcount(String fromDate, String toDate, String device_ip);

	JSONArray SharefileListing777(String lastsevendays);

	JSONArray NetworkfileshareChart777(String lastsevendays);

	JSONArray NetworkSharefileTypechart777(String lastsevendays);

	String getBranch_createuser();

	JSONArray areachart(String parameter);

	JSONArray getBranchinNode();

}
