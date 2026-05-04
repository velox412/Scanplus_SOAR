package velox.co.in.siem.dao;

import java.sql.Timestamp;
import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.Iterator;
import java.util.List;
import java.util.ListIterator;
import java.util.Map;
import java.util.Map.Entry;

import javax.servlet.http.HttpSession;

import java.util.Random;

import org.codehaus.jackson.map.ObjectMapper;
import org.hibernate.Criteria;
import org.hibernate.Query;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.MatchMode;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.ProjectionList;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.hibernate.transform.Transformers;
import org.json.JSONArray;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.env.Environment;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import ATM.DeviceType;
import velox.co.in.siem.model.ReputationIpDetails;
import velox.co.in.siem.model.Siem_alert_card_flag;
import velox.co.in.siem.model.Smart_Action_Master;
import velox.co.in.siem.model.active_directory_stat;
import velox.co.in.siem.model.add_device;
import velox.co.in.siem.model.add_rule;
import velox.co.in.siem.model.device_all_syslogs;
import velox.co.in.siem.model.footerdb;
import velox.co.in.siem.model.host_group;
import velox.co.in.siem.model.mitre_rule_set;
import velox.co.in.siem.model.siem_action_for_events;

import velox.co.in.siem.model.siem_action_master;
import velox.co.in.siem.model.siem_event_action_list;
import velox.co.in.siem.model.siem_events_merged_all;
import velox.co.in.siem.model.siem_events_todays_stats;
import velox.co.in.siem.model.siem_soar_action_approoved;
import velox.co.in.siem.model.siem_tip;
import velox.co.in.siem.model.toptalker_domains;
import velox.co.in.siem.service.AdminService;

@Repository("dashboardlist_dao")
@Transactional
public class DashboardListingDaoImpl extends AbstractDao<Integer, siem_events_merged_all>
		implements DashboardListingDao {

	@Autowired
	SessionFactory sessionFactory;
	@Autowired
	AdminService adminservice;
	@Autowired
	Environment environment;

	@Override
	public JSONArray getListing(String ip) {
		// //System.out.println("Inside ips:=" + ip);
		// //System.out.println("Inside rules:-" + rule);
		HashMap<Integer, String> values = DeviceType.values;
		JSONArray array = new JSONArray();
		JSONArray array11 = new JSONArray();
		// //System.out.println("Inside the getthreaViewer ...!!!");
		String types = "";
		int percentage = 0;
		double total_per = 0.0;
		double per = 0;
		// HashMap<String, List<String>>hm = null;

		try {
			HashMap<String, String> hm = DeviceType.hm;
			// //System.out.println("Before Projection List ");
			Session s = getSession();

			Criteria crit = getSession().createCriteria(siem_events_merged_all.class);
			ProjectionList proListt = Projections.projectionList();
			proListt.add(Projections.property("r_time"));
			proListt.add(Projections.property("ip_address"));

			proListt.add(Projections.property("l_source_ip"));
			proListt.add(Projections.property("l_destination_ip"));
			proListt.add(Projections.property("l_param"));
			proListt.add(Projections.property("l_value"));
			proListt.add(Projections.property("l_msg"));
			proListt.add(Projections.property("l_count"));
			proListt.add(Projections.property("l_threat"));
			proListt.add(Projections.property("l_facility"));
			proListt.add(Projections.property("l_severity"));
			proListt.add(Projections.property("l_protocol"));
			proListt.add(Projections.property("l_destination_port"));
			proListt.add(Projections.property("l_level"));
			proListt.add(Projections.property("sr_no"));
			proListt.add(Projections.property("l_source_port"));
			proListt.add(Projections.property("r_time"));
			proListt.add(Projections.property("ip_address"));

			// proList.add(Projections.property("l_datasource"));

			crit.setProjection(proListt);

			String value = values.get(1);
			// //System.out.println("The Device Type of velaues=:- " + value);

			String[] stringarray1 = value.split("[~]+");
			int m = Integer.parseInt(stringarray1[0]);
			int d = Integer.parseInt(stringarray1[1]);
			int h = Integer.parseInt(stringarray1[2]);
			// //System.out.println("stringarray[0]" + m + d + h);
			SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");

			// //System.out.println("Current Date " + dateFormat.format(date1));
			Calendar c = Calendar.getInstance();
			Date dateold = c.getTime();
			c.add(Calendar.SECOND, 10);
			Date date = c.getTime();
			// Date date1 = c.getTime();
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
			crit.add(Restrictions.eq("l_flag", "false"));

			if (!ip.equalsIgnoreCase("all")) {

				// //System.out.println("inside ip");
				crit.add(Restrictions.eq("ip_address", ip));

			}

			List<Object[]> lis1 = crit.list();
			for (Object[] objects1 : lis1) {
				String name = "";
				String id = "";
				JSONArray array1 = null;
				array1 = new JSONArray();
				siem_events_merged_all commandList1 = null;
				commandList1 = new siem_events_merged_all();
				commandList1.setL_param(objects1[4].toString());
				commandList1.setL_value(objects1[5].toString());
				JSONObject jsonrow = new JSONObject();
				jsonrow.put("date", objects1[0]);
				jsonrow.put("ip", objects1[1]);
				// array1.put(objects1[0]);

				// array1.put(objects1[1]);

				String ip11 = objects1[1].toString();

				String d_type = hm.get(ip11);
				// //System.out.println("The Device Type =:- " + d_type);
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
				} else {
					jsonrow.put("sourceip",
							"<a href='#'  style='color:#60a3e8'  data-target='#modal-editdevice' data-toggle='modal' onclick='viewsourceip(\""
									+ objects1[2].toString() + "\")'>" + objects1[2].toString() + "</a>");
				}
				jsonrow.put("destionip", objects1[3]);
				jsonrow.put("rule", objects1[8]);
				jsonrow.put("param", objects1[4]);

				String pattern = ".*T[^u]\\d+\\..*";
				String pattern1 = ".*T[^u]\\d+";
				// //System.out.println("objects1[7].toString().matches(pattern1):"+objects1[7].toString().matches(pattern1));
				if (objects1[5].toString().matches(pattern) || objects1[5].toString().matches(pattern1)) {
					jsonrow.put("value",
							"<a href='#'  style='color:#60a3e8'  data-target='#modal-editdevice' data-toggle='modal' onclick='viewRule(\""
									+ objects1[5].toString() + "\")'>" + objects1[5].toString() + "</a>");
				} else {
					// //System.out.println("NO MATCH");
					jsonrow.put("value", objects1[5].toString());
				}

				jsonrow.put("count", objects1[7]);
				jsonrow.put("msg", objects1[6]);
				jsonrow.put("Sr_no", objects1[14]);

				String value2 = commandList1.getL_value().replace("\\", "\\\\");
				String msg = "";
				jsonrow.put("action",
						"<a href='#' data-toggle='modal' data-target='#editUser'onclick='suggestiopnDetails(\""
								+ objects1[1] + "\",\"" + objects1[2] + "\", \"" + objects1[8] + "\",\"" + objects1[11]
								+ "\",\"" + objects1[15] + "\",\"" + objects1[3] + "\",\"" + objects1[12] + "\",\""
								+ objects1[5] + "\",\"" + objects1[14] + "\")'>" + '+' + "</a>");
//				jsonrow.put("action",
//						"<a href='#' data-toggle='modal' data-target='#editUser'onclick='suggestiopnDetails(\""
//								+ objects1[1] + "\",\"" + objects1[2] + "\", \"" + objects1[8] + "\",\"" + objects1[11]
//								+ "\",\"" + objects1[15] + "\",\"" + objects1[14] + "\")'>" + '+' + "</a>");

				String level1;
				String isLevel = "";
				if (objects1[13] == null || objects1[13] == " ") {
					// //System.out.println("inside null");
					level1 = "0";
					isLevel = "false";
				} else {
					level1 = objects1[13].toString();

					total_per = Double.parseDouble(level1) / 8;

					percentage = (int) (total_per * 100);

				}

				jsonrow.put("level", percentage);

				array11.put(jsonrow);

			}
			// //System.out.println("sout for all laert data :::: " + array11);

		} catch (

		Exception e) {
			// //System.out.println("Exception in ApplicationUserController
			// getCommandReportDao method: " + e);
			e.printStackTrace();
		}
		// //System.out.println("jsonarray for list" + array11);
		return array11;
	}

	public JSONArray dashboarderrormsglisting(String ip, String parameter, HttpSession session) {
		String f = "false";
	//	System.out.println("Inside ips:=" + ip);  //all

		// //System.out.println("Inside rules:-" + rule);
		HashMap<Integer, String> values = DeviceType.values;
		// HashMap<Integer, String> l_level = DeviceType.l_level;
		// JSONArray array = new JSONArray();
		JSONArray array11 = new JSONArray();
		List<Object[]> lis1 = new ArrayList<>();

		String types = "";
		int percentage = 0;
		double total_per = 0.0;
		double per = 0;

		try {
			String branch=session.getAttribute("parameter").toString();
			branch=branch.replaceAll(",", "','");
			
			Query query1=getSession().createSQLQuery("select device_ip from add_device where location IN ('"+branch+"')");
			ArrayList ip5=  (ArrayList) query1.list();
		//	System.out.println("ip list!!!!"+ip5);
			
			HashMap<String, String> hm = DeviceType.hm;
			Session s = getSession();
			Query branch1 = null;
			
			List<String> branches=new ArrayList<String>();
			String[] parametervalues = parameter.split(",");
			for(String paraval:parametervalues)
			{
				branches.add("'"+paraval+"'");

			}

			branch1=getSession().createSQLQuery("select device_ip from add_device where location in("+branches.toString().replace("[","").replace("]","")+")");
		//	System.out.println("branch query:::::::"+branch1);
			List<Object> iplist1 = branch1.list();
			List<String> ipaddresslist1=new ArrayList<>();
			for(Object ips:iplist1)
			{
				String ip_ad =ips.toString();
				ip_ad="'" +  ip_ad  + "'";
				ipaddresslist1.add(ip_ad);
			}

			String value = values.get(1);
			// String l_level70 = l_level.get(1);

			String[] stringarray1 = value.split("[~]+");
			int m = Integer.parseInt(stringarray1[0]);
			int d = Integer.parseInt(stringarray1[1]);
			int h = Integer.parseInt(stringarray1[2]);

			// String[] stringarray222 = l_level70.split("[~]+");

			// String l = stringarray222[0];
			// String p = stringarray222[1];

			SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");

			Calendar c = Calendar.getInstance();
			Date dateold = c.getTime();
			c.add(Calendar.SECOND, 10);
			Date date = c.getTime();

			c.setTime(dateold);

			c.add(Calendar.MONTH, -m);
			c.add(Calendar.DATE, -d);
			c.add(Calendar.HOUR, -h);

			// Convert calendar back to Date
			Date currentDatePlusOne = c.getTime();

			String DBType = environment.getRequiredProperty("jdbc.url");

			if (DBType.contains("mysql")) {
				Criteria crit = getSession().createCriteria(siem_events_merged_all.class);
				ProjectionList proListt = Projections.projectionList();
				proListt.add(Projections.property("l_count"));
				proListt.add(Projections.property("l_msg"));
				proListt.add(Projections.property("l_level"));
				proListt.add(Projections.property("ip_address"));
				crit.setProjection(proListt);
				crit.add(Restrictions.gt("r_time", currentDatePlusOne));
				crit.add(Restrictions.lt("r_time", date));
				crit.add(Restrictions.in("ip_address", ip5));
				if (!ip.equalsIgnoreCase("all")) {

						crit.add(Restrictions.eq("ip_address", ip));
						//crit.add(Restrictions.in("ip_address", ip5));

					}
				crit.add(Restrictions.eq("l_flag", "false"));
	
				crit.addOrder(Order.desc("l_count"));
				// crit.add(Restrictions.ge("l_level", l));
				crit.setMaxResults(20);

				

				lis1 = crit.list();

			} else {
				if (!ip.equalsIgnoreCase("all"))
				{
					Query query = getSession().createSQLQuery(
							"SELECT TOP 20 l_count,l_msg,l_level,ip_address FROM siem_events_merged_all where ip_address in ("+ipaddresslist1.toString().replace("[","").replace("]","")+") and r_time >'"
									+ dateFormat.format(currentDatePlusOne) + "' and r_time < '"
									+ dateFormat.format(date) + "' AND l_flag='" + f + "' AND ip_address>='" + ip
									+ "' order by  l_count desc ");

					lis1 = query.list();

				} else {
					Query query = getSession().createSQLQuery(
							"SELECT TOP 20 l_count,l_msg,l_level,ip_address FROM siem_events_merged_all where ip_address in ("+ipaddresslist1.toString().replace("[","").replace("]","")+") and r_time >'"
									+ dateFormat.format(currentDatePlusOne) + "' and r_time < '"
									+ dateFormat.format(date) + "' AND l_flag='" + f + "'  order by  l_count desc ");
					lis1 = query.list();

				}
			}

			for (Object[] objects1 : lis1) {

				JSONObject jsonrow = new JSONObject();

				jsonrow.put("count", objects1[0]);
				jsonrow.put("msg", objects1[1]);

				String level1;
				String isLevel = "";
				if (objects1[2] == null || objects1[2] == " ") {
					// //System.out.println("inside null");
					level1 = "0";
					isLevel = "false";
				} else {
					level1 = objects1[2].toString();

					total_per = Double.parseDouble(level1) / 8;

					percentage = (int) (total_per * 100);

				}
				jsonrow.put("ip_address", objects1[3]);
				jsonrow.put("level", percentage);

				array11.put(jsonrow);

			}
			// //System.out.println("sout for all laert data :::: " + array11);

		} catch (

		Exception e) {
			// //System.out.println("Exception in ApplicationUserController
			// getCommandReportDao method: " + e);
			e.printStackTrace();
		}
	 // System.out.println("jsonarray for list ::" + array11);
		return array11;
	}

	@Override
	public JSONArray getsourceipListing(String ip, String range, String range1, HttpSession session) {

		int range22 = Integer.parseInt(range);
		int range33 = Integer.parseInt(range1);

		int percentage = 0;
		double total_per = 0.0;
		double per = 0;

		HashMap<Integer, String> values = DeviceType.values;

		JSONArray array1 = new JSONArray();
		String data1 = "";
		try {
			String branch=session.getAttribute("parameter").toString();
			branch=branch.replaceAll(",", "','");
		
		
			Query query=getSession().createSQLQuery("select device_ip from add_device where location IN ('"+branch+"')");
			ArrayList ip5=  (ArrayList) query.list();
			System.out.println("ip list!!!!"+ip5);
			
			HashMap<String, String> hm = DeviceType.hm;

			Session s = getSession();
			String value = values.get(1);

			String[] stringarray1 = value.split("[~]+");
			int m = Integer.parseInt(stringarray1[0]);
			int d = Integer.parseInt(stringarray1[1]);
			int h = Integer.parseInt(stringarray1[2]);

			SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");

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

			Criteria crit = getSession().createCriteria(siem_events_merged_all.class);
			ProjectionList proList = Projections.projectionList();
			proList.add(Projections.property("r_time"));
			proList.add(Projections.property("ip_address"));

			proList.add(Projections.property("l_source_ip"));
			proList.add(Projections.property("l_destination_ip"));
			proList.add(Projections.property("l_param"));
			proList.add(Projections.property("l_value"));
			proList.add(Projections.property("l_msg"));
			proList.add(Projections.property("l_count"));
			proList.add(Projections.property("l_threat"));
			proList.add(Projections.property("l_facility"));
			proList.add(Projections.property("l_severity"));
			proList.add(Projections.property("l_protocol"));
			proList.add(Projections.property("l_destination_port"));
			proList.add(Projections.property("l_level"));
			proList.add(Projections.property("sr_no"));
			proList.add(Projections.property("l_source_port"));
			if (ip.equals("0.0.0.0")) {

				crit.add(Restrictions.like("l_source_ip", "0.0.0.0%", MatchMode.ANYWHERE));
			} else {

				crit.add(Restrictions.eq("l_source_ip", ip));
			}
			crit.setProjection(proList);
			crit.add(Restrictions.in("ip_address", ip5));
			crit.add(Restrictions.gt("r_time", currentDatePlusOne));
			crit.add(Restrictions.lt("r_time", date));
			crit.setFirstResult(range22);
			crit.setMaxResults(range33);

			@SuppressWarnings("unchecked")
			List<Object[]> lis = crit.list();

			for (Object[] objects : lis) {
				JSONArray array = null;
				array = new JSONArray();
				JSONObject jsonrow = new JSONObject();
				jsonrow.put("date", objects[0]);
				jsonrow.put("ip", objects[1]);
				// array1.put(objects1[0]);

				// array1.put(objects1[1]);

				String ip11 = objects[1].toString();

				String d_type = hm.get(ip11);

				if (d_type == null) {
					jsonrow.put("device", "NA");
					jsonrow.put("branch", "NA");
				} else {
					String[] stringarray = d_type.split("[~]+");
					jsonrow.put("device", stringarray[0]);
					jsonrow.put("branch", stringarray[1]);
				}

				// array1.put(stringarray[0]);
				// array1.put(stringarray[1]);
				jsonrow.put("sourceip", objects[2]);
				jsonrow.put("destionip", objects[3]);
				jsonrow.put("rule", objects[8]);
				jsonrow.put("param", objects[4]);
				String pattern = ".*T[^u]\\d+\\..*";
				String pattern1 = ".*T[^u]\\d+";

				if (objects[5].toString().matches(pattern) || objects[5].toString().matches(pattern1)) {
					jsonrow.put("value",
							"<a href='#'  style='color:#60a3e8'  data-target='#modal-editdevice' data-toggle='modal' onclick='viewRule(\""
									+ objects[5].toString() + "\")'>" + objects[5].toString() + "</a>");
				} else {

					jsonrow.put("value", objects[5].toString());
				}

				jsonrow.put("count", objects[7]);
				jsonrow.put("msg", objects[6]);

				String msg = "";
				jsonrow.put("action",
						"<a href='#' data-toggle='modal' data-target='#editUser'onclick='suggestiopnDetails(\""
								+ objects[1] + "\",\"" + objects[2] + "\", \"" + objects[8] + "\",\"" + objects[11]
								+ "\",\"" + objects[15] + "\",\"" + objects[14] + "\")'>" + '+' + "</a>");

				String level1;
				String isLevel = "";
				if (objects[13] == null || objects[13] == " ") {

					level1 = "0";
					isLevel = "false";
				} else {
					level1 = objects[13].toString();

					total_per = Double.parseDouble(level1) / 7;

					percentage = (int) (total_per * 100);

				}

				jsonrow.put("level", percentage);

				array1.put(jsonrow);
			}
		} catch (Exception e) {
			// System.out.println("[Error Geting Onclick info DaoIMPL ]" + e);
			e.printStackTrace();
		}
		return array1;
	}

	@Override
	public JSONArray getsourceipchartDetailsdao(String ip) {

		// //System.out.println("areachartss");
		JSONObject jobj = null;
		JSONArray jarray = null;

		try {
			jarray = new JSONArray();

			Calendar cal = Calendar.getInstance();
			cal.add(Calendar.DATE, -10);
			// //System.out.println("Date = " + cal.getTime());
			Timestamp timestamp = new Timestamp(System.currentTimeMillis());
			// //System.out.println("timestamp" + timestamp);
			DateFormat formatter;
			List<Date> dates = new ArrayList<Date>();
			formatter = new SimpleDateFormat("yyyy-MM-dd");
			Query query = null;

			Date startDate = timestamp;
			Date endDate = cal.getTime();
			Date date = cal.getTime();
			// Calendar cal = Calendar.getInstance();
			cal.setTime(date);
			while (cal.getTime().before(timestamp)) {
				cal.add(Calendar.DATE, 1);
				// //System.out.println(cal.getTime());
				Date date1 = cal.getTime();
				// //System.out.println("date1:" + formatter.format(date1));
				// //System.out.println("DB Type:::" +
				// environment.getRequiredProperty("jdbc.url"));
				String DBType = environment.getRequiredProperty("jdbc.url");
				if (DBType.contains("mysql")) {
					if (ip.equals("0.0.0.0")) {
						query = getSession().createSQLQuery(
								" SELECT  DATE_FORMAT(r_time, '%Y-%m-%d') as y1_ ,sum(COALESCE(l_count,0)) AS count FROM siem_events_merged_all WHERE  DATE_FORMAT(r_time, '%Y-%m-%d')='"
										+ formatter.format(date1) + "'and l_source_ip like CONCAT('%','" + ip
										+ "','%') group BY DATE_FORMAT(r_time, '%Y-%m-%d')");
					} else {
						query = getSession().createSQLQuery(
								" SELECT  DATE_FORMAT(r_time, '%Y-%m-%d') as y1_ ,sum(COALESCE(l_count,0)) AS count FROM siem_events_merged_all WHERE  DATE_FORMAT(r_time, '%Y-%m-%d')='"
										+ formatter.format(date1) + "'and l_source_ip='" + ip
										+ "' group BY DATE_FORMAT(r_time, '%Y-%m-%d')");

					}
				} else {
					if (ip.equals("0.0.0.0")) {
						query = getSession().createSQLQuery(
								" SELECT  convert(date,r_time,103) as y1_ ,sum(COALESCE(l_count,0)) AS count  FROM siem_events_merged_all  WHERE CONVERT(date,r_time,103)='"
										+ formatter.format(date1) + "' and l_source_ip like CONCAT('%','" + ip
										+ "','%') group BY CONVERT(date,r_time,103)");
					} else {
						query = getSession().createSQLQuery(
								" SELECT  convert(date,r_time,103) as y1_ ,sum(COALESCE(l_count,0)) AS count  FROM siem_events_merged_all  WHERE CONVERT(date,r_time,103)='"
										+ formatter.format(date1) + "' and l_source_ip='" + ip
										+ "' group BY CONVERT(date,r_time,103)");

					}

				}

				String s = formatter.format(date1);
				List<Object[]> lis = query.list();

				int sr_no = 0;
				// //System.out.println("list11" + lis.size());
				if (lis.size() == 0) {
					jobj = new JSONObject();
					// //System.out.println("inside lis.size()" + s);
					jobj.put("Date1", s);
					// //System.out.println("jobj:" + jobj);
					jobj.put("Count1", 0);

					jarray.put(jobj);
					// //System.out.println("jarray:" + jarray);
				} else {

					for (Object[] objects : lis) {
						jobj = new JSONObject();
						siem_events_todays_stats commandList = null;
						commandList = new siem_events_todays_stats();
						// //System.out.println("Date :- " + objects[0].toString());
						jobj.put("Date1", objects[0]);
						jobj.put("Count1", objects[1]);

						jarray.put(jobj);

					}
				}
			}
			// //System.out.println("jarray output1" + jarray);
			// out.print(jarray);
		} catch (Exception e) {
			// //System.out.println("Exception in system count in datewise details :-" + e);
			e.printStackTrace();
		}

		return jarray;

	}

	@Override
	public JSONArray getsourceipchartDetailsdao1(String ip) {

		JSONArray array22 = null;
		JSONArray jarray = null;
		JSONArray topSrcIP = new JSONArray();
		HashMap<Integer, String> values = DeviceType.values;
		try {
			HashMap<String, String> hm = DeviceType.hm;

			Session s = getSession();
			String value = values.get(1);
			// //System.out.println("The Device Type =:- " + value);
			String[] stringarray1 = value.split("[~]+");
			int m = Integer.parseInt(stringarray1[0]);
			int d = Integer.parseInt(stringarray1[1]);
			int h = Integer.parseInt(stringarray1[2]);
			// //System.out.println("stringarray[0]" + m + d + h);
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
			Criteria crit1 = getSession().createCriteria(siem_events_merged_all.class);
			ProjectionList proList11 = Projections.projectionList();
			proList11.add(Projections.count("l_threat"));
			proList11.add(Projections.property("l_threat"));
			proList11.add(Projections.groupProperty("l_threat"));

			crit1.setProjection(proList11);

			Timestamp timestamp = new Timestamp(System.currentTimeMillis());
			crit1.add(Restrictions.eq("l_source_ip", ip));
			crit1.setProjection(proList11);

			crit1.add(Restrictions.gt("r_time", currentDatePlusOne));
			crit1.add(Restrictions.lt("r_time", date1));

			@SuppressWarnings("unchecked")
			List<Object[]> lis = crit1.list();

			// int sr_no=0;

			for (Object[] objects : lis) {

				JSONArray array = null;
				array = new JSONArray();

				// //System.out.println("List" + objects[0].toString());
				JSONObject JSONSrcObj = new JSONObject();
				JSONSrcObj.put("name", objects[1].toString());

				JSONSrcObj.put("y", objects[0].toString());
				topSrcIP.put(JSONSrcObj);
			}

		} catch (Exception e) {
			// //System.out.println("Exception in ApplicationUserController
			// getCommandReportDao method: " + e);
			e.printStackTrace();
		}
		JSONObject final_jobj = new JSONObject();

		final_jobj.put("srcip", topSrcIP);
		JSONArray final_jarray = new JSONArray();
		final_jarray.put(final_jobj);
		return final_jarray;

	}

	@Override
	public JSONArray getipchartDetailsdaohrs(String ip) {
		JSONArray array = new JSONArray();
		JSONObject jsonRow = null;
		try {
			Date date = new Date();
			Timestamp ts = new Timestamp(date.getTime());
			Timestamp timestamp1 = new Timestamp(System.currentTimeMillis());
			String startTime = ts.toString();
			String endTime = "";
			SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
			Date time1 = sdf.parse(startTime);
			Calendar calendar1 = Calendar.getInstance();
			calendar1.setTime(time1);
			calendar1.add(Calendar.DATE, 0);
			calendar1.add(Calendar.MONTH, -1);
			calendar1.add(Calendar.DATE, -6);

			System.out.println("before query execution " + timestamp1.toString());
			for (int i = 0; i < 24; i++) {
				jsonRow = new JSONObject();
				startTime = sdf.format(calendar1.getTime());
				calendar1.add(Calendar.HOUR, -1);
				endTime = sdf.format(calendar1.getTime());
				System.out.println("Start Date " + startTime + " : endTime " + endTime);
				String timeshow = startTime.substring(startTime.indexOf(" ") + 1);
				jsonRow.put("Date1", startTime);
				try {
					Query query = getSession().createSQLQuery(
							"SELECT COALESCE(SUM(l_count),0) AS numberOfItems from siem_events_merged_all where r_time BETWEEN '"
									+ endTime + "' and '" + startTime + "' and ip_address='" + ip + "'");
					List lis = query.list();

					String daily_cnt = String.valueOf(lis.get(0));
					System.out.println("The count on " + endTime + " is :- " + daily_cnt);
//					if (daily_cnt == "NA") {
//						jsonRow.put("Count", 0);
//					} else {
//
//						jsonRow.put("Count", daily_cnt);
//					}
					jsonRow.put("Count", daily_cnt);
				} catch (Exception e) {
					System.out.println("[EXCEPTION WHILE GETING GRAPH DATA : ]" + e);
					e.printStackTrace();
				}
				array.put(jsonRow);
			}
			Timestamp timestamp2 = new Timestamp(System.currentTimeMillis());
			System.out.println("after query execution " + timestamp2);
		} catch (Exception e) {
			// TODO: handle exception
			System.out.println("[ERROR] IN getipchartDetailsdaohrs " + e);
			e.printStackTrace();
		}
		System.out.println(array);
		return array;
	}

	@Override
	public JSONArray getsourceipchartDetailsdaohrs(String ip) {

		JSONObject jobj = null;
		JSONArray jarray = null;
		Query query = null;
		String param = "";
	//	System.out.println("ip:::::::::   " + ip);
		if (!ip.equalsIgnoreCase("all")) {
			param = " AND ip_address='" + ip + "'";
			// //System.out.println("Param1::::::::: '''''" + param);
			// //System.out.println("inside all ::::::::");
		}
		try {
			jarray = new JSONArray();
			Calendar cal = Calendar.getInstance();
			cal.add(Calendar.HOUR, -24);
			Date date = cal.getTime();
			Timestamp timestamp = new Timestamp(System.currentTimeMillis());
			cal.setTime(date);

			DateFormat inFormat2 = new SimpleDateFormat("yyyy-MM-dd hh:mm:ss");
			String date2 = inFormat2.format(date);
			// //System.out.println("DB Type:::" +
			// environment.getRequiredProperty("jdbc.url"));
			String DBType = environment.getRequiredProperty("jdbc.url");
			if (DBType.contains("mysql")) {
				if (ip.equals("0.0.0.0")) {
					query = getSession().createSQLQuery("SELECT CONCAT(h.r_time ,'-', h.r_time+1,'Hr') AS time \n" +

							"                  ,SUM(COALESCE(l_count,0)) AS numberOfItems \n"
							+ "  FROM ( SELECT 0 AS r_time\n" + "         UNION ALL SELECT 1 UNION ALL SELECT 2 \n"
							+ "                         UNION ALL SELECT 3 UNION ALL SELECT 4 \n"
							+ "                 UNION ALL SELECT 5 UNION ALL SELECT 6 \n"
							+ "               UNION ALL SELECT 7 UNION ALL SELECT 8 \n"
							+ "                 UNION ALL SELECT 9 UNION ALL SELECT 10 \n"
							+ "                          UNION ALL SELECT 11 UNION ALL SELECT 12 \n"
							+ "                        UNION ALL SELECT 13 UNION ALL SELECT 14 \n"
							+ "                        UNION ALL SELECT 15 UNION ALL SELECT 16 \n"
							+ "                        UNION ALL SELECT 17 UNION ALL SELECT 18 \n"
							+ "                        UNION ALL SELECT 19 UNION ALL SELECT 20 \n"
							+ "                       UNION ALL SELECT 21 UNION ALL SELECT 22 \n"
							+ "                        UNION ALL SELECT 23 ) AS h \n"
							+ "                        LEFT OUTER \n"
							+ "                          JOIN siem_events_merged_all \n"
							+ "                         ON EXTRACT(HOUR FROM siem_events_merged_all.r_time) = h.r_time \n"
							+

							" AND l_source_ip like CONCAT('%','" + ip
							+ "','%') AND DATE(siem_events_merged_all.r_time) =DATE(CURDATE())\n" + "  GROUP \n"
							+ "  BY h.r_time");
				} else {
					// //System.out.println("else ip part");

					query = getSession().createSQLQuery("SELECT CONCAT(h.r_time ,'-', h.r_time+1,'Hr') AS time \n" +

							"                  ,SUM(COALESCE(l_count,0)) AS numberOfItems \n"
							+ "  FROM ( SELECT 0 AS r_time\n" + "         UNION ALL SELECT 1 UNION ALL SELECT 2 \n"
							+ "                         UNION ALL SELECT 3 UNION ALL SELECT 4 \n"
							+ "                 UNION ALL SELECT 5 UNION ALL SELECT 6 \n"
							+ "               UNION ALL SELECT 7 UNION ALL SELECT 8 \n"
							+ "                 UNION ALL SELECT 9 UNION ALL SELECT 10 \n"
							+ "                          UNION ALL SELECT 11 UNION ALL SELECT 12 \n"
							+ "                        UNION ALL SELECT 13 UNION ALL SELECT 14 \n"
							+ "                        UNION ALL SELECT 15 UNION ALL SELECT 16 \n"
							+ "                        UNION ALL SELECT 17 UNION ALL SELECT 18 \n"
							+ "                        UNION ALL SELECT 19 UNION ALL SELECT 20 \n"
							+ "                       UNION ALL SELECT 21 UNION ALL SELECT 22 \n"
							+ "                        UNION ALL SELECT 23 ) AS h \n"
							+ "                        LEFT OUTER \n"
							+ "                          JOIN siem_events_merged_all \n"
							+ "                         ON EXTRACT(HOUR FROM siem_events_merged_all.r_time) = h.r_time \n"
							+

							" AND l_source_ip='" + ip + "' AND DATE(siem_events_merged_all.r_time) =DATE(CURDATE())\n"
							+ "  GROUP \n" + "  BY h.r_time");
				}

			} else {
				if (ip.equals("0.0.0.0")) {
					query = getSession().createSQLQuery("SELECT CONCAT(h.r_time ,'-', h.r_time+1,'Hr') AS time \n" +

							"                  ,SUM(COALESCE(l_count,0)) AS numberOfItems \n"
							+ "  FROM ( SELECT 0 AS r_time\n" + "         UNION ALL SELECT 1 UNION ALL SELECT 2 \n"
							+ "                         UNION ALL SELECT 3 UNION ALL SELECT 4 \n"
							+ "                 UNION ALL SELECT 5 UNION ALL SELECT 6 \n"
							+ "               UNION ALL SELECT 7 UNION ALL SELECT 8 \n"
							+ "                 UNION ALL SELECT 9 UNION ALL SELECT 10 \n"
							+ "                          UNION ALL SELECT 11 UNION ALL SELECT 12 \n"
							+ "                        UNION ALL SELECT 13 UNION ALL SELECT 14 \n"
							+ "                        UNION ALL SELECT 15 UNION ALL SELECT 16 \n"
							+ "                        UNION ALL SELECT 17 UNION ALL SELECT 18 \n"
							+ "                        UNION ALL SELECT 19 UNION ALL SELECT 20 \n"
							+ "                       UNION ALL SELECT 21 UNION ALL SELECT 22 \n"
							+ "                        UNION ALL SELECT 23 ) AS h \n"
							+ "                        LEFT OUTER \n"
							+ "                          JOIN siem_events_merged_all \n"

							+ "  ON  DATEPART(HOUR FROM siem_events_merged_all.r_time) = h.r_time \n" +
							// " AND siem_events_merged_all.r_time >='" + date2 + "' AND
							// siem_events_merged_all.r_time <='" + timestamp + "' \n"
							"  AND  l_source_ip like CONCAT('%','" + ip
							+ "','%')AND Convert(date, siem_events_merged_all.r_time) = Convert(date, getdate()) \n"
							+ "  GROUP \n" + "  BY h.r_time");
				} else {
					query = getSession().createSQLQuery("SELECT CONCAT(h.r_time ,'-', h.r_time+1,'Hr') AS time \n" +

							"                  ,SUM(COALESCE(l_count,0)) AS numberOfItems \n"
							+ "  FROM ( SELECT 0 AS r_time\n" + "         UNION ALL SELECT 1 UNION ALL SELECT 2 \n"
							+ "                         UNION ALL SELECT 3 UNION ALL SELECT 4 \n"
							+ "                 UNION ALL SELECT 5 UNION ALL SELECT 6 \n"
							+ "               UNION ALL SELECT 7 UNION ALL SELECT 8 \n"
							+ "                 UNION ALL SELECT 9 UNION ALL SELECT 10 \n"
							+ "                          UNION ALL SELECT 11 UNION ALL SELECT 12 \n"
							+ "                        UNION ALL SELECT 13 UNION ALL SELECT 14 \n"
							+ "                        UNION ALL SELECT 15 UNION ALL SELECT 16 \n"
							+ "                        UNION ALL SELECT 17 UNION ALL SELECT 18 \n"
							+ "                        UNION ALL SELECT 19 UNION ALL SELECT 20 \n"
							+ "                       UNION ALL SELECT 21 UNION ALL SELECT 22 \n"
							+ "                        UNION ALL SELECT 23 ) AS h \n"
							+ "                        LEFT OUTER \n"
							+ "                          JOIN siem_events_merged_all \n"

							+ "  ON  DATEPART(HOUR FROM siem_events_merged_all.r_time) = h.r_time \n" +
							// " AND siem_events_merged_all.r_time >='" + date2 + "' AND
							// siem_events_merged_all.r_time <='" + timestamp + "' \n"
							"  AND  l_source_ip='" + ip
							+ "' AND Convert(date, siem_events_merged_all.r_time) = Convert(date, getdate()) \n"
							+ "  GROUP \n" + "  BY h.r_time");
				}
			}

			List<Object[]> lis = query.list();

			// int sr_no = 0;
			for (Object[] objects : lis) {
				jobj = new JSONObject();
				siem_events_merged_all commandList = null;
				commandList = new siem_events_merged_all();

				jobj.put("Date1", objects[0]);
				jobj.put("Count", objects[1]);

				jarray.put(jobj);

			}
			// //System.out.println("jarray output1" + jarray);
			// out.print(jarray);
		} catch (Exception e) {
			// //System.out.println("Exception in system count in datewise details :-" + e);
			e.printStackTrace();
		}

		return jarray;

	}

	@Override
	public JSONArray dashboardIPReputtionDetails(String ip) {
		// //System.out.println("domain_ip:" + ip);
		JSONArray array11 = new JSONArray();
		Criteria crit1 = getSession().createCriteria(ReputationIpDetails.class);
		ProjectionList proListt1 = Projections.projectionList();
		proListt1.add(Projections.property("blacklistChecks"));
		proListt1.add(Projections.property("vpnDetectionCheck"));
		proListt1.add(Projections.property("reputationScore"));
		crit1.setProjection(proListt1);
		crit1.add(Restrictions.eq("ipaddress", ip));
		List<Object[]> lis11 = crit1.list();
		// //System.out.println("listing szie:" + lis11.size());
		JSONObject jsonrow = new JSONObject();

		if (lis11.size() != 0) {

			for (Object[] objects11 : lis11) {
				String value = objects11[2].toString();
				String score = value.substring(0, value.lastIndexOf("%"));
				// //System.out.println("score == " + score);
				jsonrow.put("blacklistChecks", objects11[0]);
				jsonrow.put("vpnDetectionCheck", objects11[1]);
				jsonrow.put("reputationScore", objects11[2]);
				jsonrow.put("score", score);
				array11.put(jsonrow);
			}
		} else {
			jsonrow.put("blacklistChecks", "NA");
			jsonrow.put("vpnDetectionCheck", "NA");
			jsonrow.put("reputationScore", "NA");
			jsonrow.put("score", "NA");
			array11.put(jsonrow);
		}
		// array1.put(isLevel);

		return array11;

	}

	@Override
	public JSONArray getsourceipdetails(String ip) {
		// //System.out.println("domain_ip:" + ip);
		JSONArray array11 = new JSONArray();
		Criteria crit1 = getSession().createCriteria(toptalker_domains.class);
		ProjectionList proListt1 = Projections.projectionList();
		proListt1.add(Projections.property("domain_ip"));
		proListt1.add(Projections.property("domain_isp"));
		// proList.add(Projections.property("l_datasource"));
		proListt1.add(Projections.property("domain_org"));
		proListt1.add(Projections.property("domain_as"));
		proListt1.add(Projections.property("domain_city"));
		proListt1.add(Projections.property("domain_country"));
		proListt1.add(Projections.property("domain_lat"));
		proListt1.add(Projections.property("domain_lon"));

		crit1.setProjection(proListt1);

		crit1.add(Restrictions.eq("domain_ip", ip));
//		crit1.add(Restrictions.eq("domain_ip",desip11 ));

		List<Object[]> lis11 = crit1.list();
		// //System.out.println("listing szie:" + lis11.size());
		JSONObject jsonrow = new JSONObject();

		if (lis11.size() != 0) {

			for (Object[] objects11 : lis11) {

				jsonrow.put("domain_ip", objects11[0]);
				jsonrow.put("domain_isp", objects11[1]);
				jsonrow.put("domain_org", objects11[2]);
				jsonrow.put("domain_as", objects11[3]);
				jsonrow.put("domain_city", objects11[4]);
				jsonrow.put("domain_country", objects11[5]);
				jsonrow.put("domain_lat", objects11[6]);
				jsonrow.put("domain_lon", objects11[7]);

				array11.put(jsonrow);
			}
		} else {
			jsonrow.put("domain_ip", "NA");
			jsonrow.put("domain_isp", "NA");
			jsonrow.put("domain_org", "NA");
			jsonrow.put("domain_as", "NA");
			jsonrow.put("domain_city", "NA");
			jsonrow.put("domain_country", "NA");
			jsonrow.put("domain_lat", "NA");
			jsonrow.put("domain_lon", "NA");
			array11.put(jsonrow);
		}
		// array1.put(isLevel);

		return array11;

	}

	@Override
	public JSONArray getipdetails(String ip) {
		//System.out.println("domain_ip:" + ip);
		JSONArray array11 = new JSONArray();
		Criteria crit1 = getSession().createCriteria(add_device.class);
		ProjectionList proListt1 = Projections.projectionList();
		proListt1.add(Projections.property("device_ip"));
		proListt1.add(Projections.property("device_type"));
		// proList.add(Projections.property("l_datasource"));
		proListt1.add(Projections.property("location"));
		proListt1.add(Projections.property("city"));
		proListt1.add(Projections.property("region_name"));
		proListt1.add(Projections.property("customer"));
		proListt1.add(Projections.property("sub_customer"));

		// proListt1.add(Projections.property("os"));

		crit1.setProjection(proListt1);

		crit1.add(Restrictions.eq("device_ip", ip));
//		crit1.add(Restrictions.eq("domain_ip",desip11 ));

		List<Object[]> lis11 = crit1.list();
		// //System.out.println("listing szie:" + lis11.size());
		JSONObject jsonrow = new JSONObject();

		if (lis11.size() != 0) {

			for (Object[] objects11 : lis11) {

				jsonrow.put("ip", objects11[0]);
				jsonrow.put("device", objects11[1]);
				jsonrow.put("branch", objects11[2]);
				jsonrow.put("city", objects11[3]);
				jsonrow.put("region", objects11[4]);
				jsonrow.put("cust", objects11[5]);
				jsonrow.put("subcust", objects11[6]);
				// jsonrow.put("os", objects11[7]);

				array11.put(jsonrow);
			}
		} else {
			jsonrow.put("ip", "NA");
			jsonrow.put("device", "NA");
			jsonrow.put("branch", "NA");
			jsonrow.put("city", "NA");
			jsonrow.put("region", "NA");
			jsonrow.put("cust", "NA");
			jsonrow.put("subcust", "NA");
			// jsonrow.put("domain_lon","NA");
			array11.put(jsonrow);
		}
		// array1.put(isLevel);

		return array11;

	}

	@Override
	public JSONArray editmsg(String rulename) {
		// TODO Auto-generated method stub
		return null;
	}

//	@Override
//	public JSONArray suggestion(String actionid) {
//
//		JSONArray array2 = new JSONArray();
//		try {
//
//			//System.out.println("Before Projection List ");
//			Session s = getSession();
//			String name = "";
//			Criteria crit = getSession().createCriteria(siem_action_listing.class);
//			ProjectionList proListt = Projections.projectionList();
//
//			proListt.add(Projections.property("param"));
//			proListt.add(Projections.property("value"));
//			proListt.add(Projections.property("count"));
//			proListt.add(Projections.property("threat"));
//			proListt.add(Projections.property("facility"));
//			proListt.add(Projections.property("severity"));
//			proListt.add(Projections.property("action_id"));
//			crit.setProjection(proListt);
//
//			crit.add(Restrictions.eq("action_id", actionid));
//			List<Object[]> lis1 = crit.list();
//			for (Object[] objects1 : lis1) {
//				JSONObject jobj = new JSONObject();
//				JSONArray array1 = null;
//				array1 = new JSONArray();
//				siem_action_listing commandList1 = null;
//				commandList1 = new siem_action_listing();
//				jobj.put("param", objects1[0]);
//				jobj.put("value", objects1[1]);
//				jobj.put("count", objects1[2]);
//				jobj.put("threat", objects1[3]);
//				jobj.put("facility", objects1[4]);
//				jobj.put("severity", objects1[5]);
//				ProjectionList proList22 = Projections.projectionList();
//				proList22.add(Projections.property("action_name"), "action_name");
//				Criteria detailscriteria22 = getSession().createCriteria(siem_action_master.class)
//						.setProjection(proList22);
//				detailscriteria22.add(Restrictions.eq("action_id", actionid));
//
//				siem_action_master dataList1 = (siem_action_master) detailscriteria22
//						.setResultTransformer(Transformers.aliasToBean(siem_action_master.class)).uniqueResult();
//				//System.out.println("DataSet isss :- " + dataList1);
//				if (dataList1 == null) {
//					//System.out.println("No entry");
//					name = "-";
//
//				} else {
//					//System.out.println("Match :- " + dataList1.getAction_name());
//					name = dataList1.getAction_name();
//				}
//
//				jobj.put("actionname", name);
//
//				// jobj.put("action_id", objects1[6]);
////				array1.put(objects1[0]);
////
////				array1.put(objects1[1]);
////
////				array1.put(objects1[2]);
////				array1.put(objects1[3]);
////				array1.put(objects1[4]);
////				array1.put(objects1[5]);
////				
////				array1.put(objects1[6]);
//
//				array2.put(jobj);
//
//			}
//
//		} catch (
//
//		Exception e) {
//			//System.out.println("Exception isuggestion: " + e);
//			e.printStackTrace();
//		}
//		//System.out.println("jsonarray suggestion" + array2);
//		return array2;
//	}
//
	@Override
	public JSONArray getactionname1(String event_threat, String param) {
		// //System.out.println("getactionname1-event_threat.." + event_threat + "param
		// "
		// + param);
		JSONArray array2 = null;
		try {
			array2 = new JSONArray();

//			ProjectionList proList = Projections.projectionList();
//			proList.add(Projections.property("action_name"), "action_name");
//			// crit.setProjection(Projections.distinct(proList));
//			Criteria detailscriteria = getSession().createCriteria(siem_action_master.class)
//					.setProjection(Projections.distinct(proList));
//		
//			@SuppressWarnings("unchecked")
//			List<siem_action_master> data = detailscriteria
//					.setResultTransformer(Transformers.aliasToBean(siem_action_master.class)).list();
//			for (siem_action_master all : data) {
//				////System.out.println("Devive IP : " + all.getAction_name());
//				array2.put(all.getAction_name());
//			}
			if (event_threat.equalsIgnoreCase("DoS")) {
//	array2.put("Disable Networking");
//				array2.put("Block IP");
//				array2.put("Block Port");
				array2.put("Download APK");
				array2.put("Download LogFile");
			} else if (event_threat.equalsIgnoreCase("Authentication")) {
//				array2.put("Block IP");
//				array2.put("Delete User Account");
//				array2.put("Disable Local User Account");
//				array2.put("Enable Local User Account");
				array2.put("Download APK");
				array2.put("Download LogFile");

			} else if (event_threat.equalsIgnoreCase("ProcessExecution")) {
//				array2.put("Kill Process By Name");
				array2.put("Download APK");
				array2.put("Download LogFile");

			} else if (event_threat.equalsIgnoreCase("Configchange") || event_threat.equalsIgnoreCase("Information")) {
//				array2.put("Block IP");
				array2.put("Download APK");
				array2.put("Download LogFile");

			} else if (event_threat.equalsIgnoreCase("USB") || event_threat.equalsIgnoreCase("CDROM")) {
//				array2.put("Detach USB Device");
				array2.put("Download APK");
				array2.put("Download LogFile");

			}
		} catch (Exception e) {
			// //System.out.println("Exception in ApplicationUserController
			// getCommandReportDao method: " + e);
			e.printStackTrace();
		}
		// System.out.println("array2 ::::" + array2);
		return array2;
	}

//	@Override
//	public JSONArray suggestion(String ruleaction, String ip, String event_threat, String event_param,
//			String event_value, String event_action, String foripaddress, String ruleaction11, String count,
//			String source_ip, String source_port, String type, String timepicker) {
//		JSONArray array2 = new JSONArray();
//		try {
//
//			//System.out.println("Before Projection List ");
//			Session s = getSession();
//			String name = "";
//			Criteria crit = getSession().createCriteria(siem_action_for_events.class);
//			String result = null;
//			List array1 = new ArrayList<>();
//			try {
//
//				siem_action_for_events saveLogin1 = new siem_action_for_events();
//
////		        //saveLogin1.setSr_no(1);
//				saveLogin1.setIp_address(ip);
//				saveLogin1.setParam(event_param);
//				saveLogin1.setValue(event_value);
//				saveLogin1.setSource_ip(source_ip);
//				saveLogin1.setSource_port(source_port);
//
//				saveLogin1.setProtocol(type);
//				saveLogin1.setThreat(event_threat);
//				saveLogin1.setApply_action(ruleaction);
//				saveLogin1.setCount(count);
//				saveLogin1.setTimepicker(timepicker);
//				saveLogin1.setAction_type(ruleaction11);
//
//				saveLogin1.setEvent_time(new java.sql.Timestamp(new Date().getTime()));
//				;
//
//				try {
//					getSession().save(saveLogin1);
//					result = "success";
//				} catch (Exception e) {
//					//System.out.println("Exception in save login=" + e);
//					e.printStackTrace();
//				}
//			} catch (Exception e) {
//				//System.out.println("Exception in save login=" + e);
//				e.printStackTrace();
//			}
////			ProjectionList proListt = Projections.projectionList();
////
////			proListt.add(Projections.property("param"));
////			proListt.add(Projections.property("value"));
////			proListt.add(Projections.property("count"));
////			proListt.add(Projections.property("threat"));
////			proListt.add(Projections.property("facility"));
////			proListt.add(Projections.property("severity"));
////			proListt.add(Projections.property("action_id"));
////			crit.setProjection(proListt);
////
////		//	crit.add(Restrictions.eq("action_id", actionid));
////			List<Object[]> lis1 = crit.list();
////			for (Object[] objects1 : lis1) {
//			JSONObject jobj = new JSONObject();
//			// JSONArray array1 = null;
//			// array1 = new JSONArray();
//			siem_action_for_events commandList1 = null;
//			commandList1 = new siem_action_for_events();
//			jobj.put("param", event_param);
//			jobj.put("value", event_value);
//			jobj.put("count", count);
//			jobj.put("threat", event_threat);
//			jobj.put("action_name", event_action);
//			jobj.put("action_type", ruleaction11);
//			jobj.put("ip_address", ip);
//			jobj.put("apply_action", ruleaction);
//			jobj.put("timepicker", timepicker);
//			jobj.put("source_ip", source_ip);
//			jobj.put("source_port", source_port);
//			jobj.put("type", type);
//
//			// jobj.put("time", new java.sql.Timestamp(new Date().getTime()));
//			JSONArray array22 = null;
//			JSONArray array23 = new JSONArray();
//
//			array22 = new JSONArray();
//			String[] stringarray = foripaddress.split("[,]+");
//
////	        for (String a : stringarray) 
////	            //System.out.println("field"+a); 
//			for (int i1 = 0; i1 < stringarray.length; i1++) {
//				//System.out.println(stringarray[i1]);
//				if (stringarray[i1].equals("local")) {
//					array22.put(ip);
//					//System.out.println("local:=" + array22);
//
//				}
//				if (stringarray[i1].equals("all")) {
//					ProjectionList proList = Projections.projectionList();
//					proList.add(Projections.property("device_ip"), "device_ip");
//					// crit.setProjection(Projections.distinct(proList));
//					Criteria detailscriteria = getSession().createCriteria(add_device.class)
//							.setProjection(Projections.distinct(proList));
//
//					@SuppressWarnings("unchecked")
//					List<add_device> data = detailscriteria
//							.setResultTransformer(Transformers.aliasToBean(add_device.class)).list();
//					for (add_device all : data) {
//						//System.out.println("Devive IP : " + all.getDevice_ip());
//						array22.put(all.getDevice_ip());
//
//					}
//					//System.out.println("aray22:=" + array22);
//
//				}
//				if (stringarray[i1].equals("grp_1") || stringarray[i1].equals("grp_2")
//						|| stringarray[i1].equals("grp_3")) {
//					ProjectionList proList = Projections.projectionList();
//					proList.add(Projections.property("ip_address"), "ip_address");
//					// crit.setProjection(Projections.distinct(proList));
//					Criteria detailscriteria = getSession().createCriteria(host_group.class)
//							.setProjection(Projections.distinct(proList));
//					detailscriteria.add(Restrictions.in("group_name", stringarray[i1]));
//					@SuppressWarnings("unchecked")
//					List<host_group> data = detailscriteria
//							.setResultTransformer(Transformers.aliasToBean(host_group.class)).list();
//					for (host_group all : data) {
//						//System.out.println("Devive IP adressss : " + all.getIp_address());
//						array22.put(all.getIp_address());
//					}
//					//System.out.println("aray23:=" + array22);
//
//				}
//
//				jobj.put("forip", array22);
//			}
//
//			array2.put(jobj);
//
////				ProjectionList proList22 = Projections.projectionList();
////				proList22.add(Projections.property("action_name"), "action_name");
////				Criteria detailscriteria22 = getSession().createCriteria(siem_action_master.class)
////						.setProjection(proList22);
////				//detailscriteria22.add(Restrictions.eq("action_id", actionid));
////
////				siem_action_master dataList1 = (siem_action_master) detailscriteria22
////						.setResultTransformer(Transformers.aliasToBean(siem_action_master.class)).uniqueResult();
////				//System.out.println("DataSet isss :- " + dataList1);
////				if (dataList1 == null) {
////					//System.out.println("No entry");
////					name = "-";
////
////				} else {
////					//System.out.println("Match :- " + dataList1.getAction_name());
////					name = dataList1.getAction_name();
////				}
//
//			// jobj.put("actionname", name);
//
//			// jobj.put("action_id", objects1[6]);
////				array1.put(objects1[0]);
////
////				array1.put(objects1[1]);
////
////				array1.put(objects1[2]);
////				array1.put(objects1[3]);
////				array1.put(objects1[4]);
////				array1.put(objects1[5]);
////				
////				array1.put(objects1[6]);
//
//			// }
//
//		} catch (
//
//		Exception e) {
//			//System.out.println("Exception isuggestion: " + e);
//			e.printStackTrace();
//		}
//		//System.out.println("jsonarray suggestion" + array2);
//		return array2;
//	}

	@Override
	public JSONArray geteventcountlist() {
		// //System.out.println("Inside geteventcountlist");
		String n = "NA";
		String space = " ";
		String space1 = "-";
		JSONArray array = new JSONArray();
		JSONArray array11 = new JSONArray();
		HashMap<Integer, String> values = DeviceType.values;
		List<Object[]> lis1 = new ArrayList<>();
		try {

			Session s = getSession();

			String value = values.get(1);
			// //System.out.println("The Device Type =:- " + value);
			String[] stringarray = value.split("[~]+");
			int m = Integer.parseInt(stringarray[0]);
			int d = Integer.parseInt(stringarray[1]);
			int h = Integer.parseInt(stringarray[2]);
			// //System.out.println("stringarray[0]" + m + d + h);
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

			// //System.out.println("DB Type:::" +
			// environment.getRequiredProperty("jdbc.url"));
			String DBType = environment.getRequiredProperty("jdbc.url");
			if (DBType.contains("mysql")) {

				/*
				 * //System.out.println("Dashboard geteventcountlist " +
				 * "select TOP 10  l_threat, sum(l_count) as y3 from siem_events_merged_all  where r_time >'"
				 * + dateFormat.format(currentDatePlusOne) + "' and r_time < '" +
				 * dateFormat.format(date1) + "' and LOWER(l_threat) <>'" + n.toLowerCase() +
				 * "' and l_threat <>'" + space + "' and l_threat <>'" + space1 +
				 * "' and l_threat  is not null group by l_threat order by y3 DESC");
				 */
				Criteria crit = getSession().createCriteria(siem_events_merged_all.class);
				ProjectionList proListt = Projections.projectionList();

				proListt.add(Projections.property("l_threat"));

				proListt.add(Projections.sum("l_count"), "count");
				proListt.add(Projections.groupProperty("l_threat"));

				crit.setProjection(proListt);
				crit.addOrder(Order.desc("count"));

				crit.add(Restrictions.gt("r_time", currentDatePlusOne));
				crit.add(Restrictions.lt("r_time", date1));
				// crit.add(Restrictions.eq("l_flag", "false"));
				crit.add(Restrictions.ne("l_threat", n).ignoreCase());
//			crit.add(Restrictions.ne("l_threat", space));
//			crit.add(Restrictions.ne("l_threat", space1));
				crit.add(Restrictions.isNotNull("l_threat"));
				crit.add(Restrictions.sqlRestriction("l_threat REGEXP '^[A-Za-z]'"));
				// crit.setFirstResult(1);
				crit.setMaxResults(10);
				lis1 = crit.list();
			} else {

				Query query = getSession().createSQLQuery(
						"select TOP 10  l_threat, sum(l_count) as y3 from siem_events_merged_all  where r_time >'"
								+ dateFormat.format(currentDatePlusOne) + "' and r_time < '" + dateFormat.format(date1)
								+ "' and LOWER(l_threat) <>'" + n.toLowerCase() + "' and l_threat <>'" + space
								+ "' and l_threat <>'" + space1
								+ "' and l_threat  is not null group by l_threat order by y3 desc ");
				// //System.out.println("query of ip address:=" + query);
				lis1 = query.list();
			}
			for (Object[] objects1 : lis1) {

				JSONArray array1 = null;
				array1 = new JSONArray();
				siem_events_merged_all commandList1 = null;
				commandList1 = new siem_events_merged_all();
				if (objects1[0].toString().equalsIgnoreCase("NA")
						|| objects1[0].toString().equalsIgnoreCase("unknown")) {

				}

				else {

					array1.put("<a href='#' style='color: #71aaf1cc;'onclick='eventDetails11(\""
							+ objects1[0].toString() + "\")'>" + objects1[0] + "</a>");
					array1.put(objects1[1]);
					array11.put(array1);
				}
			}

		} catch (Exception e) {
			// //System.out.println("Exception in eventcount method: " + e);
			e.printStackTrace();
		}
		// //System.out.println("jsonarray geteventcountlist" + array11);
		return array11;
	}

	@Override
	public JSONArray geteventcountlist1() {
		// //System.out.println("Inside geteventcountlist");
		String n = "NA";
		String space = " ";
		JSONArray array = new JSONArray();
		JSONArray array11 = new JSONArray();
		HashMap<Integer, String> values = DeviceType.values;
		List<Object[]> lis1 = new ArrayList<>();

		try {
			String value = values.get(1);
			// //System.out.println("The Device Type =:- " + value);
			String[] stringarray = value.split("[~]+");
			int m = Integer.parseInt(stringarray[0]);
			int d = Integer.parseInt(stringarray[1]);
			int h = Integer.parseInt(stringarray[2]);
			// //System.out.println("stringarray[0]" + m + d + h);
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

			Session s = getSession();
			// //System.out.println("DB Type:::" +
			// environment.getRequiredProperty("jdbc.url"));
			String DBType = environment.getRequiredProperty("jdbc.url");
			if (DBType.contains("mysql")) {
				Criteria crit = getSession().createCriteria(siem_events_merged_all.class);
				ProjectionList proListt = Projections.projectionList();
				// proListt.add(Projections.property("r_time"));
				proListt.add(Projections.property("ip_address"));
				proListt.add(Projections.countDistinct("l_threat"));
				// proListt.add(Projections.count("l_threat"), "count");
				proListt.add(Projections.sum("l_count"), "count");

				proListt.add(Projections.groupProperty("ip_address"));
				// crit.addOrder(Order.desc("l_threat"));

				crit.setProjection(proListt);
				crit.addOrder(Order.desc("count"));
//			Calendar cal = Calendar.getInstance();
//			cal.add(Calendar.HOUR, -24);
//			Date date = cal.getTime();
//			Timestamp timestamp = new Timestamp(System.currentTimeMillis());
				// crit.add(Restrictions.gt("r_time", date));
				// crit.add(Restrictions.lt("r_time", timestamp));

				crit.add(Restrictions.gt("r_time", currentDatePlusOne));
				crit.add(Restrictions.lt("r_time", date1));
				// crit.add(Restrictions.eq("l_flag", "false"));
				crit.add(Restrictions.ne("ip_address", n).ignoreCase());
				crit.add(Restrictions.ne("ip_address", space));
				crit.add(Restrictions.isNotNull("ip_address"));

				crit.setMaxResults(10);
//			crit.add(Restrictions.ne("l_threat", "NA"));
				lis1 = crit.list();
			} else {
				Query query = getSession().createSQLQuery(
						"select TOP 10  ip_address, count(distinct l_threat) as y2,sum(l_count) as y3 from siem_events_merged_all  where r_time >'"
								+ dateFormat.format(currentDatePlusOne) + "' and r_time < '" + dateFormat.format(date1)
								+ "'and LOWER(ip_address) <>'" + n.toLowerCase() + "' and ip_address <>'" + space
								+ "' and ip_address  is not null group by ip_address order by y3 desc ");
				// //System.out.println("query of ip address:=" + query);
				lis1 = query.list();
			}
			for (Object[] objects1 : lis1) {

				JSONArray array1 = null;
				array1 = new JSONArray();
				siem_events_merged_all commandList1 = null;
				commandList1 = new siem_events_merged_all();
				if (objects1[0].toString().equalsIgnoreCase("NA")
						|| objects1[0].toString().equalsIgnoreCase("unknown")) {

				}

				else {
					array1.put("<a href='#' style='color:#71aaf1cc;' onclick='eventDetails12(\""
							+ objects1[0].toString() + "\")'>" + objects1[0] + "</a>");
					array1.put(objects1[1]);
					array1.put(objects1[2]);
					array11.put(array1);
				}
			}

		} catch (Exception e) {
			// //System.out.println("Exception in eventcount method: " + e);
			e.printStackTrace();
		}
		// //System.out.println("jsonarray" + array11);
		return array11;
	}

	@Override
	public JSONArray geteventcountlistsource() {
		// //System.out.println("Inside geteventcountlistsource");
		String n = "NA";
		String space = " ";
		String space1 = "-";
		// String pattern = "^[a-zA-Z0-9]+$";
		JSONArray array = new JSONArray();
		JSONArray array11 = new JSONArray();
		HashMap<Integer, String> values = DeviceType.values;
		List<Object[]> lis1 = new ArrayList<>();
		try {
			String value = values.get(1);
			// //System.out.println("The Device Type =:- " + value);
			String[] stringarray = value.split("[~]+");
			int m = Integer.parseInt(stringarray[0]);
			int d = Integer.parseInt(stringarray[1]);
			int h = Integer.parseInt(stringarray[2]);
			// //System.out.println("stringarray[0]" + m + d + h);
			SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");

			// //System.out.println("Current Date " + dateFormat.format(date1));
			Calendar c = Calendar.getInstance();
			Date date1 = c.getTime();
			c.setTime(date1);
			// Perform addition/subtraction

			c.add(Calendar.MONTH, -m);
			c.add(Calendar.DATE, -d);
			c.add(Calendar.HOUR, -h);

			Date currentDatePlusOne = c.getTime();

			Session s = getSession();
			// //System.out.println("DB Type:::" +
			// environment.getRequiredProperty("jdbc.url"));
			String DBType = environment.getRequiredProperty("jdbc.url");
			if (DBType.contains("mysql")) {
				Criteria crit = getSession().createCriteria(siem_events_merged_all.class);
				ProjectionList proListt = Projections.projectionList();

				proListt.add(Projections.property("l_source_ip"));
				proListt.add(Projections.countDistinct("l_threat"));

				proListt.add(Projections.sum("l_count"), "count");
				proListt.add(Projections.property("src_country"));

				proListt.add(Projections.groupProperty("l_source_ip"));
				proListt.add(Projections.groupProperty("src_country"));
				// crit.addOrder(Order.desc("l_threat"));

				crit.setProjection(proListt);
				crit.addOrder(Order.desc("count"));
//

				// Convert calendar back to Date

				crit.add(Restrictions.gt("r_time", currentDatePlusOne));
				crit.add(Restrictions.lt("r_time", date1));
				// crit.add(Restrictions.eq("l_flag", "false"));
				crit.add(Restrictions.ne("l_source_ip", n).ignoreCase());
				// crit.add(Restrictions.ne("l_source_ip", space));
				// crit.add(Restrictions.ne("l_source_ip", space1));
				crit.add(Restrictions.isNotNull("l_source_ip"));
				crit.add(Restrictions.sqlRestriction("l_source_ip REGEXP '^[A-Za-z0-9]'"));

				crit.setMaxResults(10);
				lis1 = crit.list();
			} else {
//			crit.add(Restrictions.ne("l_threat", "NA"));
				Query query = getSession().createSQLQuery(
						"select TOP 10  l_source_ip, count(distinct l_threat) as y2,sum(l_count) as y3,src_country  from siem_events_merged_all  where r_time >'"
								+ dateFormat.format(currentDatePlusOne) + "' and r_time < '" + dateFormat.format(date1)
								+ "' and LOWER(l_source_ip) <>'" + n.toLowerCase() + "' and l_source_ip <>'" + space
								+ "'and l_source_ip <>'" + space1
								+ "' and l_source_ip  is not null group by l_source_ip,src_country order by y3 desc ");
				// //System.out.println("query:=" + query);
				lis1 = query.list();
			}
			for (Object[] objects1 : lis1) {

				JSONArray array1 = null;
				array1 = new JSONArray();
				JSONObject jsonrow = new JSONObject();
				siem_events_merged_all commandList1 = null;
				commandList1 = new siem_events_merged_all();
				// //System.out.println("Source ip:=" + objects1[0].toString());
				if (objects1[0].toString().equalsIgnoreCase("NA") || objects1[0].toString() == ""
						|| objects1[0].toString().equalsIgnoreCase("unknown") || objects1[0] == null) {
					// //System.out.println("source ip is null");
				}

				else {
					jsonrow.put("ip", "<a href='#' style='color:#71aaf1cc;' onclick='eventDetailssource(\""
							+ objects1[0].toString() + "\")'>" + objects1[0] + "</a>");
					jsonrow.put("threat", objects1[1]);
					jsonrow.put("count", objects1[2]);
					if (objects1[3] == null || objects1[3].toString().equals("N/A") || objects1[3].toString() == "") {
						jsonrow.put("country", "NA");
					} else {
						jsonrow.put("country", objects1[3].toString().toLowerCase());

					}

					array11.put(jsonrow);
				}
			}

		} catch (Exception e) {
			// //System.out.println("Exception in eventcount method: " + e);
			e.printStackTrace();
		}
		// //System.out.println("jsonarray country of source" + array11);
		return array11;
	}

	@Override
	public JSONArray footerlistingview() {
		// //System.out.println("Inside footerdb");
		JSONObject jobj = null;
		JSONArray array = new JSONArray();
		JSONArray array1 = new JSONArray();

		try {

			Session s = getSession();

			Criteria crit = getSession().createCriteria(footerdb.class);
			ProjectionList proListt = Projections.projectionList();
			proListt.add(Projections.property("VERSION_NAME"));
			proListt.add(Projections.property("COMPANY"));
			proListt.add(Projections.property("VERSION"));
			proListt.add(Projections.property("WEBSITE"));
			proListt.add(Projections.property("YEAR"));

			crit.setProjection(proListt);

			Calendar cal = Calendar.getInstance();
			cal.add(Calendar.HOUR, -24);
			Date date = cal.getTime();
			Timestamp timestamp = new Timestamp(System.currentTimeMillis());
			// crit.add(Restrictions.gt("r_time", date));
			// crit.add(Restrictions.lt("r_time", timestamp));

			List<Object[]> lis1 = crit.list();
			for (Object[] objects1 : lis1) {

				footerdb commandList1 = null;
				commandList1 = new footerdb();
				jobj = new JSONObject();
				// jobj.put("name", "Emergency");
				jobj.put("VERSION_NAME", objects1[0]);

				jobj.put("COMPANY", objects1[1]);
				jobj.put("VERSION", objects1[2]);
				jobj.put("WEBSITE", objects1[3]);
				jobj.put("YEAR", objects1[4]);

				array1.put(jobj);

				// array11.put(array1);

			}

		} catch (Exception e) {
			// //System.out.println("Exception in footerdb method: " + e);
			e.printStackTrace();
		}
		// //System.out.println("jsonarray" + array1);
		return array1;
	}

	@Override
	public JSONArray suggestion(String ip, String event_threat, String event_action, String foripaddress,
			String source_ip, String source_port, String srno) {
		JSONArray array4 = new JSONArray();
		JSONArray array2 = new JSONArray();
		try {
			Random rand = new Random();

			// //System.out.println("Before Projection List ");
			Session s = getSession();
			String msg = "";
			String value = "";
			String param = "";
			String destination_ip = "";
			String destination_port = "";
			int srno1 = Integer.parseInt(srno);
			JSONArray array222 = new JSONArray();
			JSONArray array21 = new JSONArray();
			JSONArray array211 = new JSONArray();
			JSONArray array201 = new JSONArray();
			JSONArray array = null;
			array = new JSONArray();
			ProjectionList proList1 = Projections.projectionList();
			proList1.add(Projections.property("l_msg"), "l_msg");
			proList1.add(Projections.property("l_param"), "l_param");
			proList1.add(Projections.property("l_value"), "l_value");
			proList1.add(Projections.property("r_time"), "r_time");
			proList1.add(Projections.property("l_destination_ip"), "l_destination_ip");
			proList1.add(Projections.property("l_destination_port"), "l_destination_port");
			// crit.setProjection(Projections.distinct(proList));
			Criteria detailscriteria1 = getSession().createCriteria(siem_events_merged_all.class)
					.setProjection(Projections.distinct(proList1));
			detailscriteria1.add(Restrictions.in("sr_no", srno1));
			@SuppressWarnings("unchecked")
			List<siem_events_merged_all> data1 = detailscriteria1
					.setResultTransformer(Transformers.aliasToBean(siem_events_merged_all.class)).list();
			for (siem_events_merged_all all1 : data1) {
				// System.out.println("Devive IP adressss : " + all1.getL_msg() +
				// all1.getR_time());
				// array222.put(all1.getL_msg());
				// }
				// //System.out.println("aray23:=" + array222);

				Criteria crit = getSession().createCriteria(siem_action_for_events.class);
				String result = null;
				List array1 = new ArrayList<>();
				try {
					String[] stringarray = event_action.split("[,]+");
					for (int i1 = 0; i1 < stringarray.length; i1++) {
//						siem_action_for_events saveLogin1 = new siem_action_for_events();
						String ac_id = "Action" + rand.nextInt(1000) + "Id";
//						// saveLogin1.setSr_no(sr_no);
//						saveLogin1.setIp_address(ip);
//						saveLogin1.setParam(all1.getL_param());
//						saveLogin1.setValue(all1.getL_value());
//						saveLogin1.setSource_ip(source_ip);
//						saveLogin1.setSource_port(source_port);
//						saveLogin1.setAction_name(stringarray[i1]);
//						saveLogin1.setThreat(event_threat);
//						saveLogin1.setCount("1");
//
//						saveLogin1.setEvent_time(new java.sql.Timestamp(new Date().getTime()));
//						saveLogin1.setMsg(all1.getL_msg());
//						saveLogin1.setAction_id(ac_id);
//						saveLogin1.setL_date(all1.getR_time());
//						saveLogin1.setDestination_ip(all1.getL_destination_ip());
//						saveLogin1.setDestination_port(all1.getL_destination_port());

//						JSONObject object = new JSONObject();
//						object.put("actionname", "Create User Group");
//						object.put("actionid", ac_id.toString());
//						object.put("username", "testing");
//						object.put("password", "temp1234");
//						object.put("groupname", "temp");
//						object.put("processid", "");
//						object.put("message","Hello" );
//						object.put("servicename", "AnyDesk");
//						array222.put(object);
						array222.put(stringarray[i1] + "~" + ac_id.toString());
						msg = (all1.getL_msg());
						value = (all1.getL_value());
						param = (all1.getL_param());
						destination_ip = (all1.getL_destination_ip());
						destination_port = (all1.getL_destination_port());
						try {
							// getSession().save(saveLogin1);
							result = "success";
						} catch (Exception e) {
							// System.out.println("Exception in save login=" + e);
							e.printStackTrace();
						}

					}

				} catch (Exception e) {
					// System.out.println("Exception in save login=" + e);
					e.printStackTrace();
				}
			}
			JSONObject jobj = new JSONObject();

			JSONArray array22 = null;
			JSONArray array23 = new JSONArray();

			array22 = new JSONArray();
			// //System.out.println("foripaddress in dao:=" + foripaddress);
			String[] stringarray = foripaddress.split("[,]+");

//	        for (String a : stringarray) 
//	            //System.out.println("field"+a); 
			for (int i1 = 0; i1 < stringarray.length; i1++) {
				// //System.out.println(stringarray[i1]);
				if (stringarray[i1].equals("local")) {

					// add_device addInterfaceData = adminservice.getById(ip);

					Criteria crit = getSession().createCriteria(add_device.class);
					ProjectionList proList11 = Projections.projectionList();
					// proList11.add(Projections.property("device_ip"), "device_ip");
					proList11.add(Projections.property("device_type"), "device_type");
					proList11.add(Projections.property("city"), "city");
					proList11.add(Projections.property("country"), "country");
					proList11.add(Projections.property("location"), "location");
					proList11.add(Projections.property("customer"), "customer");
					proList11.add(Projections.property("sub_customer"), "sub_customer");
					proList11.add(Projections.property("region_name"), "region_name");

					crit.setProjection(proList11);
					crit.add(Restrictions.eq("device_ip", ip));
					List<Object[]> lis = crit.list();
					array201.put(ip);
					// //System.out.println("iplocal"+array201);
					int sr_no = 0;
					for (Object[] objects : lis) {

						jobj = new JSONObject();
						jobj.put("for_ipaddress11", array201);

						jobj.put("for_ip", ip);
						jobj.put("device_type", objects[0].toString());
						jobj.put("city", objects[1].toString());
						jobj.put("country", objects[2].toString());
						jobj.put("location", objects[3].toString());
						jobj.put("custmor", objects[4].toString());
						jobj.put("subcustomer", objects[5].toString());
						jobj.put("region", objects[6].toString());
						jobj.put("ac_id", array222);
						String sha = msg.substring(msg.indexOf("SHA256:") + 7, msg.length());

						// //System.out.println(
						// "data of servicesasa final" + msg.substring(msg.indexOf("SHA256:") + 7,
						// msg.length()));
						jobj.put("message", msg);
						jobj.put("msgsha", sha);
						jobj.put("param", param);
						jobj.put("value", value);
						jobj.put("threat", event_threat);
						jobj.put("source_ip", source_ip);
						jobj.put("source_port", source_port);
						jobj.put("destination_ip", destination_ip);
						jobj.put("destination_port", destination_port);
						jobj.put("ip_address", ip);

						array2.put(jobj);
					}

				}
				if (stringarray[i1].equals("all")) {

					ProjectionList proList = Projections.projectionList();
					proList.add(Projections.property("device_ip"), "device_ip");

					Criteria detailscriteria = getSession().createCriteria(add_device.class)
							.setProjection(Projections.distinct(proList));

					@SuppressWarnings("unchecked")
					List<add_device> data = detailscriteria
							.setResultTransformer(Transformers.aliasToBean(add_device.class)).list();
					for (add_device all : data) {
						JSONArray array11 = null;
						// //System.out.println("Devive IP : " + all.getDevice_ip());
						String ip1 = all.getDevice_ip();
						array21.put(all.getDevice_ip());

						Criteria crit = getSession().createCriteria(add_device.class);
						ProjectionList proList11 = Projections.projectionList();
						// proList11.add(Projections.property("device_ip"), "device_ip");
						proList11.add(Projections.property("device_type"), "device_type");
						proList11.add(Projections.property("city"), "city");
						proList11.add(Projections.property("country"), "country");
						proList11.add(Projections.property("location"), "location");
						proList11.add(Projections.property("customer"), "customer");
						proList11.add(Projections.property("sub_customer"), "sub_customer");
						proList11.add(Projections.property("region_name"), "region_name");

						crit.setProjection(proList11);
						crit.add(Restrictions.eq("device_ip", ip1));
						List<Object[]> lis = crit.list();

						int sr_no = 0;
						for (Object[] objects : lis) {

							jobj = new JSONObject();
							jobj.put("for_ip", ip1);
							jobj.put("device_type", objects[0].toString());
							jobj.put("city", objects[1].toString());
							jobj.put("country", objects[2].toString());
							jobj.put("location", objects[3].toString());
							jobj.put("custmor", objects[4].toString());
							jobj.put("subcustomer", objects[5].toString());
							jobj.put("region", objects[6].toString());
							jobj.put("ac_id", array222);
							jobj.put("for_ipaddress11", array21);
							String sha = msg.substring(msg.indexOf("SHA256:") + 7, msg.length());

							// //System.out.println("data of servicesasa final"
							// + msg.substring(msg.indexOf("SHA256:") + 7, msg.length()));
							jobj.put("message", msg);
							jobj.put("msgsha", sha);
							jobj.put("param", param);
							jobj.put("value", value);
							jobj.put("threat", event_threat);
							jobj.put("source_ip", source_ip);
							jobj.put("source_port", source_port);
							jobj.put("destination_ip", destination_ip);
							jobj.put("destination_port", destination_port);
							jobj.put("ip_address", ip);

							array2.put(jobj);
						}

					}

					// //System.out.println("aray22sdads:=" + array);

				}
				if (stringarray[i1].equals("grp_1") || stringarray[i1].equals("grp_2")
						|| stringarray[i1].equals("grp_3")) {
					ProjectionList proList = Projections.projectionList();
					proList.add(Projections.property("ip_address"), "ip_address");
					// crit.setProjection(Projections.distinct(proList));
					Criteria detailscriteria = getSession().createCriteria(host_group.class)
							.setProjection(Projections.distinct(proList));
					detailscriteria.add(Restrictions.in("group_name", stringarray[i1]));
					@SuppressWarnings("unchecked")
					List<host_group> data = detailscriteria
							.setResultTransformer(Transformers.aliasToBean(host_group.class)).list();
					for (host_group all : data) {
						JSONArray array3 = null;
						// //System.out.println("Devive IP adressss : " + all.getIp_address());
						String ip1 = all.getIp_address();
						array211.put(all.getIp_address());
						Criteria crit = getSession().createCriteria(add_device.class);
						ProjectionList proList11 = Projections.projectionList();
						// proList11.add(Projections.property("device_ip"), "device_ip");
						proList11.add(Projections.property("device_type"), "device_type");
						proList11.add(Projections.property("city"), "city");
						proList11.add(Projections.property("country"), "country");
						proList11.add(Projections.property("location"), "location");
						proList11.add(Projections.property("customer"), "customer");
						proList11.add(Projections.property("sub_customer"), "sub_customer");
						proList11.add(Projections.property("region_name"), "region_name");

						crit.setProjection(proList11);
						crit.add(Restrictions.eq("device_ip", ip1));
						List<Object[]> lis = crit.list();

						int sr_no = 0;
						for (Object[] objects : lis) {

							jobj = new JSONObject();
							jobj.put("for_ip", ip1);
							jobj.put("device_type", objects[0].toString());
							jobj.put("city", objects[1].toString());
							jobj.put("country", objects[2].toString());
							jobj.put("location", objects[3].toString());
							jobj.put("custmor", objects[4].toString());
							jobj.put("subcustomer", objects[5].toString());
							jobj.put("region", objects[6].toString());
							jobj.put("ac_id", array222);
							jobj.put("for_ipaddress11", array211);
							String sha = msg.substring(msg.indexOf("SHA256:") + 7, msg.length());

							// //System.out.println("data of servicesasa final"
							// + msg.substring(msg.indexOf("SHA256:") + 7, msg.length()));
							jobj.put("message", msg);
							jobj.put("msgsha", sha);
							jobj.put("param", param);
							jobj.put("value", value);
							jobj.put("threat", event_threat);
							jobj.put("source_ip", source_ip);
							jobj.put("source_port", source_port);
							jobj.put("destination_ip", destination_ip);
							jobj.put("destination_port", destination_port);
							jobj.put("ip_address", ip);

							array2.put(jobj);
						}

					}

				}

			}

		} catch (

		Exception e) {
			// System.out.println("Exception isuggestion: " + e);
			e.printStackTrace();
		}
		// //System.out.println("jsonarray suggestion" + array2);
		return array2;

	}

	@Override
	public JSONArray geteventactiondatailslistcount() {
		// //System.out.println("Inside geteventactiondatailslistcount");

		JSONArray array = new JSONArray();
		JSONArray array11 = new JSONArray();
		HashMap<Integer, String> values = DeviceType.values;
		try {

			Session s = getSession();

			Criteria crit = getSession().createCriteria(siem_event_action_list.class);
			ProjectionList proListt = Projections.projectionList();
			proListt.add(Projections.property("l_date"));
			proListt.add(Projections.property("ip_address"));
			proListt.add(Projections.property("l_threat"));
			proListt.add(Projections.property("l_action"));
			proListt.add(Projections.property("l_ac_id"));
			proListt.add(Projections.property("source_ip"));
			proListt.add(Projections.property("destination_ip"));
			// crit.addOrder(Order.desc("l_threat"));

			crit.setProjection(proListt);

			String value = values.get(1);
			// //System.out.println("The Device Type =:- " + value);
			String[] stringarray = value.split("[~]+");
			int m = Integer.parseInt(stringarray[0]);
			int d = Integer.parseInt(stringarray[1]);
			int h = Integer.parseInt(stringarray[2]);
			// //System.out.println("stringarray[0]" + m + d + h);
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

			List<Object[]> lis1 = crit.list();
			int count = 0;
			for (Object[] objects1 : lis1) {
				count++;
				JSONArray array1 = null;
				array1 = new JSONArray();
				siem_event_action_list commandList1 = null;
				commandList1 = new siem_event_action_list();
				if (objects1[1].toString().equalsIgnoreCase("NA")
						|| objects1[1].toString().equalsIgnoreCase("unknown")) {

				}

				else {

					array1.put(objects1[0]);
					array1.put(objects1[1]);
					array1.put(objects1[2]);
					array1.put(objects1[5]);
					array1.put(objects1[6]);
					array1.put(
							"<a href='#'  data-toggle='modal' data-target='#editUseraction'onclick='eventactionDetails12(\""
									+ objects1[4].toString() + "\")'>" + objects1[3] + "</a>");

					array1.put("<a href='#'  data-toggle='modal' onclick='DiscardAction(\"" + objects1[4].toString()
							+ "\",\"" + objects1[1].toString() + "\",\"" + count + "\")'> Discard &nbsp;<span id='"
							+ count + "'style='display: none'><i class='fa fa-refresh fa-spin fa-10x'></i></span></a>");

					// array1.put(objects1[3]);
					// array1.put(objects1[4]);

					array11.put(array1);
				}
			}

		} catch (Exception e) {
			// System.out.println("Exception in eventcount method: " + e);
			e.printStackTrace();
		}
		// //System.out.println("jsonarray" + array11);
		return array11;
	}

	@Override
	public JSONArray getListingaction(String ip, String rule, String range, String range1,HttpSession session) {

		int range22 = Integer.parseInt(range);
		int range33 = Integer.parseInt(range1);
		int percentage = 0;
		double total_per = 0.0;
		double per = 0;
		JSONArray array = new JSONArray();
		JSONArray array11 = new JSONArray();

		String types = "";
		// HashMap<String, List<String>>hm = null;

		HashMap<Integer, String> values = DeviceType.values;
		HashMap<Integer, String> l_level = DeviceType.l_level;
		try {
			String branch=session.getAttribute("parameter").toString();
			branch=branch.replaceAll(",", "','");
		
		
			Query query=getSession().createSQLQuery("select device_ip from add_device where location IN ('"+branch+"')");
			ArrayList ip5=  (ArrayList) query.list();
			System.out.println("ip list!!!!"+ip5);
			HashMap<String, String> hm = DeviceType.hm;

			Session s = getSession();

			Criteria crit = getSession().createCriteria(siem_events_merged_all.class);
			ProjectionList proListt = Projections.projectionList();
			proListt.add(Projections.property("r_time"));
			proListt.add(Projections.property("ip_address"));
			// proList.add(Projections.property("l_datasource"));
			proListt.add(Projections.property("l_source_ip"));
			proListt.add(Projections.property("l_destination_ip"));
			proListt.add(Projections.property("l_param"));
			proListt.add(Projections.property("l_value"));
			proListt.add(Projections.property("l_msg"));
			proListt.add(Projections.property("l_count"));
			proListt.add(Projections.property("l_threat"));
			proListt.add(Projections.property("l_facility"));
			proListt.add(Projections.property("l_severity"));
			proListt.add(Projections.property("l_protocol"));
			proListt.add(Projections.property("l_destination_port"));
			proListt.add(Projections.property("sr_no"));
			proListt.add(Projections.property("l_level"));
			proListt.add(Projections.property("l_source_port"));
			proListt.add(Projections.property("tip_id"));
			proListt.add(Projections.property("l_hash"));

			crit.setProjection(proListt);
			// Query query =s.createQuery("from siem_events_merged_all ORDER BY r_time DESC
			// ");
			crit.addOrder(Order.desc("r_time"));

			String value = values.get(1);
			String l_level70 = l_level.get(1);
			// //System.out.println("The Device Type =:- " + value);
			String[] stringarray1 = value.split("[~]+");
			int m = Integer.parseInt(stringarray1[0]);
			int d = Integer.parseInt(stringarray1[1]);
			int h = Integer.parseInt(stringarray1[2]);

			String[] stringarray222 = l_level70.split("[~]+");
			String l = stringarray222[0];
			String p = stringarray222[1];

			SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");

			Calendar c = Calendar.getInstance();

			Date dateold = c.getTime();
			c.add(Calendar.SECOND, 10);
			Date date1 = c.getTime();
			c.setTime(dateold);
			// Perform addition/subtraction

			c.add(Calendar.MONTH, -m);
			c.add(Calendar.DATE, -d);
			c.add(Calendar.HOUR, -h);

			// Convert calendar back to Date
			Date currentDatePlusOne = c.getTime();
			crit.add(Restrictions.in("ip_address", ip5));
			crit.add(Restrictions.ge("l_level", p));
			crit.add(Restrictions.gt("r_time", currentDatePlusOne));
			crit.add(Restrictions.lt("r_time", date1));
			crit.add(Restrictions.eq("l_flag", "false"));
			crit.setFirstResult(range22);
			crit.setMaxResults(range33);

			if ((ip == null) || (ip.equals(""))) {
			} else {
				if (ip.equalsIgnoreCase("all")) {

				}
				if (!ip.equalsIgnoreCase("all")) {

					crit.add(Restrictions.eq("ip_address", ip));

				}
			}

			if ((rule == null) || (rule.equals(""))) {
			} else {
				if (!(rule == null)) {

					crit.add(Restrictions.eq("l_threat", rule));

				}
			}

			List<Object[]> lis1 = crit.list();

			for (Object[] objects1 : lis1) {
				String name = "";
				String id = "";
				JSONArray array1 = null;
				array1 = new JSONArray();
				siem_events_merged_all commandList1 = null;
				commandList1 = new siem_events_merged_all();

				JSONObject jsonrow = new JSONObject();
				jsonrow.put("date", objects1[0]);
				jsonrow.put("ip", objects1[1]);

				String ip11 = objects1[1].toString();

				String d_type = hm.get(ip11);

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
				} else {
					jsonrow.put("sourceip",
							"<a href='#'  style='color:#60a3e8'  data-target='#modal-editdevice' data-toggle='modal' onclick='viewsourceip(\""
									+ objects1[2].toString() + "\")'>" + objects1[2].toString() + "</a>");
				}

//				if (objects1[3].toString().equalsIgnoreCase("NA")) {
//					jsonrow.put("destionip", objects1[1]);
//				} else {
//					jsonrow.put("destionip", objects1[3]);
//				}
				jsonrow.put("destionip", objects1[3]);
				jsonrow.put("rule", objects1[8].toString());
				jsonrow.put("param", objects1[4]);

				if (objects1[5] == null || objects1[5].equals(" ")) {

					jsonrow.put("value", "NA");
				} else {

					String pattern = ".*T[^u]\\d+\\..*";
					String pattern1 = ".*T[^u]\\d+";

					if (objects1[5].toString().matches(pattern) || objects1[5].toString().matches(pattern1)) {
						jsonrow.put("value",
								"<a style='color:#60a3e8'  data-target='#modal-editdevice' data-toggle='modal' onclick='viewRule(\""
										+ objects1[5].toString() + "\")'>" + objects1[5].toString() + "</a>");
					} else {

						jsonrow.put("value", objects1[5].toString());
					}

				}
				jsonrow.put("count", objects1[7]);
				jsonrow.put("msg", objects1[6]);
				jsonrow.put("action",
						"<a href='#' data-toggle='modal' data-target='#editUser'onclick='suggestiopnDetails(\""
								+ objects1[1] + "\",\"" + objects1[2] + "\", \"" + objects1[8] + "\",\"" + objects1[11]
								+ "\",\"" + objects1[15] + "\",\"" + objects1[3] + "\",\"" + objects1[12] + "\",\""
								+ objects1[4] + "\",\"" + objects1[13] + "\")'>" + '+' + "</a>");

				String level1;
				String isLevel = "";
				if (objects1[14] == null) {
					level1 = "0";

				} else {
					level1 = objects1[14].toString();

					total_per = Double.parseDouble(level1) / 8;

					percentage = (int) (total_per * 100);

				}
				jsonrow.put("level", percentage);
				if (!objects1[16].toString().equalsIgnoreCase("NA")) {

					Criteria crit1 = getSession().createCriteria(siem_tip.class);
					ProjectionList proListt1 = Projections.projectionList();
					proListt1.add(Projections.property("data"));
					proListt1.add(Projections.property("IP"));

					crit1.setProjection(proListt1);

					crit1.add(Restrictions.eq("sr_no", Integer.parseInt(objects1[16].toString())));

					List<Object[]> lis11 = crit1.list();
					for (Object[] objects11 : lis11) {

						jsonrow.put("ioc", "Compromised " + objects11[0] + " found in the event.");

					}

				} else {
					jsonrow.put("ioc", "NA");
				}

				array11.put(jsonrow);

			}

		} catch (Exception e) {
			System.out.println("Exception in getListingaction  method: " + e);
			e.printStackTrace();
		}

		return array11;
	}

	@Override
	public JSONArray getactiondetailslist(String action_idd) {
		// //System.out.println("Inside getactiondetailslist");
		// //System.out.println("Actionidd" + action_idd);
		JSONObject jobj = null;

		JSONArray array = new JSONArray();
		JSONArray array11 = new JSONArray();

		try {

			Session s = getSession();

			Criteria crit = getSession().createCriteria(siem_action_for_events.class);
			ProjectionList proListt = Projections.projectionList();
			proListt.add(Projections.property("l_date"));
			proListt.add(Projections.property("ip_address"));
			proListt.add(Projections.property("param"));
			proListt.add(Projections.property("source_ip"));
			proListt.add(Projections.property("source_port"));
			proListt.add(Projections.property("threat"));
			proListt.add(Projections.property("value"));
			proListt.add(Projections.property("msg"));
			proListt.add(Projections.property("action_name"));

			crit.setProjection(proListt);
			// crit.addOrder(Order.desc("count"));
			Calendar cal = Calendar.getInstance();
			cal.add(Calendar.HOUR, -24);
			Date date = cal.getTime();
			Timestamp timestamp = new Timestamp(System.currentTimeMillis());
			crit.add(Restrictions.eq("action_id", action_idd));

			List<Object[]> lis1 = crit.list();
			for (Object[] objects1 : lis1) {

				JSONArray array1 = null;
				array1 = new JSONArray();
				jobj = new JSONObject();

				siem_action_for_events commandList1 = null;
				commandList1 = new siem_action_for_events();

				jobj.put("Date1", objects1[0]);
				jobj.put("ip1", objects1[1]);
				jobj.put("param1", objects1[2]);
				jobj.put("source_ip1", objects1[3]);
				jobj.put("source_port1", objects1[4]);
				jobj.put("threat1", objects1[5]);
				jobj.put("value1", objects1[6]);
				jobj.put("msg1", objects1[7]);
				jobj.put("action1", objects1[8]);

				array11.put(jobj);
			}

		} catch (Exception e) {
			// System.out.println("Exception in eventcount method: " + e);
			e.printStackTrace();
		}
		// //System.out.println("jsonarray" + array11);
		return array11;
	}

	@Override
	public JSONArray getmappingdao() {
		// //System.out.println("Inside ips:=" + ip);
		// //System.out.println("Inside rules:-" + rule);

		JSONArray array = new JSONArray();
		JSONArray array11 = new JSONArray();
		// //System.out.println("Inside the getthreaViewer ...!!!");
		String types = "";
		// HashMap<String, List<String>>hm = null;

		HashMap<Integer, String> values = DeviceType.values;
		try {
			HashMap<String, String> hm = DeviceType.hm;
			// //System.out.println("Before Projection List ");
			Session s = getSession();

			Criteria crit = getSession().createCriteria(siem_events_merged_all.class);
			ProjectionList proListt = Projections.projectionList();
			// proListt.add(Projections.property("r_time"));

			proListt.add(Projections.property("l_source_ip"));

			proListt.add(Projections.sum("l_count"), "count");

			proListt.add(Projections.groupProperty("l_source_ip"));
			crit.setProjection(proListt);

			// crit.addOrder(Order.desc("r_time"));

			String value = values.get(1);
			// //System.out.println("The Device Type =:- " + value);
			String[] stringarray1 = value.split("[~]+");
			int m = Integer.parseInt(stringarray1[0]);
			int d = Integer.parseInt(stringarray1[1]);
			int h = Integer.parseInt(stringarray1[2]);
			// //System.out.println("stringarray[0]" + m + d + h);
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

			// //System.out.println("Updated Datevccxzcz of source ip " +
			// dateFormat.format(currentDatePlusOne));
			crit.add(Restrictions.gt("r_time", currentDatePlusOne));
			crit.add(Restrictions.lt("r_time", date1));
			crit.add(Restrictions.eq("l_flag", "false"));
			// crit.add(Restrictions.gt("l_level", "5"));

			List<Object[]> lis1 = crit.list();
			for (Object[] objects1 : lis1) {
				String name = "";
				String id = "";
				JSONArray array1 = null;
				array1 = new JSONArray();
				JSONArray array2 = null;
				array2 = new JSONArray();
				siem_events_merged_all commandList1 = null;

				JSONObject jsonrow = new JSONObject();

				String srip11 = objects1[0].toString();
				String count = objects1[1].toString();
				// //System.out.println("srip of srip:="+srip11);
				// String desip11 = objects1[3].toString();
				Criteria crit1 = getSession().createCriteria(toptalker_domains.class);
				ProjectionList proListt1 = Projections.projectionList();
				proListt1.add(Projections.property("domain_ip"));
				proListt1.add(Projections.property("domain_city"));
				proListt1.add(Projections.property("domain_lat"));
				proListt1.add(Projections.property("domain_lon"));

				crit1.setProjection(proListt1);

				crit1.add(Restrictions.eq("domain_ip", srip11));

				List<Object[]> lis11 = crit1.list();
				for (Object[] objects11 : lis11) {

					jsonrow.put("name1", objects11[1]);

					String count1 = objects11[1] + "(" + count + ")";

					jsonrow.put("name", count1);

					array2.put(objects11[2]);
					array2.put(objects11[3]);
					// //System.out.println("array:=="+array2);
					jsonrow.put("latLng", array2);

					jsonrow.put("Count", count);

					// array1.put(isLevel);
					array11.put(jsonrow);

				}
			}

		} catch (

		Exception e) {
			// System.out.println("Exception in ApplicationUserController
			// getCommandReportDao method: " + e);
			e.printStackTrace();
		}
		// //System.out.println("jsonarray" + array11);
		return array11;
	}

	@Override
	public JSONArray getvaluesdetails(String values) {
		List<mitre_rule_set> finalList = new ArrayList();
		JSONArray jarray = new JSONArray();
		JSONArray array1 = new JSONArray();

		try {

			// //System.out.println("Before Projection List " + values);
			Session s = getSession();

			// //System.out.println("s =" + s);
			Criteria crit = getSession().createCriteria(mitre_rule_set.class);
			crit = crit.setProjection(
					Projections.projectionList().add(Projections.property("ID")).add(Projections.property("Name"))
							.add(Projections.property("Data_Source")).add(Projections.property("Platforms"))
							.add(Projections.property("Detection")).add(Projections.property("Description"))
							.add(Projections.property("Tactic")).add(Projections.property("Defense_Bypassed")));
			crit.add(Restrictions.eq("ID", values));
			@SuppressWarnings("unchecked")
			List<Object[]> lis = crit.list();
			// //System.out.println("list.szie:" + lis.size());
			JSONArray jarray1 = null;
			jarray1 = new JSONArray();
			if (lis.size() != 0) {

				for (Object[] objects : lis) {

					add_rule dataSet = new add_rule();
					String msg = objects[0].toString().replaceAll("%", "");

					// //System.out.println("IDD:" + objects[0].toString());
					if (objects[0].toString() == null || objects[0].toString() == "") {
						jarray1.put("NA" + "#");
					} else {
						jarray1.put(objects[0].toString() + "#");
					}

					if (objects[1].toString() == null || objects[1].toString() == "") {
						jarray1.put("NA" + "#");
					} else {
						jarray1.put(objects[1].toString() + "#");
					}
					if (objects[2].toString() == null || objects[2].toString() == "") {
						jarray1.put("NA" + "#");
					} else {
						jarray1.put(objects[2].toString() + "#");
					}
					if (objects[3].toString() == null || objects[3].toString() == "") {
						jarray1.put("NA" + "#");
					} else {
						jarray1.put(objects[3].toString() + "#");
					}
					if (objects[4].toString() == null || objects[4].toString() == "") {
						jarray1.put("NA" + "#");
					} else {
						jarray1.put(objects[4].toString() + "#");
					}

					if (objects[5].toString() == null || objects[5].toString() == "") {
						jarray1.put("NA" + "#");
					} else {
						jarray1.put(objects[5].toString() + "#");
					}
					if (objects[6].toString() == null || objects[6].toString() == "") {
						jarray1.put("NA" + "#");
					} else {
						jarray1.put(objects[6].toString() + "#");
					}
					if (objects[7].toString() == null || objects[7].toString() == "") {
						jarray1.put("NA");
					} else {
						jarray1.put(objects[7].toString());
					}

				}
			} else {
				jarray1.put("NA" + "#");
				jarray1.put("NA" + "#");
				jarray1.put("NA" + "#");
				jarray1.put("NA" + "#");
				jarray1.put("NA" + "#");
				jarray1.put("NA" + "#");
				jarray1.put("NA" + "#");
				jarray1.put("NA");
			}
			jarray.put(jarray1);
			// //System.out.println(jarray);
			// finalList.add(dataSet);

		} catch (Exception e) {
			// System.out.println("Exception in ApplicationUserController
			// getCommandReportDao method: " + e);
			e.printStackTrace();
		}

		return jarray;
	}

	@Override
	public String checkipServicesdao(String ip) {

		String result = "";
		try {
			Session s = getSession();
			// //System.out.println("s =" + s);
			Criteria crit = getSession().createCriteria(add_device.class);
			ProjectionList proList = Projections.projectionList();
			proList.add(Projections.property("device_ip"), "device_ip");
			crit.setProjection(Projections.distinct(proList));
			crit.add(Restrictions.eq("device_ip", ip));
			@SuppressWarnings("unchecked")
			List<add_device> lisparam = crit.setResultTransformer(Transformers.aliasToBean(add_device.class)).list();

			if (lisparam.size() != 0) {

				result = "success";

			} else {
				result = "fail";
			}

		} catch (Exception e) {
			// System.out.println("[ERROR IN ALL DEVICES DAOIMPL !!] " + e);
			e.printStackTrace();
		}
		return result;

	}

	@Override
	public void deleteActionDao(String action_id) {
		try {
			Query q = getSession().createQuery("delete from siem_action_for_events where action_id=:action_id ");
			q.setParameter("action_id", action_id);
			int i = q.executeUpdate();
		} catch (Exception e) {
			e.printStackTrace();
		}

	}

	@Override
	public JSONArray geteventuserListing1(String FromDate, String ToDate, String typeName, String subtype) {

		JSONArray jarray = new JSONArray();
		JSONArray array1 = new JSONArray();
		// //System.out.println(
		// "Inside the UserAuthenticationList...!!!" + FromDate + ":" + ToDate + " " +
		// typeName + " " + subtype);

		try {

			Session s = getSession();
			subtype = subtype.replaceAll(",", "','");

			/* ArrayList<String> arraylist = new ArrayList<>(); */
			// //System.out.println("geteventuserListing1 "+"SELECT DISTINCT
			// l_value,COUNT(l_value) FROM siem_events_merged_all WHERE r_time>='" +
			// FromDate+ "' AND r_time<='" + ToDate + "' AND l_threat='" + typeName + "' AND
			// l_subtype IN ('"+ subtype+ "') GROUP BY l_value HAVING COUNT(l_value)>0 ORDER
			// BY COUNT(l_value) DESC LIMIT 10");
			List<Object[]> list = getSession().createSQLQuery(
					"SELECT DISTINCT l_value,COUNT(l_value) FROM siem_events_merged_all WHERE  r_time>='" + FromDate
							+ "'AND l_value != 'NA' AND l_value!='-' AND r_time<='" + ToDate + "' AND l_threat='"
							+ typeName + "' AND l_subtype IN ('" + subtype
							+ "') GROUP BY l_value HAVING COUNT(l_value)>0 ORDER BY COUNT(l_value) DESC LIMIT 10")
					.list();

			for (Object[] objects : list) {

				JSONArray jarray1 = null;
				jarray1 = new JSONArray();

				jarray1.put(objects[0].toString());
				jarray1.put(objects[1].toString());

				/*
				 * //System.out.println("object 2 in geteventuserListing1: " +
				 * objects[2].toString()); arraylist.add(objects[2].toString());
				 */
				/*
				 * if (objects[2].toString().equalsIgnoreCase("LoginSuccess")) {
				 * jarray1.put("Login Successful"); } else if
				 * (objects[2].toString().equalsIgnoreCase("LoginFailed")) {
				 * jarray1.put("Login Failed"); }
				 */

				/*
				 * jarray1.put(objects[3].toString()); jarray1.put(objects[4].toString());
				 * jarray1.put(objects[5].toString()); if (objects[6].toString().contains(","))
				 * { jarray1.put("Multiple ports"); } else { jarray1.put(objects[6].toString());
				 * } // jarray1.put(objects[6].toString()); //
				 * jarray1.put(objects[7].toString()); if
				 * (objects[7].toString().equalsIgnoreCase("NA")) { jarray1.put(objects[1]); }
				 * else { jarray1.put(objects[7]); } if (objects[8].toString().contains(",")) {
				 * jarray1.put("Multiple ports"); } else { jarray1.put(objects[8].toString()); }
				 * jarray1.put(objects[9].toString()); jarray1.put(objects[10].toString());
				 * jarray1.put(objects[11].toString()); jarray1.put(objects[12].toString());
				 * jarray1.put(objects[13].toString()); jarray1.put(objects[14].toString());
				 * jarray1.put(objects[15].toString()); jarray1.put(objects[16].toString());
				 * jarray1.put(objects[17].toString());
				 */

				jarray.put(jarray1);
				// //System.out.println(jarray);
				// finalList.add(dataSet);

			}
			/*
			 * String listData = null; if (arraylist.contains("LoginFailed") &&
			 * arraylist.contains("LoginSuccess")) { listData = "LoginSuccess,LoginFailed";
			 * } else { listData = "notMatch"; } //System.out.println("listData == " +
			 * listData);
			 */
		} catch (Exception e) {
			// System.out.println("Exception in MitreListReport getCommandReportDao method:
			// " + e);
			e.printStackTrace();
		}
		// //System.out.println("jsonarray" + jarray);
		return jarray;

	}

	@Override
	public JSONArray getsourceIpList(String fromDate, String toDate, String typeName, String subtype) {

		JSONArray jarray = new JSONArray();
		JSONArray array1 = new JSONArray();
		// //System.out.println("Inside the getsourceIpList...!!!" + fromDate + ":" +
		// toDate + " " + typeName + " " + subtype);

		try {

			Session s = getSession();
			subtype = subtype.replaceAll(",", "','");
			// //System.out.println("getsourceIpList "+"SELECT DISTINCT
			// l_source_ip,COUNT(l_source_ip) FROM siem_events_merged_all WHERE r_time>='"+
			// fromDate + "' AND r_time<='" + toDate + "' AND l_threat='" + typeName + "'
			// AND l_subtype IN ('" + subtype + "') GROUP BY l_source_ip HAVING
			// COUNT(l_source_ip)>0 ORDER BY COUNT(l_source_ip) DESC LIMIT 10");
			List<Object[]> list = getSession().createSQLQuery(
					"SELECT DISTINCT l_source_ip,COUNT(l_source_ip) FROM siem_events_merged_all WHERE l_source_ip != 'NA' AND l_source_ip != '-' AND r_time>='"
							+ fromDate + "'  AND r_time<='" + toDate + "' AND l_threat='" + typeName
							+ "' AND l_subtype IN ('" + subtype
							+ "') GROUP BY l_source_ip HAVING COUNT(l_source_ip)>0 ORDER BY COUNT(l_source_ip) DESC LIMIT 10")
					.list();

			for (Object[] objects : list) {

				JSONArray jarray1 = null;
				jarray1 = new JSONArray();
				jarray1.put(objects[0].toString());
				jarray1.put(objects[1].toString());
				/*
				 * // //System.out.println("object 2 is: "+objects[2].toString()); if
				 * (objects[2].toString().equalsIgnoreCase("LoginSuccess")) {
				 * jarray1.put("Login Successful"); } else if
				 * (objects[2].toString().equalsIgnoreCase("LoginFailed")) {
				 * jarray1.put("Login Failed"); }
				 */

				/*
				 * jarray1.put(objects[3].toString()); jarray1.put(objects[4].toString());
				 * jarray1.put(objects[5].toString()); if (objects[6].toString().contains(","))
				 * { jarray1.put("Multiple ports"); } else { jarray1.put(objects[6].toString());
				 * } // jarray1.put(objects[6].toString()); //
				 * jarray1.put(objects[7].toString()); if
				 * (objects[7].toString().equalsIgnoreCase("NA")) { jarray1.put(objects[1]); }
				 * else { jarray1.put(objects[7]); } if (objects[8].toString().contains(",")) {
				 * jarray1.put("Multiple ports"); } else { jarray1.put(objects[8].toString()); }
				 * jarray1.put(objects[9].toString()); jarray1.put(objects[10].toString());
				 * jarray1.put(objects[11].toString()); jarray1.put(objects[12].toString());
				 * jarray1.put(objects[13].toString()); jarray1.put(objects[14].toString());
				 * jarray1.put(objects[15].toString()); jarray1.put(objects[16].toString());
				 * jarray1.put(objects[17].toString());
				 */

				jarray.put(jarray1);
				// //System.out.println(jarray);
				// finalList.add(dataSet);

			}
		} catch (Exception e) {
			// System.out.println("Exception in getsourceIpList getCommandReportDao method:
			// " + e);
			e.printStackTrace();
		}
		// //System.out.println("jsonarray of getsourceIpList" + jarray);
		return jarray;

	}

	@Override
	public JSONArray shareeventuserlist(String fromDate, String toDate) {

		JSONArray jarray = new JSONArray();
		JSONArray array1 = new JSONArray();
		// //System.out.println("Inside the shareeventuserlist...!!!" + fromDate + ":" +
		// toDate);

		try {
			List<Object[]> list = getSession().createSQLQuery(
					"SELECT DISTINCT l_value,COUNT(l_value) FROM siem_events_merged_all WHERE  r_time>='" + fromDate
							+ "'  AND r_time<='" + toDate
							+ "' AND l_threat='Network file access' GROUP BY l_value HAVING COUNT(l_value)>0 ORDER BY COUNT(l_value) DESC LIMIT 10")
					.list();
			for (Object[] objects : list) {
				JSONArray jarray1 = null;
				jarray1 = new JSONArray();
				jarray1.put(objects[0].toString());
				jarray1.put(objects[1].toString());
				jarray.put(jarray1);
			}

		} catch (Exception e) {
			// System.out.println("Exception in shareeventuserlist getCommandReportDao
			// method: " + e);
			e.printStackTrace();
		}
		// //System.out.println("jsonarray shareeventuserlist" + jarray);
		return jarray;

	}

	@Override
	public JSONArray sharesourceIpList(String fromDate, String toDate) {
		JSONArray finalArray = new JSONArray();
		JSONArray jarray = new JSONArray();
		JSONArray array1 = new JSONArray();
		// System.out.println("Inside the sharesourceIpList...!!!" + fromDate + ":" +
		// toDate);

		try {

			Session s = getSession();
			// subtype = subtype.replaceAll(",", "','");

			List<Object[]> list = getSession().createSQLQuery(
					"SELECT DISTINCT l_source_ip,COUNT(l_source_ip) FROM siem_events_merged_all WHERE  r_time>='"
							+ fromDate + "'  AND r_time<='" + toDate
							+ "' AND l_threat='Network file access' GROUP BY l_source_ip HAVING COUNT(l_source_ip)>0 ORDER BY COUNT(l_source_ip) DESC LIMIT 10")
					.list();

			for (Object[] objects : list) {

				JSONArray jarray1 = null;
				jarray1 = new JSONArray();
				jarray1.put(objects[0].toString());
				jarray1.put(objects[1].toString());

				jarray.put(jarray1);

			}

		} catch (Exception e) {
			// System.out.println("Exception in sharesourceIpList getCommandReportDao
			// method: " + e);
			e.printStackTrace();
		}

		try {

		} catch (Exception e) {
			// TODO: handle exception
		}
		// //System.out.println("jsonarray of sharesourceIpList" + jarray);
		return jarray;

	}

	@Override
	public JSONArray activeUserDetailsList() {

		JSONArray array = new JSONArray();
		JSONArray array11 = new JSONArray();
		HashMap<Integer, String> values = DeviceType.values;
		try {

			Session s = getSession();

			Criteria crit = getSession().createCriteria(active_directory_stat.class);
			ProjectionList proListt = Projections.projectionList();
			proListt.add(Projections.property("c_time"));
			proListt.add(Projections.property("ip_address"));
			proListt.add(Projections.property("status"));
			proListt.add(Projections.property("user_name"));

			crit.setProjection(proListt);

			List<Object[]> lis1 = crit.list();
			int count = 0;
			for (Object[] objects1 : lis1) {
				count++;
				JSONArray array1 = null;
				array1 = new JSONArray();
				active_directory_stat commandList1 = null;
				commandList1 = new active_directory_stat();

				array1.put(objects1[0]);
				array1.put(objects1[1]);
				array1.put(objects1[2]);
				array1.put(objects1[3]);

				array11.put(array1);

			}

		} catch (Exception e) {
			// System.out.println("Exception in eventcount method: " + e);
			e.printStackTrace();
		}

		return array11;
	}

	@Override
	public JSONArray mitreuserlist(String fromDate, String toDate) {
		JSONArray finalArray = new JSONArray();
		JSONArray jarray = new JSONArray();
		JSONArray array1 = new JSONArray();
		JSONArray array2 = new JSONArray();

		// System.out.println("Inside the mitreuserlist...!!!" + fromDate + ":" +
		// toDate);

		try {

			Session s = getSession();
			// subtype = subtype.replaceAll(",", "','");

			/* ArrayList<String> arraylist = new ArrayList<>(); */
			List<Object[]> list = getSession().createSQLQuery(
					"SELECT DISTINCT l_value,COUNT(l_value) FROM siem_events_merged_all WHERE  r_time>='" + fromDate
							+ "'  AND r_time<='" + toDate
							+ "' AND l_threat='MITRE' GROUP BY l_value HAVING COUNT(l_value)>0 ORDER BY COUNT(l_value) DESC LIMIT 10")
					.list();

			for (Object[] objects : list) {

				JSONArray jarray1 = null;
				jarray1 = new JSONArray();
				jarray1.put(objects[0].toString());
				jarray1.put(objects[1].toString());

				jarray.put(jarray1);

			}
			finalArray.put(jarray);
		} catch (Exception e) {
			// System.out.println("Exception in mitreuserlist getCommandReportDao method: "
			// + e);
			e.printStackTrace();
		}
		try {

			Session s = getSession();
			// subtype = subtype.replaceAll(",", "','");

			/* ArrayList<String> arraylist = new ArrayList<>(); */
			List<Object[]> list = getSession().createSQLQuery(
					"SELECT DISTINCT l_source_ip,COUNT(l_source_ip) FROM siem_events_merged_all WHERE  r_time>='"
							+ fromDate + "'  AND r_time<='" + toDate
							+ "' AND l_threat='MITRE' GROUP BY l_source_ip HAVING COUNT(l_source_ip)>0 ORDER BY COUNT(l_source_ip) DESC LIMIT 10")
					.list();

			for (Object[] objects : list) {

				JSONArray jarray1 = null;
				jarray1 = new JSONArray();
				jarray1.put(objects[0].toString());
				jarray1.put(objects[1].toString());

				array1.put(jarray1);

			}
			finalArray.put(array1);

		} catch (Exception e) {
			// System.out.println("Exception in eventcount method: " + e);
			e.printStackTrace();
		}
		try {

			Session s = getSession();
			// subtype = subtype.replaceAll(",", "','");

			/* ArrayList<String> arraylist = new ArrayList<>(); */
			List<Object[]> list = getSession().createSQLQuery(
					"SELECT DISTINCT l_destination_ip,COUNT(l_destination_ip) FROM siem_events_merged_all WHERE  r_time>='"
							+ fromDate + "'  AND r_time<='" + toDate
							+ "' AND l_threat='MITRE' GROUP BY l_destination_ip HAVING COUNT(l_destination_ip)>0 ORDER BY COUNT(l_destination_ip) DESC LIMIT 10")
					.list();

			for (Object[] objects : list) {

				JSONArray jarray1 = null;
				jarray1 = new JSONArray();
				jarray1.put(objects[0].toString());
				jarray1.put(objects[1].toString());

				array2.put(jarray1);

			}
			finalArray.put(array2);

		} catch (Exception e) {
			// System.out.println("Exception in eventcount method: " + e);
			e.printStackTrace();
		}
		// //System.out.println("jsonarray mitreuserlist" + finalArray);
		return finalArray;

	}

	@Override
	public JSONArray rcaeventdatailslist() {
		// //System.out.println("Inside geteventcountlist");
		String n = "NA";
		String space = " ";
		String space1 = "-";
		JSONArray array = new JSONArray();
		JSONArray array11 = new JSONArray();
		HashMap<Integer, String> values = DeviceType.values;
		List<Object[]> lis1 = new ArrayList<>();
		try {

			Session s = getSession();

			String value = values.get(1);
			// //System.out.println("The Device Type =:- " + value);
			String[] stringarray = value.split("[~]+");
			int m = Integer.parseInt(stringarray[0]);
			int d = Integer.parseInt(stringarray[1]);
			int h = Integer.parseInt(stringarray[2]);
			// //System.out.println("stringarray[0]" + m + d + h);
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

			// //System.out.println("DB Type:::" +
			// environment.getRequiredProperty("jdbc.url"));
			String DBType = environment.getRequiredProperty("jdbc.url");
			if (DBType.contains("mysql")) {
				Query query = getSession().createSQLQuery(
						"select l_threat,l_value,count(l_threat) as y3 from siem_events_merged_all where r_time >'"
								+ dateFormat.format(currentDatePlusOne) + "' and r_time < '" + dateFormat.format(date1)
								+ "' and LOWER(l_threat) <>'" + n.toLowerCase() + "' and l_threat <>'" + space
								+ "' and l_threat <>'" + space1
								+ "' and l_count > 10 and l_threat  is not null group by l_threat order by y3 desc limit 10");
				lis1 = query.list();
				/*
				 * //System.out.println("inside if..."); // //System.out.println("Rca "
				 * +"select TOP 10  l_threat,l_value,count(l_threat) as y3 from siem_events_merged_all  where r_time >'"
				 * + dateFormat.format(currentDatePlusOne) + "' and r_time < '" +
				 * dateFormat.format(date1)+ "' and LOWER(l_threat) <>'" + n.toLowerCase() +
				 * "' and l_threat <>'" + space + "' and l_threat <>'" + space1 +
				 * "' and l_count > 10 and l_threat  is not null group by l_threat order by y3 desc"
				 * ); // //System.out.println("Dashboard geteventcountlist "
				 * +"select TOP 10  l_threat, sum(l_count) as y3 from siem_events_merged_all  where r_time >'"
				 * + dateFormat.format(currentDatePlusOne) + "' and r_time < '" +
				 * dateFormat.format(date1) + "' and LOWER(l_threat) <>'" + n.toLowerCase() +
				 * "' and l_threat <>'" + space + "' and l_threat <>'" + space1 +
				 * "' and l_threat  is not null group by l_threat order by y3 DESC"); Criteria
				 * crit = getSession().createCriteria(siem_events_merged_all.class);
				 * ProjectionList proListt = Projections.projectionList();
				 * 
				 * proListt.add(Projections.property("l_threat"));
				 * proListt.add(Projections.property("l_value"));
				 * 
				 * proListt.add(Projections.countDistinct("l_threat"), "count");
				 * proListt.add(Projections.groupProperty("l_threat"));
				 * 
				 * crit.setProjection(proListt); crit.addOrder(Order.desc("count"));
				 * 
				 * crit.add(Restrictions.gt("r_time", currentDatePlusOne));
				 * crit.add(Restrictions.lt("r_time", date1)); //
				 * crit.add(Restrictions.eq("l_flag", "false"));
				 * crit.add(Restrictions.ne("l_threat", n).ignoreCase()); //
				 * crit.add(Restrictions.ne("l_threat", space)); //
				 * crit.add(Restrictions.ne("l_threat", space1));
				 * crit.add(Restrictions.isNotNull("l_threat"));
				 * crit.add(Restrictions.gt("l_count",10));
				 * crit.add(Restrictions.sqlRestriction("l_threat REGEXP '^[A-Za-z]'")); //
				 * crit.setFirstResult(1); crit.setMaxResults(10); lis1 = crit.list();
				 */
			} else {
//				//System.out.println("rcaeventdatailslist "+"");
				Query query = getSession().createSQLQuery(
						"select TOP 10  l_threat,l_value,count(l_threat) as y3 from siem_events_merged_all  where r_time >'"
								+ dateFormat.format(currentDatePlusOne) + "' and r_time < '" + dateFormat.format(date1)
								+ "' and LOWER(l_threat) <>'" + n.toLowerCase() + "' and l_threat <>'" + space
								+ "' and l_threat <>'" + space1
								+ "' and l_count > 10 and l_threat  is not null group by l_threat order by y3 desc ");
				// //System.out.println("query of ip address:=" + query);
				lis1 = query.list();
			}
			for (Object[] objects1 : lis1) {

				JSONArray array1 = null;
				array1 = new JSONArray();
				siem_events_merged_all commandList1 = null;
				commandList1 = new siem_events_merged_all();
				if (objects1[0].toString().equalsIgnoreCase("NA")
						|| objects1[0].toString().equalsIgnoreCase("unknown")) {

				}

				else {

					array1.put("<a href='#' style='color: #71aaf1cc;'onclick='eventDetails11(\""
							+ objects1[0].toString() + "\")'>" + objects1[0] + "</a>");
					array1.put(objects1[1]);
					array1.put(objects1[2]);
					array11.put(array1);
				}
			}

		} catch (Exception e) {
			// System.out.println("Exception in eventcount method: " + e);
			e.printStackTrace();
		}
		// //System.out.println("jsonarray" + array11);
		return array11;
	}

	@Override
	public JSONArray getListingactionRca(String ip, String rule) {
		// //System.out.println("Inside getListingactionRca ips:=" + ip);
		// //System.out.println("Inside rules:-" + rule);
		int percentage = 0;
		double total_per = 0.0;
		double per = 0;
		JSONArray array = new JSONArray();
		JSONArray array11 = new JSONArray();
		// //System.out.println("Inside the getthreaViewer ...!!!");
		String types = "";
		// HashMap<String, List<String>>hm = null;

		HashMap<Integer, String> values = DeviceType.values;
		try {
			HashMap<String, String> hm = DeviceType.hm;
			// //System.out.println("Before Projection List ");
			Session s = getSession();

			Criteria crit = getSession().createCriteria(siem_events_merged_all.class);
			ProjectionList proListt = Projections.projectionList();
			proListt.add(Projections.property("r_time"));
			proListt.add(Projections.property("ip_address"));
			// proList.add(Projections.property("l_datasource"));
			proListt.add(Projections.property("l_source_ip"));
			proListt.add(Projections.property("l_destination_ip"));
			proListt.add(Projections.property("l_param"));
			proListt.add(Projections.property("l_value"));
			proListt.add(Projections.property("l_msg"));
			proListt.add(Projections.property("l_count"));
			proListt.add(Projections.property("l_threat"));
			proListt.add(Projections.property("l_facility"));
			proListt.add(Projections.property("l_severity"));
			proListt.add(Projections.property("l_protocol"));
			proListt.add(Projections.property("l_destination_port"));
			proListt.add(Projections.property("sr_no"));
			proListt.add(Projections.property("l_level"));
			proListt.add(Projections.property("l_source_port"));
			proListt.add(Projections.property("tip_id"));
			proListt.add(Projections.property("l_hash"));

			crit.setProjection(proListt);
			// Query query =s.createQuery("from siem_events_merged_all ORDER BY r_time DESC
			// ");
			crit.addOrder(Order.desc("r_time"));

			String value = values.get(1);
			// //System.out.println("The Device Type =:- " + value);
			String[] stringarray1 = value.split("[~]+");
			int m = Integer.parseInt(stringarray1[0]);
			int d = Integer.parseInt(stringarray1[1]);
			int h = Integer.parseInt(stringarray1[2]);
			// //System.out.println("stringarray[0]" + m + d + h);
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
			crit.add(Restrictions.gt("l_count", 10));
			crit.add(Restrictions.gt("r_time", currentDatePlusOne));
			crit.add(Restrictions.lt("r_time", date1));
//			crit.add(Restrictions.eq("l_flag", "false"));

			if ((ip == null) || (ip.equals(""))) {
			} else {
				if (ip.equalsIgnoreCase("all")) {

					// //System.out.println("inside ip all");
					crit.add(Restrictions.gt("l_level", "5"));
				}
				if (!ip.equalsIgnoreCase("all")) {

					// //System.out.println("inside ip");
					crit.add(Restrictions.eq("ip_address", ip));
					// crit.add(Restrictions.gt("l_level", "5"));
				}
			}

			if ((rule == null) || (rule.equals(""))) {
			} else {
				if (!(rule == null)) {
					// //System.out.println("inside rule");
					crit.add(Restrictions.eq("l_threat", rule));
				}
			}

			List<Object[]> lis1 = crit.list();
			for (Object[] objects1 : lis1) {
				String name = "";
				String id = "";
				JSONArray array1 = null;
				array1 = new JSONArray();
				siem_events_merged_all commandList1 = null;
				commandList1 = new siem_events_merged_all();

				JSONObject jsonrow = new JSONObject();
				jsonrow.put("date", objects1[0]);
				jsonrow.put("ip", objects1[1]);
//				array1.put(objects1[0]);
//
//				array1.put(objects1[1]);

				String ip11 = objects1[1].toString();

				String d_type = hm.get(ip11);
				// //System.out.println("The Device Type og listaction =:- " + d_type);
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
				} else {
					jsonrow.put("sourceip",
							"<a href='#'  style='color:#60a3e8'  data-target='#modal-editdevice' data-toggle='modal' onclick='viewsourceip(\""
									+ objects1[2].toString() + "\")'>" + objects1[2].toString() + "</a>");
				}
				// jsonrow.put("sourceip", objects1[2]);
				if (objects1[3].toString().equalsIgnoreCase("NA")) {
					jsonrow.put("destionip", objects1[1]);
				} else {
					jsonrow.put("destionip", objects1[3]);
				}

				jsonrow.put("rule", objects1[8].toString());
				jsonrow.put("param", objects1[4]);
				// jsonrow.put("value", objects1[5].toString());
				// //System.out.println("values:="+objects1[5].toString());
				if (objects1[5] == null || objects1[5].equals(" ")) {
					// //System.out.println("l_value of null=:");

					jsonrow.put("value", "NA");
				} else {

					String pattern = ".*T[^u]\\d+\\..*";
					String pattern1 = ".*T[^u]\\d+";
					// //System.out.println("objects1[7].toString().matches(pattern1):"+objects1[7].toString().matches(pattern1));
					if (objects1[5].toString().matches(pattern) || objects1[5].toString().matches(pattern1)) {
						jsonrow.put("value",
								"<a href='#'  style='color:#60a3e8'  data-target='#modal-editdevice' data-toggle='modal' onclick='viewRule(\""
										+ objects1[5].toString() + "\")'>" + objects1[5].toString() + "</a>");
					} else {
						// //System.out.println("NO MATCH");
						jsonrow.put("value", objects1[5].toString());
					}

				}
				jsonrow.put("count", objects1[7]);
				jsonrow.put("msg", objects1[6]);
				jsonrow.put("action",
						"<a href='#' data-toggle='modal' data-target='#editUser'onclick='suggestiopnDetails(\""
								+ objects1[1] + "\",\"" + objects1[2] + "\", \"" + objects1[8] + "\",\"" + objects1[11]
								+ "\",\"" + objects1[15] + "\",\"" + objects1[3] + "\",\"" + objects1[12] + "\",\""
								+ objects1[4] + "\",\"" + objects1[13] + "\")'>" + '+' + "</a>");

//				jsonrow.put("action",
//						"<a href='#' data-toggle='modal' data-target='#editUser'onclick='suggestiopnDetails(\""
//								+ objects1[1] + "\",\"" + objects1[2] + "\", \"" + objects1[8] + "\",\"" + objects1[11]
//								+ "\",\"" + objects1[15] + "\",\"" + objects1[13] + "\")'>" + '+' + "</a>");

				String level1;
				String isLevel = "";
				if (objects1[14] == null) {
					level1 = "0";
					// //System.out.println("objects1[14].toString():=");
					// isLevel = "false";
				} else {
					level1 = objects1[14].toString();

					total_per = Double.parseDouble(level1) / 7;

					percentage = (int) (total_per * 100);

				}
				jsonrow.put("level", percentage);
				if (!objects1[16].toString().equalsIgnoreCase("NA")) {
					// //System.out.println("Insdie values:=" + objects1[16].toString());
					Criteria crit1 = getSession().createCriteria(siem_tip.class);
					ProjectionList proListt1 = Projections.projectionList();
					proListt1.add(Projections.property("data"));
					proListt1.add(Projections.property("IP"));

					crit1.setProjection(proListt1);

					crit1.add(Restrictions.eq("sr_no", Integer.parseInt(objects1[16].toString())));

					List<Object[]> lis11 = crit1.list();
					for (Object[] objects11 : lis11) {
						// if(objects11[0].equals(srip11)) {
						// jsonrow.put("domain_ip", objects11[0]);
						// //System.out.println("objects11[0] of tipip=" + objects11[0]);
						jsonrow.put("ioc", "Compromised " + objects11[0] + " found in the event.");

					}

				} else {
					jsonrow.put("ioc", "NA");
				}

				array11.put(jsonrow);

			}

		} catch (

		Exception e) {
			// System.out.println("Exception in ApplicationUserController
			// getCommandReportDao method: " + e);
			e.printStackTrace();
		}
		// //System.out.println("jsonarray" + array11);
		return array11;
	}

//	@Override
//	public JSONArray cardtablefilterrulelisting() {
//
//		List<Object[]> lis1 = new ArrayList<>();
//		JSONArray array1 = new JSONArray();
//
//		try {
//
//			Query query = getSession().createSQLQuery("select r_Name, r_risk_score,SR_NO from siem_rules_and_filter");
//
//			lis1 = query.list();
//
//			// //System.out.println("list data for filter master ::::======>>> " +
//			// lis1.toString());
//
//			for (Object[] objects1 : lis1) {
//
//				JSONObject jsonrow = new JSONObject();
//
//				jsonrow.put("Name", objects1[0]);
//				jsonrow.put("Risk_Score", objects1[1]);
//				jsonrow.put("Sr_no", objects1[2]);
//
//				array1.put(jsonrow);
//
//				/*
//				 * //System.out.println("card table data for filter master ::::======>>> "
//				 * +array1) ;
//				 */
//
//			}
//
//			// //System.out.println("card table data for filter master main last
//			// ::::======>>>
//			// " + array1);
//
//		} catch (Exception e) {
//			// System.out.println("Exception in cardtablefilterrulelisting dao impl method:
//			// " + e);
//			e.printStackTrace();
//		}
//		return array1;
//
//	}
	
	
	
//	@Override
//	public JSONArray cardtablefilterrulelisting() {
//
//		List<Object[]> lis1 = new ArrayList<>();
//		JSONArray array1 = new JSONArray();
//
//		try {
//
//			Query query = getSession().createSQLQuery("select playbook_name, playbook_description,SR_NO from  xsoar_playbooks");
//
//			lis1 = query.list();
//
//			// //System.out.println("list data for filter master ::::======>>> " +
//			// lis1.toString());
//
//			for (Object[] objects1 : lis1) {
//
//				JSONObject jsonrow = new JSONObject();
//
//				jsonrow.put("playbook_name", objects1[0]);
//				jsonrow.put("playbook_description", objects1[1]);
//				jsonrow.put("Sr_no", objects1[2]);
//
//				array1.put(jsonrow);
//
//				/*
//				 * //System.out.println("card table data for filter master ::::======>>> "
//				 * +array1) ;
//				 */
//
//			}
//
//			// //System.out.println("card table data for filter master main last
//			// ::::======>>>
//			// " + array1);
//
//		} catch (Exception e) {
//			// System.out.println("Exception in cardtablefilterrulelisting dao impl method:
//			// " + e);
//			e.printStackTrace();
//		}
//		return array1;
//
//	}
	
	
	
	@Override
	public JSONArray cardtablefilterrulelisting() {

		List<Object[]> lis1 = new ArrayList<>();
		JSONArray array1 = new JSONArray();

		try {

			Query query = getSession().createSQLQuery("select playbook_name, playbook_description,rulestatus,SR_NO from  playbook_automation");

			lis1 = query.list();

			// //System.out.println("list data for filter master ::::======>>> " +
			// lis1.toString());

			for (Object[] objects1 : lis1) {

				JSONObject jsonrow = new JSONObject();

				jsonrow.put("playbook_name", objects1[0]);
				jsonrow.put("playbook_description", objects1[1]);
				jsonrow.put("rulestatus", objects1[2]);
				jsonrow.put("Sr_no", objects1[3]);

				array1.put(jsonrow);

				/*
				 * //System.out.println("card table data for filter master ::::======>>> "
				 * +array1) ;
				 */

			}

			// //System.out.println("card table data for filter master main last
			// ::::======>>>
			// " + array1);

		} catch (Exception e) {
			// System.out.println("Exception in cardtablefilterrulelisting dao impl method:
			// " + e);
			e.printStackTrace();
		}
		return array1;

	}
	
	
	

//	@Override
//	public JSONArray CardDetailsonclick(String sr_no) {
//
//		List<Object[]> lis1 = new ArrayList<>();
//		JSONArray array1 = new JSONArray();
//
//		try {
//
//			Query query = getSession().createSQLQuery(
//					"select r_Name,r_datamodel,r_description,how_to_implement,r_risk_score,r_references,r_message from siem_rules_and_filter where SR_NO="
//							+ sr_no + "");
//
//			lis1 = query.list();
//
//			// //System.out.println("list data for filter master ::::======>>> " +
//			// lis1.toString());
//
//			for (Object[] objects1 : lis1) {
//
//				JSONObject jsonrow = new JSONObject();
//
//				jsonrow.put("Name", objects1[0]);
//				jsonrow.put("datamodel", objects1[1]);
//				jsonrow.put("description", objects1[2]);
//				jsonrow.put("how_to_implement", objects1[3]);
//				jsonrow.put("risk_score", objects1[4]);
//				jsonrow.put("references", objects1[5]);
//				jsonrow.put("message", objects1[6]);
//
//				array1.put(jsonrow);
//
//				/*
//				 * //System.out.println("card table data for filter master ::::======>>> "
//				 * +array1) ;
//				 */
//
//			}
//
//			// //System.out.println("card table data for filter master main last
//			// ::::======>>>
//			// " + array1);
//
//		} catch (Exception e) {
//			// System.out.println("Exception in cardtablefilterrulelisting dao impl method:
//			// " + e);
//			e.printStackTrace();
//		}
//		return array1;
//
//	}
	
	
	
	
	
//	@Override
//	public JSONArray CardDetailsonclick(String sr_no) {
//
//		List<Object[]> lis1 = new ArrayList<>();
//		JSONArray array1 = new JSONArray();
//
//		try {
//
//			Query query = getSession().createSQLQuery(
//					"select playbook_name, playbook_description,packID, packName,version, vcShouldKeepItemLegacyProdMachine,system,itemVersion, view_system ,tasks,inputs, outputs from xsoar_playbooks where SR_NO="
//							+ sr_no + "");
//
//			lis1 = query.list();
//
//			// //System.out.println("list data for filter master ::::======>>> " +
//			// lis1.toString());
//
//			for (Object[] objects1 : lis1) {
//
//				JSONObject jsonrow = new JSONObject();
//
//				jsonrow.put("playbook_name", objects1[0]);
//				jsonrow.put("playbook_description", objects1[1]);
//				jsonrow.put("packID", objects1[2]);
//				jsonrow.put("packName", objects1[3]);
//				jsonrow.put("version", objects1[4]);
//				jsonrow.put("vcShouldKeepItemLegacyProdMachine", objects1[5]);
//				jsonrow.put("system", objects1[6]);
//				jsonrow.put("itemVersion", objects1[7]);
//				jsonrow.put("view_system", objects1[8]);
//				jsonrow.put("tasks", objects1[9]);
//				jsonrow.put("inputs", objects1[10]);
//				jsonrow.put("outputs", objects1[11]);
//				//jsonrow.put("message", objects1[6]);
//
//				array1.put(jsonrow);
//
//				/*
//				 * //System.out.println("card table data for filter master ::::======>>> "
//				 * +array1) ;
//				 */
//
//			}
//
//			// //System.out.println("card table data for filter master main last
//			// ::::======>>>
//			// " + array1);
//
//		} catch (Exception e) {
//			// System.out.println("Exception in cardtablefilterrulelisting dao impl method:
//			// " + e);
//			e.printStackTrace();
//		}
//		return array1;
//
//	}

	
	@Override
	public JSONArray CardDetailsonclick(String sr_no) {

		List<Object[]> lis1 = new ArrayList<>();
		JSONArray array1 = new JSONArray();

		try {

			Query query = getSession().createSQLQuery(
					"select playbook_name, playbook_description,packID, packName,version, vcShouldKeepItemLegacyProdMachine,system,itemVersion, view_system ,tasks,inputs, outputs from playbook_automation where SR_NO="
							+ sr_no + "");

			lis1 = query.list();

			// //System.out.println("list data for filter master ::::======>>> " +
			// lis1.toString());

			for (Object[] objects1 : lis1) {

				JSONObject jsonrow = new JSONObject();

				jsonrow.put("playbook_name", objects1[0]);
				jsonrow.put("playbook_description", objects1[1]);
				jsonrow.put("packID", objects1[2]);
				jsonrow.put("packName", objects1[3]);
				jsonrow.put("version", objects1[4]);
				jsonrow.put("vcShouldKeepItemLegacyProdMachine", objects1[5]);
				jsonrow.put("system", objects1[6]);
				jsonrow.put("itemVersion", objects1[7]);
				jsonrow.put("view_system", objects1[8]);
				jsonrow.put("tasks", objects1[9]);
				jsonrow.put("inputs", objects1[10]);
				jsonrow.put("outputs", objects1[11]);
				//jsonrow.put("message", objects1[6]);

				array1.put(jsonrow);

				/*
				 * //System.out.println("card table data for filter master ::::======>>> "
				 * +array1) ;
				 */

			}

			// //System.out.println("card table data for filter master main last
			// ::::======>>>
			// " + array1);

		} catch (Exception e) {
			// System.out.println("Exception in cardtablefilterrulelisting dao impl method:
			// " + e);
			e.printStackTrace();
		}
		return array1;

	}
	
	
	
	

	@Override
	public JSONArray getListing2(String ip, HttpSession session) {

		// //System.out.println("Inside ips:=" + ip);
		// //System.out.println("Inside rules:-" + rule);
		HashMap<Integer, String> values = DeviceType.values;
		HashMap<Integer, String> l_level = DeviceType.l_level;
		JSONArray array = new JSONArray();
		JSONArray array11 = new JSONArray();
		// //System.out.println("Inside the getthreaViewer ...!!!");
		String types = "";
		int percentage = 0;
		double total_per = 0.0;
		double per = 0;

		String sr_no = null;
		// HashMap<String, List<String>>hm = null;

		try {
			String branch=session.getAttribute("parameter").toString();
			branch=branch.replaceAll(",", "','");
		
		
			Query query=getSession().createSQLQuery("select device_ip from add_device where location IN ('"+branch+"')");
			ArrayList ip5=  (ArrayList) query.list();
			//System.out.println("ip list!!!!"+ip5);
			
			HashMap<String, String> hm = DeviceType.hm;
			// System.out.println("Before Projection List ");
			Session s = getSession();

			Criteria crit = getSession().createCriteria(siem_events_merged_all.class);
			ProjectionList proListt = Projections.projectionList();
			proListt.add(Projections.property("r_time"));
			proListt.add(Projections.property("ip_address"));

			proListt.add(Projections.property("l_source_ip"));
			proListt.add(Projections.property("l_destination_ip"));
			proListt.add(Projections.property("l_param"));
			proListt.add(Projections.property("l_value"));
			proListt.add(Projections.property("l_msg"));
			proListt.add(Projections.property("l_count"));
			proListt.add(Projections.property("l_threat"));
			proListt.add(Projections.property("l_facility"));
			proListt.add(Projections.property("l_severity"));
			proListt.add(Projections.property("l_protocol"));
			proListt.add(Projections.property("l_destination_port"));
			proListt.add(Projections.property("l_level"));
			proListt.add(Projections.property("sr_no"));
			proListt.add(Projections.property("l_source_port"));
			proListt.add(Projections.property("r_time"));
			proListt.add(Projections.property("ip_address"));

			// proList.add(Projections.property("l_datasource"));

			crit.setProjection(proListt);

			List<Siem_alert_card_flag> lis = getSession().createQuery("from Siem_alert_card_flag").list();

			// System.out.println("datalist ::: " + lis);

			if (lis.isEmpty()) {

			} else {
				for (Siem_alert_card_flag user_details : lis) {
					sr_no = user_details.getCard_Sr_no();
					//System.out.println("srno from Card_Sr_no ::: " + sr_no);
					crit.add(Restrictions.not(Restrictions.eq("sr_no", Integer.parseInt(sr_no))));
				}
			}
            System.out.println("values::::::"+values);
			String value = values.get(1);
			String l_level70 = l_level.get(1);
			// //System.out.println("The Device Type of velaues=:- " + value);

			String[] stringarray1 = value.split("[~]+");
			int m = Integer.parseInt(stringarray1[0]);
			int d = Integer.parseInt(stringarray1[1]);
			int h = Integer.parseInt(stringarray1[2]);
			// //System.out.println("stringarray[0]" + m + d + h);

			String[] stringarray222 = l_level70.split("[~]+");

			String l = stringarray222[0];
			String p = stringarray222[1];

			/*
			 * String l = stringarray222[0]; String p = stringarray222[1];
			 */
			SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");

			// //System.out.println("Current Date " + dateFormat.format(date1));
			Calendar c = Calendar.getInstance();

			Date dateold = c.getTime();
			c.add(Calendar.SECOND, 10);
			Date date = c.getTime();
			// Date date1 = c.getTime();
			c.setTime(dateold);
			// Perform addition/subtraction

			c.add(Calendar.MONTH, -m);
			c.add(Calendar.DATE, -d);
			c.add(Calendar.HOUR, -h);

			// Convert calendar back to Date
			Date currentDatePlusOne = c.getTime();

			// //System.out.println("Updated Datevccxzcz " +
			// dateFormat.format(currentDatePlusOne));
			//System.out.println("currentDatePlusOne ::" + currentDatePlusOne);
			//System.out.println("date ::" + date);
			
			
			crit.add(Restrictions.in("ip_address", ip5));
			crit.add(Restrictions.gt("r_time", currentDatePlusOne));
			crit.add(Restrictions.lt("r_time", date));
			crit.add(Restrictions.ge("l_level", l));
			crit.add(Restrictions.eq("l_flag", "false"));

			if (!ip.equalsIgnoreCase("all")) {

				// //System.out.println("inside ip");
				crit.add(Restrictions.eq("ip_address", ip));

			}
			crit.addOrder(Order.desc("l_level"));

			List<Object[]> lis1 = crit.list();
			for (Object[] objects1 : lis1) {
				String name = "";
				String id = "";
				JSONArray array1 = null;
				array1 = new JSONArray();
				siem_events_merged_all commandList1 = null;
				commandList1 = new siem_events_merged_all();
				commandList1.setL_param(objects1[4].toString());
				commandList1.setL_value(objects1[5].toString());
				JSONObject jsonrow = new JSONObject();
				jsonrow.put("date", objects1[0]);
				jsonrow.put("ip", objects1[1]);
				// array1.put(objects1[0]);

				// array1.put(objects1[1]);

				String ip11 = objects1[1].toString();

				String d_type = hm.get(ip11);
				// //System.out.println("The Device Type =:- " + d_type);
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
				} else {
					jsonrow.put("sourceip",
							"<a href='#'  style='color:#60a3e8'  data-target='#modal-editdevice' data-toggle='modal' onclick='viewsourceip(\""
									+ objects1[2].toString() + "\")'>" + objects1[2].toString() + "</a>");
				}
				jsonrow.put("destionip", objects1[3]);
				jsonrow.put("rule", objects1[8]);
				jsonrow.put("param", objects1[4]);

				String pattern = ".*T[^u]\\d+\\..*";
				String pattern1 = ".*T[^u]\\d+";
				// //System.out.println("objects1[7].toString().matches(pattern1):"+objects1[7].toString().matches(pattern1));
				if (objects1[5].toString().matches(pattern) || objects1[5].toString().matches(pattern1)) {
					jsonrow.put("value",
							"<a href='#'  style='color:#60a3e8'  data-target='#modal-editdevice' data-toggle='modal' onclick='viewRule(\""
									+ objects1[5].toString() + "\")'>" + objects1[5].toString() + "</a>");
				} else {
					// //System.out.println("NO MATCH");
					jsonrow.put("value", objects1[5].toString());
				}

				jsonrow.put("count", objects1[7]);
				jsonrow.put("msg", objects1[6]);
				jsonrow.put("Sr_no", objects1[14]);

				String value2 = commandList1.getL_value().replace("\\", "\\\\");
				String msg = "";
//				jsonrow.put("action",
//						"<a href='#' data-toggle='modal' data-target='#editUser'onclick='suggestiopnDetails(\""
//								+ objects1[1] + "\",\"" + objects1[2] + "\", \"" + objects1[8] + "\",\"" + objects1[11]
//								+ "\",\"" + objects1[15] + "\",\"" + objects1[3] + "\",\"" + objects1[12] + "\",\""
//								+ objects1[5] + "\",\"" + objects1[14] + "\")'>" + '+' + "</a>");
//				jsonrow.put("action",
//						"<a href='#' data-toggle='modal' data-target='#editUser'onclick='suggestiopnDetails(\""
//								+ objects1[1] + "\",\"" + objects1[2] + "\", \"" + objects1[8] + "\",\"" + objects1[11]
//								+ "\",\"" + objects1[15] + "\",\"" + objects1[14] + "\")'>" + '+' + "</a>");

				String level1;
				String isLevel = "";
				if (objects1[13] == null || objects1[13] == " ") {
					// //System.out.println("inside null");
					level1 = "0";
					isLevel = "false";
				} else {
					level1 = objects1[13].toString();
					//System.out.println("level1 :::>"+level1);
					total_per = Double.parseDouble(level1) / 8;
				//	System.out.println("total_per :::>"+total_per);
					percentage = (int) (total_per * 100);  //type casting
				//	System.out.println("percentage :::>"+percentage);
				}

				jsonrow.put("level", percentage);

				array11.put(jsonrow);

			}
			// //System.out.println("sout for all laert data :::: " + array11);

		} catch (Exception e) {
			// //System.out.println("Exception in getListing2 method: " + e);
			e.printStackTrace();
		}
	// System.out.println("jsonarray for list" + array11);
		return array11;

	}

	@Override
	public JSONArray getdestinationipchartdashboardhrs(String ip) {

		JSONObject jobj = null;
		JSONArray jarray = null;
		Query query = null;
		String param = "";
		if (!ip.equalsIgnoreCase("all")) {
			param = " AND ip_address='" + ip + "'";
			// //System.out.println("Param1::::::::: '''''" + param);
			// //System.out.println("inside all ::::::::");
		}
		try {
			jarray = new JSONArray();
			Calendar cal = Calendar.getInstance();
			cal.add(Calendar.HOUR, -24);
			Date date = cal.getTime();
			Timestamp timestamp = new Timestamp(System.currentTimeMillis());
			cal.setTime(date);

			DateFormat inFormat2 = new SimpleDateFormat("yyyy-MM-dd hh:mm:ss");
			String date2 = inFormat2.format(date);
			// //System.out.println("DB Type:::" +
			// environment.getRequiredProperty("jdbc.url"));
			String DBType = environment.getRequiredProperty("jdbc.url");
			if (DBType.contains("mysql")) {
				if (ip.equals("0.0.0.0")) {
					query = getSession().createSQLQuery("SELECT CONCAT(h.r_time ,'-', h.r_time+1,'Hr') AS time \n" +

							"                  ,SUM(COALESCE(l_count,0)) AS numberOfItems \n"
							+ "  FROM ( SELECT 0 AS r_time\n" + "         UNION ALL SELECT 1 UNION ALL SELECT 2 \n"
							+ "                         UNION ALL SELECT 3 UNION ALL SELECT 4 \n"
							+ "                 UNION ALL SELECT 5 UNION ALL SELECT 6 \n"
							+ "               UNION ALL SELECT 7 UNION ALL SELECT 8 \n"
							+ "                 UNION ALL SELECT 9 UNION ALL SELECT 10 \n"
							+ "                          UNION ALL SELECT 11 UNION ALL SELECT 12 \n"
							+ "                        UNION ALL SELECT 13 UNION ALL SELECT 14 \n"
							+ "                        UNION ALL SELECT 15 UNION ALL SELECT 16 \n"
							+ "                        UNION ALL SELECT 17 UNION ALL SELECT 18 \n"
							+ "                        UNION ALL SELECT 19 UNION ALL SELECT 20 \n"
							+ "                       UNION ALL SELECT 21 UNION ALL SELECT 22 \n"
							+ "                        UNION ALL SELECT 23 ) AS h \n"
							+ "                        LEFT OUTER \n"
							+ "                          JOIN siem_events_merged_all \n"
							+ "                         ON EXTRACT(HOUR FROM siem_events_merged_all.r_time) = h.r_time \n"
							+

							" AND l_destination_ip like CONCAT('%','" + ip
							+ "','%') AND DATE(siem_events_merged_all.r_time) =DATE(CURDATE())\n" + "  GROUP \n"
							+ "  BY h.r_time");
				} else {
					// //System.out.println("else ip part");

					query = getSession().createSQLQuery("SELECT CONCAT(h.r_time ,'-', h.r_time+1,'Hr') AS time \n" +

							"                  ,SUM(COALESCE(l_count,0)) AS numberOfItems \n"
							+ "  FROM ( SELECT 0 AS r_time\n" + "         UNION ALL SELECT 1 UNION ALL SELECT 2 \n"
							+ "                         UNION ALL SELECT 3 UNION ALL SELECT 4 \n"
							+ "                 UNION ALL SELECT 5 UNION ALL SELECT 6 \n"
							+ "               UNION ALL SELECT 7 UNION ALL SELECT 8 \n"
							+ "                 UNION ALL SELECT 9 UNION ALL SELECT 10 \n"
							+ "                          UNION ALL SELECT 11 UNION ALL SELECT 12 \n"
							+ "                        UNION ALL SELECT 13 UNION ALL SELECT 14 \n"
							+ "                        UNION ALL SELECT 15 UNION ALL SELECT 16 \n"
							+ "                        UNION ALL SELECT 17 UNION ALL SELECT 18 \n"
							+ "                        UNION ALL SELECT 19 UNION ALL SELECT 20 \n"
							+ "                       UNION ALL SELECT 21 UNION ALL SELECT 22 \n"
							+ "                        UNION ALL SELECT 23 ) AS h \n"
							+ "                        LEFT OUTER \n"
							+ "                          JOIN siem_events_merged_all \n"
							+ "                         ON EXTRACT(HOUR FROM siem_events_merged_all.r_time) = h.r_time \n"
							+

							" AND l_destination_ip='" + ip
							+ "' AND DATE(siem_events_merged_all.r_time) =DATE(CURDATE())\n" + "  GROUP \n"
							+ "  BY h.r_time");
				}

			} else {
				if (ip.equals("0.0.0.0")) {
					query = getSession().createSQLQuery("SELECT CONCAT(h.r_time ,'-', h.r_time+1,'Hr') AS time \n" +

							"                  ,SUM(COALESCE(l_count,0)) AS numberOfItems \n"
							+ "  FROM ( SELECT 0 AS r_time\n" + "         UNION ALL SELECT 1 UNION ALL SELECT 2 \n"
							+ "                         UNION ALL SELECT 3 UNION ALL SELECT 4 \n"
							+ "                 UNION ALL SELECT 5 UNION ALL SELECT 6 \n"
							+ "               UNION ALL SELECT 7 UNION ALL SELECT 8 \n"
							+ "                 UNION ALL SELECT 9 UNION ALL SELECT 10 \n"
							+ "                          UNION ALL SELECT 11 UNION ALL SELECT 12 \n"
							+ "                        UNION ALL SELECT 13 UNION ALL SELECT 14 \n"
							+ "                        UNION ALL SELECT 15 UNION ALL SELECT 16 \n"
							+ "                        UNION ALL SELECT 17 UNION ALL SELECT 18 \n"
							+ "                        UNION ALL SELECT 19 UNION ALL SELECT 20 \n"
							+ "                       UNION ALL SELECT 21 UNION ALL SELECT 22 \n"
							+ "                        UNION ALL SELECT 23 ) AS h \n"
							+ "                        LEFT OUTER \n"
							+ "                          JOIN siem_events_merged_all \n"

							+ "  ON  DATEPART(HOUR FROM siem_events_merged_all.r_time) = h.r_time \n" +
							// " AND siem_events_merged_all.r_time >='" + date2 + "' AND
							// siem_events_merged_all.r_time <='" + timestamp + "' \n"
							"  AND  l_destination_ip like CONCAT('%','" + ip
							+ "','%')AND Convert(date, siem_events_merged_all.r_time) = Convert(date, getdate()) \n"
							+ "  GROUP \n" + "  BY h.r_time");
				} else {
					query = getSession().createSQLQuery("SELECT CONCAT(h.r_time ,'-', h.r_time+1,'Hr') AS time \n" +

							"                  ,SUM(COALESCE(l_count,0)) AS numberOfItems \n"
							+ "  FROM ( SELECT 0 AS r_time\n" + "         UNION ALL SELECT 1 UNION ALL SELECT 2 \n"
							+ "                         UNION ALL SELECT 3 UNION ALL SELECT 4 \n"
							+ "                 UNION ALL SELECT 5 UNION ALL SELECT 6 \n"
							+ "               UNION ALL SELECT 7 UNION ALL SELECT 8 \n"
							+ "                 UNION ALL SELECT 9 UNION ALL SELECT 10 \n"
							+ "                          UNION ALL SELECT 11 UNION ALL SELECT 12 \n"
							+ "                        UNION ALL SELECT 13 UNION ALL SELECT 14 \n"
							+ "                        UNION ALL SELECT 15 UNION ALL SELECT 16 \n"
							+ "                        UNION ALL SELECT 17 UNION ALL SELECT 18 \n"
							+ "                        UNION ALL SELECT 19 UNION ALL SELECT 20 \n"
							+ "                       UNION ALL SELECT 21 UNION ALL SELECT 22 \n"
							+ "                        UNION ALL SELECT 23 ) AS h \n"
							+ "                        LEFT OUTER \n"
							+ "                          JOIN siem_events_merged_all \n"

							+ "  ON  DATEPART(HOUR FROM siem_events_merged_all.r_time) = h.r_time \n" +
							// " AND siem_events_merged_all.r_time >='" + date2 + "' AND
							// siem_events_merged_all.r_time <='" + timestamp + "' \n"
							"  AND  l_destination_ip='" + ip
							+ "' AND Convert(date, siem_events_merged_all.r_time) = Convert(date, getdate()) \n"
							+ "  GROUP \n" + "  BY h.r_time");
				}
			}

			List<Object[]> lis = query.list();

			// int sr_no = 0;
			for (Object[] objects : lis) {
				jobj = new JSONObject();
				siem_events_merged_all commandList = null;
				commandList = new siem_events_merged_all();

				jobj.put("Date1", objects[0]);
				jobj.put("Count", objects[1]);

				jarray.put(jobj);

			}
			// //System.out.println("jarray output1" + jarray);
			// out.print(jarray);
		} catch (Exception e) {
			// //System.out.println("Exception in system count in datewise details :-" + e);
			e.printStackTrace();
		}

		return jarray;

	}

	@Override
	public JSONArray getdestipListing(String ip, String range, String range1, HttpSession session) {

		int range22 = Integer.parseInt(range);
		int range33 = Integer.parseInt(range1);
		int percentage = 0;
		double total_per = 0.0;
		double per = 0;

		HashMap<Integer, String> values = DeviceType.values;

		JSONArray array1 = new JSONArray();
		String data1 = "";
		try {
			String branch=session.getAttribute("parameter").toString();
			branch=branch.replaceAll(",", "','");
		
		
			Query query=getSession().createSQLQuery("select device_ip from add_device where location IN ('"+branch+"')");
			ArrayList ip5=  (ArrayList) query.list();
			System.out.println("ip list!!!!"+ip5);
			
			HashMap<String, String> hm = DeviceType.hm;

			Session s = getSession();
			String value = values.get(1);

			String[] stringarray1 = value.split("[~]+");
			int m = Integer.parseInt(stringarray1[0]);
			int d = Integer.parseInt(stringarray1[1]);
			int h = Integer.parseInt(stringarray1[2]);

			SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");

			Calendar c = Calendar.getInstance();

			Date dateold = c.getTime();
			c.add(Calendar.SECOND, 10);
			Date date = c.getTime();
			// Date date1 = c.getTime();
			c.setTime(dateold);
			// Perform addition/subtraction

			c.add(Calendar.MONTH, -m);
			c.add(Calendar.DATE, -d);
			c.add(Calendar.HOUR, -h);

			// Convert calendar back to Date
			Date currentDatePlusOne = c.getTime();

			Criteria crit = getSession().createCriteria(siem_events_merged_all.class);
			ProjectionList proList = Projections.projectionList();
			proList.add(Projections.property("r_time"));
			proList.add(Projections.property("ip_address"));

			proList.add(Projections.property("l_source_ip"));
			proList.add(Projections.property("l_destination_ip"));
			proList.add(Projections.property("l_param"));
			proList.add(Projections.property("l_value"));
			proList.add(Projections.property("l_msg"));
			proList.add(Projections.property("l_count"));
			proList.add(Projections.property("l_threat"));
			proList.add(Projections.property("l_facility"));
			proList.add(Projections.property("l_severity"));
			proList.add(Projections.property("l_protocol"));
			proList.add(Projections.property("l_destination_port"));
			proList.add(Projections.property("l_level"));
			proList.add(Projections.property("sr_no"));
			proList.add(Projections.property("l_source_port"));
			if (ip.equals("0.0.0.0")) {

				crit.add(Restrictions.like("l_destination_ip", "0.0.0.0%", MatchMode.ANYWHERE));
			} else {

				crit.add(Restrictions.eq("l_destination_ip", ip));
			}
			crit.setProjection(proList);
			crit.add(Restrictions.in("ip_address", ip5));
			crit.add(Restrictions.gt("r_time", currentDatePlusOne));
			crit.add(Restrictions.lt("r_time", date));
			crit.setFirstResult(range22);
			crit.setMaxResults(range33);

			@SuppressWarnings("unchecked")
			List<Object[]> lis = crit.list();

			for (Object[] objects : lis) {
				JSONArray array = null;
				array = new JSONArray();
				JSONObject jsonrow = new JSONObject();
				jsonrow.put("date", objects[0]);
				jsonrow.put("ip", objects[1]);
				// array1.put(objects1[0]);

				// array1.put(objects1[1]);

				String ip11 = objects[1].toString();

				String d_type = hm.get(ip11);

				if (d_type == null) {
					jsonrow.put("device", "NA");
					jsonrow.put("branch", "NA");
				} else {
					String[] stringarray = d_type.split("[~]+");
					jsonrow.put("device", stringarray[0]);
					jsonrow.put("branch", stringarray[1]);
				}

				// array1.put(stringarray[0]);
				// array1.put(stringarray[1]);
				jsonrow.put("sourceip", objects[2]);
				jsonrow.put("destionip", objects[3]);
				jsonrow.put("rule", objects[8]);
				jsonrow.put("param", objects[4]);
				String pattern = ".*T[^u]\\d+\\..*";
				String pattern1 = ".*T[^u]\\d+";

				if (objects[5].toString().matches(pattern) || objects[5].toString().matches(pattern1)) {
					jsonrow.put("value",
							"<a style='color:#60a3e8'  data-target='#modal-editdevice' data-toggle='modal' onclick='viewRule(\""
									+ objects[5].toString() + "\")'>" + objects[5].toString() + "</a>");
				} else {

					jsonrow.put("value", objects[5].toString());
				}

				jsonrow.put("count", objects[7]);
				jsonrow.put("msg", objects[6]);

				String msg = "";
				jsonrow.put("action",
						"<a href='#' data-toggle='modal' data-target='#editUser'onclick='suggestiopnDetails(\""
								+ objects[1] + "\",\"" + objects[2] + "\", \"" + objects[8] + "\",\"" + objects[11]
								+ "\",\"" + objects[15] + "\",\"" + objects[14] + "\")'>" + '+' + "</a>");

				String level1;
				String isLevel = "";
				if (objects[13] == null || objects[13] == " ") {

					level1 = "0";
					isLevel = "false";
				} else {
					level1 = objects[13].toString();

					total_per = Double.parseDouble(level1) / 7;

					percentage = (int) (total_per * 100);

				}

				jsonrow.put("level", percentage);

				array1.put(jsonrow);
			}
		} catch (Exception e) {
			// System.out.println("[Error Geting Onclick info DaoIMPL ]" + e);
			e.printStackTrace();
		}
		return array1;
	}

	@Override
	public JSONArray getListing3(String ip, String parameter) {

		JSONArray array = null;
		JSONArray finalarray = null;
		finalarray = new JSONArray();
		// //System.out.println("Inside the getListing3 in daoimpl...!!!");
		HashMap<Integer, String> values = DeviceType.values;
		List<Object[]> lis1 = new ArrayList<>();

		

		try {
			Session s = getSession();
			Query branch1 = null;
			String DBType = environment.getRequiredProperty("jdbc.url");
			List<String> branches=new ArrayList<String>();
			String[] parametervalues = parameter.split(",");
			for(String paraval:parametervalues)
			{
				branches.add("'"+paraval+"'");

			}

			branch1=getSession().createSQLQuery("select device_ip from add_device where location in("+branches.toString().replace("[","").replace("]","")+")");
		//	System.out.println("branch query:::::::"+branch1);
			List<Object> iplist1 = branch1.list();
			List<String> ipaddresslist1=new ArrayList<>();
			for(Object ips:iplist1)
			{
				String ip_ad =ips.toString();
				ip_ad="'" +  ip_ad  + "'";
				ipaddresslist1.add(ip_ad);
			}

			String value = values.get(1);
			// //System.out.println("The Device Type =:- " + value);
			String[] stringarray = value.split("[~]+");
			int m = Integer.parseInt(stringarray[0]);
			int d = Integer.parseInt(stringarray[1]);
			int h = Integer.parseInt(stringarray[2]);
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

			//

			array = new JSONArray();

			List<siem_events_merged_all> list1 = null;

			list1 = getSession().createSQLQuery(
					"SELECT COALESCE(SUM(l_count),0) as lowAlertCount FROM siem_events_merged_all where ip_address in ("+ipaddresslist1.toString().replace("[","").replace("]","")+") and l_level IN ('0','1','2') and r_time >'"
							+ dateFormat.format(currentDatePlusOne) + "' and r_time < '" + dateFormat.format(date)
							+ "'")
					.list();

			if (list1.isEmpty()) {
				JSONArray array1 = new JSONArray();
				array1.put("0");
				array.put(array1);

			} else {
				for (int i = 0; i < list1.size(); i++) {
					JSONArray array1 = new JSONArray();
					array1.put(list1.get(i));
					array.put(array1);
				}

			}

			// ----------------------------
			List<siem_events_merged_all> list2 = null;

			list2 = getSession().createSQLQuery(
					"SELECT COALESCE(SUM(l_count),0) as mediumAlertCount FROM siem_events_merged_all where ip_address in ("+ipaddresslist1.toString().replace("[","").replace("]","")+") and  l_level IN ('3','4') and r_time >'"
							+ dateFormat.format(currentDatePlusOne) + "' and r_time < '" + dateFormat.format(date)
							+ "'")
					.list();

			if (list2.isEmpty()) {
				JSONArray array1 = new JSONArray();
				array1.put("0");
				array.put(array1);

			} else {

				for (int i = 0; i < list2.size(); i++) {
					JSONArray array2 = new JSONArray();
					array2.put(list2.get(i));
					array.put(array2);
				}
			}
			// ----------------------------

			// ----------------------------
			List<siem_events_merged_all> list3 = null;

			list3 = getSession().createSQLQuery(
					"SELECT COALESCE(SUM(l_count),0) as highAlertCount FROM siem_events_merged_all where ip_address in ("+ipaddresslist1.toString().replace("[","").replace("]","")+") and l_level IN ('5','6') and r_time >'"
							+ dateFormat.format(currentDatePlusOne) + "' and r_time < '" + dateFormat.format(date)
							+ "'")
					.list();

			if (list3.isEmpty()) {
				JSONArray array1 = new JSONArray();
				array1.put("0");
				array.put(array1);

			} else {

				for (int i = 0; i < list3.size(); i++) {
					JSONArray array3 = new JSONArray();
					array3.put(list3.get(i));
					array.put(array3);
				}
			}
			// ----------------------------

			// ----------------------------
			List<siem_events_merged_all> list4 = null;

			list4 = getSession().createSQLQuery(
					"SELECT COALESCE(SUM(l_count),0) as criticalAlertCount FROM siem_events_merged_all where ip_address in ("+ipaddresslist1.toString().replace("[","").replace("]","")+") and l_level IN ('7','8') and r_time >'"
							+ dateFormat.format(currentDatePlusOne) + "' and r_time < '" + dateFormat.format(date)
							+ "'")
					.list();

			// System.out.println("" + list4);

			if (list4.isEmpty()) {
				JSONArray array1 = new JSONArray();
				array1.put("0");
				array.put(array1);

			} else {
				for (int i = 0; i < list4.size(); i++) {
					JSONArray array4 = new JSONArray();

					array4.put(list4.get(i));
					array.put(array4);
				}
			}
			// ----------------------------

			finalarray.put(array);

		} catch (Exception e) {
			// //System.out.println("Exception in getListing3 DaoImpl method: " + e);
			e.printStackTrace();
		}
		// System.out.println("jsonarray from getListing3" + finalarray);
		return finalarray;

	}

//	@Override
//	public JSONArray dashboardNotificationneww(String ip) {
//		// TODO Auto-generated method stub
//		return null;
//	}

//	@Override
//	public JSONArray dashboardNotificationneww(String ip) {
//
//		 //System.out.println("Inside ips:=" + ip);
//	    //System.out.println("Inside rules:-" + rule);
//		HashMap<Integer, String> values = DeviceType.values;
//		HashMap<Integer, String> l_level = DeviceType.l_level;
//		JSONArray array = new JSONArray();
//		JSONArray array11 = new JSONArray();
//		// //System.out.println("Inside the getthreaViewer ...!!!");
//		String types = "";
//		int percentage = 0;
//		double total_per = 0.0;
//		double per = 0;
//
//		String sr_no = null;
//		// HashMap<String, List<String>>hm = null;
//
//		try {
//			HashMap<String, String> hm = DeviceType.hm;
//			// System.out.println("Before Projection List ");
//			Session s = getSession();
//
//			Criteria crit = getSession().createCriteria(siem_events_merged_all.class);
//			ProjectionList proListt = Projections.projectionList();
//
//			proListt.add(Projections.property("ip_address"));
//
//			proListt.add(Projections.property("l_level"));
//
//			crit.setProjection(proListt);
//
//			String value = values.get(1);
//			System.out.println();
//			String l_level70 = l_level.get(1);
//			System.out.println("The Device Type of velaues=:- " + value);
//
//			String[] stringarray1 = value.split("[~]+");
//			int m = Integer.parseInt(stringarray1[0]);
//			int d = Integer.parseInt(stringarray1[1]);
//			int h = Integer.parseInt(stringarray1[2]);
//			// //System.out.println("stringarray[0]" + m + d + h);
//
//			String[] stringarray222 = l_level70.split("[~]+");
//
//			String l = stringarray222[0];
//			String p = stringarray222[1];
//
//			/*
//			 * String l = stringarray222[0]; String p = stringarray222[1];
//			 */
//			SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
//
//			// //System.out.println("Current Date " + dateFormat.format(date1));
//			Calendar c = Calendar.getInstance();
//
//			Date dateold = c.getTime();
//			c.add(Calendar.SECOND, 10);
//			Date date = c.getTime();
//			// Date date1 = c.getTime();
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
//			// //System.out.println("Updated Datevccxzcz " +
//			// dateFormat.format(currentDatePlusOne));
//			crit.add(Restrictions.gt("r_time", currentDatePlusOne));
//			crit.add(Restrictions.lt("r_time", date));
//			crit.add(Restrictions.ge("l_level", l));
//			crit.add(Restrictions.eq("l_flag", "false"));
//
//			List<Object[]> lis1 = crit.list();
//			for (Object[] objects1 : lis1) {
//
//				JSONObject jsonrow = new JSONObject();
//
//				String level1;
//				String isLevel = "";
//				if (objects1[1] == null || objects1[1] == " ") {
//					// //System.out.println("inside null");
//					level1 = "0";
//					isLevel = "false";
//				} else {
//					level1 = objects1[1].toString();
//					//System.out.println("level1 :::>> "+level1);
//					total_per = Double.parseDouble(level1) / 8;
//					//System.out.println("total_per :::>> "+total_per);
//					percentage = (int) (total_per * 100);
//					//System.out.println("percentage :::>> "+percentage);
//				}
//
//				jsonrow.put("level", percentage);
//
//				array11.put(jsonrow);
//
//			}
//
//		} catch (Exception e) {
//
//			e.printStackTrace();
//		}
//   // System.out.println("array11 :::>> "+array11);
//		return array11;
//
//	}

	

}
