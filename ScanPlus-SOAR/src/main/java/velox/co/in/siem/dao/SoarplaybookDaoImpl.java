package velox.co.in.siem.dao;

import java.io.IOException;
import java.math.BigInteger;
import java.text.SimpleDateFormat;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.Iterator;
import java.util.List;
import java.util.Map;

import org.codehaus.jackson.JsonNode;
import org.codehaus.jackson.map.ObjectMapper;
import org.elasticsearch.action.ActionType;
import org.hibernate.HibernateException;
import org.hibernate.Query;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import velox.co.in.siem.model.Action_report;
import velox.co.in.siem.model.Actionrule_Name;
import velox.co.in.siem.model.CreatePlaybookWorkFlow;
import velox.co.in.siem.model.CurrentRequestStatus;

import velox.co.in.siem.model.Drawflow;
import velox.co.in.siem.model.DrawflowHtml;
import velox.co.in.siem.model.DrawflowInput;
import velox.co.in.siem.model.DrawflowNode;
import velox.co.in.siem.model.DrawflowOutput;
import velox.co.in.siem.model.PlaybookData;
import velox.co.in.siem.model.PlaybookNode;
import velox.co.in.siem.model.Playbook_Data;
import velox.co.in.siem.model.TypeAction;
import velox.co.in.siem.model.seim_playbook_master;
import velox.co.in.siem.service.SoarplaybookDao;
import velox.co.in.siem.model.Connection;

@Repository("soarplaybookDao")
@Transactional

public class SoarplaybookDaoImpl extends AbstractDao<Integer, Playbook_Data> implements SoarplaybookDao {

	@Override
	public String saveplaybook(String playbookname, String playbookdis, String playbookaction, String playbookprocedure,
			String playbookOther, String type) {

		PlaybookData saveplaybook = null;
		saveplaybook = new PlaybookData();

//		seim_playbook_master seim_playbook_master= null;
//		seim_playbook_master = new seim_playbook_master();

		String result = null;
		try {

			saveplaybook.setAction(playbookname);
			saveplaybook.setCategory(playbookdis);
			saveplaybook.setDescription(playbookaction);
			saveplaybook.setFile_name(playbookprocedure);
			saveplaybook.setFile_path(playbookOther);
			saveplaybook.setType(type);
			getSession().persist(saveplaybook);

//			System.out.println("aefaff"+type);

//			seim_playbook_master.setPlaybook_Description(playbookdis);
//			seim_playbook_master.setPlaybook_name(playbookname);
//			DateTimeFormatter dtf = DateTimeFormatter.ofPattern("yyyy/MM/dd HH:mm:ss");  
//			LocalDateTime now = LocalDateTime.now();  
//			seim_playbook_master.setUpdate_time(dtf.format(now));
//			getSession().persist(seim_playbook_master);

			result = "success";

		} catch (Exception e) {
			e.printStackTrace();
		}
		return result;
	}

	@Override
	public String updatePlayBook(String srno, String playbookname, String playbookdis, String playbookAction,
			String playbookProcedure, String playbookOther) {
		// TODO Auto-generated method stub
		String result = null;

		try {
			int sr_no = Integer.parseInt(srno);
//			System.out.println("sr_no=" + sr_no);
//			System.out.println("playbookName=55555555" + playbookname);
//			System.out.println("playbookDis=55555555" + playbookdis);
//			System.out.println("playbookAction=55555555" + playbookAction);

//			JSONArray jsarray = null;
//			Query qry = getSession().createQuery("UPDATE PlaybookData set action=:playbookName,category=:playbookDis,description=:playbookAction,file_name=:playbookProcedure,file_path=:playbookOther where SR_NO=:SR_NO");
//			qry.setParameter("playbookName", playbookName);
//			qry.setParameter("playbookDis", playbookDis);
//			qry.setParameter("playbookAction", playbookAction);
//			qry.setParameter("playbookProcedure", playbookProcedure);
//			qry.setParameter("playbookOther", playbookOther);
//			qry.setParameter("SR_NO", sr_no);

			Query qry = getSession().createQuery(
					"UPDATE Playbook_Data set Playbook_name=:playbookName, description=:playbookDis ,action=:playbookAction, procedure_name=:playbookProcedure,other_steps=:playbookOther where SR_NO=:SR_NO");
			qry.setParameter("SR_NO", sr_no);
			qry.setParameter("playbookName", playbookname);
			qry.setParameter("playbookDis", playbookdis);
			qry.setParameter("playbookAction", playbookAction);
			qry.setParameter("playbookProcedure", playbookProcedure);
			qry.setParameter("playbookOther", playbookOther);
			qry.executeUpdate();
			result = "success";

			int i = qry.executeUpdate();
			if (i > 0) {
				result = "success";
			} else {
				result = "error";
			}

		} catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
		return result;
	}

	@Override
	public String DeletePlaybook(String srno) {
		Query q = getSession().createQuery("Delete from Playbook_Data where SR_NO=:SR_NO");
		q.setParameter("SR_NO", srno);
		int i = q.executeUpdate();
		return "success";
	}

	@Override
	public JSONArray gettopPlaybook() {
		// TODO Auto-generated method stub

		JSONArray array = null;

		List<CreatePlaybookWorkFlow> datalist = getSession().createQuery("From CreatePlaybookWorkFlow").list();

		JSONObject obj = null;
		array = new JSONArray();

		for (CreatePlaybookWorkFlow user_details : datalist) {
			obj = new JSONObject();

			int srno1 = 10;

			obj.put("TopPlaybook",
					"<a   id='view-playbook' name='viewplaybook' value='" + user_details.getPlaybook_name()
							+ "'  onClick='viewplaybook(\"" + user_details.getPlaybook_name() + "\")'>"
							+ user_details.getPlaybook_name() + "</a>");

			String action = user_details.getPlaybook_name();
			System.out.println("Value in Action:::=============" + action);
			array.put(obj);
			srno1++;
		}
//		System.out.println("ARRAY:::" + array);
		return array;

	}

	@Override
	public JSONArray viewPlaybook(String param) {
		JSONArray array = null;

		List<Playbook_Data> datalist = getSession().createQuery("FROM Playbook_Data WHERE action ='" + param + "'")
				.list();

		JSONObject obj = null;
		array = new JSONArray();
		for (Playbook_Data user_details : datalist) {
			obj = new JSONObject();

			int srno1 = user_details.getSr_no();

//			obj.put("Playbook_name", user_details.getAction());
//			obj.put("Playbook_Description", user_details.getDescription());
//			obj.put("Category", user_details.getCategory());
//			obj.put("File_name", user_details.getFile_name());
//			obj.put("File_path", user_details.getFile_path());

			obj.put("PlaybookName", user_details.getPlaybook_name());
			obj.put("description", user_details.getDescription());
			obj.put("action", user_details.getAction());
			obj.put("procedure", user_details.getProcedure_name());
			obj.put("other", user_details.getOther_steps());

			array.put(obj);
		}
		return array;
	}

	@Override
	public JSONArray getTimePerIncident() {
		JSONArray mainjsonArray = new JSONArray();
		JSONArray jsonArray1 = new JSONArray();
		JSONArray jsonArray2 = new JSONArray();
		JSONArray jsonArray3 = new JSONArray();
		try {
			Query query1 = getSession().createSQLQuery("SELECT Network, Phishing, UEBAAlert FROM timeperincident");
			System.out.println("getTimePerIncident query: " + query1);
			List<Object[]> lis = query1.list();

			for (Object[] objects : lis) {
				int Network = Integer.parseInt(objects[0].toString());
				int Phishing = Integer.parseInt(objects[1].toString());
				int UEBAAlert = Integer.parseInt(objects[2].toString());
				jsonArray1.put(Integer.valueOf(Network));
				jsonArray2.put(Integer.valueOf(Phishing));
				jsonArray3.put(Integer.valueOf(UEBAAlert));
			}
			mainjsonArray.put(jsonArray1);
			mainjsonArray.put(jsonArray2);
			mainjsonArray.put(jsonArray3);
			System.out.println("mainjsonArray==" + mainjsonArray);
		} catch (Exception e) {
			System.out.println("Exception in getTimePerIncident method: " + e);
		}
		return mainjsonArray;
	}

	@Override
	public JSONArray getFaultsCount() {
		// TODO Auto-generated method stub
		JSONArray mainjsonArray = null;
		mainjsonArray = new JSONArray();
		JSONObject jsonobj = null;
		try {
			Query query1 = getSession()
					.createSQLQuery("SELECT Network_Security,Cloud_Security,Endpoint_Security FROM incidentfault");
			System.out.println("getFaultsCount query: " + query1);
			List<Object[]> lis = query1.list();

			for (Object[] objects : lis) {
				jsonobj = new JSONObject();
				int Network_Security = Integer.parseInt(objects[0].toString());
				int Cloud_Security = Integer.parseInt(objects[1].toString());
				int Endpoint_Security = Integer.parseInt(objects[2].toString());
				jsonobj.put("Network_Security", Network_Security);
				jsonobj.put("Cloud_Security", Cloud_Security);
				jsonobj.put("Endpoint_Security", Endpoint_Security);
				mainjsonArray.put(jsonobj);
			}

			System.out.println("mainjsonArray1==" + mainjsonArray);
		} catch (Exception e) {
			System.out.println("Exception in getFaultsCount method: " + e);
		}
		return mainjsonArray;
	}

	@Override
	public JSONArray getAutomationRatio() {
		// TODO Auto-generated method stub
		JSONArray mainjsonArray = null;
		mainjsonArray = new JSONArray();
		JSONArray jsonArray1 = null;
		jsonArray1 = new JSONArray();
		try {
			Query query1 = getSession().createSQLQuery("SELECT FullyAutoamted,PartiallyAutomated FROM AutomationRatio");
			System.out.println("getAutomationRatio query: " + query1);
			List<Object[]> lis = query1.list();

			for (Object[] objects : lis) {
				int FullyAutoamted = Integer.parseInt(objects[0].toString());
				int PartiallyAutomated = Integer.parseInt(objects[1].toString());
				jsonArray1.put(FullyAutoamted);
				jsonArray1.put(PartiallyAutomated);
			}
			mainjsonArray.put(jsonArray1);
			System.out.println("mainjsonArray1==" + mainjsonArray);
		} catch (Exception e) {
			System.out.println("Exception in getAutomationRatio method: " + e);
		}
		return mainjsonArray;
	}

	@Override
	public JSONArray getFullyAutomationRatio() {
		// TODO Auto-generated method stub
		JSONArray mainjsonArray = null;
		mainjsonArray = new JSONArray();
		JSONArray jsonArray1 = null;
		jsonArray1 = new JSONArray();
		try {
			Query query1 = getSession().createSQLQuery("SELECT FullyAutoamted,PartiallyAutomated FROM AutomationRatio");
			System.out.println("getAutomationRatio query: " + query1);
			List<Object[]> lis = query1.list();

			for (Object[] objects : lis) {
				int FullyAutoamted = Integer.parseInt(objects[0].toString());
				int FullyNotAutoamted = Integer.parseInt(objects[1].toString());
				jsonArray1.put(FullyAutoamted);
				jsonArray1.put(FullyNotAutoamted);
			}
			mainjsonArray.put(jsonArray1);
			System.out.println("mainjsonArray111==" + mainjsonArray);
		} catch (Exception e) {
			System.out.println("Exception in getAutomationRatio method: " + e);
		}
		return mainjsonArray;
	}

	@Override
	public JSONArray getPartiallyAutomationRatio() {
		// TODO Auto-generated method stub
		JSONArray mainjsonArray = null;
		mainjsonArray = new JSONArray();
		JSONArray jsonArray1 = null;
		jsonArray1 = new JSONArray();
		try {
			Query query1 = getSession().createSQLQuery("SELECT FullyAutoamted,PartiallyAutomated FROM AutomationRatio");
			System.out.println("getAutomationRatio query: " + query1);
			List<Object[]> lis = query1.list();

			for (Object[] objects : lis) {
				int PartiallyNotAutomated = Integer.parseInt(objects[0].toString());
				int PartiallyAutomated = Integer.parseInt(objects[1].toString());
				jsonArray1.put(PartiallyNotAutomated);
				jsonArray1.put(PartiallyAutomated);
			}
			mainjsonArray.put(jsonArray1);
			System.out.println("mainjsonArray1111==" + mainjsonArray);
		} catch (Exception e) {
			System.out.println("Exception in getAutomationRatio method: " + e);
		}
		return mainjsonArray;
	}

	@Override
	public JSONArray getIncidentInvistigation() {
		// TODO Auto-generated method stub
		JSONArray mainjsonArray = null;
		mainjsonArray = new JSONArray();
		JSONObject jsonobj = null;
		try {
			Query query1 = getSession().createSQLQuery(
					"SELECT TrackingID,SeverityPriority,IncidentType,DetectionMethod,InternalHost,EmailRecipient,Username FROM incidentinvistigation");
			System.out.println("getFaultsCount query: " + query1);
			List<Object[]> lis = query1.list();

			for (Object[] objects : lis) {
				jsonobj = new JSONObject();
				jsonobj.put("TrackingID", objects[0].toString());
				if (objects[1].toString().equalsIgnoreCase("Critical")) {
					jsonobj.put("SeverityPriority", "<span style='color: red;'>" + objects[1].toString() + "</span>");
				} else if (objects[1].toString().equalsIgnoreCase("High")) {
					jsonobj.put("SeverityPriority",
							"<span style='color: orange;'>" + objects[1].toString() + "</span>");
				} else {
					jsonobj.put("SeverityPriority", objects[1].toString());
				}
				jsonobj.put("IncidentType", objects[2].toString());
				jsonobj.put("DetectionMethod", objects[3].toString());
				jsonobj.put("InternalHost", objects[4].toString());
				jsonobj.put("EmailRecipient", objects[5].toString());
				jsonobj.put("Username", objects[6].toString());

				mainjsonArray.put(jsonobj);
			}

			System.out.println("mainjsonArray1==" + mainjsonArray);
		} catch (Exception e) {
			System.out.println("Exception in getFaultsCount method: " + e);
		}
		return mainjsonArray;
	}

//	@Override
//	public JSONArray getPlaybookResponse(String rulestatus, String timerange) {
//		JSONArray array = new JSONArray();
//		Query query = null;
//
//		if (timerange.equals("Today")) {
//			// Only changed the condition here to match last 24 hours
//			query = getSession().createQuery("FROM CurrentRequestStatus WHERE ACTIONTYPE = 'Automation' "
//					+ "AND STR_TO_DATE(DATE, '%d-%m-%Y %H:%i:%s') >= (CURRENT_TIMESTAMP - INTERVAL 24 HOUR)");
//		} else if (timerange.equals("7d")) {
//			query = getSession().createQuery("FROM CurrentRequestStatus WHERE ACTIONTYPE = 'Automation' "
//					+ "AND STR_TO_DATE(DATE, '%d-%m-%Y %H:%i:%s') >= CURRENT_DATE - 7");
//		} else if (timerange.equals("30d")) {
//			query = getSession().createQuery("FROM CurrentRequestStatus WHERE ACTIONTYPE = 'Automation' "
//					+ "AND STR_TO_DATE(DATE, '%d-%m-%Y %H:%i:%s') >= CURRENT_DATE - 30");
//		} else if (timerange.equals("1h")) {
//			query = getSession().createQuery("FROM CurrentRequestStatus WHERE ACTIONTYPE = 'Automation' "
//					+ "AND STR_TO_DATE(DATE, '%d-%m-%Y %H:%i:%s') >= CURRENT_TIMESTAMP - 1/24");
//		} else {
//			query = getSession().createQuery("FROM CurrentRequestStatus WHERE ACTIONTYPE = 'Automation'");
//		}
//
//		@SuppressWarnings("unchecked")
//		List<CurrentRequestStatus> datalist = query.list();
//
//		for (CurrentRequestStatus user_details : datalist) {
//			JSONObject obj = new JSONObject();
//
//			String ResponseTime = "";
//			try {
//				if (user_details.getDATE() != null) {
//					Date parsedDate = new SimpleDateFormat("dd-MM-yyyy HH:mm:ss").parse(user_details.getDATE());
//					ResponseTime = new SimpleDateFormat("dd-MM-yyyy HH:mm:ss").format(parsedDate);
//				}
//			} catch (Exception e) {
//				e.printStackTrace();
//			}
//
//			obj.put("getACTIONTYPE", user_details.getACTIONTYPE());
//			obj.put("Playbook", user_details.getACTION());
//			obj.put("TimeStamp", ResponseTime);
//			obj.put("Status", user_details.getSTATUS());
//			array.put(obj);
//		}
//
//		return array;
//	}

	@Override
	public JSONArray getPlaybookResponse(String rulestatus, String timerange) {
	    JSONArray array = new JSONArray();
	    Query query = null;

	    String baseQuery = "FROM CurrentRequestStatus WHERE ACTIONTYPE = 'Automation'";

	    if (timerange.equals("Today")) {
	        query = getSession().createQuery(baseQuery + 
	            " AND STR_TO_DATE(DATE, '%d-%m-%Y %H:%i:%s') >= (CURRENT_TIMESTAMP - INTERVAL 24 HOUR)");
	    } else if (timerange.equals("7d")) {
	        query = getSession().createQuery(baseQuery + 
	            " AND STR_TO_DATE(DATE, '%d-%m-%Y %H:%i:%s') >= CURRENT_DATE - 7");
	    } else if (timerange.equals("30d")) {
	        query = getSession().createQuery(baseQuery + 
	            " AND STR_TO_DATE(DATE, '%d-%m-%Y %H:%i:%s') >= CURRENT_DATE - 30");
	    } else if (timerange.equals("1h")) {
	        query = getSession().createQuery(baseQuery + 
	            " AND STR_TO_DATE(DATE, '%d-%m-%Y %H:%i:%s') >= CURRENT_TIMESTAMP - INTERVAL 1 HOUR");
	    } else {
	        query = getSession().createQuery(baseQuery);
	    }

	    @SuppressWarnings("unchecked")
	    List<CurrentRequestStatus> datalist = query.list();

	    SimpleDateFormat sdf = new SimpleDateFormat("dd-MM-yyyy HH:mm:ss");

	    for (CurrentRequestStatus crs : datalist) {
	        JSONObject obj = new JSONObject();

	        String eventTime = "";
	        String closureTime = "";

	        try {
	            if (crs.getDATE() != null && !crs.getDATE().trim().isEmpty()) {
	                Date d = sdf.parse(crs.getDATE());
	                eventTime = sdf.format(d);
	            }
	        } catch (Exception e) { /* ignore */ }

	        try {
	            if (crs.getCLOSURE_TIME() != null && !crs.getCLOSURE_TIME().trim().isEmpty()) {
	                Date d = sdf.parse(crs.getCLOSURE_TIME());
	                closureTime = sdf.format(d);
	            }
	        } catch (Exception e) { /* ignore */ }

	        obj.put("getACTIONTYPE", nullToEmpty(crs.getACTIONTYPE()));
	        obj.put("Playbook", nullToEmpty(crs.getACTION()));
	        obj.put("TimeStamp", eventTime);
	        obj.put("Status", nullToEmpty(crs.getSTATUS()));
	        obj.put("Suspicious", nullToEmpty(crs.getSUSPICIOUS()));
	        obj.put("ClosureTime", closureTime);
	        obj.put("TypeRule", nullToEmpty(crs.getTYPE_RULES()));
	        obj.put("IPAddress", nullToEmpty(crs.getIPADDRESS()));

	        array.put(obj);
	    }
         System.out.println("arrayplaybok"+array);
	    return array;
	}

	// Helper to avoid null in JSON
	private String nullToEmpty(String val) {
	    return val == null ? "" : val;
	}
	
	
	@Override
	public JSONArray getcompletedplaybook() {
		// TODO Auto-generated method stub
		JSONArray array = new JSONArray();

//		List<CurrentRequestStatus> datalist = getSession().createQuery(
//				"FROM CurrentRequestStatus WHERE STATUS LIKE '%Successfully%' AND STR_TO_DATE(DATE, '%d-%m-%Y') = CURRENT_DATE()")
//				.list();

		List<CurrentRequestStatus> datalist = getSession().createQuery(
				"FROM CurrentRequestStatus WHERE status LIKE '%Successfully%' AND actionType = 'Automation'",
				CurrentRequestStatus.class).list();

//		JSONArray obj = null;
//		array = new JSONArray();  

		for (CurrentRequestStatus user_details : datalist) {
			JSONArray array1 = new JSONArray();

//			int srno1 = 10;
//			array1.put(user_details.getSr_no());	
			array1.put(user_details.getACTION());
			array1.put(user_details.getTYPE_RULES());
			array1.put(user_details.getDATE());
			array1.put(user_details.getACTIONTYPE());
			array1.put(user_details.getSTATUS());

//			obj.put("Activation", user_details.getActivation());
//			obj.put("TimeStamp",user_details.getStart_time());
//			obj.put("Status", user_details.getStatus());
//          obj.put("Type", user_details.getType());
//			obj.put("Instance", user_details.getInstance());
//          String action = user_details.getAction();
//          System.out.println("Value in Action:::============="+action);

			array.put(array1);
//			srno1++;
		}
//		System.out.println("ARRAY:::" + array);
		return array;
	}

	@Override
	public String saveplaybook1(String playbookname, String playbookdis, String playbookaction,
			String playbookprocedure, String playbookOther, String type) {

		Playbook_Data saveplaybook = null;
		saveplaybook = new Playbook_Data();
		String result = null;
		try {

			saveplaybook.setSelect_type(type);
			saveplaybook.setPlaybook_name(playbookname);
			saveplaybook.setDescription(playbookdis);
			saveplaybook.setProcedure_name(playbookprocedure);
			saveplaybook.setAction(playbookaction);
			saveplaybook.setOther_steps(playbookOther);
			getSession().persist(saveplaybook);

//			System.out.println("aefaffplaybookaction " + playbookaction);
//			System.out.println("aefaffplaybookdis " + playbookdis);
//			System.out.println("aefaffplaybookOther " + playbookOther);
//			System.out.println("aefaffplaybookprocedure " + playbookprocedure);
//			System.out.println("aefaffplaybookname " + playbookname);
//			System.out.println("aefafftype" + type);

			result = "success";

		} catch (Exception e) {
			e.printStackTrace();
		}
		return result;
	}

	@Override
	public String updatePlayBooWorkFlowSave(String id, String playbookData) {
		String result = null;

		try {
			int id1 = Integer.parseInt(id);
			System.out.println("idsave:::=" + id1);
//			
			Query qry = getSession()
					.createQuery("UPDATE CreatePlaybookWorkFlow set playbookData=:PlaybookData where PlaybookId=:Id");

			qry.setParameter("PlaybookData", playbookData);

			qry.setParameter("Id", id1);
			qry.executeUpdate();
			result = "success";
			int i = qry.executeUpdate();
			if (i > 0) {
				result = "success";
			} else {
				result = "error";
			}

		} catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
		return result;
	}

	@Override
	public String savePlaybookWorkflow(String playbookName, String type, String description, String tag,
			String playbookStatus, String playbookUser) {

//		System.out.println("description:::" + description);
//		System.out.println("tag:::" + tag);
//		System.out.println("type:::" + type);
//		System.out.println("description:::" + description);
//		System.out.println("playbookStatus:::" + playbookStatus);
//		// System.out.println("date:::" + date);
//		System.out.println("playbookUser:::" + playbookUser);

		CreatePlaybookWorkFlow createPlaybookWorkFlow = null;
		createPlaybookWorkFlow = new CreatePlaybookWorkFlow();

		String result = null;
		try {

			String date = new SimpleDateFormat("dd-MM-yyyy HH:mm:ss").format(new Date());

			createPlaybookWorkFlow.setDate(date);
			createPlaybookWorkFlow.setDescription(description);
			createPlaybookWorkFlow.setPlaybookStatus(playbookStatus);
			createPlaybookWorkFlow.setPlaybookType(type);
			createPlaybookWorkFlow.setTags(tag);
			createPlaybookWorkFlow.setPlaybook_name(playbookName);
			createPlaybookWorkFlow.setPlaybookUser(playbookUser);

			getSession().persist(createPlaybookWorkFlow);

			result = "success";

		} catch (Exception e) {
			e.printStackTrace();
		}
		return result;
	}

	@Override
	public String savePlaybookNode(String nodeName, String integration, String type, String action, String actionType,
			String field) {

		System.out.println("nodeName:::" + nodeName);
		System.out.println("integration:::" + integration);
		System.out.println("field:::" + field);

		PlaybookNode playbookNode = null;
		playbookNode = new PlaybookNode();

		String result = null;
		try {
			Session session = getSession();
			Query existingNodeQuery = session
					.createQuery("SELECT COUNT(*) FROM PlaybookNode WHERE nodeName = :nodeName")
					.setParameter("nodeName", nodeName);
			Long existingNodeCount = (Long) existingNodeQuery.uniqueResult();

			if (existingNodeCount == 0) {

				playbookNode.setNodeName(nodeName);
				playbookNode.setIntegration(integration);
				playbookNode.setType(type);
				playbookNode.setAction(action);
				playbookNode.setActionType(actionType);
				playbookNode.setFields(field);

				Query maxIdQuery = session.createSQLQuery("SELECT MAX(PlaybookId) FROM createplaybook");
				Integer maxId = (Integer) maxIdQuery.uniqueResult();

				if (maxId != null) {
					Query playbookQuery = session
							.createSQLQuery("SELECT * FROM createplaybook WHERE PlaybookId = :maxId")
							.setParameter("maxId", maxId);
					List<Object[]> results = playbookQuery.list();

					for (Object[] row : results) {
						Object playbookId = row[0];
						Object description = row[1];
						Object playbookData = row[2];
						Object playbookStatus = row[3];
						Object playbookType = row[4];
						Object tags = row[5];
						Object playbookName = row[6];
						// Object playbookStatus = row[7];

						CreatePlaybookWorkFlow playbook = new CreatePlaybookWorkFlow();

						playbook.setPlaybookId((Integer) playbookId);

						playbook.setDescription((String) description);
						playbook.setPlaybookData((String) playbookData);
						playbook.setPlaybookStatus((String) playbookStatus);
						playbook.setPlaybookType((String) playbookType);
						playbook.setTags((String) tags);
						playbook.setPlaybook_name((String) playbookName);

						playbookNode.setCreatePlaybookWorkFlow(playbook);

					}

					session.persist(playbookNode);
//		        transaction.commit();
					result = "success";
				} else {

					result = "error";

				}
			} else {
				// Node name already exists, return error
				result = "exists";
			}

		} catch (Exception e) {
			e.printStackTrace();

		}
		return result;
	}

	@Override
	public String saveDrawFlowData(String nodeName) {
		String result = "";
		Session session = null;
		Transaction transaction = null;

		try {
			session = getSession(); // Assuming getSession() returns a valid Hibernate Session
			transaction = session.beginTransaction();

			// Retrieve the max playbook ID
			Integer maxId = (Integer) session.createSQLQuery("SELECT MAX(PlaybookId) FROM createplaybook")
					.uniqueResult();

			if (maxId != null) {
				// Fetch the corresponding playbook
				CreatePlaybookWorkFlow playbook = session.get(CreatePlaybookWorkFlow.class, maxId);

				if (playbook != null) {
					// Parse JSON using ObjectMapper
					ObjectMapper objectMapper = new ObjectMapper();
					JsonNode rootNode = objectMapper.readTree(nodeName);
					JsonNode dataNode = rootNode.path("drawflow").path("Home").path("data");

					Drawflow drawflow = new Drawflow();
					drawflow.setName("Home");
					// drawflow.setCreatePlaybookWorkFlow(playbook);
//	                session.save(drawflow);  
//	                session.flush(); 
//	                
//	                Long drawflowId = drawflow.getId();  
//	                System.out.println("drawflowId:::" + drawflowId);

					List<DrawflowNode> drawflowNodes = new ArrayList<>();

					// Iterate over nodes
					Iterator<Map.Entry<String, JsonNode>> dataNodeIterator = dataNode.getFields();
					while (dataNodeIterator.hasNext()) {
						Map.Entry<String, JsonNode> entry = dataNodeIterator.next();
						JsonNode node = entry.getValue();

						DrawflowNode drawflowNode = new DrawflowNode();
						drawflowNode.setName(node.path("name").asText());
						drawflowNode.setClassName(node.path("class").asText());
						drawflowNode.setTypenode(node.path("typenode").asBoolean());
						drawflowNode.setPosX(node.path("pos_x").asDouble());
						drawflowNode.setPosY(node.path("pos_y").asDouble());

						drawflowNode.setDrawflow(drawflow);

						// Set HTML content if available
						JsonNode htmlNode = node.path("html");
						if (!htmlNode.isMissingNode() && htmlNode.isObject()) {
							DrawflowHtml drawflowHtml = new DrawflowHtml();
							drawflowHtml.setIntegration(htmlNode.path("Integration").asText());
							drawflowHtml.setAction(htmlNode.path("Action").asText());
							drawflowHtml.setFields(htmlNode.path("Fields").asText());
							drawflowHtml.setManualFields(htmlNode.path("ManualFields").asText());
							drawflowHtml.setUndefinedField(htmlNode.path("undefined").asText());
							// drawflow.setId(drawflowId);
							drawflowNode.setHtml(drawflowHtml);
							drawflowHtml.setDrawflow(drawflow);
						}

						// Set inputs
						List<DrawflowInput> inputs = new ArrayList<>();
						JsonNode inputsNode = node.path("inputs");
						if (inputsNode.isObject()) {
							Iterator<Map.Entry<String, JsonNode>> inputsIterator = inputsNode.getFields();
							while (inputsIterator.hasNext()) {
								Map.Entry<String, JsonNode> inputEntry = inputsIterator.next();
								DrawflowInput drawflowInput = new DrawflowInput();
								drawflowInput.setName(inputEntry.getKey());
								drawflowInput.setNode(drawflowNode);

								// Set connections for inputs
								JsonNode connectionsNode = inputEntry.getValue().path("connections");
								Iterator<JsonNode> connectionsIterator = connectionsNode.getElements();
								while (connectionsIterator.hasNext()) {
									JsonNode connectionNode = connectionsIterator.next();
									Connection connection = new Connection();
									connection.setNode(connectionNode.path("node").asLong());

									connection.setInputOrOutput("input");
									connection.setInput(drawflowInput);
									connection.setDrawflow(drawflow);
									session.save(connection); // Save connection within the same transaction
								}

								inputs.add(drawflowInput);
							}
						}
						drawflowNode.setInputs(inputs);

						// Set outputs
						List<DrawflowOutput> outputs = new ArrayList<>();
						JsonNode outputsNode = node.path("outputs");
						if (outputsNode.isObject()) {
							Iterator<Map.Entry<String, JsonNode>> outputsIterator = outputsNode.getFields();
							while (outputsIterator.hasNext()) {
								Map.Entry<String, JsonNode> outputEntry = outputsIterator.next();
								DrawflowOutput drawflowOutput = new DrawflowOutput();
								drawflowOutput.setName(outputEntry.getKey());
								drawflowOutput.setNode(drawflowNode);

								// Set connections for outputs
								JsonNode connectionsNode = outputEntry.getValue().path("connections");
								Iterator<JsonNode> connectionsIterator = connectionsNode.getElements();
								while (connectionsIterator.hasNext()) {
									JsonNode connectionNode = connectionsIterator.next();
									Connection connection = new Connection();
									connection.setNode(connectionNode.path("node").asLong());
									connection.setInputOrOutput("output");
									connection.setOutput(drawflowOutput);
									connection.setDrawflow(drawflow);

									session.save(connection); // Save connection within the same transaction
								}

								outputs.add(drawflowOutput);
							}
						}
						drawflowNode.setOutputs(outputs);

						session.save(drawflowNode); // Save DrawflowNode within the same transaction
						drawflowNodes.add(drawflowNode);
					}

					drawflow.setNodes(drawflowNodes);
					session.save(drawflow); // Save Drawflow within the same transaction

					// transaction.commit(); // Commit transaction after all saves
					result = "success";
				} else {
					result = "error: playbook not found";
				}
			} else {
				result = "error: no playbook available";
			}
		} catch (IOException e) {
			System.out.println("Error parsing JSON: " + e.getMessage());
			e.printStackTrace();
			result = "error: JSON parsing failed";

		} catch (HibernateException e) {
			System.out.println("Hibernate Exception: " + e.getMessage());
			e.printStackTrace();
			result = "error: Hibernate operation failed";

		}

		System.out.println("result: " + result);
		return result;
	}

	@Override
	public String updatePlaybookNode(String sr_no, String nodeName, String integration, String type, String action,
			String actionType, String fieldManual, String fieldAutomation) {
		String result = null;

		try {
			// Parse sr_no to an integer
			int id3 = Integer.parseInt(sr_no);
			System.out.println("idsave:::=" + id3);

			// Create update query
			Query qry = getSession().createQuery("UPDATE PlaybookNode SET NodeName=:nodeName, "
					+ "Integration=:integration, Type=:type, Action=:action, ActionType=:actionType, fields=:fieldName  WHERE PlaybookNodeId=:id");

			System.out.println("qry playbook Updateddd:::" + qry);
			// Set parameters
			qry.setParameter("nodeName", nodeName);
			qry.setParameter("integration", integration);
			qry.setParameter("type", type);
			qry.setParameter("action", action);
			qry.setParameter("id", id3);
			qry.setParameter("actionType", actionType);

			if (actionType.equalsIgnoreCase("Manual")) {

				qry.setParameter("fieldName", fieldManual);
			} else {
				qry.setParameter("fieldName", fieldAutomation);
			}

			// Execute update query
			int i = qry.executeUpdate();
			System.out.println("iiiiiiiii" + i);

			// Check if any rows were updated
			if (i > 0) {
				result = "success";
			} else {
				result = "error: no rows updated";
			}

		} catch (NumberFormatException e) {
			e.printStackTrace();
			result = "error: invalid id";
		} catch (Exception e) {
			e.printStackTrace();
			result = "error: " + e.getMessage();
		}
		return result;
	}

	@Override
	public String getRuleName(String sr_no) {
		String output = "";
		try {

			Query queryBranch = getSession()
					.createSQLQuery("select rule_name FROM actionrules WHERE SR_NO='" + sr_no + "'");
			List<String> branches = queryBranch.list();

			for (String branch : branches) {
				output += "<option>" + branch + "</option>";
			}
			System.out.println("Branches: " + output);
		} catch (Exception e) {
			e.printStackTrace();

		}
		System.out.println(output + "output");
		return output;
	}

//	@Override
//	public String getPlaybook() {
//		String output = "";
//		try {
//
//			Query queryPlaybook = getSession().createSQLQuery("select PlaybookName FROM CreatePlaybook");
//			List<String> playbooks = queryPlaybook.list();
//
//			for (String playbook : playbooks) {
//				output += "<option>" + playbook + "</option>";
////				output += "<option value = '" + playbook + "'>" + playbook + "</option>";
//			}
//			System.out.println("playbooks: " + output);
//		} catch (Exception e) {
//			e.printStackTrace();
//
//		}
//		System.out.println(output + "output");
//		return output;
//	}

	@Override
	public String getPlaybook() {
		String output = "";
		try {

			Query queryPlaybook = getSession().createSQLQuery("select PlaybookName FROM CreatePlaybook");
			List<String> playbooks = queryPlaybook.list();

			for (String playbook : playbooks) {
				output += "<option>" + playbook + "</option>";
			}
//			System.out.println("playbooks: " + output);
		} catch (Exception e) {
			e.printStackTrace();

		}
//		System.out.println(output + "output");
		return output;
	}

	@Override
	public String saveAssignPlaybook(String srno, String playbook, String assignPlaybook) {
		System.out.println("sr_no:::" + srno);
		System.out.println("playbook:::" + playbook);
		System.out.println("assignPlaybook:::" + assignPlaybook);

		String result = null;
		try {
			Query query = getSession().createQuery("from Actionrule_Name where SR_NO = :srno");
			query.setParameter("srno", srno);
			List<Actionrule_Name> existingRules = query.list();

			for (Actionrule_Name existingRule : existingRules) {
				existingRule.setPlaybook(assignPlaybook);
				existingRule.setAssignPlaybook(playbook);
				getSession().update(existingRule);
			}
			result = "success";

		} catch (Exception e) {
			e.printStackTrace();
			result = "Error occurred: " + e.getMessage();
		}
		System.out.println("insert configured data " + result);
		return result;
	}

	@Override
	public String updatePlayBookWorkFlowSaveDatabase(String id, String playbookData) {
		String result = null;

		try {
			Long id1 = Long.parseLong(id);
			System.out.println("idsave:::=" + id1);
//			

			Query qry = getSession()
					.createQuery("UPDATE Drawflow set playbookData=:PlaybookData where PlaybookId =:Id");

			qry.setParameter("PlaybookData", playbookData);

			qry.setParameter("Id", id1);
			qry.executeUpdate();
			result = "success";
			int i = qry.executeUpdate();
			if (i > 0) {
				result = "success";
			} else {
				result = "error";
			}

		} catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
		return result;
	}

	@Override
	public String saveDrawFlowDataDatabase(String nodeName) {
		// TODO Auto-generated method stub
		return null;
	}

	@Override
	public String saveActionActivity(String action, String type, String fields, String commnad) {

		System.out.println(
				"actonnewwwwwwwwwwwwwwwwwwwww" + action + "typee " + type + "fields " + fields + "command" + commnad);
		TypeAction typeAction = null;
		typeAction = new TypeAction();

		String result = null;
		try {

			typeAction.setAction_name(action);
			typeAction.setActual_action_name(action);
			typeAction.setType(type);
			typeAction.setFields(fields);
			typeAction.setCommandLine(commnad);

			getSession().persist(typeAction);

			result = "success";

		} catch (Exception e) {
			e.printStackTrace();
		}
		return result;
	}

	@Override
	public String saveNotConfiguredPlaybook(String srno, String playbook) {
		System.out.println("saveNotConfiguredPlaybookSRNO:::" + srno);
		System.out.println("saveNotConfiguredPlaybookPlaybook:::" + playbook);
//		System.out.println("assignPlaybook:::" + assignPlaybook);

		String result = null;
		try {
			Query query = getSession().createQuery("from Actionrule_Name where SR_NO = :srno");
			query.setParameter("srno", srno);
			List<Actionrule_Name> existingRules = query.list();

			for (Actionrule_Name existingRule : existingRules) {
				existingRule.setPlaybook(playbook);
				getSession().update(existingRule);
			}
			result = "success";

		} catch (Exception e) {
			e.printStackTrace();
			result = "Error occurred: " + e.getMessage();
		}
		return result;
	}

}
