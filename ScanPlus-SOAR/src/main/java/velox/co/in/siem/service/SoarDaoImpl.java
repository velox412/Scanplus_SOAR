package velox.co.in.siem.service;

import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.StringTokenizer;
import java.util.concurrent.CompletableFuture;

import org.hibernate.Criteria;
import org.hibernate.Query;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Projections;

import org.json.JSONArray;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import ATM.AppData;
import AgentCommunication.AgentCommunication;
import AgentCommunication.AgentCommunicationRunTest;
import AgentCommunication.AppData1;
import AgentCommunication.NettyClient;
import velox.co.in.siem.dao.AbstractDao;
import velox.co.in.siem.dao.DashboardDao;
import velox.co.in.siem.model.Actionrule_Name;
import velox.co.in.siem.model.Asset_Health;
import velox.co.in.siem.model.CreatePlaybookWorkFlow;
import velox.co.in.siem.model.CurrentRequestStatus;
import velox.co.in.siem.model.Integrations;

@Repository("soardao")
@Transactional
public class SoarDaoImpl extends AbstractDao<Integer, Asset_Health> implements SoarDao {

	@Autowired
	SessionFactory sessionFactory;

	@Autowired
	DashboardDao dashboard_dao;

	@Override
	public JSONArray getassethealth() {
		JSONArray array = null;
		JSONObject obj = null;

		List<Asset_Health> datalist = getSession().createQuery("FROM Asset_Health").list();

		array = new JSONArray();
		for (Asset_Health Asset_Health : datalist) {
			obj = new JSONObject();

			int srno1 = 10;
			obj.put("srno", Asset_Health.getSr_no());
			obj.put("Asset", Asset_Health.getAsset());
			obj.put("Last_Attempt", Asset_Health.getLast_Attempt());
			obj.put("Status", Asset_Health.getStatus());

//			obj.put("TopPlaybook", user_details.getAction());
//			obj.put("Action", srno1);
//			obj.put("ExecuteTime","50 sec");

			array.put(obj);
			srno1++;
		}
		System.out.println("ARRAY:::" + array);
		return array;

	}

	@Override
	public String requestInsertForAgent(String jsonString) {

		System.out.println("jsonStringjsonString " + jsonString);

		String insertResult = "";
		try {

			int requestCount = 0;
			String ipaddress = null;
			String requestID = null;
			String action = null;
			String typerules = null;
			String id = null;
			String suspicious = null;
			String password = null;
			String actionType = null;
			String severity = null;
			SimpleDateFormat formatter = new SimpleDateFormat("dd-MM-yyyy HH:mm:ss");
			String ctime = null;
			Date date = null;
			String timestamp = new SimpleDateFormat("dd-MM-yyyy HH:mm:ss").format(new java.util.Date());

			try {
				DateFormat sdf = new SimpleDateFormat("HH:mm:ss");
				date = formatter.parse(timestamp);
				System.out.println("timstamp========" + date);
				ctime = sdf.format(date);
			} catch (Exception e) {
				System.err.println("exception in date convert:" + e);
			}

			System.out.println("ctime::::::" + timestamp);

			JSONArray requestArray = new JSONArray(jsonString);
			for (int i = 0; i < requestArray.length(); i++) {
				JSONObject tempObj = requestArray.getJSONObject(i);
				JSONArray reuestJson = new JSONArray();
				JSONObject requestObject = new JSONObject();
				JSONArray reuestJsonapp = null;

				String type = null;
				if (tempObj.has("requestType")) {
					type = tempObj.getString("requestType").trim();
				}
				if (type == null) {
					continue;
				}

				if (type.contains("SOARAGENT")) {
					ipaddress = tempObj.getString("ipaddress").toString().trim();
					action = tempObj.getString("action").toString().trim();
					typerules = tempObj.getString("typerules").toString().trim();
					id = tempObj.getString("id").toString().trim();
					suspicious = tempObj.getString("suspicious").toString().trim();
					password = tempObj.getString("password").toString().trim();
					actionType = tempObj.getString("actionType").toString().trim();
					timestamp = tempObj.getString("timestamp").toString().trim();
					severity = tempObj.getString("severity").toString().trim();

					requestObject.put("ipaddress", ipaddress);
					requestObject.put("action", action);
					requestObject.put("typerules", typerules);
					requestObject.put("id", id);
					requestObject.put("suspicious", suspicious);
					requestObject.put("password", password);
					requestObject.put("actionType", "Manual");
					requestObject.put("timestamp", timestamp);
					requestObject.put("severity", severity);
					reuestJson.put(requestObject);
					requestCount++;
					requestID = getRequestID();

					String insertResult_1 = dashboard_dao.insertDatatoCurrentTaskStatus(ipaddress, action, typerules,
							reuestJson, requestCount, type, requestID, id, suspicious, password, actionType, timestamp,
							severity);
					insertResult = insertResult_1;

				}

			}

		} catch (Exception e) {
			e.printStackTrace();
			System.out.println("[ERROR] IN requestInsertForAgent " + e);
		}

		return insertResult;
	}

	@Override
	public String getRequestID() {
		String requestID = null;
		try {
			int srno = 0;
			try {
				Criteria crit = sessionFactory.getCurrentSession().createCriteria(CurrentRequestStatus.class)
						.setProjection(Projections.max("SR_NO"));
				Integer srno1 = (Integer) crit.uniqueResult();
				if (srno1 != null) {
					srno = srno1.intValue();
					srno = srno + 1;
				} else {
					srno = 1;
				}
			} catch (Exception e) {
				// TODO Auto-generated catch block
				e.printStackTrace();
				System.out.println(e);
			}
			requestID = "REQ" + String.format("%04d", srno);
		} catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
			System.out.println(e);
		}
		return requestID;
	}

	public String sendRequestofServer(String requerdstr) {
		String result = null;
		try {
			String data[] = requerdstr.split("-");
			String max_srno = data[0];
			String request_count = data[1];
			int MaxID = Integer.parseInt(max_srno);
			int count = Integer.parseInt(request_count);

			System.out.println("MaxID:::" + MaxID);
			System.out.println("count:::" + count);

			ArrayList<Integer> list = new ArrayList<Integer>();
			for (int i = MaxID; i > MaxID - count; i--) {
				list.add(i);
			}
			String list1 = list.toString().replace("[", "").replace("]", "");
			List<String> List11 = new ArrayList<>();
			StringTokenizer st = new StringTokenizer(list1, ",");
			while (st.hasMoreTokens()) {
				List11.add(st.nextToken());
			}
			List reqlist = new ArrayList();
			List iplist = new ArrayList();
			Query query3 = sessionFactory.getCurrentSession().createSQLQuery(
					"SELECT IPADDRESS,REQUESTID,STATUS,DATE,SR_NO FROM CurrentRequestStatus WHERE SR_NO = :MaxID");

			System.out.println("query3:::::" + query3);

			query3.setParameterList("MaxID", List11);
			List<Object[]> dataList2 = query3.list();

			for (Object[] newObj1 : dataList2) {
				System.out.println("newObj1:::" + newObj1);
				reqlist.add(newObj1[1].toString());
				iplist.add(newObj1[0].toString());
			}

			HashMap<String, ArrayList<String>> map = new HashMap<>();
			for (int i = 0; i < iplist.size(); i++) {
				String string = iplist.get(i).toString();
				if (map.containsKey(string)) {
					ArrayList<String> temp = map.get(string);
					temp.add(reqlist.get(i).toString());
					map.put(string, temp);
				} else {
					ArrayList<String> temp = new ArrayList<>();
					temp.add(reqlist.get(i).toString());
					map.put(string, temp);
				}
			}

			JSONArray array = new JSONArray();
			JSONObject obj = null;
			for (Map.Entry<String, ArrayList<String>> entry : map.entrySet()) {
				obj = new JSONObject();
				obj.put("ip_address", entry.getKey());
				obj.put("type", "config");
				String[] reqIds = entry.getValue().toArray(new String[0]);
				obj.put("requests", reqIds);
				array.put(obj);
			}
			AgentCommunication com = new AgentCommunication(AppData.SOAR_SERVER_IP,
					Integer.valueOf(AppData.SOAR_SERVER_PORT));

			String response = com.requestFor(array.toString());
			System.out.println("response request to sprequester server == " + response);
			if (response.equalsIgnoreCase("success")) {
				result = "success";
			} else if (response.equalsIgnoreCase("clientfail")) {
				result = "clientfail";
			} else if (response.equalsIgnoreCase("serverfail")) {
				result = "serverfail";
			} else {
				result = "clientfail";
			}
		} catch (Exception e) {
			// TODO: handle exception
			result = "clientfail";
			e.printStackTrace();
			System.out.println("Error in getViewCurrentTask " + e);
		}
		System.out.println();
		return result;
	}

	@Override
	public JSONArray showPlaybookInfo(String rulename) {

		JSONArray array = null;

		JSONArray final_array = new JSONArray();

		List<Actionrule_Name> datalist = getSession()
				.createQuery("FROM Actionrule_Name WHERE rule_name = '" + rulename + "' ").list();

		JSONObject obj = null;

		for (Actionrule_Name user_details : datalist) {
			obj = new JSONObject();
			array = new JSONArray();

			obj.put("PlaybookName", user_details.getAssignPlaybook());

			array.put(obj);
			final_array.put(array);

		}

		// System.out.println("all case_name_data data :: " + final_array);

		return final_array;
	}

	@Override
	public JSONArray getPlaybookResponseDropdown(String playbookName) {
		JSONArray array = null;

		List<CreatePlaybookWorkFlow> datalist = getSession()
				.createQuery("FROM CreatePlaybookWorkFlow WHERE PlaybookName = '" + playbookName + "'").list();

		JSONObject obj = null;
		array = new JSONArray();

		for (CreatePlaybookWorkFlow user_details : datalist) {
			obj = new JSONObject();
			int srno1 = 10;

			obj.put("PlaybookName", user_details.getPlaybook_name());

			obj.put("TimeStamp", user_details.getDate());

			obj.put("Description", user_details.getDescription());

			obj.put("PlaybookType", user_details.getPlaybookType());

			obj.put("CreateBy", user_details.getPlaybookUser());

			obj.put("EnabledBy", user_details.getEnabledBy());

			obj.put("Status", user_details.getPlaybookStatus());

			System.out.println("Value in Action:::=============" + user_details);
			array.put(obj);
			srno1++;
		}
		System.out.println("ARRAY:::" + array);
		return array;
	}

	@Override
	public String sendRequestofRunTestPlaybook(String requerdstr) {

		System.out.println("requerdstr:::" + requerdstr);

		String result = null;
		try {

			JSONArray jsonArray = new JSONArray(requerdstr);

			AgentCommunicationRunTest com = new AgentCommunicationRunTest(AppData.SOAR_SERVER_IP,
					Integer.valueOf(AppData.SOAR_SERVER_PORT));

			String response = com.requestFor(jsonArray.toString());

			System.out.println("response request to sprequester server == " + response);
			result = response;
		} catch (Exception e) {

			e.printStackTrace();
			System.out.println("Error in getViewCurrentTask " + e);
		}
		return result;
	}

	@Override
	public String getHashData(String hash) {
		String output = "<option value='-1'>--Choose Hash--</option>";
		Set<String> uniqueHashes = new HashSet<>(); // Use Set to prevent duplicates

		List<String> datalist = getSession().createQuery("select sha256 from ScanData where sha256=:hash")
				.setParameter("hash", hash).list();

		uniqueHashes.addAll(datalist);
		for (String hashValue : uniqueHashes) {
			output += "<option value='" + hashValue + "'>" + hashValue + "</option>";
		}

		System.out.println("@@@@@@@@@@getHashData@@@@@@@@@@@@@@@ " + output);
		return output;
	}

	@Override
	public JSONArray getHashBaseValue(String hash) {
		System.out.println("getScanDataCount>>>>>" + hash);
		JSONArray array1 = new JSONArray();
		JSONObject jas = new JSONObject();

		try {
			// Fetch the count of all rows
			Object allResult = sessionFactory.getCurrentSession()
					.createSQLQuery("SELECT COUNT(*) as count FROM scandata WHERE sha256 = :hash")
					.setParameter("hash", hash).uniqueResult();
			long allCount = allResult != null ? ((Number) allResult).longValue() : 0;
			jas.put("allCount", allCount);

			// Fetch the count of malicious rows
			Object maliciousResult = sessionFactory.getCurrentSession()
					.createSQLQuery(
							"SELECT COUNT(*) as count FROM scandata WHERE Result <> 'No Result' AND sha256 = :hash")
					.setParameter("hash", hash).uniqueResult();
			long malaciousCount = maliciousResult != null ? ((Number) maliciousResult).longValue() : 0;
			jas.put("malaciousCount", malaciousCount);

			// Fetch the sha256 value
			List<String> sha256List = sessionFactory.getCurrentSession()
					.createSQLQuery("SELECT sha256 FROM scandata WHERE sha256 = :hash").setParameter("hash", hash)
					.list();
			String sha256 = sha256List.isEmpty() ? "N/A" : sha256List.get(0);
			jas.put("sha256", sha256);

			// Fetch the date scanning difference
			List<String> dateScanningList = sessionFactory.getCurrentSession().createSQLQuery(
					"SELECT CONCAT(TIMESTAMPDIFF(HOUR, STR_TO_DATE(Gen_date, '%d/%m/%Y %H:%i:%s'), NOW()), ' hours ago') AS hours_diff FROM scandata WHERE sha256 = :hash LIMIT 1")
					.setParameter("hash", hash).list();
			String datescaning = dateScanningList.isEmpty() ? "N/A" : dateScanningList.get(0);
			jas.put("datescaning", datescaning);

			array1.put(jas);
		} catch (Exception e) {
			e.printStackTrace();
		}

		return array1;
	}

	@Override
	public String saveIntegrationData(String integrationName, String containment, String enrichment,
			String notification, String description, String version, String installation, String imagePath) {
		
//		System.out.println("integrationName:::" + integrationName);
//		System.out.println("enrichment:::" + enrichment);
//		System.out.println("notification:::" + notification);
//		System.out.println("description:::" + description);
//		System.out.println("version:::" + version);
//	    System.out.println("installation:::" + installation);
//		System.out.println("imagePath:::" + imagePath);

		String basePath = "D:/SHUBHAM/SOAR BUSINESS BANK PROJECT/ScanPlus-SOAR/src/main/webapp";
		if (basePath.endsWith("/")) {
			basePath = basePath.substring(0, basePath.length() - 1);
		}

		String relativeImagePath = imagePath.replace(basePath, "");

		relativeImagePath = relativeImagePath.replace("\\", "/");

		if (relativeImagePath.startsWith("/")) {
			relativeImagePath = relativeImagePath.substring(1);
		}
		// System.out.println("relativeImagePath: " + relativeImagePath);

		Integrations integrations = null;
		integrations = new Integrations();

		String result = null;
		try {

			String date = new SimpleDateFormat("dd-MM-yyyy HH:mm:ss").format(new Date());

			integrations.setUpdateddate(date);
			integrations.setIntegration_name(integrationName);
			integrations.setContainment(containment);
			integrations.setEnrichment(enrichment);
			integrations.setNotification(notification);
			integrations.setDescription(description);
			integrations.setVersion(version);
			integrations.setInstallation(installation);
			integrations.setImagepath(relativeImagePath);

			getSession().persist(integrations);

			result = "success";

		} catch (Exception e) {
			e.printStackTrace();
		}
		return result;
	}

	
	@Override
	public String sendRequestofServer1(String requerdstr) {
		String result = null;
		try {
			String data[] = requerdstr.split("-");
			String max_srno = data[0];
			String request_count = data[1];
			int MaxID = Integer.parseInt(max_srno);
			int count = Integer.parseInt(request_count);

			System.out.println("MaxID:::" + MaxID);
			System.out.println("count:::" + count);

			ArrayList<Integer> list = new ArrayList<Integer>();
			for (int i = MaxID; i > MaxID - count; i--) {
				list.add(i);
			}
			String list1 = list.toString().replace("[", "").replace("]", "");
			List<String> List11 = new ArrayList<>();
			StringTokenizer st = new StringTokenizer(list1, ",");
			while (st.hasMoreTokens()) {
				List11.add(st.nextToken());
			}
			List reqlist = new ArrayList();
			List iplist = new ArrayList();
			Query query3 = sessionFactory.getCurrentSession().createSQLQuery(
					"SELECT IPADDRESS,REQUESTID,STATUS,DATE,SR_NO FROM CurrentRequestStatus WHERE SR_NO = :MaxID");

			System.out.println("query3:::::" + query3);

			query3.setParameterList("MaxID", List11);
			List<Object[]> dataList2 = query3.list();

			for (Object[] newObj1 : dataList2) {
				System.out.println("newObj1:::" + newObj1);
				reqlist.add(newObj1[1].toString());
				iplist.add(newObj1[0].toString());
			}

			HashMap<String, ArrayList<String>> map = new HashMap<>();
			for (int i = 0; i < iplist.size(); i++) {
				String string = iplist.get(i).toString();
				if (map.containsKey(string)) {
					ArrayList<String> temp = map.get(string);
					temp.add(reqlist.get(i).toString());
					map.put(string, temp);
				} else {
					ArrayList<String> temp = new ArrayList<>();
					temp.add(reqlist.get(i).toString());
					map.put(string, temp);
				}
			}

			JSONArray array = new JSONArray();
			JSONObject obj = null;
			for (Map.Entry<String, ArrayList<String>> entry : map.entrySet()) {
				obj = new JSONObject();
				obj.put("ip_address", entry.getKey());
				obj.put("type", "config");
				String[] reqIds = entry.getValue().toArray(new String[0]);
				obj.put("requests", reqIds);
				array.put(obj);
			}
			AgentCommunication com = new AgentCommunication(AppData.SOAR_SERVER_IP,
					Integer.valueOf(AppData.SOAR_SERVER_PORT));

			String response = com.requestFor(array.toString());
			System.out.println("response request to sprequester server == " + response);
			if (response.equalsIgnoreCase("success")) {
				result = "success";
			} else if (response.equalsIgnoreCase("clientfail")) {
				result = "clientfail";
			} else if (response.equalsIgnoreCase("serverfail")) {
				result = "serverfail";
			} else {
				result = "clientfail";
			}
		} catch (Exception e) {
			// TODO: handle exception
			result = "clientfail";
			e.printStackTrace();
			System.out.println("Error in getViewCurrentTask " + e);
		}
		System.out.println();
		return result;
	}

	@Override
	public String requestInsertForAgent1(String jsonString) {

		System.out.println("jsonStringjsonString " + jsonString);

		String insertResult = "";
		try {

			int requestCount = 0;
			String ipaddress = null;
			String requestID = null;
			String action = null;
			String typerules = null;
			String id = null;
			String suspicious = null;
			String password = null;
			String actionType = null;
			String severity = null;
			SimpleDateFormat formatter = new SimpleDateFormat("dd-MM-yyyy HH:mm:ss");
			String ctime = null;
			Date date = null;
			String timestamp = new SimpleDateFormat("dd-MM-yyyy HH:mm:ss").format(new java.util.Date());

			try {
				DateFormat sdf = new SimpleDateFormat("HH:mm:ss");
				date = formatter.parse(timestamp);
				System.out.println("timstamp========" + date);
				ctime = sdf.format(date);
			} catch (Exception e) {
				System.err.println("exception in date convert:" + e);
			}

			System.out.println("ctime::::::" + timestamp);

			JSONArray requestArray = new JSONArray(jsonString);
			for (int i = 0; i < requestArray.length(); i++) {
				JSONObject tempObj = requestArray.getJSONObject(i);
				JSONArray reuestJson = new JSONArray();
				JSONObject requestObject = new JSONObject();
				JSONArray reuestJsonapp = null;

				String type = null;
				if (tempObj.has("requestType")) {
					type = tempObj.getString("requestType").trim();
				}
				if (type == null) {
					continue;
				}

				if (type.contains("SOARAGENT")) {
					ipaddress = tempObj.getString("ipaddress").toString().trim();
					action = tempObj.getString("action").toString().trim();
					typerules = tempObj.getString("typerules").toString().trim();
					id = tempObj.getString("id").toString().trim();
					suspicious = tempObj.getString("suspicious").toString().trim();
					password = tempObj.getString("password").toString().trim();
					actionType = tempObj.getString("actionType").toString().trim();
					timestamp = tempObj.getString("timestamp").toString().trim();
					severity = tempObj.getString("severity").toString().trim();

					requestObject.put("ipaddress", ipaddress);
					requestObject.put("action", action);
					requestObject.put("typerules", typerules);
					requestObject.put("id", id);
					requestObject.put("suspicious", suspicious);
					requestObject.put("password", password);
					requestObject.put("actionType", "Manual");
					requestObject.put("timestamp", timestamp);
					requestObject.put("severity", severity);
					reuestJson.put(requestObject);
					requestCount++;
					requestID = getRequestID();

					String insertResult_1 = dashboard_dao.insertDatatoCurrentTaskStatus(ipaddress, action, typerules,
							reuestJson, requestCount, type, requestID, id, suspicious, password, actionType, timestamp,
							severity);
					insertResult = insertResult_1;

				}

			}

		} catch (Exception e) {
			e.printStackTrace();
			System.out.println("[ERROR] IN requestInsertForAgent " + e);
		}

		return insertResult;
	}

}
