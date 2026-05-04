package velox.co.in.siem.service;

import java.util.Date;
import java.util.List;
import java.util.Map;

import org.json.JSONArray;
import org.json.simple.JSONObject;
import org.springframework.web.multipart.MultipartFile;

import velox.co.in.siem.model.ImportResultSTIX;
import velox.co.in.siem.model.ImportResult;
import velox.co.in.siem.model.NvdData;
import velox.co.in.siem.model.SocShift;
import velox.co.in.siem.model.ThreatApi;
import velox.co.in.siem.model.ThreatData;
import velox.co.in.siem.model.WorkFlow;

public interface DashboardService {
	public JSONArray geteventViewerData11(String ip, String parameter);

	public JSONArray getunreadeventViewerData11(String ip);

	public JSONArray assetCount(String ip);

	public JSONArray chart(String ip);

	public JSONArray getAllDevicesService();

	public JSONArray getAlert();

	public JSONArray getAlertevents();

	public JSONArray getactionreportListing(String timerange, String formdate, String todate);

	public String updatealert(String id);

	public JSONArray getActiontaken(String ip);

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

	public JSONArray dashboardTitle(String ip);

	public JSONArray reportTitle(String fromDate, String toDate);

	JSONArray getExecutedPlaybooksAndAction(String timerange);

	public JSONArray executedActionListing(String action);

	public String insertAlertDetails(String status, String incidentType, String severityOrpriority1,
			String detectionMethod, String inicidentOccured, String severityOrpriority2, String assignedUser,
			String assignedGroup, String summary);

	JSONArray getIntegrationStatus();

	JSONArray getIntegrationHealth();

	JSONArray getIntegrationLogs();

	JSONArray getIntegrationUsage();

	JSONArray getIntegrationStatusListing();

	public JSONArray getEditPlaybook(String srno);

	public JSONArray statusListingdata(String status);

	public JSONArray integrationListingdata(String status);

	public JSONArray configured(String methodName);

	public JSONArray medium(String severity);

	public JSONArray slpreport123(String formdate, String todate, String actiontype, String severity);

	public String taskStatus(String sr_no, String updateStatus);

	public JSONArray completeBar(String Status, String session_username);

	public JSONArray enableDisableDetails(String Status, String username);

	public JSONArray getInstanceCount();

	String processShiftFile(MultipartFile file);

	public JSONArray getEmployeeShiftDetails();

	void fetchAndStoreFromThreatFox();

	Date getLatestCreatedAt();

	public void fetchAndStoreFromnvd();

	public JSONArray getloginoditlist(String timerange, String formdate, String todate);

	// periodic reporting
//	public String saveOrUpdatePeriodicReport(String reportName, String reportType, String scheduleTime, String  scheduleDays, 
//			String recipientName, String recipientEmail);

	public JSONArray getPeriodicReports();

	public String deleteReport(int id);

	public JSONArray getPeriodicReportById(String id);

	public boolean updateReportStatus(int reportId, String status);

	public JSONArray getVTResponseByIP(String ip);

	void saveApi(ThreatApi api);

	List<ThreatApi> getAllApis();

	ThreatApi getApiById(int id);

	void fetchAllThreatFoxData(String baseUrl, String apiKey, ThreatApi apiConfig);

	void fetchAllNvdData(String baseUrl, String apiKey, ThreatApi apiConfig);

	List<ThreatData> getThreatDataPage(int page, int size);

	List<NvdData> getNvdDataPage(int page, int size);

	long getThreatDataCount();

	long getNvdDataCount();

	List<ThreatData> getThreatDataFromDB();

	List<NvdData> getNvdDataFromDB();

	public List<?> searchThreatFoxGlobalDirectly(String query, ThreatApi api);

	public List<?> searchNvdGlobalDirectly(String query, ThreatApi api);

	public List<?> searchThreatFoxLocal(String query);

	public List<?> searchNvdLocal(String query);

	// system monitor
	public JSONArray getSystemHealth();

	public JSONArray getSystemHealthdisk();

	public JSONArray getDefenderFirewallStatus();

	public JSONArray getOSInfo();

	// Multi-part report
	public List<Map<String, Object>> fetchActionReport(List<String> uiColumns);

	public List<Map<String, Object>> fetchSlaReport(List<String> uiColumns);

	public List<Map<String, Object>> fetchPeriodicReport(List<String> uiColumns);
	
	
	
	
	//SOC
	/**
     * Get all shifts
     */
    List<SocShift> getAllShifts();
    
    /**
     * Get shift by ID
     */
    SocShift getShiftById(Long id);
    
    /**
     * Save new shift
     */
    SocShift saveShift(SocShift shift);
    
    /**
     * Update existing shift
     */
    SocShift updateShift(SocShift shift);
    
    /**
     * Delete shift by ID
     */
    boolean deleteShift(Long id);
    
    /**
     * Get analysts roster (grouped by employee)
     */
    List<Map<String, Object>> getAnalystsRoster();
    
    /**
     * Get dashboard statistics
     */
    Map<String, Object> getStatistics();

	public String processSOCShiftFile(MultipartFile file);

	public Map<String, Object> getAnalystPerformance(String analystName);

	public List<Map<String, Object>> getAnalystsRosterFromTasks();

	public String saveOrUpdatePeriodicReport(String id, String reportName, String reportType, String scheduleTime,
			String scheduleDays, String recipientName, String recipientEmail);



	public JSONArray getIntelFeeds();

	public ImportResult importIntelFeed(MultipartFile file, String format, String source) throws Exception;

	public JSONArray getStixdata();

	public ImportResultSTIX importFeed(String taxiiUrl, String authType, String apiKey, String username) throws Exception;
	
}
