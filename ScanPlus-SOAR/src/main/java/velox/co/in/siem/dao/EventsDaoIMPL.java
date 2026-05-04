package velox.co.in.siem.dao;

import java.util.ArrayList;

import javax.persistence.Query;

import org.hibernate.Session;
import org.json.JSONArray;
import org.json.JSONObject;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.env.Environment;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import com.google.gson.JsonArray;

import ATM.AppData;
import ATM.DeviceType;
import ATM.Encryption;
import AgentCommunication.AgentCommunication;

import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.io.PrintWriter;
import java.net.Socket;
import java.sql.Timestamp;
import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Collection;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Map.Entry;
import java.util.Set;

import org.apache.lucene.queryparser.classic.QueryParser.Operator;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;

import java.util.StringTokenizer;

import velox.co.in.siem.model.ActionEvent;
import velox.co.in.siem.model.ActionMapping;

import velox.co.in.siem.model.AddRuleEvent;
import velox.co.in.siem.model.Custom_filter_report;
import velox.co.in.siem.model.Geo_Search_result;
import velox.co.in.siem.model.License_Pj;
import velox.co.in.siem.model.ManageUserScope;
import velox.co.in.siem.model.ReputationIpDetails;
import velox.co.in.siem.model.User;
import velox.co.in.siem.model.add_Sourceip;
import velox.co.in.siem.model.add_brances;
import velox.co.in.siem.model.add_device;
import velox.co.in.siem.model.add_filter;
import velox.co.in.siem.model.add_rule;
import velox.co.in.siem.model.alert_config;
import velox.co.in.siem.model.connector_manager;
import velox.co.in.siem.model.create_rule;
import velox.co.in.siem.model.login_scanplus;
import velox.co.in.siem.model.mail_config;
import velox.co.in.siem.model.rule_add;
import velox.co.in.siem.model.rule_addupdate;
import velox.co.in.siem.model.set_notification;
import velox.co.in.siem.model.set_ticketaction;
import velox.co.in.siem.model.setdashboardparameter;
import velox.co.in.siem.model.siem_action_master;
import velox.co.in.siem.model.siem_all_action;
import velox.co.in.siem.model.siem_audit_login_user;
import velox.co.in.siem.model.siem_events_merged_all;
import velox.co.in.siem.model.siem_events_todays_stats;
import velox.co.in.siem.model.siem_rule;
import velox.co.in.siem.model.siem_tip;

import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.ProjectionList;
import org.hibernate.criterion.Restrictions;
import org.hibernate.event.spi.SaveOrUpdateEvent;
import org.hibernate.loader.custom.Return;
import org.hibernate.transform.Transformers;
import velox.co.in.siem.model.device_all_syslogs;

@Repository("EventsDao")
@Transactional
public class EventsDaoIMPL extends AbstractDao<Integer, device_all_syslogs> implements EventsDao {

	String fromDate = null;
	String toDate = null;
	String Timeperiod = null;

	@Override
	public JSONArray FilterData(String value, String fromDate, String toDate, String Timeperiod) {
		// TODO Auto-generated method stub

		this.fromDate = fromDate;
		this.toDate = toDate;
		this.Timeperiod = Timeperiod;
		// System.out.println("Timeperiod in filter data:::" + Timeperiod);
		//// System.out.println("fromDate fom daoimpl= " + fromDate);
		//// System.out.println("toDate fom daoimpl= " + toDate);

		// System.out.println("fromDate fom daoimpl= " + fromDate);
		// System.out.println("toDate fom daoimpl= " + toDate);

		String resultQuery = getWidgetQuery(value, fromDate, toDate, Timeperiod);

		JSONArray array = null;
		//// System.out.println("Inside the FilterData daoimpl...!!!");
		//// System.out.println(resultQuery);
		try {
			array = new JSONArray();

			List<Object[]> list = null;

			list = getSession().createSQLQuery(
					"Select ip_address,l_datasource,l_date,l_destination_ip,l_destination_port,l_facility,l_level,l_msg,l_param,l_protocol,l_rawmsg,l_severity,l_source_ip,l_source_port,l_subtype,l_threat,l_time,l_type,l_value,r_time From device_all_syslogs Where "
							+ resultQuery + "")
					.list();
			// //System.out.println("list of query:"+list);

			for (Object[] objects : list) {
				JSONArray array1 = new JSONArray();
				array1.put(objects[0]);
				array1.put(objects[1]);
				array1.put(objects[2]);
				array1.put(objects[3]);
				array1.put(objects[4]);
				array1.put(objects[5]);
				array1.put(objects[6]);
				array1.put(objects[7]);
				array1.put(objects[8]);
				array1.put(objects[9]);
				array1.put(objects[10]);
				array1.put(objects[11]);
				array1.put(objects[12]);
				array1.put(objects[13]);
				array1.put(objects[14]);
				array1.put(objects[15]);
				array1.put(objects[16]);
				array1.put(objects[17]);
				array1.put(objects[18]);
				array1.put(objects[19]);
				array.put(array1);
			}

		} catch (Exception e) {
			// System.out.println("Exception in the FilterData DaoImpl method: " + e);
			e.printStackTrace();
		}
		//// System.out.println("jsonarray FilterData daoimpl" + array);
		return array;

	}

	private String getWidgetQuery(String value, String fromDate, String toDate, String Timeperiod) {

		// System.out.println("Timeperiod in daoimpl:::" + Timeperiod);

		String sqlQuery = "";
		String sqlQuery2 = "";
		String sqlQuery3 = "";
		String sqlQuery4 = "";
		// String sqlQuery2 = null;
		int i;

		JSONArray array = new JSONArray(value);

		int length = array.length();

		//// System.out.println("length= " + length);

		for (i = 0; i < length; i++) {

			JSONObject job = array.getJSONObject(i);
			String parameter = job.getString("indicator");
			String operator = job.getString("operator");
			String value2 = job.getString("value");
			// String condition = siem_custom_event_filter_Details.getFcondition();
			//// System.out.println("indicator ::" + parameter);
			//// System.out.println("operator ::" + operator);
			//// System.out.println("value ::" + value2);

			if (parameter == null || operator == null || value == null) {
				return null;
			}

			if (parameter.trim().length() == 0 || operator.trim().length() == 0 || value.trim().length() == 0) {
				return null;
			}

			// if values are not empty now validate for thier expected format

			if (!validWidgetQueryProperty(parameter) || !validWidgetQueryProperty(operator)
					|| !validWidgetQueryProperty(value)) {
				return null;

			}

			// as of now this is the simple query hence only concating strings will work

			//// System.out.println("parametterrr :::>> " + parameter);

			// we will add pre-fix condition
			if (parameter.equalsIgnoreCase("l_level")) {
				int i2;
				if (value2.contains("-")) {

					String[] val = value2.split("-");
					//// System.out.println(val.length);
					for (i2 = 0; i2 < 1; i2++) {

						//// System.out.println(val[i2]);
					}

					sqlQuery = parameter + " " + "BETWEEN " + " " + val[0] + " " + "AND" + " " + val[1] + " ";
					//// System.out.println("sqlQuery: ....." + sqlQuery);

				} else {
					sqlQuery = parameter + " " + "=" + " " + " '" + value2 + "' " + " ";
				}

			}

			else if (parameter.equalsIgnoreCase("ip_address") || parameter.equalsIgnoreCase("l_destination_ip")
					|| parameter.equalsIgnoreCase("l_source_ip") || parameter.equalsIgnoreCase("l_datasource")) {

				//// System.out.println("value2 ::: " + value2);
				String stringBuilderString = value2.substring(1, value2.length() - 1);
				//// System.out.println("stringBuilderString ::: " + stringBuilderString);

				int i2;

				sqlQuery = parameter + " " + "IN" + "(";

				String[] val = stringBuilderString.split(",");
				//// System.out.println("Split strinnnggg ::::::==>>>>> " +
				//// stringBuilderString);
				//// System.out.println(val.length);
				int valll2 = val.length - 1;
				for (i2 = 0; i2 < val.length; i2++) {

					if (i2 == valll2) {

						sqlQuery = sqlQuery + "'" + val[i2] + "'";

					} else {

						sqlQuery = sqlQuery + "'" + val[i2] + "'" + ",";

					}

				}

				sqlQuery = sqlQuery + ")";

			} else if (parameter.equalsIgnoreCase("l_destination_port")
					|| parameter.equalsIgnoreCase("l_source_port")) {

				//// System.out.println("value2 ::" + value2);
				// String stringBuilderString = value2.substring(1, value2.length() - 1);
				// //System.out.println("stringBuilderString ::: "+stringBuilderString);
				int i2;
				if (value2.contains(",")) {
					sqlQuery = parameter + " " + "IN" + "(";

					String[] val = value2.split(",");
					//// System.out.println("Split strinnnggg ;;;;:::==>>>>> " + value2);
					//// System.out.println(val.length);
					int valll2 = val.length - 1;
					for (i2 = 0; i2 < val.length; i2++) {

						if (i2 == valll2) {

							sqlQuery = sqlQuery + "'" + val[i2] + "'";

						} else {

							sqlQuery = sqlQuery + "'" + val[i2] + "'" + ",";

						}

					}

					sqlQuery = sqlQuery + ")";

				} else {
					sqlQuery = parameter + " " + "=" + " " + " '" + value2 + "' " + " ";
				}

			}

			else if (parameter.equalsIgnoreCase("l_msg") || parameter.equalsIgnoreCase("l_facility")
					|| parameter.equalsIgnoreCase("l_param") || parameter.equalsIgnoreCase("l_rawmsg")
					|| parameter.equalsIgnoreCase("l_severity") || parameter.equalsIgnoreCase("l_subtype")
					|| parameter.equalsIgnoreCase("l_threat") || parameter.equalsIgnoreCase("l_type")
					|| parameter.equalsIgnoreCase("l_protocol") || parameter.equalsIgnoreCase("l_value")) {

				if (operator.equalsIgnoreCase("=")) {
					//// System.out.println("in contains else if");
					sqlQuery = parameter + " " + "LIKE" + " '%" + value2 + "%' ";
				} else if (operator.equalsIgnoreCase("==")) {
					sqlQuery = parameter + " " + "=" + " " + " '" + value2 + "' " + " ";
				} else if (operator.equalsIgnoreCase("!=")) {
					sqlQuery = parameter + " " + "!=" + " " + " '" + value2 + "' " + " ";
				}

			}

			if (i == 0) {

				sqlQuery2 = sqlQuery;
				//// System.out.println("sqlQuery2: ....." + sqlQuery2);

			}

			if (i > 0) {
				sqlQuery2 += " " + "AND" + " " + sqlQuery + " ";
				//// System.out.println("sqlQuery2: in i>0 ....." + sqlQuery2);
			}

		}
		if (sqlQuery.isEmpty() || sqlQuery.equalsIgnoreCase("null") || sqlQuery == null
				|| sqlQuery.equalsIgnoreCase(" ")) {

			// System.out.println("sqlQuery is empty");
			if (Timeperiod.isEmpty() || Timeperiod.equalsIgnoreCase("null") || Timeperiod == null
					|| Timeperiod.equalsIgnoreCase(" ") || Timeperiod.equalsIgnoreCase("undefined")) {

				// System.out.println("time period is empty");
				sqlQuery2 = "r_time > now() - INTERVAL 30 MINUTE";

			} else {
				if (Timeperiod.equalsIgnoreCase("Last 10 Minutes")) {
					sqlQuery2 = "r_time > now() - INTERVAL 10 MINUTE";
					//// System.out.println("sqlQuery2: ....." + sqlQuery2);

				} else if (Timeperiod.equalsIgnoreCase("Last 30 Minutes")) {
					sqlQuery2 = "r_time > now() - INTERVAL 30 MINUTE";

					//// System.out.println("sqlQuery2: ....." + sqlQuery2);
				} else if (Timeperiod.equalsIgnoreCase("Last 24 Hours")) {
					sqlQuery2 = "r_time >= now() - INTERVAL 1 DAY";

					//// System.out.println("sqlQuery2: ....." + sqlQuery2);
				} else if (Timeperiod.equalsIgnoreCase("Last 7 Days")) {
					sqlQuery2 = "r_time > now() - INTERVAL 7 DAY";

					//// System.out.println("sqlQuery2: ....." + sqlQuery2);
				} else if (Timeperiod.equalsIgnoreCase("Last 30 Days")) {
					sqlQuery2 = "r_time > now() - INTERVAL 30 DAY";

					//// System.out.println("sqlQuery2: ....." + sqlQuery2);
				}
				/*
				 * else if(Timeperiod.equalsIgnoreCase("Last 6 Months")) {
				 * sqlQuery3="r_time > now() - INTERVAL 6 MONTH"; sqlQuery2 += " " + "AND" + " "
				 * + sqlQuery3 + " "; //System.out.println("sqlQuery2:  ....." + sqlQuery2); }
				 */
				else if (Timeperiod.equalsIgnoreCase("Last 1 year")) {

					sqlQuery2 = "r_time > now() - INTERVAL 12 MONTH";

					//// System.out.println("sqlQuery2: ....." + sqlQuery2);
				} else if (Timeperiod.equalsIgnoreCase("Custom Range")) {
					// System.out.println("in custom range else if");
					if (fromDate.isEmpty() && toDate.isEmpty()) {
						// System.out.println("from date ,to date is empty");
						// System.out.println("sqlQuery2: ....." + sqlQuery2);
					}
					if (!fromDate.isEmpty() && !toDate.isEmpty()) {

						sqlQuery2 = "r_time" + " " + ">=" + " ' " + fromDate + " ' " + "AND" + " " + "r_time" + " "
								+ "<=" + " ' " + toDate + " ' " + " ";

						// System.out.println("sqlQuery2: ....." + sqlQuery2);

					}
				}

			}

		}

		else {
			if (!sqlQuery.isEmpty() || !sqlQuery.equalsIgnoreCase("null") || !(sqlQuery == null)
					|| !sqlQuery.equalsIgnoreCase(" ")) {

				//// System.out.println("Sql ouery is not empty");
				if (Timeperiod.isEmpty() || Timeperiod.equalsIgnoreCase("null") || Timeperiod == null
						|| Timeperiod.equalsIgnoreCase(" ") || Timeperiod.equalsIgnoreCase("undefined")) {

					// System.out.println("time period is empty");
					sqlQuery3 = "r_time > now() - INTERVAL 30 MINUTE";
					sqlQuery2 += " " + "AND" + " " + sqlQuery3 + " ";

				} else {
					if (Timeperiod.equalsIgnoreCase("Last 10 Minutes")) {
						sqlQuery3 = "r_time > now() - INTERVAL 10 MINUTE";
						sqlQuery2 += " " + "AND" + " " + sqlQuery3 + " ";
						//// System.out.println("sqlQuery2: ....." + sqlQuery2);

					} else if (Timeperiod.equalsIgnoreCase("Last 30 Minutes")) {
						sqlQuery3 = "r_time > now() - INTERVAL 30 MINUTE";
						sqlQuery2 += " " + "AND" + " " + sqlQuery3 + " ";
						//// System.out.println("sqlQuery2: ....." + sqlQuery2);
					} else if (Timeperiod.equalsIgnoreCase("Last 24 Hours")) {
						sqlQuery3 = "r_time >= now() - INTERVAL 1 DAY";
						sqlQuery2 += " " + "AND" + " " + sqlQuery3 + " ";
						//// System.out.println("sqlQuery2: ....." + sqlQuery2);
					} else if (Timeperiod.equalsIgnoreCase("Last 7 Days")) {
						sqlQuery3 = "r_time > now() - INTERVAL 7 DAY";
						sqlQuery2 += " " + "AND" + " " + sqlQuery3 + " ";
						//// System.out.println("sqlQuery2: ....." + sqlQuery2);
					} else if (Timeperiod.equalsIgnoreCase("Last 30 Days")) {
						sqlQuery3 = "r_time > now() - INTERVAL 30 DAY";
						sqlQuery2 += " " + "AND" + " " + sqlQuery3 + " ";
						//// System.out.println("sqlQuery2: ....." + sqlQuery2);
					}
					/*
					 * else if(Timeperiod.equalsIgnoreCase("Last 6 Months")) {
					 * sqlQuery3="r_time > now() - INTERVAL 6 MONTH"; sqlQuery2 += " " + "AND" + " "
					 * + sqlQuery3 + " "; //System.out.println("sqlQuery2:  ....." + sqlQuery2); }
					 */
					else if (Timeperiod.equalsIgnoreCase("Last 1 year")) {

						sqlQuery3 = "r_time > now() - INTERVAL 12 MONTH";
						sqlQuery2 += " " + "AND" + " " + sqlQuery3 + " ";
						//// System.out.println("sqlQuery2: ....." + sqlQuery2);
					} else if (Timeperiod.equalsIgnoreCase("Custom Range")) {
						//// System.out.println("in custom range else if");
						if (fromDate.isEmpty() && toDate.isEmpty()) {
							//// System.out.println("from date ,to date is empty");
							//// System.out.println("sqlQuery2: ....." + sqlQuery2);
						}
						if (!fromDate.isEmpty() && !toDate.isEmpty()) {

							sqlQuery3 = "r_time" + " " + ">=" + " ' " + fromDate + " ' " + "AND" + " " + "r_time" + " "
									+ "<=" + " ' " + toDate + " ' " + " ";
							sqlQuery2 += " " + "AND" + " " + sqlQuery3 + " ";
							//// System.out.println("sqlQuery2: ....." + sqlQuery2);

						}
					}

				}
			}
		}

		if ((sqlQuery.isEmpty() || sqlQuery.equalsIgnoreCase("null") || (sqlQuery == null)
				|| sqlQuery.equalsIgnoreCase(" ")) && Timeperiod.isEmpty() || Timeperiod.equalsIgnoreCase("null")
				|| Timeperiod == null || Timeperiod.equalsIgnoreCase(" ")) {
			//// System.out.println("both are empty");
			sqlQuery2 = "empty!";
		}

		//// System.out.println("sqlQuery2: ....." + sqlQuery2);
		return sqlQuery2;

	}

	private boolean validWidgetQueryProperty(String parameter) {

		// will validate properties if all properties are fixed

		return true;
	}

	/*
	 * @Override public JSONArray logreportlisting(String data) { JSONArray array =
	 * null; //System.out.println("Inside the logreportlisting...!!!");
	 * //System.out.println(data); try { array = new JSONArray();
	 * 
	 * List<Object[]> list = null;
	 * 
	 * list = getSession().createSQLQuery(
	 * "Select ip_address,l_datasource,l_date,l_destination_ip,l_destination_port,l_facility,l_level,l_msg,l_param,l_protocol,l_rawmsg,l_severity,l_source_ip,l_source_port,l_subtype,l_threat,l_time,l_type,l_value,r_time From device_all_syslogs Where "
	 * + data + "") .list(); // //System.out.println("list:"+list);
	 * 
	 * for (Object[] objects : list) { JSONArray array1 = new JSONArray();
	 * array1.put(objects[0]); array1.put(objects[1]); array1.put(objects[2]);
	 * array1.put(objects[3]); array1.put(objects[4]); array1.put(objects[5]);
	 * array1.put(objects[6]); array1.put(objects[7]); array1.put(objects[8]);
	 * array1.put(objects[9]); array1.put(objects[10]); array1.put(objects[11]);
	 * array1.put(objects[12]); array1.put(objects[13]); array1.put(objects[14]);
	 * array1.put(objects[15]); array1.put(objects[16]); array1.put(objects[17]);
	 * array1.put(objects[18]); array1.put(objects[19]); array.put(array1); }
	 * 
	 * } catch (Exception e) {
	 * //System.out.println("Exception in logreportlisting DaoImpl method: " + e);
	 * e.printStackTrace(); }
	 * //System.out.println("jsonarray logreportlisting daoimpl" + array); return
	 * array; }
	 */
	@Override
	public String SAVE(String value, String username1, String iinputt, String fromDate, String toDate) {
		String resultQuery = getWidgetQuery(value, fromDate, toDate, Timeperiod);
		//

		// TODO Auto-generated method stub
		Custom_filter_report saveLogin = null;
		saveLogin = new Custom_filter_report();
		String result = null;

		String Date = new SimpleDateFormat("yyyy/MM/dd").format(Calendar.getInstance().getTime());
		String Time = new SimpleDateFormat("HH:mm:ss").format(Calendar.getInstance().getTime());
		try {
			int count = 1;

			saveLogin.setDate(Date);
			saveLogin.setQuery(resultQuery);
			saveLogin.setTime(Time);
			saveLogin.setUser(username1);
			saveLogin.setCount(count);
			saveLogin.setAlias(iinputt);

			//// System.out.println("SAVE values: " + saveLogin);

			getSession().persist(saveLogin);
			result = "success";
		} catch (Exception e) {
			//// System.out.println("Exception in SAVE =" + e);
			e.printStackTrace();
		}

		return result;
	}

	@Override
	public JSONArray aliaslisting() {

		JSONArray array = null;
		//// System.out.println("Inside the aliaslisting...!!!");

		try {
			array = new JSONArray();

			List<Custom_filter_report> Custom_filter_reportList = getSession().createQuery("from Custom_filter_report")
					.list();
			for (Custom_filter_report custom_filter_report : Custom_filter_reportList) {
				JSONArray array1 = new JSONArray();
				array1.put(custom_filter_report.getAlias());
				array.put(array1);

			}

			//// System.out.println("array " + array);

//			List<Object[]> list = null;
//
//			list = getSession().createSQLQuery("Select Alias from Custom_filter_report").list();
//			// //System.out.println("list:"+list);
//
//			for (int i = 0; i < list.size(); i++) {
//				JSONArray array1 = new JSONArray();
//				array1.put(list.get(i).toString());
//
//				array.put(array1);
//			}

//		for (Object[] objects : list) {
//			JSONArray array1 = new JSONArray();
//			array1.put(objects[0]);
//			
//			
//			array.put(array1);
//		}

		} catch (Exception e) {
			//// System.out.println("Exception in aliaslisting DaoImpl method: " + e);
			e.printStackTrace();
		}
		//// System.out.println("jsonarray :::::::::>>>" + array);
		return array;
	}

	@Override
	public JSONArray savedReportlisting(String alias) {

		JSONArray array = null;
		//// System.out.println("Inside the savedReportlisting in daoimpl...!!!");
		//// System.out.println(alias);
		try {
			array = new JSONArray();

			String Querrybuilded = null;

			List<Custom_filter_report> Custom_filter_reportList = getSession()
					.createQuery("From Custom_filter_report Where Alias='" + alias + "'").list();
			for (Custom_filter_report custom_filter_report : Custom_filter_reportList) {

				Querrybuilded = custom_filter_report.getQuery();

			}

			array = new JSONArray();

			List<Object[]> list = null;

			list = getSession().createSQLQuery(
					"Select ip_address,l_datasource,l_date,l_destination_ip,l_destination_port,l_facility,l_level,l_msg,l_param,l_protocol,l_rawmsg,l_severity,l_source_ip,l_source_port,l_subtype,l_threat,l_time,l_type,l_value,r_time From device_all_syslogs Where "
							+ Querrybuilded + "")
					.list();

			// //System.out.println("list:"+list);

			for (Object[] objects : list) {
				JSONArray array1 = new JSONArray();
				array1.put(objects[0]);
				array1.put(objects[1]);
				array1.put(objects[2]);
				array1.put(objects[3]);
				array1.put(objects[4]);
				array1.put(objects[5]);
				array1.put(objects[6]);
				array1.put(objects[7]);
				array1.put(objects[8]);
				array1.put(objects[9]);
				array1.put(objects[10]);
				array1.put(objects[11]);
				array1.put(objects[12]);
				array1.put(objects[13]);
				array1.put(objects[14]);
				array1.put(objects[15]);
				array1.put(objects[16]);
				array1.put(objects[17]);
				array1.put(objects[18]);
				array1.put(objects[19]);
				array.put(array1);
			}

		} catch (Exception e) {
			//// System.out.println("Exception in savedReportlisting DaoImpl method: " + e);
			e.printStackTrace();
		}
		//// System.out.println("jsonarray" + array);
		return array;

	}

	@Override
	public JSONArray viewUserList() {

		List<Custom_filter_report> finalList = new ArrayList();
		JSONArray jarray = new JSONArray();
		JSONArray array1 = new JSONArray();
		//// System.out.println("Inside the viewUserList...!!!");

		try {

			//// System.out.println("Before Projection List ");
			Session s = getSession();

			//// System.out.println("s =" + s);
			Criteria crit = getSession().createCriteria(Custom_filter_report.class);
			crit = crit.setProjection(Projections.projectionList().add(Projections.property("User"))
					.add(Projections.property("query")).add(Projections.property("Date"))
					.add(Projections.property("Time")).add(Projections.property("Alias")));

			@SuppressWarnings("unchecked")
			List<Object[]> lis = crit.list();

			for (Object[] objects : lis) {

				Custom_filter_report dataSet = new Custom_filter_report();

				JSONArray jarray1 = null;
				jarray1 = new JSONArray();

				jarray1.put(objects[0].toString());
				jarray1.put(objects[1].toString());
				jarray1.put(objects[2].toString());
				jarray1.put(objects[3].toString());
				jarray1.put(objects[4].toString());

				jarray1.put(
						"<button class='btn btn-danger' data-toggle='modal' data-target='#modelCompany'><span class='mdi mdi-delete'></span></button>");
				jarray1.put(
						"<button class='btn btn-info' data-toggle='modal' data-target='#editUser'><i class='mdi mdi-table-edit'></button>");

				jarray1.put(
						"<button class='btn btn-default' data-toggle='modal' data-target='#Manage-Application'><i class='mdi mdi-account'></i></button>");

				jarray.put(jarray1);
				//// System.out.println(jarray);
				finalList.add(dataSet);

			}

		} catch (Exception e) {
			//// System.out.println("Exception in ApplicationUserController
			//// getCommandReportDao method: " + e);
			e.printStackTrace();
		}
		//// System.out.println("jsonarray" + finalList);
		return jarray;
	}

	public JSONArray viewreport(String query) {
		// TODO Auto-generated method stub

		//// System.out.println("query=" + query);

		JSONArray array = null;
		// System.out.println("Inside the viewreport in daoimpl...!!!");

		try {
			array = new JSONArray();
			List<Object[]> list = null;

			list = getSession().createSQLQuery(
					"Select ip_address,l_datasource,l_date,l_destination_ip,l_destination_port,l_facility,l_level,l_msg,l_param,l_protocol,l_rawmsg,l_severity,l_source_ip,l_source_port,l_subtype,l_threat,l_time,l_type,l_value,r_time From device_all_syslogs Where "
					+ "" + query + "").list();
		    //System.out.println("list:"+list);
			

			for (Object[] objects : list) {
				JSONArray array1 = new JSONArray();
				array1.put(objects[0]);
				array1.put(objects[1]);
				array1.put(objects[2]);
				array1.put(objects[3]);
				array1.put(objects[4]);
				array1.put(objects[5]);
				array1.put(objects[6]);
				array1.put(objects[7]);
				array1.put(objects[8]);
				array1.put(objects[9]);
				array1.put(objects[10]);
				array1.put(objects[11]);
				array1.put(objects[12]);
				array1.put(objects[13]);
				array1.put(objects[14]);
				array1.put(objects[15]);
				array1.put(objects[16]);
				array1.put(objects[17]);
				array1.put(objects[18]);
				array1.put(objects[19]);
				array.put(array1);
			}

		} catch (Exception e) {
			//// System.out.println("Exception in viewreport DaoImpl method: " + e);
			e.printStackTrace();
		}
		//// System.out.println("jsonarray" + array);
		return array;

	}
}
