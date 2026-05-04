package velox.co.in.siem.dao;

import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Calendar;
import java.util.HashMap;
import java.util.Iterator;
import java.util.List;
import java.util.Map;

import javax.persistence.EntityManager;
import javax.persistence.PersistenceContext;

import javax.servlet.http.HttpServletRequest;

import org.hibernate.Criteria;
import org.hibernate.HibernateException;
import org.hibernate.Query;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.hibernate.exception.ConstraintViolationException;
import org.hibernate.transform.Transformers;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import org.w3c.dom.ls.LSOutput;

import java.math.BigInteger;

import velox.co.in.siem.model.Actionrule_Name;
import velox.co.in.siem.model.Connection;
import velox.co.in.siem.model.CreatePlaybookWorkFlow;
import velox.co.in.siem.model.CurrentRequestStatus;
import velox.co.in.siem.model.Drawflow;
import velox.co.in.siem.model.DrawflowHtml;
import velox.co.in.siem.model.DrawflowInput;
import velox.co.in.siem.model.DrawflowNode;
import velox.co.in.siem.model.DrawflowOutput;
import velox.co.in.siem.model.Integrations;
import velox.co.in.siem.model.PlaybookData;
import velox.co.in.siem.model.PlaybookNode;
import velox.co.in.siem.model.Playbook_Data;
import velox.co.in.siem.model.ScanData;
import velox.co.in.siem.model.TypeAction;
import velox.co.in.siem.model.login_scanplus;

import velox.co.in.siem.model.siem_playbook_task_assign;
import velox.co.in.siem.model.soar_playbook_task_assign_list;
import velox.co.in.siem.model.soar_playbook_automation;
import velox.co.in.siem.model.seim_playbook_detail;
import velox.co.in.siem.model.seim_playbook_master;
import velox.co.in.siem.model.siem_alert_cases;
import velox.co.in.siem.model.siem_alert_cases_list;
import velox.co.in.siem.model.siem_playbook_status;

@Repository("playbookDao")
@Transactional

public class playbookDaoImpl extends AbstractDao<Integer, seim_playbook_master> implements playbookDao {

	@Autowired
	SessionFactory sessionFactory;

	@Override
	public String SaveCreatePlaybook(String playbookname, String playbookDis) {

		seim_playbook_master saveLogin = null;
		saveLogin = new seim_playbook_master();
		String result = null;
		String timeStamp = new SimpleDateFormat("yyyy/MM/dd_HH:mm:ss").format(Calendar.getInstance().getTime());

		try {

			saveLogin.setPlaybook_name(playbookname);
			saveLogin.setPlaybook_Description(playbookDis);
			saveLogin.setUpdate_time(timeStamp);

			getSession().persist(saveLogin);
			result = "success";

		} catch (Exception e) {
			// System.out.println("[ERROR in saveplaybook]" + e);
			e.printStackTrace();
		}

		return result;
	}

	@Override
	public JSONArray addListing() {

		JSONArray array = new JSONArray();

		List<seim_playbook_master> datalist = getSession()
				.createQuery("FROM seim_playbook_master ORDER BY update_time DESC").list();

		JSONObject obj = null;

		for (seim_playbook_master user_details : datalist) {
			obj = new JSONObject();

			obj.put("Name", user_details.getPlaybook_name());
			obj.put("Description", user_details.getPlaybook_Description());
			obj.put("Last_Updated", user_details.getUpdate_time());
			obj.put("Action",
					"<button class=' update-data' data-toggle='modal' data-target='#Scope' data-target='#modelCompany' onclick='Editplaybook(\""
							+ user_details.getSR_NO() + "\")'>" + "<em class='fa fa-pencil'></em></button> ");
			array.put(obj);

		}

		return array;
	}

	
	@Override
	public String playbook_task_assign(String final_playbook_task, String assigntaskto, String username,
			String case_name_data) {

		soar_playbook_task_assign_list saveLogin = null;
		saveLogin = new soar_playbook_task_assign_list();
		String result = null;
		String timeStamp = new SimpleDateFormat("dd-MM-yyyy HH:mm:ss").format(Calendar.getInstance().getTime());
		String output = final_playbook_task.toString();

		// System.out.println("jsooon output" + output);

		try {

			JSONArray array = new JSONArray(output);
			JSONObject job = array.getJSONObject(0);

			String Playbook_name = job.getString("Playbook_name");
			String Playbook_Description = job.getString("Playbook_Description");
			JSONObject job1 = array.getJSONObject(1);
			String Procedure_Time = job1.getString("Procedure_Time");
			String Procedure_detail = job1.getString("Procedure_detail");
			String Procedure_name = job1.getString("Procedure_name");

//			System.out.println("[ERROR in playbook_task_ dataa :::::: " + Playbook_name + " " + Playbook_Description
//					+ " " + Procedure_Time + " " + Procedure_detail + " " + Procedure_name);

			saveLogin.setAssigned_by(username);
			saveLogin.setAssigned_to(assigntaskto);
			saveLogin.setAssigned_to_Time(Procedure_Time);
			saveLogin.setProblem_name(Playbook_name);
			saveLogin.setTask_Detail(Procedure_detail);
			saveLogin.setTask_name(Procedure_name);
			saveLogin.setTime(timeStamp);
			saveLogin.setStatus("Pending");
			saveLogin.setCase_name_data(case_name_data);

			getSession().persist(saveLogin);
			result = "success";

		} catch (Exception e) {
			 System.out.println("[ERROR in playbook_task_assign]" + e);
			e.printStackTrace();
		}
		return result;
	}
	

	@Override
	public JSONArray getloginuser() {
		JSONArray array1 = null;
		array1 = new JSONArray();
		try {

			Query query = getSession().createSQLQuery("Select USERNAME as username from login_scanplus");

			@SuppressWarnings("unchecked")
			List<login_scanplus> dataList = query.setResultTransformer(Transformers.aliasToBean(login_scanplus.class))
					.list();
			for (login_scanplus custList : dataList) {
				JSONArray array = null;
				array = new JSONArray();
				array.put(custList.getUsername());
				array1.put(array);
			}
		} catch (Exception e) {
			e.printStackTrace();
		}
		return array1;
	}

	
	@Override
	public JSONArray addListing(String sr_no) {

		JSONArray array = null;
		JSONArray array1 = new JSONArray();
		JSONArray final_array = new JSONArray();
		JSONArray final_array1 = new JSONArray();

		List<seim_playbook_master> datalist = getSession()
				.createQuery("FROM seim_playbook_master WHERE SR_NO = " + sr_no + "").list();

		JSONObject obj = null;
		JSONObject obj1 = null;

		for (seim_playbook_master user_details : datalist) {
			obj = new JSONObject();
			array = new JSONArray();
			int srno = user_details.getSR_NO();

			obj.put("Playbook_name", user_details.getPlaybook_name());
			obj.put("Playbook_Description", user_details.getPlaybook_Description());
			obj.put("Update_time", user_details.getUpdate_time());
			array.put(obj);

			List<seim_playbook_detail> datalist1 = getSession()
					.createQuery(
							"FROM seim_playbook_detail WHERE playbook_ID = " + srno + " ORDER BY Procedure_Number ASC ")
					.list();

			for (seim_playbook_detail user_details1 : datalist1) {
				obj1 = new JSONObject();

				obj1.put("Procedure_name", user_details1.getProcedure_name());
				obj1.put("Procedure_Number", user_details1.getProcedure_Number());
				obj1.put("Procedure_detail", user_details1.getProcedure_detail());
				obj1.put("Procedure_Time", user_details1.getTime());
				array.put(obj1);

			}
			final_array.put(array);
		}

		// System.out.println("all playbooks data :: " + final_array);

		return final_array;
	}
	

	@Override
	public String SaveCases(String case_Name, String case_priority, String case_Name_duetime, String case_summery,
			String sub_case_name) {

		siem_alert_cases_list saveLogin = null;
		saveLogin = new siem_alert_cases_list();
		String result = null;
		String timeStamp = new SimpleDateFormat("yyyy/MM/dd_HH:mm:ss").format(Calendar.getInstance().getTime());

		try {

			saveLogin.setCase_due_date(case_Name_duetime);
			saveLogin.setCase_name(case_Name);
			saveLogin.setCase_summary(case_summery);
			saveLogin.setTime(timeStamp);
			saveLogin.setCase_threat(case_priority);
			saveLogin.setSub_case_name(sub_case_name);
			getSession().persist(saveLogin);
			result = "success";

		} catch (Exception e) {
			// System.out.println("[ERROR in saveplaybook]" + e);
			e.printStackTrace();
		}
		return result;
	}

	@Override
	public JSONArray getEditPlaybook(String srno) {
		JSONArray array = null;

		List<Playbook_Data> datalist = getSession().createQuery("FROM Playbook_Data WHERE SR_NO = " + srno + "").list();

		JSONObject obj = null;
		array = new JSONArray();
		for (Playbook_Data user_details : datalist) {
			obj = new JSONObject();

			int srno1 = user_details.getSr_no();
			obj.put("srno", user_details.getSr_no());
			obj.put("PlaybookName", user_details.getPlaybook_name());
			obj.put("description", user_details.getDescription());
			obj.put("action", user_details.getAction());
			obj.put("procedure", user_details.getProcedure_name());
			obj.put("other", user_details.getOther_steps());

//			obj.put("Playbook_name", user_details.getAction());
//			obj.put("Playbook_Description", user_details.getDescription());
//			obj.put("Category", user_details.getCategory());
//			obj.put("File_name", user_details.getFile_name());
//			obj.put("File_path", user_details.getFile_path());

			array.put(obj);
//			System.out.println("objjjjjjjjjjj" + obj);
		}
		return array;
	}

	@Override
	public String getPlaybookStatus(String status, String rulename) {
		Playbook_Data saveplaybookstatus = new Playbook_Data();
		String result = null;

		String timeStamp = new SimpleDateFormat("yyyy/MM/dd_HH:mm:ss").format(Calendar.getInstance().getTime());
		Query queryparam = getSession().createSQLQuery(
				"SELECT Playbook_name as rule FROM Playbook_Data WHERE Playbook_name='" + rulename + "'");

		List<Playbook_Data> lisparam = queryparam.list();
		if (lisparam.size() > 0) {
			Query query = getSession()
					.createQuery("UPDATE Playbook_Data SET rulestatus=:status WHERE Playbook_name=:rule_name");
			query.setParameter("status", status);
			query.setParameter("rule_name", rulename);
			int count = query.executeUpdate();

//			System.out.println("count1111111111111  " + count);
			result = "update";

		} else {
			try {
				saveplaybookstatus.setRulestatus(status);
				saveplaybookstatus.setAction(rulename);
				getSession().persist(saveplaybookstatus);
				result = "success";
			} catch (Exception e) {
				System.out.println("[ERROR in saveplaybook]" + e);
				e.printStackTrace();
			}
		}
		return result;
	}

	@Override
	public String getPlaybookAutomationStatus(String status, String rulename) {
		soar_playbook_automation soar_playbook = new soar_playbook_automation();
		String result = null;
		String timeStamp = new SimpleDateFormat("yyyy/MM/dd_HH:mm:ss").format(Calendar.getInstance().getTime());

		Query queryparam = getSession().createSQLQuery(
				"SELECT playbook_name as rule  FROM playbook_automation WHERE playbook_name='" + rulename + "' ");

		List<soar_playbook_automation> lisparam = queryparam.list();
		if (lisparam.size() > 0) {
			Query query = getSession()
					.createSQLQuery("UPDATE playbook_automation SET rulestatus=:status WHERE playbook_name=:rule_name");
			query.setParameter("status", status);
			query.setParameter("rule_name", rulename);
			int count = query.executeUpdate();
//			System.out.println("count" + count);
			result = "update";

		} else {
			try {

				soar_playbook.setRulestatus(status);
				soar_playbook.setPlaybook_name(rulename);
				getSession().persist(soar_playbook);
				result = "success";

			} catch (Exception e) {
				 System.out.println("[ERROR in saveplaybook]" + e);
				e.printStackTrace();
			}
		}
		return result;
	}

	@Override
	public JSONArray getPlaybookRunning() {
//		System.out.println("Playboook>>>>>");
		JSONArray array1 = new JSONArray();
		JSONObject jas = new JSONObject();

		try {
			// Fetch the count of rows where rulestatus is 'enable'
			long enable = ((Number) sessionFactory.getCurrentSession()
					.createSQLQuery("SELECT COUNT(*) as count FROM createplaybook WHERE PlaybookStatus = 'enable'")
					.uniqueResult()).longValue();

			jas.put("enable", enable);

//			long Status = ((Number) sessionFactory.getCurrentSession()
//					.createSQLQuery("SELECT COUNT(*) as running_count FROM playbook_data WHERE status = 'Running'")
//					.uniqueResult()).longValue();
//			jas.put("Status", Status);

			long Instance = ((Number) sessionFactory.getCurrentSession().createSQLQuery(
					"SELECT COUNT(DISTINCT instance) as unique_count FROM playbook_data WHERE instance = 'SIEM'")
					.uniqueResult()).longValue();
			jas.put("Instance", Instance);

//			long Completed = ((Number) sessionFactory.getCurrentSession().createSQLQuery(
//					"SELECT COUNT(*) FROM CurrentRequestStatus WHERE STATUS LIKE '%Successfully%' AND STR_TO_DATE(DATE, '%d-%m-%Y') = CURDATE()")
//					.uniqueResult()).longValue();
//			jas.put("Completed", Completed);

			long completed = ((Number) sessionFactory.getCurrentSession().createSQLQuery(
					"SELECT COUNT(*) FROM CurrentRequestStatus WHERE STATUS LIKE '%Successfully%' AND ACTIONTYPE = 'Automation'")
					.uniqueResult()).longValue();

			jas.put("Completed", completed);

			array1.put(jas);
		} catch (Exception e) {
			System.out.println("Exception in ApplicationUserController EventsAssignListing method: " + e);
			e.printStackTrace();
		}

		return array1;
	}

	@Override
	public JSONArray viewPlaybookWorkflowList(HttpServletRequest request, String counts) {

		JSONArray array = null;
		List<CreatePlaybookWorkFlow> datalist = null;

		if (counts.equalsIgnoreCase("all")) {
			datalist = getSession().createQuery("From CreatePlaybookWorkFlow").list();
		} else if (counts.equalsIgnoreCase("enabled")) {
			datalist = getSession().createQuery("From CreatePlaybookWorkFlow where PlaybookStatus ='enable' ").list();
		} else if (counts.equalsIgnoreCase("disabled")) {
			datalist = getSession().createQuery("From CreatePlaybookWorkFlow where PlaybookStatus= 'disable' ").list();
		}

		JSONObject obj = null;
		array = new JSONArray();

		for (CreatePlaybookWorkFlow user_details : datalist) {
			obj = new JSONObject();

			// int srno1 = 10;

			obj.put("Name", user_details.getPlaybook_name());
			obj.put("Description", user_details.getDescription());
			obj.put("Type", user_details.getPlaybookType());
			obj.put("Date", user_details.getDate());
			obj.put("Id", user_details.getPlaybookId());
			obj.put("PlaybookUser", user_details.getPlaybookUser());

			obj.put("Action",
					"&nbsp;&nbsp;&nbsp;<i style='color: red;cursor: pointer;' class='fa fa-trash' title='Delete Playbook' onclick='DeletePlaybookWorkFlow("
							+ user_details.getPlaybookId() + ")'></i>&nbsp;&nbsp;&nbsp;&nbsp;" + "<a href='"
							+ request.getContextPath() + "/dashboard/drawflow?id=" + user_details.getPlaybookId()
							+ "' <i class='fa fa-eye' style='cursor: pointer;' title='View Playbook'></i></a>");
			String playbookName = user_details.getPlaybook_name();
			String playbookStatus = user_details.getPlaybookStatus();

			obj.put("Status", "<label class='switch' style='transform: scale(0.60);'>"
					+ "<input type='checkbox' id='toggleSwitch' onclick='CheckSlider(this, \""
					+ user_details.getPlaybookId() + "\", \"" + request.getSession().getAttribute("username") + "\")'"
					+ (playbookStatus.equals("enable") ? " checked" : "") + ">"
					+ "<span class='slider round' style='margin-top: 4px; width: 58px; height: 32px;'>"
					+ "<i id='statusIcon' class='" + (playbookStatus.equals("enable") ? "fas fa-check" : "fas fa-times")
					+ "' style='float: " + (playbookStatus.equals("enable") ? "left" : "right") + "; margin-"
					+ (playbookStatus.equals("enable") ? "left" : "right") + ": 9px; margin-top: 11px;'></i>"
					+ "</span></label>");

			array.put(obj);
			// srno1++;
		}

//		System.out.println("ARRAY:::" + array);
		return array;
	}

	public void enablePlaybook(int playbookId, String username) {
		Session session = getSession();
		CreatePlaybookWorkFlow playbook = (CreatePlaybookWorkFlow) session.get(CreatePlaybookWorkFlow.class,
				playbookId);
		if (playbook != null) {
			playbook.setPlaybookStatus("enable");
			playbook.setEnabledBy(username);
			session.update(playbook);
		}
	}

	public static String capitalizeFirstLetter(String input) {
		if (input == null || input.isEmpty()) {
			return input;
		}
		return input.substring(0, 1).toUpperCase() + input.substring(1);
	}

	@Override
	public JSONArray getPlaybookDataList(String id) {

		JSONArray array = null;

		List<CreatePlaybookWorkFlow> datalist = getSession()
				.createQuery("FROM CreatePlaybookWorkFlow where PlaybookId='" + id + "' ").list();

		JSONObject obj = null;
		array = new JSONArray();
		for (CreatePlaybookWorkFlow user_details : datalist) {
			obj = new JSONObject();

			// int id1 = user_details.getId();
			obj.put("id", user_details.getPlaybookId());
			obj.put("PlaybookName", user_details.getPlaybook_name());
			obj.put("PlaybookData", user_details.getPlaybookData());
			obj.put("PlaybookStatus", user_details.getPlaybookStatus());
//			    obj.put("TriggerType", user_details.get);
//			    obj.put("ActionParameter", user_details.getAction_parameters());
//			    obj.put("SourceIP", user_details.getSource_ip());
//			    obj.put("Action", user_details.getAction());

			array.put(obj);
		}
		return array;
	}

	@Override
	public String DeletePlaybookWorkFlow(String id) {
//		System.out.println("iddd:" + id);
		String result = null;
		// Transaction transaction = null;
		try {
			Session session = getSession();

			// DELETE from playbooknode if exists
			Query deletePlaybookNodeQuery = session
					.createSQLQuery("DELETE FROM playbooknode WHERE PlaybookId = :playbookId");
			deletePlaybookNodeQuery.setParameter("playbookId", id);
			int affectedRowsPlaybookNode = deletePlaybookNodeQuery.executeUpdate();

			// **Regardless of affectedRowsPlaybookNode, attempt to delete from
			// createplaybook**
			Query deleteCreatePlaybookQuery = session
					.createSQLQuery("DELETE FROM createplaybook WHERE PlaybookId = :playbookId");
			deleteCreatePlaybookQuery.setParameter("playbookId", id);
			int affectedRowsCreatePlaybook = deleteCreatePlaybookQuery.executeUpdate();

			// **Check only the result of createplaybook deletion**
			if (affectedRowsCreatePlaybook == 1) {
				result = "SUCCESS";
			} else {
				result = "FAIL";
			}

		} catch (Exception e) {
			e.printStackTrace();
			result = "FAIL";
		}
		return result;
	}

	@Override
	public String getTypeAction(String valueofdata, String fieldofdata) {
		String output = "<option value='-1'>--Choose Action--</option>";
		List<String> datalist = null;
		JSONArray array = null;
		if (valueofdata == "") {
			datalist = getSession().createQuery("select type FROM TypeAction").list();
		} else {
			datalist = getSession().createQuery("select action_name FROM TypeAction where type='" + valueofdata + "'")
					.list();
		}

//		System.out.println("###########getTypeAction###############");
		JSONObject obj = null;
		array = new JSONArray();
		for (String deviceType : datalist) {
			output += "<option value='" + deviceType + "'>" + deviceType + "</option>";
		}
//		System.out.println("@@@@@@@@@@getTypeAction@@@@@@@@@@@@@@@ " + output);
		return output;

	}

	@Override
	public String getTypeActionbyfield(String valueofdata) {
		List<String> keys = new ArrayList<>();
		String output = "<option value='-1'>--Choose Field--</option>";

		Query q = getSession().createQuery("select fileds FROM TypeAction where action='" + valueofdata + "'");
//		System.out.println("query::::" + q);
		List<String> list = (List<String>) q.list();
		for (String fields : list) {
			try {
				String stringWithoutBrackets = fields.replaceAll("\\[|\\]", "");
				// Parsing the JSON string into a JSONObject
				JSONObject jsonObject = new JSONObject(fields);

				// Get an iterator for the keys of the JSONObject
				Iterator<String> keysIterator = jsonObject.keys();

				// Iterate over the keys and access corresponding values
				while (keysIterator.hasNext()) {
					String key = keysIterator.next();
//	                String value = jsonObject.getString(key).toString();
//					System.out.println("Key: " + key);
					output += "<option value=" + key + ">" + key + "</option>";

				}

			} catch (JSONException e) {
				// Handle JSON parsing errors
				e.printStackTrace();
			}
		}
		return output;
	}

	@Override
	public String getTypeAtumation(String valueofAutomation) {

//		System.out.println("++++++++++++++++++" + valueofAutomation);

		String output = "<option value='-1'>--Choose Automation Fields--</option>";
		List<String> datalist = null;
		JSONArray array = null;

		// Assuming Hibernate Criteria or HQL is used for querying
		datalist = getSession()
				.createQuery("select fields FROM TypeAction where ActionName='" + valueofAutomation + "'").list();

//		System.out.println("####getTypeAtumation############");
		JSONObject obj = null;
		array = new JSONArray();

		for (String fields : datalist) {

			String[] fieldValues = fields.split(",");

			for (String fieldValue : fieldValues) {

				output += "<option value=\"" + fieldValue + "\">" + fieldValue + "</option>";
			}
		}
//		System.out.println("@@@@@@@@@getTypeAtumation@@@@@@@@@@@@@@@@ " + output);
		return output;
	}

//	@Override
//	public String getPlaybookNode(String sr_no) {
//		String output = "";
//		List<DrawFlowDataPlaybook> datalist = null;
//		JSONArray array = null;
//
//		// Assuming getSession() returns a Hibernate session
//		datalist = getSession().createQuery("FROM DrawFlowDataPlaybook where SR_NO='" + sr_no + "'").list();
//
//		System.out.println("###########getPlaybookNode###############");
//		array = new JSONArray();
//		for (DrawFlowDataPlaybook playbookNode : datalist) {
//			output += "<option value=" + playbookNode.getSr_No() + ">" + playbookNode.getHtml_NodeName() + "_"
//					+ playbookNode.getHtml_Integration() + "_" + playbookNode.getHtml_Type() + "_"
//					+ playbookNode.getHtml_Action() + "_" + playbookNode.getHtml_Fields() + "_"
//					+ playbookNode.getHtml_ManualFields() + "_" + playbookNode.getHtml_AutomationFields() + "</option>";
//		}
//		System.out.println("@@@@@@@@@@getPlaybookNode@@@@@@@@@@@@@@@ " + output);
//		return output;
//	}

	@Override
	public JSONArray getPlaybookNodeSRNO() {
		JSONArray array = null;

		List<PlaybookNode> datalist = getSession().createQuery("FROM PlaybookNode").list();

		JSONObject obj = null;
		array = new JSONArray();
		for (PlaybookNode user_details : datalist) {
			obj = new JSONObject();

			obj.put("id", user_details.getPlaybookNodeId());

			array.put(obj);
		}
		return array;
	}

	@Override
	public String UpdateGetTypeAction(String actionofdata, String sr_no) {
		String output = "<option value='-1'>--Choose Action--</option>";
		List<String> datalist = null;
		JSONArray array = null;

		datalist = getSession().createQuery("select html_Action FROM DrawFlowDataPlaybook where SR_NO='" + sr_no + "'")
				.list();

//		System.out.println("###########UpdateGetTypeAction###############");
		JSONObject obj = null;
		array = new JSONArray();
		for (String deviceType : datalist) {
			output += "<option value=" + deviceType + ">" + deviceType + "</option>";
		}
//		System.out.println("@@@@@@@@@@UpdateGetTypeAction@@@@@@@@@@@@@@@ " + output);
		return output;
	}

	@Override
	public String UpdateGetTypeActionFileds(String updatefieldofdata, String sr_no) {
		String output = "<option value='-1'>--Choose Action--</option>";
		List<String> datalist = null;
		JSONArray array = null;

		datalist = getSession().createQuery("select html_Fields FROM DrawFlowDataPlaybook where SR_NO='" + sr_no + "'")
				.list();

//		System.out.println("###########UpdateGetTypeAction###############");
		JSONObject obj = null;
		array = new JSONArray();
		for (String deviceType : datalist) {
			output += "<option value=" + deviceType + ">" + deviceType + "</option>";
		}
//		System.out.println("@@@@@@@@@@UpdateGetTypeAction@@@@@@@@@@@@@@@ " + output);
		return output;
	}

	@Override
	public String UpdateTypeActionFields(String updatefieldAction, String sr_no) {
//		System.out.println("++++++++++++++++++");
		String output = "";
		List<String> datalist = null;
		JSONArray array = null;

		// datalist = getSession().createQuery("SELECT html_AutomationFields FROM
		// DrawFlowDataPlaybook WHERE SR_NO='"+ sr_no +"'").list();

		datalist = getSession()
				.createQuery("SELECT html_ManualFields FROM DrawFlowDataPlaybook WHERE SR_NO='" + sr_no + "'").list();

//		System.out.println("####UpdateTypeActionFields############");
		JSONObject obj = null;
		array = new JSONArray();

		for (String deviceType : datalist) {
			output += "<option value=" + deviceType + ">" + deviceType + "</option>";
		}
//		System.out.println("@@@@@@@@@@UpdateGetTypeAction@@@@@@@@@@@@@@@ " + output);
		return output;
	}

	
//	@Override
//	public StringBuilder displayPlaybookComponent() {
//		StringBuilder sb = new StringBuilder();
//		
//		try {
//			
//			//DrawFlowDataPlaybook datalist = (DrawFlowDataPlaybook) getSession().createQuery("FROM DrawFlowDataPlaybook where sr_no = 1").uniqueResult();
//			//List<DrawFlowDataPlaybook> datalist =  getSession().createQuery("FROM DrawFlowDataPlaybook where sr_no = 1").list();
//			
//			//for(DrawFlowDataPlaybook user_details : datalist) {
//			
//			sb.append("<div class='choices-wrapper' id='actionContainer'>")
//			  .append("<div class='action-node choose' onclick='showActionModalContent()'>")
//			  .append("<div id='headerAction' class='header'></div>")
//			  .append("<div class='body'>")
//			  .append("<div id='titleAction' class='titleAction'>Enrichment</div>")
//			  .append("<div class='integration' style='display: none;'>SIEM</div>")
//			  .append("<div class='custom-action' style='display: none;'>GetUser</div>")
//			  .append("<input type='hidden' id='connection'  value='1'>")
//			  .append("<input type='hidden'  id='connectionNode'  value='1'>")
//			  .append("<div class='start'>")
//			  .append("<p>")
//			  .append("<span onclick=\"openModal('edit', '" + 1 + "')\"></span>")
//			  .append("<span onclick=\"openModal('plus')\">+</span>")
//			  .append("</p>")
//			  .append("</div>")
//			  .append("</div>")
//			  .append("<div class='footer'></div>")
//			  .append("</div>")
//			  .append("</div>");
//			
//			sb.append("<div class='choices-wrapper' id='actionContainer'>")
//			  .append("<div class='action-node choose' onclick='showActionModalContent()'>")
//			  .append("<div id='headerAction' class='header'></div>")
//			  .append("<div class='body'>")
//			  .append("<div id='titleAction' class='titleAction'>Contaiment</div>")
//			  .append("<div class='integration' style='display: none;'>EDR</div>")
//			  .append("<div class='custom-action' style='display: none;'>GetIP</div>")
//			  .append("<input type='hidden' id='connection'  value='1'>")
//			  .append("<input type='hidden'  id='connectionNode'  value='1'>")
//			  .append("<div class='start'>")
//			  .append("<p>")
//			  .append("<span onclick=\"openModal('edit', '" + 2 + "')\"></span>")
//			  .append("<span onclick=\"openModal('plus')\">+</span>")
//			  .append("</p>")
//			  .append("</div>")
//			  .append("</div>")
//			  .append("<div class='footer'></div>")
//			  .append("</div>")
//			  .append("</div>");
//			//}
//		}catch (Exception e) {
//			e.printStackTrace();
//		}
//		
//		return sb;
//	}

	public JSONObject getPlaybookComponentData(String drawflowId) {
		JSONObject finalObject = new JSONObject();
		JSONObject drawflowObject = new JSONObject();
		JSONObject dataObject = new JSONObject();

		try (Session session = sessionFactory.openSession()) {
			session.beginTransaction();

			// Fetch drawflow details
			List<Object[]> rows = session
					.createSQLQuery("SELECT d.id AS drawflow_id, d.name AS drawflow_name, "
							+ "dn.id AS node_id, dn.name AS node_name, dn.classname AS node_classname, "
							+ "dn.posX AS node_posX, dn.posY AS node_posY, dn.typenode AS node_typenode, "
							+ "dh.action AS html_action, dh.fields AS html_fields, "
							+ "dh.integration AS html_integration, dh.manualFields AS html_manualFields, "
							+ "dh.undefinedField AS html_undefinedField " + "FROM drawflow d "
							+ "LEFT JOIN drawflownode dn ON d.id = dn.drawflow_id "
							+ "LEFT JOIN drawflowhtml dh ON dn.html_id = dh.id " + "WHERE d.id = :drawflowId")
					.setParameter("drawflowId", drawflowId).list();

			// Map to store nodes by ID for quick lookup
			Map<Long, JSONObject> nodeMap = new HashMap<>();

			for (Object[] row : rows) {
				BigInteger nodeIdBigInt = (BigInteger) row[2];
				if (nodeIdBigInt == null) {
					continue; // Skip if nodeId is null
				}
				Long nodeId = nodeIdBigInt.longValue();

				if (!nodeMap.containsKey(nodeId)) {
					JSONObject nodeObject = new JSONObject();
					nodeObject.put("id", nodeId);
					nodeObject.put("name", row[3] != null ? row[3] : JSONObject.NULL);
					nodeObject.put("class", row[4] != null ? row[4] : JSONObject.NULL);
					nodeObject.put("typenode", row[7] != null ? row[7] : JSONObject.NULL);
					nodeObject.put("pos_x", row[5] != null ? row[5] : JSONObject.NULL);
					nodeObject.put("pos_y", row[6] != null ? row[6] : JSONObject.NULL);
					nodeObject.put("data", new JSONObject());
					JSONObject htmlObject = new JSONObject();
					htmlObject.put("Integration", row[10] != null ? row[10] : JSONObject.NULL);
					htmlObject.put("Action", row[9] != null ? row[9] : JSONObject.NULL);
					htmlObject.put("Fields", row[8] != null ? row[8] : JSONObject.NULL);
					htmlObject.put("ManualFields", row[11] != null ? row[11] : JSONObject.NULL);
					htmlObject.put("undefined", row[12] != null ? row[12] : JSONObject.NULL);
					nodeObject.put("html", htmlObject);
					nodeObject.put("inputs", new JSONObject());
					nodeObject.put("outputs", new JSONObject());

					dataObject.put(String.valueOf(nodeId), nodeObject);
					nodeMap.put(nodeId, nodeObject);
				}
			}

			// Fetch connections
			List<Object[]> connections = session
					.createSQLQuery(
							"SELECT id, inputOrOutput, node, input_id, output_id, connectedType , connectedNode "
									+ "FROM connection " + "WHERE drawflow_id = :drawflowId")
					.setParameter("drawflowId", drawflowId).list();

			for (Object[] connection : connections) {
				BigInteger connectionId = (BigInteger) connection[0];
				String inputOrOutput = (String) connection[1];
				BigInteger nodeIdBigInt = (BigInteger) connection[2];
				BigInteger inputIdBigInt = (BigInteger) connection[3];
				BigInteger outputIdBigInt = (BigInteger) connection[4];
				String connectedType = (String) connection[5];
				BigInteger connectedNode = (BigInteger) connection[6];

				if (nodeIdBigInt == null || inputOrOutput == null) {
					continue; // Skip if nodeId or inputOrOutput is null
				}

				Long nodeId = nodeIdBigInt.longValue();
				Long inputId = inputIdBigInt != null ? inputIdBigInt.longValue() : null;
				Long outputId = outputIdBigInt != null ? outputIdBigInt.longValue() : null;

				JSONObject nodeObject = nodeMap.get(nodeId);
				if (nodeObject != null) {
					JSONObject connectionsObject;
					if (inputOrOutput.equals("input")) {
						connectionsObject = nodeObject.getJSONObject("inputs");
						if (!connectionsObject.has("input_1")) {
							connectionsObject.put("input_1", new JSONObject().put("connections", new JSONArray()));
						}
						JSONObject connectionObject = new JSONObject()
								.put("node", connectedNode != null ? connectedNode.toString() : JSONObject.NULL)
								.put("input", connectedType);
						connectionsObject.getJSONObject("input_1").getJSONArray("connections").put(connectionObject);
					} else if (inputOrOutput.equals("output")) {
						connectionsObject = nodeObject.getJSONObject("outputs");
						if (!connectionsObject.has("output_1")) {
							connectionsObject.put("output_1", new JSONObject().put("connections", new JSONArray()));
						}
						JSONObject connectionObject = new JSONObject()
								.put("node", connectedNode != null ? connectedNode.toString() : JSONObject.NULL)
								.put("output", connectedType);
						connectionsObject.getJSONObject("output_1").getJSONArray("connections").put(connectionObject);
					}
				}
			}

			drawflowObject.put("Home", new JSONObject().put("data", dataObject));
			finalObject.put("drawflow", drawflowObject);

			session.getTransaction().commit();

//			System.out.println("finalObject:::" + finalObject);

		} catch (HibernateException e) {
			// Handle Hibernate exceptions appropriately
			System.out.println("Hibernate error while fetching data: " + e);
		}

		return finalObject;
	}

	@Override
	public String UpdateTypeActionFieldsAutomation(String updatefieldAction, String sr_no) {
//		System.out.println("++++++++++++++++++");
		String output = "";
		List<String> datalist = null;
		JSONArray array = null;

		datalist = getSession()
				.createQuery("SELECT html_AutomationFields FROM DrawFlowDataPlaybook WHERE SR_NO='" + sr_no + "'")
				.list();

//		System.out.println("####UpdateTypeActionFieldsAutomation############");
		JSONObject obj = null;
		array = new JSONArray();

		for (String deviceType : datalist) {
			output += "<option value=" + deviceType + ">" + deviceType + "</option>";
		}
//		System.out.println("@@@@@@@@@@UpdateTypeActionFieldsAutomation@@@@@@@@@@@@@@@ " + output);
		return output;
	}

	@Override
	public JSONArray getPlaybookNameAutomation(String playbookName) {
		JSONArray array = null;

		List<CreatePlaybookWorkFlow> datalist = getSession()
				.createQuery("FROM CreatePlaybookWorkFlow where playbookName='" + playbookName + "' ").list();

		JSONObject obj = null;
		array = new JSONArray();
		for (CreatePlaybookWorkFlow user_details : datalist) {
			obj = new JSONObject();

			obj.put("PlaybookName", user_details.getPlaybook_name());
			obj.put("PlaybookStatus", user_details.getPlaybookStatus());

			array.put(obj);
//			System.out.println("getPlaybookNameAutomation::::::: " + obj);
		}
		return array;
	}

	@Override
	public String getPlaybookAutomationStatusChange(String status, String playbookId, String userName) {
		String result = null;

		try {
			Query selectQuery = getSession().createQuery("FROM CreatePlaybookWorkFlow WHERE playbookId = :playbookId");
			selectQuery.setParameter("playbookId", playbookId);
			CreatePlaybookWorkFlow existingPlaybook = (CreatePlaybookWorkFlow) selectQuery.uniqueResult();

			if (existingPlaybook != null) {
				Query updatePlaybookQuery = getSession().createQuery(
						"UPDATE CreatePlaybookWorkFlow SET playbookStatus=:status, enabledBy=:userName WHERE playbookId=:playbookId");
				updatePlaybookQuery.setParameter("status", status);
				updatePlaybookQuery.setParameter("userName", userName);
				updatePlaybookQuery.setParameter("playbookId", playbookId);
				int count = updatePlaybookQuery.executeUpdate();
				result = "update";
			} else {
				CreatePlaybookWorkFlow newPlaybook = new CreatePlaybookWorkFlow();
				newPlaybook.setPlaybookStatus(status);
				newPlaybook.setEnabledBy(userName);
				getSession().persist(newPlaybook);
				result = "success";
			}
		} catch (Exception e) {
			System.out.println("[ERROR in getPlaybookAutomationStatusChange] " + e.getMessage());
			e.printStackTrace();
			result = "error";
		}

		return result;
	}

	public JSONArray getRuleNamePlaybookPichart(String tag) {
		JSONArray dataArray = new JSONArray();
		Session session = getSession(); // Ensure you have a method getSession() that returns a Hibernate Session

		String sql = null;

		// Prepare SQL based on tag
		if ("OS: Windows".equalsIgnoreCase(tag)) {
			sql = "SELECT " + "'Windows' AS tag_name, "
					+ "SUM(CASE WHEN playbook = 'Configured' THEN 1 ELSE 0 END) AS Configured_Count, "
					+ "SUM(CASE WHEN playbook = 'NA' OR playbook IS NULL THEN 1 ELSE 0 END) AS Not_Configured_Count "
					+ "FROM actionrules " + "WHERE tag LIKE '%OS: Windows%' AND tag NOT LIKE '%OS: Linux%'";
		} else if ("OS: Linux".equalsIgnoreCase(tag)) {
			sql = "SELECT " + "'Linux' AS tag_name, "
					+ "SUM(CASE WHEN playbook = 'Configured' THEN 1 ELSE 0 END) AS Configured_Count, "
					+ "SUM(CASE WHEN playbook = 'NA' OR playbook IS NULL THEN 1 ELSE 0 END) AS Not_Configured_Count "
					+ "FROM actionrules " + "WHERE tag LIKE '%OS: Linux%' AND tag NOT LIKE '%OS: Windows%'";
		} else {
			sql = "SELECT " + "'Other' AS tag_name, "
					+ "SUM(CASE WHEN playbook = 'Configured' THEN 1 ELSE 0 END) AS Configured_Count, "
					+ "SUM(CASE WHEN playbook = 'NA' OR playbook IS NULL THEN 1 ELSE 0 END) AS Not_Configured_Count "
					+ "FROM actionrules";
		}

		Query query = session.createSQLQuery(sql);
		List<Object[]> resultList = query.list();

		// Process the results
		for (Object[] result : resultList) {
			JSONObject obj = new JSONObject();
			obj.put("tag", result[0]); // tag_name (Windows/Linux/Other)
			obj.put("configured", ((Number) result[1]).intValue());
			obj.put("notConfigured", ((Number) result[2]).intValue());
			dataArray.put(obj);
		}

		return dataArray;
	}

	@Override
	public JSONArray getRuleNamePlaybookBarchart(String tag) {
		JSONArray dataArray = new JSONArray();
		Session session = getSession();

		String sql;

		if ("OS: Windows".equalsIgnoreCase(tag)) {
			sql = "SELECT " + "COUNT(CASE WHEN severity = 'low' THEN 1 END) AS low_count, "
					+ "COUNT(CASE WHEN severity = 'high' THEN 1 END) AS high_count, "
					+ "COUNT(CASE WHEN severity = 'medium' THEN 1 END) AS medium_count, "
					+ "COUNT(CASE WHEN severity = 'critical' THEN 1 END) AS critical_count "
					+ "FROM actionrules WHERE tag LIKE :tag AND tag NOT LIKE :os";
		} else if ("OS: Linux".equalsIgnoreCase(tag)) {
			sql = "SELECT " + "COUNT(CASE WHEN severity = 'low' THEN 1 END) AS low_count, "
					+ "COUNT(CASE WHEN severity = 'high' THEN 1 END) AS high_count, "
					+ "COUNT(CASE WHEN severity = 'medium' THEN 1 END) AS medium_count, "
					+ "COUNT(CASE WHEN severity = 'critical' THEN 1 END) AS critical_count "
					+ "FROM actionrules WHERE tag LIKE :tag AND tag NOT LIKE :os";
		} else {
			// All data
			sql = "SELECT " + "COUNT(CASE WHEN severity = 'low' THEN 1 END) AS low_count, "
					+ "COUNT(CASE WHEN severity = 'high' THEN 1 END) AS high_count, "
					+ "COUNT(CASE WHEN severity = 'medium' THEN 1 END) AS medium_count, "
					+ "COUNT(CASE WHEN severity = 'critical' THEN 1 END) AS critical_count " + "FROM actionrules";
		}

		Query query = session.createSQLQuery(sql);

		// Set parameters if tag is Windows or Linux
		if ("OS: Windows".equalsIgnoreCase(tag)) {
			query.setParameter("tag", "%OS: Windows%");
			query.setParameter("os", "%OS: Linux%");
		} else if ("OS: Linux".equalsIgnoreCase(tag)) {
			query.setParameter("tag", "%OS: Linux%");
			query.setParameter("os", "%OS: Windows%");
		}

		Object[] result = (Object[]) query.uniqueResult();

		String[] severityNames = { "low", "high", "medium", "critical" };
		int[] counts = new int[result.length];
		for (int i = 0; i < result.length; i++) {
			counts[i] = ((Number) result[i]).intValue();
		}

		for (int i = 0; i < severityNames.length; i++) {
			JSONObject severityData = new JSONObject();
			severityData.put("name", severityNames[i]);
			severityData.put("y", counts[i]);
			dataArray.put(severityData);
		}

		return dataArray;
	}

	@Override
	public JSONArray getPlaybookResponseCount() {

//		System.out.println("Playboook>>>>>");
		JSONArray array1 = new JSONArray();
		JSONObject jas = new JSONObject();

		try {
			// Fetch the count of rows where rulestatus is 'enable'
			long enable = ((Number) sessionFactory.getCurrentSession()
					.createSQLQuery("SELECT COUNT(*) as count FROM createplaybook WHERE PlaybookStatus = 'enable'")
					.uniqueResult()).longValue();

			jas.put("enable", enable);

			long disable = ((Number) sessionFactory.getCurrentSession()
					.createSQLQuery("SELECT COUNT(*) as count FROM createplaybook WHERE PlaybookStatus = 'disable'")
					.uniqueResult()).longValue();
			jas.put("disable", disable);

			long playbook = ((Number) sessionFactory.getCurrentSession()
					.createSQLQuery("SELECT COUNT(*) FROM createplaybook").uniqueResult()).longValue();
			jas.put("playbook", playbook);

			array1.put(jas);
		} catch (Exception e) {
			System.out.println("Exception in ApplicationUserController EventsAssignListing method: " + e);
			e.printStackTrace();
		}

		return array1;
	}

	@Override
	public JSONArray CasePlaybookStatus(String cases) {
		JSONArray dataArray = new JSONArray();
		Session session = getSession(); // Ensure you have a method getSession() that returns a Hibernate Session

		// Prepare the Hibernate SQL Query
		String sql = "SELECT COUNT(CASE WHEN playbook = 'Configured' THEN 1 END) AS configured_count, "
				+ "COUNT(CASE WHEN playbook = 'Not Configured' THEN 1 END) AS not_configured_count FROM actionrules WHERE rule_name = '"
				+ cases + "' ";
		Query query = session.createSQLQuery(sql);

		Object[] result = (Object[]) query.uniqueResult(); // Since the SQL will return exactly one row
//		System.out.println("Result with playbook status counts: " + Arrays.toString(result));

		// Define severity names and their corresponding counts
		String[] playbookStatus = { "Configured", "Not Configured" };
		int[] counts = new int[result.length];
		for (int i = 0; i < result.length; i++) {
			counts[i] = ((Number) result[i]).intValue();
		}

		// Create JSON objects for each severity and its count
		for (int i = 0; i < playbookStatus.length; i++) {
			JSONObject severityData = new JSONObject();
			severityData.put("name", playbookStatus[i]);
			severityData.put("y", counts[i]);
			dataArray.put(severityData);
//			System.out.println("Added severity data: " + severityData);
		}

//		System.out.println("Final data array: " + dataArray);
		return dataArray;
	}

	@Override
	public JSONArray showSelectedCasesInfo(String casename) {
		JSONArray array = null;

		JSONArray final_array = new JSONArray();

		List<Actionrule_Name> datalist = getSession()
				.createQuery("FROM Actionrule_Name WHERE rule_name = '" + casename + "' ").list();

		JSONObject obj = null;

		for (Actionrule_Name user_details : datalist) {
			obj = new JSONObject();
			array = new JSONArray();

			obj.put("SR_NO", user_details.getSr_no());
			obj.put("RuleName", user_details.getRule_Name());
			obj.put("Description", user_details.getDescription());
			obj.put("Severity", user_details.getSeverity());

			array.put(obj);
			final_array.put(array);

		}

		// System.out.println("all case_name_data data :: " + final_array);

		return final_array;

	}

	@Override
	public String getPlaybookUsers() {
		String output = "<option value='-1'>Please Select</option>";
		try {

			Query queryUsers = getSession().createSQLQuery("select username FROM login_scanplus");
			List<String> users = queryUsers.list();

			for (String user : users) {
				output += "<option>" + user + "</option>";
			}
//			System.out.println("users: " + output);
		} catch (Exception e) {
			e.printStackTrace();

		}
//		System.out.println(output + "output");
		return output;
	}

	@Override
	public JSONArray getPlayBookId(String selectedId) {
//		System.out.println("Innn getPlayBookId Dao");
		JSONArray array = null;

		try {
			array = new JSONArray();
			Query q = sessionFactory.getCurrentSession()
					.createSQLQuery("select PlaybookNodeId from playbooknode where PlaybookId='" + selectedId + "' ");

			List<?> Result = q.list();
			for (int i = 0; i < Result.size(); i++) {
//				array = new JSONArray();
				array.put(Result.get(i));
			}

		} catch (Exception e) {
			e.printStackTrace();

		}
//		System.out.println("playbokk idsss " + array);
		return array;
	}

	@Override
	public JSONArray getPlayBookDataByID(String playBid) {

		int srno = Integer.parseInt(playBid);
		JSONArray array1 = new JSONArray();
		try {
			Criteria q1 = sessionFactory.getCurrentSession().createCriteria(PlaybookNode.class);
			// q1.add(Restrictions.eq("vlx_id", crfId));
			q1.add(Restrictions.eq("PlaybookNodeId", srno));
			List<PlaybookNode> playBookList = q1.list();

//			System.out.println("All CI-crfList are::: " + playBookList);
			for (PlaybookNode a : playBookList) {

				JSONArray array = new JSONArray();

				if (a.getNodeName() == null || a.getNodeName().contentEquals("")) {
					array.put("NA");
				} else {
					array.put(a.getNodeName());
				}

				if (a.getIntegration() == null || a.getIntegration().contentEquals("")) {
					array.put("NA");
				} else {
					array.put(a.getIntegration());
				}

				if (a.getType() == null || a.getType().contentEquals("")) {
					array.put("NA");
				} else {
					array.put(a.getType());
				}

				if (a.getAction() == null || a.getAction().contentEquals("")) {
					array.put("NA");
				} else {
					array.put(a.getAction());
				}
				array1.put(array);
			}
		} catch (Exception e) {
			System.out.println("Exception...  " + e);
			e.printStackTrace();
		}

//		System.out.println("final value  " + array1);
		return array1;
	}

	@Override
	public JSONArray getIntegrationplaybook() {
//		System.out.println("Innn getPlayBookId Dao");
		JSONArray array = new JSONArray();
		JSONArray array1 = null;
		JSONArray array2 = null;
		JSONArray array3 = null;

		try {
			array1 = new JSONArray();
			Query q1 = sessionFactory.getCurrentSession()
					.createSQLQuery("select distinct Integration from playbooknode ");

			List<?> Result1 = q1.list();
			for (int i = 0; i < Result1.size(); i++) {
				array1.put(Result1.get(i));
			}

			array2 = new JSONArray();
			Query q2 = sessionFactory.getCurrentSession().createSQLQuery("select distinct Type from playbooknode ");

			List<?> Result2 = q2.list();
			for (int i = 0; i < Result2.size(); i++) {
				array2.put(Result2.get(i));
			}

			array3 = new JSONArray();
			Query q3 = sessionFactory.getCurrentSession().createSQLQuery("select distinct Action from playbooknode ");

			List<?> Result3 = q3.list();
			for (int i = 0; i < Result3.size(); i++) {
				array3.put(Result3.get(i));
			}

			array.put(array1);
			array.put(array2);
			array.put(array3);

		} catch (Exception e) {
			e.printStackTrace();

		}
//		System.out.println("playbokk idsss " + array);
		return array;
	}

	@Override
	public JSONArray getManualInputField(String values) {
//		System.out.println("Innn getPlayBookId Dao");
		JSONArray array = null;

		try {
			array = new JSONArray();
			Query q = sessionFactory.getCurrentSession()
					.createSQLQuery("select distinct fields from playbooknode where ActionType='" + values + "' ");

			List<?> Result = q.list();
			for (int i = 0; i < Result.size(); i++) {
//				array = new JSONArray();
				array.put(Result.get(i));
			}

		} catch (Exception e) {
			e.printStackTrace();

		}
//		System.out.println("playbokk idsss " + array);
		return array;
	}

	@Override
	public JSONArray getAutomationInputField(String values) {
//		System.out.println("Innn getAutomationInputField Dao");
		JSONArray array = null;

		try {
			array = new JSONArray();
			Query q = sessionFactory.getCurrentSession()
					.createSQLQuery("select distinct fields from playbooknode where ActionType='" + values + "' ");

			List<?> Result = q.list();
			for (int i = 0; i < Result.size(); i++) {
//				array = new JSONArray();
				array.put(Result.get(i));
			}

		} catch (Exception e) {
			e.printStackTrace();

		}
//		System.out.println("playbokk idsss " + array);
		return array;
	}

	@Override
	public JSONArray getActionData(String actionName) {
//		System.out.println("Innn getActionDataByType Dao");
		JSONArray array = null;

		try {
			array = new JSONArray();
			Query q = sessionFactory.getCurrentSession()
					.createSQLQuery("select distinct Action from playbooknode where Type='" + actionName + "' ");

			List<?> Result = q.list();
			for (int i = 0; i < Result.size(); i++) {
//				array = new JSONArray();
				array.put(Result.get(i));
			}

		} catch (Exception e) {
			e.printStackTrace();

		}
//		System.out.println("playbokk idsss " + array);
		return array;

	}

	@Override
	public JSONArray getActionsByType(String actionName) {
//		System.out.println("Innn getActionDataByType Dao actionName " + actionName);
		JSONArray array = null;

		try {
			array = new JSONArray();
			Query q = sessionFactory.getCurrentSession()
					.createSQLQuery("select distinct Action from playbooknode where Type='" + actionName + "' ");

			List<?> Result = q.list();
			for (int i = 0; i < Result.size(); i++) {
//				array = new JSONArray();
				array.put(Result.get(i));
			}

		} catch (Exception e) {
			e.printStackTrace();

		}
//		System.out.println("playbokk idsss " + array);
		return array;

	}

	@Override
	public JSONArray getseveritypiechart() {
		JSONArray dataArray = new JSONArray();
		Session session = getSession(); // Ensure you have a method getSession() that returns a Hibernate Session

		// Prepare the Hibernate SQL Query
		String sql = "SELECT " + "COUNT(CASE WHEN severity = 'low' THEN 1 END) AS low_count, "
				+ "COUNT(CASE WHEN severity = 'high' THEN 1 END) AS high_count, "
				+ "COUNT(CASE WHEN severity = 'medium' THEN 1 END) AS medium_count, "
				+ "COUNT(CASE WHEN severity = 'critical' THEN 1 END) AS critical_count " + "FROM vulnerabilityData";
		Query query = session.createSQLQuery(sql);

		Object[] result = (Object[]) query.uniqueResult(); // Since the SQL will return exactly one row
//		System.out.println("Result with severity counts: " + Arrays.toString(result));

		// Define severity names and their corresponding counts
		String[] severityNames = { "low", "high", "medium", "critical" };
		int[] counts = new int[result.length];
		for (int i = 0; i < result.length; i++) {
			counts[i] = ((Number) result[i]).intValue();
		}

		// Create JSON objects for each severity and its count
		for (int i = 0; i < severityNames.length; i++) {
			JSONObject severityData = new JSONObject();
			severityData.put("name", severityNames[i]);
			severityData.put("y", counts[i]);
			dataArray.put(severityData);
//                    System.out.println("Added severity data: " + severityData);
		}

//            System.out.println("Final data array: " + dataArray);
		return dataArray;
	}

	@Override
	public JSONArray getIPaddress() {

//		System.out.println("Innn getActionDataByType Dao actionName ");
		JSONArray array = null;

		try {
			array = new JSONArray();
			Query q = sessionFactory.getCurrentSession()
					.createSQLQuery("select DISTINCT ip_address from vulnerabilityData");

			List<?> Result = q.list();
			for (int i = 0; i < Result.size(); i++) {
//                             array = new JSONArray();
				array.put(Result.get(i));
			}

		} catch (Exception e) {
			e.printStackTrace();

		}
//		System.out.println("playbokk idsss " + array);
		return array;

	}

	@Override
	public String assignTaskWithIncident(String assigntaskto, String username, String case_name_data,
			String incidantinput, String taskID, String description) {

//		System.out.println("desssssssssssssss " + description);

		soar_playbook_task_assign_list saveLogin = null;
		saveLogin = new soar_playbook_task_assign_list();
		String result = null;
		String timeStamp = new SimpleDateFormat("dd-MM-yyyy HH:mm:ss").format(Calendar.getInstance().getTime());

//		System.out.println("jsooon output" + incidantinput);

		try {

			saveLogin.setAssigned_by(username);
			saveLogin.setAssigned_to(assigntaskto);
			saveLogin.setTime(timeStamp);
			saveLogin.setStatus("Pending");
			saveLogin.setCase_name_data(case_name_data);
			saveLogin.setProblem_name(incidantinput);
			saveLogin.setTask_Detail(taskID);
			saveLogin.setTask_name(description);

			getSession().persist(saveLogin);
			result = "success";
//			System.out.println("result+++* " + result);
		} catch (Exception e) {
			 System.out.println("[ERROR in playbook_task_assign]" + e);
			e.printStackTrace();
		}

//		System.out.println("jhnlinl " + result);
		return result;

	}

	public JSONObject displayplaybookDatabase(String drawflowId) {
		// Create a JSONObject to hold the final result
		JSONObject resultJson = new JSONObject();

		// Convert drawflowId to Long
		Long drawflowIdLong = null;
		try {
			drawflowIdLong = Long.parseLong(drawflowId);
		} catch (NumberFormatException e) {
			throw new IllegalArgumentException("Invalid drawflowId format. Expected a numeric value.", e);
		}

		Session session = getSession(); // Assuming you have a method to get Hibernate Session

		// Create the HQL query to select only playbookData
		Query query = session.createQuery("SELECT d.PlaybookData " + "FROM Drawflow d " + "WHERE d.id = :drawflowId")
				.setParameter("drawflowId", drawflowIdLong);

		// Execute the query and get the result
		List<String> playbookDataList = query.list();

		// Assuming there's only one result (unique drawflowId)
		if (!playbookDataList.isEmpty()) {
			// Parse the playbookData JSON string into a JSONObject
			JSONObject playbookDataJson = new JSONObject(playbookDataList.get(0));

			// Extract the drawflow.Home.data structure
			JSONObject drawflow = playbookDataJson.getJSONObject("drawflow");
			JSONObject home = drawflow.getJSONObject("Home");
			JSONObject data = home.getJSONObject("data");

			// Construct the desired JSON structure
			JSONObject transformedJson = new JSONObject();
			transformedJson.put("drawflow", new JSONObject().put("Home", new JSONObject().put("data", data)));

			// Set the transformedJson as the result
			resultJson = transformedJson;
		}

		return resultJson;
	}

	@Override
	public String DeletePlaybookNodeDatabase(String id, String nodename) {
//		System.out.println("idhhhh::::" + id);
//		System.out.println("nodename::::" + nodename);
		String result = null;

		try {
			Session session = getSession();

			Query deleteCreatePlaybookQuery = session
					.createSQLQuery("DELETE FROM playbooknode WHERE NodeName = :nodename");
			deleteCreatePlaybookQuery.setParameter("nodename", nodename);
			int affectedRowsCreatePlaybook = deleteCreatePlaybookQuery.executeUpdate();

			if (affectedRowsCreatePlaybook > 0) {
				result = "SUCCESS";
			} else {
				result = "FAIL";
			}

		} catch (Exception e) {

			e.printStackTrace();
			result = "FAIL";
		}
		return result;
	}

	@Override
	public JSONArray getTestPlaybookData(String playbookName) {

//		System.out.println("playbookName+==" + playbookName);
		JSONArray array = new JSONArray();

		// Constructing the query to retrieve REQUESTJSON
		Query query = getSession().createQuery(
				"SELECT cs.REQUESTJSON FROM CurrentRequestStatus cs WHERE cs.PLAYBOOKNAME = :playbookName");
		query.setParameter("playbookName", playbookName);

		List<String> jsonStrings = query.list();

		for (String jsonStr : jsonStrings) {
			if (jsonStr == null || jsonStr.trim().isEmpty()) {
				continue; // Skip empty or null strings
			}
			try {
				// Check if the JSON string is an array
				if (jsonStr.startsWith("[")) {
					JSONArray jsonArray = new JSONArray(jsonStr);
					for (int i = 0; i < jsonArray.length(); i++) {
						JSONObject obj = jsonArray.getJSONObject(i);
						array.put(obj);
					}
				} else {
					// Otherwise, treat it as a single JSON object
					JSONObject obj = new JSONObject(jsonStr);
					array.put(obj);
				}
			} catch (JSONException e) {
				// Handle JSON parsing exception
				System.err.println("Error parsing JSON string: " + jsonStr);
				e.printStackTrace();
			}
		}

		return array;
	}

	@Override
	public String deletenode(String deleteid) {
//		System.out.println("deleteid: " + deleteid);
		String result = null;
		try {
			Session session = getSession();

			Query deletePlaybooktaskQuery = session
					.createSQLQuery("DELETE FROM playbooknode WHERE PlaybookNodeId = :PlaybookNodeId");
			deletePlaybooktaskQuery.setParameter("PlaybookNodeId", deleteid);
			int affectedRowsPlaybooktask = deletePlaybooktaskQuery.executeUpdate();
			if (affectedRowsPlaybooktask > 0) {
				result = "SUCCESS";
			} else {
				result = "FAIL";
			}
		} catch (Exception e) {
			e.printStackTrace();
			result = "FAIL";
		}
		return result;
	}

	@Override
	public JSONArray getIntegrationList(HttpServletRequest request) {
		JSONArray array = new JSONArray();

		List<Integrations> datalist = getSession().createQuery("From Integrations where Installation ='INSTALLED'")
				.list();

		for (Integrations user_details : datalist) {
			JSONObject obj = new JSONObject();

			obj.put("Name", user_details.getIntegration_name());

			if (user_details.getContainment() != null) {
				obj.put("Containment", user_details.getContainment());
			} else {
				obj.put("Containment", " - ");
			}

			if (user_details.getEnrichment() != null) {
				obj.put("Enrichment", user_details.getEnrichment());
			} else {
				obj.put("Enrichment", " - ");
			}

			if (user_details.getNotification() != null) {
				obj.put("Notification", user_details.getNotification());
			} else {
				obj.put("Notification", " - ");
			}

			obj.put("IntegrationId", user_details.getIntegrationId());

			obj.put("Action",
					"&nbsp;&nbsp;&nbsp;<i style='color: red;cursor: pointer;' class='fa fa-trash' title='Remove Integration' onclick='DeleteIntegration("
							+ user_details.getIntegrationId() + ")'></i>&nbsp;");

			array.put(obj);
		}

//		System.out.println("ARRAY:::" + array);
		return array;
	}

	@Override
	public JSONArray getAppCentral() {
//		System.out.println("Show AppCentral");
		JSONArray array = null;
		JSONArray final_array = new JSONArray();
		List<CreatePlaybookWorkFlow> datalist = getSession().createQuery("FROM CreatePlaybookWorkFlow").list();
		JSONObject obj = null;

		for (CreatePlaybookWorkFlow user_details : datalist) {
			obj = new JSONObject();
			array = new JSONArray();
			obj.put("PlaybookName", user_details.getPlaybook_name());
			obj.put("PlaybookDescription", user_details.getDescription());
			obj.put("PlaybookId", user_details.getPlaybookId());

			array.put(obj);
			final_array.put(array);

		}

//		System.out.println("all AppCentral data :: " + final_array);

		return final_array;
	}

	@Override
	public JSONArray getAppCentralIntegration() {
//		System.out.println("Show AppCentralIntegration");
		JSONArray array = null;
		JSONArray final_array = new JSONArray();
		List<Integrations> datalist = getSession().createQuery("FROM Integrations").list();
		JSONObject obj = null;

		for (Integrations user_details : datalist) {
			obj = new JSONObject();
			array = new JSONArray();
			obj.put("IntegrationName", user_details.getIntegration_name());
			obj.put("Description", user_details.getDescription());
			obj.put("IntegrationId", user_details.getIntegrationId());
			obj.put("Installation", user_details.getInstallation());
			obj.put("UpdatedDate", user_details.getUpdateddate());
			obj.put("Version", user_details.getVersion());
			obj.put("ImagePath", user_details.getImagepath());

			array.put(obj);
			final_array.put(array);

		}

//		System.out.println("all AppCentralIntegration data :: " + final_array);

		return final_array;
	}

	@Override
	public JSONArray getPlaybookAppCentralCount() {
//		System.out.println("getPlaybookAppCentralCount>>>>>");
		JSONArray array1 = new JSONArray();
		JSONObject jas = new JSONObject();

		try {
			// Fetch the count of rows where rulestatus is 'enable'
			long playbook = ((Number) sessionFactory.getCurrentSession()
					.createSQLQuery("SELECT COUNT(*) as count FROM createplaybook").uniqueResult()).longValue();

			jas.put("playbook", playbook);

			long integration = ((Number) sessionFactory.getCurrentSession()
					.createSQLQuery("SELECT COUNT(*) as count FROM integrations").uniqueResult()).longValue();
			jas.put("integration", integration);

			array1.put(jas);
		} catch (Exception e) {

			e.printStackTrace();
		}

		return array1;
	}

	@Override
	public String DeleteIntegration(String id) {
//		System.out.println("Received Integration ID: " + id);

		String result = null;

		try {
			Integer integrationId1 = Integer.parseInt(id);
			Query query = getSession().createQuery(
					"UPDATE Integrations SET Installation = :installation WHERE IntegrationId = :integrationId");
			query.setParameter("installation", "INSTALL");
			query.setParameter("integrationId", integrationId1);

			int count = query.executeUpdate();
//			System.out.println("Update count: " + count);

			result = count > 0 ? "success" : "no_changes";
		} catch (Exception e) {
			e.printStackTrace();
			result = "error";
		}

		return result;
	}

	@Override
	public JSONArray getScanDataList(String hash) {
		JSONArray array = new JSONArray();

		List<ScanData> datalist = getSession().createQuery("select sd from ScanData sd where sd.sha256 = :hash")
				.setParameter("hash", hash).list();

		for (ScanData user_details : datalist) {
			JSONObject obj = new JSONObject();

			obj.put("Vendors", user_details.getSecurity_vendors());

			if (user_details.getResult() != null) {
				obj.put("Result", user_details.getResult());
			} else {
				obj.put("Result", " - ");
			}

			array.put(obj);
		}

//		System.out.println("ARRAY:::" + array);
		return array;
	}

	@Override
	public JSONArray getScanDataCount() {
//		System.out.println("getScanDataCount>>>>>");
		JSONArray array1 = new JSONArray();
		JSONObject jas = new JSONObject();

		try {
			// Fetch the count of rows where rulestatus is 'enable'
			long allCount = ((Number) sessionFactory.getCurrentSession()
					.createSQLQuery("SELECT COUNT(*) as count FROM scandata").uniqueResult()).longValue();

			jas.put("allCount", allCount);

			long malaciousCount = ((Number) sessionFactory.getCurrentSession()
					.createSQLQuery("SELECT COUNT(*) as count FROM scandata WHERE Result <> 'No Result'")
					.uniqueResult()).longValue();
			jas.put("malaciousCount", malaciousCount);

			String sha256 = ((String) sessionFactory.getCurrentSession()
					.createSQLQuery("SELECT DISTINCT Sha256 FROM scandata LIMIT 1").uniqueResult());
			jas.put("sha256", sha256);

			String datescaning = (String) sessionFactory.getCurrentSession().createSQLQuery(
					"SELECT CONCAT(TIMESTAMPDIFF(HOUR, STR_TO_DATE(Gen_date, '%d/%m/%Y %H:%i:%s'), NOW()), ' hours ago') AS hours_diff FROM scandata LIMIT 1")
					.uniqueResult();

			// Put it into the JSON object
			jas.put("datescaning", datescaning);

			array1.put(jas);
		} catch (Exception e) {

			e.printStackTrace();
		}

		return array1;
	}

	@Override
	public String insertdata2(String playbookname, String playbookDis, String valkeyJsson, String count) {
		// TODO Auto-generated method stub
		return null;
	}

	@Override
	public String SaveUpdate(String playbook_Dis, String playbook_name, String myJSON) {
		// TODO Auto-generated method stub
		return null;
	}

	@Override
	public JSONArray viewPlaybookWorksActive(HttpServletRequest request) {
		JSONArray array = null;

		List<CreatePlaybookWorkFlow> datalist = getSession().createQuery("From CreatePlaybookWorkFlow").list();

		JSONObject obj = null;
		array = new JSONArray();

		for (CreatePlaybookWorkFlow user_details : datalist) {
			obj = new JSONObject();

			// int srno1 = 10;

			obj.put("Name", user_details.getPlaybook_name());
			obj.put("Description", user_details.getDescription());
			obj.put("Type", user_details.getPlaybookType());
			obj.put("Date", user_details.getDate());
			obj.put("Id", user_details.getPlaybookId());
			obj.put("PlaybookUser", user_details.getPlaybookUser());

			obj.put("Action",
					"&nbsp;&nbsp;&nbsp;<i style='color: red;cursor: pointer;' class='fa fa-trash' title='Delete Playbook' onclick='DeletePlaybookWorkFlow("
							+ user_details.getPlaybookId() + ")'></i>&nbsp;&nbsp;&nbsp;&nbsp;" + "<a href='"
							+ request.getContextPath() + "/dashboard/drawflow?id=" + user_details.getPlaybookId()
							+ "' <i class='fa fa-eye' style='cursor: pointer;' title='View Playbook'></i></a>");
			String playbookName = user_details.getPlaybook_name();
			String playbookStatus = user_details.getPlaybookStatus();
			int playbookId = user_details.getPlaybookId();

			obj.put("Status", "<label class='switch' style='transform: scale(0.60);'>"
					+ "<input type='checkbox' id='toggleSwitch' onclick='CheckSlider(this, \"" + playbookId + "\", \""
					+ request.getSession().getAttribute("username") + "\")'"
					+ (playbookStatus.equals("enable") ? " checked" : "") + ">"
					+ "<span class='slider round' style='margin-top: 4px; width: 58px; height: 32px;'>"
					+ "<i id='statusIcon' class='" + (playbookStatus.equals("enable") ? "fas fa-check" : "fas fa-times")
					+ "' style='float: " + (playbookStatus.equals("enable") ? "left" : "right") + "; margin-"
					+ (playbookStatus.equals("enable") ? "left" : "right") + ": 9px; margin-top: 11px;'></i>"
					+ "</span></label>");

			array.put(obj);
			// srno1++;
		}

//		System.out.println("ARRAY:::" + array);
		return array;
	}

	@Override
	public JSONArray dataPass(String count, HttpServletRequest request) {
		JSONArray array = new JSONArray();

		List<Object[]> datalist = getSession().createSQLQuery(
				"SELECT PlaybookName,Description, PlaybookType,Date, PlaybookId,PlaybookUser,PlaybookStatus  FROM createplaybook WHERE PlaybookStatus = 'enable'")
				.list();

		for (Object[] user_details : datalist) {
			JSONObject obj = new JSONObject();

			String playbookName = (String) user_details[0];
			String description = (String) user_details[1];
			String playbookType = (String) user_details[2];
			String date = (String) user_details[3];

			int playbookId = ((Number) user_details[4]).intValue();
			String playbookUser = (String) user_details[5];
			String playbookStatus = (String) user_details[6];

//			System.out.println(playbookType + "  @@@@@@JBNJIN2");
			obj.put("Name", playbookName);
			obj.put("Description", description);
			obj.put("Type", playbookType);
			obj.put("Date", date);
			obj.put("Id", playbookId);
			obj.put("PlaybookUser", playbookUser);

			obj.put("Action",
					"&nbsp;&nbsp;&nbsp;<i style='color: red;cursor: pointer;' class='fa fa-trash' title='Delete Playbook' onclick='DeletePlaybookWorkFlow("
							+ playbookId + ")'></i>&nbsp;&nbsp;&nbsp;&nbsp;" + "<a href='" + request.getContextPath()
							+ "/dashboard/drawflow?id=" + playbookId
							+ "'><i class='fa fa-eye' style='cursor: pointer;' title='View Playbook'></i></a>");

			obj.put("Status", "<label class='switch' style='transform: scale(0.60);'>"
					+ "<input type='checkbox' id='toggleSwitch' onclick='CheckSlider(this, \"" + playbookId + "\", \""
					+ request.getSession().getAttribute("username") + "\")' "
					+ (playbookStatus.equals("enable") ? "checked" : "") + ">"
					+ "<span class='slider round' style='margin-top: 4px; width: 58px; height: 32px;'>"
					+ "<i id='statusIcon' class='" + (playbookStatus.equals("enable") ? "fas fa-check" : "fas fa-times")
					+ "' style='float: " + (playbookStatus.equals("enable") ? "left" : "right") + "; margin-"
					+ (playbookStatus.equals("enable") ? "left" : "right") + ": 9px; margin-top: 11px;'></i>"
					+ "</span></label>");

			array.put(obj);
		}

//		System.out.println("ARRssAY:::" + array);
		return array;
	}

	@Override
	public String updateInstallationStatus(String integrationId, String statusText) {
//		System.out.println("Received Integration ID: " + integrationId);
//		System.out.println("Received Status Text: " + statusText);
		String result = null;

		try {
			Integer integrationId1 = Integer.parseInt(integrationId);
			Query query = getSession().createQuery(
					"UPDATE Integrations SET Installation = :installation WHERE IntegrationId = :integrationId");
			query.setParameter("installation", statusText);
			query.setParameter("integrationId", integrationId1);

			int count = query.executeUpdate();
//			System.out.println("Update count: " + count);

			result = count > 0 ? "success" : "no_changes";
		} catch (Exception e) {
			e.printStackTrace();
			result = "error";
		}

		return result;
	}

	@Override
	public JSONObject fetchTotalRulesCount() {

		JSONObject countObj = new JSONObject();
		Long totalRulesCount = (Long) getSession().createQuery("SELECT COUNT(*) FROM Actionrule_Name").uniqueResult();
		countObj.put("total_rules", totalRulesCount != null ? totalRulesCount : 0);
		return countObj;

	}

	@Override
	public JSONArray getcvevulnerability() {
		JSONArray dataArray = new JSONArray();
		Session session = getSession(); // Ensure you have a method getSession() that returns a Hibernate Session
//		System.out.println("daoimplllllcveeeeeee");
		// Prepare the Hibernate SQL Query
		String sql = "SELECT " + "COUNT(CASE WHEN severity = 'low' THEN 1 END) AS low_count,"
				+ "COUNT(CASE WHEN severity = 'HIGH' THEN 1 END) AS high_count,"
				+ "COUNT(CASE WHEN severity = 'medium' THEN 1 END) AS medium_count,"
				+ "COUNT(CASE WHEN severity = 'critical' THEN 1 END) AS critical_count " + "FROM Cve_vulnerabilities";
		Query query = session.createSQLQuery(sql);
//		System.out.println("queryyyyycard" + query);

		Object[] result = (Object[]) query.uniqueResult(); // Since the SQL will return exactly one row
//		System.out.println("Result with severity counts: " + Arrays.toString(result));

		// Define severity names and their corresponding counts
		String[] severityNames = { "low", "high", "medium", "critical" };
		int[] counts = new int[result.length];
		for (int i = 0; i < result.length; i++) {
			counts[i] = ((Number) result[i]).intValue();
		}

		// Create JSON objects for each severity and its count
		for (int i = 0; i < severityNames.length; i++) {
			JSONObject severityData = new JSONObject();
			severityData.put("name", severityNames[i]);
			severityData.put("y", counts[i]);
			dataArray.put(severityData);
//			System.out.println("Added severity data: " + severityData);
		}

		// System.out.println("Final data array: " + dataArray);
		return dataArray;
	}

	@Override
	public JSONArray getosintcount() {
		JSONArray dataArray = new JSONArray();
		Session session = getSession(); // Make sure this returns a valid Hibernate Session

		// Query: IOC type counts
		String iocSql = "SELECT " + "COUNT(CASE WHEN ioc_type = 'domain' THEN 1 END) AS domain_count, "
				+ "COUNT(CASE WHEN ioc_type = 'url' THEN 1 END) AS url_count, "
				+ "COUNT(CASE WHEN ioc_type = 'ip:port' THEN 1 END) AS ip_port_count, "
				+ "COUNT(CASE WHEN ioc_type = 'md5_hash' THEN 1 END) AS md5_hash_count, "
				+ "COUNT(CASE WHEN ioc_type = 'envelope_from' THEN 1 END) AS envelope_from " + "FROM iocs";

		Query iocQuery = session.createSQLQuery(iocSql);
		Object[] iocResult = (Object[]) iocQuery.uniqueResult();

		// Define IOC types in order
		String[] iocNames = { "domain", "url", "ip:port", "md5_hash", "envelope_from" };

		for (int i = 0; i < iocResult.length; i++) {
			JSONObject iocData = new JSONObject();
			iocData.put("name", iocNames[i]);
			iocData.put("y", ((Number) iocResult[i]).intValue());
			dataArray.put(iocData);
		}

		return dataArray;
	}

}
