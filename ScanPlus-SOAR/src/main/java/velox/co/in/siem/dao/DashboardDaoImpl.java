package velox.co.in.siem.dao;

import java.io.File;
import java.io.PrintWriter;
import java.math.BigInteger;
import java.sql.Timestamp;
import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.*;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import org.hibernate.SessionFactory;
import org.hibernate.annotations.Type;
import org.json.JSONArray;
import org.json.JSONObject;

//import org.json.simple.JSONObject;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.env.Environment;
import org.springframework.stereotype.Repository;

import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import ATM.DeviceType;
import velox.co.in.siem.model.Action_report;
import velox.co.in.siem.model.Actionrule_Name;
import velox.co.in.siem.model.Actionrule_Name1;
import velox.co.in.siem.model.AlertCreationDetails;
import velox.co.in.siem.model.CreatePlaybookWorkFlow;
import velox.co.in.siem.model.CurrentRequestStatus;
import velox.co.in.siem.model.Custom_filter_report;
import velox.co.in.siem.model.Custom_parser_Fields;
import velox.co.in.siem.model.CveDetails;
import velox.co.in.siem.model.Cve_vulnerabilities;
import velox.co.in.siem.model.IntegrationData;
import velox.co.in.siem.model.IntelFeed;
import velox.co.in.siem.model.IntelImportStatus;
import velox.co.in.siem.model.Iocs;
import velox.co.in.siem.model.Log_Fields;
import velox.co.in.siem.model.ManageUserScope;
import velox.co.in.siem.model.Mitre_vulnerabilities;
import velox.co.in.siem.model.NvdData;
import velox.co.in.siem.model.Periodic_reports;
import velox.co.in.siem.model.PlaybookData;
import velox.co.in.siem.model.Playbook_Data;
import velox.co.in.siem.model.ReputationIpDetails;
import velox.co.in.siem.model.Smart_Action_Master;
import velox.co.in.siem.model.SocShift;
import velox.co.in.siem.model.StixObjects;
import velox.co.in.siem.model.ThreatApi;
import velox.co.in.siem.model.ThreatData;
import velox.co.in.siem.model.User_events_action;
import velox.co.in.siem.model.User_inventory_stat;
import velox.co.in.siem.model.VulnerabilityData;
import velox.co.in.siem.model.WorkFlow;
import velox.co.in.siem.model.active_directory_stat;
import velox.co.in.siem.model.add_device;
import velox.co.in.siem.model.alert_job;
import velox.co.in.siem.model.device_all_syslogs;
import velox.co.in.siem.model.os_complience;
import velox.co.in.siem.model.set_notification;
import velox.co.in.siem.model.setdashboardparameter;
import velox.co.in.siem.model.siem_event_action_list;
import velox.co.in.siem.model.siem_events_current_stats;
import velox.co.in.siem.model.siem_events_current_stats_update;
import velox.co.in.siem.model.siem_events_merged_all;
import velox.co.in.siem.model.siem_events_todays_stats;
import velox.co.in.siem.model.siem_policy_threats_syslogs;
import velox.co.in.siem.model.siem_soar_action_approoved;
import velox.co.in.siem.model.siem_tip;
import velox.co.in.siem.model.seim_playbook_master;
import velox.co.in.siem.model.seim_playbook_detail;
import velox.co.in.siem.model.siem_playbook_task_assign;
import velox.co.in.siem.model.soar_playbook_task_assign_list;
import velox.co.in.siem.util.SystemHealthMonitor;
import velox.co.in.siem.model.siem_alert_cases;
import velox.co.in.siem.model.siem_alert_cases_list;
import velox.co.in.siem.model.SIEM_Offenses_Summery;
import velox.co.in.siem.model.Severity;
import velox.co.in.siem.model.Shift;
import velox.co.in.siem.model.Siem_alert_card_flag;

import org.hibernate.Criteria;
import org.hibernate.Hibernate;
import org.hibernate.Query;
import org.hibernate.ScrollMode;
import org.hibernate.ScrollableResults;
import org.hibernate.criterion.DetachedCriteria;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Projection;
import org.hibernate.criterion.ProjectionList;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.hibernate.transform.Transformers;
import org.hibernate.Session;

import org.hibernate.transform.AliasToEntityMapResultTransformer;

@Repository("dashboard_dao")
@Transactional
public class DashboardDaoImpl extends AbstractDao<Integer, siem_events_todays_stats> implements DashboardDao {

	@Autowired
	SessionFactory sessionFactory;
	private Session getCurrentSession() {
        return sessionFactory.getCurrentSession();
    }
	@Autowired
	Environment environment;

	JSONObject jobj = new JSONObject();
	JSONArray array1 = new JSONArray();

	public JSONArray geteventViewerData11(String ip, String parameter) {

		JSONArray array = null;
		JSONArray arraydiffer = null;
		HashMap<Integer, String> values = DeviceType.values;
		JSONArray array1 = null;
		array1 = new JSONArray();
		int up = 0;

		Session s = getSession();
		String differenceseconds = null;
		// //System.out.println("s =" + s);

		try {

			Query query = null;
			Query branch1 = null;

			List<String> branches = new ArrayList<String>();
			String[] parametervalues = parameter.split(",");
			for (String paraval : parametervalues) {
				branches.add("'" + paraval + "'");

			}

			branch1 = getSession().createSQLQuery("select device_ip from add_device where location in("
					+ branches.toString().replace("[", "").replace("]", "") + ")");
			// System.out.println("branch query:::::::"+branch1);
			List<Object> iplist1 = branch1.list();
			List<String> ipaddresslist1 = new ArrayList<>();
			for (Object ips : iplist1) {
				String ip_ad = ips.toString();
				ip_ad = "'" + ip_ad + "'";
				ipaddresslist1.add(ip_ad);
			}

			array = new JSONArray();
			arraydiffer = new JSONArray();
			// //System.out.println("Before Projection List inside total event ");

			// Timestamp timestamp = new Timestamp(System.currentTimeMillis());
			String value = values.get(1);
			// //System.out.println("The Device Type =:- " + value);
			String[] stringarray = value.split("[~]+");
			int m = Integer.parseInt(stringarray[0]);
			int d = Integer.parseInt(stringarray[1]);
			int h = Integer.parseInt(stringarray[2]);
			// //System.out.println("stringarray[0]"+m+d+h);
			// SimpleDateFormat dateFormat = new SimpleDateFormat("dd/M/yyyy");
			SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
			// //System.out.println("Current Date " + dateFormat.format(date1));
			Calendar c11 = Calendar.getInstance();

			Date dateold = c11.getTime();
			c11.add(Calendar.SECOND, 10);
			Date date = c11.getTime();
//			//System.out.println("Current Date " + dateFormat.format(date));

			c11.setTime(dateold);
			// Perform addition/subtraction
			c11.add(Calendar.MONTH, -m);
			c11.add(Calendar.DATE, -d);
			c11.add(Calendar.HOUR, -h);

			// Convert calendar back to Date
			Date currentDatePlusOne = c11.getTime();

			Query query1 = null;

			String DBType = environment.getRequiredProperty("jdbc.url");
			if (DBType.contains("mysql")) {

				query1 = getSession()
						.createSQLQuery("select SUM(l_count) as y3 from siem_events_merged_all  where ip_address in ("
								+ ipaddresslist1.toString().replace("[", "").replace("]", "")
								+ ") and  LOWER(ip_address) <>'na' and ip_address <>' ' and ip_address <>'-' and ip_address  is not null and  r_time >'"
								+ dateFormat.format(currentDatePlusOne) + "' and r_time < '" + dateFormat.format(date)
								+ "'  AND ip_address REGEXP '^[0-9]{1,3}\\\\.[0-9]{1,3}\\\\.[0-9]{1,3}\\\\.[0-9]{1,3}$'");

			} else {

				query1 = getSession()
						.createSQLQuery("select SUM(l_count) as y3 from siem_events_merged_all  where  ip_address in ("
								+ ipaddresslist1.toString().replace("[", "").replace("]", "")
								+ ") and  LOWER(ip_address) <>'na' and ip_address <>' ' and ip_address <>'-' and ip_address  is not null and  r_time >'"
								+ dateFormat.format(currentDatePlusOne) + "' and r_time < '" + dateFormat.format(date)
								+ "'  AND ip_address like '%[^[0-9]{1,3}\\\\.[0-9]{1,3}\\\\.[0-9]{1,3}\\\\.[0-9]{1,3}$]%'");

			}

			List totalRowCount = query1.list();
			// List<Object[]> totalRowCount = query1.list();
			// //System.out.println("The Count is :- " + totalRowCount.toString());
			array.put(totalRowCount);

			if (DBType.contains("mysql")) {
				query = getSession().createSQLQuery(
						"SELECT SUM(l_count)/TIME_TO_SEC(timediff(NOW(),MAX(c_time)))   FROM  siem_events_current_stats_update where ip_address in ("
								+ ipaddresslist1.toString().replace("[", "").replace("]", "") + ") ");
			} else {
				query = getSession().createSQLQuery(
						"SELECT SUM(l_count)/datediff(second,MAX(c_time),GETDATE())  FROM  siem_events_current_stats_update where ip_address in ("
								+ ipaddresslist1.toString().replace("[", "").replace("]", "") + ") ");
				// //System.out.println("Query of differencce:"+query);
			}

			List totalRowdiffer = query.list();
			// //System.out.println("The Count is :- " + totalRowdiffer.toString());
			array.put(totalRowdiffer);

		} catch (Exception e) {
			// //System.out.println("Exception Geting TOtal Event Count :- " + e);
			e.printStackTrace();

		}
		// System.out.println("The geteventViewerData11 array is :- " + array);
		return array;
	}

	@SuppressWarnings("unchecked")
	public JSONArray chart(String ip) {
		// System.out.println("barchartss");
		JSONObject jobj = null;
		JSONArray jarray = null;

		String param = "";
		if (!ip.equalsIgnoreCase("all")) {
			param = " AND ip_address='" + ip + "'";
		}
		Query query;
		try {
			jarray = new JSONArray();

			Calendar cal = Calendar.getInstance();
			cal.add(Calendar.DATE, -10);
			// System.out.println("Date = " + cal.getTime());
			Timestamp timestamp = new Timestamp(System.currentTimeMillis());
			// System.out.println("timestamp" + timestamp);
			DateFormat formatter;
			List<Date> dates = new ArrayList<Date>();
			formatter = new SimpleDateFormat("yyyy-MM-dd");
			try {
				Date startDate = timestamp;
				Date endDate = cal.getTime();
				Date date = cal.getTime();
				// Calendar cal = Calendar.getInstance();
				cal.setTime(date);
				while (cal.getTime().before(timestamp)) {
					cal.add(Calendar.DATE, 1);
					// System.out.println(cal.getTime());
					Date date1 = cal.getTime();
					// System.out.println("date1:" + formatter.format(date1));
					// System.out.println("DB Type:::" +
					// environment.getRequiredProperty("jdbc.url"));
					String DBType = environment.getRequiredProperty("jdbc.url");
					if (DBType.contains("mysql")) {

						query = getSession().createSQLQuery(
								" SELECT sum(l_count) as y0_, DATE_FORMAT(c_time, '%Y-%m-%d') AS 'NAME'  FROM siem_events_todays_stats  WHERE  DATE_FORMAT(c_time, '%Y-%m-%d')='"
										+ formatter.format(date1) + "' group BY DATE_FORMAT(c_time, '%Y-%m-%d')");

					} else {
						query = getSession().createSQLQuery(
								" SELECT sum(l_count) as y0_, convert(date,c_time,103) as y1_  FROM siem_events_todays_stats  WHERE CONVERT(date,c_time,103)='"
										+ formatter.format(date1) + "' group BY CONVERT(date,c_time,103)");

					}

					List<Object[]> lis = query.list();

					int sr_no = 0;
					// System.out.println("list11" + lis.size());
					if (lis.size() == 0) {
						jobj = new JSONObject();
						// //System.out.println("inside lis.size()");
						jobj.put("Date1", formatter.format(date1));
						jobj.put("Count", 0);
						jarray.put(jobj);
					} else {
						for (Object[] objects : lis) {
							jobj = new JSONObject();
							siem_events_todays_stats commandList = null;
							commandList = new siem_events_todays_stats();
							// System.out.println("Date :- " + objects[1].toString() + " count:-" +
							// objects[0]);

							jobj.put("Date1", objects[1]);
							jobj.put("Count", objects[0]);

							jarray.put(jobj);

						}
					}
					// //System.out.println("jarray output1" + jarray);
				}
			} catch (Exception e) {

			}

//			Query query = getSession().createSQLQuery(
//					"SELECT (DATE(NOW()) - INTERVAL `day` DAY) AS `Date`, SUM(COALESCE(l_count,0)) AS `l_count`FROM (SELECT 0 AS `day` UNION SELECT 1 UNION SELECT 2 UNION SELECT 3 UNION SELECT 4 UNION SELECT 5 UNION SELECT 6 UNION SELECT 7 UNION SELECT 8 UNION SELECT 9) AS `week` LEFT JOIN `siem_events_todays_stats` ON DATE(`c_time`) = (DATE(CURDATE()) - INTERVAL `day` DAY) "
//							+ param + " GROUP BY `Date` ORDER BY `Date` ASC");
			// Query query = getSession().createSQLQuery(
			// "SELECT convert(date,c_time,103) AS Date, SUM(l_count) AS l_count FROM
			// siem_events_todays_stats where convert(date,c_time,103) BETWEEN
			// convert(date,DATEADD(DAY, -9, GETDATE()),103) AND convert(date,GETDATE(),103)
			// GROUP BY convert(date,c_time,103) ORDER BY convert(date,c_time,103) ASC");

			// out.print(jarray);
		} catch (Exception e) {
			// System.out.println("Exception in system count in datewise details :-" + e);
			e.printStackTrace();
		}

		return jarray;

	}

	public JSONArray assetCount(String ip) {

		int emergancy;
		int alerts;
		int critical;
		int error;
		int warning;
		int notice;
		int information;
		int debug;
		boolean valueExists = false;

		JSONArray array = null;
		array = new JSONArray();
		HashMap<Integer, String> values = DeviceType.values;
		try {
			// Query query = getSession().createSQLQuery(
			// "select
			// sum(l_emergancy),sum(l_alerts),sum(l_critical),sum(l_error),sum(l_warning),sum(l_notice),sum(l_information),sum(l_debug)
			// from siem_events_todays_stats");
			Criteria crit = getSession().createCriteria(siem_events_todays_stats.class);
			ProjectionList proList = Projections.projectionList();

			proList.add(Projections.sum("l_emergancy"));
			proList.add(Projections.sum("l_alerts"));
			proList.add(Projections.sum("l_critical"));
			proList.add(Projections.sum("l_error"));
			proList.add(Projections.sum("l_warning"));
			proList.add(Projections.sum("l_notice"));
			proList.add(Projections.sum("l_information"));
			proList.add(Projections.sum("l_debug"));

			crit.setProjection(proList);
			String value = values.get(1);
			String[] stringarray = value.split("[~]+");
			int m = Integer.parseInt(stringarray[0]);
			int d = Integer.parseInt(stringarray[1]);
			int h = Integer.parseInt(stringarray[2]);
			SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
			Calendar c = Calendar.getInstance();
			Date date1 = c.getTime();
			c.setTime(date1);
			c.add(Calendar.MONTH, -m);
			c.add(Calendar.DATE, -d);
			c.add(Calendar.HOUR, -h);
			Date currentDatePlusOne = c.getTime();
			// System.out.println("Updated Datevccxzcz " +
			// dateFormat.format(currentDatePlusOne));
			crit.add(Restrictions.gt("c_time", currentDatePlusOne));
			crit.add(Restrictions.lt("c_time", date1));
			if (!ip.equalsIgnoreCase("all")) {
				crit.add(Restrictions.eq("ip_address", ip));
			}
			List<Object[]> lis = crit.list();

			int sr_no = 0;
			for (Object[] objects : lis) {

				sr_no = sr_no + 1;

				siem_events_todays_stats commandList = null;
				commandList = new siem_events_todays_stats();

				jobj = new JSONObject();
				jobj.put("emergancy", objects[0]);
				jobj.put("name", "Emergency");
				jobj.put("color", "#6610f2");
				array.put(jobj);
				jobj.put("alerts", objects[1]);
				jobj.put("name1", "Alerts");
				jobj.put("color1", "#e83e8c");
				array.put(jobj);
				jobj.put("critical", objects[2]);
				jobj.put("name2", "Critical");
				jobj.put("color2", "#FF8C00");
				array.put(jobj);
				jobj.put("error", objects[3]);
				jobj.put("name3", "Error");
				jobj.put("color3", "#e74a3b");
				array.put(jobj);
				jobj.put("warning", objects[4]);
				jobj.put("name4", "Warning");
				jobj.put("color4", "#5a5c69");
				array.put(jobj);

				jobj.put("notice", objects[5]);
				jobj.put("name5", "Notice");
				// jobj.put("color5", "#f6c23e");
				jobj.put("color5", "rgba(255, 206, 86, 0.7)");
				array.put(jobj);

				jobj.put("information", objects[6]);
				jobj.put("name6", "Information");
				jobj.put("color6", "#20c9a6");
				array.put(jobj);

				jobj.put("debug", objects[7]);
				jobj.put("name7", "Debug");
				jobj.put("color7", "#36b9cc");

				array.put(jobj);

			}
			// //System.out.println("jarray:: " + array);
			array1.put(array);

			// //System.out.println("jarray:cxcvx:vcb " + array1);

		} catch (Exception e) {
			// System.out.println("Exception in ApplicationUserController
			// getCommandReportDao method: " + e);
			e.printStackTrace();
		}
		// //System.out.println("jsonarrayeetter" + array1);

		return array;
	}

	@SuppressWarnings("unchecked")
	@Override
	public JSONArray getAllDevicesDao() {
		// //System.out.println("All Devices DaoImpl !!");
		JSONArray array1 = new JSONArray();
		try {
			Session s = getSession();
			// //System.out.println("s =" + s);
			Criteria crit = getSession().createCriteria(add_device.class);
			ProjectionList proList = Projections.projectionList();
			proList.add(Projections.property("device_ip"), "device_ip");
			crit.setProjection(Projections.distinct(proList));

			@SuppressWarnings("unchecked")
			List<add_device> lisparam = crit.setResultTransformer(Transformers.aliasToBean(add_device.class)).list();
			// //System.out.println("normal listttttParameter@@" + lisparam);
			for (add_device deviceParam : lisparam) {
				JSONObject obj = null;
				obj = new JSONObject();
				obj.put("ip", deviceParam.getDevice_ip());
				array1.put(obj);
			}

		} catch (Exception e) {
			// System.out.println("[ERROR IN ALL DEVICES DAOIMPL !!] " + e);
			e.printStackTrace();
		}
		return array1;
	}

	@Override
	public JSONArray getAlert() {

		// System.out.println("insdie alert");
		JSONArray array = null;
		array = new JSONArray();

		try {
			ProjectionList prolis = Projections.projectionList();
			prolis.add(Projections.property("NOTIFICATION"), "NOTIFICATION");
			prolis.add(Projections.property("PROBLEM_TYPE"), "PROBLEM_TYPE");

			Criteria criteria = getSession().createCriteria(set_notification.class).setProjection(prolis);
			set_notification mp = (set_notification) criteria
					.setResultTransformer(Transformers.aliasToBean(set_notification.class)).uniqueResult();
			String notification = mp.getNOTIFICATION();
			String types = mp.getPROBLEM_TYPE();
			String type[] = types.split(",");

			// //System.out.println("problem types" + types);
			if (notification.equals("on")) {
				// System.out.println("already not entry for username" + notification);

				int time = 0;
				time = 20 * 1000;

				Criteria crit = getSession().createCriteria(alert_job.class);
				ProjectionList proList = Projections.projectionList();

				proList.add(Projections.property("IP_ADDRESS"));
				proList.add(Projections.property("SMS_MSG"));
				proList.add(Projections.property("sr_no"));

				crit.setProjection(proList);
				Calendar cal = Calendar.getInstance();
				cal.add(Calendar.HOUR, -24);
				Date date = cal.getTime();
				Timestamp timestamp = new Timestamp(System.currentTimeMillis());
				crit.add(Restrictions.gt("R_DATE", date));
				crit.add(Restrictions.lt("R_DATE", timestamp));

				crit.add(Restrictions.eq("FLAG", "true"));
				// detailscriteria.add(Restrictions.in("location", branch));
				crit.add(Restrictions.in("PROBLEM_TYPE", type));
				List<Object[]> lis = crit.list();

				int sr_no = 0;
				for (Object[] objects : lis) {

					alert_job commandList = null;
					commandList = new alert_job();
					commandList.setIP_ADDRESS(objects[0].toString());
					commandList.setSMS_MSG(objects[1].toString());
					commandList.setSr_no((int) objects[2]);
					String msg_body = null;
					msg_body = objects[0].toString() + " : " + objects[1].toString();
					JSONObject jsonrow = new JSONObject();
					jsonrow.put("msg", msg_body);
					jsonrow.put("type", "warning");
					jsonrow.put("time", time);
					jsonrow.put("id", objects[2]);
					array.put(jsonrow);

				}
				// //System.out.println("jarray alertttt:: " + array);
				array1.put(array);
			} else {
				// //System.out.println("off");
			}
			// //System.out.println("jarray:cxcvx:vcb " + array1);

		} catch (Exception e) {
			// System.out.println("Exception in ApplicationUserController
			// getCommandReportDao method: " + e);
			e.printStackTrace();
		}

		// System.out.println("jsonarrayeetter" + array1);

		return array;
	}

	@Override
	public String updatealert(String id) {
		String result = null;
		try {

			Calendar cal = Calendar.getInstance();
			cal.add(Calendar.HOUR, -24);
			Date date = cal.getTime();
			Timestamp timestamp = new Timestamp(System.currentTimeMillis());
			cal.setTime(date);

			DateFormat inFormat2 = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
			String date2 = inFormat2.format(date);
			JSONArray jsarray = null;
			int i = 0;
			if (id.equalsIgnoreCase("all")) {
				Query q = getSession().createQuery("Update alert_job set flag=:flag where  R_DATE >='" + date2
						+ "' AND R_DATE <='" + timestamp + "'");
				q.setParameter("flag", "false");
				i = q.executeUpdate();
			} else {
				Query q = getSession().createQuery("Update alert_job set flag=:flag where SR_NO=:id AND R_DATE >='"
						+ date2 + "' AND R_DATE <='" + timestamp + "'");
				q.setParameter("flag", "false");
				q.setParameter("id", id);
				i = q.executeUpdate();
			}
			if (i != 0) {
				// //System.out.println("inside add user");
				result = "success";
			} else {
				result = "error";
			}

		} catch (Exception e) {
			e.printStackTrace();

		}
		return result;

	}

	@Override
	public JSONArray getActiontaken(String ip) {
		// //System.out.println("Inside dashboardaction taken ");
		HashMap<Integer, String> values = DeviceType.values;
		List totalRowCount = null;
		JSONArray array = new JSONArray();

		try {
			// //System.out.println("Before Projection List ");
			Session s = getSession();

			// //System.out.println("s =" + s);
			Criteria crit = getSession().createCriteria(siem_event_action_list.class);
			ProjectionList proList = Projections.projectionList();

			proList.add(Projections.count("l_action"));
			crit.setProjection(proList);

			String value = values.get(1);
			// System.out.println("The Device Type =:- " + value);
			String[] stringarray = value.split("[~]+");
			int m = Integer.parseInt(stringarray[0]);
			int d = Integer.parseInt(stringarray[1]);
			int h = Integer.parseInt(stringarray[2]);
			// System.out.println("stringarray[0]" + m + d + h);
			SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");

			// //System.out.println("Current Date " + dateFormat.format(date1));
			Calendar c = Calendar.getInstance();
			Date date1 = c.getTime();
			c.setTime(date1);
			// Perform addition/subtraction

			c.add(Calendar.MONTH, -m);
			c.add(Calendar.DATE, -d);
			c.add(Calendar.HOUR, -h);

			// Convert calendar back to Date
			Date currentDatePlusOne = c.getTime();

			// //System.out.println("Updated Datevccxzcz " +
			// dateFormat.format(currentDatePlusOne));
			crit.add(Restrictions.gt("l_date", currentDatePlusOne));
			crit.add(Restrictions.lt("l_date", date1));
			if (!ip.equalsIgnoreCase("all")) {
				crit.add(Restrictions.eq("ip_address", ip));
			}
			totalRowCount = crit.list();
			array.put(totalRowCount);

		} catch (Exception e) {
			e.printStackTrace();
			// TODO: handle exception
		}
		;
		// array1.put(array);
		// System.out.println("jsonarray" + totalRowCount);
//					return array;
		return array;
	}

	@Override
	public JSONArray getunreadereventViewerData11(String ip) {
		// //System.out.println("Inside getunreadereventViewerData11 getAuthentication
		// method");
		JSONArray array = null;

		JSONArray array1 = null;
		array1 = new JSONArray();
		int up = 0;

		HashMap<Integer, String> values = DeviceType.values;
		HashMap<Integer, String> l_level = DeviceType.l_level;
		try {
			array = new JSONArray();
			// //System.out.println("Before Projection List ");
			Criteria crit = getSession().createCriteria(siem_events_merged_all.class);
			ProjectionList proList = Projections.projectionList();
			proList.add(Projections.sum("l_count"));
			/// proList.add(Projections.groupProperty("l_threat"));

			crit.setProjection(proList);

			String value = values.get(1);
			// //System.out.println("The Device Type =:- " + value);
			String[] stringarray = value.split("[~]+");
			int m = Integer.parseInt(stringarray[0]);
			int d = Integer.parseInt(stringarray[1]);
			int h = Integer.parseInt(stringarray[2]);

			String[] stringarray70 = value.split("[~]+");
			String l = stringarray[0];
			String p = stringarray[1];

			SimpleDateFormat dateFormat = new SimpleDateFormat("dd/M/yyyy");
			// //System.out.println("Current Date " + dateFormat.format(date1));
			Calendar c = Calendar.getInstance();
			// Date date1 = c.getTime();
			Date dateold = c.getTime();
			c.add(Calendar.SECOND, 10);
			Date date = c.getTime();
			c.setTime(dateold);
			// Perform addition/subtraction

			c.add(Calendar.MONTH, -m);
			c.add(Calendar.DATE, -d);
			c.add(Calendar.HOUR, -h);

			// Convert calendar back to Date
			Date currentDatePlusOne = c.getTime();

			// //System.out.println("Updated Datevccxzcz " +
			// dateFormat.format(currentDatePlusOne));

			crit.add(Restrictions.gt("r_time", currentDatePlusOne));
			crit.add(Restrictions.lt("r_time", date));
			crit.add(Restrictions.gt("l_level", l));

//			crit.add(Restrictions.ge("l_level", "6"));
			crit.add(Restrictions.eq("l_flag", "false"));

			if (!ip.equalsIgnoreCase("all")) {
				crit.add(Restrictions.eq("ip_address", ip));
			}
			// System.out.println("Projection List started" + proList);
			List totalRowCount = crit.list();
			array.put(totalRowCount);
			array.put(dateFormat.format(date));
			array.put(dateFormat.format(currentDatePlusOne));

		} catch (Exception e) {
			// System.out.println("Exception Geting TOtal Event Count :- " + e);
			e.printStackTrace();

		}
		// array1.put(array);
		// //System.out.println("jsonarray getunreadereventViewerData11" + array);

		return array;

	}

	@Override
	public JSONArray getAlertevents() {
		// System.out.println("insdie alert");
		JSONArray array = null;
		array = new JSONArray();

		HashMap<Integer, String> values = DeviceType.values;
		try {

			int time = 0;
			time = 20 * 1000;

			Criteria crit = getSession().createCriteria(siem_events_merged_all.class);
			ProjectionList proList = Projections.projectionList();

			proList.add(Projections.property("ip_address"));
			proList.add(Projections.property("l_source_ip"));
			proList.add(Projections.property("l_destination_ip"));
			proList.add(Projections.property("l_threat"));
			proList.add(Projections.property("sr_no"));
			proList.add(Projections.property("l_param"));
			proList.add(Projections.property("r_time"));

			crit.setProjection(proList);
			crit.addOrder(Order.desc("r_time"));

			String value = values.get(1);
			// //System.out.println("The Device Type =:- " + value);
			String[] stringarray = value.split("[~]+");
			int m = Integer.parseInt(stringarray[0]);
			int d = Integer.parseInt(stringarray[1]);
			int h = Integer.parseInt(stringarray[2]);
			// System.out.println("stringarray[0]" + m + d + h);
			SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");

			// //System.out.println("Current Date " + dateFormat.format(date1));
			Calendar c = Calendar.getInstance();
			Date date1 = c.getTime();
			c.setTime(date1);
			// Perform addition/subtraction

			c.add(Calendar.MONTH, -m);
			c.add(Calendar.DATE, -d);
			c.add(Calendar.HOUR, -h);

			// Convert calendar back to Date
			Date currentDatePlusOne = c.getTime();

			// //System.out.println("Updated Datevccxzcz " +
			// dateFormat.format(currentDatePlusOne));
			crit.add(Restrictions.gt("r_time", currentDatePlusOne));
			crit.add(Restrictions.lt("r_time", date1));
			crit.add(Restrictions.ge("l_level", "6"));
			crit.add(Restrictions.eq("l_flag", "false"));

			List<Object[]> lis = crit.list();
			// System.out.println("Listing:=" + lis.size());
			int sr_no = 0;
			for (Object[] objects : lis) {

				siem_events_merged_all commandList = null;
				commandList = new siem_events_merged_all();
				commandList.setIp_address(objects[0].toString());
				commandList.setL_source_ip(objects[1].toString());
				commandList.setL_destination_ip(objects[2].toString());
				commandList.setL_threat(objects[3].toString());
				commandList.setSr_no((int) objects[4]);
				String msg_body = null;
				// //System.out.println("ip address:"+objects[0].toString());
				if (objects[1].toString().equalsIgnoreCase("NA") || objects[2].toString().equalsIgnoreCase("NA")) {
					msg_body = "Threat: " + objects[3].toString() + " \\ " + objects[5].toString() + " <br>Host IP:"
							+ objects[0].toString();
				} else if (objects[1].toString().equalsIgnoreCase("NA")) {
					msg_body = "Threat: " + objects[3].toString() + " \\ " + objects[5].toString() + "<br> Host IP:"
							+ objects[0].toString() + "<br> Destination IP: " + objects[2].toString();
				} else if (objects[2].toString().equalsIgnoreCase("NA")) {
					msg_body = "Threat: " + objects[3].toString() + " \\ " + objects[5].toString() + "<br> Host IP:"
							+ objects[0].toString() + " <br>Source IP:" + objects[1].toString();
				} else {
					msg_body = " Threat: " + objects[3].toString() + " \\ " + objects[5].toString() + "<br>Host IP:"
							+ objects[0].toString() + "<br>Source IP:" + objects[1].toString() + "<br> Destination IP: "
							+ objects[2].toString();
				}
				JSONObject jsonrow = new JSONObject();
				jsonrow.put("msg", msg_body);
				jsonrow.put("type", "warning");
				jsonrow.put("time", time);
				jsonrow.put("id", objects[4]);
				array.put(jsonrow);

			}
			// System.out.println("jarray alertttt of events:: " + array);
			array1.put(array);

			// //System.out.println("jarray:cxcvx:vcb " + array1);

		} catch (Exception e) {
			// System.out.println("Exception in ApplicationUserController
			// getCommandReportDao method: " + e);
			e.printStackTrace();
		}

		// System.out.println("jsonarrayeetter" + array1);

		return array;
	}

	@Override
	public JSONArray getUserView() {
		JSONArray jarray = new JSONArray();

		try {
			Query query = null;

			// Query query = getSession().createQuery("SELECT COUNT(DISTINCT samAccountName)
			// FROM User_inventory_stat");
			String DBType = environment.getRequiredProperty("jdbc.url");
			if (DBType.contains("mysql")) {
				query = getSession().createSQLQuery(
						"SELECT COUNT(DISTINCT samAccountName) FROM User_inventory_stat where STR_TO_DATE(TIME,'%d-%m-%Y %T') > (NOW() - INTERVAL 24 hour)");

			} else {
				query = getSession().createSQLQuery(
						"SELECT COUNT(DISTINCT samAccountName) FROM  User_inventory_stat WHERE CONVERT(DATETIME ,time,103) >= DATEADD(day, -1, GETDATE())");
			}

//			Query query = getSession().createSQLQuery(
//					"SELECT COUNT(DISTINCT samAccountName) FROM User_inventory_stat where STR_TO_DATE(TIME,'%d-%m-%Y %T') > (NOW() - INTERVAL 24 hour)");

			List<BigInteger> count = query.list();
			JSONArray jarray1 = null;
			String tem1 = "all_user";
			jarray1 = new JSONArray();
			jarray1.put("<a href='#'><span style='color: #71aaf1cc;' onclick='onclickInfo(\"" + tem1 + "\")'>"
					+ "Total Users" + "</span></a>");
			jarray1.put(count);
			jarray.put(jarray1);
			// Long count1 = (Long) query1.uniqueResult();

			Query queryparam = getSession().createSQLQuery("SELECT distinct(lastLogon) FROM User_inventory_stat");

			@SuppressWarnings("unchecked")
			List<User_inventory_stat> lisparam = queryparam
					.setResultTransformer(Transformers.aliasToBean(User_inventory_stat.class)).list();
			int lastLogonCnt = 0;
			for (User_inventory_stat sourceDrive : lisparam) {

				String logDate = sourceDrive.getLastLogon();
				if (logDate.equalsIgnoreCase("Never")) {

				} else {
					// SimpleDateFormat sdf = new SimpleDateFormat("m/d/yyyy HH:MM:SS");

					SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
					Date logonDate = sdf.parse(logDate);
					// //System.out.println("logonDate " + logonDate);

					String tempDate = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss")
							.format(Calendar.getInstance().getTime());

					// String tempDate = new SimpleDateFormat("dd-mm-yyyy
					// HH:mm:ss").format(Calendar.getInstance().getTime());
					Date currDate = sdf.parse(tempDate);

					long difference_In_Time = currDate.getTime() - logonDate.getTime();
					// //System.out.println("Time Diffrence :: " + difference_In_Time);
					if (difference_In_Time <= 600000) {
						lastLogonCnt++;

					}
				}
			}

			JSONArray jarray2 = null;
			String tem2 = "last_user";
			jarray2 = new JSONArray();
			jarray2.put("<a href='#'><span style='color: #71aaf1cc;' onclick='onclickInfo(\"" + tem2 + "\")'>"
					+ "Last (10 Min) Login" + "</span></a>");
			jarray2.put(lastLogonCnt);
			jarray.put(jarray2);

			/*
			 * Query query1 = getSession().createSQLQuery(
			 * "SELECT COUNT(DISTINCT lastLogon) FROM User_inventory_stat WHERE DATE_ADD(lastLogon, INTERVAL 10 MINUTE) >= NOW() AND lastLogon!='Never'"
			 * ); // Long count1 = (Long) query1.uniqueResult(); List<BigInteger> count1 =
			 * query1.list(); JSONArray jarray2 = null; jarray2 = new JSONArray();
			 * jarray2.put("Last (10 Min) Login"); jarray2.put(count1); jarray.put(jarray2);
			 */

			/*
			 * Query query2 = getSession()
			 * .createQuery("SELECT count(enabled) FROM User_inventory_stat WHERE enabled='True'"
			 * );
			 */

			Query query2 = null;
			if (DBType.contains("mysql")) {
				query2 = getSession().createSQLQuery(
						"SELECT count(enabled) FROM User_inventory_stat WHERE enabled='True' AND STR_TO_DATE(TIME,'%d-%m-%Y %T') > (NOW() - INTERVAL 24 hour)");

			} else {
				query2 = getSession().createSQLQuery(
						"SELECT count(enabled) FROM User_inventory_stat WHERE CONVERT(DATETIME ,time,103) >= DATEADD(day, -1, GETDATE()) and enabled='True'");
			}
//			Query query2 = getSession().createSQLQuery(
//					"SELECT count(enabled) FROM User_inventory_stat WHERE enabled='True' AND STR_TO_DATE(TIME,'%d-%m-%Y %T') > (NOW() - INTERVAL 24 hour)");

			List<BigInteger> count2 = query2.list();
			JSONArray jarray3 = null;
			String tem3 = "enable_user";
			jarray3 = new JSONArray();
			jarray3.put("<a href='#'><span style='color: #71aaf1cc;' onclick='onclickInfo(\"" + tem3 + "\")'>"
					+ "Enable User" + "</span></a>");

			jarray3.put(count2);
			jarray.put(jarray3);

			Query query3 = null;
			if (DBType.contains("mysql")) {
				query3 = getSession().createSQLQuery(
						"SELECT count(enabled) FROM User_inventory_stat WHERE enabled='False' AND STR_TO_DATE(TIME,'%d-%m-%Y %T') > (NOW() - INTERVAL 24 hour)");

			} else {
				query3 = getSession().createSQLQuery(
						"SELECT count(enabled) FROM User_inventory_stat WHERE CONVERT(DATETIME ,time,103) >= DATEADD(day, -1, GETDATE()) and enabled='False'");
			}
//			Query query3 = getSession().createSQLQuery(
//					"SELECT count(enabled) FROM User_inventory_stat WHERE enabled='False' AND STR_TO_DATE(TIME,'%d-%m-%Y %T') > (NOW() - INTERVAL 24 hour)");
			List<BigInteger> count3 = query3.list();
			JSONArray jarray4 = null;
			String tem4 = "disable_user";
			jarray4 = new JSONArray();
			jarray4.put("<a href='#'><span style='color: #71aaf1cc;' onclick='onclickInfo(\"" + tem4 + "\")'>"
					+ "Disable User" + "</span></a>");
			jarray4.put(count3);
			jarray.put(jarray4);

			Query query4 = null;
			if (DBType.contains("mysql")) {
				query4 = getSession().createSQLQuery(
						"SELECT count(THREAT) FROM user_events_action WHERE threat='Password Change Succeeded' and event_time > (NOW() - INTERVAL 10 minute)");

			} else {
				query4 = getSession().createSQLQuery(
						"SELECT COUNT(THREAT) FROM User_events_action WHERE threat='Password Change Succeeded' and event_time >= DATEADD(minute,-10,GETDATE())");
			}
//			Query query3 = getSession().createSQLQuery(
//					"SELECT count(enabled) FROM User_inventory_stat WHERE enabled='False' AND STR_TO_DATE(TIME,'%d-%m-%Y %T') > (NOW() - INTERVAL 24 hour)");
			// System.out.println("query4 " + query4);
			List<BigInteger> count4 = query4.list();
			JSONArray jarray5 = null;
			String tem5 = "change_pass_user";
			jarray5 = new JSONArray();
			jarray5.put("<a href='#'><span style='color: #71aaf1cc;' onclick='onclickInfoevent(\"" + tem5 + "\")'>"
					+ "User Password Change Last (10 Min)" + "</span></a>");
			jarray5.put(count4);
			jarray.put(jarray5);

			/*
			 * Query queryparam1 = getSession().createSQLQuery(
			 * "SELECT event_time FROM  User_events_action WHERE threat='Password Change Succeeded'"
			 * );
			 * 
			 * @SuppressWarnings("unchecked") List<User_events_action> lisparam1 =
			 * queryparam1.setResultTransformer(Transformers.aliasToBean(User_events_action.
			 * class)).list(); int lastLogonCnt1 = 0; for (User_events_action sourceDrive :
			 * lisparam1) {
			 * 
			 * String logDate1 = sourceDrive.getEvent_time(); if
			 * (logDate1.equalsIgnoreCase("Never")) {
			 * 
			 * } else {
			 * 
			 * // //System.out.println("logDate1 "+logDate1); SimpleDateFormat sdf = new
			 * SimpleDateFormat("yyyy-MM-dd HH:mm:ss"); Date logonDate1 =
			 * sdf.parse(logDate1); // //System.out.println("logonDate "+logonDate1);
			 * 
			 * String tempDate = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss")
			 * .format(Calendar.getInstance().getTime()); Date currDate =
			 * sdf.parse(tempDate);
			 * 
			 * long difference_In_Time = currDate.getTime() - logonDate1.getTime(); //
			 * //System.out.println("Current time " + sdf.format(currDate.getTime()) + "
			 * Last // // logon " + sdf.format(logonDate1.getTime()));
			 * //System.out.println("Time Diffrence :: " + difference_In_Time); if
			 * (difference_In_Time <= 600000) { lastLogonCnt1++;
			 * 
			 * // //System.out.println("inside if latlogon " + lastLogonCnt1); } }
			 * 
			 * }
			 * 
			 * JSONArray jarray5 = null; String tem5 = "change_pass_user"; jarray5 = new
			 * JSONArray(); jarray5.put("<a href='#'><span onclick='onclickInfo(\"" + tem5 +
			 * "\")'>" + "User Password Change Last (10 Min)" + "</span></a>");
			 * jarray5.put(lastLogonCnt1); jarray.put(jarray5);
			 */

			Query query5 = null;
			if (DBType.contains("mysql")) {
				query5 = getSession().createSQLQuery(
						"SELECT count(threat) FROM User_events_action WHERE threat='User Account Added' AND c_date_time >= now() - INTERVAL 24 HOUR");

			} else {
				query5 = getSession().createSQLQuery(
						"SELECT count(threat) FROM User_events_action WHERE CONVERT(datetime ,event_time) >= DATEADD(day, -1, GETDATE()) AND threat='User Account Added'");
			}
//			Query query5 = getSession().createSQLQuery(
//					"SELECT count(threat) FROM User_events_action WHERE threat='User Account Added' AND c_date_time >= now() - INTERVAL 24 HOUR");

			List<BigInteger> count5 = query5.list();
			JSONArray jarray6 = null;
			String tem6 = "crea_ad_user";
			jarray6 = new JSONArray();
			jarray6.put("<a href='#'><span style='color: #71aaf1cc;' onclick='onclickInfoevent(\"" + tem6 + "\")'>"
					+ "Created AD Users" + "</span></a>");
			jarray6.put(count5);
			jarray.put(jarray6);

			Query query6 = null;
			if (DBType.contains("mysql")) {
				query6 = getSession().createSQLQuery(
						"SELECT count(threat) FROM User_events_action WHERE threat='User Account Removed' AND c_date_time >= now() - INTERVAL 24 HOUR");

			} else {
				query6 = getSession().createSQLQuery(
						"SELECT count(threat) FROM User_events_action WHERE CONVERT(datetime ,event_time) >= DATEADD(day, -1, GETDATE()) and threat='User Account Removed'");
			}
//			Query query6 = getSession().createSQLQuery(
//					"SELECT count(threat) FROM User_events_action WHERE threat='User Account Removed' AND c_date_time >= now() - INTERVAL 24 HOUR");
			List<BigInteger> count6 = query6.list();
			JSONArray jarray7 = null;
			String tem7 = "del_ad_user";
			jarray7 = new JSONArray();
			jarray7.put("<a href='#'><span style='color: #71aaf1cc;' onclick='onclickInfoevent(\"" + tem7 + "\")'>"
					+ "Deleted AD Users" + "</span></a>");
			jarray7.put(count6);
			jarray.put(jarray7);

			Query query7 = null;
			if (DBType.contains("mysql")) {
				query7 = getSession().createSQLQuery(
						"SELECT count(threat) FROM User_events_action WHERE threat='User Account Lock' AND c_date_time >= now() - INTERVAL 24 HOUR");

			} else {
				query7 = getSession().createSQLQuery(
						"SELECT count(threat) FROM User_events_action WHERE CONVERT(datetime ,event_time) >= DATEADD(day, -1, GETDATE()) and threat='User Account Lock'");
			}
//			Query query7 = getSession().createSQLQuery(
//					"SELECT count(threat) FROM User_events_action WHERE threat='User Account Lock' AND c_date_time >= now() - INTERVAL 24 HOUR");
			List<BigInteger> count7 = query7.list();
			JSONArray jarray8 = null;
			String tem8 = "lock_user";
			jarray8 = new JSONArray();
			jarray8.put("<a href='#'><span style='color: #71aaf1cc;' onclick='onclickInfoevent(\"" + tem8 + "\")'>"
					+ "Locked User" + "</span></a>");
			jarray8.put(count7);
			jarray.put(jarray8);

			Query query8 = null;
			if (DBType.contains("mysql")) {
				query8 = getSession().createSQLQuery(
						"SELECT count(threat) FROM User_events_action WHERE threat='User Account Unlocked' AND c_date_time >= now() - INTERVAL 24 HOUR");

			} else {
				query8 = getSession().createSQLQuery(
						"SELECT count(threat) FROM User_events_action WHERE CONVERT(datetime ,event_time) >= DATEADD(day, -1, GETDATE()) AND  threat='User Account Unlocked'");
			}
//			Query query8 = getSession().createSQLQuery(
//					"SELECT count(threat) FROM User_events_action WHERE threat='User Account Unlocked' AND c_date_time >= now() - INTERVAL 24 HOUR");
			List<BigInteger> count8 = query8.list();
			JSONArray jarray9 = null;
			String tem9 = "unlock_user";
			jarray9 = new JSONArray();
			jarray9.put("<a href='#'><span style='color: #71aaf1cc;' onclick='onclickInfoevent(\"" + tem9 + "\")'>"
					+ "Unlocked User" + "</span></a>");
			jarray9.put(count8);
			jarray.put(jarray9);

		} catch (Exception e) {
			// System.out.println("Exception in getUserView getCommandReportDao method: " +
			// e);
			e.printStackTrace();
		}

		// System.out.println("jsonarray getUserView" + jarray);
		return jarray;
	}

	@Override
	public JSONArray lastloginuser() {
		// //System.out.println("Inside dashboardaoImpl lastloginuser method");
		JSONArray array = null;
		JSONArray arraydiffer = null;
		HashMap<Integer, String> values = DeviceType.values;
		JSONArray array1 = null;
		array1 = new JSONArray();
		int up = 0;

		Session s = getSession();
		String differenceseconds = null;
		// System.out.println("s =" + s);

		try {

			array = new JSONArray();
			arraydiffer = new JSONArray();
			Criteria crit1 = getSession().createCriteria(active_directory_stat.class);
			ProjectionList proList1 = Projections.projectionList();
			proList1.add(Projections.count("c_time"));
			Calendar c = Calendar.getInstance();
			c.add(Calendar.MINUTE, -10);
//			Criteria criteria = session.createCriteria(active_directory_stat);
			crit1.add(Restrictions.ge("c_time", c.getTime()));
			crit1.setProjection(proList1);

			List totalRowCount = crit1.list();
			array.put(totalRowCount);
			Query query = null;
			String DBType = environment.getRequiredProperty("jdbc.url");
			if (DBType.contains("mysql")) {

				query = getSession().createSQLQuery(
						"SELECT count(c_time) from active_directory_stat where c_time > now() - interval 10 minute;");
			} else {
				query = getSession().createSQLQuery(
						"SELECT count(c_time) from active_directory_stat where c_time > now() - interval 10 minute;");
			}

			List totalRowdiffer = query.list();
			array.put(totalRowdiffer);

		} catch (Exception e) {
			// System.out.println("Exception Geting TOtal User Count :- " + e);
			e.printStackTrace();

		}

		return array;

	}

	@Override
	public JSONArray lastloginlist(String type) {
		HashMap<Integer, String> values = DeviceType.values;
		// //System.out.println("Onclick Info DaoImpl !!!" + type);

		JSONArray array1 = new JSONArray();

		try {
			HashMap<String, String> hm = DeviceType.hm;
			// //System.out.println("The type in DaoImpl is :- " + data);

			Session s = getSession();

//			proList.add(Projections.property("c_time"));
//			proList.add(Projections.property("ip_address"));
//			proList.add(Projections.property("user_name"));
//			proList.add(Projections.property("status"));

			if (type.equalsIgnoreCase("last_user")) {
				Query queryparam = getSession().createSQLQuery(
						"select time,ip_address,samAccountName,lastLogon,host_name,passwordLastSet,passwordExpires,enabled FROM User_inventory_stat");

				@SuppressWarnings("unchecked")
				List<User_inventory_stat> lisparam = queryparam
						.setResultTransformer(Transformers.aliasToBean(User_inventory_stat.class)).list();
				int lastLogonCnt = 0;
				for (User_inventory_stat sourceDrive : lisparam) {

					String logDate = sourceDrive.getLastLogon();
					if (logDate.equalsIgnoreCase("Never")) {

					} else {
						SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
						Date logonDate = sdf.parse(logDate);

						String tempDate = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss")
								.format(Calendar.getInstance().getTime());
						Date currDate = sdf.parse(tempDate);

						long difference_In_Time = currDate.getTime() - logonDate.getTime();
						// //System.out.println("Time Diffrence :: " + difference_In_Time);
						if (difference_In_Time <= 600000) {
							lastLogonCnt++;
							JSONArray jarray1 = null;
							jarray1 = new JSONArray();
							jarray1.put(sourceDrive.getTime());
							jarray1.put(sourceDrive.getIp_address());
							jarray1.put(sourceDrive.getSamAccountName());
							jarray1.put(sourceDrive.getLastLogon());
							jarray1.put(sourceDrive.getHost_name());
							jarray1.put(sourceDrive.getPasswordLastSet());
							jarray1.put(sourceDrive.getPasswordExpires());
							// jarray1.put(sourceDrive.getEnabled());

							if (sourceDrive.getEnabled().equalsIgnoreCase("True")) {
								jarray1.put("Active");
							} else {
								jarray1.put("Deactive");
							}

							array1.put(jarray1);
						}
					}

				}

			} else if (type.equalsIgnoreCase("change_pass_user")) {

				Query query = null;
				String DBType = environment.getRequiredProperty("jdbc.url");
				if (DBType.contains("mysql")) {
					query = getSession().createSQLQuery(
							"SELECT event_time,ip_address,host_name,source_ip,username_event_by,username_event_on,threat,msg FROM user_events_action WHERE threat='Password Change Succeeded' and event_time > (NOW() - INTERVAL 10 minute)");

				} else {
					query = getSession().createSQLQuery(
							"SELECT event_time,ip_address,host_name,source_ip,username_event_by,username_event_on,threat,msg FROM User_events_action WHERE threat='Password Change Succeeded' and event_time >= DATEADD(minute,-10,GETDATE())");
				}

				List<Object[]> lis = query.list();
//				List<Object[]> list = getSession().createSQLQuery(
//						"SELECT time,ip_address,samAccountName,enabled FROM User_inventory_stat WHERE enabled='True' and STR_TO_DATE(TIME,'%d-%m-%Y %T') > (NOW() - INTERVAL 24 hour)")
//						.list();

				for (Object[] objects : lis) {

					JSONArray jarray1 = null;
					jarray1 = new JSONArray();
					jarray1.put(objects[0].toString());
					jarray1.put(objects[1].toString());
					jarray1.put(objects[2].toString());
					jarray1.put(objects[3].toString());
					jarray1.put(objects[4].toString());
					jarray1.put(objects[5].toString());
					jarray1.put(objects[6].toString());
					jarray1.put(objects[7].toString());

					array1.put(jarray1);

				}

				/*
				 * Query queryparam1 = getSession().createSQLQuery(
				 * "SELECT event_time,ip_address,Username_event_on,msg FROM  User_events_action WHERE threat='Password Change Succeeded'"
				 * );
				 * 
				 * @SuppressWarnings("unchecked") List<User_events_action> lisparam1 =
				 * queryparam1
				 * .setResultTransformer(Transformers.aliasToBean(User_events_action.class)).
				 * list(); int lastLogonCnt1 = 0; for (User_events_action sourceDrive :
				 * lisparam1) {
				 * 
				 * String logDate1 = sourceDrive.getEvent_time(); if
				 * (logDate1.equalsIgnoreCase("Never")) {
				 * 
				 * } else { // //System.out.println("logDate1 "+logDate1); SimpleDateFormat sdf
				 * = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss"); Date logonDate1 =
				 * sdf.parse(logDate1); // //System.out.println("logonDate "+logonDate1);
				 * 
				 * String tempDate = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss")
				 * .format(Calendar.getInstance().getTime()); Date currDate =
				 * sdf.parse(tempDate);
				 * 
				 * long difference_In_Time = currDate.getTime() - logonDate1.getTime(); //
				 * //System.out.println("Current time "+sdf.format(currDate.getTime())+" Last //
				 * logon "+sdf.format(logonDate1.getTime()));
				 * //System.out.println("Time Diffrence :: " + difference_In_Time); if
				 * (difference_In_Time <= 600000) { lastLogonCnt1++; JSONArray jarray1 = null;
				 * jarray1 = new JSONArray(); jarray1.put(sourceDrive.getEvent_time());
				 * jarray1.put(sourceDrive.getIp_address());
				 * jarray1.put(sourceDrive.getUsername_event_on());
				 * jarray1.put(sourceDrive.getMsg()); array1.put(jarray1);
				 * 
				 * }
				 * 
				 * }
				 * 
				 * }
				 */} else if (type.equalsIgnoreCase("all_user")) {
				Query query = null;
				String DBType = environment.getRequiredProperty("jdbc.url");
				if (DBType.contains("mysql")) {
					query = getSession().createSQLQuery(
							"SELECT time,ip_address,samAccountName,lastLogon,host_name,passwordLastSet,passwordExpires,enabled FROM user_inventory_stat WHERE STR_TO_DATE(TIME,'%d-%m-%Y %T') > (NOW() - INTERVAL 24 hour)");

				} else {
					query = getSession().createSQLQuery(
							"SELECT time,ip_address,samAccountName,lastLogon,host_name,passwordLastSet,passwordExpires,enabled FROM user_inventory_stat WHERE CONVERT(DATETIME ,time,103) >= DATEADD(day, -1, GETDATE())");
				}
//				List<Object[]> list = getSession().createSQLQuery(
//						"SELECT TIME,ip_address,samAccountName,enabled FROM user_inventory_stat WHERE STR_TO_DATE(TIME,'%d-%m-%Y %T') > (NOW() - INTERVAL 24 hour)")
//						.list();
				List<Object[]> lis = query.list();
				for (Object[] objects : lis) {

					JSONArray jarray1 = null;
					jarray1 = new JSONArray();
					jarray1.put(objects[0].toString());
					jarray1.put(objects[1].toString());
					jarray1.put(objects[2].toString());
					jarray1.put(objects[3].toString());
					jarray1.put(objects[4].toString());
					jarray1.put(objects[5].toString());
					jarray1.put(objects[6].toString());
					if (objects[7].toString().equalsIgnoreCase("True")) {
						jarray1.put("Active");
					} else {
						jarray1.put("Deactive");
					}

					array1.put(jarray1);

				}
				/*
				 * 
				 * SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
				 * 
				 * SimpleDateFormat dateFormat1 = new SimpleDateFormat("dd-MM-yyyy HH:mm:ss");
				 * Criteria crit = getSession().createCriteria(User_inventory_stat.class);
				 * ProjectionList proList = Projections.projectionList();
				 * proList.add(Projections.property("time"));
				 * proList.add(Projections.property("ip_address"));
				 * proList.add(Projections.property("samAccountName"));
				 * proList.add(Projections.property("enabled"));
				 * //crit.add(Restrictions.eq("threat", "Password Change Succeeded")); //
				 * crit.addOrder(Order.desc("c_time"));
				 * 
				 * Calendar c = Calendar.getInstance(); c.add(Calendar.HOUR, -24);
				 * //System.out.println("c_date_time:: "+dateFormat.format(c.getTime()));
				 * crit.add(Restrictions.ge("c_date_time", c.getTime())); // List results =
				 * crit.list(); crit.setProjection(proList);
				 * 
				 * @SuppressWarnings("unchecked") List<Object[]> lis = crit.list();
				 * 
				 * for (Object[] objects : lis) {
				 * 
				 * JSONArray jarray1 = null; jarray1 = new JSONArray();
				 * jarray1.put(objects[0].toString()); jarray1.put(objects[1].toString());
				 * jarray1.put(objects[2].toString()); jarray1.put(objects[3].toString());
				 * 
				 * array1.put(jarray1);
				 * 
				 * }
				 */} else if (type.equalsIgnoreCase("enable_user")) {
				Query query = null;
				String DBType = environment.getRequiredProperty("jdbc.url");
				if (DBType.contains("mysql")) {
					query = getSession().createSQLQuery(
							"SELECT time,ip_address,samAccountName,lastLogon,host_name,passwordLastSet,passwordExpires,enabled FROM User_inventory_stat WHERE enabled='True' and STR_TO_DATE(TIME,'%d-%m-%Y %T') > (NOW() - INTERVAL 24 hour)");

				} else {
					query = getSession().createSQLQuery(
							"SELECT time,ip_address,samAccountName,lastLogon,host_name,passwordLastSet,passwordExpires,enabled FROM User_inventory_stat WHERE CONVERT(DATETIME ,time,103) >= DATEADD(day, -1, GETDATE()) and enabled='True'");
				}

				List<Object[]> lis = query.list();
//				List<Object[]> list = getSession().createSQLQuery(
//						"SELECT time,ip_address,samAccountName,enabled FROM User_inventory_stat WHERE enabled='True' and STR_TO_DATE(TIME,'%d-%m-%Y %T') > (NOW() - INTERVAL 24 hour)")
//						.list();

				for (Object[] objects : lis) {

					JSONArray jarray1 = null;
					jarray1 = new JSONArray();
					jarray1.put(objects[0].toString());
					jarray1.put(objects[1].toString());
					jarray1.put(objects[2].toString());
					jarray1.put(objects[3].toString());
					jarray1.put(objects[4].toString());
					jarray1.put(objects[5].toString());
					jarray1.put(objects[6].toString());
					if (objects[7].toString().equalsIgnoreCase("True")) {
						jarray1.put("Active");
					} else {
						jarray1.put("Deactive");
					}

					array1.put(jarray1);

				}

			} else if (type.equalsIgnoreCase("disable_user")) {
				Query query = null;
				String DBType = environment.getRequiredProperty("jdbc.url");
				if (DBType.contains("mysql")) {
					query = getSession().createSQLQuery(
							"SELECT time,ip_address,samAccountName,lastLogon,host_name,passwordLastSet,passwordExpires,enabled FROM User_inventory_stat WHERE enabled='False' and STR_TO_DATE(TIME,'%d-%m-%Y %T') > (NOW() - INTERVAL 24 hour)");

				} else {
					query = getSession().createSQLQuery(
							"SELECT time,ip_address,samAccountName,lastLogon,host_name,passwordLastSet,passwordExpires,enabled FROM User_inventory_stat WHERE CONVERT(DATETIME ,time,103) >= DATEADD(day, -1, GETDATE()) and enabled='False'");
				}

				List<Object[]> lis = query.list();
//				List<Object[]> list = getSession().createSQLQuery(
//						"SELECT time,ip_address,samAccountName,enabled FROM User_inventory_stat WHERE enabled='False' and STR_TO_DATE(TIME,'%d-%m-%Y %T') > (NOW() - INTERVAL 24 hour)")
//						.list();

				for (Object[] objects : lis) {

					JSONArray jarray1 = null;
					jarray1 = new JSONArray();
					jarray1.put(objects[0].toString());
					jarray1.put(objects[1].toString());
					jarray1.put(objects[2].toString());
					jarray1.put(objects[3].toString());
					jarray1.put(objects[4].toString());
					jarray1.put(objects[5].toString());
					jarray1.put(objects[6].toString());
					if (objects[7].toString().equalsIgnoreCase("True")) {
						jarray1.put("Active");
					} else {
						jarray1.put("Deactive");
					}

					array1.put(jarray1);

				}

			} else if (type.equalsIgnoreCase("crea_ad_user")) {
				Query query = null;
				String DBType = environment.getRequiredProperty("jdbc.url");
				if (DBType.contains("mysql")) {
					query = getSession().createSQLQuery(
							"SELECT event_time,ip_address,host_name,source_ip,username_event_by,username_event_on,threat,msg FROM User_events_action WHERE threat='User Account Added' AND c_date_time >= now() - INTERVAL 24 HOUR");

				} else {
					query = getSession().createSQLQuery(
							"SELECT event_time,ip_address,host_name,source_ip,username_event_by,username_event_on,threat,msg FROM User_events_action WHERE CONVERT(DATETIME ,event_time) >= DATEADD(day, -1, GETDATE()) and threat='User Account Added'");
				}

				List<Object[]> lis = query.list();
//				List<Object[]> list = getSession().createSQLQuery(
//						"SELECT event_time,ip_address,username_event_on,msg FROM User_events_action WHERE threat='User Account Added' AND c_date_time >= now() - INTERVAL 24 HOUR")
//						.list();

				for (Object[] objects : lis) {

					JSONArray jarray1 = null;
					jarray1 = new JSONArray();
					jarray1.put(objects[0].toString());
					jarray1.put(objects[1].toString());
					jarray1.put(objects[2].toString());
					jarray1.put(objects[3].toString());
					jarray1.put(objects[4].toString());
					jarray1.put(objects[5].toString());
					jarray1.put(objects[6].toString());
					jarray1.put(objects[7].toString());

					array1.put(jarray1);

				}
			} else if (type.equalsIgnoreCase("del_ad_user")) {
				Query query = null;
				String DBType = environment.getRequiredProperty("jdbc.url");
				if (DBType.contains("mysql")) {
					query = getSession().createSQLQuery(
							"SELECT event_time,ip_address,host_name,source_ip,username_event_by,username_event_on,threat,msg FROM User_events_action WHERE threat='User Account Removed' AND c_date_time >= now() - INTERVAL 24 HOUR");

				} else {
					query = getSession().createSQLQuery(
							"SELECT event_time,ip_address,host_name,source_ip,username_event_by,username_event_on,threat,msg FROM User_events_action WHERE CONVERT(DATETIME ,event_time) >= DATEADD(day, -1, GETDATE()) and threat='User Account Removed'");
				}

				List<Object[]> lis = query.list();
//				List<Object[]> list = getSession().createSQLQuery(
//						"SELECT event_time,ip_address,username_event_on,msg FROM User_events_action WHERE threat='User Account Removed' AND c_date_time >= now() - INTERVAL 24 HOUR")
//						.list();

				for (Object[] objects : lis) {

					JSONArray jarray1 = null;
					jarray1 = new JSONArray();
					jarray1.put(objects[0].toString());
					jarray1.put(objects[1].toString());
					jarray1.put(objects[2].toString());
					jarray1.put(objects[3].toString());
					jarray1.put(objects[4].toString());
					jarray1.put(objects[5].toString());
					jarray1.put(objects[6].toString());
					jarray1.put(objects[7].toString());

					array1.put(jarray1);

				}
			} else if (type.equalsIgnoreCase("unlock_user")) {
				Query query = null;
				String DBType = environment.getRequiredProperty("jdbc.url");
				if (DBType.contains("mysql")) {
					query = getSession().createSQLQuery(
							"SELECT event_time,ip_address,host_name,source_ip,username_event_by,username_event_on,threat,msg FROM User_events_action WHERE threat='User Account Unlocked' AND c_date_time >= now() - INTERVAL 24 HOUR");

				} else {
					query = getSession().createSQLQuery(
							"SELECT event_time,ip_address,host_name,source_ip,username_event_by,username_event_on,threat,msg FROM User_events_action WHERE CONVERT(DATETIME ,event_time) >= DATEADD(day, -1, GETDATE()) and threat='User Account Unlocked'");
				}

				List<Object[]> lis = query.list();

//				List<Object[]> list = getSession().createSQLQuery(
//						"SELECT event_time,ip_address,username_event_on,msg FROM User_events_action WHERE threat='User Account Unlocked' AND c_date_time >= now() - INTERVAL 24 HOUR")
//						.list();

				for (Object[] objects : lis) {

					JSONArray jarray1 = null;
					jarray1 = new JSONArray();
					jarray1.put(objects[0].toString());
					jarray1.put(objects[1].toString());
					jarray1.put(objects[2].toString());
					jarray1.put(objects[3].toString());
					jarray1.put(objects[4].toString());
					jarray1.put(objects[5].toString());
					jarray1.put(objects[6].toString());
					jarray1.put(objects[7].toString());

					array1.put(jarray1);

				}
			} else if (type.equalsIgnoreCase("lock_user")) {
				Query query = null;
				String DBType = environment.getRequiredProperty("jdbc.url");
				if (DBType.contains("mysql")) {
					query = getSession().createSQLQuery(
							"SELECT event_time,ip_address,host_name,source_ip,username_event_by,username_event_on,threat,msg FROM User_events_action WHERE threat='User Account Lock' AND c_date_time >= now() - INTERVAL 24 HOUR");

				} else {
					query = getSession().createSQLQuery(
							"SELECT event_time,ip_address,host_name,source_ip,username_event_by,username_event_on,threat,msg FROM User_events_action WHERE CONVERT(DATETIME ,event_time) >= DATEADD(day, -1, GETDATE()) and threat='User Account Lock'");
				}

				List<Object[]> lis = query.list();
//				List<Object[]> list = getSession().createSQLQuery(
//						"SELECT event_time,ip_address,username_event_on,msg FROM User_events_action WHERE threat='User Account Lock' AND c_date_time >= now() - INTERVAL 24 HOUR")
//						.list();

				for (Object[] objects : lis) {

					JSONArray jarray1 = null;
					jarray1 = new JSONArray();
					jarray1.put(objects[0].toString());
					jarray1.put(objects[1].toString());
					jarray1.put(objects[2].toString());
					jarray1.put(objects[3].toString());
					jarray1.put(objects[4].toString());
					jarray1.put(objects[5].toString());
					jarray1.put(objects[6].toString());
					jarray1.put(objects[7].toString());

					array1.put(jarray1);

				}
			} else {

				Query query = null;
				String DBType = environment.getRequiredProperty("jdbc.url");
				if (DBType.contains("mysql")) {
					// //System.out.println("inside else@@@ "+"SELECT
					// e.event_time,e.ip_address,e.source_ip,e.threat,e.username_event_by,i.lastLogon,i.passwordChangeable,i.passwordLastSet
					// FROM user_events_action e INNER JOIN user_inventory_stat i ON
					// e.username_event_on=i.samAccountName WHERE e.ip_address='" + type + "' AND
					// e.event_time > (NOW() - INTERVAL 24 hour)");
					query = getSession().createSQLQuery(
							"SELECT e.event_time,e.ip_address,e.source_ip,e.threat,e.username_event_on,i.lastLogon,i.passwordChangeable,i.passwordLastSet FROM user_events_action e INNER JOIN user_inventory_stat i ON e.username_event_on=i.samAccountName WHERE e.ip_address='"
									+ type + "' AND e.event_time > (NOW() - INTERVAL 24 hour)");

				} else {
					query = getSession().createSQLQuery(
							"SELECT e.event_time,e.ip_address,e.source_ip,e.threat,e.username_event_on,i.lastLogon,i.passwordChangeable,i.passwordLastSet FROM user_events_action e INNER JOIN user_inventory_stat i ON e.username_event_on=i.samAccountName WHERE e.ip_address='"
									+ type + "' AND  e.event_time >= DATEADD(hour,-24,GETDATE())");
				}

				/*
				 * List<Object[]> list = getSession().createSQLQuery(
				 * "SELECT e.event_time,e.ip_address,e.source_ip,e.threat,e.username_event_by,i.lastLogon,i.passwordChangeable,i.passwordLastSet FROM user_events_action e \r\n"
				 * +
				 * "INNER JOIN user_inventory_stat i ON e.username_event_on=i.samAccountName WHERE e.ip_address='"
				 * + type + "' AND e.event_time > (NOW() - INTERVAL 24 hour)") .list();
				 */

				List<Object[]> lis = query.list();

				for (Object[] objects : lis) {

					JSONArray jarray1 = null;
					jarray1 = new JSONArray();
					jarray1.put(objects[0].toString());
					jarray1.put(objects[1].toString());
					jarray1.put(objects[2].toString());
					jarray1.put(objects[3].toString());
					jarray1.put(objects[4].toString());
					jarray1.put(objects[5].toString());
					jarray1.put(objects[6].toString());
					jarray1.put(objects[7].toString());

					array1.put(jarray1);

				}

			}

		} catch (Exception e) {
			// System.out.println("[Error Geting Onclick info DaoIMPL ]" + e);
			e.printStackTrace();
		}

		return array1;
	}

	@Override
	public JSONArray enabledisableuser() {
		// //System.out.println("Inside dashboardaoImpl enabledisableuser method");
		JSONArray array = null;
		JSONArray arraydiffer = null;
		HashMap<Integer, String> values = DeviceType.values;
		JSONArray array1 = null;
		array1 = new JSONArray();
		int up = 0;

		Session s = getSession();
		String differenceseconds = null;
		// System.out.println("s =" + s);

		try {

			array = new JSONArray();
			arraydiffer = new JSONArray();
			Criteria crit1 = getSession().createCriteria(User_inventory_stat.class);
			ProjectionList proList1 = Projections.projectionList();
			proList1.add(Projections.count("enabled"));
			crit1.add(Restrictions.eq("enabled", "True"));

			crit1.setProjection(proList1);

			List totalRowCount = crit1.list();
			array.put(totalRowCount);
			Query query = null;
			String DBType = environment.getRequiredProperty("jdbc.url");
			if (DBType.contains("mysql")) {
				query = getSession()
						.createSQLQuery("SELECT count(enabled) FROM user_inventory_stat WHERE enabled='True'");
			} else {
				query = getSession()
						.createSQLQuery("SELECT count(enabled) FROM user_inventory_stat WHERE enabled='True'");
			}

			List totalRowdiffer = query.list();
			array.put(totalRowdiffer);

		} catch (Exception e) {
			// System.out.println("Exception Geting TOtal User Count :- " + e);
			e.printStackTrace();

		}

		return array;

	}

	@Override
	public JSONArray userpasschange() {
		// //System.out.println("Inside dashboardaoImpl userpasschange method");
		JSONArray array = null;
		JSONArray arraydiffer = null;
		HashMap<Integer, String> values = DeviceType.values;
		JSONArray array1 = null;
		array1 = new JSONArray();
		int up = 0;

		Session s = getSession();
		String differenceseconds = null;
		// System.out.println("s =" + s);

		try {

			array = new JSONArray();
			arraydiffer = new JSONArray();
//			Criteria crit1 = getSession().createCriteria(User_events_action.class);
//			ProjectionList proList1 = Projections.projectionList();
//			proList1.add(Projections.count("threat"));
//			crit1.add(Restrictions.eq("threat", "Password Change Succeeded"));
//			
//			Calendar c = Calendar.getInstance();
//			Date date1 = c.getTime();
//			c.add(Calendar.MINUTE, -10);
//			c.setTime(date1);
//
//
//			crit1.setProjection(proList1);
//
//			List totalRowCount = crit1.list();
//			array.put(totalRowCount);
			Query query = null;
			String DBType = environment.getRequiredProperty("jdbc.url");
			if (DBType.contains("mysql")) {
				query = getSession().createSQLQuery(
						"SELECT COUNT(threat) FROM user_events_action WHERE threat='Password Change Succeeded' and event_time  > now() - interval 10 MINUTE;");
			} else {
				query = getSession().createSQLQuery(
						"SELECT COUNT(threat) FROM user_events_action WHERE threat='Password Change Succeeded' and event_time  > now() - interval 10 MINUTE;");
			}

			List totalRowdiffer = query.list();
			array.put(totalRowdiffer);

		} catch (Exception e) {
			// System.out.println("Exception Geting TOtal User Count :- " + e);
			e.printStackTrace();

		}

		return array;

	}

	@Override
	public JSONArray active_user() {
		// //System.out.println("Inside dashboardaoImpl active_user method");
		JSONArray array = null;
		JSONArray arraydiffer = null;

		Session s = getSession();
		// System.out.println("s =" + s);

		try {

			array = new JSONArray();
			arraydiffer = new JSONArray();
			Criteria crit1 = getSession().createCriteria(active_directory_stat.class);
			ProjectionList proList1 = Projections.projectionList();
			proList1.add(Projections.count("status"));
			crit1.add(Restrictions.eq("status", "Active"));
			crit1.setProjection(proList1);
			List totalRowCount = crit1.list();
			array.put(totalRowCount);
			Query query = null;
			String DBType = environment.getRequiredProperty("jdbc.url");
			if (DBType.contains("mysql")) {
				query = getSession()
						.createSQLQuery("SELECT COUNT(status) FROM active_directory_stat where status='Active'");
			} else {
				query = getSession()
						.createSQLQuery("SELECT COUNT(status) FROM active_directory_stat where status='Active'");
			}

			List totalRowdiffer = query.list();
			array.put(totalRowdiffer);

		} catch (Exception e) {
			// System.out.println("Exception Geting TOtal User Count :- " + e);
			e.printStackTrace();
		}
		return array;
	}

	@Override
	public JSONArray inactive_user() {
		// //System.out.println("Inside dashboardaoImpl inactive_user method");
		JSONArray array = null;
		JSONArray arraydiffer = null;

		Session s = getSession();
		// System.out.println("s =" + s);

		try {

			array = new JSONArray();
			arraydiffer = new JSONArray();
			Criteria crit1 = getSession().createCriteria(active_directory_stat.class);
			ProjectionList proList1 = Projections.projectionList();
			proList1.add(Projections.count("status"));
			crit1.add(Restrictions.eq("status", "Inactive"));
			crit1.setProjection(proList1);
			List totalRowCount = crit1.list();
			array.put(totalRowCount);
			Query query = null;
			String DBType = environment.getRequiredProperty("jdbc.url");
			if (DBType.contains("mysql")) {
				query = getSession()
						.createSQLQuery("SELECT COUNT(status) FROM active_directory_stat where status='Inactive'");
			} else {
				query = getSession()
						.createSQLQuery("SELECT COUNT(status) FROM active_directory_stat where status='Inactive'");
			}

			List totalRowdiffer = query.list();
			array.put(totalRowdiffer);

		} catch (Exception e) {
			// System.out.println("Exception Geting TOtal User Count :- " + e);
			e.printStackTrace();
		}
		return array;
	}

	@Override
	public JSONArray disableuser() {
		// //System.out.println("Inside dashboardaoImpl disableuser method");
		JSONArray array = null;
		JSONArray arraydiffer = null;
		HashMap<Integer, String> values = DeviceType.values;
		JSONArray array1 = null;
		array1 = new JSONArray();
		int up = 0;

		Session s = getSession();
		String differenceseconds = null;
		// System.out.println("s =" + s);

		try {

			array = new JSONArray();
			arraydiffer = new JSONArray();
			Criteria crit1 = getSession().createCriteria(User_inventory_stat.class);
			ProjectionList proList1 = Projections.projectionList();
			proList1.add(Projections.count("enabled"));
			crit1.add(Restrictions.eq("enabled", "False"));

			crit1.setProjection(proList1);

			List totalRowCount = crit1.list();
			array.put(totalRowCount);
			Query query = null;
			String DBType = environment.getRequiredProperty("jdbc.url");
			if (DBType.contains("mysql")) {
				query = getSession()
						.createSQLQuery("SELECT count(enabled) FROM user_inventory_stat WHERE enabled='False'");
			} else {
				query = getSession()
						.createSQLQuery("SELECT count(enabled) FROM user_inventory_stat WHERE enabled='False'");
			}

			List totalRowdiffer = query.list();
			array.put(totalRowdiffer);

		} catch (Exception e) {
			// System.out.println("Exception Geting TOtal User Count :- " + e);
			e.printStackTrace();

		}

		return array;

	}

	@Override
	public JSONArray createaduser() {
		// //System.out.println("Inside dashboardaoImpl createaduser method");
		JSONArray array = null;
		JSONArray arraydiffer = null;
		HashMap<Integer, String> values = DeviceType.values;
		JSONArray array1 = null;
		array1 = new JSONArray();
		int up = 0;

		Session s = getSession();
		String differenceseconds = null;
		// System.out.println("s =" + s);

		try {

			array = new JSONArray();
			arraydiffer = new JSONArray();
			Criteria crit1 = getSession().createCriteria(User_events_action.class);
			ProjectionList proList1 = Projections.projectionList();
			proList1.add(Projections.count("threat"));
			crit1.add(Restrictions.eq("threat", "User Account Added"));

			crit1.setProjection(proList1);

			List totalRowCount = crit1.list();
			array.put(totalRowCount);
			Query query = null;
			String DBType = environment.getRequiredProperty("jdbc.url");
			if (DBType.contains("mysql")) {
				query = getSession().createSQLQuery(
						"SELECT count(threat) FROM User_events_action WHERE threat='User Account Added'");
			} else {
				query = getSession().createSQLQuery(
						"SELECT count(threat) FROM User_events_action WHERE threat='User Account Added'");
			}

			List totalRowdiffer = query.list();
			array.put(totalRowdiffer);

		} catch (Exception e) {
			// System.out.println("Exception Geting TOtal User Count :- " + e);
			e.printStackTrace();

		}

		return array;

	}

	@Override
	public JSONArray deladuser() {
		// //System.out.println("Inside dashboardaoImpl deladuser method");
		JSONArray array = null;
		JSONArray arraydiffer = null;
		HashMap<Integer, String> values = DeviceType.values;
		JSONArray array1 = null;
		array1 = new JSONArray();
		int up = 0;

		Session s = getSession();
		String differenceseconds = null;
		// System.out.println("s =" + s);

		try {

			array = new JSONArray();
			arraydiffer = new JSONArray();
			/*
			 * Criteria crit1 = getSession().createCriteria(User_events_action.class);
			 * ProjectionList proList1 = Projections.projectionList();
			 * proList1.add(Projections.count("threat"));
			 * crit1.add(Restrictions.eq("threat", "User Account Removed"));
			 * 
			 * crit1.setProjection(proList1);
			 * 
			 * List totalRowCount = crit1.list(); array.put(totalRowCount);
			 */
			Query query = null;
			String DBType = environment.getRequiredProperty("jdbc.url");
			if (DBType.contains("mysql")) {
				query = getSession().createSQLQuery(
						"SELECT count(threat) FROM User_events_action WHERE threat='User Account Removed'");
			} else {
				query = getSession().createSQLQuery(
						"SELECT count(threat) FROM User_events_action WHERE threat='User Account Removed'");
			}

			List totalRowdiffer = query.list();
			array.put(totalRowdiffer);

		} catch (Exception e) {
			// System.out.println("Exception Geting TOtal User Count :- " + e);
			e.printStackTrace();

		}

		return array;

	}

	@Override
	public JSONArray unlockuser() {
		// //System.out.println("Inside dashboardaoImpl unlockuser method");
		JSONArray array = null;
		JSONArray arraydiffer = null;
		HashMap<Integer, String> values = DeviceType.values;
		JSONArray array1 = null;
		array1 = new JSONArray();
		int up = 0;

		Session s = getSession();
		String differenceseconds = null;
		// System.out.println("s =" + s);

		try {

			array = new JSONArray();
			arraydiffer = new JSONArray();
			/*
			 * Criteria crit1 = getSession().createCriteria(User_events_action.class);
			 * ProjectionList proList1 = Projections.projectionList();
			 * proList1.add(Projections.count("threat"));
			 * crit1.add(Restrictions.eq("threat", "User Account Removed"));
			 * 
			 * crit1.setProjection(proList1);
			 * 
			 * List totalRowCount = crit1.list(); array.put(totalRowCount);
			 */
			Query query = null;
			String DBType = environment.getRequiredProperty("jdbc.url");
			if (DBType.contains("mysql")) {
				query = getSession().createSQLQuery(
						"SELECT count(threat) FROM User_events_action WHERE threat='User Account Unlocked'");
			} else {
				query = getSession().createSQLQuery(
						"SELECT count(threat) FROM User_events_action WHERE threat='User Account Unlocked'");
			}

			List totalRowdiffer = query.list();
			array.put(totalRowdiffer);

		} catch (Exception e) {
			// System.out.println("Exception Geting TOtal User Count :- " + e);
			e.printStackTrace();

		}

		return array;

	}

	@Override
	public JSONArray getLockedUserDetails() {
		// TODO Auto-generated method stub
		return null;
	}

	@Override
	public JSONArray rcaSourceIpList() {
		JSONArray topSrcIP = new JSONArray();
		try {
			// deviceIP = deviceIP.replaceAll(",", "','");
			String nowDate = null;
			String afterDate = null;
			try {
				// //System.out.println("inside rcaSourceIpList...");
				DateTimeFormatter format = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");

				LocalDateTime now = LocalDateTime.now();
				LocalDateTime then = now.minusDays(6);
				nowDate = now.format(format);
				afterDate = then.format(format);
				// System.out.println(String.format("Now: %s\nThen: %s", nowDate, afterDate));
			} catch (Exception e) {
				e.printStackTrace();
			}
			@SuppressWarnings("unchecked")
			List<Object[]> list = getSession().createSQLQuery(
					"SELECT d.l_source_ip,COUNT(d.l_source_ip) FROM  device_all_syslogs d  join  siem_events_merged_all s on d.l_source_ip=s.l_source_ip WHERE s.l_count >=3 AND d.l_param in ('ICMP Flood','TCP Flood','Remote Access Login Failed','User Login Failure') GROUP BY d.l_source_ip")
					.list();
			for (Object[] objects : list) {
				// System.out.println("List" + objects[0].toString());
				JSONObject JSONSrcObj = new JSONObject();
				JSONSrcObj.put("name", objects[0].toString());
				JSONSrcObj.put("y", objects[1].toString());
				topSrcIP.put(JSONSrcObj);
			}

		} catch (Exception e) {
			// System.out.println("Exception in rcaSourceIpList Dao method: " + e);
			e.printStackTrace();
		}
		JSONObject final_jobj = new JSONObject();

		final_jobj.put("srcip", topSrcIP);
		JSONArray final_jarray = new JSONArray();
		final_jarray.put(final_jobj);
		return final_jarray;
	}

	@Override
	public JSONArray rcaSourceIPView(String sip) {
		int percentage = 0;
		double total_per = 0.0;
		HashMap<String, String> hm = DeviceType.hm;
		HashMap<Integer, String> values = DeviceType.values;
		// //System.out.println("Onclick Info rcaSourceIPView DaoImpl !!!" + sip);

		JSONArray array1 = new JSONArray();

		try {

			List<Object[]> list = getSession().createSQLQuery(
					"SELECT d.r_time,d.ip_address,d.l_source_ip,d.l_source_port,d.l_destination_ip,d.l_destination_port , d.l_param, d.l_value ,s.l_count,d.l_msg, d.l_threat,d.l_level,d.l_protocol,s.SR_NO,s.tip_id,d.l_severity FROM device_all_syslogs d  join  siem_events_merged_all s on d.l_source_ip=s.l_source_ip where s.l_count >=3 and d.l_param in ('ICMP Flood','TCP Flood','Remote Access Login Failed','User Login Failure') and  d.l_source_ip = '"
							+ sip + "'")
					.list();

			for (Object[] objects1 : list) {

				JSONArray jarray1 = null;
				jarray1 = new JSONArray();
				JSONObject jsonrow = new JSONObject();
				jsonrow.put("date", objects1[0]);
				jsonrow.put("insertionTime", objects1[0]);
				jsonrow.put("ruleDetectionTime", objects1[0]);
				jsonrow.put("severityLevel", objects1[15]);
				jsonrow.put("threatLevel", objects1[11].toString());
				if (objects1[6].toString().contains("tcp")) {
					jsonrow.put("protocolType", "TCP");
				} else {
					jsonrow.put("protocolType", "UDP");
				}
				jsonrow.put("ip", objects1[1]);
//				jarray1.put(objects1[0]);
//				jarray1.put(objects1[1]);
				String ip1 = objects1[1].toString();
				String d_type = hm.get(ip1);
				if (d_type == null) {
					jsonrow.put("device", "NA");
					jsonrow.put("branch", "NA");
				} else {
					String[] stringarray = d_type.split("[~]+");
					jsonrow.put("device", stringarray[0]);
					jsonrow.put("branch", stringarray[1]);
				}

				if (objects1[2].toString().equalsIgnoreCase("NA")) {

					jsonrow.put("sourceip", objects1[2].toString());
					// System.out.println("sourceip == " + objects1[2]);
				} else {
					jsonrow.put("sourceip", objects1[2].toString());
					/*
					 * jsonrow.put("sourceip",
					 * "<a href='#'   style='color:#60a3e8'  data-target='#modal-editdevice' data-toggle='modal' onclick='viewsourceip(\""
					 * + objects1[2].toString() + "\")'>" + objects1[2].toString() + "</a>");
					 */
				}
				// //System.out.println("source ip:="+ objects1[2]);
				if (objects1[3].toString().contains(",")) {
					jsonrow.put("sourceport", "Multiple ports");
				} else {
					jsonrow.put("sourceport", objects1[3].toString());
				}
				// jsonrow.put("destionip", objects1[4]);
				if (objects1[4].toString().equalsIgnoreCase("NA")) {
					jsonrow.put("destionip", objects1[1]);
				} else {
					jsonrow.put("destionip", objects1[4]);
				}
				if (objects1[5].toString().contains(",")) {
					jsonrow.put("destionport", "Multiple ports");
				} else {
					jsonrow.put("destionport", objects1[5].toString());
				}
				jsonrow.put("rule", objects1[10].toString());
				jsonrow.put("param", objects1[6]);
				// jsonrow.put("value", objects1[7]);
				if (objects1[7] == null || objects1[7].equals(" ")) {
					// System.out.println("l_value of null=:");

					jsonrow.put("value", "NA");
				} else {

					String pattern = ".*T[^u]\\d+\\..*";
					String pattern1 = ".*T[^u]\\d+";
					// //System.out.println("objects1[7].toString().matches(pattern1):"+objects1[7].toString().matches(pattern1));
					if (objects1[7].toString().matches(pattern) || objects1[7].toString().matches(pattern1)) {
						jsonrow.put("value",
								"<a href='#'  style='color:#60a3e8'  data-target='#modal-editdevice' data-toggle='modal' onclick='viewRule(\""
										+ objects1[7].toString() + "\")'>" + objects1[7].toString() + "</a>");
					} else {
						// //System.out.println("NO MATCH");
						jsonrow.put("value", objects1[7].toString());
					}
				}
				jsonrow.put("count", objects1[8]);
				jsonrow.put("msg", objects1[9]);
				jsonrow.put("action",
						"<a href='#' data-toggle='modal' data-target='#editUser'onclick='suggestiopnDetails(\""
								+ objects1[1] + "\",\"" + objects1[2] + "\", \"" + objects1[10] + "\",\"" + objects1[12]
								+ "\",\"" + objects1[3] + "\",\"" + objects1[4] + "\",\"" + objects1[5] + "\",\""
								+ objects1[6] + "\",\"" + objects1[13] + "\")'>" + '+' + "</a>");
				String isLevel = "";
				if (objects1[11] == null) {
					isLevel = "false";
				} else {
					String level1 = objects1[11].toString();
					// //System.out.println("Integer.parseInt(level1):=" +
					// Double.parseDouble(level1));

					// if (Integer.parseInt(level1) >5) {
					// per= Double.parseDouble(level1)-2;
					// //System.out.println("per:" + per);
					total_per = Double.parseDouble(level1) / 7;
					// //System.out.println("inside level:=" + total_per);
					percentage = (int) (total_per * 100);

				}
				jsonrow.put("level", percentage);
				if (!objects1[14].toString().equalsIgnoreCase("NA")) {
					// System.out.println("Insdie values:=" + objects1[14].toString());
					Criteria crit11 = getSession().createCriteria(siem_tip.class);
					ProjectionList proListt1 = Projections.projectionList();
					proListt1.add(Projections.property("data"));
					proListt1.add(Projections.property("IP"));

					crit11.setProjection(proListt1);

					crit11.add(Restrictions.eq("sr_no", Integer.parseInt(objects1[14].toString())));

					List<Object[]> lis11 = crit11.list();
					for (Object[] objects11 : lis11) {
						jsonrow.put("ioc", "Compromised " + objects11[0] + " found in the event.");

					}

				} else {
					jsonrow.put("ioc", "NA");
				}

				Criteria crit11 = getSession().createCriteria(ReputationIpDetails.class);
				ProjectionList proListt1 = Projections.projectionList();
				proListt1.add(Projections.property("blacklistChecks"));
				proListt1.add(Projections.property("vpnDetectionCheck"));
				proListt1.add(Projections.property("reputationScore"));
				proListt1.add(Projections.property("actionTaken"));
				crit11.setProjection(proListt1);
				crit11.add(Restrictions.eq("ipaddress", ip1));
				List<Object[]> lis11 = crit11.list();
				if (lis11.size() != 0) {
					for (Object[] objects11 : lis11) {
						String value123 = objects11[2].toString();
						String score = value123.substring(0, value123.lastIndexOf("%"));
						// System.out.println("score == " + score);
						jsonrow.put("rulematch", "Yes");
						if (Integer.valueOf(objects1[11].toString()) > 5 && Integer.valueOf(score) > 50) {
							List<Object[]> lis111 = getSession().createSQLQuery(
									"SELECT action_id,action_name from siem_action_for_events WHERE ip_address='" + ip1
											+ "' AND source_ip='" + objects1[2] + "' AND param='" + objects1[6] + "'")
									.list();
							if (lis111.size() != 0) {
								for (Object[] objects111 : lis111) {
									jsonrow.put("actionTaken",
											"<a href='#' data-toggle='modal' data-target='#actionTakenModel'onclick='actionTakenDetails(\""
													+ objects111[0] + "\")'>" + objects11[3].toString() + " "
													+ objects111[0] + "</a>");
								}
							} else {
								jsonrow.put("actionTaken", "No");
							}
						} else {
							jsonrow.put("actionTaken", "No");
						}
						if (objects1[2].toString().equalsIgnoreCase("NA")) {
							jsonrow.put("scoreReputation", "0");
						} else {
							jsonrow.put("scoreReputation", score);
						}
					}
				} else {
					jsonrow.put("rulematch", "NA");
					jsonrow.put("actionTaken", "NA");
					jsonrow.put("scoreReputation", "NA");
				}

				array1.put(jsonrow);

			}

		} catch (Exception e) {
			// System.out.println("[Error Geting Onclick info DaoIMPL ]" + e);
			e.printStackTrace();
		}

		return array1;
	}

	@Override
	public JSONArray getAllEventListing(String value, String ip) {
		int percentage = 0;
		double total_per = 0.0;
		double per = 0;
		// System.out.println("values of evnets:" + value + " ip" + ip);
		HashMap<Integer, String> values = DeviceType.values;
		JSONArray jarray = null;
		jarray = new JSONArray();
		HashMap<String, String> hm = DeviceType.hm;
		String param1 = "";
		String param = "";
		if (!ip.equalsIgnoreCase("all")) {
			param1 = " AND ip_address='" + ip + "'";
			// //System.out.println("Param1::::::::: '''''" + param1);
			// //System.out.println("inside all ::::::::");
		}

		try {

			/*
			 * Session s = getSession();
			 * 
			 * Criteria crit1 = getSession().createCriteria(siem_events_merged_all.class);
			 * 
			 * ProjectionList proList1 = Projections.projectionList();
			 * proList1.add(Projections.property("r_time"));
			 * proList1.add(Projections.property("ip_address"));
			 * proList1.add(Projections.property("l_source_ip"));
			 * proList1.add(Projections.property("l_source_port"));
			 * proList1.add(Projections.property("l_destination_ip"));
			 * proList1.add(Projections.property("l_destination_port"));
			 * proList1.add(Projections.property("l_param"));
			 * proList1.add(Projections.property("l_value"));
			 * proList1.add(Projections.property("l_count"));
			 * proList1.add(Projections.property("l_msg"));
			 * proList1.add(Projections.property("l_threat"));
			 * proList1.add(Projections.property("l_level"));
			 * proList1.add(Projections.property("l_protocol"));
			 * proList1.add(Projections.property("sr_no"));
			 * proList1.add(Projections.property("tip_id"));
			 * proList1.add(Projections.property("l_severity"));
			 * 
			 * 
			 * crit1.setProjection(proList1);
			 * 
			 * 
			 * String value12 = values.get(1);
			 * //System.out.println("The Device Type of else  =:- " + value12); String[]
			 * stringarray11 = value12.split("[~]+"); int m =
			 * Integer.parseInt(stringarray11[0]); int d =
			 * Integer.parseInt(stringarray11[1]); int h =
			 * Integer.parseInt(stringarray11[2]);
			 * //System.out.println("stringarray[0]dsfsdfsfd" + m + d + h); SimpleDateFormat
			 * dateFormat = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss"); Calendar c =
			 * Calendar.getInstance(); Date date1 = c.getTime(); c.setTime(date1); //
			 * //Perform addition/subtraction
			 * 
			 * c.add(Calendar.MONTH, -m); c.add(Calendar.DATE, -d); c.add(Calendar.HOUR,
			 * -h);
			 * 
			 * // Convert calendar back to Date Date currentDatePlusOne = c.getTime();
			 * //System.out.println("currentDatePlusOne.."+currentDatePlusOne+" date1.."
			 * +date1 ); crit1.add(Restrictions.gt("r_time", currentDatePlusOne));
			 * crit1.add(Restrictions.lt("r_time", date1));
			 * crit1.add(Restrictions.ge("l_count", 3));
			 * crit1.add(Restrictions.in("l_param",
			 * Arrays.asList("ICMP Flood","TCP Flood","Remote Access Login Failed"
			 * ,"User Login Failure"))); List<Object[]> lis1 = crit1.list();
			 * //System.out.println("listinggggggg "+lis1);
			 */
			String nowDate = null;
			String afterDate = null;
			try {
				// //System.out.println("inside rcaSourceIpList...");
				DateTimeFormatter format = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");

				LocalDateTime now = LocalDateTime.now();
				LocalDateTime then = now.minusDays(6);
				nowDate = now.format(format);
				afterDate = then.format(format);
				// System.out.println(String.format("Now: %s\nThen: %s", nowDate, afterDate));
			} catch (Exception e) {
				e.printStackTrace();
			}
			@SuppressWarnings("unchecked")
			List<Object[]> list = getSession().createSQLQuery(
					"SELECT   d.r_time,d.ip_address,d.l_source_ip,d.l_source_port,d.l_destination_ip,d.l_destination_port , d.l_param, d.l_value ,s.l_count,d.l_msg, d.l_threat,d.l_level,d.l_protocol,s.SR_NO,s.tip_id,d.l_severity FROM device_all_syslogs d  join  siem_events_merged_all s on d.l_source_ip=s.l_source_ip where s.l_count >=3 and d.l_param in ('ICMP Flood','TCP Flood','Remote Access Login Failed','User Login Failure')")
					.list();

			// int sr_no=0;
			for (Object[] objects1 : list) {

				JSONArray jarray1 = null;
				jarray1 = new JSONArray();
				JSONObject jsonrow = new JSONObject();
				jsonrow.put("date", objects1[0]);
				jsonrow.put("insertionTime", objects1[0]);
				jsonrow.put("ruleDetectionTime", objects1[0]);
				jsonrow.put("severityLevel", objects1[15]);
				jsonrow.put("threatLevel", objects1[11].toString());
				if (objects1[6].toString().contains("tcp")) {
					jsonrow.put("protocolType", "TCP");
				} else {
					jsonrow.put("protocolType", "UDP");
				}
				jsonrow.put("ip", objects1[1]);
//				jarray1.put(objects1[0]);
//				jarray1.put(objects1[1]);
				String ip1 = objects1[1].toString();
				String d_type = hm.get(ip1);
				if (d_type == null) {
					jsonrow.put("device", "NA");
					jsonrow.put("branch", "NA");
				} else {
					String[] stringarray = d_type.split("[~]+");
					jsonrow.put("device", stringarray[0]);
					jsonrow.put("branch", stringarray[1]);
				}

				if (objects1[2].toString().equalsIgnoreCase("NA")) {

					jsonrow.put("sourceip", objects1[2].toString());
					// System.out.println("sourceip == " + objects1[2]);
				} else {
					jsonrow.put("sourceip", objects1[2].toString());
					/*
					 * jsonrow.put("sourceip",
					 * "<a href='#'   style='color:#60a3e8'  data-target='#modal-editdevice' data-toggle='modal' onclick='viewsourceip(\""
					 * + objects1[2].toString() + "\")'>" + objects1[2].toString() + "</a>");
					 */
				}
				// //System.out.println("source ip:="+ objects1[2]);
				if (objects1[3].toString().contains(",")) {
					jsonrow.put("sourceport", "Multiple ports");
				} else {
					jsonrow.put("sourceport", objects1[3].toString());
				}
				// jsonrow.put("destionip", objects1[4]);
				if (objects1[4].toString().equalsIgnoreCase("NA")) {
					jsonrow.put("destionip", objects1[1]);
				} else {
					jsonrow.put("destionip", objects1[4]);
				}
				if (objects1[5].toString().contains(",")) {
					jsonrow.put("destionport", "Multiple ports");
				} else {
					jsonrow.put("destionport", objects1[5].toString());
				}
				jsonrow.put("rule", objects1[10].toString());
				jsonrow.put("param", objects1[6]);
				// jsonrow.put("value", objects1[7]);
				if (objects1[7] == null || objects1[7].equals(" ")) {
					// System.out.println("l_value of null=:");

					jsonrow.put("value", "NA");
				} else {

					String pattern = ".*T[^u]\\d+\\..*";
					String pattern1 = ".*T[^u]\\d+";
					// //System.out.println("objects1[7].toString().matches(pattern1):"+objects1[7].toString().matches(pattern1));
					if (objects1[7].toString().matches(pattern) || objects1[7].toString().matches(pattern1)) {
						jsonrow.put("value",
								"<a href='#'  style='color:#60a3e8'  data-target='#modal-editdevice' data-toggle='modal' onclick='viewRule(\""
										+ objects1[7].toString() + "\")'>" + objects1[7].toString() + "</a>");
					} else {
						// //System.out.println("NO MATCH");
						jsonrow.put("value", objects1[7].toString());
					}
				}
				jsonrow.put("count", objects1[8]);
				jsonrow.put("msg", objects1[9]);
				jsonrow.put("action",
						"<a href='#' data-toggle='modal' data-target='#editUser'onclick='suggestiopnDetails(\""
								+ objects1[1] + "\",\"" + objects1[2] + "\", \"" + objects1[10] + "\",\"" + objects1[12]
								+ "\",\"" + objects1[3] + "\",\"" + objects1[4] + "\",\"" + objects1[5] + "\",\""
								+ objects1[6] + "\",\"" + objects1[13] + "\")'>" + '+' + "</a>");
				String isLevel = "";
				if (objects1[11] == null) {
					isLevel = "false";
				} else {
					String level1 = objects1[11].toString();
					// //System.out.println("Integer.parseInt(level1):=" +
					// Double.parseDouble(level1));

					// if (Integer.parseInt(level1) >5) {
					// per= Double.parseDouble(level1)-2;
					// //System.out.println("per:" + per);
					total_per = Double.parseDouble(level1) / 7;
					// //System.out.println("inside level:=" + total_per);
					percentage = (int) (total_per * 100);

				}
				jsonrow.put("level", percentage);
				if (!objects1[14].toString().equalsIgnoreCase("NA")) {
					// System.out.println("Insdie values:=" + objects1[14].toString());
					Criteria crit11 = getSession().createCriteria(siem_tip.class);
					ProjectionList proListt1 = Projections.projectionList();
					proListt1.add(Projections.property("data"));
					proListt1.add(Projections.property("IP"));

					crit11.setProjection(proListt1);

					crit11.add(Restrictions.eq("sr_no", Integer.parseInt(objects1[14].toString())));

					List<Object[]> lis11 = crit11.list();
					for (Object[] objects11 : lis11) {
						jsonrow.put("ioc", "Compromised " + objects11[0] + " found in the event.");

					}

				} else {
					jsonrow.put("ioc", "NA");
				}

				Criteria crit11 = getSession().createCriteria(ReputationIpDetails.class);
				ProjectionList proListt1 = Projections.projectionList();
				proListt1.add(Projections.property("blacklistChecks"));
				proListt1.add(Projections.property("vpnDetectionCheck"));
				proListt1.add(Projections.property("reputationScore"));
				proListt1.add(Projections.property("actionTaken"));
				crit11.setProjection(proListt1);
				crit11.add(Restrictions.eq("ipaddress", ip1));
				List<Object[]> lis11 = crit11.list();
				if (lis11.size() != 0) {
					for (Object[] objects11 : lis11) {
						String value123 = objects11[2].toString();
						String score = value123.substring(0, value123.lastIndexOf("%"));
						// System.out.println("score == " + score);
						jsonrow.put("rulematch", "Yes");
						if (Integer.valueOf(objects1[11].toString()) > 5 && Integer.valueOf(score) > 50) {
							List<Object[]> lis111 = getSession().createSQLQuery(
									"SELECT action_id,action_name from siem_action_for_events WHERE ip_address='" + ip1
											+ "' AND source_ip='" + objects1[2] + "' AND param='" + objects1[6] + "'")
									.list();
							if (lis111.size() != 0) {
								for (Object[] objects111 : lis111) {
									jsonrow.put("actionTaken",
											"<a href='#' data-toggle='modal' data-target='#actionTakenModel'onclick='actionTakenDetails(\""
													+ objects111[0] + "\")'>" + objects11[3].toString() + " "
													+ objects111[0] + "</a>");
								}
							} else {
								jsonrow.put("actionTaken", "No");
							}
						} else {
							jsonrow.put("actionTaken", "No");
						}
						if (objects1[2].toString().equalsIgnoreCase("NA")) {
							jsonrow.put("scoreReputation", "0");
						} else {
							jsonrow.put("scoreReputation", score);
						}
					}
				} else {
					jsonrow.put("rulematch", "NA");
					jsonrow.put("actionTaken", "NA");
					jsonrow.put("scoreReputation", "NA");
				}

				jarray.put(jsonrow);

			}

			// //System.out.println("array" + jarray);

		} catch (Exception e) {
			// System.out.println("[EXCEPTION IN LOGIN THREATS TABLE DATA : ]" + e);
			e.printStackTrace();
		}

		// //System.out.println("Event summary array.. "+jarray);
		return jarray;

	}

	@Override
	public JSONArray getType() {
		JSONArray array1 = new JSONArray();
		try {

			ProjectionList proList = Projections.projectionList();
			proList.add(Projections.property("l_threat"), "l_threat");

			Criteria detailscriteria = getSession().createCriteria(siem_events_merged_all.class)
					.setProjection(Projections.distinct(proList));

			@SuppressWarnings("unchecked")
			List<siem_events_merged_all> data = detailscriteria
					.setResultTransformer(Transformers.aliasToBean(siem_events_merged_all.class)).list();
			for (siem_events_merged_all all : data) {
				if (!(all.getL_threat().equalsIgnoreCase("NA"))) {
					array1.put(all.getL_threat());
				}

			}

		} catch (Exception e) {
			// System.out.println("Exception in ApplicationUserController
			// getCommandReportDao method: " + e);
			e.printStackTrace();
		}
		return array1;
	}

	@Override
	public JSONArray getSourceIp() {
		JSONArray array1 = new JSONArray();
		try {

			ProjectionList proList = Projections.projectionList();
			proList.add(Projections.property("l_source_ip"), "l_source_ip");

			Criteria detailscriteria = getSession().createCriteria(siem_events_merged_all.class)
					.setProjection(Projections.distinct(proList));

			@SuppressWarnings("unchecked")
			List<siem_events_merged_all> data = detailscriteria
					.setResultTransformer(Transformers.aliasToBean(siem_events_merged_all.class)).list();
			for (siem_events_merged_all all : data) {
				if (!(all.getL_source_ip().equalsIgnoreCase("NA"))) {
					array1.put(all.getL_source_ip());
				}

			}

		} catch (Exception e) {
			// System.out.println("Exception in ApplicationUserController
			// getCommandReportDao method: " + e);
			e.printStackTrace();
		}
		// //System.out.println("getSourceIp array1..."+array1);
		return array1;
	}

	@Override
	public JSONArray dashboardTitle(String ip) {
		// //System.out.println("Inside dashboardTitle method");
		JSONArray array = null;

		JSONArray array1 = null;
		array1 = new JSONArray();
		int up = 0;

		HashMap<Integer, String> values = DeviceType.values;
		try {

			array = new JSONArray();
			Criteria crit = getSession().createCriteria(siem_events_merged_all.class);
			ProjectionList proList = Projections.projectionList();
			proList.add(Projections.sum("l_count"));

			crit.setProjection(proList);

			String value = values.get(1);
			String[] stringarray = value.split("[~]+");
			int m = Integer.parseInt(stringarray[0]);
			int d = Integer.parseInt(stringarray[1]);
			int h = Integer.parseInt(stringarray[2]);

			SimpleDateFormat dateFormat = new SimpleDateFormat("dd/M/yyyy");
			Calendar c = Calendar.getInstance();
			Date date1 = c.getTime();
			c.setTime(date1);
			// Perform addition/subtraction

			// c.add(Calendar.MONTH, -m);
			c.add(Calendar.DATE, -7);
			// c.add(Calendar.HOUR, -h);

			// Convert calendar back to Date
			Date currentDatePlusOne = c.getTime();

			// System.out.println("Updated Datevccxzcz " +
			// dateFormat.format(currentDatePlusOne));
			/*
			 * crit.add(Restrictions.gt("r_time", currentDatePlusOne));
			 * crit.add(Restrictions.lt("r_time", date1));
			 */
			crit.add(Restrictions.ge("l_level", "6"));
			crit.add(Restrictions.eq("l_flag", "false"));

			if (!ip.equalsIgnoreCase("all")) {
				crit.add(Restrictions.eq("ip_address", ip));
			}
			// System.out.println("Projection List started" + proList);
			List totalRowCount = crit.list();
			array.put(totalRowCount);
			array.put(dateFormat.format(date1));
			array.put(dateFormat.format(currentDatePlusOne));

		} catch (Exception e) {
			// System.out.println("Exception Geting TOtal Event Count :- " + e);
			e.printStackTrace();

		}

		return array;

	}

	@Override
	public JSONArray reportTitle(String FromDate, String ToDate) {
		// //System.out.println("Inside reportTitle method" + FromDate + " " + ToDate);
		JSONArray array = null;

		JSONArray array1 = null;
		array1 = new JSONArray();
		int up = 0;

		HashMap<Integer, String> values = DeviceType.values;
		try {

			array = new JSONArray();
			Criteria crit = getSession().createCriteria(siem_events_merged_all.class);
			ProjectionList proList = Projections.projectionList();
			proList.add(Projections.sum("l_count"));

			crit.setProjection(proList);

			String value = values.get(1);
			String[] stringarray = value.split("[~]+");
			int m = Integer.parseInt(stringarray[0]);
			int d = Integer.parseInt(stringarray[1]);
			int h = Integer.parseInt(stringarray[2]);

			SimpleDateFormat dateFormat = new SimpleDateFormat("dd/M/yyyy");
			Calendar c = Calendar.getInstance();
			Date date1 = c.getTime();
			c.setTime(date1);
			// Perform addition/subtraction

			c.add(Calendar.MONTH, -m);
			c.add(Calendar.DATE, -d);
			c.add(Calendar.HOUR, -h);

			// Convert calendar back to Date
			Date currentDatePlusOne = c.getTime();

			// System.out.println("Updated Datevccxzcz " +
			// dateFormat.format(currentDatePlusOne));
			crit.add(Restrictions.gt("r_time", currentDatePlusOne));
			crit.add(Restrictions.lt("r_time", date1));
			crit.add(Restrictions.ge("l_level", "6"));
			crit.add(Restrictions.eq("l_flag", "false"));

			/*
			 * if (!ip.equalsIgnoreCase("all")) { crit.add(Restrictions.eq("ip_address",
			 * ip)); }
			 */
			// System.out.println("Projection List started" + proList);
			List totalRowCount = crit.list();
			array.put(totalRowCount);
			array.put(dateFormat.format(date1));
			array.put(dateFormat.format(currentDatePlusOne));

		} catch (Exception e) {
			// System.out.println("Exception Geting TOtal Event Count :- " + e);
			e.printStackTrace();

		}

		return array;

	}

	@Override
	public JSONArray downloadlog(String event_threat, String event_name, String ip) {
		// System.out.println("getactionname1-event_threat.." + event_threat + "
		// event_name " + event_name);
		JSONArray array2 = null;
		try {
			array2 = new JSONArray();

			if (event_name.equalsIgnoreCase("Download LogFile")) {
				Query queryparam = getSession()
						.createSQLQuery("SELECT distinct(l_rawmsg) FROM device_all_syslogs WHERE l_threat='"
								+ event_threat + "' AND ip_address='" + ip + "'");

				@SuppressWarnings("unchecked")
				List<device_all_syslogs> lisparam = queryparam
						.setResultTransformer(Transformers.aliasToBean(device_all_syslogs.class)).list();
				for (device_all_syslogs sourceDrive : lisparam) {
					JSONArray array = new JSONArray();
					array.put(sourceDrive.getL_rawmsg());
					array2.put(array);
				}

			} else if (event_name.equalsIgnoreCase("Download APK")) {

			}
		} catch (Exception e) {
			// System.out.println("Exception in ApplicationUserController
			// getCommandReportDao method: " + e);
			e.printStackTrace();
		}
		// System.out.println("downloadlog " + array2);
		return array2;
	}

	@Override
	public JSONArray ADuserLock() {
		JSONArray jarray = new JSONArray();

		try {
			Query query = null;
			String DBType = environment.getRequiredProperty("jdbc.url");
			if (DBType.contains("mysql")) {
				query = getSession().createSQLQuery(
						"SELECT event_time,username_event_on,COUNT(username_event_on) FROM User_events_action WHERE threat='User Account Lock' AND event_time > (NOW() - INTERVAL 24 HOUR) GROUP BY username_event_on");
			} else {
				query = getSession().createSQLQuery(
						"SELECT event_time,username_event_on,COUNT(username_event_on) FROM User_events_action WHERE threat='User Account Lock' AND  event_time >= DATEADD(hour,-24,GETDATE()) GROUP BY username_event_on,event_time");
			}

			List<Object[]> lis = query.list();
//			List<Object[]> list = getSession().createSQLQuery(
//					"SELECT time,ip_address,samAccountName,enabled FROM User_inventory_stat WHERE enabled='True' and STR_TO_DATE(TIME,'%d-%m-%Y %T') > (NOW() - INTERVAL 24 hour)")
//					.list();

			for (Object[] objects : lis) {

				JSONArray jarray1 = null;
				jarray1 = new JSONArray();
				jarray1.put(objects[0].toString());
				jarray1.put(objects[1].toString());
				jarray1.put(objects[2].toString());

				jarray.put(jarray1);

			}

		} catch (Exception e) {
			// System.out.println("Exception in ADuserLock getCommandReportDao method: " +
			// e);
			e.printStackTrace();
		}

		// System.out.println("jsonarray ADuserLock" + jarray);
		return jarray;
	}

	@Override
	public JSONArray ADuserUnLock() {
		JSONArray jarray = new JSONArray();

		try {
			Query query = null;
			String DBType = environment.getRequiredProperty("jdbc.url");
			if (DBType.contains("mysql")) {
				query = getSession().createSQLQuery(
						"SELECT event_time,username_event_by,username_event_on,COUNT(username_event_by) FROM user_events_action WHERE threat='User Account Unlocked' AND event_time > (NOW() - INTERVAL 24 HOUR) GROUP BY username_event_by,username_event_on,event_time");

			} else {
				query = getSession().createSQLQuery(
						"SELECT event_time,username_event_by,username_event_on,COUNT(username_event_by) FROM user_events_action WHERE threat='User Account Unlocked' AND event_time >= DATEADD(hour,-24,GETDATE()) GROUP BY username_event_by,username_event_on,event_time");
			}

			List<Object[]> lis = query.list();
//			List<Object[]> list = getSession().createSQLQuery(
//					"SELECT time,ip_address,samAccountName,enabled FROM User_inventory_stat WHERE enabled='True' and STR_TO_DATE(TIME,'%d-%m-%Y %T') > (NOW() - INTERVAL 24 hour)")
//					.list();

			for (Object[] objects : lis) {

				JSONArray jarray1 = null;
				jarray1 = new JSONArray();
				jarray1.put(objects[0].toString());
				jarray1.put(objects[1].toString());
				jarray1.put(objects[2].toString());
				jarray1.put(objects[3].toString());

				jarray.put(jarray1);

			}

		} catch (Exception e) {
			// System.out.println("Exception in ADuserUnLock getCommandReportDao method: " +
			// e);
			e.printStackTrace();
		}

		// System.out.println("jsonarray ADuserUnLock" + jarray);
		return jarray;
	}

	@Override
	public JSONArray ADUserLogon() {
		JSONArray jarray = new JSONArray();

		try {
			Query query = null;
			String DBType = environment.getRequiredProperty("jdbc.url");
			if (DBType.contains("mysql")) {
				query = getSession().createSQLQuery(
						"SELECT host_name,username_event_on,source_ip FROM user_events_action WHERE threat='User Account Logon' AND event_time > (NOW() - INTERVAL 24 HOUR) GROUP BY host_name,username_event_on,source_ip");

			} else {
				query = getSession().createSQLQuery(
						"SELECT host_name,username_event_on,source_ip FROM user_events_action WHERE threat='User Account Logon' AND event_time >= DATEADD(hour,-24,GETDATE()) GROUP BY host_name,username_event_on,source_ip");
			}

			List<Object[]> lis = query.list();
//			List<Object[]> list = getSession().createSQLQuery(
//					"SELECT time,ip_address,samAccountName,enabled FROM User_inventory_stat WHERE enabled='True' and STR_TO_DATE(TIME,'%d-%m-%Y %T') > (NOW() - INTERVAL 24 hour)")
//					.list();

			for (Object[] objects : lis) {

				JSONArray jarray1 = null;
				jarray1 = new JSONArray();
				jarray1.put(objects[0].toString());
				jarray1.put(objects[1].toString());
				jarray1.put(objects[2].toString());

				jarray.put(jarray1);

			}

		} catch (Exception e) {
			// System.out.println("Exception in ADUserLogon getCommandReportDao method: " +
			// e);
			e.printStackTrace();
		}

		// //System.out.println("jsonarray ADUserLogon" + jarray);
		return jarray;
	}

	@Override
	public JSONArray ADUserReset() {
		JSONArray jarray = new JSONArray();

		try {
			Query query = null;
			String DBType = environment.getRequiredProperty("jdbc.url");
			if (DBType.contains("mysql")) {
				query = getSession().createSQLQuery(
						"SELECT event_time,username_event_on,username_event_by,source_ip FROM user_events_action where threat='Password Change Succeeded' AND event_time > (NOW() - INTERVAL 24 HOUR) GROUP BY event_time,username_event_on,username_event_by,source_ip");

			} else {
				query = getSession().createSQLQuery(
						"SELECT event_time,username_event_on,username_event_by,source_ip FROM user_events_action where threat='Password Change Succeeded' AND event_time >= DATEADD(hour,-24,GETDATE()) GROUP BY event_time,username_event_on,username_event_by,source_ip");
			}

			List<Object[]> lis = query.list();
//			List<Object[]> list = getSession().createSQLQuery(
//					"SELECT time,ip_address,samAccountName,enabled FROM User_inventory_stat WHERE enabled='True' and STR_TO_DATE(TIME,'%d-%m-%Y %T') > (NOW() - INTERVAL 24 hour)")
//					.list();

			for (Object[] objects : lis) {

				JSONArray jarray1 = null;
				jarray1 = new JSONArray();
				jarray1.put(objects[0].toString());
				jarray1.put(objects[1].toString());
				jarray1.put(objects[2].toString());
				jarray1.put(objects[3].toString());

				jarray.put(jarray1);

			}

		} catch (Exception e) {
			// System.out.println("Exception in ADUserLogon getCommandReportDao method: " +
			// e);
			e.printStackTrace();
		}

		// //System.out.println("jsonarray ADUserLogon" + jarray);
		return jarray;
	}

	@Override
	public JSONArray ADUserStatus() {
		// //System.out.println("Inside ADUserStatus");

		JSONArray array = new JSONArray();
		JSONArray array11 = new JSONArray();
		HashMap<Integer, String> values = DeviceType.values;
		try {
			Query queryparam = getSession().createSQLQuery("SELECT distinct(enabled) FROM user_inventory_stat");

			@SuppressWarnings("unchecked")
			List<User_inventory_stat> lisparam = queryparam
					.setResultTransformer(Transformers.aliasToBean(User_inventory_stat.class)).list();
			int lastLogonCnt = 0;
			for (User_inventory_stat sourceDrive : lisparam) {

				String logData = sourceDrive.getEnabled();
				if (logData.equalsIgnoreCase("NA") || logData.equalsIgnoreCase(" ") || logData.equalsIgnoreCase("-")
						|| logData.isEmpty()) {

				} else {
					Query query = null;
					// //System.out.println("logData @@ " + logData);
					if (logData.equalsIgnoreCase("True")) {

						String DBType = environment.getRequiredProperty("jdbc.url");
						if (DBType.contains("mysql")) {

							query = getSession().createSQLQuery(
									"SELECT distinct(enabled),COUNT(enabled) FROM user_inventory_stat WHERE enabled='True' AND STR_TO_DATE(TIME,'%d-%m-%Y %T') > (NOW() - INTERVAL 24 hour) GROUP BY enabled");

						} else {
							query = getSession().createSQLQuery(
									"SELECT distinct(enabled),COUNT(enabled) FROM user_inventory_stat WHERE enabled='True' AND CONVERT(DATETIME ,time,103) >= DATEADD(day, -1, GETDATE()) GROUP BY enabled");
						}
					} else if (logData.equalsIgnoreCase("False")) {

						String DBType = environment.getRequiredProperty("jdbc.url");
						if (DBType.contains("mysql")) {

							query = getSession().createSQLQuery(
									"SELECT distinct(enabled),COUNT(enabled) FROM user_inventory_stat WHERE enabled='False' AND STR_TO_DATE(TIME,'%d-%m-%Y %T') > (NOW() - INTERVAL 24 hour) GROUP BY enabled");

						} else {
							query = getSession().createSQLQuery(
									"SELECT distinct(enabled),COUNT(enabled) FROM user_inventory_stat WHERE enabled='False' AND CONVERT(DATETIME ,time,103) >= DATEADD(day, -1, GETDATE()) GROUP BY enabled");
						}

					}

					List<Object[]> lis = query.list();
					for (Object[] objects : lis) {

						JSONArray array1 = null;
						array1 = new JSONArray();
						User_inventory_stat commandList1 = null;
						commandList1 = new User_inventory_stat();
						JSONObject JSONSrcuser = new JSONObject();
						if (objects[0].equals("True")) {
							JSONSrcuser.put("name4", "Active");
							JSONSrcuser.put("y4", objects[1]);
						} else {
							JSONSrcuser.put("name4", "Inactive");
							JSONSrcuser.put("y4", objects[1]);
						}

						array11.put(JSONSrcuser);

					}
				}
			}

		} catch (Exception e) {
			// System.out.println("Exception in eventcount method: " + e);
			e.printStackTrace();
		}
		// System.out.println("jsonarray ADUserStatus" + array11);
		return array11;
	}

	@Override
	public JSONArray ADuserStatusListing(String status) {
		JSONArray jarray = new JSONArray();

		try {
			Query query = null;
			String DBType = environment.getRequiredProperty("jdbc.url");
			if (status.equalsIgnoreCase("Active")) {
				if (DBType.contains("mysql")) {
					query = getSession().createSQLQuery(
							"SELECT distinct(samAccountName),enabled FROM user_inventory_stat WHERE enabled='True'");

				} else {
					query = getSession().createSQLQuery(
							"SELECT distinct(samAccountName),enabled FROM user_inventory_stat WHERE enabled='True'");
				}
			} else {
				if (DBType.contains("mysql")) {
					query = getSession().createSQLQuery(
							"SELECT distinct(samAccountName),enabled FROM user_inventory_stat WHERE enabled='False'");

				} else {
					query = getSession().createSQLQuery(
							"SELECT distinct(samAccountName),enabled FROM user_inventory_stat WHERE enabled='False'");
				}

			}

			List<Object[]> lis = query.list();
//			List<Object[]> list = getSession().createSQLQuery(
//					"SELECT time,ip_address,samAccountName,enabled FROM User_inventory_stat WHERE enabled='True' and STR_TO_DATE(TIME,'%d-%m-%Y %T') > (NOW() - INTERVAL 24 hour)")
//					.list();

			for (Object[] objects : lis) {
				JSONObject jobj = null;
				if (objects[1].toString().equalsIgnoreCase("True")) {
					jobj = new JSONObject();
					jobj.put("name", objects[0].toString());
					jobj.put("status", "Active");
				} else {
					jobj = new JSONObject();
					jobj.put("name", objects[0].toString());
					jobj.put("status", "Inactive");
				}
//				JSONArray jarray1 = null;
//				jarray1 = new JSONArray();
//				jarray1.put(objects[0].toString());
//				if (objects[1].toString().equalsIgnoreCase("True")) {
//					jarray1.put("Active");
//				} else {
//					jarray1.put("Inactive");
//				}

				jarray.put(jobj);

			}

		} catch (Exception e) {
			// System.out.println("Exception in ADUserLogon getCommandReportDao method: " +
			// e);
			e.printStackTrace();
		}

		// System.out.println("jsonarray ADUserLogon" + jarray);
		return jarray;
	}

	@Override
	public JSONArray getEventPieChart(String parameter) {

		// //System.out.println("[INFO getEventPieChart ]");
		JSONArray json = new JSONArray();
		try {
			Timestamp timestamp = new Timestamp(System.currentTimeMillis());
			HashMap<Integer, String> values = DeviceType.values;
			HashMap<Integer, String> l_level = DeviceType.l_level;

			String value11 = values.get(1);
			String l_level70 = l_level.get(1);

//			//System.out.println("The Device Type =:- " + value11);
			String[] stringarray111 = value11.split("[~]+");
			int m11 = Integer.parseInt(stringarray111[0]);
			int d11 = Integer.parseInt(stringarray111[1]);
			int h11 = Integer.parseInt(stringarray111[2]);

			String[] stringarray222 = l_level70.split("[~]+");
			String l = stringarray222[0];
			String p = stringarray222[1];

			// //System.out.println("stringarray[0]" + m11 + d11 + h11);
			SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");

			Calendar c11 = Calendar.getInstance();

			// Date date = c11.getTime();
			Date dateold = c11.getTime();
			c11.add(Calendar.SECOND, 10);
			Date date = c11.getTime();
//			//System.out.println("Current Date " + dateFormat.format(date));
			c11.setTime(dateold);
			// Perform addition/subtraction
			c11.add(Calendar.MONTH, -m11);
			c11.add(Calendar.DATE, -d11);
			c11.add(Calendar.HOUR, -h11);
//			c11.add(Calendar.DATE, -7);
//			c11.add(Calendar.HOUR, -24);

			// Convert calendar back to Date
			Date currentDatePlusOne = c11.getTime();

			Session s = getSession();

			Query query = null;
			Query branch1 = null;
			String DBType = environment.getRequiredProperty("jdbc.url");
			List<String> branches = new ArrayList<String>();
			String[] parametervalues = parameter.split(",");
			for (String paraval : parametervalues) {
				branches.add("'" + paraval + "'");

			}

			branch1 = getSession().createSQLQuery("select device_ip from add_device where location in("
					+ branches.toString().replace("[", "").replace("]", "") + ")");
			// System.out.println("branch query:::::::"+branch1);
			List<Object> iplist1 = branch1.list();
			List<String> ipaddresslist1 = new ArrayList<>();
			for (Object ips : iplist1) {
				String ip_ad = ips.toString();
				ip_ad = "'" + ip_ad + "'";
				ipaddresslist1.add(ip_ad);
			}
			// System.out.println("before query execution "+timestamp.toString());
			if (DBType.contains("mysql")) {

				query = getSession().createSQLQuery(
						"select l_threat, sum(l_count) as y3 from siem_events_merged_all where ip_address in ("
								+ ipaddresslist1.toString().replace("[", "").replace("]", "") + ") and  l_level>='" + p
								+ "' and r_time >'" + dateFormat.format(currentDatePlusOne) + "' and r_time < '"
								+ dateFormat.format(date)
								+ "' and LOWER(l_threat) <>'na' and l_threat <>' ' and l_threat <>'-' and l_threat  is not null group by l_threat order by y3 DESC LIMIT 10");
				// query.setParameter("ipaddress_list", ipaddresslist);

			} else {
				query = getSession().createSQLQuery(
						"select top 10  l_threat, sum(l_count) as y3 from siem_events_merged_all where ip_address in ("
								+ ipaddresslist1.toString().replace("[", "").replace("]", "") + ") and  l_level>='" + p
								+ "' and r_time >'" + dateFormat.format(currentDatePlusOne) + "' and r_time < '"
								+ dateFormat.format(date)
								+ "' and LOWER(l_threat) <>'na' and l_threat <>' ' and l_threat <>'-' and l_threat  is not null group by l_threat order by y3 DESC");
				// query.setParameter("ipaddress_list", ipaddresslist);

			}
			List<Object[]> lisport = query.list();
			Timestamp timestamp2 = new Timestamp(System.currentTimeMillis());
			// System.out.println("after query execution "+timestamp2);
			for (Object[] objectsport : lisport) {

				JSONObject JSONSrcObjport = new JSONObject();

				JSONSrcObjport.put("name", objectsport[0]);
				JSONSrcObjport.put("y", objectsport[1]);
				JSONSrcObjport.put("onclick", "<a onclick='eventDetails11(\"" + objectsport[0] + "\");' style=\"\r\n"
						+ "    cursor: pointer;\r\n" + "\">" + objectsport[0] + "</a>");
				json.put(JSONSrcObjport);

				// //System.out.println("array1 of final:" + topDestport);

			}
			/*
			 * JSONObject final_jobj = new JSONObject();
			 * 
			 * final_jobj.put("destport", json);
			 * 
			 * JSONArray final_jarray = new JSONArray(); final_jarray.put(final_jobj);
			 * return final_jarray;
			 */
			// //System.out.println("getEventPieChart json:: "+json);
		} catch (Exception e) {
			// System.out.println("[ERROR in getEventPieChart]" + e);
			e.printStackTrace();
		}
		return json;
	}

	@Override
	public JSONArray getHostPieChart(String parameter) {

		JSONArray json = new JSONArray();
		try {
			HashMap<Integer, String> values = DeviceType.values;
			// HashMap<Integer, String> l_level = DeviceType.l_level;
			String value11 = values.get(1);
			// String l_level70 = l_level.get(1);
//			//System.out.println("The Device Type =:- " + value11);
			String[] stringarray111 = value11.split("[~]+");
			int m11 = Integer.parseInt(stringarray111[0]);
			int d11 = Integer.parseInt(stringarray111[1]);
			int h11 = Integer.parseInt(stringarray111[2]);

			// String[] stringarray222 = l_level70.split("[~]+");
			// int l = Integer.parseInt(stringarray222[0]);
			// int p = Integer.parseInt(stringarray222[1]);

			// //System.out.println("stringarray[0]" + m11 + d11 + h11);
			SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");

			Calendar c11 = Calendar.getInstance();

			Date dateold = c11.getTime();
			c11.add(Calendar.SECOND, 10);
			Date date = c11.getTime();
//			//System.out.println("Current Date " + dateFormat.format(date));

			c11.setTime(dateold);
			// Perform addition/subtraction
			c11.add(Calendar.MONTH, -m11);
			c11.add(Calendar.DATE, -d11);
			c11.add(Calendar.HOUR, -h11);

//			c11.add(Calendar.DATE, -7);
//			c11.add(Calendar.HOUR, -24);

			// Convert calendar back to Date
			Date currentDatePlusOne = c11.getTime();
			Session s = getSession();

			Query query = null;
			Query branch = null;
			Query branch1 = null;
			List<String> branches = new ArrayList<String>();
			String[] parametervalues = parameter.split(",");
			for (String paraval : parametervalues) {
				branches.add("'" + paraval + "'");

			}

			branch1 = getSession().createSQLQuery("select distinct device_ip from add_device where location in("
					+ branches.toString().replace("[", "").replace("]", "") + ")");
			// System.out.println("branch query:::::::"+branch1);
			List<Object> iplist1 = branch1.list();
			List<String> ipaddresslist1 = new ArrayList<>();
			for (Object ips : iplist1) {
				String ip_ad = ips.toString();
				ip_ad = "'" + ip_ad + "'";
				ipaddresslist1.add(ip_ad);
			}

//			branch=getSession().createSQLQuery("select device_ip from add_device where location='"+parameter+"'");
//			List<Object> iplist = branch.list();
//			List<String> ipaddresslist=new ArrayList<>();
//			for(Object ips:iplist)
//			{
//				String ip_ad =ips.toString();
//				ip_ad="'"+ip_ad+"'";
//				ipaddresslist.add(ip_ad);
//			}
//			

			String DBType = environment.getRequiredProperty("jdbc.url");
			if (DBType.contains("mysql")) {

//				query = getSession().createSQLQuery(
//						"select se.ip_address, SUM(se.l_count) as y3 from siem_events_merged_all as  se inner join add_device as ad on se.ip_address=ad.device_ip  where  se.ip_address in("+ipaddresslist.toString().replace("[","").replace("]","")+")  and  LOWER(se.ip_address) <>'na' and se.ip_address <>' ' and se.ip_address <>'-' and se.ip_address  is not null group by se.ip_address order by y3 DESC LIMIT 10");

				query = getSession().createSQLQuery(
						"select ip_address, SUM(l_count) as y3 from siem_events_merged_all where ip_address in("
								+ ipaddresslist1.toString().replace("[", "").replace("]", "")
								+ ") and  LOWER(ip_address) <>'na' and ip_address <>' ' and ip_address <>'-' and ip_address  is not null and  r_time >'"
								+ dateFormat.format(currentDatePlusOne) + "' and r_time < '" + dateFormat.format(date)
								+ "'  AND ip_address REGEXP '^[0-9]{1,3}\\\\.[0-9]{1,3}\\\\.[0-9]{1,3}\\\\.[0-9]{1,3}$'  group by ip_address order by y3 DESC LIMIT 10");

			} else {

				query = getSession().createSQLQuery(
						"select top 10 ip_address, SUM(l_count) as y3 from siem_events_merged_all where ip_address in("
								+ ipaddresslist1.toString().replace("[", "").replace("]", "")
								+ ") and  LOWER(ip_address) <>'na' and ip_address <>' ' and ip_address <>'-' and ip_address  is not null and  r_time >'"
								+ dateFormat.format(currentDatePlusOne) + "' and r_time < '" + dateFormat.format(date)
								+ "'  AND ip_address REGEXP '^[0-9]{1,3}\\\\.[0-9]{1,3}\\\\.[0-9]{1,3}\\\\.[0-9]{1,3}$'  group by ip_address order by y3 DESC");
			}
			// System.out.println(" query222 ::>>"+query);
			List<Object[]> lisport = query.list();
			for (Object[] objectsport : lisport) {

				JSONObject JSONSrcObjport = new JSONObject();

				JSONSrcObjport.put("name", objectsport[0]);
				JSONSrcObjport.put("y", objectsport[1]);
				JSONSrcObjport.put("onclick",
						"<a onclick='eventDetails12(\"" + objectsport[0] + "\");'>" + objectsport[0] + "</a>");
				json.put(JSONSrcObjport);

			}

		} catch (Exception e) {
			// System.out.println("[ERROR in getHostPieChart]" + e);
			e.printStackTrace();
		}

		return json;

	}

	@Override
	public JSONArray getSourceIpPieChart(String branch) {

		JSONArray json = new JSONArray();
		try {
			HashMap<Integer, String> values = DeviceType.values;
			// HashMap<Integer, String> l_level = DeviceType.l_level;
			String value11 = values.get(1);
			// String l_level70 = l_level.get(1);
//			//System.out.println("The Device Type =:- " + value11);
			String[] stringarray111 = value11.split("[~]+");
			int m11 = Integer.parseInt(stringarray111[0]);
			int d11 = Integer.parseInt(stringarray111[1]);
			int h11 = Integer.parseInt(stringarray111[2]);

			// String[] stringarray222 = l_level70.split("[~]+");
			// int l = Integer.parseInt(stringarray222[0]);
			// int p = Integer.parseInt(stringarray222[1]);

			// //System.out.println("stringarray[0]" + m11 + d11 + h11);
			SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");

			Calendar c11 = Calendar.getInstance();
			Date dateold = c11.getTime();
			// Date date = c11.getTime();
			c11.add(Calendar.SECOND, 10);
			Date date = c11.getTime();

//			//System.out.println("Current Date " + dateFormat.format(date));

			c11.setTime(dateold);
			// Perform addition/subtraction
			c11.add(Calendar.MONTH, -m11);
			c11.add(Calendar.DATE, -d11);
			c11.add(Calendar.HOUR, -h11);
//			c11.add(Calendar.DATE, -7);
//			c11.add(Calendar.HOUR, -24);

			// Convert calendar back to Date
			Date currentDatePlusOne = c11.getTime();

			Session s = getSession();

			Query query = null;
			Query q2 = null;
			String DBType = environment.getRequiredProperty("jdbc.url");
			List<String> branches = new ArrayList<String>();
			String[] parametervalues = branch.split(",");
			for (String paraval : parametervalues) {
				branches.add("'" + paraval + "'");

			}

			q2 = getSession().createQuery("select device_ip from add_device where location in ("
					+ branches.toString().replace("[", "").replace("]", "") + ") ");
			List<Object> iplist = q2.list();
			List<String> ipaddresslist = new ArrayList<>();
			for (Object ips : iplist) {
				String string = ips.toString();
				string = "'" + string + "'";
				ipaddresslist.add(string);
			}
			if (DBType.contains("mysql")) {

				// System.out.println("list of device:::::::::::" + ipaddresslist);

				query = getSession().createSQLQuery(
						"select l_source_ip, sum(l_count) as y3 from siem_events_merged_all where ip_address in("
								+ ipaddresslist.toString().replace("[", "").replace("]", "") + ") and  r_time >'"
								+ dateFormat.format(currentDatePlusOne) + "' and r_time < '" + dateFormat.format(date)
								+ "' and LOWER(l_source_ip) <>'na' and l_source_ip <>' ' and l_source_ip <>'-' and l_source_ip  is not null AND l_source_ip REGEXP '^[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}$'  group by l_source_ip order by y3 DESC LIMIT 10");

//				query = getSession().createSQLQuery(
//						"select l_source_ip, sum(l_count) as y3 from siem_events_merged_all  where ip_address in("+ipaddresslist.toString().replace("[","").replace("]","")+") and  r_time >'"
//								+ dateFormat.format(currentDatePlusOne) + "' and r_time < '" + dateFormat.format(date)
//								+ "' and LOWER(l_source_ip) <>'na' and l_source_ip <>' ' and l_source_ip <>'-' and l_source_ip  is not null AND l_source_ip REGEXP '^[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}$'  group by l_source_ip order by y3 DESC LIMIT 10");

			} else {
				query = getSession().createSQLQuery(
						"select top 10  l_source_ip, sum(l_count) as y3 from siem_events_merged_all where ip_address in("
								+ ipaddresslist.toString().replace("[", "").replace("]", "") + ") and  r_time >'"
								+ dateFormat.format(currentDatePlusOne) + "' and r_time < '" + dateFormat.format(date)
								+ "' and LOWER(l_source_ip) <>'na' and l_source_ip <>' ' and l_source_ip <>'-' and l_source_ip  is not null AND l_source_ip REGEXP '^[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}$'  group by l_source_ip order by y3 DESC");

			}
			// System.out.println("query :::>"+query);
			List<Object[]> lisport = query.list();
			for (Object[] objectsport : lisport) {

				JSONObject JSONSrcObjport = new JSONObject();

				JSONSrcObjport.put("name", objectsport[0]);
				JSONSrcObjport.put("y", objectsport[1]);
				JSONSrcObjport.put("onclick",
						"<a onclick='eventDetailssource(\"" + objectsport[0] + "\");'>" + objectsport[0] + "</a>");
				json.put(JSONSrcObjport);

			}

		} catch (Exception e) {
			// System.out.println("[ERROR in getSourceIpPieChart]" + e);
			e.printStackTrace();
		}
		// System.out.println("json] ::::" + json);
		return json;

	}

	@Override
	public JSONArray getDestinationIpPieChart(String branch) {

		JSONArray json = new JSONArray();
		try {
			HashMap<Integer, String> values = DeviceType.values;
			// HashMap<Integer, String> l_level = DeviceType.l_level;
			String value11 = values.get(1);
			// String l_level70 = l_level.get(1);
//			//System.out.println("The Device Type =:- " + value11);
			String[] stringarray111 = value11.split("[~]+");
			int m11 = Integer.parseInt(stringarray111[0]);
			int d11 = Integer.parseInt(stringarray111[1]);
			int h11 = Integer.parseInt(stringarray111[2]);

			// String[] stringarray222 = l_level70.split("[~]+");
			// int l = Integer.parseInt(stringarray222[0]);
			// int p = Integer.parseInt(stringarray222[1]);

			// //System.out.println("stringarray[0]" + m11 + d11 + h11);
			SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");

			Calendar c11 = Calendar.getInstance();
			// Date date = c11.getTime();
			Date dateold = c11.getTime();
			c11.add(Calendar.SECOND, 10);
			Date date = c11.getTime();
//			//System.out.println("Current Date " + dateFormat.format(date));
			c11.setTime(dateold);
			// Perform addition/subtraction
			c11.add(Calendar.MONTH, -m11);
			c11.add(Calendar.DATE, -d11);
			c11.add(Calendar.HOUR, -h11);
//			c11.add(Calendar.DATE, -7);
//			c11.add(Calendar.HOUR, -24);

			// Convert calendar back to Date
			Date currentDatePlusOne = c11.getTime();

			Session s = getSession();
			Query q2 = null;
			Query query = null;
			Query branch1 = null;
			List<String> branches = new ArrayList<String>();
			String[] parametervalues = branch.split(",");
			for (String paraval : parametervalues) {
				branches.add("'" + paraval + "'");

			}

			branch1 = getSession().createSQLQuery("select device_ip from add_device where location in("
					+ branches.toString().replace("[", "").replace("]", "") + ")");
			// System.out.println("branch query:::::::"+branch1);
			List<Object> iplist1 = branch1.list();
			List<String> ipaddresslist1 = new ArrayList<>();
			for (Object ips : iplist1) {
				String ip_ad = ips.toString();
				ip_ad = "'" + ip_ad + "'";
				ipaddresslist1.add(ip_ad);
			}
			String DBType = environment.getRequiredProperty("jdbc.url");
			if (DBType.contains("mysql")) {

//				q2 = getSession().createQuery("select device_ip from add_device where location='"+branch+"'");
//				List<Object> iplist = q2.list();
//				List<String> ipaddresslist=new ArrayList<>();
//				for(Object ips:iplist)
//				{
//					String devips=ips.toString();
//					devips="'"+devips+"'";
//					ipaddresslist.add(devips);
//				}
//								System.out.println("list of device/////////////" + ipaddresslist);
//				

				query = getSession().createSQLQuery(
						"select l_destination_ip, sum(l_count) as y3 from siem_events_merged_all where ip_address in("
								+ ipaddresslist1.toString().replace("[", "").replace("]", "") + ") and r_time >'"
								+ dateFormat.format(currentDatePlusOne) + "' and r_time < '" + dateFormat.format(date)
								+ "' and LOWER(l_destination_ip) <>'na' and l_destination_ip <>' ' and l_destination_ip <>'-' and l_destination_ip  is not null AND l_destination_ip REGEXP '^[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}$'  group by l_destination_ip order by y3 DESC LIMIT 10");

			} else {
				query = getSession().createSQLQuery(
						"select top 10 l_destination_ip, sum(l_count) as y3 from siem_events_merged_all where ip_address in("
								+ ipaddresslist1.toString().replace("[", "").replace("]", "") + ") and r_time >'"
								+ dateFormat.format(currentDatePlusOne) + "' and r_time < '" + dateFormat.format(date)
								+ "' and LOWER(l_destination_ip) <>'na' and l_destination_ip <>' ' and l_destination_ip <>'-' and l_destination_ip  is not null AND l_destination_ip REGEXP '^[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}$'  group by l_destination_ip order by y3 DESC");
			}
			// System.out.println("destination ip::::::"+query);
			List<Object[]> lisport = query.list();
			for (Object[] objectsport : lisport) {

				JSONObject JSONSrcObjport = new JSONObject();

				JSONSrcObjport.put("name", objectsport[0]);
				JSONSrcObjport.put("y", objectsport[1]);
				JSONSrcObjport.put("onclick",
						"<a onclick='destinationipiechart2(\"" + objectsport[0] + "\");'>" + objectsport[0] + "</a>");
				json.put(JSONSrcObjport);

			}

		} catch (Exception e) {
			// System.out.println("[ERROR in getSourceIpPieChart]" + e);
			e.printStackTrace();
		}

		return json;

	}

	@Override
	public JSONArray GetPlaybook(String rule) {

		JSONArray array = new JSONArray();
		JSONArray final_array = new JSONArray();

		List<CreatePlaybookWorkFlow> datalist = getSession()
				.createQuery("FROM CreatePlaybookWorkFlow WHERE PlaybookName = '" + rule + "' ").list();

		JSONObject obj = null;
		JSONObject obj1 = null;

		if (datalist.isEmpty()) {

			final_array.put("error");

		} else {
			for (CreatePlaybookWorkFlow user_details : datalist) {
				obj = new JSONObject();

				int playbookId = user_details.getPlaybookId();

				obj.put("Playbook_name", user_details.getPlaybook_name());
				obj.put("Playbook_Description", user_details.getDescription());
				obj.put("Update_time", "");
				array.put(obj);

				List<CreatePlaybookWorkFlow> datalist1 = getSession()
						.createQuery("FROM CreatePlaybookWorkFlow WHERE PlaybookId = " + playbookId).list();

				for (CreatePlaybookWorkFlow user_details1 : datalist1) {
					obj1 = new JSONObject();

					obj1.put("Procedure_name", user_details1.getDescription());
					obj1.put("Procedure_Number", "");
					obj1.put("Procedure_detail", user_details1.getPlaybookType());
					obj1.put("Procedure_Time", "");
					array1.put(obj1);

				}

			}
			final_array.put(array);
			final_array.put(array1);
			System.out.println("playbokkdata+++++++++" + final_array);
		}

		return final_array;
	}

	@Override
	public JSONArray ShowallPlaybooks() {

		JSONArray array = null;
		JSONArray final_array = new JSONArray();

		List<CreatePlaybookWorkFlow> datalist = getSession().createQuery("FROM CreatePlaybookWorkFlow").list();

		JSONObject obj = null;
		JSONObject obj1 = null;

		for (CreatePlaybookWorkFlow user_details : datalist) {
			obj = new JSONObject();
			array = new JSONArray();
			int playbookId = user_details.getPlaybookId();

			obj.put("Playbook_name", user_details.getPlaybook_name());
			obj.put("Playbook_Description", user_details.getDescription());
			obj.put("Update_time", "");
			array.put(obj);

			List<CreatePlaybookWorkFlow> datalist1 = getSession()
					.createQuery("FROM CreatePlaybookWorkFlow WHERE PlaybookId = " + playbookId).list();

			for (CreatePlaybookWorkFlow user_details1 : datalist1) {
				obj1 = new JSONObject();

				obj1.put("Procedure_name", user_details1.getDescription());
				obj1.put("Procedure_Number", "");
				// obj1.put("Procedure_detail", user_details1.getFile_path());
				obj1.put("Procedure_Time", "");
				array.put(obj1);

			}

			final_array.put(array);

		}

		return final_array;
	}

//	@Override
//	public JSONArray showallcasess() {
//
//		JSONArray array = null;
//
//		JSONArray final_array = new JSONArray();
//
//		List<siem_alert_cases> datalist = getSession().createQuery("FROM siem_alert_cases").list();
//
//		JSONObject obj = null;
//
//		for (siem_alert_cases user_details : datalist) {
//			obj = new JSONObject();
//			array = new JSONArray();
//
//			obj.put("Case_due_date", user_details.getCase_due_date());
//			obj.put("Case_name", user_details.getCase_name());
//			obj.put("Case_summary", user_details.getCase_summary());
//			obj.put("Case_threat", user_details.getCase_threat());
//			obj.put("SR_NO", user_details.getSR_NO());
//			obj.put("Time", user_details.getTime());
//			array.put(obj);
//			final_array.put(array);
//
//		}
//
//		// System.out.println("all caseessss data :: " + final_array);
//
//		return final_array;
//	}

	@Override
	public JSONArray showallcasess() {
		System.out.println("Show Casessss");
		JSONArray array = null;

		JSONArray final_array = new JSONArray();

		List<siem_alert_cases_list> datalist = getSession().createQuery("FROM siem_alert_cases_list").list();

		JSONObject obj = null;

		for (siem_alert_cases_list user_details : datalist) {
			obj = new JSONObject();
			array = new JSONArray();

			obj.put("Case_due_date", user_details.getCase_due_date());
			obj.put("Case_name", user_details.getCase_name());
			obj.put("Case_summary", user_details.getCase_summary());
			obj.put("Case_threat", user_details.getCase_threat());
			obj.put("SR_NO", user_details.getSR_NO());
			obj.put("Time", user_details.getTime());
			array.put(obj);
			final_array.put(array);

		}

		// System.out.println("all caseessss data :: " + final_array);

		return final_array;
	}

//	@Override
//	public JSONArray showSelectedCasess(String case_name_data) {
//
//		JSONArray array = null;
//
//		JSONArray final_array = new JSONArray();
//
//		List<siem_alert_cases> datalist = getSession()
//				.createQuery("FROM siem_alert_cases WHERE case_name = '" + case_name_data + "' ").list();
//
//		JSONObject obj = null;
//
//		for (siem_alert_cases user_details : datalist) {
//			obj = new JSONObject();
//			array = new JSONArray();
//
//			obj.put("Case_due_date", user_details.getCase_due_date());
//			obj.put("Case_name", user_details.getCase_name());
//			obj.put("Case_summary", user_details.getCase_summary());
//			obj.put("Case_threat", user_details.getCase_threat());
//			obj.put("SR_NO", user_details.getSR_NO());
//			obj.put("Time", user_details.getTime());
//			array.put(obj);
//			final_array.put(array);
//
//		}
//
//		// System.out.println("all case_name_data data :: " + final_array);
//
//		return final_array;
//	}

	@Override
	public JSONArray showSelectedCasess(String case_name_data) {

		JSONArray array = null;

		JSONArray final_array = new JSONArray();

		List<siem_alert_cases_list> datalist = getSession()
				.createQuery("FROM siem_alert_cases_list WHERE case_name = '" + case_name_data + "' ").list();

		JSONObject obj = null;

		for (siem_alert_cases_list user_details : datalist) {
			obj = new JSONObject();
			array = new JSONArray();

			obj.put("Case_due_date", user_details.getCase_due_date());
			obj.put("Case_name", user_details.getCase_name());
			obj.put("Case_summary", user_details.getCase_summary());
			obj.put("Case_threat", user_details.getCase_threat());
			obj.put("SR_NO", user_details.getSR_NO());
			obj.put("Time", user_details.getTime());
			array.put(obj);
			final_array.put(array);

		}

		// System.out.println("all case_name_data data :: " + final_array);

		return final_array;
	}

//	@Override
//	public JSONArray checkfortask(String session_username) {
//
//		JSONArray array = new JSONArray();
//
//		JSONArray final_array = new JSONArray();
//
//		List<siem_playbook_task_assign> datalist = getSession()
//				.createQuery("FROM siem_playbook_task_assign WHERE Assigned_to = '" + session_username + "' ").list();
//
//		JSONObject obj = null;
//		JSONObject obj1 = null;
//
//		if (datalist.isEmpty()) {
//
//			final_array.put("error");
//
//		} else {
//			for (siem_playbook_task_assign user_details : datalist) {
//				obj = new JSONObject();
//
//				obj.put("Assigned_by", user_details.getAssigned_by());
//				obj.put("Assigned_to", user_details.getAssigned_to());
//				obj.put("Assigned_to_Time", user_details.getAssigned_to_Time());
//				obj.put("Problem_name", user_details.getProblem_name());
//				obj.put("Task_Detail", user_details.getTask_Detail());
//				obj.put("Task_name", user_details.getTask_name());
//				obj.put("Time", user_details.getTime());
//				final_array.put(obj);
//
//			}
//
//		}
//
//		// //System.out.println("alert checkfortask data :: " + final_array);
//
//		return final_array;
//	}

	@Override
	public JSONArray checkfortask(String session_username) {

		JSONArray array = new JSONArray();
		JSONArray final_array = new JSONArray();

		List<soar_playbook_task_assign_list> datalist = getSession()
				.createQuery("FROM soar_playbook_task_assign_list WHERE Assigned_to = '" + session_username + "' ")
				.list();

		JSONObject obj = null;

		if (datalist.isEmpty()) {
			final_array.put("error");

		} else {
			for (soar_playbook_task_assign_list user_details : datalist) {
				obj = new JSONObject();

				obj.put("Assigned_by", user_details.getAssigned_by());
				obj.put("Assigned_to", user_details.getAssigned_to());
				obj.put("Assigned_to_Time", user_details.getAssigned_to_Time());
				obj.put("Problem_name", user_details.getProblem_name());
				obj.put("Task_Detail", user_details.getTask_Detail());
				obj.put("Task_name", user_details.getTask_name());
				obj.put("Time", user_details.getTime());
				obj.put("Status", user_details.getStatus());
				obj.put("SR_NO", user_details.getSr_no());
				final_array.put(obj);
			}

		}

		System.out.println("alert checkfortask data :: " + final_array);

		return final_array;
	}

	@Override
	public JSONArray SmartAction(String rule1, String sr_no) {
		// TODO Auto-generated method stub
		JSONArray array = null;
		JSONArray final_array = new JSONArray();
		int sr_no1 = Integer.parseInt(sr_no);

		List<Smart_Action_Master> datalist = getSession()
				.createQuery("FROM Smart_Action_Master where Threat= '" + rule1 + "'  ").list();

		JSONObject obj = null;
		JSONObject obj1 = null;

		if (datalist.isEmpty()) {

			final_array.put("error");

		} else {

			for (Smart_Action_Master user_details : datalist) {

				String smart_action = user_details.getSmartAction();
				boolean approved = false;

				// Run query on siem_soar_approved with alert_name and smart_action
				List<siem_soar_action_approoved> datalist1 = getSession()
						.createQuery("FROM siem_soar_action_approoved where alert_name= '" + rule1
								+ "' and smart_action_name='" + smart_action + "' and alert_id='" + sr_no1 + "'  ")
						.list();

				// If empty
				// approved -> False
				if (datalist1.isEmpty()) {
					approved = false;
				}
				// Else
				// approved -> True
				else {
					approved = true;
				}

				obj = new JSONObject();
				array = new JSONArray();
				// int sr_no = user_details.getSR_NO();
				obj.put("Threat", user_details.getThreat());
				obj.put("SmartAction", smart_action);
				obj.put("Approved", approved);
				array.put(obj);
				final_array.put(array);

			}
		}
		// System.out.println("all Smart_Action_Master data :: " + final_array);
		return final_array;
	}

	@Override
	public String insertApprove(String threatt, String smartactionn, String username1, String sr_no) {
		// TODO Auto-generated method stub
		siem_soar_action_approoved saveLogin = null;
		saveLogin = new siem_soar_action_approoved();
		String result = null;
		String timeStamp = new SimpleDateFormat("yyyy/MM/dd_HH:mm:ss").format(Calendar.getInstance().getTime());

		try {

			saveLogin.setAlert_name(threatt);
			saveLogin.setSmart_action_id(0);
			saveLogin.setSmart_action_name(smartactionn);
			saveLogin.setUser_name(username1);
			saveLogin.setApprove_time(timeStamp);
			saveLogin.setAlert_id(Integer.parseInt(sr_no));

			getSession().persist(saveLogin);
			result = "success";

		} catch (Exception e) {
			// System.out.println("[ERROR in insertApprove]" + e);
			e.printStackTrace();
		}

		return result;
	}

	@Override
	public JSONArray getlogtypes(String parser_name) {

		JSONArray array1 = null;
		array1 = new JSONArray();

		try {

			Query query = getSession()
					.createSQLQuery("Select Field as Field from Log_Fields where Type = '" + parser_name + "'");

			@SuppressWarnings("unchecked")
			List<Log_Fields> dataList = query.setResultTransformer(Transformers.aliasToBean(Log_Fields.class)).list();
			for (Log_Fields custList : dataList) {
				JSONArray array = null;
				array = new JSONArray();
				array.put(custList.getField());
				array1.put(array);
			}
		} catch (Exception e) {
			e.printStackTrace();
		}
		return array1;
	}

	@Override
	public String SubmitLogData(String valkeyJsson, String count) {
		// TODO Auto-generated method stub
		try {

			// System.out.println("jssoooon array in SubmitLogData :::" +
			// valkeyJsson.toString());

			JSONArray array = new JSONArray(valkeyJsson);

			int count1 = Integer.parseInt(count);

			Custom_parser_Fields savedata1 = null;

			// .out.println("COUNT IN INT FORMAT :::: " + count1);

			for (int i = 0; i < count1; i++) {

				// //System.out.println("inside dao save log dATA FOR LOOP");
				savedata1 = new Custom_parser_Fields();
				JSONObject job = array.getJSONObject(i);

				String REgex = job.getString("REgex");
				String Addkey = job.getString("Addkey");
				String data = job.getString("data");
				String parsername = job.getString("parsername");
				String ruleassignType = job.getString("ruleassignType");
				String Field = job.getString("Field");

				savedata1.setName(parsername);
				savedata1.setParser_fields(Field);
				savedata1.setParser_key(Addkey);
				savedata1.setParser_value(data);
				savedata1.setRegular_Expression(REgex);
				savedata1.setRule_assign_type(ruleassignType);

				getSession().save(savedata1);

			}

		} catch (Exception e) {
			// System.out.println("Exception in INSER DATA 2 DAOIMPL method:" + e);
		}

		return "hi";
	}

	@Override
	public JSONArray mitrepichartip() {
		// //System.out.println("[INFO mitrepichartip ]");
		JSONArray json = new JSONArray();
		try {
			HashMap<Integer, String> values = DeviceType.values;
			String value11 = values.get(1);
//			//System.out.println("The Device Type =:- " + value11);
			String[] stringarray111 = value11.split("[~]+");
			int m11 = Integer.parseInt(stringarray111[0]);
			int d11 = Integer.parseInt(stringarray111[1]);
			int h11 = Integer.parseInt(stringarray111[2]);

			// //System.out.println("stringarray[0]" + m11 + d11 + h11);
			SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");

			Calendar c11 = Calendar.getInstance();
			// Date date = c11.getTime();
			Date dateold = c11.getTime();
			c11.add(Calendar.SECOND, 10);
			Date date = c11.getTime();
//			//System.out.println("Current Date " + dateFormat.format(date));
			c11.setTime(dateold);
			// Perform addition/subtraction
			c11.add(Calendar.MONTH, -m11);
			c11.add(Calendar.DATE, -d11);
			c11.add(Calendar.HOUR, -h11);
//			c11.add(Calendar.DATE, -7);
//			c11.add(Calendar.HOUR, -24);

			// Convert calendar back to Date
			Date currentDatePlusOne = c11.getTime();

			Session s = getSession();

			Query query = null;

			String DBType = environment.getRequiredProperty("jdbc.url");
			if (DBType.contains("mysql")) {

				query = getSession().createSQLQuery(
						"select ip_address, SUM(l_count) as y3 from siem_events_merged_all  where l_threat = 'mitre' and LOWER(ip_address) <>'na' and ip_address <>' ' and ip_address <>'-' and ip_address  is not null group by ip_address order by y3 DESC LIMIT 10");

			} else {
				query = getSession().createSQLQuery(
						"select top 10 ip_address, SUM(l_count) as y3 from siem_events_merged_all  where l_threat = 'mitre' and LOWER(ip_address) <>'na' and ip_address <>' ' and ip_address <>'-' and ip_address  is not null group by ip_address order by y3 DESC");
			}
			List<Object[]> lisport = query.list();
			for (Object[] objectsport : lisport) {

				JSONObject JSONSrcObjport = new JSONObject();

				JSONSrcObjport.put("name", objectsport[0]);
				JSONSrcObjport.put("y", objectsport[1]);
				json.put(JSONSrcObjport);

			}

		} catch (Exception e) {
			// System.out.println("[ERROR in mitrepichartip]" + e);
			e.printStackTrace();
		}
		return json;
	}

	@Override
	public JSONArray offenseSummeryDetails(String rule, String parameter) {
		// TODO Auto-generated method stub
		JSONArray array = null;
		try {
			array = new JSONArray();
			// System.out.println("rule == " + rule);
			HashMap<Integer, String> values = DeviceType.values;
			HashMap<Integer, String> l_level = DeviceType.l_level;
			String value = values.get(1);
			String l_level70 = l_level.get(1);
			String[] stringarray = value.split("[~]+");
			int m = Integer.parseInt(stringarray[0]);
			int d = Integer.parseInt(stringarray[1]);
			int h = Integer.parseInt(stringarray[2]);

			String[] stringarray222 = l_level70.split("[~]+");
			String l = stringarray222[0];
			String p = stringarray222[1];

			SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
			Calendar c = Calendar.getInstance();
			Date dateold = c.getTime();
			c.add(Calendar.SECOND, 10);
			// Date date1 = c.getTime();
			Date date = c.getTime();
			c.setTime(dateold);
			c.add(Calendar.MONTH, -m);
			c.add(Calendar.DATE, -d);
			c.add(Calendar.HOUR, -h);
			// Convert calendar back to Date
			Date currentDatePlusOne = c.getTime();
			Session s = getSession();

			Query branch1 = null;
			String DBType = environment.getRequiredProperty("jdbc.url");
			List<String> branches = new ArrayList<String>();
			String[] parametervalues = parameter.split(",");
			for (String paraval : parametervalues) {
				branches.add("'" + paraval + "'");

			}

			branch1 = getSession().createSQLQuery("select device_ip from add_device where location in("
					+ branches.toString().replace("[", "").replace("]", "") + ")");
			// System.out.println("branch query:::::::"+branch1);
			List<Object> iplist1 = branch1.list();
			List<String> ipaddresslist1 = new ArrayList<>();
			for (Object ips : iplist1) {
				String ip_ad = ips.toString();
				ip_ad = "'" + ip_ad + "'";
				ipaddresslist1.add(ip_ad);
			}

			String query = "SELECT  COALESCE(count(DISTINCT(l_source_ip)),0) AS sourceIP FROM siem_events_merged_all where ip_address in ("
					+ ipaddresslist1.toString().replace("[", "").replace("]", "") + ") and l_level>='" + p
					+ "' and l_threat='" + rule + "' AND r_time >'" + dateFormat.format(currentDatePlusOne)
					+ "' and r_time < '" + dateFormat.format(date) + "' and l_source_ip !='NA' ";
			Number count = (Number) sessionFactory.getCurrentSession().createSQLQuery(query).uniqueResult();
			Long sourceIPCount = count.longValue();

			String querydest = "SELECT  COALESCE(count(DISTINCT(l_destination_ip)),0)  AS destination_ip FROM siem_events_merged_all where  ip_address in ("
					+ ipaddresslist1.toString().replace("[", "").replace("]", "") + ") and l_level>='" + p
					+ "' and l_threat='" + rule + "'  AND r_time >'" + dateFormat.format(currentDatePlusOne)
					+ "' and r_time < '" + dateFormat.format(date) + "' and l_destination_ip !='NA'";
			Number countdest = (Number) sessionFactory.getCurrentSession().createSQLQuery(querydest).uniqueResult();
			Long destinationIPCount = countdest.longValue();

			String queryeventCount = "SELECT  COALESCE(SUM(l_count),0) FROM siem_events_merged_all where  ip_address in ("
					+ ipaddresslist1.toString().replace("[", "").replace("]", "") + ") and l_level>='" + p
					+ "' and l_threat='" + rule + "' AND r_time >'" + dateFormat.format(currentDatePlusOne)
					+ "' and r_time < '" + dateFormat.format(date) + "' ";
			Number countEventFlow = (Number) sessionFactory.getCurrentSession().createSQLQuery(queryeventCount)
					.uniqueResult();
			Long eventFlowCount = countEventFlow.longValue();

			// System.out.println("sourceIPCount == " + sourceIPCount + " destinationIPCount
			// == " + destinationIPCount+ " eventFlowCount == " + eventFlowCount);

			String description = "";
			String network = "";
			String OffenseType = "";
			List<SIEM_Offenses_Summery> SIEM_Offenses_Summery_List = getSession()
					.createQuery("from SIEM_Offenses_Summery where ruleName='" + rule + "'").list();
			for (SIEM_Offenses_Summery siem_Offenses_Summery : SIEM_Offenses_Summery_List) {
				description = siem_Offenses_Summery.getDescription();
				network = siem_Offenses_Summery.getNetwork();
				OffenseType = siem_Offenses_Summery.getOffenseType();
			}
			JSONObject obj = new JSONObject();
			obj.put("sourceIPCount", sourceIPCount);
			obj.put("destinationIPCount", destinationIPCount);
			obj.put("eventFlowCount", eventFlowCount);
			obj.put("description", description);
			obj.put("network", network);
			obj.put("OffenseType", OffenseType);
			obj.put("fromDate", dateFormat.format(currentDatePlusOne));
			obj.put("toDate", dateFormat.format(date));
//			//System.out.println("From Date " + dateFormat.format(date));
//			//System.out.println("To Date " + dateFormat.format(currentDatePlusOne));
			array.put(obj);

			if (SIEM_Offenses_Summery_List.size() != 0) {
				obj.put("description", description);
				obj.put("network", network);
				obj.put("OffenseType", OffenseType);
//				//System.out.println("From Date " + dateFormat.format(date));
//				//System.out.println("To Date " + dateFormat.format(currentDatePlusOne));
				array.put(obj);
			} else {
				obj.put("description", "NA");
				obj.put("network", "NA");
				obj.put("OffenseType", "NA");
				array.put(obj);
			}
		} catch (Exception e) {
			// TODO: handle exception
			// System.out.println("[ERROR] in offenseSummeryDetails " + e);
			e.printStackTrace();
		}
		// System.out.println("[array] >>:: " + array);
		return array;
	}

	@Override
	public JSONArray mitrepichartDis() {
		// //System.out.println("[INFO mitrepichartDis ]");
		JSONArray json = new JSONArray();
		try {
			HashMap<Integer, String> values = DeviceType.values;
			String value11 = values.get(1);
//			//System.out.println("The Device Type =:- " + value11);
			String[] stringarray111 = value11.split("[~]+");
			int m11 = Integer.parseInt(stringarray111[0]);
			int d11 = Integer.parseInt(stringarray111[1]);
			int h11 = Integer.parseInt(stringarray111[2]);

			// //System.out.println("stringarray[0]" + m11 + d11 + h11);
			SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");

			Calendar c11 = Calendar.getInstance();
			// Date date = c11.getTime();
			Date dateold = c11.getTime();
			c11.add(Calendar.SECOND, 10);
			Date date = c11.getTime();
//			//System.out.println("Current Date " + dateFormat.format(date));
			c11.setTime(dateold);
			// Perform addition/subtraction
			c11.add(Calendar.MONTH, -m11);
			c11.add(Calendar.DATE, -d11);
			c11.add(Calendar.HOUR, -h11);
//			c11.add(Calendar.DATE, -7);
//			c11.add(Calendar.HOUR, -24);

			// Convert calendar back to Date
			Date currentDatePlusOne = c11.getTime();

			Session s = getSession();

			Query query = null;

			String DBType = environment.getRequiredProperty("jdbc.url");
			if (DBType.contains("mysql")) {

				query = getSession().createSQLQuery(
						"select l_param, SUM(l_count) as y3 from siem_events_merged_all  where l_threat = 'mitre'"

								+ " and LOWER(l_param) <>'na' and l_param <>' ' and l_param <>'-' and l_param  is not null group by l_param order by y3 DESC LIMIT 10");

			} else {
				query = getSession().createSQLQuery(
						"select top 10 l_param, SUM(l_count) as y3 from siem_events_merged_all  where l_threat = 'mitre'"

								+ " and LOWER(l_param) <>'na' and l_param <>' ' and l_param <>'-' and l_param  is not null group by l_param order by y3 DESC");
			}
			List<Object[]> lisport = query.list();
			for (Object[] objectsport : lisport) {

				JSONObject JSONSrcObjport = new JSONObject();

				JSONSrcObjport.put("name", objectsport[0]);
				JSONSrcObjport.put("y", objectsport[1]);
				json.put(JSONSrcObjport);

			}

		} catch (Exception e) {
			// System.out.println("[ERROR in mitrepichartDis]" + e);
			e.printStackTrace();
		}
		return json;
	}

	@Override
	public JSONArray attckdispiechartData() {
		// //System.out.println("[INFO attckdispiechartData ]");
		JSONArray json = new JSONArray();
		try {
			HashMap<Integer, String> values = DeviceType.values;
			String value11 = values.get(1);
//			//System.out.println("The Device Type =:- " + value11);
			String[] stringarray111 = value11.split("[~]+");
			int m11 = Integer.parseInt(stringarray111[0]);
			int d11 = Integer.parseInt(stringarray111[1]);
			int h11 = Integer.parseInt(stringarray111[2]);

			// //System.out.println("stringarray[0]" + m11 + d11 + h11);
			SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");

			Calendar c11 = Calendar.getInstance();
			// Date date = c11.getTime();
			Date dateold = c11.getTime();
			c11.add(Calendar.SECOND, 10);
			Date date = c11.getTime();
//			//System.out.println("Current Date " + dateFormat.format(date));
			c11.setTime(dateold);
			// Perform addition/subtraction
			c11.add(Calendar.MONTH, -m11);
			c11.add(Calendar.DATE, -d11);
			c11.add(Calendar.HOUR, -h11);
//			c11.add(Calendar.DATE, -7);
//			c11.add(Calendar.HOUR, -24);

			// Convert calendar back to Date
			Date currentDatePlusOne = c11.getTime();

			Session s = getSession();

			Query query = null;

			String DBType = environment.getRequiredProperty("jdbc.url");
			if (DBType.contains("mysql")) {

				query = getSession().createSQLQuery(
						"select r_time, SUM(l_count) as y3 from siem_events_merged_all  where l_threat = 'mitre' or l_threat = 'ProcessExecution'"

								+ " and LOWER(r_time) <>'na' and r_time <>' ' and r_time <>'-' and r_time  is not null group by r_time order by y3 DESC LIMIT 18");

			} else {
				query = getSession().createSQLQuery(
						"select top 18 r_time, SUM(l_count) as y3 from siem_events_merged_all  where l_threat = 'mitre' or l_threat = 'ProcessExecution'"

								+ " and LOWER(r_time) <>'na' and r_time <>' ' and r_time <>'-' and r_time  is not null group by r_time order by y3 DESC");
			}
			List<Object[]> lisport = query.list();
			for (Object[] objectsport : lisport) {

				JSONObject JSONSrcObjport = new JSONObject();

				JSONSrcObjport.put("name", objectsport[0]);
				JSONSrcObjport.put("y", objectsport[1]);
				json.put(JSONSrcObjport);

			}

		} catch (Exception e) {
			// System.out.println("[ERROR in attckdispiechartData]" + e);
			e.printStackTrace();
		}
		return json;
	}

	@Override
	public JSONArray PiechartCasedispri() {
		// //System.out.println("[INFO PiechartCasedispri ]");
		JSONArray json = new JSONArray();
		try {
			HashMap<Integer, String> values = DeviceType.values;
			String value11 = values.get(1);
//			//System.out.println("The Device Type =:- " + value11);
			String[] stringarray111 = value11.split("[~]+");
			int m11 = Integer.parseInt(stringarray111[0]);
			int d11 = Integer.parseInt(stringarray111[1]);
			int h11 = Integer.parseInt(stringarray111[2]);

			// //System.out.println("stringarray[0]" + m11 + d11 + h11);
			SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");

			Calendar c11 = Calendar.getInstance();
			// Date date = c11.getTime();
			Date dateold = c11.getTime();
			c11.add(Calendar.SECOND, 10);
			Date date = c11.getTime();
//			//System.out.println("Current Date " + dateFormat.format(date));
			c11.setTime(dateold);
			// Perform addition/subtraction
			c11.add(Calendar.MONTH, -m11);
			c11.add(Calendar.DATE, -d11);
			c11.add(Calendar.HOUR, -h11);
//			c11.add(Calendar.DATE, -7);
//			c11.add(Calendar.HOUR, -24);

			// Convert calendar back to Date
			Date currentDatePlusOne = c11.getTime();

			Session s = getSession();

			Query query = null;

			String DBType = environment.getRequiredProperty("jdbc.url");
			if (DBType.contains("mysql")) {

				query = getSession().createSQLQuery(
						"select l_param, SUM(l_count) as y3 from siem_events_merged_all  where l_threat = 'mitre' or l_threat = 'ProcessExecution'"

								+ " and LOWER(r_time) <>'na' and r_time <>' ' and r_time <>'-' and r_time  is not null group by r_time order by y3 DESC LIMIT 25");

			} else {
				query = getSession().createSQLQuery(
						"select top 25 l_param, SUM(l_count) as y3 from siem_events_merged_all  where l_threat = 'mitre' or l_threat = 'ProcessExecution'"

								+ " and LOWER(r_time) <>'na' and r_time <>' ' and r_time <>'-' and r_time  is not null group by r_time order by y3 DESC");
			}
			List<Object[]> lisport = query.list();
			for (Object[] objectsport : lisport) {

				JSONObject JSONSrcObjport = new JSONObject();

				JSONSrcObjport.put("name", objectsport[0]);
				JSONSrcObjport.put("y", objectsport[1]);
				json.put(JSONSrcObjport);

			}

		} catch (Exception e) {
			// System.out.println("[ERROR in PiechartCasedispri]" + e);
			e.printStackTrace();
		}
		return json;
	}

	@Override
	public String downloadHTMLService(String htmlString, String name, String reportName) {
		return null;
	}
//		return null;	}

	@Override
	public JSONArray ShowUnparserList() {

		JSONArray array = new JSONArray();
		JSONArray array11 = new JSONArray();
		Query query = null;
		try {

			query = getSession().createSQLQuery(
					" SELECT Log_Source_Ip, Message, Insertion_time, Sr_no  FROM siem_unparser_message");

			// System.out.println("Query of differencce:" + query);

			List<Object[]> lis1 = query.list();
			for (Object[] objects1 : lis1) {

				JSONArray array1 = null;
				array1 = new JSONArray();

				array1.put(objects1[0]);
				array1.put(objects1[1]);
				array1.put(objects1[2]);
				array1.put("<button class=\"btn btn-flat btn-lg\" type=\"button\"\r\n"
						+ "										id=\"dropdownMenu1\" data-toggle=\"dropdown\" aria-haspopup=\"true\"\r\n"
						+ "										aria-expanded=\"true\">\r\n"
						+ "										<i class='fa fa-pencil-square' aria-hidden='true'></i>\r\n"
						+ "									</button>\r\n"
						+ "									<ul class=\"dropdown-menu\" aria-labelledby=\"dropdownMenu1\"\r\n"
						+ "										style=\"padding: 4px; background-color: snow; position: absolute; transform: translate3d(-23px, 62px, 0px); left: -23px; will-change: transform;\">\r\n"
						+ "\r\n" + "\r\n"
						+ "										<li style=\"padding: 4px;\"><a href=\"#\"\r\n"
						+ "											onclick=\"create_parser(" + objects1[3]
						+ ");\">Create Parser\r\n" + "										</a></li>\r\n"
						+ "										<li style=\"padding: 4px;\"><a href=\"#\"\r\n"
						+ "											onclick=\"Disgaurd();\">Disgaurd\r\n"
						+ "										</a></li>\r\n"
						+ "										\r\n" + "\r\n"
						+ "									</ul>");

				array11.put(array1);
			}

		} catch (Exception e) {
			// System.out.println("Exception in eventcount method: " + e);
			e.printStackTrace();
		}

		return array11;
	}

	@Override
	public JSONArray ShowEditUnparserinfo(String i) {

		JSONObject jobj = null;
		JSONArray jarray = null;

		Query query;
		try {
			jarray = new JSONArray();

			query = getSession().createSQLQuery(
					" SELECT Log_Source_Ip, Message, Insertion_time  FROM siem_unparser_message where Sr_no=" + i + "");

			List<Object[]> lis = query.list();
			for (Object[] objects1 : lis) {

				jobj = new JSONObject();

				jobj.put("Log_Source_Ip", objects1[0]);
				jobj.put("Message", objects1[1]);
				jobj.put("Insertion_time", objects1[2]);
				jarray.put(jobj);

			}
			// //System.out.println("ShowEditUnparserinfo jsoon arrayyya ::: " + jarray);

		} catch (Exception e) {
			// System.out.println("Exception in ShowEditUnparserinfo :-" + e);
			e.printStackTrace();
		}

		return jarray;
	}

	@Override
	public JSONArray CaseData() {

		// TODO Auto-generated method stub

		JSONArray array = null;
		// //System.out.println("Inside the CaseData daoimpl...!!!");

		try {
			array = new JSONArray();

			List<Object[]> list = null;

			list = getSession()
					.createSQLQuery("SELECT L_SEVERITY,SUM(l_count) FROM siem_events_merged_all WHERE L_THREAT='MITRE'")
					.list();
			// System.out.println("list:" + list);

			for (Object[] objects : list) {
				JSONArray array1 = new JSONArray();
				array1.put(objects[1]);

				array.put(array1);
			}

		} catch (Exception e) {
			// System.out.println("Exception in the CaseData DaoImpl method: " + e);
			e.printStackTrace();
		}
		// System.out.println("jsonarray CaseData daoimpl" + array);
		return array;

	}

//	@Override
//	public JSONArray EventCount() {
//		// TODO Auto-generated method stub
//
//		JSONArray array = null;
//		// //System.out.println("Inside the EventCount daoimpl...!!!");
//		HashMap<Integer, String> values = DeviceType.values;
//		HashMap<Integer, String> l_level = DeviceType.l_level;
//		List<Object[]> lis1 = new ArrayList<>();
//		try {
//
//			Session s = getSession();
//
//			String value = values.get(1);
//			String l_level70 = l_level.get(1);
//			// //System.out.println("The Device Type =:- " + value);
//
//			String[] stringarray = value.split("[~]+");
//			int m = Integer.parseInt(stringarray[0]);
//			int d = Integer.parseInt(stringarray[1]);
//			int h = Integer.parseInt(stringarray[2]);
//
//			String[] stringarray222 = l_level70.split("[~]+");
//			String l = stringarray222[0];
//			String p = stringarray222[1];
//			// //System.out.println("stringarray[0]" + m + d + h);
//			SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
//
//			// //System.out.println("Current Date " + dateFormat.format(date1));
//			Calendar c = Calendar.getInstance();
//			// Date date1 = c.getTime();
//			Date dateold = c.getTime();
//			c.add(Calendar.SECOND, 10);
//			Date date = c.getTime();
//			c.setTime(dateold);
//			// Perform addition/subtraction
//
//			c.add(Calendar.MONTH, -m);
//			c.add(Calendar.DATE, -d);
//			c.add(Calendar.HOUR, -h);
//
//			// Convert calendar back to Date
//			Date currentDatePlusOne = c.getTime();
//
//			array = new JSONArray();
//
//			List<Object[]> list = null;
//
//			// list = getSession().createSQLQuery("SELECT DISTINCT COUNT(l_source_ip) FROM
//			// siem_events_merged_all").list();
//
//			/*
//			 * list = getSession().createSQLQuery(
//			 * "SELECT  COUNT(DISTINCT(l_source_ip)), COUNT(DISTINCT(l_threat)), COUNT(SR_NO) FROM siem_events_merged_all where l_level>='"
//			 * + p + "' and r_time >'" + dateFormat.format(currentDatePlusOne) +
//			 * "' and r_time < '" + dateFormat.format(date) +
//			 * "'and LOWER(l_threat) <>'na' and l_threat <>' ' and l_threat <>'-' and l_threat  is not null"
//			 * ) .list();
//			 */
//
//			// String DBType = environment.getRequiredProperty("jdbc.url");
////			
////			if (DBType.contains("mysql")) {
////		list = getSession().createSQLQuery(
////			"SELECT  COUNT(DISTINCT(l_source_ip)), COUNT(DISTINCT(l_threat)), COUNT(SR_NO) FROM siem_events_merged_all where l_level>='" + p + "' and r_time >'"
////					+ dateFormat.format(currentDatePlusOne) + "' and r_time < '" + dateFormat.format(date)
////					+ "'and LOWER(l_threat) <>'na' and l_threat <>' ' and l_threat <>'-' and l_threat  is not null")
////			.list();
////
////			} else {
//			list = getSession().createSQLQuery(
//					"SELECT  COUNT(DISTINCT(l_source_ip)) as y1, COUNT(DISTINCT(l_threat)) as y2, COUNT(SR_NO) as y3 FROM siem_events_merged_all where l_level>='"
//							+ p + "' and r_time >'" + dateFormat.format(currentDatePlusOne) + "' and r_time < '"
//							+ dateFormat.format(date)
//							+ "'and LOWER(l_threat) <>'na' and l_threat <>' ' and l_threat <>'-' and l_threat  is not null")
//					.list();
//			// }
//
//			// "SELECT COUNT(DISTINCT(l_source_ip)), COUNT(DISTINCT(l_threat)), COUNT(SR_NO)
//			// FROM siem_events_merged_all where l_date='2022-09-20'
//			// //System.out.println("list 11111:" + list);
//
//			for (int i = 0; i < list.size(); i++) {
//				JSONArray array1 = new JSONArray();
//				array1.put(list.get(i));
//				array.put(array1);
//			}
//			//
//
//			/*
//			 * list = getSession().
//			 * createSQLQuery("SELECT COUNT(l_level) FROM siem_events_merged_all where r_time >'"
//			 * + dateFormat.format(currentDatePlusOne) + "' and r_time < '" +
//			 * dateFormat.format(date) + "' ") .list();
//			 */
//
//			List<Object[]> list1 = null;
//			// if (DBType.contains("mysql")) {
//
////	list1 = getSession().createSQLQuery("SELECT COUNT(l_level) FROM siem_events_merged_all where r_time >'"
////			+ dateFormat.format(currentDatePlusOne) + "' and r_time < '" + dateFormat.format(date) + "' ")
////			.list();
////
////			} else {
//
//			list1 = getSession().createSQLQuery("SELECT COUNT(l_level) as y FROM siem_events_merged_all where r_time >'"
//					+ dateFormat.format(currentDatePlusOne) + "' and r_time < '" + dateFormat.format(date) + "' ")
//					.list();
//
//			// }
//
//			// //System.out.println("list 2222:" + list1);
//
//			for (int i = 0; i < list1.size(); i++) {
//				JSONArray array1 = new JSONArray();
//				array1.put(list1.get(i));
//				array.put(array1);
//			}
//
//		} catch (Exception e) {
//			// System.out.println("Exception in the EventCount DaoImpl method: " + e);
//			e.printStackTrace();
//		}
//		// //System.out.println("jsonarray EventCount daoimpl" + array);
//		return array;
//	}
//	
//	

	@Override
	public String SAVE(String srno, String msg, String username) {
		// TODO Auto-generated method stub

		Siem_alert_card_flag saveLogin = null;
		saveLogin = new Siem_alert_card_flag();
		String result = null;
		String timeStamp = new SimpleDateFormat("yyyy/MM/dd_HH:mm:ss").format(Calendar.getInstance().getTime());

		try {
			int count = 1;

			saveLogin.setCard_Sr_no(srno);
			saveLogin.setCard_flag("true");
			saveLogin.setMsg(msg);
			saveLogin.setTime(timeStamp);
			saveLogin.setUsername(username);

			// System.out.println("SAVE values: " + saveLogin);

			getSession().persist(saveLogin);
			result = "success";
		} catch (Exception e) {
			// System.out.println("Exception in SAVE =" + e);
			e.printStackTrace();
		}

		return result;

	}

	@Override
	public JSONArray getdashboardparameter() {
		// TODO Auto-generated method stub
		JSONObject jobj = null;
		JSONArray jarray = null;

		Query query;
		try {
			jarray = new JSONArray();

			query = getSession().createSQLQuery("SELECT daily,hours,monthly FROM setdashboardparameter");

			List<Object[]> lis = query.list();

			if (lis.isEmpty()) {
				jobj = new JSONObject();

				jobj.put("days", "0");
				jobj.put("hours", "0");
				jobj.put("month", "0");
				jarray.put(jobj);

			} else {
				for (Object[] objects1 : lis) {

					jobj = new JSONObject();

					jobj.put("days", objects1[0]);
					jobj.put("hours", objects1[1]);
					jobj.put("month", objects1[2]);
					jarray.put(jobj);

				}
			}

			/*
			 * //System.out.println("getdashboardparameter jsoon arrayyya     :::  " +
			 * jarray);
			 */

		} catch (Exception e) {
			// System.out.println("Exception in getdashboardparameter :-" + e);
			e.printStackTrace();
		}

		return jarray;

	}

	@Override
	public JSONArray NewSpanValuee() {

		// TODO Auto-generated method stub

		// //System.out.println("query=" + query);

		JSONArray array = null;
		// //System.out.println("Inside the NewSpanValuee in daoimpl...!!!");
		//
		HashMap<Integer, String> values = DeviceType.values;
		// HashMap<Integer, String> l_level = DeviceType.l_level;
		List<Object[]> lis1 = new ArrayList<>();
		//

		try {
			//

			Session s = getSession();

			String value = values.get(1);
			// String l_level70 = l_level.get(1);

			// //System.out.println("The Device Type =:- " + value);
			String[] stringarray = value.split("[~]+");
			int m = Integer.parseInt(stringarray[0]);
			int d = Integer.parseInt(stringarray[1]);
			int h = Integer.parseInt(stringarray[2]);

			// String[] stringarray222 = l_level70.split("[~]+");
			// int l = Integer.parseInt(stringarray222[0]);
			// int p = Integer.parseInt(stringarray222[1]);
			// //System.out.println("stringarray[0]" + m + d + h);

			// //System.out.println("The Device Type l_level12=:- " + l_level12);
			SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");

			// //System.out.println("Current Date " + dateFormat.format(date1));
			Calendar c = Calendar.getInstance();
			// Date date1 = c.getTime();
			Date dateold = c.getTime();
			c.add(Calendar.SECOND, 10);
			Date date = c.getTime();
			c.setTime(dateold);
			// Perform addition/subtraction

			c.add(Calendar.MONTH, -m);
			c.add(Calendar.DATE, -d);
			c.add(Calendar.HOUR, -h);

			// Convert calendar back to Date
			Date currentDatePlusOne = c.getTime();

			//

			array = new JSONArray();
			List<Object[]> list = null;

			/*
			 * list = getSession().createSQLQuery(
			 * "Select COUNT(*),COUNT(DISTINCT(l_source_ip)), COUNT(DISTINCT(l_destination_ip)) From device_all_syslogs where r_time >'"
			 * + dateFormat.format(currentDatePlusOne) + "' and r_time < '" +
			 * dateFormat.format(date) + "' and  l_level>='" + p + "'  ") .list();
			 */

			// //System.out.println("list:"+list);

			String DBType = environment.getRequiredProperty("jdbc.url");

//			if (DBType.contains("mysql")) {
//				list = getSession().createSQLQuery(
//			"Select COUNT(*),COUNT(DISTINCT(l_source_ip)), COUNT(DISTINCT(l_destination_ip)) From device_all_syslogs where r_time >'"
//					+ dateFormat.format(currentDatePlusOne) + "' and r_time < '" + dateFormat.format(date)
//					+ "'  ")
//			.list();
//
//			} else {
//			
//					list = getSession().createSQLQuery(
//			"Select COUNT(*) as y1,COUNT(DISTINCT(l_source_ip)) as y2, COUNT(DISTINCT(l_destination_ip)) as y3 From device_all_syslogs where r_time >'"
//					+ dateFormat.format(currentDatePlusOne) + "' and r_time < '" + dateFormat.format(date)
//					+ "'  ")
//			.list();
//				}
//			list = getSession().createSQLQuery(
//					"Select COUNT(*) as y1,COUNT(DISTINCT(l_source_ip)) as y2, COUNT(DISTINCT(l_destination_ip)) as y3 From device_all_syslogs where r_time >'"
//							+ dateFormat.format(currentDatePlusOne) + "' and r_time < '" + dateFormat.format(date)
//							+ "'  ")
//					.list();

			list = getSession().createSQLQuery("SELECT  sum(l_count) FROM siem_events_current_stats  where c_time >'"
					+ dateFormat.format(currentDatePlusOne) + "' and c_time < '" + dateFormat.format(date) + "' ")
					.list();
			// //System.out.println("list: new " + list);

			JSONArray array1 = new JSONArray();
			array1.put(list.get(0));
			array1.put(list.get(0));
			array1.put(list.get(0));
			array.put(array1);

//			for (Object[] objects : list) {
//				JSONArray array1 = new JSONArray();
//				array1.put(objects[0]);
//				array1.put(objects[1]);
//				array1.put(objects[2]);
//				array.put(array1);
//			}

		} catch (Exception e) {
			// //System.out.println("Exception in NewSpanValuee DaoImpl method: " + e);
			e.printStackTrace();
		}
		// //System.out.println("jsonarray from NewSpanValuee" + array);
		return array;

	}

	@Override
	public JSONArray EventCount4(String parameter) {
		// TODO Auto-generated method stub

		JSONArray array = null;

		HashMap<Integer, String> values = DeviceType.values;
		HashMap<Integer, String> l_level = DeviceType.l_level;
		List<Object[]> lis1 = new ArrayList<>();
		try {

			Session s = getSession();
			Query branch1 = null;
			String DBType = environment.getRequiredProperty("jdbc.url");
			List<String> branches = new ArrayList<String>();
			String[] parametervalues = parameter.split(",");
			for (String paraval : parametervalues) {
				branches.add("'" + paraval + "'");

			}

			branch1 = getSession().createSQLQuery("select device_ip from add_device where location in("
					+ branches.toString().replace("[", "").replace("]", "") + ")");
			// System.out.println("branch query:::::::"+branch1);
			List<Object> iplist1 = branch1.list();
			List<String> ipaddresslist1 = new ArrayList<>();
			for (Object ips : iplist1) {
				String ip_ad = ips.toString();
				ip_ad = "'" + ip_ad + "'";
				ipaddresslist1.add(ip_ad);
			}

			String value = values.get(1);
			String l_level70 = l_level.get(1);
			// //System.out.println("The Device Type =:- " + value);
			String[] stringarray = value.split("[~]+");
			int m = Integer.parseInt(stringarray[0]);
			int d = Integer.parseInt(stringarray[1]);
			int h = Integer.parseInt(stringarray[2]);

			/*
			 * String[] stringarray222 = l_level70.split("[~]+"); int l =
			 * Integer.parseInt(stringarray222[0]); int p =
			 * Integer.parseInt(stringarray222[1]);
			 */
			String[] stringarray222 = l_level70.split("[~]+");
			String l = (stringarray222[0]);
			String p = (stringarray222[1]);
			// //System.out.println("p= :::" +p);//0
			// //System.out.println("stringarray[0]" + m + d + h);
			SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");

			// //System.out.println("Current Date " + dateFormat.format(date1));
			Calendar c = Calendar.getInstance();
			// Date date1 = c.getTime();
			Date dateold = c.getTime();
			c.add(Calendar.SECOND, 10);
			Date date = c.getTime();
			c.setTime(dateold);
			// Perform addition/subtraction

			c.add(Calendar.MONTH, -m);
			c.add(Calendar.DATE, -d);
			c.add(Calendar.HOUR, -h);

			// Convert calendar back to Date
			Date currentDatePlusOne = c.getTime();

			array = new JSONArray();

			// List<Object[]> list = null;

			// list = getSession().createSQLQuery("SELECT DISTINCT COUNT(l_source_ip) FROM
			// siem_events_merged_all").list();

			/*
			 * list = getSession().createSQLQuery(
			 * "SELECT  COUNT(DISTINCT(l_source_ip)), COUNT(DISTINCT(l_threat)), COUNT(SR_NO) FROM siem_events_merged_all  where r_time >'"
			 * + dateFormat.format(currentDatePlusOne) + "' and r_time < '" +
			 * dateFormat.format(date) +
			 * "' and LOWER(l_threat) <>'na' and l_threat <>' ' and l_threat <>'-' and l_threat  is not null"
			 * ) .list();
			 */

			// "SELECT COUNT(DISTINCT(l_source_ip)), COUNT(DISTINCT(l_threat)), COUNT(SR_NO)
			// FROM siem_events_merged_all where l_date='2022-09-20'

//			String DBType = environment.getRequiredProperty("jdbc.url");
//			
//			if (DBType.contains("mysql")) {
//			list = getSession().createSQLQuery(
//			"SELECT  COUNT(DISTINCT(l_source_ip)), COUNT(DISTINCT(l_threat)), COUNT(SR_NO) FROM siem_events_merged_all  where r_time >'"
//					+ dateFormat.format(currentDatePlusOne) + "' and r_time < '" + dateFormat.format(date)
//					+ "' and LOWER(l_threat) <>'na' and l_threat <>' ' and l_threat <>'-' and l_threat  is not null")
//			.list();
//
//			} else {
//			list = getSession().createSQLQuery(
//			"SELECT  COUNT(DISTINCT(l_source_ip)) as y1, COUNT(DISTINCT(l_threat)) as y2, COUNT(SR_NO) as y3 FROM siem_events_merged_all  where r_time >'"
//					+ dateFormat.format(currentDatePlusOne) + "' and r_time < '" + dateFormat.format(date)
//					+ "' and LOWER(l_threat) <>'na' and l_threat <>' ' and l_threat <>'-' and l_threat  is not null")
//			.list();
//				}
//			list = getSession().createSQLQuery(
//					"SELECT  COUNT(DISTINCT(l_source_ip)) as y1, COUNT(DISTINCT(l_threat)) as y2, COUNT(SR_NO) as y3 FROM siem_events_merged_all  where r_time >'"
//							+ dateFormat.format(currentDatePlusOne) + "' and r_time < '" + dateFormat.format(date)
//							+ "' and LOWER(l_threat) <>'na' and l_threat <>' ' and l_threat <>'-' and l_threat  is not null")
//					.list();

			// //System.out.println("list:" + list);

//			for (int i = 0; i < list.size(); i++) {
//				JSONArray array1 = new JSONArray();
//				array1.put(list.get(i));
//				array.put(array1);
//			}
			//

			/*
			 * list = getSession()
			 * .createSQLQuery("SELECT COUNT(DISTINCT(l_threat)) FROM siem_events_merged_all where r_time >'"
			 * + dateFormat.format(currentDatePlusOne) + "' and r_time < '" +
			 * dateFormat.format(date) +
			 * "' and LOWER(l_threat) <>'na' and l_threat <>' ' and l_threat <>'-' and l_threat  is not null and  l_level>='"
			 * + p + "' ") .list();
			 */

			List<Object[]> list1 = null;
//			if (DBType.contains("mysql")) {
//			list1 = getSession()
//			.createSQLQuery("SELECT COUNT(DISTINCT(l_threat)) FROM siem_events_merged_all where r_time >'"
//					+ dateFormat.format(currentDatePlusOne) + "' and r_time < '" + dateFormat.format(date)
//					+ "' and LOWER(l_threat) <>'na' and l_threat <>' ' and l_threat <>'-' and l_threat  is not null and  l_level>='" + l + "' ")
//			.list();
//
//			} else {
//			list1 = getSession()
//			.createSQLQuery("SELECT COUNT(DISTINCT(l_threat)) as y FROM siem_events_merged_all where r_time >'"
//					+ dateFormat.format(currentDatePlusOne) + "' and r_time < '" + dateFormat.format(date)
//					+ "' and LOWER(l_threat) <>'na' and l_threat <>' ' and l_threat <>'-' and l_threat  is not null and  l_level>='" + l + "' ")
//			.list();
//				}
//			
			list1 = getSession().createSQLQuery(
					"SELECT COUNT(DISTINCT(l_threat)) as y FROM siem_events_merged_all where ip_address in ("
							+ ipaddresslist1.toString().replace("[", "").replace("]", "") + ") and  r_time >'"
							+ dateFormat.format(currentDatePlusOne) + "' and r_time < '" + dateFormat.format(date)
							+ "' and LOWER(l_threat) <>'na' and l_threat <>' ' and l_threat <>'-' and l_threat  is not null and  l_level>='"
							+ l + "' ")
					.list();

			// //System.out.println("list:" + list1);

			for (int i = 0; i < list1.size(); i++) {
				JSONArray array1 = new JSONArray();
				array1.put(list1.get(i));
				array.put(array1);
			}

		} catch (Exception e) {
			// System.out.println("Exception in the EventCount4 DaoImpl method: " + e);
			e.printStackTrace();
		}
		// //System.out.println("jsonarray EventCount4 daoimpl" + array);
		return array;

	}

	@Override
	public JSONArray getEventPieChart2(String fromDate, String toDate, String device_ip) {

		String sqlQuery = "";
		JSONArray json = new JSONArray();
		try {

			Session s = getSession();

			if (device_ip.contains(",")) {

				String[] val = device_ip.split(",");

				int valll2 = val.length - 1;
				// System.out.println("valll2 = " + valll2);
				// System.out.println("val.length = " + val.length);
				for (int j = 0; j < val.length; j++) {

					// System.out.println("Split strinnnggg ;;;;:::==>>>>> " + val[j]);

					if (j == valll2) {

						sqlQuery += "'" + val[j] + "'";

					} else {

						sqlQuery += "'" + val[j] + "'" + ",";

					}

				}

			}

			else {

				sqlQuery += "'" + device_ip + "'";

			}

			Query query = null;

			String DBType = environment.getRequiredProperty("jdbc.url");
			if (DBType.contains("mysql")) {

				query = getSession().createSQLQuery(
						"select l_threat, sum(l_count) as y3 from siem_events_merged_all  where r_time >'" + fromDate
								+ "' and r_time < '" + toDate + "' and  ip_address  IN( " + sqlQuery
								+ "   )  and LOWER(l_threat) <>'na' and l_threat <>' ' and l_threat <>'-' and l_threat  is not null group by l_threat order by y3 DESC LIMIT 10");

			} else {
				query = getSession().createSQLQuery(
						"select top 10 l_threat, sum(l_count) as y3 from siem_events_merged_all  where  r_time >'"
								+ fromDate + "' and r_time < '" + fromDate + "'  and  ip_address  IN( " + sqlQuery
								+ "   )  and LOWER(l_threat) <>'na' and l_threat <>' ' and l_threat <>'-' and l_threat  is not null group by l_threat order by y3 DESC");
			}
			List<Object[]> lisport = query.list();
			for (Object[] objectsport : lisport) {

				JSONObject JSONSrcObjport = new JSONObject();

				JSONSrcObjport.put("name", objectsport[0]);
				JSONSrcObjport.put("y", objectsport[1]);
				JSONSrcObjport.put("onclick", "<a onclick='eventDetails11(\"" + objectsport[0] + "\");' style=\"\r\n"
						+ "    cursor: pointer;\r\n" + "\">" + objectsport[0] + "</a>");
				json.put(JSONSrcObjport);

			}

		} catch (Exception e) {
			// System.out.println("[ERROR in getEventPieChart]" + e);
			e.printStackTrace();
		}
		return json;

	}

	@Override
	public JSONArray getSourceIpPieChart2(String fromDate, String toDate, String device_ip) {

		String sqlQuery = "";
		JSONArray json = new JSONArray();
		try {

			Session s = getSession();

			Query query = null;

			if (device_ip.contains(",")) {

				String[] val = device_ip.split(",");

				int valll2 = val.length - 1;
				// System.out.println("valll2 = " + valll2);
				// System.out.println("val.length = " + val.length);
				for (int j = 0; j < val.length; j++) {

					// System.out.println("Split strinnnggg ;;;;:::==>>>>> " + val[j]);

					if (j == valll2) {

						sqlQuery += "'" + val[j] + "'";

					} else {

						sqlQuery += "'" + val[j] + "'" + ",";

					}

				}

			}

			else {

				sqlQuery += "'" + device_ip + "'";

			}

			String DBType = environment.getRequiredProperty("jdbc.url");
			if (DBType.contains("mysql")) {

				query = getSession().createSQLQuery(
						"select l_source_ip, sum(l_count) as y3 from siem_events_merged_all  where  r_time >'"
								+ fromDate + "' and r_time < '" + toDate + "' and  ip_address  IN( " + sqlQuery
								+ " ) and LOWER(l_source_ip) <>'na' and l_source_ip <>' ' and l_source_ip <>'-' and l_source_ip  is not null group by l_source_ip order by y3 DESC LIMIT 10");

			} else {
				query = getSession().createSQLQuery(
						"select top 10 l_source_ip, sum(l_count) as y3 from siem_events_merged_all  where r_time >'"
								+ fromDate + "' and r_time < '" + toDate + "' and  ip_address  IN( " + sqlQuery
								+ ") and LOWER(l_source_ip) <>'na' and l_source_ip <>' ' and l_source_ip <>'-' and l_source_ip  is not null group by l_source_ip order by y3 DESC");
			}
			List<Object[]> lisport = query.list();
			for (Object[] objectsport : lisport) {

				JSONObject JSONSrcObjport = new JSONObject();

				JSONSrcObjport.put("name", objectsport[0]);
				JSONSrcObjport.put("y", objectsport[1]);
				JSONSrcObjport.put("onclick",
						"<a onclick='eventDetailssource(\"" + objectsport[0] + "\");'>" + objectsport[0] + "</a>");
				json.put(JSONSrcObjport);

			}

		} catch (Exception e) {
			// System.out.println("[ERROR in getSourceIpPieChart]" + e);
			e.printStackTrace();
		}
		return json;

	}

	@Override
	public JSONArray getDestinationIpPieChart2(String fromDate, String toDate, String device_ip) {

		String sqlQuery = "";
		JSONArray json = new JSONArray();
		try {

			Session s = getSession();

			Query query = null;

			if (device_ip.contains(",")) {

				String[] val = device_ip.split(",");

				int valll2 = val.length - 1;
				// System.out.println("valll2 = " + valll2);
				// System.out.println("val.length = " + val.length);
				for (int j = 0; j < val.length; j++) {

					// System.out.println("Split strinnnggg ;;;;:::==>>>>> " + val[j]);

					if (j == valll2) {

						sqlQuery += "'" + val[j] + "'";

					} else {

						sqlQuery += "'" + val[j] + "'" + ",";

					}

				}

			}

			else {
				sqlQuery += "'" + device_ip + "'";
			}

			String DBType = environment.getRequiredProperty("jdbc.url");
			if (DBType.contains("mysql")) {

				query = getSession().createSQLQuery(
						"select l_destination_ip, sum(l_count) as y3 from siem_events_merged_all  where r_time >'"
								+ fromDate + "' and r_time < '" + toDate + "' and ip_address  IN(" + sqlQuery
								+ ") and LOWER(l_destination_ip) <>'na' and l_destination_ip <>' ' and l_destination_ip <>'-' and l_destination_ip  is not null group by l_destination_ip order by y3 DESC LIMIT 10");

			} else {
				query = getSession().createSQLQuery(
						"select top 10 l_destination_ip, sum(l_count) as y3 from siem_events_merged_all  where r_time >'"
								+ fromDate + "' and r_time < '" + toDate + "' and ip_address  IN(" + sqlQuery
								+ ") and LOWER(l_destination_ip) <>'na' and l_destination_ip <>' ' and l_destination_ip <>'-' and l_destination_ip  is not null group by l_destination_ip order by y3 DESC");
			}
			List<Object[]> lisport = query.list();
			for (Object[] objectsport : lisport) {

				JSONObject JSONSrcObjport = new JSONObject();

				JSONSrcObjport.put("name", objectsport[0]);
				JSONSrcObjport.put("y", objectsport[1]);
				JSONSrcObjport.put("onclick",
						"<a onclick='destinationipiechart2(\"" + objectsport[0] + "\");'>" + objectsport[0] + "</a>");
				json.put(JSONSrcObjport);

			}

		} catch (Exception e) {
			// System.out.println("[ERROR in getSourceIpPieChart]" + e);
			e.printStackTrace();
		}
		return json;

	}

	@Override
	public JSONArray showallplaybook1(String type) {
		JSONArray array = null;
		JSONArray final_array = new JSONArray();
		List<Playbook_Data> datalist = getSession().createQuery("FROM Playbook_Data WHERE SELECT_TYPE = '" + type + "'")
				.list();
		JSONObject obj = null;
		JSONArray obj1 = new JSONArray();
		for (Playbook_Data user_details : datalist) {
			obj = new JSONObject();
			// array = new JSONArray();

			obj.put("srno", user_details.getSr_no());
			obj.put("playbookname", user_details.getPlaybook_name());
			obj.put("description", user_details.getDescription());
			obj.put("action", user_details.getAction());
			obj.put("procedure", user_details.getProcedure_name());
			obj.put("other", user_details.getOther_steps());
			obj.put("status", user_details.getRulestatus());

//			obj.put("srno", user_details.getSr_no());
//			obj.put("category", user_details.getCategory());
//		    obj.put("description", user_details.getDescription());
//			obj.put("file_name", user_details.getFile_name());
//			obj.put("file_path", user_details.getFile_path());
//			obj.put("type", user_details.getType());	
//			obj.put("description", user_details.getDescription());
//			obj.put("action", user_details.getAction());
//			obj.put("status", user_details.getRulestatus());
//          array.put(obj);

			final_array.put(obj);

		}
		System.out.println("all playbook data :: " + final_array);
		return final_array;
	}

	@Override
	public JSONArray Distinctsourceipdestip12(String parameter) {
		// TODO Auto-generated method stub

		JSONArray array = null;
		HashMap<Integer, String> values = DeviceType.values;
		HashMap<Integer, String> l_level = DeviceType.l_level;
		List<Object[]> lis1 = new ArrayList<>();
		try {

			Query query = null;
			Query branch1 = null;
			String DBType = environment.getRequiredProperty("jdbc.url");
			List<String> branches = new ArrayList<String>();
			String[] parametervalues = parameter.split(",");
			for (String paraval : parametervalues) {
				branches.add("'" + paraval + "'");

			}

			branch1 = getSession().createSQLQuery("select device_ip from add_device where location in("
					+ branches.toString().replace("[", "").replace("]", "") + ")");
			// System.out.println("branch query:::::::"+branch1);
			List<Object> iplist1 = branch1.list();
			List<String> ipaddresslist1 = new ArrayList<>();
			for (Object ips : iplist1) {
				String ip_ad = ips.toString();
				ip_ad = "'" + ip_ad + "'";
				ipaddresslist1.add(ip_ad);
			}

			Session s = getSession();
			String value = values.get(1);
			String l_level70 = l_level.get(1);

			String[] stringarray = value.split("[~]+");
			int m = Integer.parseInt(stringarray[0]);
			int d = Integer.parseInt(stringarray[1]);
			int h = Integer.parseInt(stringarray[2]);

			String[] stringarray222 = l_level70.split("[~]+");
			String l = stringarray222[0];
			String p = stringarray222[1];

			SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");

			Calendar c = Calendar.getInstance();

			Date dateold = c.getTime();
			c.add(Calendar.SECOND, 10);
			Date date = c.getTime();
			c.setTime(dateold);
			// Perform addition/subtraction

			c.add(Calendar.MONTH, -m);
			c.add(Calendar.DATE, -d);
			c.add(Calendar.HOUR, -h);

			// Convert calendar back to Date
			Date currentDatePlusOne = c.getTime();
			array = new JSONArray();
			List<Object[]> list1 = null;
			List<Object[]> list2 = null;

			list1 = getSession().createSQLQuery(
					"SELECT  COUNT(DISTINCT(l_source_ip)),SR_NO FROM siem_events_merged_all where ip_address in ("
							+ ipaddresslist1.toString().replace("[", "").replace("]", "") + ") and  r_time >'"
							+ dateFormat.format(currentDatePlusOne) + "' and r_time < '" + dateFormat.format(date)
							+ "' and LOWER(l_source_ip) <>'na' and l_source_ip <>' ' and l_source_ip <>'-' and l_source_ip  is not null AND l_source_ip REGEXP '^[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}$' ")
					.list();

			list2 = getSession().createSQLQuery(
					"SELECT  COUNT(DISTINCT(l_destination_ip)),SR_NO FROM siem_events_merged_all where ip_address in ("
							+ ipaddresslist1.toString().replace("[", "").replace("]", "") + ") and r_time >'"
							+ dateFormat.format(currentDatePlusOne) + "' and r_time < '" + dateFormat.format(date)
							+ "' and l_destination_ip <>' ' and l_destination_ip <>'-' and l_destination_ip  is not null  AND l_destination_ip REGEXP '^[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}$' ")
					.list();

			for (Object[] s1 : list1) {

				JSONArray jarray1 = null;
				jarray1 = new JSONArray();
//				//System.out.println("s1[0] :::" + s1[0]);
//				//System.out.println("s1[1] :::" + s1[1]);
				jarray1.put(s1[0]);
//				jarray1.put(s1[1]);
				array.put(jarray1);
			}
			for (Object[] s1 : list2) {

				JSONArray jarray1 = null;
				jarray1 = new JSONArray();
//				//System.out.println("s1[0] :::" + s1[0]);
//				//System.out.println("s1[1] :::" + s1[1]);
//				jarray1.put(s1[0]);
				jarray1.put(s1[0]);
				array.put(jarray1);
			}

		} catch (Exception e) {
			// System.out.println("Exception in the Distinctsourceipdestip12 DaoImpl method:
			// " + e);
			e.printStackTrace();
		}
		// System.out.println("jsonarray Distinctsourceipdestip12 daoimpl" + array);
		return array;

	}

//	@Override
//	public JSONArray getactionreportListing() {
//		JSONObject dataObj = new JSONObject();
//		JSONArray finalArray = new JSONArray();
//		Query query1 = getSession().createSQLQuery(
//				"SELECT action,type,ip_address, STR_TO_DATE(datetime, '%d/%m/%Y %H:%i:%s') AS formatted_date,status FROM action_report ORDER BY formatted_date desc;");
//		
//	//	SELECT sr_no,ip_address, STR_TO_DATE(DATETIME, '%d/%m/%Y %H:%i:%s') AS formatted_date,ACTION,TYPE ,status FROM action_report ORDER BY formatted_date desc;															
//		List<Object[]> dataList = query1.list();
//		
//
//		
//		
//		int sr = 0;
//		for (Object[] newObj : dataList) {
//			sr++;
//			// tempArray = new JSONArray();
//			//finalArray.put(sr);
//			finalArray.put(dataList.get(0));
//			finalArray.put(dataList.get(1));
//			finalArray.put(dataList.get(2));
//			finalArray.put(dataList.get(3));
//			finalArray.put(dataList.get(4));
//			finalArray.put(dataList.get(5));
//			
//		//	finalArray.put(tempArray);
//		}
//		
//       System.out.println("finalarray"+finalArray);
//		return finalArray;
//	}

//	@Override
//	public JSONArray getactionreportListing_bk() {
//		JSONObject dataObj = new JSONObject();
//		JSONArray finalArray = new JSONArray();
//		Query query1 = getSession().createSQLQuery(
//				"SELECT action,type,ip_address, STR_TO_DATE(datetime, '%d/%m/%Y %H:%i:%s') AS formatted_date,status FROM action_report ORDER BY formatted_date desc;");
//		
//	//	SELECT sr_no,ip_address, STR_TO_DATE(DATETIME, '%d/%m/%Y %H:%i:%s') AS formatted_date,ACTION,TYPE ,status FROM action_report ORDER BY formatted_date desc;															
//		List<Object[]> dataList = query1.list();
//		
//
//		
//		
//		int sr = 0;
//		for (Object[] newObj : dataList) {
//			sr++;
//			// tempArray = new JSONArray();
//			//finalArray.put(sr);
//			finalArray.put(dataList.get(0));
//			finalArray.put(dataList.get(1));
//			finalArray.put(dataList.get(2));
//			finalArray.put(dataList.get(3));
//			finalArray.put(dataList.get(4));
//			finalArray.put(dataList.get(5));
//			
//		//	finalArray.put(tempArray);
//		}
//		
//       System.out.println("finalarray"+finalArray);
//		return finalArray;
//	}

	@Override
	public JSONArray getactionreportListing(String timerange, String formdate, String todate) {
		JSONObject dataObj = new JSONObject();
		JSONArray finalArray = new JSONArray();
		Query query = null;

		System.out.println(timerange + " : formdate " + formdate + " :: todate " + todate);
		try {
			SimpleDateFormat inputFormat = new SimpleDateFormat("yyyy-MM-dd");
			SimpleDateFormat outputFormat = new SimpleDateFormat("dd-MM-yyyy");

			Date Fdate = null;
			Date Tdate = null;
			String formattedFromDate = null;
			String formattedToDate = null;

			if (timerange.equalsIgnoreCase("date")) {
				Fdate = inputFormat.parse(formdate.trim());
				System.out.println("Fdate: " + Fdate);
				Tdate = inputFormat.parse(todate.trim());
				System.out.println("Tdate: " + Tdate);

				// Format the Date object into the desired output format
				formattedFromDate = outputFormat.format(Fdate);
				System.out.println("formattedFromDate: " + formattedFromDate);
				formattedToDate = outputFormat.format(Tdate);
				System.out.println("formattedToDate: " + formattedToDate);
			} else {
				System.out.println("formdate or todate is null/empty");
			}

			if (timerange.equals("Today")) {
				query = getSession().createSQLQuery(
						"SELECT ACTION, TYPE_RULES, SUSPICIOUS, DATE_FORMAT(STR_TO_DATE(DATE, '%d-%m-%Y %H:%i:%s'), '%d-%m-%Y %H:%i:%s') AS formatted_date, STATUS, IPADDRESS, ACTIONTYPE, CLOSURE_TIME \r\n"
								+ "FROM CurrentRequestStatus \r\n" + "WHERE STATUS NOT LIKE '%playbook%' \r\n"
								+ "AND DATE(STR_TO_DATE(DATE, '%d-%m-%Y %H:%i:%s')) = CURDATE()\r\n"
								+ "ORDER BY STR_TO_DATE(DATE, '%d-%m-%Y %H:%i:%s') DESC;\r\n" + "");

			} else if (timerange.equals("7d")) {
				query = getSession().createSQLQuery(
						"SELECT ACTION, TYPE_RULES, SUSPICIOUS, DATE_FORMAT(STR_TO_DATE(DATE, '%d-%m-%Y %H:%i:%s'), '%d-%m-%Y %H:%i:%s') AS formatted_date, STATUS, IPADDRESS, ACTIONTYPE, CLOSURE_TIME "
								+ "FROM CurrentRequestStatus " + "WHERE STATUS NOT LIKE '%playbook%'"
								+ "AND STR_TO_DATE(DATE, '%d-%m-%Y %H:%i:%s') >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)"
								+ "ORDER BY STR_TO_DATE(DATE, '%d-%m-%Y %H:%i:%s') DESC");

			} else if (timerange.equals("24d")) {
				query = getSession().createSQLQuery(
						"SELECT ACTION, TYPE_RULES, SUSPICIOUS, DATE_FORMAT(STR_TO_DATE(DATE, '%d-%m-%Y %H:%i:%s'), '%d-%m-%Y %H:%i:%s') AS formatted_date, STATUS, IPADDRESS, ACTIONTYPE, CLOSURE_TIME \r\n"
								+ "FROM CurrentRequestStatus \r\n" + "WHERE STATUS NOT LIKE '%playbook%' \r\n"
								+ "AND STR_TO_DATE(DATE, '%d-%m-%Y %H:%i:%s') >= DATE_SUB(CURDATE(), INTERVAL 24 DAY)\r\n"
								+ "ORDER BY STR_TO_DATE(DATE, '%d-%m-%Y %H:%i:%s') DESC");

			} else if (timerange.equals("30d")) {
				query = getSession().createSQLQuery(
						"SELECT ACTION, TYPE_RULES, SUSPICIOUS, DATE_FORMAT(STR_TO_DATE(DATE, '%d-%m-%Y %H:%i:%s'), '%d-%m-%Y %H:%i:%s') AS formatted_date, STATUS, IPADDRESS, ACTIONTYPE, CLOSURE_TIME \r\n"
								+ "FROM CurrentRequestStatus \r\n" + "WHERE STATUS NOT LIKE '%playbook%' \r\n"
								+ "AND STR_TO_DATE(DATE, '%d-%m-%Y %H:%i:%s') >= DATE_SUB(CURDATE(), INTERVAL 30 DAY)\r\n"
								+ "ORDER BY STR_TO_DATE(DATE, '%d-%m-%Y %H:%i:%s') DESC;\r\n" + "");

			} else if (timerange.equals("90d")) {
				query = getSession().createSQLQuery(
						"SELECT ACTION, TYPE_RULES, SUSPICIOUS, DATE_FORMAT(STR_TO_DATE(DATE, '%d-%m-%Y %H:%i:%s'), '%d-%m-%Y %H:%i:%s') AS formatted_date, STATUS, IPADDRESS, ACTIONTYPE, CLOSURE_TIME \r\n"
								+ "FROM CurrentRequestStatus \r\n" + "WHERE STATUS NOT LIKE '%playbook%' \r\n"
								+ "AND STR_TO_DATE(DATE, '%d-%m-%Y %H:%i:%s') >= DATE_SUB(CURDATE(), INTERVAL 90 DAY)\r\n"
								+ "ORDER BY STR_TO_DATE(DATE, '%d-%m-%Y %H:%i:%s') DESC;\r\n" + "");

			} else if (timerange.equals("1h")) {
				query = getSession().createSQLQuery(
						"SELECT ACTION, TYPE_RULES, SUSPICIOUS, DATE_FORMAT(STR_TO_DATE(DATE, '%d-%m-%Y %H:%i:%s'), '%d-%m-%Y %H:%i:%s') AS formatted_date, STATUS, IPADDRESS, ACTIONTYPE, CLOSURE_TIME \r\n"
								+ "FROM CurrentRequestStatus \r\n" + "WHERE STATUS NOT LIKE '%playbook%' \r\n"
								+ "AND STR_TO_DATE(DATE, '%d-%m-%Y %H:%i:%s') >= DATE_SUB(CURDATE(), INTERVAL 1 HOUR)\r\n"
								+ "ORDER BY STR_TO_DATE(DATE, '%d-%m-%Y %H:%i:%s') DESC");

			} else if (timerange.equals("24h")) {
				query = getSession().createSQLQuery(
						"SELECT ACTION, TYPE_RULES, SUSPICIOUS, DATE_FORMAT(STR_TO_DATE(DATE, '%d-%m-%Y %H:%i:%s'), '%d-%m-%Y %H:%i:%s') AS formatted_date, STATUS, IPADDRESS, ACTIONTYPE, CLOSURE_TIME \r\n"
								+ "FROM CurrentRequestStatus \r\n" + "WHERE STATUS NOT LIKE '%playbook%' \r\n"
								+ "AND STR_TO_DATE(DATE, '%d-%m-%Y %H:%i:%s') >= DATE_SUB(NOW(), INTERVAL 24 HOUR)\r\n"
								+ "ORDER BY STR_TO_DATE(DATE, '%d-%m-%Y %H:%i:%s') DESC;\r\n" + "");

			} else if (timerange.equals("15m")) {
				query = getSession().createSQLQuery(
						"SELECT ACTION, TYPE_RULES, SUSPICIOUS, DATE_FORMAT(STR_TO_DATE(DATE, '%d-%m-%Y %H:%i:%s'), '%d-%m-%Y %H:%i:%s') AS formatted_date, STATUS, IPADDRESS, ACTIONTYPE, CLOSURE_TIME \r\n"
								+ "FROM CurrentRequestStatus \r\n" + "WHERE STATUS NOT LIKE '%playbook%' \r\n"
								+ "AND STR_TO_DATE(DATE, '%d-%m-%Y %H:%i:%s') >= DATE_SUB(NOW(), INTERVAL 15 MINUTE)\r\n"
								+ "ORDER BY STR_TO_DATE(DATE, '%d-%m-%Y %H:%i:%s') DESC;\r\n" + "");

			} else if (timerange.equals("30m")) {
				query = getSession().createSQLQuery(
						"SELECT ACTION, TYPE_RULES, SUSPICIOUS, DATE_FORMAT(STR_TO_DATE(DATE, '%d-%m-%Y %H:%i:%s'), '%d-%m-%Y %H:%i:%s') AS formatted_date, STATUS, IPADDRESS, ACTIONTYPE, CLOSURE_TIME \r\n"
								+ "FROM CurrentRequestStatus \r\n" + "WHERE STATUS NOT LIKE '%playbook%' \r\n"
								+ "AND STR_TO_DATE(DATE, '%d-%m-%Y %H:%i:%s') >= DATE_SUB(NOW(), INTERVAL 30 MINUTE)\r\n"
								+ "ORDER BY STR_TO_DATE(DATE, '%d-%m-%Y %H:%i:%s') DESC;\r\n" + "");

			} else if (timerange.equals("1w")) {
				query = getSession().createSQLQuery(
						"SELECT ACTION, TYPE_RULES, SUSPICIOUS, DATE_FORMAT(STR_TO_DATE(DATE, '%d-%m-%Y %H:%i:%s'), '%d-%m-%Y %H:%i:%s') AS formatted_date, STATUS, IPADDRESS, ACTIONTYPE, CLOSURE_TIME \r\n"
								+ "FROM CurrentRequestStatus \r\n" + "WHERE STATUS NOT LIKE '%playbook%' \r\n"
								+ "AND STR_TO_DATE(DATE, '%d-%m-%Y %H:%i:%s') >= DATE_SUB(NOW(), INTERVAL 1 WEEK)\r\n"
								+ "ORDER BY STR_TO_DATE(DATE, '%d-%m-%Y %H:%i:%s') DESC;\r\n" + "");

			} else if (timerange.equals("1y")) {
				query = getSession().createSQLQuery(
						"SELECT ACTION, TYPE_RULES, SUSPICIOUS, DATE_FORMAT(STR_TO_DATE(DATE, '%d-%m-%Y %H:%i:%s'), '%d-%m-%Y %H:%i:%s') AS formatted_date, STATUS, IPADDRESS, ACTIONTYPE, CLOSURE_TIME \r\n"
								+ "FROM CurrentRequestStatus \r\n" + "WHERE STATUS NOT LIKE '%playbook%' \r\n"
								+ "AND STR_TO_DATE(DATE, '%d-%m-%Y %H:%i:%s') >= DATE_SUB(CURDATE(), INTERVAL 1 YEAR)\r\n"
								+ "ORDER BY STR_TO_DATE(DATE, '%d-%m-%Y %H:%i:%s') DESC;\r\n" + "");
			} else {
				// Custom date range using formdate and todate
				query = getSession().createSQLQuery("SELECT ACTION, TYPE_RULES, SUSPICIOUS, "
						+ "DATE_FORMAT(STR_TO_DATE(DATE, '%d-%m-%Y %H:%i:%s'), '%d-%m-%Y %H:%i:%s') AS formatted_date, "
						+ "STATUS, IPADDRESS, ACTIONTYPE, CLOSURE_TIME " + "FROM CurrentRequestStatus "
						+ "WHERE STATUS NOT LIKE '%playbook%' "
						+ "AND STR_TO_DATE(DATE, '%d-%m-%Y %H:%i:%s') BETWEEN STR_TO_DATE(:fromDate, '%d-%m-%Y') "
						+ "AND STR_TO_DATE(:toDate, '%d-%m-%Y') "
						+ "ORDER BY STR_TO_DATE(DATE, '%d-%m-%Y %H:%i:%s') DESC");

				query.setParameter("fromDate", formattedFromDate);
				query.setParameter("toDate", formattedToDate);
			}

			List<Object[]> dataList = query.list();

			int sr = 0;
			for (Object[] newObj : dataList) {
				sr++;
				JSONObject tempObj = new JSONObject();
				// tempObj.put("sr_no", sr);

				// Check if newObj has at least 6 elements before accessing them
				if (newObj.length >= 8) { // Now 8 elements with CLOSURE_TIME included
					tempObj.put("Action", newObj[0]);
					tempObj.put("Reason", newObj[1]);
					tempObj.put("Suspicious", newObj[2]);
					tempObj.put("TimeStamp", newObj[3]);

//					tempObj.put("Status", newObj[4]);

					String statusStr = (newObj[4] != null) ? newObj[4].toString().toLowerCase() : "";
					String statusColor = "white"; // default color

					if (statusStr.contains("success")) {
						statusColor = "green";
					} else if (statusStr.contains("fail") || statusStr.contains("suspicious")
							|| statusStr.contains("user not found")) {
						statusColor = "red";
					} else if (statusStr.contains("inprocess") || statusStr.contains("account already blocked")) {
						statusColor = "orange";
					}

					String statusText = newObj[4] != null ? newObj[4].toString() : "";
					tempObj.put("Status", "<span style='color:" + statusColor + "'>" + statusText + "</span>");

					tempObj.put("Host IP", newObj[5]);
					tempObj.put("ActionType", newObj[6]);
					tempObj.put("ClosureTime", newObj[7]); // Adding CLOSURE_TIME field
				}

				finalArray.put(tempObj);
			}
			System.out.println("finalllllllllllll :" + finalArray);
		} catch (Exception e) {
			e.printStackTrace();
		}
		return finalArray;
	}

//@Override
//	
//	public JSONArray getExecutedPlaybooksAndAction() {
//		
//		System.out.println("inside getExecutedPlaybooksAndAction method ");
////		List<Object[]> datList = null;
//		JSONArray finalArray = new JSONArray();
//		
//		JSONObject obj=new JSONObject();
//		
//		try {
//			Query query = getSession().createSQLQuery("SELECT action, COUNT(action) FROM Action_report WHERE STR_TO_DATE(datetime, '%d/%m/%Y') = CURDATE() GROUP BY action;");
//			System.out.println("query"+query);
////		query1.setParameter("Action", action);
//		List<Object[]> datList=query.list();
//		
////		
//		System.out.println("dataList :"+datList.toString());
//		
//		
//		for (Object[] newObj : datList) {
//			
//			obj=new JSONObject();
//			 String action = newObj[0].toString();
//			 
//			if (action.equals("Block IP"))
//	         {
//				obj.put("Action", "Block IP");
//				obj.put("Count",newObj[1]);
//	         }
//			
//			if (action.equals("Unblock IP"))
//	         {
//				obj.put("Action", "Unblock IP");
//				obj.put("Count",newObj[1]);
//	         }
//			if (action.equals("Block Account"))
//	         {
//				obj.put("Action", "Block Account");
//				obj.put("Count",newObj[1]);
//	         }
//			if (action.equals("Unblock Account"))
//	         {
//				obj.put("Action", "Unblock Account");
//				obj.put("Count",newObj[1]);
//	         }
//			if (action.equals("Application Whitelist"))
//	         {
//				obj.put("Action", "Application Whitelist");
//				obj.put("Count",newObj[1]);
//	         }
//			if (action.equals("Application Blacklist"))
//	         {
//				obj.put("Action", "Application Blacklist");
//				obj.put("Count",newObj[1]);
//	         }
//			if (action.equals("Block File"))
//	         {
//				obj.put("Action", "Block File");
//				obj.put("Count",newObj[1]);
//	         }
//			if (action.equals("Enable Firewall"))
//	         {
//				obj.put("Action", "Enable Firewall");
//				obj.put("Count",newObj[1]);
//	         }
//			if (action.equals("Disable Firewall"))
//	         {
//				obj.put("Action", "Disable Firewall");
//				obj.put("Count",newObj[1]);
//	         }
//			finalArray.put(obj);		
//			
//		}
//		System.out.println("finalllllllllllll :"+finalArray);		
//	} 
//  catch (Exception e) {
//		e.printStackTrace();
//	}
//
//	return finalArray;
//  }

//	public JSONArray getExecutedPlaybooksAndAction(String timerange) {
//	    System.out.println("inside getExecutedPlaybooksAndAction method ");
//	    JSONArray finalArray = new JSONArray();
//	    JSONObject obj = new JSONObject();
//
//	    try {
//	        Query query;
//
//	        if (timerange.equals("Today")) {
//	            query = getSession().createSQLQuery("SELECT action, COUNT(action) FROM Action_report WHERE STR_TO_DATE(datetime, '%d/%m/%Y') = CURDATE() GROUP BY action;");
//	        } else {
//	            String timeCondition = getTimeCondition(timerange);
//	            String queryString = "SELECT action, COUNT(action) FROM Action_report WHERE STR_TO_DATE(datetime, '%d/%m/%Y') >= " + timeCondition + " GROUP BY action;";
//	            query = getSession().createSQLQuery(queryString);
//	        }
//
//	        System.out.println("query" + query);
//
//	        List<Object[]> datList = query.list();
//
//	        System.out.println("dataList :" + datList.toString());
//
//	        for (Object[] newObj : datList) {
//	            obj = new JSONObject();
//	            String action = newObj[0].toString();
//
//				if (action.equals("Block IP"))
//		         {
//					obj.put("Action", "Block IP");
//					obj.put("Count",newObj[1]);
//		         }
//				
//				if (action.equals("Unblock IP"))
//		         {
//					obj.put("Action", "Unblock IP");
//					obj.put("Count",newObj[1]);
//		         }
//				if (action.equals("Block Account"))
//		         {
//					obj.put("Action", "Block Account");
//					obj.put("Count",newObj[1]);
//		         }
//				if (action.equals("Unblock Account"))
//		         {
//					obj.put("Action", "Unblock Account");
//					obj.put("Count",newObj[1]);
//		         }
//				if (action.equals("Application Whitelist"))
//		         {
//					obj.put("Action", "Application Whitelist");
//					obj.put("Count",newObj[1]);
//		         }
//				if (action.equals("Application Blacklist"))
//		         {
//					obj.put("Action", "Application Blacklist");
//					obj.put("Count",newObj[1]);
//		         }
//				if (action.equals("Block File"))
//		         {
//					obj.put("Action", "Block File");
//					obj.put("Count",newObj[1]);
//		         }
//				if (action.equals("Enable Firewall"))
//		         {
//					obj.put("Action", "Enable Firewall");
//					obj.put("Count",newObj[1]);
//		         }
//				if (action.equals("Disable Firewall"))
//		         {
//					obj.put("Action", "Disable Firewall");
//					obj.put("Count",newObj[1]);
//		         }
//				finalArray.put(obj);
//	        }
//	        System.out.println("finalllllllllllll :" + finalArray);
//	    } catch (Exception e) {
//	        e.printStackTrace();
//	    }
//
//	    return finalArray;
//	}
//
//	private String getTimeCondition(String timerange) {
//	    switch (timerange) {
//	        case "m":
//	            return "DATE_SUB(NOW(), INTERVAL :timerange MINUTE)";
//	        case "h":
//	            return "DATE_SUB(NOW(), INTERVAL :timerange HOUR)";
//	        case "d":
//	            return "DATE_SUB(NOW(), INTERVAL :timerange DAY)";
//	        case "w":
//	            return "DATE_SUB(NOW(), INTERVAL :timerange WEEK)";
//	        case "y":
//	            return "DATE_SUB(NOW(), INTERVAL :timerange YEAR)";
//	        default:
//	            // Handle the default case by returning a default time range, e.g., 1 day
//	            return "DATE_SUB(NOW(), INTERVAL 1 DAY)";
//	    }
//	}

	public JSONArray getExecutedPlaybooksAndAction(String timerange) {
//		System.out.println("inside getExecutedPlaybooksAndAction method ");
		JSONArray finalArray = new JSONArray();
		JSONObject obj = new JSONObject();
		Query query = null;

		try {

			if (timerange.equals("Today")) {
				query = getSession().createSQLQuery("SELECT action, COUNT(action) \r\n"
						+ "FROM CurrentRequestStatus \r\n"
						+ "WHERE DATE(STR_TO_DATE(DATE, '%d-%m-%Y %H:%i:%s')) = CURDATE() \r\n" + "GROUP BY action;");

			} else if (timerange.equals("7d")) {
				query = getSession().createSQLQuery("SELECT action, COUNT(action) \r\n"
						+ "FROM CurrentRequestStatus \r\n"
						+ "WHERE DATE(STR_TO_DATE(DATE, '%d-%m-%Y %H:%i:%s')) BETWEEN DATE_SUB(CURDATE(), INTERVAL 6 DAY) AND CURDATE() \r\n"
						+ "GROUP BY action;");

			} else if (timerange.equals("24d")) {
				query = getSession().createSQLQuery("SELECT action, COUNT(action) \r\n"
						+ "FROM CurrentRequestStatus \r\n"
						+ "WHERE DATE(STR_TO_DATE(DATE, '%d-%m-%Y %H:%i:%s')) BETWEEN DATE_SUB(CURDATE(), INTERVAL 23 DAY) AND CURDATE() \r\n"
						+ "GROUP BY action;\r\n" + "");

			} else if (timerange.equals("30d")) {
				query = getSession().createSQLQuery("SELECT action, COUNT(action) \r\n"
						+ "FROM CurrentRequestStatus \r\n"
						+ "WHERE DATE(STR_TO_DATE(DATE, '%d-%m-%Y %H:%i:%s')) BETWEEN DATE_SUB(CURDATE(), INTERVAL 29 DAY) AND CURDATE() \r\n"
						+ "GROUP BY action;\r\n" + "");

			} else if (timerange.equals("90d")) {
				query = getSession().createSQLQuery("SELECT action, COUNT(action) \r\n"
						+ "FROM CurrentRequestStatus \r\n"
						+ "WHERE DATE(STR_TO_DATE(DATE, '%d-%m-%Y %H:%i:%s')) BETWEEN DATE_SUB(CURDATE(), INTERVAL 89 DAY) AND CURDATE() \r\n"
						+ "GROUP BY action;\r\n" + "");

			} else if (timerange.equals("1h")) {
				query = getSession().createSQLQuery(
						"SELECT action, COUNT(action) FROM action_report WHERE STR_TO_DATE(datetime, '%d/%m/%Y') >= DATE_SUB(NOW(), INTERVAL 1 HOUR) GROUP BY action;");
			} else if (timerange.equals("24h")) {
				query = getSession()
						.createSQLQuery("SELECT action, COUNT(action) \r\n" + "FROM CurrentRequestStatus \r\n"
								+ "WHERE DATE(STR_TO_DATE(DATE, '%d-%m-%Y %H:%i:%s')) = CURDATE() \r\n"
								+ "AND HOUR(STR_TO_DATE(DATE, '%d-%m-%Y %H:%i:%s')) >= HOUR(NOW()) - 24\r\n"
								+ "GROUP BY action;\r\n" + "");

			} else if (timerange.equals("15m")) {
				query = getSession().createSQLQuery(
						"SELECT action, COUNT(action) FROM action_report WHERE STR_TO_DATE(datetime, '%d/%m/%Y') >= DATE_SUB(NOW(), INTERVAL 15 MINUTE) GROUP BY action;");
			} else if (timerange.equals("30m")) {
				query = getSession().createSQLQuery(
						"SELECT action, COUNT(action) FROM action_report WHERE STR_TO_DATE(datetime, '%d/%m/%Y') >= DATE_SUB(NOW(), INTERVAL 30 MINUTE) GROUP BY action;");
			} else if (timerange.equals("1w")) {
				query = getSession().createSQLQuery(
						"SELECT action, COUNT(action) FROM action_report WHERE STR_TO_DATE(datetime, '%d/%m/%Y') >= DATE_SUB(NOW(), INTERVAL 1 WEEK) GROUP BY action;");
			} else if (timerange.equals("1y")) {
				query = getSession().createSQLQuery("SELECT action, COUNT(action) \r\n"
						+ "FROM CurrentRequestStatus \r\n"
						+ "WHERE DATE(STR_TO_DATE(DATE, '%d-%m-%Y %H:%i:%s')) BETWEEN DATE_SUB(CURDATE(), INTERVAL 1 YEAR) AND CURDATE() \r\n"
						+ "GROUP BY action;\r\n" + "");
			}

//			System.out.println("query" + query);

			List<Object[]> datList = query.list();

//			System.out.println("dataList :" + datList.toString());

			for (Object[] newObj : datList) {
				obj = new JSONObject();
				String action = newObj[0].toString();

				if (action.equals("Block IP")) {
					obj.put("Action", "Block IP");
					obj.put("Count", newObj[1]);
				}

				if (action.equals("Unblock IP")) {
					obj.put("Action", "Unblock IP");
					obj.put("Count", newObj[1]);
				}
				if (action.equals("Block Account")) {
					obj.put("Action", "Block Account");
					obj.put("Count", newObj[1]);
				}
				if (action.equals("Unblock Account")) {
					obj.put("Action", "Unblock Account");
					obj.put("Count", newObj[1]);
				}
				if (action.equals("Application Whitelist")) {
					obj.put("Action", "Application Whitelist");
					obj.put("Count", newObj[1]);
				}
				if (action.equals("Application Blacklist")) {
					obj.put("Action", "Application Blacklist");
					obj.put("Count", newObj[1]);
				}
				if (action.equals("Block File")) {
					obj.put("Action", "Block File");
					obj.put("Count", newObj[1]);
				}
				if (action.equals("Enable Firewall")) {
					obj.put("Action", "Enable Firewall");
					obj.put("Count", newObj[1]);
				}
				if (action.equals("Disable Firewall")) {
					obj.put("Action", "Disable Firewall");
					obj.put("Count", newObj[1]);
				}
				if (action.equals("Disable Network")) {
					obj.put("Action", "Disable Network");
					obj.put("Count", newObj[1]);
				}
				if (action.equals("Allow Port")) {
					obj.put("Action", "Allow Port");
					obj.put("Count", newObj[1]);
				}
				if (action.equals("Block Port")) {
					obj.put("Action", "Allow Port");
					obj.put("Count", newObj[1]);
				}
				if (action.equals("Start Service")) {
					obj.put("Action", "Start Service");
					obj.put("Count", newObj[1]);
				}
				if (action.equals("Stop Service")) {
					obj.put("Action", "Stop Service");
					obj.put("Count", newObj[1]);
				}

				if (action.equals("Stop Process")) {
					obj.put("Action", "Stop Process");
					obj.put("Count", newObj[1]);
				}

				if (action.equals("Delete File")) {
					obj.put("Action", "Delete File");
					obj.put("Count", newObj[1]);
				}
				if (action.equals("Reset Password")) {
					obj.put("Action", "Reset Password");
					obj.put("Count", newObj[1]);
				}
				if (action.equals("Service enable")) {
					obj.put("Action", "Service enable");
					obj.put("Count", newObj[1]);
				}
				if (action.equals("Service disable")) {
					obj.put("Action", "Service disable");
					obj.put("Count", newObj[1]);
				}
				if (action.equals("Block File")) {
					obj.put("Action", "Block File");
					obj.put("Count", newObj[1]);
				}
				if (action.equals("Check IP Address")) {
					obj.put("Action", "Check IP Address");
					obj.put("Count", newObj[1]);
				}
				if (action.equals("Check Firewall")) {
					obj.put("Action", "Check Firewall");
					obj.put("Count", newObj[1]);
				}
				if (action.equals("Check User Active Directory")) {
					obj.put("Action", "Check User Active Directory");
					obj.put("Count", newObj[1]);
				}
				finalArray.put(obj);
			}
//			System.out.println("finalllllllllllll :" + finalArray);
		} catch (Exception e) {
			e.printStackTrace();
		}

		return finalArray;
	}

	@Override
	public JSONArray executedActionListing(String action) {
		JSONArray array = new JSONArray();
		List<Action_report> list = null;

		list = sessionFactory.getCurrentSession().createQuery("from Action_report where ACTION ='" + action + "' ")
				.list();

		JSONArray rowArray = null;

		for (Action_report info : list) {
			rowArray = new JSONArray();
//                          rowArray.put(info.getSr_no());
			rowArray.put(info.getAction());
			rowArray.put(info.getType());
			rowArray.put(info.getIp_address());
			array.put(rowArray);
		}

		return array;
	}

	@Override
	public String insertAlertDetails(AlertCreationDetails details) {
		// TODO Auto-generated method stub
		String status = null;
		try {
			sessionFactory.getCurrentSession().save(details);
			status = " inserted successfully!!";

		} catch (Exception e) {
			status = " not inserted!!";
			e.printStackTrace();
		}
		return status;
	}

	@Override
	public JSONArray getIntegrationStatus() {
		JSONArray array = null;
//		System.out.println("Enter in getIntegrationStatus Dao::");
		List<IntegrationData> datalist = sessionFactory.getCurrentSession().createQuery("FROM IntegrationData").list();
//		System.out.println("values inside datalist Dao::==" + datalist);

		JSONObject obj = null;
		array = new JSONArray();

		for (IntegrationData user_details : datalist) {
			obj = new JSONObject();

			int srno1 = 10;

			obj.put("Integration Name", user_details.getIntegration_name());
			obj.put("Status", user_details.getStatus());
			obj.put("Last Check", user_details.getLast_check());
			obj.put("ErrorsAlerts", user_details.getErrors_alerts());

			// String action = user_details.getAction();
			// System.out.println("Value in Action:::============="+action);
			array.put(obj);
			srno1++;
		}
//		System.out.println("ARRAY:::" + array);
		return array;
	}

	@Override
	public JSONArray getIntegrationHealth() {
		JSONArray array = null;
		System.out.println("Enter in getIntegrationStatus Dao::");
		List<IntegrationData> datalist = sessionFactory.getCurrentSession().createQuery("FROM IntegrationData").list();
		System.out.println("values inside datalist Dao::==" + datalist);

		JSONObject obj = null;
		array = new JSONArray();

		for (IntegrationData user_details : datalist) {
			obj = new JSONObject();

			int srno1 = 10;

			obj.put("Integration Name", user_details.getIntegration_name());
			obj.put("API Response Time", user_details.getApi_response_time());
			obj.put("Resource Utilization", user_details.getResource_utilization());

			// String action = user_details.getAction();
			// System.out.println("Value in Action:::============="+action);
			array.put(obj);
			srno1++;
		}
//		System.out.println("ARRAY:::" + array);
		return array;
	}

	@Override
	public JSONArray getIntegrationLogs() {
		JSONArray array = null;
		System.out.println("Enter in getIntegrationLogs Dao::");
		List<IntegrationData> datalist = sessionFactory.getCurrentSession().createQuery("FROM IntegrationData").list();
		System.out.println("values inside datalist Dao::==" + datalist);

		JSONObject obj = null;
		array = new JSONArray();

		for (IntegrationData user_details : datalist) {
			obj = new JSONObject();

			int srno1 = 10;

			obj.put("Integration Name", user_details.getIntegration_name());
			obj.put("Log TimeStamp", user_details.getLog_timestamp());
			obj.put("Log Message", user_details.getLog_message());

			// String action = user_details.getAction();
			// System.out.println("Value in Action:::============="+action);
			array.put(obj);
			srno1++;
		}
//		System.out.println("ARRAY:::" + array);
		return array;
	}

	@Override
	public JSONArray getIntegrationUsage() {
		JSONArray array = null;
		System.out.println("Enter in getIntegrationUsage Dao::");
		List<IntegrationData> datalist = sessionFactory.getCurrentSession().createQuery("FROM IntegrationData").list();
		System.out.println("values inside datalist Dao::==" + datalist);

		JSONObject obj = null;
		array = new JSONArray();

		for (IntegrationData user_details : datalist) {
			obj = new JSONObject();

			int srno1 = 10;

			obj.put("Integration Name", user_details.getIntegration_name());
			obj.put("Total Events Processed", user_details.getTotal_events_processed());
			obj.put("Events Processed Today", user_details.getEvents_processed_today());
			obj.put("Last Integration Activity", user_details.getLast_integration_activity());

			// String action = user_details.getAction();
			// System.out.println("Value in Action:::============="+action);
			array.put(obj);
			srno1++;
		}
//		System.out.println("ARRAY:::" + array);
		return array;
	}

	@Override
	public JSONArray getIntegrationStatusListing() {
		JSONArray finalArray = new JSONArray();

		try {
			// Query to retrieve SR_NO and integration_name
			Query query = getSession().createSQLQuery("SELECT SR_NO, integration_name FROM integrationdata;");

			// Expecting each row to be an Object[] with two fields
			List<Object[]> datList = query.list();

//			System.out.println("dataList: " + datList.toString());

			// Iterate through the list
			for (Object[] row : datList) {
				JSONObject obj = new JSONObject(); // Create a new object for each row

				obj.put("ID", row[0].toString()); // SR_NO
				obj.put("IntegrationName", row[1].toString()); // integration_name

				finalArray.put(obj); // Add the object to the array
			}

//			System.out.println("finalArray: " + finalArray.toString()); // Debugging

		} catch (Exception e) {
			e.printStackTrace();
		}

		return finalArray;
	}

//	@Override
//	public JSONArray getIntegrationStatusListing() {
//		JSONArray finalArray = new JSONArray();
//		JSONObject obj = new JSONObject();
//
//		try {
//			Query query = getSession()
//					.createSQLQuery("SELECT status,COUNT(status) FROM integrationdata GROUP BY STATUS");
//
//			List<Object[]> datList = query.list();
//
////		
//			System.out.println("dataList :" + datList.toString());
//
//			for (Object[] newObj : datList) {
//
//				obj = new JSONObject();
//				String status = newObj[0].toString();
//				System.out.println("bhkdfsksdf" + status);
//
//				if (status.equals("Active")) {
//
//					obj.put("Active", newObj[1]);
//				}
////                if(status.equals("Down")) {
////                
////                	obj.put("Down",newObj[1]);
////                }
//
//				finalArray.put(obj);
//			}
//
//			System.out.println("finalArray12222: " + finalArray); // Debugging
//
//		} catch (Exception e) {
//			e.printStackTrace();
//		}
//
//		return finalArray;
//	}
//	
//	

	@Override
	public JSONArray getEditPlaybook(String srno) {
		JSONArray array = null;

		List<PlaybookData> datalist = getSession().createQuery("FROM PlaybookData WHERE SR_NO = " + srno + "").list();

		JSONObject obj = null;
		array = new JSONArray();
		for (PlaybookData user_details : datalist) {
			obj = new JSONObject();

			int srno1 = user_details.getSr_no();

			obj.put("Playbook_name", user_details.getAction());
			obj.put("Playbook_Description", user_details.getDescription());
			obj.put("Category", user_details.getCategory());
			obj.put("File_name", user_details.getFile_name());
			obj.put("File_path", user_details.getFile_path());

			array.put(obj);
		}
		return array;
	}

	@Override
	public JSONArray statusListingdata(String status) {
		JSONArray array = new JSONArray();
		List<IntegrationData> list = null;

		list = sessionFactory.getCurrentSession().createQuery("from IntegrationData where STATUS ='" + status + "' ")
				.list();

		JSONArray rowArray = null;

		for (IntegrationData info : list) {
			rowArray = new JSONArray();
			rowArray.put(info.getSR_NO());
			rowArray.put(info.getIntegration_name());
			rowArray.put(info.getStatus());
//                            rowArray.put(info.getLast_check());                                                                                                                                                                       
			array.put(rowArray);
		}

		return array;
	}

	@Override
	public JSONArray integrationListingdata(String status) {
		JSONArray array = new JSONArray();
		List<IntegrationData> list = null;

		list = sessionFactory.getCurrentSession().createQuery("from IntegrationData where STATUS ='" + status + "' ")
				.list();

		JSONArray rowArray = null;

		for (IntegrationData info : list) {
			rowArray = new JSONArray();
			rowArray.put(info.getSR_NO());
			rowArray.put(info.getIntegration_name());
			// rowArray.put(info.getStatus());
//                            rowArray.put(info.getLast_check());                                                                                                                                                                       
			array.put(rowArray);
		}

		return array;
	}

	@Override
	public JSONArray showallplaybook123() {
		JSONArray final_array = new JSONArray();
		List<Playbook_Data> datalist = getSession().createQuery("FROM Playbook_Data").list();
		JSONObject obj = null;
		for (Playbook_Data user_details : datalist) {
			obj = new JSONObject();

			obj.put("srno", user_details.getSr_no());
			obj.put("playbookname", user_details.getPlaybook_name());
			obj.put("description", user_details.getDescription());
			obj.put("action", user_details.getAction());
			obj.put("procedure", user_details.getProcedure_name());
			obj.put("other", user_details.getOther_steps());
			obj.put("status", user_details.getRulestatus());

//			obj.put("category", user_details.getCategory());
//			obj.put("file_name", user_details.getFile_name());
//			obj.put("file_path", user_details.getFile_path());
//			obj.put("type", user_details.getType());

//			obj.put("description", user_details.getDescription());
//			obj.put("action", user_details.getAction());
//			obj.put("status", user_details.getRulestatus());

			final_array.put(obj);
//			System.out.println("objjjjjjjjjj " + obj);
		}
		return final_array;
	}

	@Override
	public JSONArray showactionrule(String tag) {
		System.out.println("tag:::::::::::" + tag);
		JSONArray final_array = new JSONArray();

		String one = null;
		String second = null;

		List<Actionrule_Name> datalist = null;

		if (tag.equalsIgnoreCase("OS: Windows")) {
			datalist = getSession().createQuery("FROM Actionrule_Name WHERE tag LIKE :tag AND tag NOT LIKE :os")
					.setParameter("tag", "%" + tag + "%").setParameter("os", "%[OS: Linux]%").list();

		} else if (tag.equalsIgnoreCase("OS: Linux")) {
			datalist = getSession().createQuery("FROM Actionrule_Name WHERE tag LIKE :tag AND tag NOT LIKE :os")
					.setParameter("tag", "%" + tag + "%").setParameter("os", "%[OS: Windows]%").list();

		} else {
			datalist = getSession().createQuery("FROM Actionrule_Name").list();
		}

		JSONObject obj = null;
		for (Actionrule_Name user_details : datalist) {
			obj = new JSONObject();
			obj.put("srno", user_details.getSr_no());

//			obj.put("risk_score", user_details.getRisk_Score());
//			obj.put("rule_name", user_details.getRule_Name());
//			obj.put("severity", user_details.getSeverity());
//			obj.put("tag", user_details.getTag());

			if (user_details.getRisk_Score() != 0) {
				obj.put("risk_score", user_details.getRisk_Score());
			} else {
				obj.put("risk_score", "NA");
			}

			if (user_details.getRule_Name() != null) {
				obj.put("rule_name", user_details.getRule_Name());
			} else {
				obj.put("rule_name", "NA");
			}

//			if (user_details.getSeverity() != null) {
//				obj.put("severity", user_details.getSeverity());
//			} else {
//				obj.put("severity", "NA");
//			}

			if (user_details.getSeverity() != null) {
				String severity = capitalizeFirstLetter(user_details.getSeverity());
				if (severity.equalsIgnoreCase("Low")) {
					obj.put("severity", "<span style='color: green;'>" + severity + "</span>");
				} else if (severity.equalsIgnoreCase("High")) {
					obj.put("severity", "<span style='color: red;'>" + severity + "</span>");
				} else if (severity.equalsIgnoreCase("Critical")) {
					obj.put("severity", "<span style='color: red;'>" + severity + "</span>");
				} else {
					obj.put("severity", "<span style='color: orange;'>" + severity + "</span>");
				}
			} else {
				obj.put("severity", "NA");
			}

			if (user_details.getTag() != null) {
				obj.put("tag", user_details.getTag());
			} else {
				obj.put("tag", "NA");
			}

			if (user_details.getTag() != null) {
				obj.put("description", user_details.getDescription());
			} else {
				obj.put("description", "NA");
			}

			if (user_details.getTag() != null) {
				obj.put("ruleId", user_details.getDescription());
			} else {
				obj.put("ruleId", "NA");
			}

			if (user_details.getAssignPlaybook() != null) {
				obj.put("assignPlaybook", user_details.getAssignPlaybook());
//				obj.put("playbook", user_details.getPlaybook());
			} else {
				obj.put("assignPlaybook", "NA");
//				obj.put("playbook", "<a href='#' style='color: white;' onclick='AssignToPlaybook("
//						+ user_details.getSr_no() + ")'>NA</a>");
			}

			if (user_details.getPlaybook() != null) {
				if (user_details.getPlaybook().equalsIgnoreCase("Configured")) {
					obj.put("playbook", user_details.getPlaybook());
				} else {
					obj.put("playbook", "<a href='#' style='color: white;' onclick='AssignToPlaybook("
							+ user_details.getSr_no() + ")'>" + user_details.getPlaybook() + "</a>");
				}
			} else {

				obj.put("playbook", "<a href='#' style='color: white;' onclick='AssignToPlaybook("
						+ user_details.getSr_no() + ")'>NA</a>");
			}

//			obj.put("Action",
//					"<label class=\"switch\"><input type=\"checkbox\"><span class=\"slider round\"></span></label>");

//			obj.put("Action",
//				    "<label class='switch'>" +
//				        "<input type='checkbox' onclick='handleClick(" + user_details.getSr_no() + ")'>" +
//				        "<span class='slider round'></span>" +
//				    "</label>"
//				);

			final_array.put(obj);
//			System.out.println("Actionrule_Name " + obj);
		}
		return final_array;
	}

	private String capitalizeFirstLetter(String input) {
		if (input == null || input.isEmpty()) {
			return input;
		}
		return input.substring(0, 1).toUpperCase() + input.substring(1).toLowerCase();
	}

	@Override
	public JSONArray showactionrule2() {
		JSONArray final_array = new JSONArray();
		String one = null;
		String second = null;

		List<Actionrule_Name> datalist = getSession().createQuery("FROM Actionrule_Name").list();

		JSONObject obj = null;
		for (Actionrule_Name user_details : datalist) {
			obj = new JSONObject();
			obj.put("srno", user_details.getSr_no());

//			obj.put("risk_score", user_details.getRisk_Score());
//			obj.put("rule_name", user_details.getRule_Name());
//			obj.put("severity", user_details.getSeverity());
//			obj.put("tag", user_details.getTag());

			if (user_details.getRisk_Score() != 0) {
				obj.put("risk_score", user_details.getRisk_Score());
			} else {
				obj.put("risk_score", "NA");
			}

			if (user_details.getRule_Name() != null) {
				obj.put("rule_name", user_details.getRule_Name());
			} else {
				obj.put("rule_name", "NA");
			}

//			if (user_details.getSeverity() != null) {
//				obj.put("severity", user_details.getSeverity());
//			} else {
//				obj.put("severity", "NA");
//			}

//			if (user_details.getSeverity() != null) {
//				if (user_details.getSeverity().equalsIgnoreCase("low")) {
//					obj.put("severity", "<span style='color: green;'>" + user_details.getSeverity() + "</span>");
//				} else if (user_details.getSeverity().equalsIgnoreCase("high")) {
//					obj.put("severity", "<span style='color: red;'>" + user_details.getSeverity() + "</span>");
//				} else if (user_details.getSeverity().equalsIgnoreCase("critical")) {
//					obj.put("severity", "<span style='color: red;'>" + user_details.getSeverity() + "</span>");
//				} else {
//					obj.put("severity", "<span style='color: orange;'>" + user_details.getSeverity() + "</span>");
//				}
//			} else {
//				obj.put("severity", "NA");
//			}

			if (user_details.getSeverity() != null) {
				String severity = capitalizeFirstLetter(user_details.getSeverity());
				if (severity.equalsIgnoreCase("Low")) {
					obj.put("severity", "<span style='color: green;'>" + severity + "</span>");
				} else if (severity.equalsIgnoreCase("High")) {
					obj.put("severity", "<span style='color: red;'>" + severity + "</span>");
				} else if (severity.equalsIgnoreCase("Critical")) {
					obj.put("severity", "<span style='color: red;'>" + severity + "</span>");
				} else {
					obj.put("severity", "<span style='color: orange;'>" + severity + "</span>");
				}
			} else {
				obj.put("severity", "NA");
			}

			if (user_details.getTag() != null) {
				obj.put("tag", user_details.getTag());
			} else {
				obj.put("tag", "NA");
			}

			if (user_details.getTag() != null) {
				obj.put("description", user_details.getDescription());
			} else {
				obj.put("description", "NA");
			}

			if (user_details.getTag() != null) {
				obj.put("ruleId", user_details.getDescription());
			} else {
				obj.put("ruleId", "NA");
			}

			if (user_details.getAssignPlaybook() != null) {
				obj.put("assignPlaybook", user_details.getAssignPlaybook());
				obj.put("playbook", user_details.getPlaybook());
			} else {
				obj.put("assignPlaybook", "NA");
				// Construct the icon HTML only if AssignPlaybook is null
				obj.put("playbook", "<a href='#' style='color: white;' onclick='AssignToPlaybook("
						+ user_details.getSr_no() + ")'>NA</a>");
			}

//			obj.put("Action",
//					"<label class='switch'><button class='btn' onclick='handleClick(" + user_details.getSr_no() + " )'><input type='checkbox'><span class='slider round'></span></button></label>");

//			obj.put("Action",
//				    "<label class='switch'>" +
//				        "<input type='checkbox' onclick='handleClick(" + user_details.getSr_no() + ")'>" +
//				        "<span class='slider round'></span>" +
//				    "</label>"
//				);

			final_array.put(obj);
//			System.out.println("Actionrule_Name " + obj);
		}
		return final_array;
	}

	@Override
	public JSONObject rulechar() {
		JSONObject finaljsonobj = new org.json.JSONObject();
		JSONArray final_array = new JSONArray();
		System.out.println("@@@@@@@adasda ");
		String query1 = null;

		query1 = "SELECT severity,COUNT(severity) FROM actionrules GROUP BY severity";

		List<Object[]> resultList = getSession().createSQLQuery(query1).list();
		for (Object[] result : resultList) {
			JSONObject obj = new JSONObject();
			if (result[0] != null && !result[0].toString().isEmpty()) {
				obj.put("name", result[0]);
				obj.put("y", result[1]);
//				System.out.println("Add  " + obj);
				final_array.put(obj);
//				System.out.println("Addobhj  " + obj);
			}

			finaljsonobj.put("jsondata", final_array);
//			System.out.println("aduahdau " + finaljsonobj);

		}
		return finaljsonobj;
	}

//	@Override
//	public String saveactionable(JSONArray logSource) {
//		System.out.println("logSource" + logSource.length());
//		try {
//			for (int i = 0; i < logSource.length(); i++) {
//				JSONObject jsonObject = logSource.getJSONObject(i);
//				Actionrule_Name actionRule = new Actionrule_Name();
//
//				if (jsonObject.has("Sr_no")) {
//					actionRule.setSr_no(jsonObject.getInt("Sr_no"));
//				}
//
//				if (jsonObject.has("Name")) {
//					actionRule.setRule_Name(jsonObject.getString("Name"));
//				}
//
//				if (jsonObject.has("Risk_Score")) {
//					actionRule.setRisk_Score(jsonObject.getInt("Risk_Score"));
//				}
//
//				if (jsonObject.has("severity")) {
//					actionRule.setSeverity(jsonObject.getString("severity"));
//				}
//				if (jsonObject.has("tags")) {
//					actionRule.setTag(jsonObject.getString("tags"));
//				}
//
//				if (jsonObject.has("description")) {
//					actionRule.setDescription(jsonObject.getString("description"));
//				}
//				if (jsonObject.has("ruleId")) {
//					actionRule.setRuleId(jsonObject.getString("ruleId"));
//				}
//
//
////                actionRule.setSr_no(jsonObject.getInt("Sr_no"));
////	            actionRule.setRule_Name(jsonObject.getString("Name"));
////	            actionRule.setRisk_Score(jsonObject.getInt("Risk_Score"));
////	            actionRule.setSeverity(jsonObject.optString("severity"));	            
////	            actionRule.setTag(jsonObject.optString("tags"));
////	            actionRule.setTag(jsonObject.optString("description"));
//
//				sessionFactory.getCurrentSession().save(actionRule);
//				System.out.println("actionRule::" + actionRule);
//			}
//		} catch (Exception e) {
//			e.printStackTrace();
//		}
//		return null;
//	}

//	@Override
//	public String saveactionable(JSONArray logSource) {
//		System.out.println("Received JSON Array with length: " + logSource.length());
//
//		try {
//			for (int i = 0; i < logSource.length(); i++) {
//				JSONObject jsonObject = logSource.getJSONObject(i);
//				System.out.println("Processing JSON Object at index " + i + ": " + jsonObject.toString());
//
//				String ruleId = jsonObject.optString("ruleId", null); // Use optString to avoid JSONException
//
//				// Ensure ruleId is valid before querying the database
//				Actionrule_Name existingRule = null;
//				if (ruleId != null && !ruleId.isEmpty()) {
//					existingRule = (Actionrule_Name) sessionFactory.getCurrentSession()
//							.createQuery("FROM Actionrule_Name WHERE ruleId = :ruleId").setParameter("ruleId", ruleId)
//							.uniqueResult();
//				}
//
//				// If the ruleId doesn't exist, proceed with saving
//				if (existingRule == null) {
//					Actionrule_Name actionRule = new Actionrule_Name();
//
//					if (jsonObject.has("Sr_no") && !jsonObject.isNull("Sr_no")) {
//						actionRule.setSr_no(jsonObject.getInt("Sr_no"));
//					}
//
//					if (jsonObject.has("Name") && !jsonObject.isNull("Name")) {
//						actionRule.setRule_Name(jsonObject.getString("Name"));
//					} else {
//						System.out.println("Warning: 'Name' key not found or is null in JSON object at index " + i);
//					}
//
//					if (jsonObject.has("Risk_Score") && !jsonObject.isNull("Risk_Score")) {
//						actionRule.setRisk_Score(jsonObject.getInt("Risk_Score"));
//					}
//
//					if (jsonObject.has("severity") && !jsonObject.isNull("severity")) {
//						actionRule.setSeverity(jsonObject.getString("severity"));
//					}
//
//					if (jsonObject.has("tags") && !jsonObject.isNull("tags")) {
//						actionRule.setTag(jsonObject.getString("tags"));
//					}
//
//					if (jsonObject.has("description") && !jsonObject.isNull("description")) {
//						String description = jsonObject.getString("description");
//						int maxDescriptionLength = 2000;
//						if (description.length() > maxDescriptionLength) {
//							description = description.substring(0, maxDescriptionLength);
//						}
//						actionRule.setDescription(description);
//					}
//
//					if (jsonObject.has("ruleId") && !jsonObject.isNull("ruleId")) {
//						actionRule.setRuleId(jsonObject.getString("ruleId"));
//					}
//
//					sessionFactory.getCurrentSession().save(actionRule);
//					System.out.println("Saved actionRule: " + actionRule);
//				}
//			}
//		} catch (Exception e) {
//			e.printStackTrace();
//		}
//		return "success";
//	}

	@Override
	public String saveactionable(JSONArray logSource) {
		System.out.println("Received JSON Array with length: " + logSource.length());

		try {
			for (int i = 0; i < logSource.length(); i++) {
				JSONObject jsonObject = logSource.getJSONObject(i);
				System.out.println("Processing JSON Object at index " + i + ": " + jsonObject.toString());

				String ruleId = jsonObject.optString("ruleId", null); // Use optString to avoid JSONException

				// Ensure ruleId is valid before querying the database
				Actionrule_Name existingRule = null;
				if (ruleId != null && !ruleId.isEmpty()) {
					existingRule = (Actionrule_Name) sessionFactory.getCurrentSession()
							.createQuery("FROM Actionrule_Name WHERE ruleId = :ruleId").setParameter("ruleId", ruleId)
							.uniqueResult();
				}

				// Also check for duplicate rule name if ruleId is null or not found
				if (existingRule == null && jsonObject.has("Name") && !jsonObject.isNull("Name")) {
					String ruleName = jsonObject.getString("Name").trim();
					if (!ruleName.isEmpty()) {
						existingRule = (Actionrule_Name) sessionFactory.getCurrentSession()
								.createQuery("FROM Actionrule_Name WHERE lower(rule_Name) = :ruleName")
								.setParameter("ruleName", ruleName.toLowerCase()).uniqueResult();
					}
				}

				// If the rule doesn't exist and name is present, proceed with saving
				if (existingRule == null) {
					Actionrule_Name actionRule = new Actionrule_Name();

					if (jsonObject.has("Sr_no") && !jsonObject.isNull("Sr_no")) {
						actionRule.setSr_no(jsonObject.getInt("Sr_no"));
					}

					if (jsonObject.has("Name") && !jsonObject.isNull("Name")) {
						String ruleName = jsonObject.getString("Name").trim();
						if (!ruleName.isEmpty()) {
							actionRule.setRule_Name(ruleName);
						} else {
							System.out.println("Skipping insertion at index " + i + " due to empty 'Name'.");
							continue;
						}
					} else {
						System.out.println("Warning: 'Name' key not found or is null in JSON object at index " + i);
						continue;
					}

					if (jsonObject.has("Risk_Score") && !jsonObject.isNull("Risk_Score")) {
						actionRule.setRisk_Score(jsonObject.getInt("Risk_Score"));
					}

					if (jsonObject.has("severity") && !jsonObject.isNull("severity")) {
						actionRule.setSeverity(jsonObject.getString("severity"));
					}

					if (jsonObject.has("tags") && !jsonObject.isNull("tags")) {
						actionRule.setTag(jsonObject.getString("tags"));
					}

					if (jsonObject.has("description") && !jsonObject.isNull("description")) {
						String description = jsonObject.getString("description");
						int maxDescriptionLength = 2000;
						if (description.length() > maxDescriptionLength) {
							description = description.substring(0, maxDescriptionLength);
						}
						actionRule.setDescription(description);
					}

					if (jsonObject.has("ruleId") && !jsonObject.isNull("ruleId")) {
						actionRule.setRuleId(jsonObject.getString("ruleId"));
					}

					sessionFactory.getCurrentSession().save(actionRule);
					System.out.println("Saved actionRule: " + actionRule);
				} else {
					System.out.println("Skipping duplicate rule at index " + i);
				}
			}
		} catch (Exception e) {
			e.printStackTrace();
		}
		return "success";
	}

//	@Override
//	public String saveactionable(JSONArray logSource) {
//		System.out.println("logSource" + logSource.length());
//
//		try {
//			for (int i = 0; i < logSource.length(); i++) {
//				JSONObject jsonObject = logSource.getJSONObject(i);
//				String ruleId = null;
//				if (jsonObject.has("ruleId")) {
//					ruleId = jsonObject.getString("ruleId"); // Extract ruleId
//				}
//				// Check if the ruleId already exists in the database
//				Actionrule_Name existingRule = (Actionrule_Name) sessionFactory.getCurrentSession()
//						.createQuery("FROM Actionrule_Name WHERE ruleId = :ruleId").setParameter("ruleId", ruleId)
//						.uniqueResult();
//
//				if (existingRule == null) { // If the ruleId doesn't exist, proceed with saving
//
//					if (jsonObject == null) {
//
//					} else {
//						Actionrule_Name actionRule = new Actionrule_Name();
//
//						if (jsonObject.has("Sr_no")) {
//							actionRule.setSr_no(jsonObject.getInt("Sr_no"));
//						}
//
//						if (jsonObject.has("Name")) {
//							actionRule.setRule_Name(jsonObject.getString("Name"));
//						}
//
//						if (jsonObject.has("Risk_Score")) {
//							actionRule.setRisk_Score(jsonObject.getInt("Risk_Score"));
//						}
//
//						if (jsonObject.has("severity")) {
//							actionRule.setSeverity(jsonObject.getString("severity"));
//						}
//
//						if (jsonObject.has("tags")) {
//							actionRule.setTag(jsonObject.getString("tags"));
//						}
//
//						if (jsonObject.has("description")) {
//							String description = jsonObject.getString("description");
//							// Check if the description length exceeds the maximum allowed length
//							int maxDescriptionLength = 2000; // Example: Assuming 255 is the maximum length
//							if (description.length() > maxDescriptionLength) {
//								// If the description is too long, truncate it
//								description = description.substring(0, maxDescriptionLength);
//							}
//							// Set the trimmed or truncated description
//							actionRule.setDescription(description);
//						}
//
//						if (jsonObject.has("ruleId")) {
//							actionRule.setRuleId(jsonObject.getString("ruleId"));
//						}
//
//						if (actionRule.getRuleId() != null && !actionRule.getRuleId().isEmpty()) {
//							sessionFactory.getCurrentSession().save(actionRule);
//						}
//
//////	                actionRule.setSr_no(jsonObject.getInt("Sr_no"));
//////		            actionRule.setRule_Name(jsonObject.getString("Name"));
//////		            actionRule.setRisk_Score(jsonObject.getInt("Risk_Score"));
//////		            actionRule.setSeverity(jsonObject.optString("severity"));	            
//////		            actionRule.setTag(jsonObject.optString("tags"));
//////		            actionRule.setTag(jsonObject.optString("description"));
////		                System.out.println("actionRule::" + actionRule);
//
//					}
//				} else {
////					System.out.println("Rule with ruleId already exists. Skipping...");
//				}
//			}
//		} catch (Exception e) {
//			e.printStackTrace();
//		}
//		return "success";
//	}

	@Override
	public String insertDatatoCurrentTaskStatus(String ipaddress, String action, String typerules, JSONArray reuestJson,
			int requestCount, String type, String requestID, String indexId, String suspicious, String password,
			String actionType, String timestamp, String severity) {

		System.out.println("timestampllllllllllllll" + timestamp);
		String responceString = "";
		try {
			int srno = 0;
			int persistID = 0;
			try {
				// Retrieve the highest SR_NO from the database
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
				e.printStackTrace();
				System.out.println(e);
			}

			// Get current date and time
			DateFormat dateFormat = new SimpleDateFormat("dd-MM-yyyy HH:mm:ss");
			Date date = new Date();
			String currenttime = dateFormat.format(date);

			// Check if the REQUESTID already exists
			Query query2 = getSession().createQuery("from CurrentRequestStatus where REQUESTID=:REQUESTID");
			query2.setParameter("REQUESTID", requestID);
			List<CurrentRequestStatus> currentTaskStatusList = query2.list();

			if (currentTaskStatusList.isEmpty()) {
				// Check if the indexId already exists
				Query query3 = getSession().createQuery("from CurrentRequestStatus where INDEX_ID=:indexId");
				query3.setParameter("indexId", indexId);
				List<CurrentRequestStatus> existingIndexList = query3.list();

				if (existingIndexList.isEmpty()) {
					// If indexId does not exist, insert new record
					CurrentRequestStatus currentTaskStatus = new CurrentRequestStatus();
					currentTaskStatus.setSR_NO(srno);
					currentTaskStatus.setIPADDRESS(ipaddress);
					currentTaskStatus.setACTION(action);
					currentTaskStatus.setTYPE_RULES(typerules);
					currentTaskStatus.setREQUESTJSON(reuestJson.toString());
					currentTaskStatus.setREQUEST_TYPE(type);
					currentTaskStatus.setSTATUS("Inprocess");
					currentTaskStatus.setREQUESTID(requestID);
					currentTaskStatus.setDATE(currenttime);
					currentTaskStatus.setINDEX_ID(indexId);
					currentTaskStatus.setSUSPICIOUS(suspicious);
					currentTaskStatus.setPASSWORD(password);
					currentTaskStatus.setACTIONTYPE(actionType);
					currentTaskStatus.setCLOSURE_TIME(timestamp);
					currentTaskStatus.setSEVERITY(severity);

					// Save the new record
					persistID = (int) sessionFactory.getCurrentSession().save(currentTaskStatus);
//					System.out.println("persistID :: " + persistID);
					responceString = "SUCCESS" + "~" + persistID + "-" + requestCount;
				} else {
					// If indexId already exists, return a message
					responceString = "Duplicate IndexId. Record not inserted.";
					System.out.println("Duplicate indexId: " + indexId);
				}
			} else {
				// Update existing record if REQUESTID already exists
				for (CurrentRequestStatus currentTaskstatus : currentTaskStatusList) {
					try {
						Query query = getSession().createQuery("update CurrentRequestStatus set IPADDRESS=:ipaddress, "
								+ "TYPE_RULES=:typerules, STATUS='Inprocess', DATE=:currenttime, REQUESTJSON=:requestJson, "
								+ "REQUEST_TYPE=:requestType, INDEX_ID=:indexId, SUSPICIOUS=:suspicious, PASSWORD=:password, "
								+ "ACTIONTYPE=:actionType, CLOSURE_TIME=:timestamp, SEVERITY=:severity, REQUEST_STATUS='Config change in process' "
								+ "where REQUESTID=:requestId");
						query.setParameter("ipaddress", ipaddress);
						query.setParameter("typerules", typerules);
						query.setParameter("currenttime", currenttime);
						query.setParameter("requestJson", reuestJson.toString());
						query.setParameter("requestType", type);
						query.setParameter("indexId", indexId);
						query.setParameter("suspicious", suspicious);
						query.setParameter("password", password);
						query.setParameter("actionType", actionType);
						query.setParameter("timestamp", timestamp);
						query.setParameter("severity", severity);
						query.setParameter("requestId", requestID);

						int i = query.executeUpdate();
						System.out.println("Updated record for REQUESTID: " + requestID + ", Updated rows: " + i);
					} catch (Exception e) {
						e.printStackTrace();
					}
				}
			}
		} catch (Exception e) {
			responceString = "Fail";
			e.printStackTrace();
			System.out.println("Error in insertDatatoCurrentTaskStatus " + e);
		}
		return responceString;
	}

	@Override
	public JSONArray configured(String methodName) {

		JSONArray final_array = new JSONArray();
		List<Actionrule_Name> datalist = null;
		if (methodName.equals("Configured")) {
			System.out.println("Innn Configured");
//	    List<Actionrule_Name> datalist = getSession().createQuery("FROM Actionrule_Name WHERE playbook = 'Configured'").list();
			datalist = getSession().createQuery("FROM Actionrule_Name WHERE playbook = 'Configured'").list();
		} else {
//			datalist = getSession()
//					.createQuery("FROM Actionrule_Name WHERE playbook = '' OR playbook = 'Not Configured'").list();
			datalist = getSession().createQuery(
					"FROM Actionrule_Name WHERE playbook = '' OR playbook = 'Not Configured' OR playbook IS NULL")
					.list();

		}
		JSONObject obj = null;
		for (Actionrule_Name user_details : datalist) {
			obj = new JSONObject();
			obj.put("getRule_Name",
					user_details.getRule_Name() == null || user_details.getRule_Name().trim().equals("") ? "NA"
							: user_details.getRule_Name());
			// obj.put("getPlaybook", user_details.getPlaybook());
			if (user_details.getPlaybook() == null || user_details.getPlaybook().equals("")
					|| user_details.getPlaybook().trim().equals("")) {
				obj.put("getPlaybook", "NA");
			} else {
				obj.put("getPlaybook", user_details.getPlaybook());
			}
			final_array.put(obj);
		}

//		System.out.println("configured+++++++++++++ " + final_array);
		return final_array;
	}

	@Override
	public JSONArray medium(String severity) {
		JSONArray finalArray = new JSONArray();
		List<Actionrule_Name> dataList = null;

		// Checking severity level and fetching data accordingly
		if ("medium".equalsIgnoreCase(severity)) {
			System.out.println("Fetching medium severity records");
			dataList = getSession().createQuery("FROM Actionrule_Name WHERE severity = 'medium'").list();
		} else if ("high".equalsIgnoreCase(severity)) {
			System.out.println("Fetching high severity records");
			dataList = getSession().createQuery("FROM Actionrule_Name WHERE severity = 'high'").list();
		} else if ("critical".equalsIgnoreCase(severity)) {
			System.out.println("Fetching critical severity records");
			dataList = getSession().createQuery("FROM Actionrule_Name WHERE severity = 'critical'").list();
		} else {
			// Default case to handle low or any other unspecified severity
			System.out.println("Fetching low severity records (default case)");
			dataList = getSession().createQuery("FROM Actionrule_Name WHERE severity = 'low'").list();
		}

		// Constructing the JSON Array from the fetched data
		for (Actionrule_Name userDetails : dataList) {
			JSONObject obj = new JSONObject();
			obj.put("getRule_Name", userDetails.getRule_Name());
			obj.put("getPlaybook", userDetails.getPlaybook());
			obj.put("getSeverity", getColorCodedSeverity(userDetails.getSeverity())); // Apply color coding here
			obj.put("getAssignPlaybook", userDetails.getAssignPlaybook());
			obj.put("getRisk_Score", userDetails.getRisk_Score());
			finalArray.put(obj);
		}
//		System.out.println("Severity +++" + severity + " data: ++" + finalArray);
		return finalArray;
	}

	// Method to return color-coded severity with capital letters
	private String getColorCodedSeverity(String severity) {
		String colorCode = "";
		String capitalizedSeverity = severity.substring(0, 1).toUpperCase() + severity.substring(1).toLowerCase();
		switch (severity.toLowerCase()) {
		case "critical":
			colorCode = "<span style='color: #ff0000;'>"; // Red for critical
			break;
		case "high":
			colorCode = "<span style='color: #ff8000;'>"; // Orange for high
			break;
		case "medium":
			colorCode = "<span style='color: #ffb216;'>"; // Yellow for medium
			break;
		case "low":
			colorCode = "<span style='color: #00ff00;'>"; // Green for low
			break;
		default:
			colorCode = "<span>"; // Default to no color
			break;
		}
		return colorCode + capitalizedSeverity + "</span>";
	}

	@Override
	public JSONArray showallrule(String severitytag) {
		System.out.println("severitytag" + severitytag);
		JSONArray final_array = new JSONArray();
		List<Actionrule_Name> datalist = null;

		if (severitytag.equalsIgnoreCase("low")) {
			datalist = getSession().createQuery("FROM Actionrule_Name WHERE Severity = :severity")
					.setParameter("severity", "low").list();

		} else if (severitytag.equalsIgnoreCase("medium")) {
			datalist = getSession().createQuery("FROM Actionrule_Name WHERE Severity = :severity")
					.setParameter("severity", "medium").list();

		} else if (severitytag.equalsIgnoreCase("high")) {
			datalist = getSession().createQuery("FROM Actionrule_Name WHERE Severity = :severity")
					.setParameter("severity", "high").list();

		} else if (severitytag.equalsIgnoreCase("critical")) {
			datalist = getSession().createQuery("FROM Actionrule_Name WHERE Severity = :severity")
					.setParameter("severity", "critical").list();

		} else if (severitytag.equalsIgnoreCase("all")) {
			datalist = getSession().createQuery("FROM Actionrule_Name").list();
		}

		JSONObject obj = null;

		for (Actionrule_Name user_details : datalist) {
			obj = new JSONObject();
			obj.put("severity", user_details.getSeverity());
			obj.put("playbook", user_details.getPlaybook());
			obj.put("assignPlaybook", user_details.getAssignPlaybook());
			obj.put("rule_name", user_details.getRule_Name());
			obj.put("SR_NO", user_details.getSr_no());

			final_array.put(obj);
		}

		// Add count object at the end
		JSONObject countObj = new JSONObject();
		countObj.put("total_rules", datalist != null ? datalist.size() : 0);
//		System.out.println("total_rules " + countObj);
		final_array.put(countObj);
		return final_array;
	}

//	@Override
//	public JSONArray showallrule(String severitytag) {
//		System.out.println("severitytag" + severitytag);
//		JSONArray final_array = new JSONArray();
//		List<Actionrule_Name> datalist = null;
//
//		// HQL query syntax corrected, and parameters correctly set
//		if (severitytag.equalsIgnoreCase("low")) {
//			datalist = getSession().createQuery("FROM Actionrule_Name WHERE Severity = :severity")
//					.setParameter("severity", "low").list();
//
//		} else if (severitytag.equalsIgnoreCase("medium")) {
//			datalist = getSession().createQuery("FROM Actionrule_Name WHERE Severity = :severity")
//					.setParameter("severity", "medium").list();
//
//		} else if (severitytag.equalsIgnoreCase("high")) {
//			datalist = getSession().createQuery("FROM Actionrule_Name WHERE Severity = :severity")
//					.setParameter("severity", "high").list();
//
//		} else if (severitytag.equalsIgnoreCase("critical")) {
//			datalist = getSession().createQuery("FROM Actionrule_Name WHERE Severity = :severity")
//					.setParameter("severity", "critical").list();
//
//		} else if (severitytag.equalsIgnoreCase("all")) {
//			datalist = getSession().createQuery("FROM Actionrule_Name").list();
//
//		}
//
//		JSONObject obj = null;
//
//		// Use the correct JSON creation logic
//		for (Actionrule_Name user_details : datalist) {
//			obj = new JSONObject();
//			obj.put("severity", user_details.getSeverity());
//			obj.put("playbook", user_details.getPlaybook());
//			obj.put("assignPlaybook", user_details.getAssignPlaybook());
//			obj.put("rule_name", user_details.getRule_Name());
//			obj.put("SR_NO", user_details.getSr_no());
//
//			// Add the object directly to the final array
//			final_array.put(obj);
//		}
//
//		System.out.println("All rules data :: " + final_array);
//
//		return final_array;
//	}

//	@Override
//	public JSONArray slpreport123(String formdate, String todate, String actiontype, String severity) {
//
//		System.out.println("formdate: " + formdate + ", todate: " + todate + ", actiontype: " + actiontype
//				+ ", severity: " + severity);
//
////		JSONArray final_array = new JSONArray();
//		JSONArray array = null;
//		try {
//
//			SimpleDateFormat inputFormat = new SimpleDateFormat("yyyy-MM-dd");
//			System.out.println("inputFormat " + inputFormat);
//			SimpleDateFormat outputFormat = new SimpleDateFormat("dd-MM-yyyy");
//			System.out.println("outputFormat " + outputFormat);
//
//			Date Fdate = inputFormat.parse(formdate);
//			System.out.println("Fdate" + Fdate);
//			Date Tdate = inputFormat.parse(todate);
//			System.out.println("Tdate" + Tdate);
//
//			// Format the Date object into the desired output format
//			String formattedFromDate = outputFormat.format(Fdate);
//			System.out.println("formattedFromDate " + formattedFromDate);
//			String formattedToDate = outputFormat.format(Tdate);
//			System.out.println("formattedToDate " + formattedToDate);
//
////			List<CurrentRequestStatus> datalist = getSession()
////					.createQuery("FROM CurrentRequestStatus WHERE ACTIONTYPE = '" + actiontype + "' AND DATE BETWEEN '"
////							+ formattedFromDate + " 00:00:00' AND '" + formattedToDate + " 23:59:59' " )
////					.list();
//
//			List<CurrentRequestStatus> datalist = getSession()
//					.createQuery("FROM CurrentRequestStatus WHERE SEVERITY = '" + severity + "' AND ACTIONTYPE = '"
//							+ actiontype + "' AND DATE BETWEEN '" + formattedFromDate + " 00:00:00' AND '"
//							+ formattedToDate + " 23:59:59'")
//					.list();
//
//			JSONObject obj = null;
//			array = new JSONArray();
//			for (CurrentRequestStatus user_details : datalist) {
//				System.out.println("Inn CurrentRequestStatus loop");
//				obj = new JSONObject();
//
//				obj.put("ID", user_details.getSR_NO());
//				obj.put("action", user_details.getACTION());
//				obj.put("typerule", user_details.getTYPE_RULES());
//				obj.put("actiontype", user_details.getACTIONTYPE());
//				obj.put("date", user_details.getDATE());
//				obj.put("indexid", user_details.getINDEX_ID());
//				obj.put("ipaddress", user_details.getIPADDRESS());
//				obj.put("status", user_details.getSTATUS());
//				obj.put("closertime", user_details.getCLOSURE_TIME());
//				obj.put("severitytype", user_details.getSEVERITY());
//				// obj.put("responstime", user_details.getRESPONSE_TIME());
//				obj.put("responstime",
//						user_details.getRESPONSE_TIME() != null ? user_details.getRESPONSE_TIME() : "NA");
//
//				array.put(obj);
//
////				final_array.put(array);
//				System.out.println("Arrrrayyuu " + array);
//			}
//		} catch (Exception e) {
//			// TODO: handle exception
//		}
//		return array;
//	}

	@Override
	public JSONArray slpreport123(String formdate, String todate, String actiontype, String severity) {
		System.out.println("formdate: " + formdate + ", todate: " + todate + ", actiontype: " + actiontype
				+ ", severity: " + severity);

		JSONArray array = null;
		try {

			SimpleDateFormat inputFormat = new SimpleDateFormat("yyyy-MM-dd");
			SimpleDateFormat outputFormat = new SimpleDateFormat("dd-MM-yyyy");

			Date Fdate = inputFormat.parse(formdate);
			Date Tdate = inputFormat.parse(todate);

			// Format the Date object into the desired output format
			String formattedFromDate = outputFormat.format(Fdate);
			String formattedToDate = outputFormat.format(Tdate);

			List<CurrentRequestStatus> datalist = null;

			// 👇 Build dynamic query based on severity
			if ("all".equalsIgnoreCase(severity)) {
				datalist = getSession().createQuery("FROM CurrentRequestStatus WHERE ACTIONTYPE = '" + actiontype + "' "
						+ "AND STR_TO_DATE(DATE, '%d-%m-%Y %H:%i:%s') " + "BETWEEN STR_TO_DATE('" + formattedFromDate
						+ " 00:00:00', '%d-%m-%Y %H:%i:%s') " + "AND STR_TO_DATE('" + formattedToDate
						+ " 23:59:59', '%d-%m-%Y %H:%i:%s') ").list();
			} else {
				datalist = getSession().createQuery("FROM CurrentRequestStatus WHERE SEVERITY = '" + severity + "' "
						+ "AND ACTIONTYPE = '" + actiontype + "' " + "AND STR_TO_DATE(DATE, '%d-%m-%Y %H:%i:%s') "
						+ "BETWEEN STR_TO_DATE('" + formattedFromDate + " 00:00:00', '%d-%m-%Y %H:%i:%s') "
						+ "AND STR_TO_DATE('" + formattedToDate + " 23:59:59', '%d-%m-%Y %H:%i:%s') ").list();
			}

			JSONObject obj = null;
			array = new JSONArray();

			// ✅ Define SLA resolution time in minutes based on severity
			Map<String, Integer> slaRules = new HashMap<>();
			slaRules.put("Critical", 60); // 1 hour
			slaRules.put("High", 180); // 3 hours
			slaRules.put("Medium", 480); // 8 hours
			slaRules.put("Low", 1440); // 24 hours

			for (CurrentRequestStatus user_details : datalist) {
				obj = new JSONObject();

				obj.put("ID", user_details.getSR_NO());
				obj.put("action", user_details.getACTION());
				obj.put("typerule", user_details.getTYPE_RULES());
				obj.put("actiontype", user_details.getACTIONTYPE());
				obj.put("date", user_details.getDATE());
				obj.put("indexid", user_details.getINDEX_ID());
				obj.put("ipaddress", user_details.getIPADDRESS());
				obj.put("status", user_details.getSTATUS());
				obj.put("closertime", user_details.getCLOSURE_TIME());
				obj.put("severitytype", user_details.getSEVERITY());
				obj.put("responstime",
						user_details.getRESPONSE_TIME() != null ? user_details.getRESPONSE_TIME() : "NA");

				// ✅ SLA Calculation Logic
				SimpleDateFormat sdf = new SimpleDateFormat("dd-MM-yyyy HH:mm:ss");
				Date creationTime = null;
				Date closureTime = null;
				long timeTakenMins = 0;
				String slaStatus = "NA";

				try {
					if (user_details.getDATE() != null && user_details.getCLOSURE_TIME() != null) {
						creationTime = sdf.parse(user_details.getDATE());
						closureTime = sdf.parse(user_details.getCLOSURE_TIME());
						long diffMillis = closureTime.getTime() - creationTime.getTime();
						timeTakenMins = diffMillis / (60 * 1000); // convert to minutes

						int allowedMins = slaRules.getOrDefault(user_details.getSEVERITY(), 0);

						if (allowedMins > 0) {
							if (timeTakenMins > allowedMins) {
								slaStatus = "Breached";
							} else {
								slaStatus = "Fulfilled";
							}
						}
					}
				} catch (Exception e) {
					slaStatus = "Error";
				}

				// ✅ Add SLA result columns
				obj.put("allowedResolutionTime", slaRules.getOrDefault(user_details.getSEVERITY(), 0) + " mins");
				obj.put("timeTaken", timeTakenMins + " mins");
				obj.put("slaStatus", slaStatus);

				array.put(obj);
			}
		} catch (Exception e) {
			e.printStackTrace();
		}
		return array;
	}

//	@Override
//	public JSONArray slpreport123(String formdate, String todate, String actiontype, String severity) {
//		System.out.println("formdate: " + formdate + ", todate: " + todate + ", actiontype: " + actiontype
//				+ ", severity: " + severity);
//
//		// JSONArray final_array = new JSONArray();
//		JSONArray array = null;
//		try {
//
//			SimpleDateFormat inputFormat = new SimpleDateFormat("yyyy-MM-dd");
////			System.out.println("inputFormat " + inputFormat);
//			SimpleDateFormat outputFormat = new SimpleDateFormat("dd-MM-yyyy");
////			System.out.println("outputFormat " + outputFormat);
//
//			Date Fdate = inputFormat.parse(formdate);
////			System.out.println("Fdate" + Fdate);
//			Date Tdate = inputFormat.parse(todate);
////			System.out.println("Tdate" + Tdate);
//
//			// Format the Date object into the desired output format
//			String formattedFromDate = outputFormat.format(Fdate);
////			System.out.println("formattedFromDate " + formattedFromDate);
//			String formattedToDate = outputFormat.format(Tdate);
////			System.out.println("formattedToDate " + formattedToDate);
//
//			List<CurrentRequestStatus> datalist = null;
//
//			// 👇 Build dynamic query based on severity
//			if ("all".equalsIgnoreCase(severity)) {
//				datalist = getSession().createQuery("FROM CurrentRequestStatus WHERE ACTIONTYPE = '" + actiontype + "' "
//						+ "AND STR_TO_DATE(DATE, '%d-%m-%Y %H:%i:%s') " + "BETWEEN STR_TO_DATE('" + formattedFromDate
//						+ " 00:00:00', '%d-%m-%Y %H:%i:%s') " + "AND STR_TO_DATE('" + formattedToDate
//						+ " 23:59:59', '%d-%m-%Y %H:%i:%s') ").list();
//			} else {
//				datalist = getSession().createQuery("FROM CurrentRequestStatus WHERE SEVERITY = '" + severity + "' "
//						+ "AND ACTIONTYPE = '" + actiontype + "' " + "AND STR_TO_DATE(DATE, '%d-%m-%Y %H:%i:%s') "
//						+ "BETWEEN STR_TO_DATE('" + formattedFromDate + " 00:00:00', '%d-%m-%Y %H:%i:%s') "
//						+ "AND STR_TO_DATE('" + formattedToDate + " 23:59:59', '%d-%m-%Y %H:%i:%s') ").list();
//			}
//
//			JSONObject obj = null;
//			array = new JSONArray();
//			for (CurrentRequestStatus user_details : datalist) {
////				System.out.println("Inn CurrentRequestStatus loop");
//				obj = new JSONObject();
//
//				obj.put("ID", user_details.getSR_NO());
//				obj.put("action", user_details.getACTION());
//				obj.put("typerule", user_details.getTYPE_RULES());
//				obj.put("actiontype", user_details.getACTIONTYPE());
//				obj.put("date", user_details.getDATE());
//				obj.put("indexid", user_details.getINDEX_ID());
//				obj.put("ipaddress", user_details.getIPADDRESS());
//				obj.put("status", user_details.getSTATUS());
//				obj.put("closertime", user_details.getCLOSURE_TIME());
//				obj.put("severitytype", user_details.getSEVERITY());
//				obj.put("responstime",
//						user_details.getRESPONSE_TIME() != null ? user_details.getRESPONSE_TIME() : "NA");
//
//				array.put(obj);
//
//				// final_array.put(array);
////				System.out.println("Arrrrayyuu " + array);
//			}
//		} catch (Exception e) {
//			e.printStackTrace();
//		}
//		return array;
//	}

	@Override
	public String taskStatus(String sr_no, String updateStatus) {
		String result = null;
		System.out.println("sr_no: " + sr_no + ", status: " + updateStatus + "");
		int crno = Integer.parseInt(sr_no);
		String hql = "update soar_playbook_task_assign_list set status= :status WHERE SR_NO= :crno";
		Query q = sessionFactory.getCurrentSession().createQuery(hql);

		q.setParameter("crno", crno);
		q.setParameter("status", updateStatus);

		int a = q.executeUpdate();
		if (a > 0) {
			System.out.println("Updated");
			result = "success";
		} else {
			System.out.println("Not Updated");
			result = "error";
		}
		System.out.println("resultresult " + result);
		return result;
	}

	@Override
	public JSONArray getseveritydata() {
		JSONArray array = null;

		try {
			array = new JSONArray();
			Query q = sessionFactory.getCurrentSession()
					.createSQLQuery("select distinct SEVERITY from currentrequeststatus");
			List<?> Result = q.list();
			for (int i = 0; i < Result.size(); i++) {
				array.put(Result.get(i));
			}
		} catch (Exception e) {
			e.printStackTrace();
		}
//		System.out.println("playbokk idsss " + array);
		return array;
	}

	@Override
	public JSONArray getTaskTable(String timerange, String session_username) {

//		System.out.println("timerange: " + timerange + ", session_username: " + session_username + "");
//		JSONArray final_array = new JSONArray();

		JSONArray array = null;
		try {

			List<soar_playbook_task_assign_list> datalist = getSession()
					.createQuery("FROM soar_playbook_task_assign_list WHERE Assigned_by = '" + session_username + "' ")
					.list();

			JSONObject obj = null;
			array = new JSONArray();
			for (soar_playbook_task_assign_list user_details : datalist) {
				System.out.println("Inn CurrentRequestStatus loop");
				obj = new JSONObject();

				if (user_details.getSr_no() != 0) {
					obj.put("ID", user_details.getSr_no());
				} else {
					obj.put("ID", "NA");
				}

//				obj.put("ID", user_details.getSr_no());

				if (user_details.getAssigned_by() == null || user_details.getAssigned_by().contentEquals("")) {
					obj.put("getAssigned_by", "NA");
				} else {
					obj.put("getAssigned_by", user_details.getAssigned_by());
				}

//				obj.put("getAssigned_by", user_details.getAssigned_by());

				if (user_details.getAssigned_to() == null || user_details.getAssigned_to().contentEquals("")) {
					obj.put("getAssigned_to", "NA");
				} else {
					obj.put("getAssigned_to", user_details.getAssigned_to());
				}

//				obj.put("getAssigned_to", user_details.getAssigned_to());

				if (user_details.getTime() == null || user_details.getTime().contentEquals("")) {
					obj.put("getTime", "NA");
				} else {
					obj.put("getTime", user_details.getTime());
				}

//				obj.put("getTime", user_details.getTime());

				if (user_details.getStatus() == null || user_details.getStatus().contentEquals("")) {
					obj.put("getStatus", "NA");
				} else {
					obj.put("getStatus", user_details.getStatus());
				}

//				obj.put("getStatus", user_details.getStatus());

				if (user_details.getTask_Detail() == null || user_details.getTask_Detail().contentEquals("")) {
					obj.put("getTask_Detail", "NA");
				} else {
					obj.put("getTask_Detail", user_details.getTask_Detail());
				}

//				obj.put("getTask_Detail", user_details.getTask_Detail());

				if (user_details.getProblem_name() == null || user_details.getProblem_name().contentEquals("")) {
					obj.put("getProblem_name", "NA");
				} else {
					obj.put("getProblem_name", user_details.getProblem_name());
				}
//				obj.put("getProblem_name", user_details.getProblem_name());

				if (user_details.getCase_name_data() == null || user_details.getCase_name_data().contentEquals("")) {
					obj.put("getCase_name_data", "NA");
				} else {
					obj.put("getCase_name_data", user_details.getCase_name_data());
				}
//				obj.put("getCase_name_data", user_details.getCase_name_data());

				obj.put("Action",
						"&nbsp;&nbsp;&nbsp;<i style='color: red; cursor: pointer;' class='fa fa-trash' title='Delete Task' "
								+ "onclick='deleteassignedtask(" + user_details.getSr_no() + ")'></i>");

				obj.put("Action2",
						"&nbsp;&nbsp;&nbsp;<i style='color: green; cursor: pointer;'  class='fa fa-edit' title='Edit Task' "
								+ " onclick=\"editincidantdata('" + user_details.getSr_no() + "','"
								+ user_details.getAssigned_to() + "', '" + user_details.getTime() + "', '"
								+ user_details.getStatus() + "' ,'" + user_details.getProblem_name() + "' ,'"
								+ user_details.getTask_name() + "' )\">" + "</i>");
				array.put(obj);

//				final_array.put(array);
				System.out.println("Arrrrayyuu " + array);
			}
		} catch (Exception e) {
			// TODO: handle exception
		}
		return array;
	}

	@Override
	public JSONArray getPieChartData(String session_username) {

//		JSONObject finaljsonobj = new JSONObject();
		JSONArray final_array = new JSONArray();
		// String query1 = name;
		System.out.println("@@@@@@@adasda ");

		String query1 = null;
		query1 = "SELECT status,count(status) FROM soar_playbook_task_assign_list WHERE Assigned_by='"
				+ session_username + "' GROUP BY status";

		List<Object[]> resultList = getSession().createSQLQuery(query1).list();
		for (Object[] result : resultList) {
			JSONObject obj = new JSONObject();
			if (result.length >= 2) {
				if (result[0] != null && !result[0].toString().isEmpty()) {
					obj.put("name", result[0]);
					obj.put("y", result[1]);
					System.out.println("Add  " + obj);
				} else {
					continue;
				}
			} else {
				System.out.println(" result elements " + Arrays.toString(result));
				continue;
			}
			final_array.put(obj);
		}

//		finaljsonobj.put("jsondata", final_array);
//		System.out.println("aduahdau " + final_array);

		return final_array;
	}
	@Override
	public JSONArray vulnerability() {
		System.out.println("++++++++++++Mitre_dbbb vulnerabilities++++++++++++");
		JSONArray array = null;

		try {
			array = new JSONArray();

			Query query = sessionFactory.getCurrentSession().createQuery("FROM VulnerabilityData");

			List<VulnerabilityData> dp = query.list();
			int srno = 1;
			JSONObject obj = null;
			for (VulnerabilityData user_details : dp) {
				System.out.println("Inn CurrentRequestStatus loop vu");
				obj = new JSONObject();

				obj.put("ID", srno);
				obj.put("getHost_Name", user_details.getIp_Address());
				obj.put("getLast_Update_Scan", user_details.getSeverity());
				obj.put("getStatus", user_details.getMaliciousCount());
				obj.put("getPort", user_details.getSuspiciousCount());
				obj.put("getVul_ID", user_details.getUndetectedCount());
				obj.put("getSeverity_V2", user_details.getHarmlessCount());
				obj.put("getSeverity_V3", user_details.getDescription());
				obj.put("getIp_Address", user_details.getIp_Address());

				array.put(obj);
				srno++;
//                            System.out.println("Mitre_vulnerabilities0012 " + array);
			}
		} catch (Exception e) {
			System.out.println("inn excep");
			e.printStackTrace();
			// TODO: handle exception
		}
//		System.out.println("vulnerabilities0012 dattaaa " + array);
		return array;
	}

	@Override
	public JSONArray getAssignstatus(String session_username) {
		System.out.println("Inside getAssignstatus: " + session_username);

		// Step 1: Query to fetch user type (Admin or User)
		String TypeQuery = "SELECT TYPE FROM login_scanplus WHERE USERNAME = :session_username";
		String TypeLogin = (String) getSession().createSQLQuery(TypeQuery)
				.setParameter("session_username", session_username).uniqueResult(); // Assuming TYPE is unique for
																					// USERNAME

		JSONArray final_array = new JSONArray();

		if (TypeLogin != null && TypeLogin.equalsIgnoreCase("user")) {
			// Query for User
			String query = "SELECT " + "    EnabledBy, " + "    PlaybookUser, " + "    (SELECT COUNT(*) "
					+ "     FROM createplaybook " + "     WHERE PlaybookStatus = 'enable' "
					+ "       AND EnabledBy = cp.EnabledBy) AS PlaybookEnableCount, " + "    (SELECT COUNT(*) "
					+ "     FROM createplaybook " + "     WHERE PlaybookStatus = 'disable' "
					+ "       AND EnabledBy = cp.EnabledBy) AS PlaybookDisableCount " + "FROM "
					+ "    createplaybook cp JOIN login_scanplus lsc ON cp.EnabledBy = lsc.USERNAME " + "WHERE "
					+ "    cp.EnabledBy = :session_username AND lsc.TYPE = 'User' " + "GROUP BY " + "    EnabledBy";

			List<Object[]> resultList = getSession().createSQLQuery(query)
					.setParameter("session_username", session_username).list();

			for (Object[] result : resultList) {
				if (result.length >= 4 && result[1] != null && !result[1].toString().isEmpty()) {
					JSONObject obj = new JSONObject();
					obj.put("enabledBy", result[0]);
					obj.put("PlaybookUser", result[1]);
					obj.put("enableCount", result[2]);
					obj.put("disableCount", result[3]);
					final_array.put(obj);
				}
			}

//			System.out.println("PlaybookEnableCount for User: " + final_array);

		} else if (TypeLogin != null && TypeLogin.equalsIgnoreCase("admin")) {
			// Query for Admin
			String query = "SELECT " + "    EnabledBy, PlaybookUser, " + "    (SELECT COUNT(*) "
					+ "     FROM createplaybook " + "     WHERE PlaybookStatus = 'enable' "
					+ "       AND EnabledBy = cp.EnabledBy) AS PlaybookEnableCount, " + "    (SELECT COUNT(*) "
					+ "     FROM createplaybook " + "     WHERE PlaybookStatus = 'disable' "
					+ "       AND EnabledBy = cp.EnabledBy) AS PlaybookDisableCount " + "FROM "
					+ "    createplaybook cp JOIN login_scanplus lsc ON cp.EnabledBy = lsc.USERNAME " + "WHERE "
					+ "    cp.EnabledBy != '' " + "GROUP BY " + "    EnabledBy";

			List<Object[]> resultList = getSession().createSQLQuery(query).list();

			for (Object[] result : resultList) {
				if (result.length >= 4 && result[1] != null && !result[1].toString().isEmpty()) {
					JSONObject obj = new JSONObject();
					obj.put("enabledBy", result[0]);
					obj.put("PlaybookUser", result[1]);
					obj.put("enableCount", result[2]);
					obj.put("disableCount", result[3]);
					final_array.put(obj);
				}
			}

//			System.out.println("PlaybookEnableCount for Admin: " + final_array);
		}

		return final_array;
	}

	@Override
	public String deleteassignedtask(String id) {
		System.out.println("id: " + id);
		String result = null;
		try {
			Session session = getSession();

			Query deletePlaybooktaskQuery = session
					.createSQLQuery("DELETE FROM soar_playbook_task_assign_list WHERE SR_NO = :SR_NO");
			deletePlaybooktaskQuery.setParameter("SR_NO", id);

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
	public String updatePlaybookNode(String SR_NO, String assign_to, String assign_date, String status,
			String playbook_type, String casename) {

		String result = null;
		System.out.println("");
		try {
			// Create update query
			Query qry = getSession().createQuery("UPDATE soar_playbook_task_assign_list SET Assigned_to=:assign_to, "
					+ "Time=:assign_date, status=:status, Problem_name=:playbook_type, case_name_data=:casename WHERE SR_NO='"
					+ SR_NO + "'");

			// Set parameters
			qry.setParameter("assign_to", assign_to);
			qry.setParameter("assign_date", assign_date);
			qry.setParameter("status", status);
			qry.setParameter("playbook_type", playbook_type);
			qry.setParameter("casename", casename);

//			OR qry.setParameter("SR_NO", SR_NO);

			// Execute update query
			int i = qry.executeUpdate();
			System.out.println("Number of rows updated: " + i);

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
	public JSONArray getPlaybookActiveGraph() {
//		System.out.println("insideeeeee");

		JSONArray final_array = new JSONArray();

		String query = "SELECT " + "    SUM(CASE WHEN PlaybookStatus = 'enable' THEN 1 ELSE 0 END) AS c, "
				+ "    COUNT(PlaybookName) AS Playbooks " + "FROM " + "    createplaybook";

		List<Object[]> resultList = getSession().createSQLQuery(query).list();

		for (Object[] result : resultList) {
			if (result.length >= 2) {
				JSONObject obj = new JSONObject();
				obj.put("PlaybookActive", result[0]);
				obj.put("Playbooks", result[1]);
				final_array.put(obj);
			}
		}

		System.out.println("PlaybookEnableCount " + final_array);
		return final_array;
	}

	@Override
	public JSONArray completeBar(String Status, String session_username) {
		System.out.println("insideeeeehie");

		JSONArray final_array = new JSONArray();

		String query = "SELECT SR_No , Problem_name , Assigned_by, Assigned_to, Task_name, TIME, status From soar_playbook_task_assign_list WHERE status = '"
				+ Status + "' AND Assigned_by ='" + session_username + "'";

		List<Object[]> resultList = getSession().createSQLQuery(query).list();

		for (Object[] result : resultList) {

			JSONObject obj = new JSONObject();
			obj.put("SR No", result[0] != null ? result[0] : "NA");
			obj.put("Problem name", result[1] != null ? result[1] : "NA");
			obj.put("Assigned by", result[2] != null ? result[2] : "NA");
			obj.put("Assigned to", result[3] != null ? result[3] : "NA");
			obj.put("Task name", result[4] != null ? result[4] : "NA");
			obj.put("Time", result[5] != null ? result[5] : "NA");
			obj.put("Status", result[6] != null ? result[6] : "NA");
			final_array.put(obj);
		}

//		System.out.println("PlaybookEnableCount " + final_array);
		return final_array;
	}

	@Override
	public JSONArray enableDisableDetails(String Status, String username) {

//		System.out.println(Status + " insideedfvceeehie   " + username);

		JSONArray final_array1 = new JSONArray();

		String query = "SELECT PlaybookId, PlaybookName, PlaybookUser, EnabledBy\r\n" + "FROM createplaybook\r\n"
				+ "WHERE EnabledBy  = '" + username + "' AND PlaybookStatus ='" + Status + "'";

		List<Object[]> resultList = getSession().createSQLQuery(query).list();

		for (Object[] result : resultList) {

			JSONObject obj = new JSONObject();
			obj.put("Playbook Id", result[0]);
			obj.put("Playbook Name", result[1]);
			obj.put("Playbook User", result[2]);
			obj.put("Enabled By", result[3]);

			final_array1.put(obj);

		}

//		System.out.println("PlaybookEnableCount " + final_array1);
		return final_array1;
	}

	@Override
	public JSONArray getInstanceCount() {
		JSONArray array = new JSONArray();
		List<IntegrationData> list = null;

		list = sessionFactory.getCurrentSession().createQuery("from IntegrationData where STATUS ='Active' ").list();

		JSONArray rowArray = null;

		for (IntegrationData info : list) {
			rowArray = new JSONArray();
			rowArray.put(info.getSR_NO());
			rowArray.put(info.getIntegration_name());

			array.put(rowArray);
		}

		return array;
	}

	public JSONArray notificationCount(String session_username) {
		JSONArray final_array = new JSONArray();

		List<Object> datalist = getSession().createSQLQuery(
				"SELECT COUNT(SR_NO) FROM soar_playbook_task_assign_list WHERE Assigned_to = :username AND STATUS = 'Pending'")
				.setParameter("username", session_username).list();

		JSONObject obj = new JSONObject();

		if (datalist.isEmpty() || datalist.get(0) == null) {
			obj.put("Count", 0);
		} else {
			Long count = ((Number) datalist.get(0)).longValue();
			obj.put("Count", count);
		}

		final_array.put(obj);

		System.out.println("Notification count data @@@@@@@@@@@@@@::" + final_array);

		return final_array;
	}

	@Override
	public JSONArray IPaddressTables(String ipadd) {
		// System.out.println("++++++++++++Mitre_vulnerabilities++++++++++++ "+ipadd);
		JSONArray array = null;

		try {
			array = new JSONArray();
			List<Mitre_vulnerabilities> datalist = getSession()
					.createQuery("FROM Mitre_vulnerabilities where ip_address = '" + ipadd + "'").list();

			JSONObject obj = null;
			for (Mitre_vulnerabilities user_details : datalist) {
				// System.out.println("Inn CurrentRequestStatus loop");
				obj = new JSONObject();

				obj.put("ID", user_details.getSr_no());
				obj.put("getHost_Name", user_details.getHost_Name());
				obj.put("getLast_Update_Scan", user_details.getLast_Update_Scan());
				obj.put("getStatus", user_details.getStatus());
				obj.put("getPort", user_details.getPort());
				obj.put("getVul_ID", user_details.getVul_ID());
				obj.put("getSeverity_V2", user_details.getSeverity_V2());
				obj.put("getSeverity_V3", user_details.getSeverity_V3());
				obj.put("getIp_Address", user_details.getIp_Address());

				array.put(obj);
				// System.out.println("@@@@Mitre_vulnerabilitidcdces0012llll " + array);
			}
		} catch (Exception e) {
			// TODO: handle exception
		}
//		System.out.println("Mitre_vulnerabilities0012 " + array);
		return array;
	}

	@Override
	public JSONArray severityTable(String sevid) {
		JSONArray array = new JSONArray();
		List<Mitre_vulnerabilities> dataList = null;

		// Checking severity level and fetching data accordingly
		if ("medium".equalsIgnoreCase(sevid)) {
			System.out.println("Fetching medium severity records");
			dataList = getSession().createQuery("FROM Mitre_vulnerabilities WHERE Severity_V2 = 'medium'").list();
		} else if ("high".equalsIgnoreCase(sevid)) {
			System.out.println("Fetching high severity records");
			dataList = getSession().createQuery("FROM Mitre_vulnerabilities WHERE Severity_V2 = 'high'").list();
		} else if ("critical".equalsIgnoreCase(sevid)) {
			System.out.println("Fetching critical severity records");
			dataList = getSession().createQuery("FROM Mitre_vulnerabilities WHERE Severity_V2 = 'critical'").list();
		} else {
			// Default case to handle low or any other unspecified severity
			System.out.println("Fetching low severity records (default case)");
			dataList = getSession().createQuery("FROM Mitre_vulnerabilities WHERE Severity_V2 = 'low'").list();
		}

		// Constructing the JSON Array from the fetched data
		JSONObject obj = null;
		for (Mitre_vulnerabilities user_details : dataList) {
			// System.out.println("Inn CurrentRequestStatus loop");
			obj = new JSONObject();

			obj.put("ID", user_details.getSr_no());
			obj.put("getHost_Name", user_details.getHost_Name());
			obj.put("getLast_Update_Scan", user_details.getLast_Update_Scan());
			obj.put("getStatus", user_details.getStatus());
			obj.put("getPort", user_details.getPort());
			obj.put("getVul_ID", user_details.getVul_ID());
			obj.put("getSeverity_V2", user_details.getSeverity_V2());
			obj.put("getSeverity_V3", user_details.getSeverity_V3());
			obj.put("getIp_Address", user_details.getIp_Address());

			array.put(obj);
			// System.out.println("@@@@Mitre_vulnerabilitidcdces0012llll " + array);
		}
		return array;
	}

	@Override
	public void save(Shift shift) {

		Session session = sessionFactory.getCurrentSession();
		session.saveOrUpdate(shift);

		System.out.println("Shift saved to database: " + shift.getEmployeeName());
	}

	@SuppressWarnings("unchecked")
	@Override
	public JSONArray getEmployeeShiftDetails() {
		System.out.println("Fetching distinct shifts based on employee name");

		JSONArray finalArray = new JSONArray();
		Session session = sessionFactory.getCurrentSession();

		Query<Shift> query = session.createQuery("FROM Shift", Shift.class);
		List<Shift> shiftList = query.getResultList();

		System.out.println("Total shifts fetched from DB: " + shiftList.size());

		Set<Shift> distinctShifts = new HashSet<>();

		for (Shift shift : shiftList) {
			if (shift.getEmployeeName() != null) {
				distinctShifts.add(shift);
			}
		}

		SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd");

		for (Shift shift : distinctShifts) {
			JSONObject obj = new JSONObject();

			obj.put("employeeName", shift.getEmployeeName());
			obj.put("shiftDate", shift.getShiftDate() != null ? sdf.format(shift.getShiftDate()) : "");
			obj.put("shiftType", shift.getShiftType());
			obj.put("shiftTime", shift.getShiftTime());
			obj.put("shiftStartTime", shift.getShiftStartTime());
			obj.put("shiftEndTime", shift.getShiftEndTime());

			finalArray.put(obj); // ✅ works with org.json.JSONArray

		}

//        System.out.println("Final JSON Array: " + finalArray.toJSONString());

		return finalArray;
	}

//	@Override
//	public JSONArray vulnerabilitytabledata() {
////		System.out.println("++++++++++++Mitre_dbbb vulnerabilities++++++++++++");
//		JSONArray array = null;
//
//		try {
//			array = new JSONArray();
//
//			Query query = sessionFactory.getCurrentSession().createQuery("FROM Cve_vulnerabilities");
//
//			List<Cve_vulnerabilities> dp = query.list();
//			int srno = 1;
//			JSONObject obj = null;
//			for (Cve_vulnerabilities user_details : dp) {
//				System.out.println("Inn CurrentRequestStatus loop vu");
//				obj = new JSONObject();
//
////				obj.put("ID", srno);
//				obj.put("getCveId", user_details.getCveId() != null ? user_details.getCveId() : "Null");
//				obj.put("getSeverity",
//						user_details.getSeverity() != null ? user_details.getSeverity() : "Null");
//				obj.put("getPublishedDate",
//						user_details.getPublishedDate() != null ? user_details.getPublishedDate() : "Null");
//				obj.put("getLastModified", user_details.getLastModified() != null ? user_details.getLastModified() : "Null");
//				obj.put("getBaseScore", user_details.getBaseScore() != null ? user_details.getBaseScore() : "Null");
//				obj.put("getVectorString",
//						user_details.getVectorString() != null ? user_details.getVectorString() : "Null");
//				obj.put("getCwe", user_details.getCwe() != null ? user_details.getCwe() : "Null");
////				obj.put("getReferenceLinks",
////						user_details.getReferenceLinks() != null ? user_details.getReferenceLinks() : "Null");
//
//				array.put(obj);
//				srno++;
////	      System.out.println("Mitre_vulnerabilities0012 " + array);
//			}
//		} catch (Exception e) {
//			System.out.println("inn excep");
//			e.printStackTrace();
//			// TODO: handle exception
//		}
//		System.out.println("vulnerabilities0012 dattaaa " + array);
//		return array;
//	}

	// cve_details table

	@Override
	public JSONArray vulnerabilitytabledata(int page) {
		JSONArray array = new JSONArray();
		int pageSize = 5000;
		System.out.println("cveeeeetableeeeeeeee");
		try {
			Session session = sessionFactory.getCurrentSession();
			Query query = session.createQuery("FROM Cve_vulnerabilities ORDER BY lastModified desc");

			// Pagination here:
			query.setFirstResult((page - 1) * pageSize);
			query.setMaxResults(pageSize);

			List<Cve_vulnerabilities> dp = query.list();

			for (Cve_vulnerabilities user_details : dp) {
				JSONObject obj = new JSONObject();
				obj.put("getCveId", user_details.getCveId() != null ? user_details.getCveId() : "NA");
				obj.put("getSeverity", user_details.getSeverity() != null ? user_details.getSeverity() : "NA");
				obj.put("getPublishedDate",
						user_details.getPublishedDate() != null ? user_details.getPublishedDate() : "NA");
				obj.put("getLastModified",
						user_details.getLastModified() != null ? user_details.getLastModified() : "NA");
				obj.put("getBaseScore", user_details.getBaseScore() != null ? user_details.getBaseScore() : "NA");
				obj.put("getCwe", user_details.getCwe() != null ? user_details.getCwe() : "NA");
				obj.put("getDescription", user_details.getDescription() != null ? user_details.getDescription() : "NA");
				obj.put("getReferenceLinks",
						user_details.getReferenceLinks() != null ? user_details.getReferenceLinks() : "NA");

//				obj.put("getAuthentication",
//						user_details.getAuthentication() != null ? user_details.getAuthentication() : "Null");
//				obj.put("getAccessVector",
//						user_details.getAccessVector() != null ? user_details.getAccessVector() : "Null");
//				obj.put("getAccessComplexity",
//						user_details.getAccessComplexity() != null ? user_details.getAccessComplexity() : "Null");
//				obj.put("getIntegrityImpact",
//						user_details.getIntegrityImpact() != null ? user_details.getIntegrityImpact() : "Null");
//				obj.put("getDescriptionEN",
//						user_details.getDescriptionEN() != null ? user_details.getDescriptionEN() : "Null");
//				obj.put("getConfidentialityImpact",
//						user_details.getConfidentialityImpact() != null ? user_details.getConfidentialityImpact()
//								: "Null");
//				obj.put("getAvailabilityImpact",
//						user_details.getAvailabilityImpact() != null ? user_details.getAvailabilityImpact() : "Null");

				array.put(obj);
				// System.out.println("araayyyyyyydaooo"+ array.toString());
			}
		} catch (Exception e) {
			e.printStackTrace();
		}
		return array;
	}

	@Override
	public JSONArray getosinttabledata(int page) {
		JSONArray array = new JSONArray();
		int pageSize = 5000;

		try {
			Session session = sessionFactory.getCurrentSession();
			Query query = session.createQuery("FROM Iocs ORDER BY createdAt DESC");

			query.setFirstResult((page - 1) * pageSize);
			query.setMaxResults(pageSize);

			List<Iocs> dp = query.list();
			for (Iocs ioc : dp) {
				JSONObject obj = new JSONObject();

				obj.put("getIocType", isEmpty(ioc.getIocType()) ? "NA" : ioc.getIocType());
				obj.put("getIocValue", isEmpty(ioc.getIocValue()) ? "NA" : ioc.getIocValue());
				obj.put("getThreatType", isEmpty(ioc.getThreatType()) ? "NA" : ioc.getThreatType());
				obj.put("getMalware", isEmpty(ioc.getMalware()) ? "NA" : ioc.getMalware());
				obj.put("getTags", isEmpty(ioc.getTags()) ? "NA" : ioc.getTags());
				obj.put("getReporter", isEmpty(ioc.getReporter()) ? "NA" : ioc.getReporter());
				obj.put("getReference", isEmpty(ioc.getReference()) ? "NA" : ioc.getReference());

				obj.put("getFirstSeen", ioc.getFirstSeenUtc() != null ? ioc.getFirstSeenUtc().toString() : "NA");
				obj.put("getLastSeen", ioc.getLastSeenUtc() != null ? ioc.getLastSeenUtc().toString() : "NA");
				obj.put("getCreatedAt", ioc.getCreatedAt() != null ? ioc.getCreatedAt().toString() : "NA");

				obj.put("getAnonymous", ioc.getAnonymous() != null ? ioc.getAnonymous() : "NA");
				obj.put("getConfidenceLevel", ioc.getConfidenceLevel() != null ? ioc.getConfidenceLevel() : "NA");

				array.put(obj);
			}
		} catch (Exception e) {
			e.printStackTrace();
		}

		return array;
	}

	private boolean isEmpty(String str) {
		return str == null || str.trim().isEmpty();
	}

	@Override
	public boolean existsByIocValue(String iocValue) {
		Session session = sessionFactory.getCurrentSession();
		Query<Long> query = session.createQuery("SELECT COUNT(*) FROM Iocs WHERE LOWER(iocValue) = :val", Long.class);
		query.setParameter("val", iocValue.toLowerCase());
		return query.uniqueResult() > 0;
	}

	@Override
	public void saveIoc(Iocs ioc) {
		Session session = sessionFactory.getCurrentSession();
		session.save(ioc);
	}

	@Override
	public Date getLatestCreatedAt() {

		try {
			Session session = sessionFactory.getCurrentSession();
			Query query = session.createQuery("SELECT MAX(createdAt) FROM Iocs");
			Object result = query.uniqueResult();

			if (result != null && result instanceof Date) {
				return (Date) result;
			} else {
				return null;
			}
		} catch (Exception e) {
			e.printStackTrace();
			return null;
		}
	}

	@Override
	public Date getLatestCreatedAtCVE() {
		try {
			Session session = sessionFactory.getCurrentSession();
			Query query = session.createQuery("SELECT MAX(lastModified) FROM CveDetails");
			Object result = query.uniqueResult();

			if (result != null && result instanceof Date) {
				return (Date) result;
			} else {
				return null;
			}
		} catch (Exception e) {
			e.printStackTrace();
			return null;
		}
	}

	@Override
	public void saveCve(CveDetails cve) {
		Session session = sessionFactory.getCurrentSession();
		session.save(cve);
	}

	@Override
	public void saveCve(Cve_vulnerabilities cve) {
		// TODO Auto-generated method stub
	}

//	@Override
//	public JSONArray getloginoditlist(String timerange, String formdate, String todate) {
//		JSONArray finalArray = new JSONArray();
//		Query query = null;
//
//		try {
//			System.out.println(timerange + " : formdate " + formdate + " :: todate " + todate);
//
//			// ✅ Query includes HOST_IP
//			query = getSession()
//					.createSQLQuery("SELECT `ACTION`, `ACTIVITY`, `CDATE`, `USERNAME`, `STATUS`, `IP`, `HOST_IP` "
//							+ "FROM siem_audit_login_user t1 " + "WHERE `STATUS` = 'Failed' " + "   OR NOT EXISTS ( "
//							+ "       SELECT 1 FROM siem_audit_login_user t2 "
//							+ "       WHERE t2.`USERNAME` = t1.`USERNAME` " + "         AND t2.`CDATE` = t1.`CDATE` "
//							+ "         AND t2.`STATUS` = 'Failed' " + "   ) "
//							+ "ORDER BY STR_TO_DATE(`CDATE`, '%Y-%m-%d %H:%i:%s') DESC");
//
//			List<Object[]> dataList = query.list();
//			int sr = 0;
//
//			for (Object[] newObj : dataList) {
//				sr++;
//				JSONObject tempObj = new JSONObject();
//
//				if (newObj.length >= 7) { // now includes HOST_IP
//					tempObj.put("Action", newObj[0] != null ? newObj[0].toString() : "NA");
//					tempObj.put("Activity", newObj[1] != null ? newObj[1].toString() : "NA");
//					tempObj.put("DateTime", newObj[2] != null ? newObj[2].toString() : "NA");
//					tempObj.put("Username", newObj[3] != null ? newObj[3].toString() : "NA");
//
//					// ✅ Status with color highlighting
//					String statusStr = (newObj[4] != null) ? newObj[4].toString().toLowerCase() : "na";
//					String statusColor = "white";
//
//					if (statusStr.contains("success")) {
//						statusColor = "green";
//					} else if (statusStr.contains("fail") || statusStr.contains("error")) {
//						statusColor = "red";
//					} else if (statusStr.contains("pending") || statusStr.contains("inprocess")) {
//						statusColor = "orange";
//					}
//
//					String statusText = newObj[4] != null ? newObj[4].toString() : "NA";
//					tempObj.put("Status", "<span style='color:" + statusColor + "'>" + statusText + "</span>");
//
//					tempObj.put("IP", newObj[5] != null ? newObj[5].toString() : "NA");
//					tempObj.put("Logger_Ip", newObj[6] != null ? newObj[6].toString() : "NA"); // ✅ Added here
//				}
//
//				finalArray.put(tempObj);
//			}
//
//			System.out.println("Final Login Audit JSON Array: " + finalArray);
//
//		} catch (Exception e) {
//			e.printStackTrace();
//		}
//
//		return finalArray;
//	}
//	@Override
//	public JSONArray getloginoditlist(String timerange, String formdate, String todate) {
//	    JSONArray finalArray = new JSONArray();
//	    Query query = null;
//	    try {
//	        System.out.println(timerange + " : formdate " + formdate + " :: todate " + todate);
//	        // ✅ Query includes HOST_IP
//	        query = getSession()
//	                .createSQLQuery("SELECT ACTION, ACTIVITY, CDATE, USERNAME, STATUS, IP, HOST_IP "
//	                        + "FROM siem_audit_login_user t1 " 
//	                        + "WHERE STATUS = 'Failed' " 
//	                        + " OR NOT EXISTS ( "
//	                        + " SELECT 1 FROM siem_audit_login_user t2 "
//	                        + " WHERE t2.USERNAME = t1.USERNAME " 
//	                        + " AND t2.CDATE = t1.CDATE "
//	                        + " AND t2.STATUS = 'Failed' " 
//	                        + " ) "
//	                        + "ORDER BY STR_TO_DATE(CDATE, '%Y-%m-%d %H:%i:%s') ASC");
//	        
//	        List<Object[]> dataList = query.list();
//	        int sr = 0;
//	        
//	        for (Object[] newObj : dataList) {
//	            sr++;
//	            JSONObject tempObj = new JSONObject();
//	            
//	            if (newObj.length >= 7) { // now includes HOST_IP
//	                tempObj.put("Action", newObj[0] != null ? newObj[0].toString() : "NA");
//	                tempObj.put("Activity", newObj[1] != null ? newObj[1].toString() : "NA");
//	                tempObj.put("DateTime", newObj[2] != null ? newObj[2].toString() : "NA");
//	                tempObj.put("Username", newObj[3] != null ? newObj[3].toString() : "NA");
//	                
//	                // ✅ Status with color highlighting
//	                String statusStr = (newObj[4] != null) ? newObj[4].toString().toLowerCase() : "na";
//	                String statusColor = "white";
//	                if (statusStr.contains("success")) {
//	                    statusColor = "green";
//	                } else if (statusStr.contains("fail") || statusStr.contains("error")) {
//	                    statusColor = "red";
//	                } else if (statusStr.contains("pending") || statusStr.contains("inprocess")) {
//	                    statusColor = "orange";
//	                }
//	                String statusText = newObj[4] != null ? newObj[4].toString() : "NA";
//	                tempObj.put("Status", "<span style='color:" + statusColor + "'>" + statusText + "</span>");
//	                
//	                // ✅ Normalize IP addresses
//	                String ip = newObj[5] != null ? normalizeIP(newObj[5].toString()) : "NA";
//	                String hostIp = newObj[6] != null ? normalizeIP(newObj[6].toString()) : "NA";
//	                
//	                tempObj.put("IP", ip);
//	                tempObj.put("Logger_Ip", hostIp); // ✅ Added here
//	            }
//	            finalArray.put(tempObj);
//	        }
//	        System.out.println("Final Login Audit JSON Array: " + finalArray);
//	        
//	    } catch (Exception e) {
//	        e.printStackTrace();
//	    }
//	    return finalArray;
//	}
//	// ✅ Helper method to normalize IP addresses
//	private String normalizeIP(String ipAddress) {
//	    if (ipAddress == null || ipAddress.trim().isEmpty() || "NA".equalsIgnoreCase(ipAddress)) {
//	        return "NA";
//	    }
//	    
//	    ipAddress = ipAddress.trim();
//	    
//	    // Check for the specific pattern 0.0.0.0.0.0.0.1
//	    if ("0.0.0.0.0.0.0.1".equals(ipAddress) || "::0.0.0.1".equals(ipAddress)) {
//	        return "127.0.0.1";
//	    }
//	    
//	    // Additional normalization cases can be added here
//	    if ("0:0:0:0:0:0:0:1".equals(ipAddress) || "::1".equals(ipAddress)) {
//	        return "127.0.0.1";
//	    }
//	    
//	    // Remove any leading zeros from IPv4 octets if needed
//	    if (ipAddress.matches("^(\\d+\\.){3}\\d+$")) {
//	        String[] octets = ipAddress.split("\\.");
//	        StringBuilder normalized = new StringBuilder();
//	        for (int i = 0; i < octets.length; i++) {
//	            try {
//	                normalized.append(Integer.parseInt(octets[i]));
//	                if (i < octets.length - 1) {
//	                    normalized.append(".");
//	                }
//	            } catch (NumberFormatException e) {
//	                return ipAddress; // Return original if parsing fails
//	            }
//	        }
//	        return normalized.toString();
//	    }
//	    
//	    return ipAddress;
//	}
	
	@Override
	public JSONArray getloginoditlist(String timerange, String formdate, String todate) {
	    JSONArray finalArray = new JSONArray();
	    Query query = null;
	    try {
	        System.out.println(timerange + " : formdate " + formdate + " :: todate " + todate);
	        
	        // ✅ Modified query to check for logout events specifically
	        query = getSession()
	                .createSQLQuery("SELECT ACTION, ACTIVITY, CDATE, USERNAME, STATUS, IP, HOST_IP "
	                        + "FROM siem_audit_login_user t1 " 
	                        + "WHERE (STATUS = 'Failed' " 
	                        + " OR NOT EXISTS ( "
	                        + " SELECT 1 FROM siem_audit_login_user t2 "
	                        + " WHERE t2.USERNAME = t1.USERNAME " 
	                        + " AND t2.CDATE = t1.CDATE "
	                        + " AND t2.STATUS = 'Failed' " 
	                        + " )) "
	                        + " AND (ACTION LIKE '%logout%' OR ACTION LIKE '%login%' OR ACTION IS NOT NULL) "
	                        + "ORDER BY STR_TO_DATE(CDATE, '%Y-%m-%d %H:%i:%s') DESC");
	        
	        List<Object[]> dataList = query.list();
	        System.out.println("Total records fetched: " + dataList.size());
	        
	        int sr = 0;
	        
	        for (Object[] newObj : dataList) {
	            sr++;
	            JSONObject tempObj = new JSONObject();
	            
	            // Debug output for each record
	            System.out.println("Processing record " + sr + ":");
	            for (int i = 0; i < newObj.length; i++) {
	                System.out.println("  Field[" + i + "]: " + 
	                    (newObj[i] != null ? "'" + newObj[i].toString() + "'" : "NULL"));
	            }
	            
	            if (newObj.length >= 7) { // now includes HOST_IP
	                tempObj.put("Action", newObj[0] != null ? newObj[0].toString().trim() : "NA");
	                tempObj.put("Activity", newObj[1] != null ? newObj[1].toString().trim() : "NA");
	                tempObj.put("DateTime", newObj[2] != null ? newObj[2].toString().trim() : "NA");
	                tempObj.put("Username", newObj[3] != null ? newObj[3].toString().trim() : "NA");
	                
	                // ✅ Status with color highlighting
	                String statusStr = (newObj[4] != null) ? newObj[4].toString().toLowerCase().trim() : "na";
	                String statusColor = "white";
	                if (statusStr.contains("success")) {
	                    statusColor = "green";
	                } else if (statusStr.contains("fail") || statusStr.contains("error")) {
	                    statusColor = "red";
	                } else if (statusStr.contains("pending") || statusStr.contains("inprocess")) {
	                    statusColor = "orange";
	                }
	                String statusText = newObj[4] != null ? newObj[4].toString().trim() : "NA";
	                tempObj.put("Status", "<span style='color:" + statusColor + "'>" + statusText + "</span>");
	                
	                // ✅ Enhanced IP handling with better null/empty checks
	                String ip = "NA";
	                String hostIp = "NA";
	                
	                if (newObj[5] != null) {
	                    String ipValue = newObj[5].toString().trim();
	                    if (!ipValue.isEmpty() && !ipValue.equalsIgnoreCase("null")) {
	                        ip = normalizeIP(ipValue);
	                    }
	                }
	                
	                if (newObj[6] != null) {
	                    String hostIpValue = newObj[6].toString().trim();
	                    if (!hostIpValue.isEmpty() && !hostIpValue.equalsIgnoreCase("null")) {
	                        hostIp = normalizeIP(hostIpValue);
	                    } else {
	                        // If HOST_IP is empty, try to get it from IP field for logout events
	                        String action = newObj[0] != null ? newObj[0].toString().toLowerCase() : "";
	                        if (action.contains("logout") && !ip.equals("NA")) {
	                            hostIp = ip;
	                        }
	                    }
	                } else {
	                    // If HOST_IP is null, try to get it from IP field for logout events
	                    String action = newObj[0] != null ? newObj[0].toString().toLowerCase() : "";
	                    if (action.contains("logout") && !ip.equals("NA")) {
	                        hostIp = ip;
	                    }
	                }
	                
	                tempObj.put("IP", ip);
	                tempObj.put("Logger_Ip", hostIp);
	                
	                // Debug the IP fields
	                System.out.println("  Processed IP: " + ip + ", Logger_Ip: " + hostIp);
	            }
	            finalArray.put(tempObj);
	        }
	        System.out.println("Final Login Audit JSON Array size: " + finalArray.length());
	        
	    } catch (Exception e) {
	        e.printStackTrace();
	    }
	    return finalArray;
	}

	// ✅ Enhanced Helper method to normalize IP addresses
	private String normalizeIP(String ipAddress) {
	    if (ipAddress == null) {
	        return "NA";
	    }
	    
	    ipAddress = ipAddress.trim();
	    
	    // Check for empty string or "null" string
	    if (ipAddress.isEmpty() || "null".equalsIgnoreCase(ipAddress)) {
	        return "NA";
	    }
	    
	    // Check for the specific pattern 0.0.0.0.0.0.0.1
	    if ("0.0.0.0.0.0.0.1".equals(ipAddress) || "::0.0.0.1".equals(ipAddress)) {
	        return "127.0.0.1";
	    }
	    
	    // Additional normalization cases can be added here
	    if ("0:0:0:0:0:0:0:1".equals(ipAddress) || "::1".equals(ipAddress)) {
	        return "127.0.0.1";
	    }
	    
	    // Handle common localhost variations
	    if ("localhost".equalsIgnoreCase(ipAddress) || 
	        "local".equalsIgnoreCase(ipAddress) ||
	        "127.0.0.1".equals(ipAddress)) {
	        return "127.0.0.1";
	    }
	    
	    // Check for 0.0.0.0 (all interfaces)
	    if ("0.0.0.0".equals(ipAddress)) {
	        return "0.0.0.0";
	    }
	    
	    // Remove any leading zeros from IPv4 octets if needed
	    if (ipAddress.matches("^(\\d+\\.){3}\\d+$")) {
	        String[] octets = ipAddress.split("\\.");
	        // Validate octet ranges
	        if (octets.length == 4) {
	            StringBuilder normalized = new StringBuilder();
	            for (int i = 0; i < octets.length; i++) {
	                try {
	                    int octet = Integer.parseInt(octets[i]);
	                    if (octet < 0 || octet > 255) {
	                        return ipAddress; // Invalid octet, return original
	                    }
	                    normalized.append(octet);
	                    if (i < octets.length - 1) {
	                        normalized.append(".");
	                    }
	                } catch (NumberFormatException e) {
	                    return ipAddress; // Return original if parsing fails
	                }
	            }
	            return normalized.toString();
	        }
	    }
	    
	    // Check if it's a valid IP format, if not return as-is
	    return ipAddress;
	}
	
	
	// Periodic_reports
	@Override
	public String saveOrUpdatePeriodicReport(String reportName, String reportType, String scheduleTime,   String scheduleDays, 
	                                         String recipientName, String recipientEmail) {
	    try {
	        Session session = sessionFactory.getCurrentSession();
	        
	        // ✅ BACKEND SAFETY VALIDATION (ADD HERE)
	        if (!"weekly".equalsIgnoreCase(reportType)) {
	            scheduleDays = null;
	        }


	        // Check if this email already exists
	        Query query = session.createQuery("FROM Periodic_reports WHERE recipientEmail = :email");
	        query.setParameter("email", recipientEmail);
	        Periodic_reports existing = (Periodic_reports) query.uniqueResult();
	        if (existing != null) {
	            existing.setReportName(reportName);
	            existing.setReportType(reportType);
	            existing.setScheduleTime(scheduleTime);
	            existing.setScheduleDays(scheduleDays); 
	            existing.setRecipientName(recipientName);
	            existing.setStatus("Active");
	            existing.setUpdatedAt(LocalDateTime.now());

	            session.update(existing);
	            return "updated";

	        } else {
	        	Periodic_reports report = new Periodic_reports();
	            report.setReportName(reportName);
	            report.setReportType(reportType);
	            report.setScheduleTime(scheduleTime);
	            report.setScheduleDays(scheduleDays);
	            report.setRecipientName(recipientName);
	            report.setRecipientEmail(recipientEmail);
	            report.setStatus("Active");
	            report.setCreatedAt(LocalDateTime.now());
	            report.setUpdatedAt(LocalDateTime.now());

	            session.save(report);
	            return "inserted";
	        }


	    } catch (Exception e) {
	        e.printStackTrace();
	        return "error";
	    }
	}
	
	
//
//		@Override
//		public void saveCve(Cve_vulnerabilities cve) {
//			// TODO Auto-generated method stub
//			
//		}

	// periodic reporting
	@Override
	public JSONArray getPeriodicReports() {

	    Session session = sessionFactory.getCurrentSession();
	    Query query = session.createQuery("FROM Periodic_reports ORDER BY id DESC");

	    List<Periodic_reports> list = query.list();

	    JSONArray jsonArray = new JSONArray();

	    for (Periodic_reports r : list) {

	        JSONObject obj = new JSONObject();
	        obj.put("id", r.getId());
	        obj.put("reportName", r.getReportName());
	        obj.put("reportType", r.getReportType());
	        obj.put("scheduleTime", r.getScheduleTime());
	        if (r.getScheduleDays() == null) {
	            obj.put("scheduleDays", JSONObject.NULL);
	        } else {
	            obj.put("scheduleDays", r.getScheduleDays());
	        }
	        obj.put("recipientEmail", r.getRecipientEmail());
	        obj.put("recipientName", r.getRecipientName());
	        obj.put("status", r.getStatus());
	        obj.put("createdAt", r.getCreatedAt());
	        obj.put("updatedAt", r.getUpdatedAt());

	        jsonArray.put(obj);
	    }

	    return jsonArray;
	}

	public String deleteReport(int id) {
		try {
			String hql = "DELETE FROM Periodic_reports WHERE id = :id";
			int result = sessionFactory.getCurrentSession().createQuery(hql).setParameter("id", id).executeUpdate();
			System.out.println("delete in the Periodic pageee" + result);
			if (result > 0) {
				return "deleted";
			} else {
				return "not_found";
			}

		} catch (Exception e) {
			e.printStackTrace();
			return "error";
		}
	}

	@Override
	public JSONArray getPeriodicReportById(String id) {

	    JSONArray jsonArray = new JSONArray();

	    try {
	        Session session = sessionFactory.getCurrentSession();
	        Query query = session.createQuery("FROM Periodic_reports WHERE id = :id");
	        query.setParameter("id", Integer.parseInt(id));

	        Periodic_reports report = (Periodic_reports) query.uniqueResult();
	        System.out.println("daoimplllllllllll periodic: " + report);
	        if (report != null) {
	            JSONObject obj = new JSONObject();

	            obj.put("id", report.getId());
	            obj.put("reportName", report.getReportName());
	            obj.put("reportType", report.getReportType());
	            obj.put("scheduleTime", report.getScheduleTime());
	            obj.put("scheduleDays", report.getScheduleDays()); // ⭐ ADD
	            obj.put("recipientName", report.getRecipientName());
	            obj.put("recipientEmail", report.getRecipientEmail());
	            obj.put("status", report.getStatus());
	            obj.put("createdAt", report.getCreatedAt());
	            obj.put("updatedAt", report.getUpdatedAt());

	            jsonArray.put(obj);
	        }

	    } catch (Exception e) {
	        e.printStackTrace();
	    }

	    return jsonArray;
	}

	@Override
	public boolean updateReportStatus(int reportId, String status) {
		try {
			Session session = sessionFactory.getCurrentSession();
			Query query = session.createQuery("UPDATE Periodic_reports SET status = :status WHERE id = :id");
			query.setParameter("status", status);
			query.setParameter("id", reportId);
			int result = query.executeUpdate();
			return result > 0;
		} catch (Exception e) {
			e.printStackTrace();
			return false;
		}
	}

	 @Override
	    public JSONArray getVTResponseByIP(String ipaddress) {
	        JSONArray jarray = new JSONArray();
	        try {
	            String sql = "SELECT VT_Responce FROM currentrequeststatus WHERE SUSPICIOUS=:ip";
	            Query query = getSession().createSQLQuery(sql);
	            query.setParameter("ip", ipaddress);
	            List<String> list = query.list();
	            if (!list.isEmpty() && list.get(0) != null) {
	                String jsonStr = list.get(0);
	                System.out.println("RAW JSON FROM DB >>>>" + jsonStr);
	                
	                // ---- FIX hidden characters ----
	                jsonStr = jsonStr.trim();
	                jsonStr = jsonStr.replace("\uFEFF", "");  // remove BOM
	                jsonStr = jsonStr.replaceAll("[\\p{C}]", ""); // remove non-printable chars
	                System.out.println("CLEANED JSON >>>>" + jsonStr);
	                
	                // Check if it's an object or array
	                if (jsonStr.startsWith("{")) {
	                    // It's a JSONObject, wrap it in an array
	                    JSONObject jobj = new JSONObject(jsonStr);
	                    jarray.put(jobj);
	                } else if (jsonStr.startsWith("[")) {
	                    // It's already a JSONArray
	                    jarray = new JSONArray(jsonStr);
	                }
	            } else {
	                JSONObject jobj = new JSONObject();
	                jobj.put("message", "No data found for this IP");
	                jarray.put(jobj);
	            }
	        } catch (Exception e) {
	            e.printStackTrace();
	        }
	        return jarray;
	    }
	 
	 
	 
	 
	 
	 @Override
		public void saveApi(ThreatApi api) {
		    sessionFactory.getCurrentSession().saveOrUpdate(api);
		}

		@Override
		public List<ThreatApi> getAllApis() {
		    return sessionFactory.getCurrentSession()
		            .createQuery("FROM ThreatApi", ThreatApi.class)
		            .getResultList();
		}

		@Override
		public ThreatApi getApiById(int id) {
		    return sessionFactory.getCurrentSession().get(ThreatApi.class, id);
		}

		@Override
		public void clearThreatData() {
		    sessionFactory.getCurrentSession()
		            .createQuery("DELETE FROM ThreatData")
		            .executeUpdate();
		}

		@Override
		@Transactional
		public void saveThreatData(List<ThreatData> list) {
		    Session session = sessionFactory.getCurrentSession();

		    List<String> existingIocs = session.createQuery(
		            "SELECT ioc FROM ThreatData", String.class).getResultList();

		    Set<String> existingIocSet = new HashSet<>(existingIocs);

		    for (int i = 0; i < list.size(); i++) {
		        ThreatData t = list.get(i);

		        if (!existingIocSet.contains(t.getIoc())) {
		            session.save(t);
		        }

		        if (i % 50 == 0) {
		            session.flush();
		            session.clear();
		        }
		    }
		}

		@Override
		public List<ThreatData> getThreatData() {
		    return sessionFactory.getCurrentSession()
		            .createQuery("FROM ThreatData", ThreatData.class)
		            .getResultList();
		}

		@Override
		public List<ThreatData> getThreatDataPage(int page, int size) {
		    int offset = (page - 1) * size;

		    return sessionFactory.getCurrentSession()
		            .createQuery("FROM ThreatData", ThreatData.class)
		            .setFirstResult(offset)
		            .setMaxResults(size)
		            .getResultList();
		}

		@Override
		public long getThreatDataCount() {
		    return sessionFactory.getCurrentSession()
		            .createQuery("SELECT COUNT(*) FROM ThreatData", Long.class)
		            .getSingleResult();
		}

		@Override
		public void clearNvdData() {
		    sessionFactory.getCurrentSession()
		            .createQuery("DELETE FROM NvdData")
		            .executeUpdate();
		}

		@Override
		@Transactional
		public void saveNvdData(List<NvdData> list) {
		    Session session = sessionFactory.getCurrentSession();

		    List<String> existingCveIds = session.createQuery(
		            "SELECT cveId FROM NvdData", String.class).getResultList();

		    Set<String> existingSet = new HashSet<>(existingCveIds);

		    for (int i = 0; i < list.size(); i++) {
		        NvdData data = list.get(i);

		        if (!existingSet.contains(data.getCveId())) {
		            session.save(data);
		            existingSet.add(data.getCveId());
		        } else {
		            NvdData existing = session.createQuery(
		                    "FROM NvdData WHERE cveId = :cveId", NvdData.class)
		                    .setParameter("cveId", data.getCveId())
		                    .uniqueResult();

		            if (existing != null) {
		                existing.setPublishedDate(data.getPublishedDate());
		                existing.setLastModified(data.getLastModified());
		                existing.setVulnStatus(data.getVulnStatus());
		                existing.setDescription(data.getDescription());
		                existing.setSeverity(data.getSeverity());
		                existing.setBaseScore(data.getBaseScore());
		                existing.setAccessVector(data.getAccessVector());
		                existing.setConfidentialityImpact(data.getConfidentialityImpact());
		                existing.setIntegrityImpact(data.getIntegrityImpact());
		                existing.setAvailabilityImpact(data.getAvailabilityImpact());
		                existing.setWeaknessCWE(data.getWeaknessCWE());
		                existing.setAffectedProducts(data.getAffectedProducts());
		                existing.setReferences(data.getReferences());
		                session.update(existing);
		            }
		        }

		        if (i % 50 == 0) {
		            session.flush();
		            session.clear();
		        }
		    }

		    session.flush();
		    session.clear();

		    System.out.println(" Saved/Updated NvdData Records: " + list.size());
		}

		@Override
		public List<NvdData> getNvdData() {
		    return sessionFactory.getCurrentSession()
		            .createQuery("FROM NvdData", NvdData.class)
		            .getResultList();
		}

		@Override
		public List<NvdData> getNvdDataPage(int page, int size) {
		    int offset = (page - 1) * size;

		    return sessionFactory.getCurrentSession()
		            .createQuery("FROM NvdData", NvdData.class)
		            .setFirstResult(offset)
		            .setMaxResults(size)
		            .getResultList();
		}

		@Override
		public long getNvdDataCount() {
		    return sessionFactory.getCurrentSession()
		            .createQuery("SELECT COUNT(*) FROM NvdData", Long.class)
		            .getSingleResult();
		}

		// ============================
		// FIXED TWO-TIER SEARCH METHODS - NO LIMITS ON LOCAL SEARCH
		// ============================

		/**
		 * FIXED: Search ALL ThreatFox records (no pagination limit)
		 * Comprehensive search across all relevant fields
		 */
		@Override
		public List<ThreatData> searchThreatFoxByIOC(String query) {
		    try {
		        Session session = sessionFactory.getCurrentSession();
		        String searchPattern = "%" + query.trim().toLowerCase() + "%";
		        String exactQuery = query.trim().toLowerCase();
		        
		        System.out.println(" Searching ALL ThreatFox records for: " + query);
		        
		        // FIXED: Removed .setMaxResults() to search ALL records
		        List<ThreatData> results = session.createQuery(
		            "FROM ThreatData WHERE " +
		            "LOWER(ioc) LIKE :pattern OR " +
		            "LOWER(ioc) = :exact OR " +
		            "LOWER(malware) LIKE :pattern OR " +
		            "LOWER(malwarePrintable) LIKE :pattern OR " +
		            "LOWER(threatType) LIKE :pattern OR " +
		            "LOWER(threatTypeDesc) LIKE :pattern OR " +
		            "LOWER(iocType) LIKE :pattern OR " +
		            "LOWER(iocTypeDesc) LIKE :pattern OR " +
		            "LOWER(reporter) LIKE :pattern OR " +
		            "LOWER(tags) LIKE :pattern OR " +
		            "LOWER(reference) LIKE :pattern", 
		            ThreatData.class)
		            .setParameter("pattern", searchPattern)
		            .setParameter("exact", exactQuery)
		            // REMOVED: .setMaxResults(200) - Now searches ALL records
		            .getResultList();
		        
		        System.out.println(" Found " + results.size() + " results in ALL ThreatFox records");
		        return results;
		            
		    } catch (Exception e) {
		        System.err.println(" Error searching ThreatFox: " + e.getMessage());
		        e.printStackTrace();
		        return Collections.emptyList();
		    }
		}

		@Override
		public List<NvdData> searchNvdByQuery(String query) {
		    try {
		        Session session = sessionFactory.getCurrentSession();
		        String searchPattern = "%" + query.trim().toUpperCase() + "%";
		        String exactQuery = query.trim().toUpperCase();
		        
		        System.out.println(" Searching ALL NVD records for: " + query);
		        
		        
		        List<NvdData> results = session.createQuery(
		            "FROM NvdData WHERE " +
		            "UPPER(cveId) LIKE :pattern OR " +
		            "UPPER(cveId) = :exact OR " +
		            "UPPER(description) LIKE :pattern OR " +
		            "UPPER(severity) LIKE :pattern OR " +
		            "UPPER(affectedProducts) LIKE :pattern OR " +
		            "UPPER(weaknessCWE) LIKE :pattern", 
		            NvdData.class)
		            .setParameter("pattern", searchPattern)
		            .setParameter("exact", exactQuery)
		           
		            .getResultList();
		        
		        System.out.println(" Found " + results.size() + " results in ALL NVD records");
		        return results;
		            
		    } catch (Exception e) {
		        System.err.println(" Error searching NVD: " + e.getMessage());
		        e.printStackTrace();
		        return Collections.emptyList();
		    }
		}


		@Override
		public List<ThreatData> searchThreatFoxByIocType(String iocType, String query) {
		    try {
		        Session session = sessionFactory.getCurrentSession();
		        String searchPattern = "%" + query.trim() + "%";
		        
		        return session.createQuery(
		            "FROM ThreatData WHERE " +
		            "LOWER(iocType) = LOWER(:iocType) AND " +
		            "LOWER(ioc) LIKE LOWER(:query)", 
		            ThreatData.class)
		            .setParameter("iocType", iocType)
		            .setParameter("query", searchPattern)
		            .getResultList();
		            
		    } catch (Exception e) {
		        System.err.println(" Error searching by IOC type: " + e.getMessage());
		        return Collections.emptyList();
		    }
		}


		@Override
		public List<NvdData> searchNvdByCveId(String cveId) {
		    try {
		        Session session = sessionFactory.getCurrentSession();
		        String searchPattern = "%" + cveId.trim().toUpperCase() + "%";
		        
		        return session.createQuery(
		            "FROM NvdData WHERE UPPER(cveId) LIKE :cveId", 
		            NvdData.class)
		            .setParameter("cveId", searchPattern)
		            .getResultList();
		            
		    } catch (Exception e) {
		        System.err.println(" Error searching by CVE ID: " + e.getMessage());
		        return Collections.emptyList();
		    }
		}

		
		@Override
		public List<NvdData> searchNvdBySeverity(String severity) {
		    try {
		        Session session = sessionFactory.getCurrentSession();
		        
		        return session.createQuery(
		            "FROM NvdData WHERE UPPER(severity) = UPPER(:severity)", 
		            NvdData.class)
		            .setParameter("severity", severity.trim())
		            .getResultList();
		            
		    } catch (Exception e) {
		        System.err.println(" Error searching by severity: " + e.getMessage());
		        return Collections.emptyList();
		    }
		}
	 
	  //System Monitor
	    @Override
	    public JSONArray getSystemHealth() {

	        JSONArray mainArray = new JSONArray();
	        JSONObject tableObject = new JSONObject();
	        JSONArray rowsArray = new JSONArray();

	        try {

	            // -----------------------------
	            // Fetch LIVE values
	            // -----------------------------
	            double cpu = SystemHealthMonitor.getOverallCpu();
	            double ram = SystemHealthMonitor.getUsedMemoryPercent();
	            String uptime = SystemHealthMonitor.getSystemUptimeFixed();
	            SystemHealthMonitor.InternetStatus net = SystemHealthMonitor.checkInternetConnection();
	            Map<String, SystemHealthMonitor.DiskInfo> disks = SystemHealthMonitor.getDiskInfo();

	            // -----------------------------
	            // Determine System Status live
	            // -----------------------------
	            String systemStatus = "UP";

	            if ("DISCONNECTED".equals(net.status)) {
	                systemStatus = "DOWN";
	            }
	            if (cpu >= 90 || ram >= 90) {
	                systemStatus = "DOWN";
	            }

	            // Build warnings live

	            JSONArray warnings = SystemHealthMonitor.collectWarnings(cpu, ram, disks, net);

	            // -----------------------------
	            // Build JSON row
	            // -----------------------------
	            JSONObject jsonRow = new JSONObject();
	            jsonRow.put("system_status", systemStatus);
	            jsonRow.put("uptime", uptime);
	            jsonRow.put("internet_status", net.status);
	            jsonRow.put("warnings", warnings.toString());  // store as string array

	            // Add row
	            rowsArray.put(jsonRow);

	            // Wrap formatting (same as DB format)
	            tableObject.put("table", "system_health_live");
	            tableObject.put("rows", rowsArray);
	            mainArray.put(tableObject);

	        } catch (Exception e) {
	            e.printStackTrace();
	        }

	        return mainArray;
	    }


	    @Override
	    public JSONArray getSystemHealthdisk() {

	        JSONArray mainArray = new JSONArray();
	        JSONObject tableObj = new JSONObject();
	        JSONArray rowsArray = new JSONArray();

	        try {

	            // 🔥 FETCH LIVE DISK INFO
	            Map<String, SystemHealthMonitor.DiskInfo> disks = SystemHealthMonitor.getDiskInfo();

	            // Convert to same string used by Dashboard originally
	            String diskText = SystemHealthMonitor.convertDiskToText(disks);

	            // Build live JSON row
	            JSONObject obj = new JSONObject();
	            obj.put("disk_usage", diskText);

	            // If you want CPU/RAM also here (optional)
	            double cpu = SystemHealthMonitor.getOverallCpu();
	            double ram = SystemHealthMonitor.getUsedMemoryPercent();
	            obj.put("cpu_usage", cpu);
	            obj.put("ram_usage", ram);

	            // Add row
	            rowsArray.put(obj);

	            // Wrap in your table structure
	            tableObj.put("table", "system_health_live_disk");
	            tableObj.put("rows", rowsArray);

	            mainArray.put(tableObj);

	        } catch (Exception e) {
	            e.printStackTrace();
	        }

	        return mainArray;
	    }


	    @Override
	    public JSONArray getDefenderFirewallStatus() {

	        JSONArray mainArray = new JSONArray();
	        JSONObject tableObj = new JSONObject();
	        JSONArray rowsArray = new JSONArray();

	        try {

	            // 🔥 Fetch LIVE Defender status
	            SystemHealthMonitor.DefenderStatus def = SystemHealthMonitor.getDefenderStatus();

	            // 🔥 Fetch LIVE Firewall status
	            SystemHealthMonitor.FirewallStatus fw = SystemHealthMonitor.getFirewallStatus();

	            // Build JSON row
	            JSONObject obj = new JSONObject();
	            obj.put("defender_status", def.realTime);            // ENABLED / DISABLED
	            obj.put("firewall_domain", fw.domain);               // ENABLED / DISABLED
	            obj.put("firewall_private", fw.privateFw);
	            obj.put("firewall_public", fw.publicFw);
	            obj.put("firewall_overall", fw.overall);             // ENABLED / DISABLED
	            obj.put("firewall_service_status", fw.serviceStatus); // Running / Stopped

	            // Add row
	            rowsArray.put(obj);

	            // Wrap with same structure as DB version
	            tableObj.put("table", "system_health_live_def_fw");
	            tableObj.put("rows", rowsArray);

	            mainArray.put(tableObj);

	        } catch (Exception e) {
	            e.printStackTrace();
	        }

	        return mainArray;
	    }


	    @Override
	    public JSONArray getOSInfo() {

	        JSONArray mainArray = new JSONArray();
	        JSONObject tableObj = new JSONObject();
	        JSONArray rowsArray = new JSONArray();

	        try {
	            // Fetch live OS info
	            SystemHealthMonitor.OSInfo os = SystemHealthMonitor.getOSInfo();

	            // Build row object
	            JSONObject obj = new JSONObject();
	            obj.put("os_name", os.name);
	            obj.put("os_version", os.version);
	            obj.put("os_arch", os.arch);

	            // Add row
	            rowsArray.put(obj);

	            // Wrap with table structure (same as before)
	            tableObj.put("table", "system_health_live_os");
	            tableObj.put("rows", rowsArray);

	            mainArray.put(tableObj);

	        } catch (Exception e) {
	            e.printStackTrace();
	        }

	        return mainArray;
	    }

//MultiPart report
	    @Override
	    public List<Map<String, Object>> fetchReportData(String table, List<String> dbColumns) {

	        // Determine correct ORDER BY column
	        String orderColumn = "id";  // default for periodic_reports

	        if (table.equals("CurrentRequestStatus")) {
	            orderColumn = "SR_NO"; // Action & SLA report
	        }

	        String sql = "SELECT " + String.join(",", dbColumns) +
	                     " FROM " + table + " ORDER BY " + orderColumn + " DESC";

	        System.out.println("RUNNING SQL => " + sql);

	        Session session = sessionFactory.getCurrentSession();

	        Query query = session.createSQLQuery(sql);
	        query.setResultTransformer(AliasToEntityMapResultTransformer.INSTANCE);

	        return query.list();
	    }
	    
	    
	 // Method for user incidents pie chart data
	    public JSONArray getUserIncidentsPieData(String session_username) {
	        JSONArray array = new JSONArray();
	        try {
	            // Query for incidents assigned to current user
	            List<Object[]> results = getSession()
	                .createQuery("SELECT status, COUNT(*) FROM soar_playbook_task_assign_list " +
	                            "WHERE Assigned_to = :username GROUP BY status")
	                .setParameter("username", session_username)
	                .list();
	            
	            for (Object[] row : results) {
	                JSONObject obj = new JSONObject();
	                String status = (String) row[0];
	                Long count = (Long) row[1];
	                
	                if ("Completed".equalsIgnoreCase(status)) {
	                    obj.put("name", "Completed");
	                    obj.put("y", count);
	                } else if ("Pending".equalsIgnoreCase(status)) {
	                    obj.put("name", "Pending");
	                    obj.put("y", count);
	                } else {
	                    obj.put("name", "Other");
	                    obj.put("y", count);
	                }
	                array.put(obj);
	            }
	            
	            // If no results, return empty array
	            if (array.length() == 0) {
	                JSONObject completed = new JSONObject();
	                completed.put("name", "Completed");
	                completed.put("y", 0);
	                
	                JSONObject pending = new JSONObject();
	                pending.put("name", "Pending");
	                pending.put("y", 0);
	                
	                array.put(completed);
	                array.put(pending);
	            }
	            
	        } catch (Exception e) {
	            e.printStackTrace();
	        }
	        return array;
	    }

	    // Method for enable/disable pie chart data
	    public JSONArray getEnableDisablePieData(String session_username) {
	        JSONArray array = new JSONArray();
	        try {
	            // Assuming you have a table for playbook status
	            // Adjust the table/column names as per your schema
	            List<Object[]> results = getSession()
	                .createQuery("SELECT is_enabled, COUNT(*) FROM soar_playbooks " +
	                            "WHERE created_by = :username OR updated_by = :username " +
	                            "GROUP BY is_enabled")
	                .setParameter("username", session_username)
	                .list();
	            
	            int enabledCount = 0;
	            int disabledCount = 0;
	            
	            for (Object[] row : results) {
	                Boolean isEnabled = (Boolean) row[0];
	                Long count = (Long) row[1];
	                
	                if (Boolean.TRUE.equals(isEnabled)) {
	                    enabledCount = count.intValue();
	                } else {
	                    disabledCount = count.intValue();
	                }
	            }
	            
	            JSONObject enabled = new JSONObject();
	            enabled.put("name", "Enabled");
	            enabled.put("y", enabledCount);
	            
	            JSONObject disabled = new JSONObject();
	            disabled.put("name", "Disabled");
	            disabled.put("y", disabledCount);
	            
	            array.put(enabled);
	            array.put(disabled);
	            
	        } catch (Exception e) {
	            e.printStackTrace();
	            // Return default structure even on error
	            JSONObject enabled = new JSONObject();
	            enabled.put("name", "Enabled");
	            enabled.put("y", 0);
	            
	            JSONObject disabled = new JSONObject();
	            disabled.put("name", "Disabled");
	            disabled.put("y", 0);
	            
	            array.put(enabled);
	            array.put(disabled);
	        }
	        return array;
	    }
	 //SOC
		
		@Override
		@Transactional
		public void saveSOC(SocShift socShift) {
		    try {
		        Session session = getCurrentSession();
		        
		        // Set timestamps if not set
		        if (socShift.getCreatedDate() == null) {
		            socShift.setCreatedDate(new Date());
		        }
		        socShift.setUpdatedDate(new Date());
		        
		        // Use merge instead of saveOrUpdate for better handling
		        session.merge(socShift);
		        session.flush(); // Force immediate persistence
		        
		        System.out.println("Shift saved to database: " + socShift.getId());
		    } catch (Exception e) {
		        System.err.println("Error saving shift: " + e.getMessage());
		        e.printStackTrace();
		        throw new RuntimeException("Failed to save shift: " + e.getMessage(), e);
		    }
		}

		@Override
		@Transactional
		public boolean deleteShift(Long id) {
		    try {
		        System.out.println("=================================================");
		        System.out.println("DAO: Delete method called for ID: " + id);
		        System.out.println("=================================================");
		        
		        Session session = getCurrentSession();
		        
		        // Use HQL for reliable deletion
		        String hql = "DELETE FROM SocShift WHERE id = :id";
		        Query query = session.createQuery(hql);
		        query.setParameter("id", id);
		        
		        int result = query.executeUpdate();
		        session.flush();
		        
		        System.out.println("DAO: Delete executed - rows affected: " + result);
		        
		        if (result > 0) {
		            System.out.println("DAO: Shift deleted successfully");
		            return true;
		        } else {
		            System.out.println("DAO: No shift found with ID: " + id);
		            return false;
		        }
		    } catch (Exception e) {
		        System.err.println("DAO: Exception during delete - " + e.getMessage());
		        e.printStackTrace();
		        throw new RuntimeException("Error deleting shift from database: " + e.getMessage(), e);
		    }
		}

		@Override
		public List<SocShift> getAllShifts() {
		    try {
		        System.out.println("DAO: Getting all shifts from database");
		        String hql = "FROM SocShift ORDER BY shiftDate DESC, startTime ASC";
		        Query<SocShift> query = getCurrentSession().createQuery(hql, SocShift.class);
		        List<SocShift> shifts = query.getResultList();
		        System.out.println("DAO: Retrieved " + shifts.size() + " shifts from database");
		        return shifts;
		    } catch (Exception e) {
		        System.err.println("DAO: Error retrieving all shifts - " + e.getMessage());
		        e.printStackTrace();
		        throw new RuntimeException("Error retrieving all shifts from database: " + e.getMessage(), e);
		    }
		}

		@Override
		public SocShift getShiftById(Long id) {
		    try {
		        System.out.println("DAO: Getting shift by ID: " + id);
		        SocShift shift = getCurrentSession().get(SocShift.class, id);
		        if (shift != null) {
		            System.out.println("DAO: Found shift with ID: " + id + ", Employee: " + shift.getEmployeeName());
		        } else {
		            System.out.println("DAO: No shift found with ID: " + id);
		        }
		        return shift;
		    } catch (Exception e) {
		        System.err.println("DAO: Error retrieving shift by ID - " + e.getMessage());
		        e.printStackTrace();
		        throw new RuntimeException("Error retrieving shift by ID from database: " + e.getMessage(), e);
		    }
		}

		@Override
		@Transactional
		public SocShift saveShift(SocShift shift) {
		    try {
		        System.out.println("DAO: Saving shift for employee: " + shift.getEmployeeName());
		        
		        if (shift.getCreatedDate() == null) {
		            shift.setCreatedDate(new Date());
		        }
		        shift.setUpdatedDate(new Date());
		        
		        getCurrentSession().save(shift);
		        getCurrentSession().flush();
		        
		        System.out.println("DAO: Shift saved successfully with ID: " + shift.getId());
		        return shift;
		    } catch (Exception e) {
		        System.err.println("DAO: Error saving shift - " + e.getMessage());
		        e.printStackTrace();
		        throw new RuntimeException("Error saving shift to database: " + e.getMessage(), e);
		    }
		}

		@Override
		@Transactional
		public SocShift updateShift(SocShift shift) {
		    try {
		        System.out.println("DAO: Updating shift with ID: " + shift.getId());
		        
		        shift.setUpdatedDate(new Date());
		        
		        getCurrentSession().update(shift);
		        getCurrentSession().flush();
		        
		        System.out.println("DAO: Shift updated successfully");
		        return shift;
		    } catch (Exception e) {
		        System.err.println("DAO: Error updating shift - " + e.getMessage());
		        e.printStackTrace();
		        throw new RuntimeException("Error updating shift in database: " + e.getMessage(), e);
		    }
		}
		
		

	@Override
	public List<soar_playbook_task_assign_list> getAllTaskAssignments() {
	    try {
	        System.out.println("DAO: Getting all task assignments");
	        String hql = "FROM soar_playbook_task_assign_list ORDER BY sr_no DESC";
	        Query<soar_playbook_task_assign_list> query = getCurrentSession().createQuery(hql, soar_playbook_task_assign_list.class);
	        List<soar_playbook_task_assign_list> tasks = query.getResultList();
	        System.out.println("DAO: Retrieved " + tasks.size() + " task assignments");
	        return tasks;
	    } catch (Exception e) {
	        System.err.println("DAO: Error retrieving task assignments - " + e.getMessage());
	        e.printStackTrace();
	        throw new RuntimeException("Error retrieving task assignments: " + e.getMessage(), e);
	    }
	}

	@Override
	public List<soar_playbook_task_assign_list> getTasksByAnalyst(String analystName) {
	    try {
	        System.out.println("DAO: Getting tasks for analyst: " + analystName);
	        String hql = "FROM soar_playbook_task_assign_list WHERE Assigned_to = :analystName ORDER BY sr_no DESC";
	        Query<soar_playbook_task_assign_list> query = getCurrentSession().createQuery(hql, soar_playbook_task_assign_list.class);
	        query.setParameter("analystName", analystName);
	        List<soar_playbook_task_assign_list> tasks = query.getResultList();
	        System.out.println("DAO: Retrieved " + tasks.size() + " tasks for analyst");
	        return tasks;
	    } catch (Exception e) {
	        System.err.println("DAO: Error retrieving tasks for analyst - " + e.getMessage());
	        e.printStackTrace();
	        throw new RuntimeException("Error retrieving tasks for analyst: " + e.getMessage(), e);
	    }
	}

	@Override
	public List<SocShift> getShiftsByEmployee(String employeeName) {
	    try {
	        System.out.println("DAO: Getting shifts for employee: " + employeeName);
	        String hql = "FROM SocShift WHERE employeeName = :employeeName ORDER BY shiftDate DESC";
	        Query<SocShift> query = getCurrentSession().createQuery(hql, SocShift.class);
	        query.setParameter("employeeName", employeeName);
	        query.setMaxResults(1); // Get only the latest shift
	        List<SocShift> shifts = query.getResultList();
	        System.out.println("DAO: Retrieved " + shifts.size() + " shifts for employee");
	        return shifts;
	    } catch (Exception e) {
	        System.err.println("DAO: Error retrieving shifts for employee - " + e.getMessage());
	        e.printStackTrace();
	        throw new RuntimeException("Error retrieving shifts for employee: " + e.getMessage(), e);
	    }
	}
	
	  //new periodic report changes
	
	  @Override
	    public String updatePeriodicReport(
	            int id,
	            String reportName,
	            String reportType,
	            String scheduleTime,
	            String scheduleDays,
	            String recipientName,
	            String recipientEmail) {

	        try {
	            Session session = sessionFactory.getCurrentSession();

	            // 🚫 STEP 1: CHECK DUPLICATE EMAIL FIRST
	            Long count = (Long) session.createQuery(
	                "SELECT COUNT(*) FROM Periodic_reports " +
	                "WHERE recipientEmail = :email AND id != :id"
	            )
	            .setParameter("email", recipientEmail)
	            .setParameter("id", id)
	            .uniqueResult();

	            if (count != null && count > 0) {
	                return "email_exists"; // ⛔ EXIT IMMEDIATELY
	            }

	            //  STEP 2: ONLY UPDATE IF NO DUPLICATE
	            String hql = "UPDATE Periodic_reports SET " +
	                    "reportName = :reportName, " +
	                    "reportType = :reportType, " +
	                    "scheduleTime = :scheduleTime, " +
	                    "scheduleDays = :scheduleDays, " +
	                    "recipientName = :recipientName, " +
	                    "recipientEmail = :recipientEmail, " +
	                    "updatedAt = :updatedAt " +
	                    "WHERE id = :id";

	            int result = session.createQuery(hql)
	                    .setParameter("reportName", reportName)
	                    .setParameter("reportType", reportType)
	                    .setParameter("scheduleTime", scheduleTime)
	                    .setParameter("scheduleDays",
	                            (scheduleDays == null || scheduleDays.isEmpty()) ? null : scheduleDays)
	                    .setParameter("recipientName", recipientName)
	                    .setParameter("recipientEmail", recipientEmail)
	                    .setParameter("updatedAt", LocalDateTime.now())
	                    .setParameter("id", id)
	                    .executeUpdate();

	            return result > 0 ? "updated" : "error";

	        } catch (Exception e) {
	            e.printStackTrace();
	            return "error";
	        }
	    }
	
    @Override
    public String savePeriodicReport(
            String reportName,
            String reportType,
            String scheduleTime,
            String scheduleDays,
            String recipientName,
            String recipientEmail) {

        try {
            Session session = sessionFactory.getCurrentSession();

            // 🔍 CHECK EMAIL EXISTS
            Periodic_reports existing = findByEmail(recipientEmail);

            if (existing != null) {
                // ✅ EMAIL EXISTS → UPDATE EXISTING RECORD
                existing.setReportName(reportName);
                existing.setReportType(reportType);
                existing.setScheduleTime(scheduleTime);
                existing.setScheduleDays(
                    (scheduleDays == null || scheduleDays.isEmpty()) ? null : scheduleDays
                );
                existing.setRecipientName(recipientName);
                existing.setUpdatedAt(LocalDateTime.now());

                session.update(existing);

                return "updated"; // treat as update
            }

            // ✅ EMAIL NOT EXISTS → INSERT NEW
            Periodic_reports report = new Periodic_reports();
            report.setReportName(reportName);
            report.setReportType(reportType);
            report.setScheduleTime(scheduleTime);
            report.setScheduleDays(
                (scheduleDays == null || scheduleDays.isEmpty()) ? null : scheduleDays
            );
            report.setRecipientName(recipientName);
            report.setRecipientEmail(recipientEmail);
            report.setStatus("active");
            report.setCreatedAt(LocalDateTime.now());
            report.setUpdatedAt(LocalDateTime.now());

            session.save(report);

            return "inserted";

        } catch (Exception e) {
            e.printStackTrace();
            return "error";
        }
    }

    public Periodic_reports findByEmail(String recipientEmail) {
        try {
            Session session = sessionFactory.getCurrentSession();
            Query query = session.createQuery(
                "FROM Periodic_reports WHERE recipientEmail = :email"
            );
            query.setParameter("email", recipientEmail);
            return (Periodic_reports) query.uniqueResult();
        } catch (Exception e) {
            e.printStackTrace();
            return null;
        }
    }


    public boolean emailExistsForOtherId(String email, int currentId) {
        try {
            Session session = sessionFactory.getCurrentSession();

            Long count = (Long) session.createQuery(
                    "SELECT COUNT(*) FROM Periodic_reports " +
                    "WHERE recipientEmail = :email AND id != :id"
            )
            .setParameter("email", email)
            .setParameter("id", currentId)
            .uniqueResult();

            return count != null && count > 0;

        } catch (Exception e) {
            e.printStackTrace();
            return true; // fail safe
        }
    }

  
  //import intel feeds
    @Override
    public JSONArray getIntelFeeds() {

        JSONArray arr = new JSONArray();

        try {
            Session session = sessionFactory.getCurrentSession();

            List<IntelFeed> list = session.createQuery(
                    "FROM IntelFeed ORDER BY ingestedAt DESC",
                    IntelFeed.class
            ).list();

            for (IntelFeed f : list) {

                JSONObject obj = new JSONObject();

                obj.put("source", f.getSource());
                obj.put("intelCategory", f.getIntelCategory());
                obj.put("indicatorValue", f.getIndicatorValue());
                obj.put("indicatorType", f.getIndicatorType());
                obj.put("severity", f.getSeverity());
                obj.put("confidence", f.getConfidence());
                obj.put("firstSeen", f.getFirstSeen());
                obj.put("lastSeen", f.getLastSeen());
                obj.put("ingestedAt", f.getIngestedAt());

                arr.put(obj);
            }

        } catch (Exception e) {
            e.printStackTrace();
        }

        return arr;
    }

	
	
	@Override
	public boolean upsertIntelFeed(Map<String, Object> intel) {

	    Session session = sessionFactory.getCurrentSession();

	    IntelFeed existing = (IntelFeed) session.createQuery(
	        "FROM IntelFeed WHERE source = :source AND indicatorValue = :val"
	    )
	    .setParameter("source", intel.get("source"))
	    .setParameter("val", intel.get("indicator_value"))
	    .uniqueResult();

	    if (existing != null) {

	        existing.setIndicatorType((String) intel.get("indicator_type"));
	        existing.setMalware((String) intel.get("malware"));
	        existing.setSeverity((String) intel.get("severity"));
	        existing.setConfidence((Integer) intel.get("confidence"));
	        existing.setLastSeen((Timestamp) intel.get("last_seen"));

	        session.update(existing);
	        return false; // ❌ not new
	    }

	    IntelFeed feed = new IntelFeed();
	    feed.setSource((String) intel.get("source"));
	    feed.setIntelCategory((String) intel.get("intel_category"));
	    feed.setIndicatorValue((String) intel.get("indicator_value"));
	    feed.setIndicatorType((String) intel.get("indicator_type"));
	    feed.setMalware((String) intel.get("malware"));
	    feed.setSeverity((String) intel.get("severity"));
	    feed.setConfidence((Integer) intel.get("confidence"));
	    feed.setFirstSeen((Timestamp) intel.get("first_seen"));
	    feed.setLastSeen((Timestamp) intel.get("last_seen"));
	    feed.setStatus("ACTIVE");

	    session.save(feed);
	    return true; // ✅ new insert
	}
	
	public IntelImportStatus getImportStatus(String file, String source) {
	    return (IntelImportStatus) sessionFactory.getCurrentSession()
	        .createQuery(
	            "FROM IntelImportStatus WHERE fileName = :f AND source = :s"
	        )
	        .setParameter("f", file)
	        .setParameter("s", source)
	        .uniqueResult();
	}

	@Override
	public void saveImportHistory(
	        String fileName,
	        String source,
	        String format,
	        int total,
	        int inserted,
	        int skipped) {

	    try {
	        Session session = sessionFactory.getCurrentSession();

	        IntelImportStatus existing =
	            (IntelImportStatus) session.createQuery(
	                "FROM IntelImportStatus " +
	                "WHERE fileName = :fileName AND source = :source"
	            )
	            .setParameter("fileName", fileName)
	            .setParameter("source", source)
	            .uniqueResult();

	        if (existing != null) {
	            // 🔁 UPDATE
	            existing.setFormat(format);
	            existing.setTotalRecords(total);
	            existing.setInsertedRecords(inserted);
	            existing.setSkippedRecords(skipped);
	            existing.setImportedAt(new Timestamp(System.currentTimeMillis()));

	            session.update(existing);

	        } else {
	            // ➕ INSERT
	            IntelImportStatus history = new IntelImportStatus();
	            history.setFileName(fileName);
	            history.setSource(source);
	            history.setFormat(format);
	            history.setTotalRecords(total);
	            history.setInsertedRecords(inserted);
	            history.setSkippedRecords(skipped);
	            history.setImportedAt(new Timestamp(System.currentTimeMillis()));

	            session.save(history);
	        }

	    } catch (Exception e) {
	        e.printStackTrace();
	        throw e; // important
	    }
	}

	// stix exchange

    private static final int BATCH_SIZE = 500;

    // ✅ Per-request, thread-safe counter
    private static final ThreadLocal<Integer> BATCH_COUNTER =
            ThreadLocal.withInitial(() -> 0);

    @Override
    public boolean upsertIntelFeedStix(Map<String, Object> intel) {

        Session session = sessionFactory.getCurrentSession();

        StixObjects existing = (StixObjects) session
            .createQuery(
                "FROM StixObjects WHERE source = :source AND indicatorValue = :val")
            .setParameter("source", intel.get("source"))
            .setParameter("val", intel.get("indicator_value"))
            .uniqueResult();

        Timestamp now = new Timestamp(System.currentTimeMillis());
        boolean inserted;

        if (existing == null) {

            StixObjects feed = new StixObjects();
            feed.setStixId((String) intel.get("stix_id"));
            feed.setStixType((String) intel.get("stix_type"));
            feed.setSpecVersion((String) intel.get("spec_version"));
            feed.setName((String) intel.get("name"));
            feed.setSource((String) intel.get("source"));
            feed.setIndicatorValue((String) intel.get("indicator_value"));
            feed.setIndicatorType((String) intel.get("indicator_type"));
            feed.setConfidence((Integer) intel.get("confidence"));
            feed.setSeverity((String) intel.get("severity"));
            feed.setTlp((String) intel.get("tlp"));
            feed.setRawJson(intel.get("raw_json").toString());
            feed.setFeedFirstSeen((Timestamp) intel.get("feed_first_seen"));
            feed.setFeedLastSeen((Timestamp) intel.get("feed_last_seen"));
            feed.setCreated(now);
            feed.setModified(now);

            session.save(feed);
            inserted = true;

        } else {

            existing.setIndicatorType((String) intel.get("indicator_type"));
            existing.setConfidence((Integer) intel.get("confidence"));
            existing.setSeverity((String) intel.get("severity"));
            existing.setTlp((String) intel.get("tlp"));
            existing.setRawJson(intel.get("raw_json").toString());

            Timestamp lastSeen = (Timestamp) intel.get("feed_last_seen");
            if (lastSeen != null) {
                existing.setFeedLastSeen(lastSeen);
            }

            existing.setModified(now);
            inserted = false;
        }

        // ✅ SAFE DAO-level batching
        int count = BATCH_COUNTER.get() + 1;
        BATCH_COUNTER.set(count);

        if (count % BATCH_SIZE == 0) {
            session.flush();
            session.clear();
        }

        return inserted;
    }

    // Optional but recommended cleanup
    public void clearBatchCounter() {
        BATCH_COUNTER.remove();
    }

    @Override
	public JSONArray getStixdata() {

		JSONArray arr = new JSONArray();

		try {
			Session session = sessionFactory.getCurrentSession();

			List<StixObjects> list = session.createQuery("FROM StixObjects ORDER BY created DESC", StixObjects.class)
					.list();

			for (StixObjects s : list) {

				JSONObject obj = new JSONObject();

				obj.put("id", s.getId());
				obj.put("stixId", s.getStixId());
				obj.put("stixType", s.getStixType());
				obj.put("specVersion", s.getSpecVersion());
				obj.put("name", s.getName());
				obj.put("source", s.getSource());
				obj.put("indicatorValue", s.getIndicatorValue());
				obj.put("indicatorType", s.getIndicatorType());
				obj.put("confidence", s.getConfidence());
				obj.put("severity", s.getSeverity());
				obj.put("tlp", s.getTlp());
				obj.put("first_seen",
				        s.getFeedFirstSeen() != null ? s.getFeedFirstSeen().toString() : "");

				obj.put("last_seen",
				        s.getFeedLastSeen() != null ? s.getFeedLastSeen().toString() : "");


				arr.put(obj);
			}

		} catch (Exception e) {
			e.printStackTrace();
		}

		return arr;
	}

}
