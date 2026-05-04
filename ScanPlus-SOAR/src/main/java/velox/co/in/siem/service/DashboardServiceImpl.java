package velox.co.in.siem.service;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.text.SimpleDateFormat;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Random;
import java.util.Set;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.stream.Collectors;

import org.apache.http.ParseException;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.text.PDFTextStripper;
import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.CellType;
import org.apache.poi.ss.usermodel.DateUtil;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.ss.usermodel.WorkbookFactory;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.json.JSONArray;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import velox.co.in.siem.dao.DashboardDao;
import velox.co.in.siem.model.AlertCreationDetails;
import velox.co.in.siem.model.Cve_vulnerabilities;
import velox.co.in.siem.model.ImportResult;
import velox.co.in.siem.model.ImportResultSTIX;
import velox.co.in.siem.model.IntelImportStatus;
import velox.co.in.siem.model.Iocs;
import velox.co.in.siem.model.NvdData;
import velox.co.in.siem.model.Shift;
import velox.co.in.siem.model.SocShift;
import velox.co.in.siem.model.ThreatApi;
import velox.co.in.siem.model.ThreatData;
import velox.co.in.siem.model.soar_playbook_task_assign_list;
import velox.co.in.siem.util.AlienVaultStixUtil;
import velox.co.in.siem.util.ThreatFoxStixUtil;
import velox.co.in.siem.util.UnifiedCsvIntelParser;
import velox.co.in.siem.util.UnifiedJsonIntelParser;
import velox.co.in.siem.util.UnifiedXmlIntelParser;

@Service("DashboardService")
@Transactional
public class DashboardServiceImpl implements DashboardService {
	@Autowired
	private SessionFactory sessionFactory;
	@Autowired
	DashboardDao dashboard_dao;

	@Override
	public JSONArray geteventViewerData11(String ip, String parameter) {

		return dashboard_dao.geteventViewerData11(ip, parameter);
	}

	public JSONArray getunreadeventViewerData11(String ip) {

		return dashboard_dao.getunreadereventViewerData11(ip);
	}

	public JSONArray assetCount(String ip) {
		return dashboard_dao.assetCount(ip);
	}

	public JSONArray chart(String ip) {
		return dashboard_dao.chart(ip);
	}

	@Override
	public JSONArray getAllDevicesService() {
		// TODO Auto-generated method stub
		return dashboard_dao.getAllDevicesDao();
	}

	@Override
	public JSONArray getAlert() {
		// TODO Auto-generated method stub
		return dashboard_dao.getAlert();
	}

	@Override
	public String updatealert(String id) {
		// TODO Auto-generated method stub
		return dashboard_dao.updatealert(id);
	}

	@Override
	public JSONArray getActiontaken(String ip) {
		// TODO Auto-generated method stub
		return dashboard_dao.getActiontaken(ip);
	}

	@Override
	public JSONArray getAlertevents() {
		// TODO Auto-generated method stub
		return dashboard_dao.getAlertevents();
	}

	@Override
	public JSONArray lastloginuser() {
		// TODO Auto-generated method stub
		return dashboard_dao.lastloginuser();
	}

	@Override
	public JSONArray lastloginlist(String type) {
		// TODO Auto-generated method stub
		return dashboard_dao.lastloginlist(type);
	}

	@Override
	public JSONArray enabledisableuser() {
		// TODO Auto-generated method stub
		return dashboard_dao.enabledisableuser();
	}

	@Override
	public JSONArray userpasschange() {
		// TODO Auto-generated method stub
		return dashboard_dao.userpasschange();
	}

	@Override
	public JSONArray getUserView() {
		// TODO Auto-generated method stub
		return dashboard_dao.getUserView();
	}

	@Override
	public JSONArray active_user() {
		// TODO Auto-generated method stub
		return dashboard_dao.active_user();
	}

	@Override
	public JSONArray inactive_user() {
		// TODO Auto-generated method stub
		return dashboard_dao.inactive_user();
	}

	@Override
	public JSONArray disableuser() {
		// TODO Auto-generated method stub
		return dashboard_dao.disableuser();
	}

	@Override
	public JSONArray createaduser() {
		// TODO Auto-generated method stub
		return dashboard_dao.createaduser();
	}

	@Override
	public JSONArray deladuser() {
		// TODO Auto-generated method stub
		return dashboard_dao.deladuser();
	}

	@Override
	public JSONArray unlockuser() {
		// TODO Auto-generated method stub
		return dashboard_dao.unlockuser();
	}

	@Override
	public JSONArray dashboardTitle(String ip) {
		// TODO Auto-generated method stub
		return dashboard_dao.dashboardTitle(ip);
	}

	@Override
	public JSONArray reportTitle(String FromDate, String ToDate) {
		// TODO Auto-generated method stub
		return dashboard_dao.reportTitle(FromDate, ToDate);
	}

	@Override
	public JSONArray getactionreportListing(String timerange, String formdate, String todate) {
		// TODO Auto-generated method stub
		return dashboard_dao.getactionreportListing(timerange, formdate, todate);
	}

	@Override
	public JSONArray getExecutedPlaybooksAndAction(String timerange) {

		return dashboard_dao.getExecutedPlaybooksAndAction(timerange);
	}

	@Override
	public JSONArray executedActionListing(String action) {

		return dashboard_dao.executedActionListing(action);
	}

	@Override
	public String insertAlertDetails(String status, String incidentType, String severityOrpriority1,
			String detectionMethod, String incidentOccured, String severityOrpriority2, String assignedUser,
			String assignedGroup, String summary) {
		// TODO Auto-generated method stub
		System.out.println("Enter status" + status + "Enter incidentType" + incidentType
				+ "Enter Your severityOrpriority1" + severityOrpriority1 + "User detectionMethod" + detectionMethod
				+ "Enter Your incidentOccured" + incidentOccured + "Enter Your severityOrpriority2"
				+ severityOrpriority2 + "Enter Your assignedUser" + assignedUser + "Enter Your assignedGroup"
				+ assignedGroup + "Enter Your summary" + summary);
		AlertCreationDetails details = new AlertCreationDetails();
		details.setStatus(status);
		details.setIncidentType(incidentType);
		details.setIncidentDetails_SeverityOrPriority(severityOrpriority1);
		details.setDetectionMethod(detectionMethod);
		details.setIncidentOccured(incidentOccured);
		details.setTimeLine_SeverityOrPriority(severityOrpriority2);
		details.setAssignedUser(assignedUser);
		details.setAssignedGroup(assignedGroup);

		details.setSummary(summary);

		return dashboard_dao.insertAlertDetails(details);

	}

	@Override
	public JSONArray getIntegrationStatus() {
		// TODO Auto-generated method stub
		return dashboard_dao.getIntegrationStatus();
	}

	@Override
	public JSONArray getIntegrationHealth() {
		// TODO Auto-generated method stub
		return dashboard_dao.getIntegrationHealth();
	}

	@Override
	public JSONArray getIntegrationLogs() {
		// TODO Auto-generated method stub
		return dashboard_dao.getIntegrationLogs();
	}

	@Override
	public JSONArray getIntegrationUsage() {
		// TODO Auto-generated method stub
		return dashboard_dao.getIntegrationUsage();
	}

	@Override
	public JSONArray getIntegrationStatusListing() {
		// TODO Auto-generated method stub
		return dashboard_dao.getIntegrationStatusListing();
	}

	@Override
	public JSONArray getEditPlaybook(String srno) {
		// TODO Auto-generated method stub
		return dashboard_dao.getEditPlaybook(srno);
	}

	@Override
	public JSONArray statusListingdata(String status) {
		// TODO Auto-generated method stub
		return dashboard_dao.statusListingdata(status);
	}

	@Override
	public JSONArray integrationListingdata(String status) {
		// TODO Auto-generated method stub
		return dashboard_dao.integrationListingdata(status);
	}

	@Override
	public JSONArray configured(String methodName) {
		// TODO Auto-generated method stub
		return dashboard_dao.configured(methodName);
	}

	@Override
	public JSONArray medium(String severity) {
		// TODO Auto-generated method stub
		return dashboard_dao.medium(severity);
	}

	@Override
	public JSONArray slpreport123(String formdate, String todate, String actiontype, String severity) {
		// TODO Auto-generated method stub
		return dashboard_dao.slpreport123(formdate, todate, actiontype, severity);
	}

	@Override
	public String taskStatus(String sr_no, String updateStatus) {
		// TODO Auto-generated method stub
		return dashboard_dao.taskStatus(sr_no, updateStatus);
	}

	public JSONArray completeBar(String Status, String session_username) {
		// TODO Auto-generated method stub
		return dashboard_dao.completeBar(Status, session_username);
	}

	public JSONArray enableDisableDetails(String Status, String username) {
		return dashboard_dao.enableDisableDetails(Status, username);
	}

	public JSONArray getInstanceCount() {
		return dashboard_dao.getInstanceCount();
	}

//// shiftttt

	@Override
	@Transactional
	public String processShiftFile(MultipartFile file) {

		try {
			String filename = file.getOriginalFilename();
			if (filename == null || file.isEmpty()) {
				return "Invalid or empty file.";
			}

			InputStream inputStream = file.getInputStream();

			if (filename.endsWith(".xlsx") || filename.endsWith(".xls")) {
				return processExcel(inputStream);
			} else if (filename.endsWith(".pdf")) {
				return processPdf(inputStream);
			} else {
				return "Unsupported file format. Please upload .xlsx or .pdf";
			}
		} catch (Exception e) {
			e.printStackTrace();
			return "Error processing file: " + e.getMessage();
		}
	}

	@Transactional
	public String processExcel(InputStream inputStream) throws Exception {
		System.out.println(">>> Processing in Service <<<");
		Workbook workbook = new XSSFWorkbook(inputStream);
		Sheet sheet = workbook.getSheetAt(0);
		List<Shift> shifts = new ArrayList<>();

		for (int i = 1; i <= sheet.getLastRowNum(); i++) {
			Row row = sheet.getRow(i);
			if (row == null)
				continue;

			Shift shift = new Shift();

			shift.setEmployeeName(getStringCellValue(row.getCell(0)));

			if (row.getCell(1) != null && row.getCell(1).getCellType() == CellType.NUMERIC) {
				shift.setShiftDate(row.getCell(1).getDateCellValue());
			}

			shift.setShiftType(getStringCellValue(row.getCell(2)));
			shift.setShiftTime(getStringCellValue(row.getCell(3)));

			shift.setShiftStartTime(getStringCellValue(row.getCell(4)));
			shift.setShiftEndTime(getStringCellValue(row.getCell(5)));

			dashboard_dao.save(shift);
			shifts.add(shift);
		}

		workbook.close();
		return "Successfully uploaded " + shifts.size() + " shifts.";
	}

	private String getStringCellValue(Cell cell) {
		if (cell == null)
			return "";
		switch (cell.getCellType()) {
		case STRING:
			return cell.getStringCellValue().trim();
		case NUMERIC:
			if (DateUtil.isCellDateFormatted(cell)) {
				return new SimpleDateFormat("yyyy-MM-dd").format(cell.getDateCellValue());
			} else {
				return String.valueOf(cell.getNumericCellValue());
			}
		default:
			return "";
		}
	}

	@Transactional
	private String processPdf(InputStream inputStream) {
		List<Shift> shifts = new ArrayList<>();

		Pattern pattern = Pattern.compile(
				"^(.+?)\\s+(\\d{2}-\\d{2}-\\d{4})\\s+(Morning|Evening|Night)\\s+([\\d:]+)[–-]([\\d:]+)\\s+(\\d{1,2}:\\d{2})$");

		try (PDDocument document = PDDocument.load(inputStream, (String) null)) {

			if (document.isEncrypted()) {
				System.out.println("PDF is encrypted and cannot be processed.");
				return "Encrypted PDFs are not supported.";
			}

			PDFTextStripper pdfStripper = new PDFTextStripper();
			String text = pdfStripper.getText(document);

			System.out.println("===== Extracted Text From PDF =====");
			System.out.println(text);
			System.out.println("===================================");

			String[] lines = text.split("\\r?\\n");

			for (String line : lines) {
				if (line.trim().isEmpty())
					continue;

				System.out.println("Raw line: '" + line + "'");

				Matcher matcher = pattern.matcher(line.trim());

				if (!matcher.matches()) {
					System.out.println("Skipping unmatched line: " + line);
					continue;
				}

				try {
					String name = matcher.group(1).trim();
					String dateStr = matcher.group(2).trim();
					String shiftType = matcher.group(3).trim();
					String shiftStart = matcher.group(4).trim();
					String shiftEnd = matcher.group(5).trim();
					String endTime = matcher.group(6).trim();

					Date shiftDate = new SimpleDateFormat("dd-MM-yyyy").parse(dateStr);

					Shift shift = new Shift();
					shift.setEmployeeName(name);
					shift.setShiftDate(shiftDate);
					shift.setShiftType(shiftType);
					shift.setShiftTime(shiftStart + "–" + shiftEnd);
					shift.setShiftStartTime(shiftStart);
					shift.setShiftEndTime(shiftEnd);

					dashboard_dao.save(shift);
					shifts.add(shift);
					System.out.println("Shift saved: " + name);

				} catch (Exception e) {
					System.out.println("Error parsing or saving line: " + line);
					e.printStackTrace();
				}
			}

			return "Successfully uploaded " + shifts.size() + " shifts from PDF.";

		} catch (Exception e) {
			System.out.println("Error reading PDF:");
			e.printStackTrace();
			return "Error processing PDF: " + e.getMessage();
		}
	}

	@Transactional
	public JSONArray getEmployeeShiftDetails() {
		return dashboard_dao.getEmployeeShiftDetails();
	}

	@Override
	@Transactional
	public void fetchAndStoreFromThreatFox() {

		String apiUrl = "https://threatfox-api.abuse.ch/api/v1/";
		String authKey = "ae781c181d1258830a908229bdcabb1896b95fcd14a4e2e3";

		try {
			URL url = new URL(apiUrl);
			HttpURLConnection conn = (HttpURLConnection) url.openConnection();

			conn.setRequestMethod("POST");
			conn.setRequestProperty("Content-Type", "application/json; utf-8");
			conn.setRequestProperty("Accept", "application/json");
			conn.setRequestProperty("Auth-Key", authKey);
			conn.setDoOutput(true);

			String jsonRequest = "{ \"query\": \"get_iocs\" }";

			try (OutputStream os = conn.getOutputStream()) {
				byte[] input = jsonRequest.getBytes("utf-8");
				os.write(input, 0, input.length);
			}

			int status = conn.getResponseCode();
			if (status != 200) {
				System.out.println("Error: HTTP status " + status);
				return;
			}

			StringBuilder response = new StringBuilder();
			try (BufferedReader br = new BufferedReader(new InputStreamReader(conn.getInputStream(), "utf-8"))) {
				String line;
				while ((line = br.readLine()) != null) {
					response.append(line.trim());
				}
			}

			JSONObject jsonResponse = new JSONObject(response.toString());
			if (!"ok".equalsIgnoreCase(jsonResponse.optString("query_status", ""))) {
				System.out.println("ThreatFox API query failed.");
				return;
			}

			JSONArray dataArray = jsonResponse.getJSONArray("data");

			// ✅ Sort JSON array by last_seen DESC (latest first)
			List<JSONObject> jsonList = new ArrayList<>();
			for (int i = 0; i < dataArray.length(); i++) {
				jsonList.add(dataArray.getJSONObject(i));
			}

			SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
			jsonList.sort((a, b) -> {
				try {
					Date dateA = sdf.parse(a.optString("last_seen", "1970-01-01 00:00:00"));
					Date dateB = sdf.parse(b.optString("last_seen", "1970-01-01 00:00:00"));
					return dateB.compareTo(dateA); // Descending
				} catch (Exception e) {
					return 0;
				}
			});

			// ✅ Process sorted data
			for (JSONObject obj : jsonList) {
				String iocValue = obj.optString("ioc", "").trim().toLowerCase();
				if (iocValue.isEmpty())
					continue;

				boolean exists = dashboard_dao.existsByIocValue(iocValue);
				if (!exists) {

					System.out.println("[INSERT] Saving IOC: " + iocValue);

					Iocs ioc = new Iocs();
					ioc.setIocType(obj.optString("ioc_type"));
					ioc.setIocValue(iocValue);
					ioc.setThreatType(obj.optString("threat_type"));
					ioc.setMalware(obj.optString("malware"));
					ioc.setMalwareAlias(obj.optString("malware_alias"));
					ioc.setMalwarePrintable(obj.optString("malware_printable"));
					ioc.setReference(obj.optString("reference"));
					ioc.setReporter(obj.optString("reporter"));

					if (obj.has("tags")) {
						Object tagsObj = obj.get("tags");
						if (tagsObj instanceof JSONArray) {
							ioc.setTags(((JSONArray) tagsObj).toString());
						} else if (tagsObj instanceof String) {
							ioc.setTags((String) tagsObj);
						} else {
							ioc.setTags(null);
						}
					} else {
						ioc.setTags(null);
					}

//					ioc.setTags(obj.has("tags") ? obj.getJSONArray("tags").toString() : null);

					ioc.setAnonymous(obj.optInt("anonymous", 0));
					ioc.setConfidenceLevel(obj.optInt("confidence_level", 50));

					try {
						String firstSeen = obj.optString("first_seen");
						if (!firstSeen.isEmpty()) {
							ioc.setFirstSeenUtc(sdf.parse(firstSeen));
						}
						String lastSeen = obj.optString("last_seen");
						if (!lastSeen.isEmpty()) {
							ioc.setLastSeenUtc(sdf.parse(lastSeen));
						}
					} catch (ParseException e) {
						e.printStackTrace();
					}

					ioc.setCreatedAt(new Date());

					dashboard_dao.saveIoc(ioc);
					System.out.println("[DONE] IOC saved: " + iocValue);
				}
			}

		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@Override
	public Date getLatestCreatedAt() {

		return null;
	}

	@Override
	@Transactional
	public void fetchAndStoreFromnvd() {
		String apiUrl = "https://services.nvd.nist.gov/rest/json/cves/2.0?keywordSearch=java";
		String authKey = "ae781c181d1258830a908229bdcabb1896b95fcd14a4e2e3"; // 🔑 Your NVD API key

		try {
			URL url = new URL(apiUrl);
			HttpURLConnection conn = (HttpURLConnection) url.openConnection();

			// ✅ NVD uses GET (not POST)
			conn.setRequestMethod("POST");
			conn.setRequestProperty("Content-Type", "application/json; utf-8");
			conn.setRequestProperty("Accept", "application/json");
			conn.setRequestProperty("apiKey", authKey); // ✅ Correct header
			conn.setDoOutput(false); // ✅ No request body for GET

			int status = conn.getResponseCode();
			if (status != 200) {
				System.out.println("Error: HTTP status " + status);
				return;
			}

			StringBuilder response = new StringBuilder();
			try (BufferedReader br = new BufferedReader(new InputStreamReader(conn.getInputStream(), "utf-8"))) {
				String line;
				while ((line = br.readLine()) != null) {
					response.append(line.trim());
				}
			}

			JSONObject jsonResponse = new JSONObject(response.toString());
			JSONArray dataArray = jsonResponse.optJSONArray("vulnerabilities");

			if (dataArray == null) {
				System.out.println("No vulnerabilities found.");
				return;
			}

			// ✅ Sort JSON array by published DESC (latest first)
			List<JSONObject> jsonList = new ArrayList<>();
			for (int i = 0; i < dataArray.length(); i++) {
				jsonList.add(dataArray.getJSONObject(i).getJSONObject("cve"));
			}

			SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss");
			jsonList.sort((a, b) -> {
				try {
					Date dateA = sdf.parse(a.optString("published", "1970-01-01T00:00:00"));
					Date dateB = sdf.parse(b.optString("published", "1970-01-01T00:00:00"));
					return dateB.compareTo(dateA); // Descending
				} catch (Exception e) {
					return 0;
				}
			});

			// ✅ Process sorted data
			for (JSONObject obj : jsonList) {
				String cveId = obj.optString("id", "").trim().toUpperCase();
				if (cveId.isEmpty())
					continue;

				boolean exists = dashboard_dao.existsByIocValue(cveId);
				if (!exists) {
					System.out.println("[INSERT] Saving CVE: " + cveId);

					Cve_vulnerabilities cve = new Cve_vulnerabilities();
					cve.setCveId(cveId);
//					cve.setStatus(obj.optString("vulnStatus")); // maps to 'status'

// Description (English)
					JSONObject descriptions = obj.optJSONObject("descriptions");
					if (descriptions != null) {
						JSONArray descArr = descriptions.optJSONArray("description_data");
						if (descArr != null && descArr.length() > 0) {
							cve.setDescription(descArr.getJSONObject(0).optString("value"));
						}
					}

// CVSS metrics (example for baseScore, severity, etc.)
					JSONObject metrics = obj.optJSONObject("metrics");
					if (metrics != null) {
						JSONObject cvss = metrics.optJSONObject("cvssMetricV2"); // or cvssMetricV31
						if (cvss != null) {
							JSONObject cvssData = cvss.optJSONObject("cvssData");
							if (cvssData != null) {
								cve.setBaseScore((float) cvssData.optDouble("baseScore", 0.0));
								cve.setSeverity(cvssData.optString("baseSeverity"));
								cve.setCwe(cvssData.optString("accessVector"));
								cve.setReferenceLinks(cvssData.optString("accessComplexity"));

//								cve.setAuthentication(cvssData.optString("authentication"));
//								cve.setConfidentialityImpact(cvssData.optString("confidentialityImpact"));
//								cve.setIntegrityImpact(cvssData.optString("integrityImpact"));
//								cve.setAvailabilityImpact(cvssData.optString("availabilityImpact"));
							}
						}
					}

					try {
						String published = obj.optString("published");
						if (!published.isEmpty()) {
							cve.setPublishedDate(sdf.parse(published));
						}
						String lastModified = obj.optString("lastModified");
						if (!lastModified.isEmpty()) {
							cve.setLastModified(sdf.parse(lastModified));
						}
					} catch (ParseException e) {
						e.printStackTrace();
					}

					cve.setCreatedAt(new Date()); // if you have createdAt column

					dashboard_dao.saveCve(cve); // ✅ save the right entity
					System.out.println("[DONE] CVE saved: " + cveId);
				}
			}

		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	@Override
	public JSONArray getloginoditlist(String timerange, String formdate, String todate) {
		// TODO Auto-generated method stub
		return dashboard_dao.getloginoditlist(timerange, formdate, todate);
	}

	// periodic reporting
//	@Override
//	public String saveOrUpdatePeriodicReport(String reportName, String reportType, String scheduleTime, String scheduleDays,
//			String recipientName, String recipientEmail) {
//		// TODO Auto-generated method stub
//		return dashboard_dao.saveOrUpdatePeriodicReport(reportName, reportType, scheduleTime,scheduleDays, recipientName,
//				recipientEmail);
//	}

	@Override
	public JSONArray getPeriodicReports() {
		// TODO Auto-generated method stub
		return dashboard_dao.getPeriodicReports();
	}

	@Override
	public String deleteReport(int id) {
		// TODO Auto-generated method stub
		return dashboard_dao.deleteReport(id);
	}

	@Override
	public JSONArray getPeriodicReportById(String id) {
		// TODO Auto-generated method stub
		return dashboard_dao.getPeriodicReportById(id);
	}

	@Override
	public boolean updateReportStatus(int reportId, String status) {
		// TODO Auto-generated method stub
		return dashboard_dao.updateReportStatus(reportId, status);
	}

	@Override
	public JSONArray getVTResponseByIP(String ip) {
		return dashboard_dao.getVTResponseByIP(ip);
	}

	@Override
	@Transactional
	public void saveApi(ThreatApi api) {
		dashboard_dao.saveApi(api);
	}

	@Override
	@Transactional(readOnly = true)
	public List<ThreatApi> getAllApis() {
		return dashboard_dao.getAllApis();
	}

	@Override
	@Transactional(readOnly = true)
	public ThreatApi getApiById(int id) {
		return dashboard_dao.getApiById(id);
	}

	@Override
	@Transactional
	public void fetchAllThreatFoxData(String baseUrl, String apiKey, ThreatApi apiConfig) {
		Session session = sessionFactory.getCurrentSession();

		int page = 1;
		boolean hasMore = true;
		int totalSaved = 0;
		int totalProcessed = 0;

		System.out.println(" Loading existing IOCs from database...");
		Set<String> existingSet = new HashSet<>(
				session.createQuery("SELECT ioc FROM ThreatData", String.class).getResultList());
		System.out.println(" Existing IOCs in DB: " + existingSet.size());
		System.out.println(" Starting ThreatFox data fetch...");

		while (hasMore) {
			try {
				System.out.println("\n Fetching page: " + page);

				HttpURLConnection conn = (HttpURLConnection) new URL(baseUrl).openConnection();
				conn.setRequestMethod("POST");
				conn.setRequestProperty("Content-Type", "application/json");
				conn.setRequestProperty("Auth-Key", apiKey);
				conn.setDoOutput(true);
				conn.setConnectTimeout(30000);
				conn.setReadTimeout(30000);

				String body = "{ \"query\":\"get_iocs\", \"page\":" + page + " }";
				conn.getOutputStream().write(body.getBytes());

				int responseCode = conn.getResponseCode();
				if (responseCode != 200) {
					System.err.println(" API returned status: " + responseCode);
					break;
				}

				BufferedReader br = new BufferedReader(new InputStreamReader(conn.getInputStream()));
				String response = br.lines().collect(Collectors.joining());
				br.close();

				JSONObject jsonResponse = new JSONObject(response);
				JSONArray data = jsonResponse.optJSONArray("data");

				if (data == null || data.length() == 0) {
					System.out.println("No more data found. Fetch complete.");
					hasMore = false;
					break;
				}

				System.out.println(" Processing " + data.length() + " IOCs...");
				int pageNewRecords = 0;

				for (int i = 0; i < data.length(); i++) {
					try {
						JSONObject o = data.getJSONObject(i);
						String ioc = o.optString("ioc", "").trim();

						if (ioc.isEmpty()) {
							System.err.println(" Empty IOC at index " + i);
							continue;
						}

						totalProcessed++;

						if (existingSet.contains(ioc)) {
							continue;
						}

						ThreatData t = new ThreatData();
						t.setIoc(ioc);
						t.setThreatType(o.optString("threat_type", ""));
						t.setThreatTypeDesc(o.optString("threat_type_desc", ""));
						t.setIocType(o.optString("ioc_type", ""));
						t.setIocTypeDesc(o.optString("ioc_type_desc", ""));
						t.setMalware(o.optString("malware", ""));
						t.setMalwarePrintable(o.optString("malware_printable", ""));
						t.setConfidenceLevel(o.optInt("confidence_level", 0));
						t.setFirstSeen(o.optString("first_seen", ""));
						t.setLastSeen(o.optString("last_seen", ""));
						t.setReference(o.optString("reference", ""));
						t.setReporter(o.optString("reporter", ""));

						// Handle tags array
						JSONArray tagsArray = o.optJSONArray("tags");
						if (tagsArray != null && tagsArray.length() > 0) {
							StringBuilder tags = new StringBuilder();
							for (int j = 0; j < tagsArray.length(); j++) {
								if (j > 0)
									tags.append(", ");
								tags.append(tagsArray.getString(j));
							}
							t.setTags(tags.toString());
						} else {
							t.setTags("");
						}

						session.save(t);
						existingSet.add(ioc);
						pageNewRecords++;
						totalSaved++;

						// Flush in smaller batches
						if (pageNewRecords % 50 == 0) {
							session.flush();
							session.clear();
						}

					} catch (Exception e) {
						System.err.println(" Error processing IOC at index " + i + ": " + e.getMessage());
					}
				}

				session.flush();
				session.clear();

				System.out.println("Page " + page + " complete: " + pageNewRecords + " new records saved");
				System.out.println("Total progress: " + totalSaved + " new / " + totalProcessed + " processed");

				page++;

				Thread.sleep(500);

			} catch (IOException e) {
				System.err.println(" Network error on page " + page + ": " + e.getMessage());
				e.printStackTrace();

				try {
					System.out.println(" Waiting 5 seconds before retry...");
					Thread.sleep(5000);
					continue;
				} catch (InterruptedException ie) {
					Thread.currentThread().interrupt();
					break;
				}

			} catch (InterruptedException e) {
				System.err.println(" Thread interrupted");
				Thread.currentThread().interrupt();
				break;

			} catch (Exception e) {
				System.err.println(" Error fetching ThreatFox data on page " + page);
				e.printStackTrace();
				break;
			}
		}

		apiConfig.setLastFetchedAt(LocalDateTime.now().toString());
		dashboard_dao.saveApi(apiConfig);

	}

	@Override
	@Transactional
	public void fetchAllNvdData(String baseUrl, String apiKey, ThreatApi apiConfig) {
		Session session = sessionFactory.getCurrentSession();

		System.out.println(" Starting NVD FULL data fetch (NO LIMITS)...");

		System.out.println(" Loading existing CVE IDs from database...");
		List<String> existingCveIds = session.createQuery("SELECT cveId FROM NvdData", String.class).getResultList();
		Set<String> existingSet = existingCveIds.stream().map(s -> s.trim().toUpperCase()).collect(Collectors.toSet());

		System.out.println(" Existing CVEs in DB: " + existingSet.size());

		int totalSaved = 0;
		int totalProcessed = 0;

		try {
			System.out.println("\n Fetching ALL CVEs from NVD API (this may take a while)...");

			String url = baseUrl;

			HttpURLConnection conn = (HttpURLConnection) new URL(url).openConnection();
			conn.setRequestMethod("GET");
			conn.setRequestProperty("Content-Type", "application/json");
			conn.setRequestProperty("Accept", "application/json");
			if (apiKey != null && !apiKey.isEmpty()) {
				conn.setRequestProperty("apiKey", apiKey);
			}
			conn.setConnectTimeout(120000);
			conn.setReadTimeout(120000);

			int responseCode = conn.getResponseCode();
			if (responseCode != 200) {
				System.err.println(" NVD API returned status: " + responseCode);
				if (responseCode == 403) {
					System.err.println(" API Key might be invalid or rate limited");
				}
				return;
			}

			StringBuilder response = new StringBuilder();
			try (BufferedReader br = new BufferedReader(new InputStreamReader(conn.getInputStream(), "utf-8"))) {
				String line;
				while ((line = br.readLine()) != null) {
					response.append(line.trim());
				}
			}

			JSONObject json = new JSONObject(response.toString());
			JSONArray vulns = json.optJSONArray("vulnerabilities");

			if (vulns == null || vulns.length() == 0) {
				System.out.println(" No vulnerabilities returned from API");
				return;
			}

			System.out.println(" Processing " + vulns.length() + " vulnerabilities from API...");

			List<JSONObject> vulnList = new ArrayList<>();
			for (int i = 0; i < vulns.length(); i++) {
				vulnList.add(vulns.getJSONObject(i));
			}

			SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss");
			vulnList.sort((a, b) -> {
				try {
					JSONObject cveA = a.getJSONObject("cve");
					JSONObject cveB = b.getJSONObject("cve");
					Date dateA = sdf.parse(cveA.optString("published", "1970-01-01T00:00:00"));
					Date dateB = sdf.parse(cveB.optString("published", "1970-01-01T00:00:00"));
					return dateB.compareTo(dateA);
				} catch (Exception e) {
					return 0;
				}
			});

			for (int i = 0; i < vulnList.size(); i++) {
				try {
					JSONObject vulnWrapper = vulnList.get(i);
					JSONObject cve = vulnWrapper.getJSONObject("cve");

					String cveId = cve.optString("id", "").trim().toUpperCase();

					if (cveId.isEmpty()) {
						continue;
					}

					totalProcessed++;

					if (existingSet.contains(cveId)) {
						continue;
					}

					NvdData n = new NvdData();
					n.setCveId(cveId);

					n.setPublishedDate(cve.optString("published", ""));
					n.setLastModified(cve.optString("lastModified", ""));
					n.setVulnStatus(cve.optString("vulnStatus", ""));

					JSONArray descriptions = cve.optJSONArray("descriptions");
					if (descriptions != null && descriptions.length() > 0) {
						String desc = descriptions.getJSONObject(0).optString("value", "");
						n.setDescription(desc.length() > 5000 ? desc.substring(0, 5000) : desc);
					} else {
						n.setDescription("No description available");
					}

					JSONObject metrics = cve.optJSONObject("metrics");
					boolean metricsFound = false;

					if (metrics != null) {

						JSONArray cvssV31 = metrics.optJSONArray("cvssMetricV31");
						if (cvssV31 != null && cvssV31.length() > 0) {
							JSONObject metric = cvssV31.getJSONObject(0);
							JSONObject cvssData = metric.optJSONObject("cvssData");

							if (cvssData != null) {
								n.setBaseScore(cvssData.optDouble("baseScore", 0.0));
								n.setSeverity(cvssData.optString("baseSeverity", "UNKNOWN"));
								n.setAccessVector(cvssData.optString("attackVector", "N/A"));
								n.setConfidentialityImpact(cvssData.optString("confidentialityImpact", "NONE"));
								n.setIntegrityImpact(cvssData.optString("integrityImpact", "NONE"));
								n.setAvailabilityImpact(cvssData.optString("availabilityImpact", "NONE"));
								metricsFound = true;
								System.out.println(" CVSS v3.1 data found for " + cveId);
							}
						}

						if (!metricsFound) {
							JSONArray cvssV30 = metrics.optJSONArray("cvssMetricV30");
							if (cvssV30 != null && cvssV30.length() > 0) {
								JSONObject metric = cvssV30.getJSONObject(0);
								JSONObject cvssData = metric.optJSONObject("cvssData");

								if (cvssData != null) {
									n.setBaseScore(cvssData.optDouble("baseScore", 0.0));
									n.setSeverity(cvssData.optString("baseSeverity", "UNKNOWN"));
									n.setAccessVector(cvssData.optString("attackVector", "N/A"));
									n.setConfidentialityImpact(cvssData.optString("confidentialityImpact", "NONE"));
									n.setIntegrityImpact(cvssData.optString("integrityImpact", "NONE"));
									n.setAvailabilityImpact(cvssData.optString("availabilityImpact", "NONE"));
									metricsFound = true;
									System.out.println("CVSS v3.0 data found for " + cveId);
								}
							}
						}

						if (!metricsFound) {
							JSONArray cvssV2 = metrics.optJSONArray("cvssMetricV2");
							if (cvssV2 != null && cvssV2.length() > 0) {
								JSONObject metric = cvssV2.getJSONObject(0);
								JSONObject cvssData = metric.optJSONObject("cvssData");

								if (cvssData != null) {
									n.setBaseScore(cvssData.optDouble("baseScore", 0.0));

									double score = cvssData.optDouble("baseScore", 0.0);
									String severity = "UNKNOWN";
									if (score >= 7.0)
										severity = "HIGH";
									else if (score >= 4.0)
										severity = "MEDIUM";
									else if (score > 0.0)
										severity = "LOW";
									n.setSeverity(severity);

									n.setAccessVector(cvssData.optString("accessVector", "N/A"));
									n.setConfidentialityImpact(cvssData.optString("confidentialityImpact", "NONE"));
									n.setIntegrityImpact(cvssData.optString("integrityImpact", "NONE"));
									n.setAvailabilityImpact(cvssData.optString("availabilityImpact", "NONE"));
									metricsFound = true;
									System.out.println(" CVSS v2 data found for " + cveId);
								}
							}
						}
					}

					if (!metricsFound) {
						n.setBaseScore(0.0);
						n.setSeverity("UNKNOWN");
						n.setAccessVector("N/A");
						n.setConfidentialityImpact("NONE");
						n.setIntegrityImpact("NONE");
						n.setAvailabilityImpact("NONE");
						System.out.println("⚠️ No CVSS metrics found for " + cveId);
					}

					JSONArray weaknesses = cve.optJSONArray("weaknesses");
					if (weaknesses != null && weaknesses.length() > 0) {
						StringBuilder cweList = new StringBuilder();
						for (int w = 0; w < Math.min(weaknesses.length(), 3); w++) {
							JSONArray cwes = weaknesses.getJSONObject(w).optJSONArray("description");
							if (cwes != null && cwes.length() > 0) {
								if (cweList.length() > 0)
									cweList.append(", ");
								cweList.append(cwes.getJSONObject(0).optString("value", ""));
							}
						}
						n.setWeaknessCWE(cweList.length() > 0 ? cweList.toString() : "NVD-CWE-noinfo");
					} else {
						n.setWeaknessCWE("NVD-CWE-noinfo");
					}

					JSONArray references = cve.optJSONArray("references");
					if (references != null && references.length() > 0) {
						StringBuilder refs = new StringBuilder();
						for (int j = 0; j < Math.min(references.length(), 5); j++) {
							if (j > 0)
								refs.append("; ");
							refs.append(references.getJSONObject(j).optString("url", ""));
						}
						String refStr = refs.toString();
						n.setReferences(refStr.length() > 2000 ? refStr.substring(0, 2000) : refStr);
					} else {
						n.setReferences("No references available");
					}

					// Affected Products (CPE)
					JSONArray configurations = cve.optJSONArray("configurations");
					if (configurations != null && configurations.length() > 0) {
						StringBuilder products = new StringBuilder();
						for (int j = 0; j < Math.min(configurations.length(), 3); j++) {
							JSONArray nodes = configurations.getJSONObject(j).optJSONArray("nodes");
							if (nodes != null) {
								for (int k = 0; k < nodes.length(); k++) {
									JSONArray cpeMatch = nodes.getJSONObject(k).optJSONArray("cpeMatch");
									if (cpeMatch != null && cpeMatch.length() > 0) {
										if (products.length() > 0)
											products.append("; ");
										products.append(cpeMatch.getJSONObject(0).optString("criteria", ""));
									}
								}
							}
						}
						String prodStr = products.toString();
						n.setAffectedProducts(
								prodStr.length() > 0 ? (prodStr.length() > 2000 ? prodStr.substring(0, 2000) : prodStr)
										: "No product information available");
					} else {
						n.setAffectedProducts("No product information available");
					}

					session.save(n);
					existingSet.add(cveId);
					totalSaved++;

					if (totalSaved % 100 == 0) {
						session.flush();
						session.clear();
						System.out.println("Saved " + totalSaved + " records so far...");
					}

				} catch (Exception e) {
					System.err.println(" Error processing vulnerability at index " + i + ": " + e.getMessage());
					e.printStackTrace();
				}
			}

			session.flush();
			session.clear();

			System.out.println("\n FETCH COMPLETE!");
			System.out.println(" Total Processed: " + totalProcessed);
			System.out.println(" New Records Saved: " + totalSaved);
			System.out.println(" Duplicates Skipped: " + (totalProcessed - totalSaved));

		} catch (IOException e) {
			System.err.println(" Network error: " + e.getMessage());
			e.printStackTrace();
		} catch (Exception e) {
			System.err.println(" Error fetching NVD data");
			e.printStackTrace();
		}

		apiConfig.setLastFetchedAt(LocalDateTime.now().toString());
		dashboard_dao.saveApi(apiConfig);
	}

	@Override
	@Transactional(readOnly = true)
	public long getThreatDataCount() {
		return dashboard_dao.getThreatDataCount();
	}

	@Override
	@Transactional(readOnly = true)
	public long getNvdDataCount() {
		return dashboard_dao.getNvdDataCount();
	}

	@Override
	@Transactional(readOnly = true)
	public List<ThreatData> getThreatDataFromDB() {
		return dashboard_dao.getThreatData();
	}

	@Override
	@Transactional(readOnly = true)
	public List<NvdData> getNvdDataFromDB() {
		return dashboard_dao.getNvdData();
	}

	@Override
	public List<ThreatData> getThreatDataPage(int page, int size) {
		return dashboard_dao.getThreatDataPage(page, size);
	}

	@Override
	public List<NvdData> getNvdDataPage(int page, int size) {
		return dashboard_dao.getNvdDataPage(page, size);
	}

	@Override
	@Transactional(readOnly = true)
	public List<ThreatData> searchThreatFoxLocal(String query) {
		System.out.println(" Searching ThreatFox local DB for: " + query);

		try {
			List<ThreatData> results = dashboard_dao.searchThreatFoxByIOC(query);
			System.out.println("Found " + results.size() + " results in local ThreatFox DB");
			return results;
		} catch (Exception e) {
			System.err.println(" Error searching ThreatFox local: " + e.getMessage());
			e.printStackTrace();
			return Collections.emptyList();
		}
	}

	@Override
	@Transactional(readOnly = true)
	public List<NvdData> searchNvdLocal(String query) {
		System.out.println(" Searching NVD local DB for: " + query);

		try {
			List<NvdData> results = dashboard_dao.searchNvdByQuery(query);
			System.out.println(" Found " + results.size() + " results in local NVD DB");
			return results;
		} catch (Exception e) {
			System.err.println(" Error searching NVD local: " + e.getMessage());
			e.printStackTrace();
			return Collections.emptyList();
		}
	}

	@Override
	public List<ThreatData> searchThreatFoxGlobalDirectly(String query, ThreatApi api) {
		List<ThreatData> results = new ArrayList<>();

		try {

			System.out.println("   Query: " + query);
			System.out.println("   API URL: " + api.getUrl());
			System.out.println("   API Key: " + (api.getAuthKey() != null ? "Present" : "Missing"));

			System.out.println("\n📡 Step 1: Trying search_ioc for exact match...");

			HttpURLConnection conn1 = (HttpURLConnection) new URL(api.getUrl()).openConnection();
			conn1.setRequestMethod("POST");
			conn1.setRequestProperty("Content-Type", "application/json");
			conn1.setRequestProperty("Auth-Key", api.getAuthKey());
			conn1.setDoOutput(true);
			conn1.setConnectTimeout(30000);
			conn1.setReadTimeout(30000);

			String body1 = String.format("{\"query\":\"search_ioc\",\"search_term\":\"%s\"}", query);
			System.out.println(" Request body: " + body1);

			conn1.getOutputStream().write(body1.getBytes("UTF-8"));

			int responseCode1 = conn1.getResponseCode();
			System.out.println(" Response code: " + responseCode1);

			if (responseCode1 == 200) {
				BufferedReader br1 = new BufferedReader(new InputStreamReader(conn1.getInputStream(), "UTF-8"));
				String response1 = br1.lines().collect(Collectors.joining());
				br1.close();

				System.out.println(" Response length: " + response1.length() + " bytes");
				System.out.println(" Response preview: " + response1.substring(0, Math.min(200, response1.length())));

				JSONObject jsonResponse1 = new JSONObject(response1);
				String queryStatus = jsonResponse1.optString("query_status", "");
				System.out.println(" Query status: " + queryStatus);

				JSONArray data1 = jsonResponse1.optJSONArray("data");

				if (data1 != null && data1.length() > 0) {
					System.out.println(" Found " + data1.length() + " results via search_ioc");
					results.addAll(parseThreatFoxData(data1));
				} else {
					System.out.println("No results from search_ioc");
				}
			} else {
				System.out.println(" search_ioc failed with code: " + responseCode1);

				if (responseCode1 >= 400) {
					try (BufferedReader br = new BufferedReader(new InputStreamReader(conn1.getErrorStream()))) {
						String error = br.lines().collect(Collectors.joining());
						System.out.println(" Error response: " + error);
					}
				}
			}

			if (results.isEmpty()) {
				System.out.println("\n Step 2: Trying tagSearch for keyword match...");

				HttpURLConnection conn2 = (HttpURLConnection) new URL(api.getUrl()).openConnection();
				conn2.setRequestMethod("POST");
				conn2.setRequestProperty("Content-Type", "application/json");
				conn2.setRequestProperty("Auth-Key", api.getAuthKey());
				conn2.setDoOutput(true);
				conn2.setConnectTimeout(30000);
				conn2.setReadTimeout(30000);

				String body2 = String.format("{\"query\":\"tagSearch\",\"tag\":\"%s\",\"limit\":100}", query);
				System.out.println(" Request body: " + body2);

				conn2.getOutputStream().write(body2.getBytes("UTF-8"));

				int responseCode2 = conn2.getResponseCode();
				System.out.println(" Response code: " + responseCode2);

				if (responseCode2 == 200) {
					BufferedReader br2 = new BufferedReader(new InputStreamReader(conn2.getInputStream(), "UTF-8"));
					String response2 = br2.lines().collect(Collectors.joining());
					br2.close();

					System.out.println(" Response length: " + response2.length() + " bytes");

					JSONObject jsonResponse2 = new JSONObject(response2);
					String queryStatus2 = jsonResponse2.optString("query_status", "");
					System.out.println(" Query status: " + queryStatus2);

					JSONArray data2 = jsonResponse2.optJSONArray("data");

					if (data2 != null && data2.length() > 0) {
						System.out.println(" Found " + data2.length() + " results via tagSearch");
						results.addAll(parseThreatFoxData(data2));
					} else {
						System.out.println(" No results from tagSearch");
					}
				} else {
					System.out.println(" tagSearch failed with code: " + responseCode2);
				}
			}

			if (results.isEmpty()) {
				System.out.println("\n Step 3: Trying malwareSearch...");

				HttpURLConnection conn3 = (HttpURLConnection) new URL(api.getUrl()).openConnection();
				conn3.setRequestMethod("POST");
				conn3.setRequestProperty("Content-Type", "application/json");
				conn3.setRequestProperty("Auth-Key", api.getAuthKey());
				conn3.setDoOutput(true);
				conn3.setConnectTimeout(30000);
				conn3.setReadTimeout(30000);

				String body3 = String.format("{\"query\":\"malwareSearch\",\"search_term\":\"%s\",\"limit\":100}",
						query);
				System.out.println(" Request body: " + body3);

				conn3.getOutputStream().write(body3.getBytes("UTF-8"));

				int responseCode3 = conn3.getResponseCode();
				System.out.println(" Response code: " + responseCode3);

				if (responseCode3 == 200) {
					BufferedReader br3 = new BufferedReader(new InputStreamReader(conn3.getInputStream(), "UTF-8"));
					String response3 = br3.lines().collect(Collectors.joining());
					br3.close();

					System.out.println(" Response length: " + response3.length() + " bytes");

					JSONObject jsonResponse3 = new JSONObject(response3);
					String queryStatus3 = jsonResponse3.optString("query_status", "");
					System.out.println(" Query status: " + queryStatus3);

					JSONArray data3 = jsonResponse3.optJSONArray("data");

					if (data3 != null && data3.length() > 0) {
						System.out.println(" Found " + data3.length() + " results via malwareSearch");
						results.addAll(parseThreatFoxData(data3));
					} else {
						System.out.println(" No results from malwareSearch");
					}
				} else {
					System.out.println(" malwareSearch failed with code: " + responseCode3);
				}
			}

			System.out.println(" ThreatFox GLOBAL SEARCH COMPLETE!");
			System.out.println("   Query: " + query);
			System.out.println("   Total results: " + results.size());
			System.out.println("   Source: External ThreatFox API");

			if (!results.isEmpty()) {
				ThreatData firstResult = results.get(0);
				System.out.println("\n First result sample:");
				System.out.println("   IOC: " + firstResult.getIoc());
				System.out.println("   Threat Type: " + firstResult.getThreatType());
				System.out.println("   Malware: " + firstResult.getMalwarePrintable());
				System.out.println("   Confidence: " + firstResult.getConfidenceLevel() + "%");
				System.out.println("   First Seen: " + firstResult.getFirstSeen());
			} else {
				System.out.println("    No results found for this query");
			}

		} catch (IOException e) {
			System.err.println(" Network error during ThreatFox search: " + e.getMessage());
			e.printStackTrace();
		} catch (Exception e) {
			System.err.println(" Error in ThreatFox global search: " + e.getMessage());
			e.printStackTrace();
		}

		return results;
	}

	private List<ThreatData> parseThreatFoxData(JSONArray data) {
		List<ThreatData> results = new ArrayList<>();

		try {
			System.out.println(" Parsing " + data.length() + " ThreatFox records...");

			for (int i = 0; i < data.length(); i++) {
				try {
					JSONObject obj = data.getJSONObject(i);

					String ioc = obj.optString("ioc", "").trim();
					if (ioc.isEmpty()) {
						System.out.println(" Skipping record " + i + " - empty IOC");
						continue;
					}

					ThreatData threat = new ThreatData();

					threat.setIoc(ioc);
					threat.setThreatType(obj.optString("threat_type", ""));
					threat.setThreatTypeDesc(obj.optString("threat_type_desc", ""));
					threat.setIocType(obj.optString("ioc_type", ""));
					threat.setIocTypeDesc(obj.optString("ioc_type_desc", ""));
					threat.setMalware(obj.optString("malware", ""));
					threat.setMalwarePrintable(obj.optString("malware_printable", ""));
					threat.setConfidenceLevel(obj.optInt("confidence_level", 0));
					threat.setFirstSeen(obj.optString("first_seen", ""));
					threat.setLastSeen(obj.optString("last_seen", ""));
					threat.setReference(obj.optString("reference", ""));
					threat.setReporter(obj.optString("reporter", ""));

					// Handle tags array - convert to comma-separated string
					JSONArray tagsArray = obj.optJSONArray("tags");
					if (tagsArray != null && tagsArray.length() > 0) {
						StringBuilder tags = new StringBuilder();
						for (int j = 0; j < tagsArray.length(); j++) {
							if (j > 0)
								tags.append(", ");
							tags.append(tagsArray.getString(j));
						}
						threat.setTags(tags.toString());
					} else {
						threat.setTags("");
					}

					results.add(threat);

					if ((i + 1) % 25 == 0) {
						System.out.println("   Parsed " + (i + 1) + "/" + data.length() + " records...");
					}

				} catch (Exception e) {
					System.err.println(" Error parsing record " + i + ": " + e.getMessage());
					e.printStackTrace();
				}
			}

			System.out.println(" Successfully parsed " + results.size() + "/" + data.length() + " records");

		} catch (Exception e) {
			System.err.println(" Error in parseThreatFoxData: " + e.getMessage());
			e.printStackTrace();
		}

		return results;
	}

	@Override
	public List<NvdData> searchNvdGlobalDirectly(String query, ThreatApi api) {
		List<NvdData> results = new ArrayList<>();

		try {

			System.out.println(" Searching NVD external API DIRECTLY for: " + query);
			System.out.println("API URL: " + api.getUrl());

			String searchUrl = api.getUrl();

			if (searchUrl.contains("?")) {
				searchUrl += "&keywordSearch=" + URLEncoder.encode(query, "UTF-8");
			} else {
				searchUrl += "?keywordSearch=" + URLEncoder.encode(query, "UTF-8");
			}

			System.out.println(" Full search URL: " + searchUrl);

			HttpURLConnection conn = (HttpURLConnection) new URL(searchUrl).openConnection();
			conn.setRequestMethod("GET");
			conn.setRequestProperty("Content-Type", "application/json");
			conn.setRequestProperty("Accept", "application/json");

			if (api.getAuthKey() != null && !api.getAuthKey().isEmpty()) {
				conn.setRequestProperty("apiKey", api.getAuthKey());
				System.out.println(" Using API key for authentication");
			}

			conn.setConnectTimeout(60000);
			conn.setReadTimeout(60000);

			int responseCode = conn.getResponseCode();
			System.out.println(" HTTP Response Code: " + responseCode);

			if (responseCode != 200) {
				System.err.println(" NVD API returned status: " + responseCode);

				if (responseCode == 403 || responseCode == 401) {
					System.err.println(" Authentication error - check API key");
				}

				try (BufferedReader errorReader = new BufferedReader(new InputStreamReader(conn.getErrorStream()))) {
					String errorResponse = errorReader.lines().collect(Collectors.joining());
					System.err.println(" Error response: " + errorResponse);
				} catch (Exception e) {
					System.err.println("Could not read error response");
				}

				return results;
			}

			StringBuilder response = new StringBuilder();
			try (BufferedReader br = new BufferedReader(new InputStreamReader(conn.getInputStream(), "utf-8"))) {
				String line;
				while ((line = br.readLine()) != null) {
					response.append(line.trim());
				}
			}

			System.out.println(" Response length: " + response.length() + " characters");

			JSONObject json = new JSONObject(response.toString());
			JSONArray vulns = json.optJSONArray("vulnerabilities");

			if (vulns == null || vulns.length() == 0) {
				System.out.println(" No vulnerabilities found for query: " + query);
				return results;
			}

			System.out.println(" Found " + vulns.length() + " vulnerabilities from NVD API");

			for (int i = 0; i < vulns.length(); i++) {
				try {
					JSONObject vulnWrapper = vulns.getJSONObject(i);
					JSONObject cve = vulnWrapper.getJSONObject("cve");

					String cveId = cve.optString("id", "").trim();

					if (cveId.isEmpty()) {
						System.out.println("Skipping vulnerability with empty CVE ID");
						continue;
					}

					System.out.println("Processing: " + cveId);

					NvdData n = new NvdData();
					n.setCveId(cveId);

					// Basic information
					n.setPublishedDate(cve.optString("published", ""));
					n.setLastModified(cve.optString("lastModified", ""));
					n.setVulnStatus(cve.optString("vulnStatus", ""));

					// Description
					JSONArray descriptions = cve.optJSONArray("descriptions");
					if (descriptions != null && descriptions.length() > 0) {
						String desc = descriptions.getJSONObject(0).optString("value", "");
						n.setDescription(desc.length() > 5000 ? desc.substring(0, 5000) : desc);
					} else {
						n.setDescription("No description available");
					}

					JSONObject metrics = cve.optJSONObject("metrics");
					boolean metricsFound = false;

					if (metrics != null) {
						// Try CVSS v3.1 first
						JSONArray cvssV31 = metrics.optJSONArray("cvssMetricV31");
						if (cvssV31 != null && cvssV31.length() > 0) {
							JSONObject metric = cvssV31.getJSONObject(0);
							JSONObject cvssData = metric.optJSONObject("cvssData");

							if (cvssData != null) {
								n.setBaseScore(cvssData.optDouble("baseScore", 0.0));
								n.setSeverity(cvssData.optString("baseSeverity", "UNKNOWN"));
								n.setAccessVector(cvssData.optString("attackVector", "N/A"));
								n.setConfidentialityImpact(cvssData.optString("confidentialityImpact", "NONE"));
								n.setIntegrityImpact(cvssData.optString("integrityImpact", "NONE"));
								n.setAvailabilityImpact(cvssData.optString("availabilityImpact", "NONE"));
								metricsFound = true;
							}
						}

						if (!metricsFound) {
							JSONArray cvssV30 = metrics.optJSONArray("cvssMetricV30");
							if (cvssV30 != null && cvssV30.length() > 0) {
								JSONObject metric = cvssV30.getJSONObject(0);
								JSONObject cvssData = metric.optJSONObject("cvssData");

								if (cvssData != null) {
									n.setBaseScore(cvssData.optDouble("baseScore", 0.0));
									n.setSeverity(cvssData.optString("baseSeverity", "UNKNOWN"));
									n.setAccessVector(cvssData.optString("attackVector", "N/A"));
									n.setConfidentialityImpact(cvssData.optString("confidentialityImpact", "NONE"));
									n.setIntegrityImpact(cvssData.optString("integrityImpact", "NONE"));
									n.setAvailabilityImpact(cvssData.optString("availabilityImpact", "NONE"));
									metricsFound = true;
								}
							}
						}

						if (!metricsFound) {
							JSONArray cvssV2 = metrics.optJSONArray("cvssMetricV2");
							if (cvssV2 != null && cvssV2.length() > 0) {
								JSONObject metric = cvssV2.getJSONObject(0);
								JSONObject cvssData = metric.optJSONObject("cvssData");

								if (cvssData != null) {
									n.setBaseScore(cvssData.optDouble("baseScore", 0.0));

									double score = cvssData.optDouble("baseScore", 0.0);
									String severity = "UNKNOWN";
									if (score >= 7.0)
										severity = "HIGH";
									else if (score >= 4.0)
										severity = "MEDIUM";
									else if (score > 0.0)
										severity = "LOW";
									n.setSeverity(severity);

									n.setAccessVector(cvssData.optString("accessVector", "N/A"));
									n.setConfidentialityImpact(cvssData.optString("confidentialityImpact", "NONE"));
									n.setIntegrityImpact(cvssData.optString("integrityImpact", "NONE"));
									n.setAvailabilityImpact(cvssData.optString("availabilityImpact", "NONE"));
									metricsFound = true;
								}
							}
						}
					}

					if (!metricsFound) {
						n.setBaseScore(0.0);
						n.setSeverity("UNKNOWN");
						n.setAccessVector("N/A");
						n.setConfidentialityImpact("NONE");
						n.setIntegrityImpact("NONE");
						n.setAvailabilityImpact("NONE");
					}

					JSONArray weaknesses = cve.optJSONArray("weaknesses");
					if (weaknesses != null && weaknesses.length() > 0) {
						StringBuilder cweList = new StringBuilder();
						for (int w = 0; w < Math.min(weaknesses.length(), 3); w++) {
							JSONArray cwes = weaknesses.getJSONObject(w).optJSONArray("description");
							if (cwes != null && cwes.length() > 0) {
								if (cweList.length() > 0)
									cweList.append(", ");
								cweList.append(cwes.getJSONObject(0).optString("value", ""));
							}
						}
						n.setWeaknessCWE(cweList.length() > 0 ? cweList.toString() : "NVD-CWE-noinfo");
					} else {
						n.setWeaknessCWE("NVD-CWE-noinfo");
					}

					// References
					JSONArray references = cve.optJSONArray("references");
					if (references != null && references.length() > 0) {
						StringBuilder refs = new StringBuilder();
						for (int j = 0; j < Math.min(references.length(), 5); j++) {
							if (j > 0)
								refs.append("; ");
							refs.append(references.getJSONObject(j).optString("url", ""));
						}
						String refStr = refs.toString();
						n.setReferences(refStr.length() > 2000 ? refStr.substring(0, 2000) : refStr);
					} else {
						n.setReferences("No references available");
					}

					// Affected Products (CPE)
					JSONArray configurations = cve.optJSONArray("configurations");
					if (configurations != null && configurations.length() > 0) {
						StringBuilder products = new StringBuilder();
						for (int j = 0; j < Math.min(configurations.length(), 3); j++) {
							JSONArray nodes = configurations.getJSONObject(j).optJSONArray("nodes");
							if (nodes != null) {
								for (int k = 0; k < nodes.length(); k++) {
									JSONArray cpeMatch = nodes.getJSONObject(k).optJSONArray("cpeMatch");
									if (cpeMatch != null && cpeMatch.length() > 0) {
										if (products.length() > 0)
											products.append("; ");
										products.append(cpeMatch.getJSONObject(0).optString("criteria", ""));
									}
								}
							}
						}
						String prodStr = products.toString();
						n.setAffectedProducts(
								prodStr.length() > 0 ? (prodStr.length() > 2000 ? prodStr.substring(0, 2000) : prodStr)
										: "No product information available");
					} else {
						n.setAffectedProducts("No product information available");
					}

					results.add(n);

					System.out.println(" Added: " + cveId + " (Severity: " + n.getSeverity() + ", Score: "
							+ n.getBaseScore() + ")");

				} catch (Exception e) {
					System.err.println(" Error processing vulnerability at index " + i + ": " + e.getMessage());
					e.printStackTrace();
				}
			}

			System.out.println("   Query: " + query);
			System.out.println("   Results found: " + results.size());
			System.out.println("   Source: External NVD API (NO DATABASE SAVE)");

		} catch (IOException e) {
			System.err.println(" Network error during NVD search: " + e.getMessage());
			e.printStackTrace();
		} catch (Exception e) {
			System.err.println(" Error in NVD global search: " + e.getMessage());
			e.printStackTrace();
		}

		return results;
	}

//system monitor
	@Override
	public JSONArray getSystemHealth() {
		return dashboard_dao.getSystemHealth();
	}

	@Override
	public JSONArray getSystemHealthdisk() {
		return dashboard_dao.getSystemHealthdisk();
	}

	@Override
	public JSONArray getDefenderFirewallStatus() {
		return dashboard_dao.getDefenderFirewallStatus();
	}

	@Override
	public JSONArray getOSInfo() {
		return dashboard_dao.getOSInfo();
	}

	// Multi-part report
	private static final Map<String, String> actionColumnMap = new HashMap<String, String>();

	static {
		actionColumnMap.put("Action", "ACTION");
		actionColumnMap.put("Reason", "TYPE_RULES");
		actionColumnMap.put("Suspicious", "SUSPICIOUS");
		actionColumnMap.put("TimeStamp", "DATE");
		actionColumnMap.put("Status", "STATUS");
		actionColumnMap.put("Host IP", "IPADDRESS");
		actionColumnMap.put("Action Type", "ACTIONTYPE");
		actionColumnMap.put("Closure Time", "CLOSURE_TIME");
	}

	@Override
	public List<Map<String, Object>> fetchActionReport(List<String> uiColumns) {

		// 1️⃣ Build DB columns in same order as UI
		List<String> dbCols = new ArrayList<String>();
		for (String uiCol : uiColumns) {
			String dbCol = actionColumnMap.get(uiCol);
			if (dbCol != null) {
				dbCols.add(dbCol);
			}
		}

		// 2️⃣ Query database with DB column names
		List<Map<String, Object>> rawRows = dashboard_dao.fetchReportData("CurrentRequestStatus", dbCols);

		// 3️⃣ Convert keys BACK to UI column names so PdfReportGenerator works:
		// Map keys = "Action", "Reason", ...
		List<Map<String, Object>> converted = new ArrayList<Map<String, Object>>();

		for (Map<String, Object> row : rawRows) {
			Map<String, Object> uiRow = new LinkedHashMap<String, Object>();

			for (String uiCol : uiColumns) {
				String dbCol = actionColumnMap.get(uiCol);
				if (dbCol != null) {
					uiRow.put(uiCol, row.get(dbCol));
				}
			}
			converted.add(uiRow);
		}

		return converted;
	}

	private static final Map<String, String> slaColumnMap = new LinkedHashMap<>();

	static {
		slaColumnMap.put("ID", "SR_NO");
		slaColumnMap.put("Index ID", "INDEX_ID");
		slaColumnMap.put("Action", "ACTION");
		slaColumnMap.put("Type Rule", "TYPE_RULES");
		slaColumnMap.put("Action Type", "ACTIONTYPE");
		slaColumnMap.put("Creation Time", "DATE");
		slaColumnMap.put("Response Time", "RESPONSE_TIME");
		slaColumnMap.put("Closure Time", "CLOSURE_TIME");
		slaColumnMap.put("IP Address", "IPADDRESS");
		slaColumnMap.put("SLA Status", "STATUS");
		slaColumnMap.put("Severity", "SEVERITY");
	}

	@Override
	public List<Map<String, Object>> fetchSlaReport(List<String> uiColumns) {

		List<String> dbCols = new ArrayList<>();
		for (String ui : uiColumns) {
			dbCols.add(slaColumnMap.get(ui));
		}

		List<Map<String, Object>> rawRows = dashboard_dao.fetchReportData("CurrentRequestStatus", dbCols);

		List<Map<String, Object>> finalList = new ArrayList<>();

		for (Map<String, Object> row : rawRows) {
			Map<String, Object> uiMap = new LinkedHashMap<>();
			for (String ui : uiColumns) {
				uiMap.put(ui, row.get(slaColumnMap.get(ui)));
			}
			finalList.add(uiMap);
		}

		return finalList;
	}

	private static final Map<String, String> periodicColumnMap = new LinkedHashMap<>();

	static {
		periodicColumnMap.put("ID", "id");
		periodicColumnMap.put("Report Name", "report_name");
		periodicColumnMap.put("Report Type", "report_type");
		periodicColumnMap.put("Schedule Time", "schedule_time");
		periodicColumnMap.put("Recipient Name", "recipient_name");
		periodicColumnMap.put("Recipient Email", "recipient_email");
		periodicColumnMap.put("Status", "status");
		periodicColumnMap.put("Created At", "created_at");
		periodicColumnMap.put("Updated At", "updated_at");
	}

	@Override
	public List<Map<String, Object>> fetchPeriodicReport(List<String> uiColumns) {

		List<String> dbCols = new ArrayList<>();
		for (String uiCol : uiColumns) {
			dbCols.add(periodicColumnMap.get(uiCol));
		}

		List<Map<String, Object>> rawRows = dashboard_dao.fetchReportData("periodic_reports", dbCols);

		List<Map<String, Object>> result = new ArrayList<>();

		for (Map<String, Object> row : rawRows) {
			Map<String, Object> uiRow = new LinkedHashMap<>();

			for (String uiCol : uiColumns) {
				uiRow.put(uiCol, row.get(periodicColumnMap.get(uiCol)));
			}
			result.add(uiRow);
		}

		return result;
	}

	// SOC

	@Override
	public List<SocShift> getAllShifts() {
		try {
			System.out.println("Service: Getting all shifts");
			List<SocShift> shifts = dashboard_dao.getAllShifts();
			System.out.println("Service: Retrieved " + shifts.size() + " shifts");
			return shifts;
		} catch (Exception e) {
			System.err.println("Service: Error retrieving all shifts - " + e.getMessage());
			e.printStackTrace();
			throw new RuntimeException("Error retrieving all shifts: " + e.getMessage(), e);
		}
	}

	@Override
	public SocShift getShiftById(Long id) {
		try {
			System.out.println("Service: Getting shift by ID: " + id);
			SocShift shift = dashboard_dao.getShiftById(id);
			if (shift != null) {
				System.out.println("Service: Found shift with ID: " + id);
			} else {
				System.out.println("Service: No shift found with ID: " + id);
			}
			return shift;
		} catch (Exception e) {
			System.err.println("Service: Error retrieving shift by ID - " + e.getMessage());
			e.printStackTrace();
			throw new RuntimeException("Error retrieving shift by ID: " + e.getMessage(), e);
		}
	}

	@Override
	public SocShift saveShift(SocShift shift) {
		try {
			System.out.println("Service: Saving shift for employee: " + shift.getEmployeeName());
			if (shift.getCreatedDate() == null) {
				shift.setCreatedDate(new Date());
			}
			shift.setUpdatedDate(new Date());
			SocShift savedShift = dashboard_dao.saveShift(shift);
			System.out.println("Service: Shift saved with ID: " + savedShift.getId());
			return savedShift;
		} catch (Exception e) {
			System.err.println("Service: Error saving shift - " + e.getMessage());
			e.printStackTrace();
			throw new RuntimeException("Error saving shift: " + e.getMessage(), e);
		}
	}

	@Override
	public SocShift updateShift(SocShift shift) {
		try {
			System.out.println("Service: Updating shift with ID: " + shift.getId());
			SocShift existingShift = dashboard_dao.getShiftById(shift.getId());
			if (existingShift != null) {
				existingShift.setEmployeeName(shift.getEmployeeName());
				existingShift.setShiftDate(shift.getShiftDate());
				existingShift.setShiftType(shift.getShiftType());
				existingShift.setStartTime(shift.getStartTime());
				existingShift.setEndTime(shift.getEndTime());
				existingShift.setStatus(shift.getStatus());
				existingShift.setUpdatedDate(new Date());
				SocShift updatedShift = dashboard_dao.updateShift(existingShift);
				System.out.println("Service: Shift updated successfully");
				return updatedShift;
			} else {
				System.out.println("Service: Shift not found for update with ID: " + shift.getId());
			}
			return null;
		} catch (Exception e) {
			System.err.println("Service: Error updating shift - " + e.getMessage());
			e.printStackTrace();
			throw new RuntimeException("Error updating shift: " + e.getMessage(), e);
		}
	}

	@Override
	public List<Map<String, Object>> getAnalystsRoster() {
		try {
			System.out.println("Service: Getting analysts roster");
			List<SocShift> allShifts = dashboard_dao.getAllShifts();
			Map<String, Map<String, Object>> analystMap = new LinkedHashMap<>();

			// Group shifts by employee name
			for (SocShift shift : allShifts) {
				String name = shift.getEmployeeName();
				if (name == null || name.trim().isEmpty())
					continue;

				if (!analystMap.containsKey(name)) {
					Map<String, Object> analyst = new HashMap<>();
					analyst.put("name", name);
					analyst.put("role", determineRole(allShifts, name));
					analyst.put("assignedShift", shift.getShiftType());
					analyst.put("status", determineStatus(shift.getStatus()));
					analyst.put("incidents", generateIncidentsCount());
					analyst.put("performance", generatePerformanceScore());
					analystMap.put(name, analyst);
				}
			}

			System.out.println("Service: Generated " + analystMap.size() + " analysts");
			return new ArrayList<>(analystMap.values());
		} catch (Exception e) {
			System.err.println("Service: Error retrieving analysts roster - " + e.getMessage());
			e.printStackTrace();
			throw new RuntimeException("Error retrieving analysts roster: " + e.getMessage(), e);
		}
	}

	@Override
	public Map<String, Object> getStatistics() {
		try {
			System.out.println("Service: Getting statistics");
			Map<String, Object> stats = new HashMap<>();

			List<SocShift> allShifts = dashboard_dao.getAllShifts();
			Set<String> uniqueEmployees = new HashSet<>();
			int activeShifts = 0;
			Set<String> activeAnalysts = new HashSet<>();

			for (SocShift shift : allShifts) {
				if (shift.getEmployeeName() != null && !shift.getEmployeeName().trim().isEmpty()) {
					uniqueEmployees.add(shift.getEmployeeName());
				}

				if ("Active".equalsIgnoreCase(shift.getStatus())) {
					activeShifts++;
					if (shift.getEmployeeName() != null) {
						activeAnalysts.add(shift.getEmployeeName());
					}
				}
			}

			stats.put("totalShifts", activeShifts);
			stats.put("totalAnalysts", activeAnalysts.size());
			stats.put("totalEmployees", uniqueEmployees.size());

			System.out.println("Service: Statistics - Shifts: " + activeShifts + ", Analysts: " + activeAnalysts.size()
					+ ", Employees: " + uniqueEmployees.size());

			return stats;
		} catch (Exception e) {
			System.err.println("Service: Error retrieving statistics - " + e.getMessage());
			e.printStackTrace();
			throw new RuntimeException("Error retrieving statistics: " + e.getMessage(), e);
		}
	}

// Helper methods
	private String determineRole(List<SocShift> shifts, String employeeName) {
		long shiftCount = shifts.stream().filter(s -> employeeName.equals(s.getEmployeeName())).count();

		if (shiftCount > 10) {
			return "Senior Analyst";
		} else if (shiftCount > 5) {
			return "Lead Analyst";
		} else {
			return "Analyst";
		}
	}

	private String determineStatus(String shiftStatus) {
		if ("Active".equalsIgnoreCase(shiftStatus)) {
			return "Active";
		} else if ("On Leave".equalsIgnoreCase(shiftStatus)) {
			return "On Leave";
		} else {
			return "Active"; // Default
		}
	}

	private int generateIncidentsCount() {
		Random random = new Random();
		return 100 + random.nextInt(100); // Random between 100-199
	}

	private int generatePerformanceScore() {
		Random random = new Random();
		return 85 + random.nextInt(15); // Random between 85-99
	}

	@Override
	@Transactional(propagation = Propagation.REQUIRED)
	public String processSOCShiftFile(MultipartFile file) {
	    try {
	        String filename = file.getOriginalFilename();
	        if (filename == null || file.isEmpty()) {
	            return "Invalid or empty file.";
	        }

	        System.out.println("=== Processing file: " + filename + " ===");
	        InputStream inputStream = file.getInputStream();

	        if (filename.endsWith(".xlsx") || filename.endsWith(".xls")) {
	            return processSOCExcel(inputStream);
	        } else if (filename.endsWith(".pdf")) {
	            return processSOCPdf(inputStream);
	        } else if (filename.endsWith(".csv")) {
	            return processSOCCsv(inputStream);
	        } else if (filename.endsWith(".txt")) {
	            return processSOCText(inputStream);
	        } else {
	            // **UPDATE THIS ERROR MESSAGE TOO**
	            return "Unsupported file format. Please upload PDF, Excel (.xls, .xlsx), CSV, or TXT file.";
	        }
	    } catch (Exception e) {
	        System.err.println("ERROR in processSOCShiftFile: " + e.getMessage());
	        e.printStackTrace();
	        return "Error processing file: " + e.getMessage();
	    }
	}                                                                                                                                                                                                                                                                          
	@Transactional(propagation = Propagation.REQUIRED)
	private String processSOCText(InputStream inputStream) {
	    int successCount = 0;
	    int errorCount = 0;
	    int skippedCount = 0;
	    List<String> errors = new ArrayList<>();
	    
	    try (BufferedReader reader = new BufferedReader(new InputStreamReader(inputStream, StandardCharsets.UTF_8))) {
	        
	        System.out.println("========== TEXT FILE PROCESSING STARTED ==========");
	        
	        String line;
	        int lineNumber = 0;
	        boolean isFirstLine = true;
	        
	        while ((line = reader.readLine()) != null) {
	            lineNumber++;
	            line = line.trim();
	            
	            // Skip empty lines
	            if (line.isEmpty()) {
	                skippedCount++;
	                continue;
	            }
	            
	            // Skip header line
	            if (isFirstLine) {
	                isFirstLine = false;
	                System.out.println("Skipping header line: " + line);
	                skippedCount++;
	                continue;
	            }
	            
	            System.out.println("\n>>> Processing TXT line " + lineNumber + ": [" + line + "]");
	            
	            try {
	                SocShift shift = parseTextLine(line);
	                if (shift != null) {
	                    shift.setCreatedDate(new Date());
	                    shift.setUpdatedDate(new Date());
	                    
	                    dashboard_dao.saveSOC(shift);
	                    successCount++;
	                    System.out.println("✓ Successfully saved: " + shift.getEmployeeName());
	                } else {
	                    errorCount++;
	                    System.out.println("⚠ Could not parse line " + lineNumber);
	                    errors.add("Line " + lineNumber + ": Invalid data format");
	                }
	            } catch (Exception e) {
	                errorCount++;
	                String error = "Line " + lineNumber + ": " + e.getMessage();
	                errors.add(error);
	                System.err.println("✗ Error: " + error);
	                e.printStackTrace();
	            }
	        }
	        
	        System.out.println("\n========== TEXT FILE PROCESSING SUMMARY ==========");
	        System.out.println("Total lines: " + lineNumber);
	        System.out.println("Skipped: " + skippedCount);
	        System.out.println("Success: " + successCount);
	        System.out.println("Errors: " + errorCount);
	        System.out.println("================================================");
	        
	        // Build result message
	        StringBuilder result = new StringBuilder();
	        
	        if (successCount > 0) {
	            result.append("Successfully uploaded ").append(successCount).append(" shifts from TXT file.");
	            if (errorCount > 0) {
	                result.append(" (").append(errorCount).append(" lines had errors)");
	            }
	        } else {
	            result.append("No valid shift data found in TXT file. ");
	            if (errorCount > 0) {
	                result.append(errorCount).append(" lines could not be parsed. ");
	            }
	            result.append("Please check the TXT format. Expected format: EmployeeName|ShiftDate|ShiftType|StartTime|EndTime|Status");
	        }
	        
	        if (errorCount > 0 && errors.size() > 0 && errors.size() <= 10) {
	            System.out.println("\n=== DETAILED ERRORS ===");
	            errors.forEach(System.out::println);
	        }
	        
	        return result.toString();
	        
	    } catch (Exception e) {
	        System.err.println("ERROR reading TXT file: " + e.getMessage());
	        e.printStackTrace();
	        return "Error processing TXT file: " + e.getMessage();
	    }
	}

	private SocShift parseTextLine(String line) {
	    System.out.println("Attempting to parse TXT line: [" + line + "]");
	    
	    try {
	        // Split by pipe delimiter or tab
	        String[] parts;
	        
	        if (line.contains("|")) {
	            // Pipe-delimited format
	            parts = line.split("\\|", -1);
	        } else if (line.contains("\t")) {
	            // Tab-delimited format
	            parts = line.split("\t", -1);
	        } else {
	            // Try space-delimited (with multiple spaces as delimiter)
	            parts = line.split("\\s{2,}", -1);
	        }
	        
	        // Clean whitespace from all parts
	        for (int i = 0; i < parts.length; i++) {
	            parts[i] = parts[i].trim();
	        }
	        
	        // Expected format: EmployeeName|ShiftDate|ShiftType|StartTime|EndTime|Status
	        if (parts.length < 5) {
	            System.err.println("⚠ Insufficient columns. Expected at least 5, got " + parts.length);
	            return null;
	        }
	        
	        String employeeName = parts[0].trim();
	        String dateStr = parts[1].trim();
	        String shiftType = parts[2].trim();
	        String startTime = parts[3].trim();
	        String endTime = parts[4].trim();
	        String status = parts.length > 5 ? parts[5].trim() : "Scheduled";
	        
	        System.out.println("Extracted values:");
	        System.out.println("  Name: [" + employeeName + "]");
	        System.out.println("  Date: [" + dateStr + "]");
	        System.out.println("  Type: [" + shiftType + "]");
	        System.out.println("  Start: [" + startTime + "]");
	        System.out.println("  End: [" + endTime + "]");
	        System.out.println("  Status: [" + status + "]");
	        
	        // Validate name
	        if (employeeName.isEmpty() || employeeName.length() < 2) {
	            System.err.println("⚠ Invalid employee name");
	            return null;
	        }
	        
	        // Parse date
	        Date shiftDate = parseDate(dateStr);
	        if (shiftDate == null) {
	            System.err.println("⚠ Could not parse date: " + dateStr);
	            return null;
	        }
	        
	        // Normalize shift type
	        if (shiftType.isEmpty()) {
	            shiftType = "General";
	        } else {
	            shiftType = normalizeShiftType(shiftType);
	        }
	        
	        // Validate times
	        if (!isValidTime(startTime) || !isValidTime(endTime)) {
	            System.err.println("⚠ Invalid time format");
	            return null;
	        }
	        
	        // Clean status
	        if (status.isEmpty() || status.equals("-") || status.equalsIgnoreCase("null")) {
	            status = "Scheduled";
	        }
	        
	        // Create shift object
	        SocShift shift = new SocShift();
	        shift.setEmployeeName(employeeName);
	        shift.setShiftDate(shiftDate);
	        shift.setShiftType(shiftType);
	        shift.setStartTime(startTime);
	        shift.setEndTime(endTime);
	        shift.setStatus(status);
	        
	        System.out.println("✓ Successfully created shift object from TXT");
	        return shift;
	        
	    } catch (Exception e) {
	        System.err.println("⚠ Error parsing TXT line: " + e.getMessage());
	        e.printStackTrace();
	        return null;
	    }
	}

	// Helper method to parse date with multiple formats (if not already present)
	private Date parseDate(String dateStr) throws java.text.ParseException {
	    if (dateStr == null || dateStr.trim().isEmpty()) {
	        return null;
	    }
	    
	    dateStr = dateStr.trim();
	    
	    String[] formats = {
	        "dd-MM-yyyy", 
	        "dd/MM/yyyy", 
	        "d-M-yyyy",
	        "d/M/yyyy",
	        "yyyy-MM-dd",
	        "yyyy/MM/dd",
	        "dd-MMM-yyyy",
	        "d-MMM-yyyy",
	        "MM/dd/yyyy",
	        "M/d/yyyy",
	        "dd.MM.yyyy",
	        "d.M.yyyy"
	    };
	    
	    for (String format : formats) {
	        try {
	            SimpleDateFormat sdf = new SimpleDateFormat(format);
	            sdf.setLenient(true);
	            Date parsed = sdf.parse(dateStr);
	            System.out.println("  ✓ Date parsed successfully with format: " + format + " -> " + parsed);
	            return parsed;
	        } catch (ParseException e) {
	            // Try next format
	        }
	    }
	    
	    System.err.println("  ✗ Failed to parse date with any format: " + dateStr);
	    return null;
	}

	// Helper method to normalize shift type (if not already present)
	private String normalizeShiftType(String shiftTypeRaw) {
	    if (shiftTypeRaw == null || shiftTypeRaw.trim().isEmpty()) {
	        return "General";
	    }
	    
	    String lower = shiftTypeRaw.toLowerCase().trim();
	    
	    if (lower.contains("morning") || lower.contains("day") || lower.equals("m")) {
	        return "Morning";
	    } else if (lower.contains("afternoon") || lower.contains("evening") || lower.equals("a") || lower.equals("e")) {
	        return "Afternoon";
	    } else if (lower.contains("night") || lower.contains("overnight") || lower.equals("n")) {
	        return "Night";
	    } else {
	        // Return first word capitalized
	        String[] words = shiftTypeRaw.trim().split("\\s+");
	        if (words.length > 0 && words[0].length() > 0) {
	            return words[0].substring(0, 1).toUpperCase() + 
	                   (words[0].length() > 1 ? words[0].substring(1).toLowerCase() : "");
	        }
	        return "General";
	    }
	}

	// Helper method to validate time format (if not already present)
	private boolean isValidTime(String time) {
	    if (time == null || time.isEmpty()) {
	        return false;
	    }
	    
	    try {
	        String[] parts = time.split(":");
	        if (parts.length != 2) {
	            return false;
	        }
	        
	        int hour = Integer.parseInt(parts[0].trim());
	        int minute = Integer.parseInt(parts[1].trim());
	        
	        return hour >= 0 && hour <= 23 && minute >= 0 && minute <= 59;
	    } catch (NumberFormatException e) {
	        return false;
	    }
	}
	@Transactional(propagation = Propagation.REQUIRED)
	private String processSOCCsv(InputStream inputStream) {
	    int successCount = 0;
	    int errorCount = 0;
	    int skippedCount = 0;
	    List<String> errors = new ArrayList<>();
	    
	    try (BufferedReader reader = new BufferedReader(new InputStreamReader(inputStream, StandardCharsets.UTF_8))) {
	        
	        System.out.println("========== CSV PROCESSING STARTED ==========");
	        
	        String line;
	        int lineNumber = 0;
	        boolean isFirstLine = true;
	        
	        while ((line = reader.readLine()) != null) {
	            lineNumber++;
	            line = line.trim();
	            
	            // Skip empty lines
	            if (line.isEmpty()) {
	                skippedCount++;
	                continue;
	            }
	            
	            // Skip header line
	            if (isFirstLine) {
	                isFirstLine = false;
	                System.out.println("Skipping header line: " + line);
	                skippedCount++;
	                continue;
	            }
	            
	            System.out.println("\n>>> Processing CSV line " + lineNumber + ": [" + line + "]");
	            
	            try {
	                SocShift shift = parseCsvLine(line);
	                if (shift != null) {
	                    shift.setCreatedDate(new Date());
	                    shift.setUpdatedDate(new Date());
	                    
	                    dashboard_dao.saveSOC(shift);
	                    successCount++;
	                    System.out.println("✓ Successfully saved: " + shift.getEmployeeName());
	                } else {
	                    errorCount++;
	                    System.out.println("⚠ Could not parse line " + lineNumber);
	                    errors.add("Line " + lineNumber + ": Invalid data format");
	                }
	            } catch (Exception e) {
	                errorCount++;
	                String error = "Line " + lineNumber + ": " + e.getMessage();
	                errors.add(error);
	                System.err.println("✗ Error: " + error);
	                e.printStackTrace();
	            }
	        }
	        
	        System.out.println("\n========== CSV PROCESSING SUMMARY ==========");
	        System.out.println("Total lines: " + lineNumber);
	        System.out.println("Skipped: " + skippedCount);
	        System.out.println("Success: " + successCount);
	        System.out.println("Errors: " + errorCount);
	        System.out.println("========================================");
	        
	        // Build result message
	        StringBuilder result = new StringBuilder();
	        
	        if (successCount > 0) {
	            result.append("Successfully uploaded ").append(successCount).append(" shifts from CSV.");
	            if (errorCount > 0) {
	                result.append(" (").append(errorCount).append(" lines had errors)");
	            }
	        } else {
	            result.append("No valid shift data found in CSV. ");
	            if (errorCount > 0) {
	                result.append(errorCount).append(" lines could not be parsed. ");
	            }
	            result.append("Please check the CSV format. Expected format: EmployeeName,ShiftDate,ShiftType,StartTime,EndTime,Status");
	        }
	        
	        if (errorCount > 0 && errors.size() > 0 && errors.size() <= 10) {
	            System.out.println("\n=== DETAILED ERRORS ===");
	            errors.forEach(System.out::println);
	        }
	        
	        return result.toString();
	        
	    } catch (Exception e) {
	        System.err.println("ERROR reading CSV: " + e.getMessage());
	        e.printStackTrace();
	        return "Error processing CSV: " + e.getMessage();
	    }
	}

	private SocShift parseCsvLine(String line) {
	    System.out.println("Attempting to parse CSV: [" + line + "]");
	    
	    try {
	        // Split by comma, but handle quoted values that may contain commas
	        String[] parts = line.split(",(?=(?:[^\"]*\"[^\"]*\")*[^\"]*$)", -1);
	        
	        // Clean quotes from all parts
	        for (int i = 0; i < parts.length; i++) {
	            parts[i] = parts[i].trim().replaceAll("^\"|\"$", "");
	        }
	        
	        // Expected format: EmployeeName,ShiftDate,ShiftType,StartTime,EndTime,Status
	        if (parts.length < 5) {
	            System.err.println("⚠ Insufficient columns. Expected at least 5, got " + parts.length);
	            return null;
	        }
	        
	        String employeeName = parts[0].trim();
	        String dateStr = parts[1].trim();
	        String shiftType = parts[2].trim();
	        String startTime = parts[3].trim();
	        String endTime = parts[4].trim();
	        String status = parts.length > 5 ? parts[5].trim() : "Scheduled";
	        
	        System.out.println("Extracted values:");
	        System.out.println("  Name: [" + employeeName + "]");
	        System.out.println("  Date: [" + dateStr + "]");
	        System.out.println("  Type: [" + shiftType + "]");
	        System.out.println("  Start: [" + startTime + "]");
	        System.out.println("  End: [" + endTime + "]");
	        System.out.println("  Status: [" + status + "]");
	        
	        // Validate name
	        if (employeeName.isEmpty() || employeeName.length() < 2) {
	            System.err.println("⚠ Invalid employee name");
	            return null;
	        }
	        
	        // Parse date
	        Date shiftDate = parseDate(dateStr);
	        if (shiftDate == null) {
	            System.err.println("⚠ Could not parse date: " + dateStr);
	            return null;
	        }
	        
	        // Normalize shift type
	        if (shiftType.isEmpty()) {
	            shiftType = "General";
	        } else {
	            shiftType = normalizeShiftType(shiftType);
	        }
	        
	        // Validate times
	        if (!isValidTime(startTime) || !isValidTime(endTime)) {
	            System.err.println("⚠ Invalid time format");
	            return null;
	        }
	        
	        // Clean status
	        if (status.isEmpty() || status.equals("-") || status.equalsIgnoreCase("null")) {
	            status = "Scheduled";
	        }
	        
	        // Create shift object
	        SocShift shift = new SocShift();
	        shift.setEmployeeName(employeeName);
	        shift.setShiftDate(shiftDate);
	        shift.setShiftType(shiftType);
	        shift.setStartTime(startTime);
	        shift.setEndTime(endTime);
	        shift.setStatus(status);
	        
	        System.out.println("✓ Successfully created shift object from CSV");
	        return shift;
	        
	    } catch (Exception e) {
	        System.err.println("⚠ Error parsing CSV line: " + e.getMessage());
	        e.printStackTrace();
	        return null;
	    }
	}
	@Transactional(propagation = Propagation.REQUIRED)
	private String processSOCPdf(InputStream inputStream) {
		int successCount = 0;
		int errorCount = 0;
		int skippedCount = 0;
		List<String> errors = new ArrayList<>();

		try (PDDocument document = PDDocument.load(inputStream)) {

			if (document.isEncrypted()) {
				return "Encrypted PDFs are not supported.";
			}

			PDFTextStripper pdfStripper = new PDFTextStripper();
			String text = pdfStripper.getText(document);

			System.out.println("========== PDF TEXT EXTRACTED ==========");
			System.out.println(text);
			System.out.println("========================================");

			if (text == null || text.trim().isEmpty()) {
				return "PDF appears to be empty or text could not be extracted.";
			}

			String[] lines = text.split("\\r?\\n");
			System.out.println("Total lines extracted: " + lines.length);

			for (int lineNum = 0; lineNum < lines.length; lineNum++) {
				String line = lines[lineNum].trim();

				// Skip empty lines
				if (line.isEmpty() || line.length() < 10) {
					skippedCount++;
					continue;
				}

				// Skip header lines (more flexible check)
				String lowerLine = line.toLowerCase();
				if ((lowerLine.contains("employee") && lowerLine.contains("date"))
						|| (lowerLine.contains("name") && lowerLine.contains("shift"))
						|| (lowerLine.contains("time") && lowerLine.contains("status"))
						|| lowerLine.matches("^[\\s\\-=_*#+]+$")) {
					System.out.println("Skipping header line " + lineNum + ": " + line);
					skippedCount++;
					continue;
				}

				System.out.println("\n>>> Processing line " + lineNum + ": [" + line + "]");

				try {
					SocShift shift = parsePdfLine(line);
					if (shift != null) {
						shift.setCreatedDate(new Date());
						shift.setUpdatedDate(new Date());

						dashboard_dao.saveSOC(shift);
						successCount++;
						System.out.println("✓ Successfully saved: " + shift.getEmployeeName());
					} else {
						errorCount++;
						System.out.println("⚠ Could not parse line " + lineNum);
					}
				} catch (Exception e) {
					errorCount++;
					String error = "Line " + lineNum + ": " + e.getMessage();
					errors.add(error);
					System.err.println("✗ Error: " + error);
					e.printStackTrace();
				}
			}

			System.out.println("\n========== PROCESSING SUMMARY ==========");
			System.out.println("Total lines: " + lines.length);
			System.out.println("Skipped: " + skippedCount);
			System.out.println("Success: " + successCount);
			System.out.println("Errors: " + errorCount);
			System.out.println("========================================");

			// Build result message
			StringBuilder result = new StringBuilder();

			if (successCount > 0) {
				result.append("Successfully uploaded ").append(successCount).append(" shifts from PDF.");
				if (errorCount > 0) {
					result.append(" (").append(errorCount).append(" lines had errors)");
				}
			} else {
				result.append("No valid shift data found in PDF. ");
				if (errorCount > 0) {
					result.append(errorCount).append(" lines could not be parsed. ");
				}
				result.append(
						"Please check the PDF format. Expected format: Name Date ShiftType StartTime-EndTime Status");
			}

			if (errorCount > 0 && errors.size() > 0) {
				System.out.println("\n=== DETAILED ERRORS ===");
				errors.forEach(System.out::println);
			}

			return result.toString();

		} catch (Exception e) {
			System.err.println("ERROR reading PDF: " + e.getMessage());
			e.printStackTrace();
			return "Error processing PDF: " + e.getMessage();
		}
	}

	private SocShift parsePdfLine(String line) {
		System.out.println("Attempting to parse: [" + line + "]");

		// Clean up the line - normalize whitespace but preserve structure
		line = line.replaceAll("\\s+", " ").trim();

		// Try multiple parsing patterns with more permissive matching
		List<Pattern> patterns = Arrays.asList(
				// Pattern 1: Name Date ShiftType Time-Time Status (space separated)
				Pattern.compile(
						"^(.+?)\\s+(\\d{1,2}[-/]\\d{1,2}[-/]\\d{4})\\s+([A-Za-z]+(?:\\s+[A-Za-z]+)?)\\s+(\\d{1,2}:\\d{2})\\s*[-–—]\\s*(\\d{1,2}:\\d{2})(?:\\s+(.+))?$"),

				// Pattern 2: Name, Date, ShiftType, Time-Time, Status (comma separated)
				Pattern.compile(
						"^(.+?)\\s*,\\s*(\\d{1,2}[-/]\\d{1,2}[-/]\\d{4})\\s*,\\s*([^,]+?)\\s*,\\s*(\\d{1,2}:\\d{2})\\s*[-–—]\\s*(\\d{1,2}:\\d{2})(?:\\s*,\\s*(.+))?$"),

				// Pattern 3: Tab or multiple spaces separated
				Pattern.compile(
						"^(.+?)\\s{2,}(\\d{1,2}[-/]\\d{1,2}[-/]\\d{4})\\s{2,}([^\\s]+(?:\\s+[^\\s]+)?)\\s{2,}(\\d{1,2}:\\d{2})\\s*[-–—]\\s*(\\d{1,2}:\\d{2})(?:\\s{2,}(.+))?$"),

				// Pattern 4: Very flexible - find date anywhere and parse around it
				Pattern.compile(
						"^(.+?)\\s+(\\d{1,2}[-/]\\d{1,2}[-/]\\d{4})\\s+(.+?)\\s+(\\d{1,2}:\\d{2})\\s*[-–—]\\s*(\\d{1,2}:\\d{2})(.*)$"),

				// Pattern 5: Date at the beginning
				Pattern.compile(
						"^(\\d{1,2}[-/]\\d{1,2}[-/]\\d{4})\\s+(.+?)\\s+([A-Za-z]+(?:\\s+[A-Za-z]+)?)\\s+(\\d{1,2}:\\d{2})\\s*[-–—]\\s*(\\d{1,2}:\\d{2})(?:\\s+(.+))?$"));

		for (int i = 0; i < patterns.size(); i++) {
			Pattern pattern = patterns.get(i);
			Matcher matcher = pattern.matcher(line);

			if (matcher.matches()) {
				System.out.println("✓ Matched with pattern " + (i + 1));

				try {
					String name, dateStr, shiftTypeRaw, startTime, endTime, status;

					// Pattern 5 has date first
					if (i == 4) {
						dateStr = matcher.group(1).trim();
						name = matcher.group(2).trim();
						shiftTypeRaw = matcher.group(3).trim();
						startTime = matcher.group(4).trim();
						endTime = matcher.group(5).trim();
						status = matcher.groupCount() >= 6 && matcher.group(6) != null ? matcher.group(6).trim()
								: "Scheduled";
					} else {
						name = matcher.group(1).trim();
						dateStr = matcher.group(2).trim();
						shiftTypeRaw = matcher.group(3).trim();
						startTime = matcher.group(4).trim();
						endTime = matcher.group(5).trim();
						status = matcher.groupCount() >= 6 && matcher.group(6) != null ? matcher.group(6).trim()
								: "Scheduled";
					}

					System.out.println("Extracted values:");
					System.out.println("  Name: [" + name + "]");
					System.out.println("  Date: [" + dateStr + "]");
					System.out.println("  Type: [" + shiftTypeRaw + "]");
					System.out.println("  Start: [" + startTime + "]");
					System.out.println("  End: [" + endTime + "]");
					System.out.println("  Status: [" + status + "]");

					// Validate name
					if (name.isEmpty() || name.length() < 2) {
						System.err.println("⚠ Invalid name: " + name);
						continue;
					}

					// Parse date with multiple formats
					Date shiftDate = parseDate(dateStr);
					if (shiftDate == null) {
						System.err.println("⚠ Could not parse date: " + dateStr);
						continue;
					}

					// Normalize shift type
					String shiftType = normalizeShiftType(shiftTypeRaw);
					System.out.println("  Normalized Type: [" + shiftType + "]");

					// Validate times
					if (!isValidTime(startTime) || !isValidTime(endTime)) {
						System.err.println("⚠ Invalid time format: " + startTime + " - " + endTime);
						continue;
					}

					// Clean status
					if (status.isEmpty() || status.equals("-") || status.equals("null")) {
						status = "Scheduled";
					}

					// Create shift object
					SocShift shift = new SocShift();
					shift.setEmployeeName(name);
					shift.setShiftDate(shiftDate);
					shift.setShiftType(shiftType);
					shift.setStartTime(startTime);
					shift.setEndTime(endTime);
					shift.setStatus(status);

					System.out.println("✓ Successfully created shift object");
					return shift;

				} catch (Exception e) {
					System.err.println("⚠ Error in pattern " + (i + 1) + ": " + e.getMessage());
					e.printStackTrace();
				}
			}
		}

		System.out.println("✗ No pattern matched this line");
		return null;
	}




	@Transactional(propagation = Propagation.REQUIRED)
	private String processSOCExcel(InputStream inputStream) throws Exception {
		System.out.println(">>> Processing Excel <<<");
		Workbook workbook = null;
		int successCount = 0;
		int errorCount = 0;

		try {
			workbook = WorkbookFactory.create(inputStream);
			Sheet sheet = workbook.getSheetAt(0);

			System.out.println("Total rows in sheet: " + sheet.getLastRowNum());

			// Skip header row, start from row 1
			for (int i = 1; i <= sheet.getLastRowNum(); i++) {
				Row row = sheet.getRow(i);
				if (row == null || isRowEmpty(row)) {
					continue;
				}

				try {
					SocShift socShift = new SocShift();

					// Column 0: Employee Name
					String empName = getCellValue(row.getCell(0));
					if (empName == null || empName.trim().isEmpty()) {
						System.out.println("Skipping row " + i + ": Empty employee name");
						continue;
					}
					socShift.setEmployeeName(empName.trim());

					// Column 1: Shift Date
					Date shiftDate = parseDateCell(row.getCell(1));
					if (shiftDate == null) {
						System.out.println("Skipping row " + i + ": Invalid date");
						continue;
					}
					socShift.setShiftDate(shiftDate);

					// Column 2: Shift Type
					String shiftType = getCellValue(row.getCell(2));
					socShift.setShiftType(
							shiftType == null || shiftType.trim().isEmpty() ? "General" : shiftType.trim());

					// Column 3: Start Time
					String startTime = getCellValue(row.getCell(3));
					socShift.setStartTime(startTime == null || startTime.trim().isEmpty() ? "09:00" : startTime.trim());

					// Column 4: End Time
					String endTime = getCellValue(row.getCell(4));
					socShift.setEndTime(endTime == null || endTime.trim().isEmpty() ? "17:00" : endTime.trim());

					// Column 5: Status
					String status = getCellValue(row.getCell(5));
					socShift.setStatus(status == null || status.trim().isEmpty() ? "Scheduled" : status.trim());

					// Set timestamps
					socShift.setCreatedDate(new Date());
					socShift.setUpdatedDate(new Date());

					// Save to database
					dashboard_dao.saveSOC(socShift);
					successCount++;

					System.out.println("Row " + i + " saved: " + socShift.getEmployeeName());
				} catch (Exception e) {
					errorCount++;
					System.err.println("Error processing row " + i + ": " + e.getMessage());
					e.printStackTrace();
				}
			}
		} finally {
			if (workbook != null) {
				workbook.close();
			}
		}

		String message = "Successfully uploaded " + successCount + " shifts from Excel.";
		if (errorCount > 0) {
			message += " (" + errorCount + " rows had errors)";
		}
		return message;
	}

	private boolean isRowEmpty(Row row) {
		if (row == null)
			return true;

		for (int i = 0; i < 6; i++) {
			Cell cell = row.getCell(i);
			if (cell != null && cell.getCellType() != CellType.BLANK) {
				String value = getCellValue(cell);
				if (value != null && !value.trim().isEmpty()) {
					return false;
				}
			}
		}
		return true;
	}

	private String getCellValue(Cell cell) {
		if (cell == null)
			return "";

		try {
			switch (cell.getCellType()) {
			case STRING:
				return cell.getStringCellValue().trim();
			case NUMERIC:
				if (DateUtil.isCellDateFormatted(cell)) {
					SimpleDateFormat timeFormat = new SimpleDateFormat("HH:mm");
					return timeFormat.format(cell.getDateCellValue());
				} else {
					double numValue = cell.getNumericCellValue();
					if (numValue == (long) numValue) {
						return String.valueOf((long) numValue);
					} else {
						return String.valueOf(numValue);
					}
				}
			case BOOLEAN:
				return String.valueOf(cell.getBooleanCellValue());
			case FORMULA:
				try {
					return cell.getStringCellValue().trim();
				} catch (Exception e) {
					return String.valueOf(cell.getNumericCellValue());
				}
			case BLANK:
				return "";
			default:
				return "";
			}
		} catch (Exception e) {
			System.err.println("Error reading cell: " + e.getMessage());
			return "";
		}
	}

	private Date parseDateCell(Cell cell) {
		if (cell == null)
			return null;

		try {
			if (cell.getCellType() == CellType.NUMERIC && DateUtil.isCellDateFormatted(cell)) {
				return cell.getDateCellValue();
			} else if (cell.getCellType() == CellType.STRING) {
				String dateStr = cell.getStringCellValue().trim();

				// Try multiple date formats
				String[] formats = { "dd-MM-yyyy", "dd/MM/yyyy", "yyyy-MM-dd", "dd-MMM-yyyy" };
				for (String format : formats) {
					try {
						return new SimpleDateFormat(format).parse(dateStr);
					} catch (ParseException e) {
						// Try next format
					}
				}
			}
		} catch (Exception e) {
			System.err.println("Error parsing date: " + e.getMessage());
		}

		return null;
	}

	@Override
	@Transactional(propagation = Propagation.REQUIRED, rollbackFor = Exception.class)
	public boolean deleteShift(Long id) {
		try {
			System.out.println("====================================");
			System.out.println("SERVICE: Delete shift ID: " + id);
			System.out.println("====================================");

			if (id == null || id <= 0) {
				System.err.println("Invalid ID: " + id);
				return false;
			}

			// Verify shift exists
			SocShift shift = dashboard_dao.getShiftById(id);
			if (shift == null) {
				System.err.println("Shift not found: " + id);
				return false;
			}

			System.out.println("Found shift: " + shift.getEmployeeName());

			// Delete
			boolean result = dashboard_dao.deleteShift(id);

			System.out.println("Delete result: " + result);

			return result;

		} catch (Exception e) {
			System.err.println("SERVICE DELETE ERROR: " + e.getMessage());
			e.printStackTrace();
			throw new RuntimeException("Failed to delete shift: " + e.getMessage(), e);
		}
	}

	@Override
	public List<Map<String, Object>> getAnalystsRosterFromTasks() {
		try {
			System.out.println("Service: Getting analysts roster from task assignments");

			// Get all task assignments
			List<soar_playbook_task_assign_list> allTasks = dashboard_dao.getAllTaskAssignments();

			// Group by assigned analyst
			Map<String, Map<String, Object>> analystMap = new LinkedHashMap<>();

			for (soar_playbook_task_assign_list task : allTasks) {
				String analystName = task.getAssigned_to();

				if (analystName == null || analystName.trim().isEmpty() || analystName.equalsIgnoreCase("null")
						|| analystName.equalsIgnoreCase("N/A")) {
					continue;
				}

				if (!analystMap.containsKey(analystName)) {
					Map<String, Object> analyst = new HashMap<>();
					analyst.put("name", analystName);
					analyst.put("totalTasks", 0);
					analyst.put("completedTasks", 0);
					analyst.put("pendingTasks", 0);
					analyst.put("inProgressTasks", 0);
					analystMap.put(analystName, analyst);
				}

				Map<String, Object> analyst = analystMap.get(analystName);
				int totalTasks = (int) analyst.get("totalTasks");
				analyst.put("totalTasks", totalTasks + 1);

				// Count by status
				String status = task.getStatus();
				if (status != null) {
					status = status.trim().toLowerCase();
					if (status.contains("complete") || status.equals("closed") || status.equals("resolved")) {
						int completed = (int) analyst.get("completedTasks");
						analyst.put("completedTasks", completed + 1);
					} else if (status.contains("progress") || status.contains("working")) {
						int inProgress = (int) analyst.get("inProgressTasks");
						analyst.put("inProgressTasks", inProgress + 1);
					} else {
						int pending = (int) analyst.get("pendingTasks");
						analyst.put("pendingTasks", pending + 1);
					}
				} else {
					int pending = (int) analyst.get("pendingTasks");
					analyst.put("pendingTasks", pending + 1);
				}
			}

			// Calculate performance and add additional details
			List<Map<String, Object>> analystsList = new ArrayList<>();
			for (Map.Entry<String, Map<String, Object>> entry : analystMap.entrySet()) {
				Map<String, Object> analyst = entry.getValue();

				int totalTasks = (int) analyst.get("totalTasks");
				int completedTasks = (int) analyst.get("completedTasks");
				int pendingTasks = (int) analyst.get("pendingTasks");
				int inProgressTasks = (int) analyst.get("inProgressTasks");

				// Calculate performance percentage
				int performance = totalTasks > 0 ? (int) Math.round((completedTasks * 100.0) / totalTasks) : 0;
				analyst.put("performance", performance);

				// Determine role based on task count
				String role;
				if (totalTasks >= 20) {
					role = "Senior Analyst";
				} else if (totalTasks >= 10) {
					role = "Lead Analyst";
				} else {
					role = "Analyst";
				}
				analyst.put("role", role);

				// Determine status
				String status;
				if (inProgressTasks > 0) {
					status = "Active";
				} else if (pendingTasks > 0) {
					status = "Available";
				} else {
					status = "Idle";
				}
				analyst.put("status", status);

				// Get current shift from SOC shifts (if exists)
				String assignedShift = determineAnalystShift(entry.getKey());
				analyst.put("assignedShift", assignedShift);

				// Total incidents = total tasks
				analyst.put("incidents", totalTasks);

				analystsList.add(analyst);
			}

			// Sort by performance descending
			analystsList.sort((a, b) -> {
				int perfA = (int) a.get("performance");
				int perfB = (int) b.get("performance");
				return Integer.compare(perfB, perfA);
			});

			System.out.println("Service: Generated " + analystsList.size() + " analysts from task assignments");
			return analystsList;

		} catch (Exception e) {
			System.err.println("Service: Error retrieving analysts roster - " + e.getMessage());
			e.printStackTrace();
			throw new RuntimeException("Error retrieving analysts roster: " + e.getMessage(), e);
		}
	}

	@Override
	public Map<String, Object> getAnalystPerformance(String analystName) {
		try {
			System.out.println("Service: Getting performance for analyst: " + analystName);

			Map<String, Object> performance = new HashMap<>();

			// Get all tasks for this analyst
			List<soar_playbook_task_assign_list> tasks = dashboard_dao.getTasksByAnalyst(analystName);

			int totalTasks = tasks.size();
			int completedTasks = 0;
			int pendingTasks = 0;
			int inProgressTasks = 0;

			List<Map<String, Object>> recentTasks = new ArrayList<>();

			for (soar_playbook_task_assign_list task : tasks) {
				String status = task.getStatus();
				if (status != null) {
					status = status.trim().toLowerCase();
					if (status.contains("complete") || status.equals("closed") || status.equals("resolved")) {
						completedTasks++;
					} else if (status.contains("progress") || status.contains("working")) {
						inProgressTasks++;
					} else {
						pendingTasks++;
					}
				} else {
					pendingTasks++;
				}

				// Add to recent tasks (limit to 10)
				if (recentTasks.size() < 10) {
					Map<String, Object> taskInfo = new HashMap<>();
					taskInfo.put("taskName", task.getTask_name());
					taskInfo.put("problemName", task.getProblem_name());
					taskInfo.put("status", task.getStatus());
					taskInfo.put("assignedTime", task.getAssigned_to_Time());
					taskInfo.put("caseName", task.getCase_name_data());
					recentTasks.add(taskInfo);
				}
			}

			int performanceScore = totalTasks > 0 ? (int) Math.round((completedTasks * 100.0) / totalTasks) : 0;

			performance.put("analystName", analystName);
			performance.put("totalTasks", totalTasks);
			performance.put("completedTasks", completedTasks);
			performance.put("pendingTasks", pendingTasks);
			performance.put("inProgressTasks", inProgressTasks);
			performance.put("performanceScore", performanceScore);
			performance.put("recentTasks", recentTasks);

			System.out.println("Service: Performance calculated - Score: " + performanceScore);
			return performance;

		} catch (Exception e) {
			System.err.println("Service: Error getting analyst performance - " + e.getMessage());
			e.printStackTrace();
			throw new RuntimeException("Error getting analyst performance: " + e.getMessage(), e);
		}
	}

// Helper method to determine analyst shift
	private String determineAnalystShift(String analystName) {
		try {
			List<SocShift> shifts = dashboard_dao.getShiftsByEmployee(analystName);
			if (!shifts.isEmpty()) {
				// Get the most recent shift
				SocShift latestShift = shifts.get(0);
				return latestShift.getShiftType();
			}
		} catch (Exception e) {
			System.err.println("Error getting shift for analyst: " + e.getMessage());
		}
		return "Not Assigned";
	}

// periodic reporting new
	@Override
	public String saveOrUpdatePeriodicReport(String id, String reportName, String reportType, String scheduleTime,
			String scheduleDays, String recipientName, String recipientEmail) {
		if (id == null || id.trim().isEmpty()) {
			// SAVE (INSERT)
			return dashboard_dao.savePeriodicReport(reportName, reportType, scheduleTime, scheduleDays, recipientName,
					recipientEmail);
		} else {
			// UPDATE
			return dashboard_dao.updatePeriodicReport(Integer.parseInt(id), reportName, reportType, scheduleTime,
					scheduleDays, recipientName, recipientEmail);
		}
	}

//IMport intel Feeds

	@Override
	@Transactional
	public ImportResult importIntelFeed(MultipartFile file, String format, String source) throws Exception {

		String fileName = file.getOriginalFilename();

		// STEP 1️ : Check previous import

		IntelImportStatus previousStatus = dashboard_dao.getImportStatus(fileName, source);

		// STEP 2️: Parse file

		List<Map<String, Object>> records;

		switch (format.toUpperCase()) {
		case "JSON":
			records = UnifiedJsonIntelParser.parse(file);
			break;
		case "CSV":
			records = UnifiedCsvIntelParser.parse(file);
			break;
		case "XML":
			records = UnifiedXmlIntelParser.parse(file);
			break;
		default:
			throw new IllegalArgumentException("Unsupported format");
		}

		int inserted = 0;
		int skipped = 0;

		for (Map<String, Object> record : records) {
			record.put("source", source);

			boolean isNew = dashboard_dao.upsertIntelFeed(record);

			if (isNew)
				inserted++;
			else
				skipped++;
		}

		// STEP 3️ : Save import summary

		dashboard_dao.saveImportHistory(fileName, source, format, records.size(), inserted, skipped);

		// 4️⃣ Decide result
		if (previousStatus != null && inserted == 0) {
			return ImportResult.DUPLICATE;
		}

		if (previousStatus != null && inserted > 0) {
			return ImportResult.PARTIAL;
		}

		return ImportResult.SUCCESS;
	}

	@Override
	public JSONArray getIntelFeeds() {
		// TODO Auto-generated method stub
		return dashboard_dao.getIntelFeeds();
	}

	// intel Exchange STIX

		@Override
		public ImportResultSTIX importFeed(
		        String taxiiUrl,
		        String authType,
		        String apiKey,
		        String username) throws Exception {
		    System.out.println("inside the stix serviceImpl");
		    List<Map<String, Object>> intelList = new ArrayList<>();
		    ImportResultSTIX result = new ImportResultSTIX();

		    if ("otx".equalsIgnoreCase(taxiiUrl)) {
		        intelList = AlienVaultStixUtil.fetchAndConvert(apiKey);
		    } 
		    else if ("threatfox".equalsIgnoreCase(taxiiUrl)) {
		        intelList = ThreatFoxStixUtil.fetchAndConvert(apiKey);
		    }

		    for (Map<String, Object> intel : intelList) {

		        boolean inserted =
		            dashboard_dao.upsertIntelFeedStix(intel);

		        if (inserted) {
		            System.out.println("inside the stix insertion is happeing");
		            result.incInserted();
		        } else {
		            result.incUpdated();
		        }
		    }

		    return result;
		}
		
		public JSONArray getStixdata() {
		    return dashboard_dao.getStixdata();
		}
}
