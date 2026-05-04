package velox.co.in.siem.dao;

import java.util.Date;
import java.util.List;
import java.util.Map;

import org.json.JSONArray;
import org.json.JSONObject;

import velox.co.in.siem.model.AlertCreationDetails;
import velox.co.in.siem.model.CveDetails;
import velox.co.in.siem.model.Cve_vulnerabilities;
import velox.co.in.siem.model.IntelImportStatus;
import velox.co.in.siem.model.Iocs;
import velox.co.in.siem.model.NvdData;
import velox.co.in.siem.model.Shift;
import velox.co.in.siem.model.SocShift;
import velox.co.in.siem.model.ThreatApi;
import velox.co.in.siem.model.ThreatData;
import velox.co.in.siem.model.soar_playbook_task_assign_list;

public interface DashboardDao {

	public JSONArray geteventViewerData11(String ip, String parameter);

	public JSONArray assetCount(String ip);

	public JSONArray chart(String ip);

	public JSONArray getAllDevicesDao();

	public JSONArray getAlert();

	public JSONArray getAlertevents();

	public String updatealert(String id);

	public JSONArray getActiontaken(String ip);

	public JSONArray getunreadereventViewerData11(String ip);

	public JSONArray getUserView();

	public JSONArray lastloginuser();

	public JSONArray lastloginlist(String type);

	public JSONArray enabledisableuser();

	public JSONArray userpasschange();

	public JSONArray active_user();

	public JSONArray inactive_user();

	public JSONArray disableuser();

	public JSONArray createaduser();

	public JSONArray deladuser();

	public JSONArray unlockuser();

	public JSONArray getLockedUserDetails();

	public JSONArray rcaSourceIpList();

	public JSONArray rcaSourceIPView(String sip);

	public JSONArray getAllEventListing(String value, String ip);

	public JSONArray getType();

	public JSONArray getSourceIp();

	public JSONArray dashboardTitle(String ip);

	public JSONArray reportTitle(String FromDate, String toDate);

	public JSONArray downloadlog(String event_threat, String event_name, String ip);

	public JSONArray ADuserLock();

	public JSONArray ADuserUnLock();

	public JSONArray ADUserLogon();

	public JSONArray ADUserReset();

	public JSONArray ADUserStatus();

	public JSONArray ADuserStatusListing(String status);

	public JSONArray getEventPieChart(String parameter);

	public JSONArray getHostPieChart(String parameter);

	public JSONArray getSourceIpPieChart(String branch);

	public JSONArray getDestinationIpPieChart(String branch);

	public JSONArray GetPlaybook(String rule);

	public JSONArray ShowallPlaybooks();

	public JSONArray checkfortask(String session_username);

	public JSONArray showSelectedCasess(String case_name_data);

	public JSONArray SmartAction(String rule1, String sr_no);

	public String insertApprove(String threatt, String smartactionn, String username1, String sr_no);

	public JSONArray getlogtypes(String parser_name);

	public String SubmitLogData(String valkeyJsson, String count);

	public JSONArray mitrepichartip();

	public JSONArray offenseSummeryDetails(String rule, String parameter);

	public JSONArray mitrepichartDis();

	public JSONArray attckdispiechartData();

	public JSONArray PiechartCasedispri();

	public String downloadHTMLService(String htmlString, String name, String reportName);

	public JSONArray ShowUnparserList();

	public JSONArray ShowEditUnparserinfo(String i);

	public JSONArray CaseData();

//	public JSONArray EventCount();

	public String SAVE(String srno, String msg, String username);

	public JSONArray getdashboardparameter();

	public JSONArray NewSpanValuee();

	public JSONArray getEventPieChart2(String fromDate, String toDate, String device_ip);

	public JSONArray getSourceIpPieChart2(String fromDate, String toDate, String device_ip);

	public JSONArray getDestinationIpPieChart2(String fromDate, String toDate, String device_ip);

	public JSONArray showallplaybook1(String type);

	public JSONArray EventCount4(String parameter);

	public JSONArray Distinctsourceipdestip12(String parameter);

	public JSONArray showallcasess();

	public JSONArray getactionreportListing(String timerange, String formdate, String todate);

	public JSONArray getExecutedPlaybooksAndAction(String timerange);

	JSONArray executedActionListing(String action);

	public String insertAlertDetails(AlertCreationDetails details);

	JSONArray getIntegrationStatus();

	JSONArray getIntegrationHealth();

	JSONArray getIntegrationLogs();

	JSONArray getIntegrationUsage();

	JSONArray getIntegrationStatusListing();

	public JSONArray getEditPlaybook(String srno);

	public JSONArray statusListingdata(String status);

	public JSONArray integrationListingdata(String status);

	public JSONArray showallplaybook123();

	public JSONArray showactionrule(String tag);

	public JSONArray showactionrule2();

	public JSONObject rulechar();

	public String saveactionable(JSONArray logSource);

	public String insertDatatoCurrentTaskStatus(String ipaddress, String action, String typerules, JSONArray reuestJson,
			int requestCount, String type, String requestID, String indexId, String suspicious, String password,
			String actionType, String timestamp, String severity);

	public JSONArray configured(String methodName);

	public JSONArray medium(String severity);

	public JSONArray showallrule(String severitytag);

	public JSONArray slpreport123(String formdate, String todate, String actiontype, String severity);

	public String taskStatus(String sr_no, String updateStatus);

	public JSONArray getseveritydata();

	public JSONArray getTaskTable(String timerange, String session_username);

	public JSONArray getPieChartData(String session_username);

	public JSONArray vulnerability();

	public JSONArray getAssignstatus(String session_username);

	public String deleteassignedtask(String id);

	public String updatePlaybookNode(String SR_NO, String assign_to, String assign_date, String status,
			String playbook_type, String casename);

	public JSONArray getPlaybookActiveGraph();

	public JSONArray completeBar(String status, String session_username);

	public JSONArray enableDisableDetails(String Status, String username);

	public JSONArray getInstanceCount();

	public JSONArray notificationCount(String session_username);

	public JSONArray IPaddressTables(String ipadd);

	public JSONArray severityTable(String sevid);

	void save(Shift shift);

	public JSONArray getEmployeeShiftDetails();

	public JSONArray vulnerabilitytabledata(int page);

	public JSONArray getosinttabledata(int page);

	boolean existsByIocValue(String iocValue);

	void saveIoc(Iocs ioc);

	Date getLatestCreatedAt();

	public Date getLatestCreatedAtCVE();

	public void saveCve(CveDetails cve);

	public void saveCve(Cve_vulnerabilities cve);

	public JSONArray getloginoditlist(String timerange, String formdate, String todate);

	public String saveOrUpdatePeriodicReport(String reportName, String reportType, String scheduleTime, String  scheduleDays,
			String recipientName, String recipientEmail);

	public JSONArray getPeriodicReports();

	public String deleteReport(int id);

	public JSONArray getPeriodicReportById(String id);

	public boolean updateReportStatus(int reportId, String status);

	public JSONArray getVTResponseByIP(String ip);

	void saveApi(ThreatApi api);

	List<ThreatApi> getAllApis();

	ThreatApi getApiById(int id);

	void clearThreatData();

	void saveThreatData(List<ThreatData> list);

	List<ThreatData> getThreatData();

	void clearNvdData();

	void saveNvdData(List<NvdData> list);

	List<NvdData> getNvdData();

	public List<ThreatData> getThreatDataPage(int page, int size);

	public List<NvdData> getNvdDataPage(int page, int size);

	public long getThreatDataCount();

	public long getNvdDataCount();

	List<ThreatData> searchThreatFoxByIOC(String query);

	List<ThreatData> searchThreatFoxByIocType(String iocType, String query);

	List<NvdData> searchNvdByQuery(String query);

	List<NvdData> searchNvdByCveId(String cveId);

	List<NvdData> searchNvdBySeverity(String severity);

	// system monitor
	public JSONArray getSystemHealth();

	public JSONArray getSystemHealthdisk();

	public JSONArray getDefenderFirewallStatus();

	public JSONArray getOSInfo();

	public List<Map<String, Object>> fetchReportData(String string, List<String> dbCols);
    /**
     * Get all shifts ordered by date and time
     */
    List<SocShift> getAllShifts();
    
    /**
     * Get shift by ID
     */
    SocShift getShiftById(Long id);
    
    /**
     * Save new shift to database
     */
    SocShift saveShift(SocShift shift);
    
    /**
     * Update existing shift in database
     */
    SocShift updateShift(SocShift shift);
    
    /**
     * Delete shift by ID
     */
    boolean deleteShift(Long id);

    void saveSOC(SocShift socShift);

	public List<SocShift> getShiftsByEmployee(String analystName);

	public List<soar_playbook_task_assign_list> getAllTaskAssignments();

	public List<soar_playbook_task_assign_list> getTasksByAnalyst(String analystName);
	
	//new periodic changes
	public String savePeriodicReport(String reportName, String reportType, String scheduleTime,
			String scheduleDays, String recipientName, String recipientEmail);

	public String updatePeriodicReport(int parseInt, String reportName, String reportType, String scheduleTime,
			String scheduleDays, String recipientName, String recipientEmail);

	public JSONArray getIntelFeeds();
	
	public IntelImportStatus getImportStatus(String fileName, String source);

	public boolean upsertIntelFeed(Map<String, Object> record);

	public void saveImportHistory(String fileName, String source, String format, int size, int inserted,
			int skipped);

	public boolean upsertIntelFeedStix(Map<String, Object> intel);

	public JSONArray getStixdata();



}
