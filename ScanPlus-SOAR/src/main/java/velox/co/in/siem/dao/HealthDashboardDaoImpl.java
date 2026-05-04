package velox.co.in.siem.dao;


import java.sql.Timestamp;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.List;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.MatchMode;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.ProjectionList;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.json.JSONArray;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import ATM.DeviceType;
import velox.co.in.siem.model.siem_auth_events_merged_all;
import velox.co.in.siem.model.siem_events_merged_all;
import velox.co.in.siem.model.siem_events_todays_stats;
import velox.co.in.siem.model.siem_network_events_merged_all;

@Repository("healthdashboard_dao")
@Transactional
public class HealthDashboardDaoImpl extends AbstractDao<Integer, siem_network_events_merged_all>
		implements HealthDashboardDao {

	@Autowired
	SessionFactory sessionFactory;

//	@Override
//	public JSONArray getDestIpDetails() {
//		//System.out.println("Inside healthdasfgjserviceImpl getAuthentication method");
//
//		JSONArray jarray = null;
//		JSONArray topDestport = new JSONArray();
//		JSONArray topSrcIP = new JSONArray();
//		JSONArray topDestIP = new JSONArray();
//		JSONArray topThreat = new JSONArray();
//		JSONArray topUser = new JSONArray();
//		JSONArray topNewUser = new JSONArray();
//		JSONArray topimpacthost = new JSONArray();
//
//		int multiplePortLcount = 0;
//
//		try {
//			int topTencount = 0;
//			int topTenDest = 0;
//			int destportdestport = 0;
//			int topTrenaction = 0;
//			int topTenuser = 0;
//			int topTenuser1 = 0;
//			int toptenimpacthost = 0;
//			HashMap<Integer, String> values = DeviceType.values;
//			// //System.out.println("Before Projection List ");
//			Session s = getSession();
//			// ip_address,l_param,l_msg,l_source_ip,l_destination_ip,l_source_port,l_destination_port,l_count
//			// //System.out.println("s =" + s);
//			Criteria crit = getSession().createCriteria(siem_events_merged_all.class);
//			ProjectionList proList = Projections.projectionList();
//			proList.add(Projections.property("r_time"));
//			proList.add(Projections.property("ip_address"));
//			proList.add(Projections.property("l_param"));
//			proList.add(Projections.property("l_msg"));
//			proList.add(Projections.property("l_source_ip"));
//			proList.add(Projections.property("l_destination_ip"));
//			proList.add(Projections.property("l_source_port"));
//			proList.add(Projections.property("l_destination_port"));
//			proList.add(Projections.property("l_count"));
//			proList.add(Projections.property("l_threat"));
//			crit.setProjection(proList);
//
////			Calendar cal = Calendar.getInstance();
////			cal.add(Calendar.HOUR, -24);
////			Date date = cal.getTime();
////			Timestamp timestamp = new Timestamp(System.currentTimeMillis());
////			crit.add(Restrictions.gt("r_time", date));
////			crit.add(Restrictions.lt("r_time", timestamp));
//			String value = values.get(1);
//			//System.out.println("The Device Type =:- " + value);
//			String[] stringarray = value.split("[~]+");
//			int m = Integer.parseInt(stringarray[0]);
//			int d = Integer.parseInt(stringarray[1]);
//			int h = Integer.parseInt(stringarray[2]);
//			//System.out.println("stringarray[0]" + m + d + h);
//			SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
//
//			// //System.out.println("Current Date " + dateFormat.format(date1));
//			Calendar c = Calendar.getInstance();
//			Date date1 = c.getTime();
//			c.setTime(date1);
//			// Perform addition/subtraction
//
//			c.add(Calendar.MONTH, -m);
//			c.add(Calendar.DATE, -d);
//			c.add(Calendar.HOUR, -h);
//
//			// Convert calendar back to Date
//			Date currentDatePlusOne = c.getTime();
//
//			//System.out.println("Updated Datevccxzcz " + dateFormat.format(currentDatePlusOne));
//			crit.add(Restrictions.gt("r_time", currentDatePlusOne));
//			crit.add(Restrictions.lt("r_time", date1));
//			// totalRowCount = crit.list();
//			// array.put(totalRowCount);
//
//			List<Object[]> lis = crit.list();
//
//			// int sr_no=0;
//
//			for (Object[] objects : lis) {
//
//				/// sr_no=sr_no+1;
//				JSONArray array = null;
//				array = new JSONArray();
//				siem_events_merged_all commandList = null;
//				commandList = new siem_events_merged_all();
//				int x = Integer.parseInt(objects[8].toString());
//				// //System.out.println("XXX:" + x);
//				// topDestIP.put(objects[5]);
//				// commandList.setR_time(objects[0].toString());
//				commandList.setIp_address(objects[1].toString());
//				commandList.setL_param(objects[2].toString());
//				commandList.setL_msg(objects[3].toString());
//				commandList.setL_source_ip(objects[4].toString());
//				commandList.setL_destination_ip(objects[5].toString());
//				commandList.setL_source_port(objects[6].toString());
//				commandList.setL_destination_port(objects[7].toString());
////				if (objects[7].toString().equalsIgnoreCase("na")) {
////					commandList.setL_destination_port("Unknown");
////				} else {
////					commandList.setL_destination_port(objects[7].toString());
////				}
//
//				commandList.setL_count((int) objects[8]);
//				commandList.setL_threat(objects[9].toString());
//				// Integer.parseInt(String.valueOf(counterObj[0])
//
//				// impacthostip
//				// //System.out.println("commandList.getIp_address():-"+commandList.getIp_address());
//				if (commandList.getIp_address().equalsIgnoreCase("na")) {
//
//				} else {
//					// //System.out.println("insdie topimpactten");
//					if (topimpacthost.length() == 0 && toptenimpacthost < 10) {
//						JSONObject JSONSrcObj = new JSONObject();
//						JSONSrcObj.put("name", commandList.getIp_address());
//						JSONSrcObj.put("y", x);
//						// JSONSrcObj.put("color", "#6610f2");
//						topimpacthost.put(JSONSrcObj);
//						toptenimpacthost++;
//					} else {
//						boolean foundimpctIP = false;
//						for (int i = 0; i < topimpacthost.length(); i++) {
//							JSONObject JSONSrcObj = topimpacthost.getJSONObject(i);
//							if (JSONSrcObj.get("name").equals(commandList.getIp_address())) {
//								JSONSrcObj.put("y", x + (int) JSONSrcObj.get("y"));
//								// JSONSrcObj.put("z",x + (int) JSONSrcObj.get("y"));
//								foundimpctIP = true;
//								break;
//							}
//						}
//						if (!foundimpctIP && toptenimpacthost < 10) {
//							JSONObject JSONSrcObj = new JSONObject();
//							JSONSrcObj.put("name", commandList.getIp_address());
//							JSONSrcObj.put("y", x);
//							topimpacthost.put(JSONSrcObj);
//							toptenimpacthost++;
//						}
//					}
//				}
//				// impacthost end
//				// destip
//				// //System.out.println("l_threat:" + objects[9].toString());
//				if (commandList.getL_destination_ip().equalsIgnoreCase("na")) {
//
//				} else {
//					if (topDestIP.length() == 0 && topTenDest < 10) {
//						JSONObject JSONSrcObj = new JSONObject();
//						JSONSrcObj.put("name", commandList.getL_destination_ip());
//						JSONSrcObj.put("y", x);
//						// JSONSrcObj.put("color", "#6610f2");
//						topDestIP.put(JSONSrcObj);
//						topTenDest++;
//					} else {
//						boolean foundSrcIp = false;
//						for (int i = 0; i < topDestIP.length(); i++) {
//							JSONObject JSONSrcObj = topDestIP.getJSONObject(i);
//							if (JSONSrcObj.get("name").equals(commandList.getL_destination_ip())) {
//								JSONSrcObj.put("y", x + (int) JSONSrcObj.get("y"));
//								// JSONSrcObj.put("z",x + (int) JSONSrcObj.get("y"));
//								foundSrcIp = true;
//								break;
//							}
//						}
//						if (!foundSrcIp && topTenDest < 10) {
//							JSONObject JSONSrcObj = new JSONObject();
//							JSONSrcObj.put("name", commandList.getL_destination_ip());
//							JSONSrcObj.put("y", x);
//							topDestIP.put(JSONSrcObj);
//							topTenDest++;
//						}
//					}
//				}
//				// destip
//
//				// srcip
//				if (commandList.getL_source_ip().equalsIgnoreCase("na")) {
//
//				} else {
//					if (topSrcIP.length() == 0 && topTencount < 10) {
//						JSONObject JSONSrcObj = new JSONObject();
//						JSONSrcObj.put("name", commandList.getL_source_ip());
//						JSONSrcObj.put("y", x);
//						// JSONSrcObj.put("z", x);
//						topSrcIP.put(JSONSrcObj);
//						topTencount++;
//					} else {
//						boolean foundSrcIp = false;
//						for (int i = 0; i < topSrcIP.length(); i++) {
//							JSONObject JSONSrcObj = topSrcIP.getJSONObject(i);
//							if (JSONSrcObj.get("name").equals(commandList.getL_source_ip())) {
//								JSONSrcObj.put("y", x + (int) JSONSrcObj.get("y"));
//
//								// JSONSrcObj.put("z", x + (int) JSONSrcObj.get("y"));
//								foundSrcIp = true;
//								break;
//							}
//						}
//						if (!foundSrcIp && topTencount < 10) {
//							JSONObject JSONSrcObj = new JSONObject();
//							JSONSrcObj.put("name", commandList.getL_source_ip());
//							JSONSrcObj.put("y", x);
//							// JSONSrcObj.put("z", x);
//
//							topSrcIP.put(JSONSrcObj);
//							topTencount++;
//						}
//					}
//				}
//				// srcip
//				// destport
//				if (commandList.getL_destination_port().equalsIgnoreCase("na")) {
//
//				} else {
//					if (topDestport.length() == 0 && destportdestport < 10) {
//						//System.out.println("XXX of destpoert:" + x);
//						JSONObject JSONSrcObj = new JSONObject();
//						if (commandList.getL_destination_port().contains(",")) {
//							JSONSrcObj.put("name", "Multiple Ports");
//							multiplePortLcount = x;
//							//System.out.println("XXX of multiple port:" + x);
//						} else {
//							JSONSrcObj.put("name", commandList.getL_destination_port());
//						}
//
//						JSONSrcObj.put("y", x);
//						topDestport.put(JSONSrcObj);
//						destportdestport++;
//					} else {
//						//System.out.println("XXX of destpoert of data:" + topDestport);
//						boolean foundSrcIp = false;
//						for (int i = 0; i < topDestport.length(); i++) {
//							JSONObject JSONSrcObj = topDestport.getJSONObject(i);
//							if (JSONSrcObj.get("name").equals(commandList.getL_destination_port())
//									|| commandList.getL_destination_port().contains(",")) {
//								JSONSrcObj.put("y", x + (int) JSONSrcObj.get("y"));
//								foundSrcIp = true;
//								break;
//							}
//						}
//						if (!foundSrcIp && destportdestport < 10) {
//							JSONObject JSONSrcObj = new JSONObject();
//							if (commandList.getL_destination_port().contains(",")) {
//								JSONSrcObj.put("name", "Multiple Ports ");
//							} else {
//								JSONSrcObj.put("name", commandList.getL_destination_port());
//							}
//							JSONSrcObj.put("y", x);
//							topDestport.put(JSONSrcObj);
//							destportdestport++;
//						}
//					}
//				}
//				// destport
//				// action
//				if (commandList.getL_threat().equalsIgnoreCase("na")) {
//
//				} else {
//					if (topThreat.length() == 0 && topTrenaction < 10) {
//						JSONObject JSONSrcObj = new JSONObject();
//						// if (commandList.getL_threat().equalsIgnoreCase("na")) {
//
//						// } else {
//
//						JSONSrcObj.put("name", commandList.getL_threat());
//						JSONSrcObj.put("y", x);
//						topThreat.put(JSONSrcObj);
//						topTrenaction++;
//						// }
//					} else {
//						boolean foundSrcIp = false;
//						for (int i = 0; i < topThreat.length(); i++) {
//							JSONObject JSONSrcObj = topThreat.getJSONObject(i);
//							// if (commandList.getL_threat().equalsIgnoreCase("na")) {
//
//							// } else {
//							if (JSONSrcObj.get("name").equals(commandList.getL_threat())) {
//								JSONSrcObj.put("y", x + (int) JSONSrcObj.get("y"));
//								foundSrcIp = true;
//								break;
//							}
//							// }
//						}
//						if (!foundSrcIp && topTrenaction < 10) {
//							JSONObject JSONSrcObj = new JSONObject();
//							// if (commandList.getL_threat().equalsIgnoreCase("na")) {
//
//							// } else {
//							JSONSrcObj.put("name", commandList.getL_threat());
//							JSONSrcObj.put("y", x);
//							topThreat.put(JSONSrcObj);
//							topTrenaction++;
//						}
//						// }
//					}
//					// action
//				}
//			}
//			Criteria crit1 = getSession().createCriteria(siem_auth_events_merged_all.class);
//			ProjectionList proList1 = Projections.projectionList();
//			proList1.add(Projections.property("l_value"));
//			proList1.add(Projections.property("l_param"));
//			proList1.add(Projections.property("l_count"));
//			crit1.setProjection(proList1);
//
////			Calendar cal1 = Calendar.getInstance();
////			cal1.add(Calendar.HOUR, -24);
////			Date date1 = cal1.getTime();
////			Timestamp timestamp1 = new Timestamp(System.currentTimeMillis());
////			crit1.add(Restrictions.gt("r_time", date1));
////			crit1.add(Restrictions.lt("r_time", timestamp1));
//			String value1 = values.get(1);
//			//System.out.println("The Device Type =:- " + value);
//			String[] stringarray1 = value1.split("[~]+");
//			int m1 = Integer.parseInt(stringarray1[0]);
//			int d1 = Integer.parseInt(stringarray1[1]);
//			int h1 = Integer.parseInt(stringarray1[2]);
//			//System.out.println("stringarray[0]erwew" + m1 + d1 + h1);
//			SimpleDateFormat dateFormat1 = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
//
//			// //System.out.println("Current Date " + dateFormat.format(date1));
//			Calendar c1 = Calendar.getInstance();
//			Date date11 = c1.getTime();
//			c1.setTime(date11);
//			// Perform addition/subtraction
//
//			c1.add(Calendar.MONTH, -m1);
//			c1.add(Calendar.DATE, -d1);
//			c1.add(Calendar.HOUR, -h1);
//
//			// Convert calendar back to Date
//			Date currentDatePlusOne1 = c1.getTime();
//
//			//System.out.println("Updated Datevccxzczerwwererw " + dateFormat.format(currentDatePlusOne1));
//			crit1.add(Restrictions.gt("r_time", currentDatePlusOne1));
//			crit1.add(Restrictions.lt("r_time", date11));
//			List<Object[]> lis1 = crit1.list();
//			for (Object[] objects1 : lis1) {
//
//				siem_auth_events_merged_all commandList1 = null;
//				commandList1 = new siem_auth_events_merged_all();
//				int x1 = Integer.parseInt(objects1[2].toString());
//				//System.out.println("XXXauth :" + x1);
//
//				commandList1.setL_value(objects1[0].toString());
//				commandList1.setL_param(objects1[1].toString());
//				commandList1.setL_count(objects1[2].toString());
//
//				// user
//
//				if (topUser.length() == 0 && topTenuser < 10) {
//					JSONObject JSONSrcObj1 = new JSONObject();
//					JSONSrcObj1.put("name1", commandList1.getL_value());
//					JSONSrcObj1.put("y1", x1);
//					// JSONSrcObj.put("color", "#6610f2");
//					topUser.put(JSONSrcObj1);
//					topTenuser++;
//				} else {
//					boolean foundSrcIp1 = false;
//					for (int i = 0; i < topUser.length(); i++) {
//						JSONObject JSONSrcObj1 = topUser.getJSONObject(i);
//						if (JSONSrcObj1.get("name1").equals(commandList1.getL_value())) {
//							JSONSrcObj1.put("y1", x1 + (int) JSONSrcObj1.get("y1"));
//							// JSONSrcObj.put("z",x + (int) JSONSrcObj.get("y"));
//							foundSrcIp1 = true;
//							break;
//						}
//					}
//					if (!foundSrcIp1 && topTenuser < 10) {
//						JSONObject JSONSrcObj1 = new JSONObject();
//						JSONSrcObj1.put("name1", commandList1.getL_value());
//						JSONSrcObj1.put("y1", x1);
//						topUser.put(JSONSrcObj1);
//						topTenuser++;
//					}
//				}
//				// user
//				// user1
////				if (commandList1.getL_param().equalsIgnoreCase("New user created")
////						|| commandList1.getL_param().equalsIgnoreCase("User Delete")
////						|| commandList1.getL_param().equalsIgnoreCase("User password reset")
////						|| commandList1.getL_param().equalsIgnoreCase("User disable")
////						|| commandList1.getL_param().equalsIgnoreCase("loginfailed")
////						|| commandList1.getL_param().equalsIgnoreCase("loginsuccess")) {
//				if (commandList1.getL_param().equalsIgnoreCase("New user created")
//						|| commandList1.getL_param().equalsIgnoreCase("User Delete")
//						|| commandList1.getL_param().equalsIgnoreCase("User password reset")
//						|| commandList1.getL_param().equalsIgnoreCase("User disable")
//						|| commandList1.getL_param().equalsIgnoreCase("loginfailed")
//						|| commandList1.getL_param().equalsIgnoreCase("loginsuccess")
//
//						|| commandList1.getL_param().equalsIgnoreCase("IPCHANGED")) {
//					if (topNewUser.length() == 0 && topTenuser1 < 10) {
//						JSONObject JSONSrcObj1 = new JSONObject();
//						JSONSrcObj1.put("name1", commandList1.getL_param());
//						JSONSrcObj1.put("y1", x1);
//						// JSONSrcObj.put("color", "#6610f2");
//						topNewUser.put(JSONSrcObj1);
//						topTenuser1++;
//					} else {
//						boolean foundSrcIp1 = false;
//						for (int i = 0; i < topNewUser.length(); i++) {
//							JSONObject JSONSrcObj1 = topNewUser.getJSONObject(i);
//							if (JSONSrcObj1.get("name1").equals(commandList1.getL_param())) {
//								JSONSrcObj1.put("y1", x1 + (int) JSONSrcObj1.get("y1"));
//								// JSONSrcObj.put("z",x + (int) JSONSrcObj.get("y"));
//								foundSrcIp1 = true;
//								break;
//							}
//						}
//						if (!foundSrcIp1 && topTenuser1 < 10) {
//							JSONObject JSONSrcObj1 = new JSONObject();
//							JSONSrcObj1.put("name1", commandList1.getL_param());
//							JSONSrcObj1.put("y1", x1);
//							topNewUser.put(JSONSrcObj1);
//							topTenuser1++;
//						}
//					}
//				}
//				// user1
//			}
//
//		} catch (Exception e) {
//			//System.out.println("Exception in ApplicationUserController getCommandReportDao method: " + e);
//			e.printStackTrace();
//		}
//		//System.out.println(
//				"The Dest IP :- " + topDestIP + "The surce IP :- " + topSrcIP + "The destion port :- " + topDestport
//						+ "The threat:- " + topThreat + "The user:- " + topUser + "The impact host:- " + topimpacthost);
//		JSONObject final_jobj = new JSONObject();
//
//		// final_jobj.put("listing", jarray);
//		final_jobj.put("destport", topDestport);
//		final_jobj.put("srcip", topSrcIP);
//		final_jobj.put("destip", topDestIP);
//		final_jobj.put("threat", topThreat);
//		final_jobj.put("user", topUser);
//		final_jobj.put("newuser", topNewUser);
//		final_jobj.put("impacthost", topimpacthost);
//
//		JSONArray final_jarray = new JSONArray();
//		final_jarray.put(final_jobj);
//		// out.print(final_jarray);
//		// //System.out.println("jsonarray"+topUser);
//		return final_jarray;
//	}
	public JSONArray getDestIpDetails() {
		//System.out.println("Inside healthdasfgjserviceImpl getAuthentication method");

		JSONArray jarray = null;
		JSONArray topDestport = new JSONArray();
		JSONArray topSrcIP = new JSONArray();
		JSONArray topDestIP = new JSONArray();
		JSONArray topThreat = new JSONArray();
		JSONArray topUser = new JSONArray();
		JSONArray topNewUser = new JSONArray();
		JSONArray topimpacthost = new JSONArray();
		String space1 = "-";
		int multiplePortLcount = 0;

		try {
			int topTencount = 0;
			int topTenDest = 0;
			int destportdestport = 0;
			int topTrenaction = 0;
			int topTenuser = 0;
			int topTenuser1 = 0;
			int toptenimpacthost = 0;
			HashMap<Integer, String> values = DeviceType.values;

			String value11 = values.get(1);
			//System.out.println("The Device Type =:- " + value11);
			String[] stringarray111 = value11.split("[~]+");
			int m11 = Integer.parseInt(stringarray111[0]);
			int d11 = Integer.parseInt(stringarray111[1]);
			int h11 = Integer.parseInt(stringarray111[2]);
			// //System.out.println("stringarray[0]" + m11 + d11 + h11);
			SimpleDateFormat dateFormat = new SimpleDateFormat("dd/M/yyyy");
			String n = "NA";
			String space = " ";
			// //System.out.println("Current Date " + dateFormat.format(date1));
			Calendar c11 = Calendar.getInstance();
			Date date111 = c11.getTime();
			c11.setTime(date111);
			// Perform addition/subtraction

			c11.add(Calendar.MONTH, -m11);
			c11.add(Calendar.DATE, -d11);
			c11.add(Calendar.HOUR, -h11);

//			c11.add(Calendar.DATE, -7);
//			c11.add(Calendar.HOUR, -24);

			// Convert calendar back to Date
			Date currentDatePlusOne11 = c11.getTime();
			////System.out.println("Updated Datevccxzcz currentDatePlusOne11 " + dateFormat.format(currentDatePlusOne11));
			// //System.out.println("Before Projection List ");
			Session s = getSession();
			// ip_address,l_param,l_msg,l_source_ip,l_destination_ip,l_source_port,l_destination_port,l_count
			// //System.out.println("s =" + s);
			// Destport
			Criteria critport = getSession().createCriteria(siem_events_merged_all.class);
			ProjectionList proListport = Projections.projectionList();
			proListport.add(Projections.sum("l_count"), "count");
			proListport.add(Projections.property("l_destination_port"));
			proListport.add(Projections.groupProperty("l_destination_port"));
			critport.setProjection(proListport);
			critport.add(Restrictions.gt("r_time", currentDatePlusOne11));
			critport.add(Restrictions.lt("r_time", date111));

			critport.add(Restrictions.ne("l_destination_port", n).ignoreCase());
			critport.add(Restrictions.ne("l_destination_port", space));
			critport.add(Restrictions.ne("l_destination_port", space1));
			critport.add(Restrictions.isNotNull("l_destination_port"));
			critport.addOrder(Order.desc("count"));
			List<Object[]> lisport = critport.list();
			long mutiport_count = 0;
			int toptendestport = 0;
			// int sr_no=0;
			for (Object[] objectsport : lisport) {

				JSONObject JSONSrcObjport = new JSONObject();

				if (objectsport[1].toString().contains(",")) {
					mutiport_count += (long) objectsport[0];

				} else {
					if (toptendestport < 10) {
						JSONSrcObjport.put("name", objectsport[1]);
						JSONSrcObjport.put("y", objectsport[0]);
						topDestport.put(JSONSrcObjport);
						toptendestport++;
					}
				}

				// //System.out.println("array1 of final:" + topDestport);
			}

			if (mutiport_count > 0) {
				if (toptendestport < 10) {
					JSONObject JSONSrcObj1 = new JSONObject();
					JSONSrcObj1.put("name", "Multiport");
					JSONSrcObj1.put("y", mutiport_count);
					topDestport.put(JSONSrcObj1);
					toptendestport++;
				}

			}

			// //System.out.println("array2 for destport:=" + topDestport + "toptendestport="
			// + toptendestport);
			// end destport
			// srip
			Criteria critsrip = getSession().createCriteria(siem_events_merged_all.class);
			ProjectionList proListsrip = Projections.projectionList();
			proListsrip.add(Projections.sum("l_count"), "count");
			proListsrip.add(Projections.property("l_source_ip"));
			proListsrip.add(Projections.groupProperty("l_source_ip"));
			critsrip.setProjection(proListsrip);
			critsrip.add(Restrictions.gt("r_time", currentDatePlusOne11));
			critsrip.add(Restrictions.lt("r_time", date111));

			critsrip.add(Restrictions.ne("l_source_ip", n).ignoreCase());
			critsrip.add(Restrictions.ne("l_source_ip", space));
			critsrip.add(Restrictions.ne("l_source_ip", space1));
			critsrip.add(Restrictions.isNotNull("l_source_ip"));
			critsrip.addOrder(Order.desc("count"));
			List<Object[]> lissrip = critsrip.list();

			int toptensrip = 0;
			// int sr_no=0;
			for (Object[] objectssrip : lissrip) {

				JSONObject JSONSrcsrip = new JSONObject();

				if (toptensrip < 10) {
					JSONSrcsrip.put("name1", objectssrip[1]);
					JSONSrcsrip.put("y1", objectssrip[0]);
					topSrcIP.put(JSONSrcsrip);
					toptensrip++;

				}

				// //System.out.println("array1 of final:" + topDestport);
			}

			// //System.out.println("array2 for srcip:=" + topSrcIP + "srcip=" + toptensrip);
			// end srpip
			// destip
			Criteria critdestip = getSession().createCriteria(siem_events_merged_all.class);
			ProjectionList proListdestip = Projections.projectionList();
			proListdestip.add(Projections.sum("l_count"), "count");
			proListdestip.add(Projections.property("l_destination_ip"));
			proListdestip.add(Projections.groupProperty("l_destination_ip"));
			critdestip.setProjection(proListdestip);
			critdestip.add(Restrictions.gt("r_time", currentDatePlusOne11));
			critdestip.add(Restrictions.lt("r_time", date111));

			critdestip.add(Restrictions.ne("l_destination_ip", n).ignoreCase());
			critdestip.add(Restrictions.ne("l_destination_ip", space));
			critdestip.add(Restrictions.ne("l_destination_ip", space1));
			critdestip.add(Restrictions.isNotNull("l_destination_ip"));
			critdestip.addOrder(Order.desc("count"));
			List<Object[]> lisdestip = critdestip.list();

			int toptendestip = 0;
			// int sr_no=0;
			for (Object[] objectsdestip : lisdestip) {

				JSONObject JSONSrcdestip = new JSONObject();

				if (toptendestip < 10) {
					JSONSrcdestip.put("name2", objectsdestip[1]);
					JSONSrcdestip.put("y2", objectsdestip[0]);
					topDestIP.put(JSONSrcdestip);
					toptendestip++;

				}
				// //System.out.println("array1 of final:" + topDestport);
			}

			// //System.out.println("array2 for topDestIP:=" + topDestIP + "srcip=" +
			// toptendestip);
			// end destip
			// l_threat
			Criteria critthreat = getSession().createCriteria(siem_events_merged_all.class);
			ProjectionList proListthreat = Projections.projectionList();
			proListthreat.add(Projections.sum("l_count"), "count");
			proListthreat.add(Projections.property("l_threat"));
			proListthreat.add(Projections.groupProperty("l_threat"));
			critthreat.setProjection(proListthreat);
			critthreat.add(Restrictions.gt("r_time", currentDatePlusOne11));
			critthreat.add(Restrictions.lt("r_time", date111));

			// critthreat.add(Restrictions.ne("l_threat", n));
			critthreat.add(Restrictions.ne("l_threat", n).ignoreCase());
			critthreat.add(Restrictions.ne("l_threat", space));
			critthreat.add(Restrictions.ne("l_threat", space1));
			critthreat.add(Restrictions.isNotNull("l_threat"));
			critthreat.addOrder(Order.desc("count"));
			List<Object[]> listhreat = critthreat.list();

			int toptenthreat = 0;
			// int sr_no=0;
			for (Object[] objectsthreat : listhreat) {

				JSONObject JSONSrcthreat = new JSONObject();

				if (toptenthreat < 10) {
					JSONSrcthreat.put("name3", objectsthreat[1]);
					JSONSrcthreat.put("y3", objectsthreat[0]);
					topThreat.put(JSONSrcthreat);
					toptenthreat++;

				}
				// //System.out.println("array1 of final:" + topDestport);
			}

			//System.out.println("array2 for l_threat:=" + topThreat + "l_threat=" + toptenthreat);
			// end topThreat
			// impacthost
			Criteria critimpacthost = getSession().createCriteria(siem_events_merged_all.class);
			ProjectionList proListimpacthost = Projections.projectionList();
			proListimpacthost.add(Projections.sum("l_count"), "count");
			proListimpacthost.add(Projections.property("ip_address"));
			proListimpacthost.add(Projections.groupProperty("ip_address"));
			critimpacthost.setProjection(proListimpacthost);
			critimpacthost.add(Restrictions.ne("ip_address", n).ignoreCase());
			critimpacthost.add(Restrictions.ne("ip_address", space));
			critimpacthost.add(Restrictions.ne("ip_address", space1));
			critimpacthost.add(Restrictions.isNotNull("ip_address"));
			critimpacthost.add(Restrictions.gt("r_time", currentDatePlusOne11));
			critimpacthost.add(Restrictions.lt("r_time", date111));
			critimpacthost.addOrder(Order.desc("count"));

			List<Object[]> lisimpacthost = critimpacthost.list();

			int toptenimpacthost1 = 0;
			// int sr_no=0;
			for (Object[] objectsimpacthost : lisimpacthost) {

				JSONObject JSONSrcimpacthost = new JSONObject();

				if (toptenimpacthost1 < 10) {
					JSONSrcimpacthost.put("name5", objectsimpacthost[1]);
					JSONSrcimpacthost.put("y5", objectsimpacthost[0]);
					topimpacthost.put(JSONSrcimpacthost);
					toptenimpacthost1++;

				}

				// //System.out.println("array1 of final:" + topDestport);
			}
			// user
			Criteria crituser = getSession().createCriteria(siem_auth_events_merged_all.class);
			ProjectionList proListuser = Projections.projectionList();
			proListuser.add(Projections.sum("l_count"), "count");
			proListuser.add(Projections.property("l_value"));
			proListuser.add(Projections.groupProperty("l_value"));
			crituser.setProjection(proListuser);
			crituser.add(Restrictions.ne("l_value", n).ignoreCase());
			crituser.add(Restrictions.ne("l_value", space));
			crituser.add(Restrictions.ne("l_value", space1));
			crituser.add(Restrictions.isNotNull("l_value"));
			crituser.add(Restrictions.gt("r_time", currentDatePlusOne11));
			crituser.add(Restrictions.lt("r_time", date111));
			crituser.addOrder(Order.desc("count"));

			List<Object[]> lisuser = crituser.list();

			int toptenuser = 0;
			// int sr_no=0;
			for (Object[] objectsuser : lisuser) {

				JSONObject JSONSrcuser = new JSONObject();
				 //System.out.println("objectsuser[1] of user:=" + objectsuser[1]);

				if (toptenuser < 10) {

					JSONSrcuser.put("name4", objectsuser[1]);
					JSONSrcuser.put("y4", objectsuser[0]);
					topUser.put(JSONSrcuser);
					toptenuser++;

				}

			}

		} catch (Exception e) {
			//System.out.println("Exception in ApplicationUserController getCommandReportDao method: " + e);
			e.printStackTrace();
		}
		JSONObject final_jobj = new JSONObject();

		// final_jobj.put("listing", jarray);
		final_jobj.put("destport", topDestport);
		final_jobj.put("srcip", topSrcIP);
		final_jobj.put("destip", topDestIP);
		final_jobj.put("threat", topThreat);
		final_jobj.put("user", topUser);
		// final_jobj.put("newuser", topNewUser);
		final_jobj.put("impacthost", topimpacthost);

		JSONArray final_jarray = new JSONArray();
		final_jarray.put(final_jobj);
		
		//System.out.println("Inside finalllllll jasooon for health  :::: "+final_jarray);
		// out.print(final_jarray);
		// //System.out.println("jsonarray"+topUser);
		return final_jarray;
	}

	public JSONArray getlcount() {
		//System.out.println("Inside dashboardserviceImpl getAuthentication method");

		JSONArray array = null;
		array = new JSONArray();
//		JSONArray array1 = null;
//		array1= new JSONArray();
		JSONArray array2 = null;
		array2 = new JSONArray();
		List<Integer> arr = null;
		int up = 0;
		// //System.out.println("Inside the getlcountata1 ...!!!");

		try {
			// //System.out.println("Before Projection List in getlcount");
			Session s = getSession();
			HashMap<Integer, String> values = DeviceType.values;
			// //System.out.println("s =" + s);

			String value11 = values.get(1);
			// //System.out.println("The Device Type =:- " + value11);
			String[] stringarray111 = value11.split("[~]+");
			int m11 = Integer.parseInt(stringarray111[0]);
			int d11 = Integer.parseInt(stringarray111[1]);
			int h11 = Integer.parseInt(stringarray111[2]);
			// //System.out.println("stringarray[0]" + m11 + d11 + h11);
			SimpleDateFormat dateFormat = new SimpleDateFormat("dd/M/yyyy");
			String n = "NA";
			String space = " ";
			// //System.out.println("Current Date " + dateFormat.format(date1));
			Calendar c11 = Calendar.getInstance();
			Date date111 = c11.getTime();
			c11.setTime(date111);
			// Perform addition/subtraction

			c11.add(Calendar.MONTH, -m11);
			c11.add(Calendar.DATE, -d11);
			c11.add(Calendar.HOUR, -h11);

			// Convert calendar back to Date
			Date currentDatePlusOne11 = c11.getTime();

			Criteria crit4 = getSession().createCriteria(siem_events_merged_all.class);
			ProjectionList proList4 = Projections.projectionList();
			proList4.add(Projections.sum("l_count"));
			crit4.setProjection(proList4);
			// //System.out.println("Updated Datevccxzcz " +
			// dateFormat.format(currentDatePlusOne11));
			crit4.add(Restrictions.gt("r_time", currentDatePlusOne11));
			crit4.add(Restrictions.lt("r_time", date111));

			List totalRowCount4 = crit4.list();

			array.put(totalRowCount4);
			// //System.out.println("Updated Datevccxzcz " +
			// dateFormat.format(currentDatePlusOne11));
			Criteria crit1 = getSession().createCriteria(siem_events_merged_all.class);
			ProjectionList proList1 = Projections.projectionList();
			proList1.add(Projections.countDistinct("l_source_ip"));
			crit1.setProjection(proList1);
			crit1.add(Restrictions.gt("r_time", currentDatePlusOne11));
			crit1.add(Restrictions.lt("r_time", date111));

			// crit1.add(Restrictions.ne("l_source_ip", n));
			crit1.add(Restrictions.ne("l_source_ip", n).ignoreCase());
			crit1.add(Restrictions.ne("l_source_ip", space));
			crit1.add(Restrictions.isNotNull("l_source_ip"));

			//System.out.println("Projection List startedxzcxzzcx" + proList1);

			List totalRowCount1 = crit1.list();
			array.put(totalRowCount1);
			Criteria crit11 = getSession().createCriteria(siem_events_merged_all.class);
			ProjectionList proList11 = Projections.projectionList();
			proList11.add(Projections.countDistinct("l_destination_ip"));
			crit11.setProjection(proList11);
			// //System.out.println("Updated Datevccxzcz " +
			// dateFormat.format(currentDatePlusOne11));
			crit11.add(Restrictions.gt("r_time", currentDatePlusOne11));
			crit11.add(Restrictions.lt("r_time", date111));
			// crit11.add(Restrictions.ne("l_destination_ip", n));
			crit11.add(Restrictions.ne("l_destination_ip", n).ignoreCase());
			crit11.add(Restrictions.ne("l_destination_ip", space));
			crit11.add(Restrictions.isNotNull("l_destination_ip"));
			List totalRowCount2 = crit11.list();

			array.put(totalRowCount2);
			Criteria crit3 = getSession().createCriteria(siem_auth_events_merged_all.class);
			ProjectionList proList3 = Projections.projectionList();
			proList3.add(Projections.countDistinct("l_value"));
			crit3.setProjection(proList3);
			// //System.out.println("Updated Datevccxzcz " +
			// dateFormat.format(currentDatePlusOne11));
			crit3.add(Restrictions.gt("r_time", currentDatePlusOne11));
			crit3.add(Restrictions.lt("r_time", date111));
			crit3.add(Restrictions.ne("l_value", n).ignoreCase());
			crit3.add(Restrictions.ne("l_value", space));
			crit3.add(Restrictions.isNotNull("l_value"));

//			crit3.add(Restrictions.disjunction().add(Restrictions.eq("l_threat", "Authentication"))
//					.add(Restrictions.eq("l_threat", "configchange"))
//
//			);
			List totalRowCount3 = crit3.list();

			array.put(totalRowCount3);

			// array.put(dateFormat.format(currentDatePlusOne11));
		} catch (Exception e) {
			e.printStackTrace();
			// TODO: handle exception
		}
		// //System.out.println("jsonarray of lcount" + array);
		return array;

	}

	@Override
	public JSONArray getOnClickInfoDao(String type, String data) {
		HashMap<Integer, String> values = DeviceType.values;
		//System.out.println("Onclick Info DaoImpl in healthdashboard!!!"+type+" "+data);
		JSONArray array1 = new JSONArray();
		String data1 = "";
		String n = "NA";
		String space = " ";
		try {
			HashMap<String, String> hm = DeviceType.hm;
			// //System.out.println("The type in DaoImpl is :- " + data);
			if (data.equals("all")) {
				// //System.out.println("Inside all");
				data = data;
			} else {
				// //System.out.println("Inside else data");
				data = data.substring(0, data.indexOf("("));
			}

			Session s = getSession();
			String value = values.get(1);
			int percentage = 0;
			double total_per = 0.0;
			double per = 0;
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

//			c.add(Calendar.MONTH, -m);
//			c.add(Calendar.DATE, -d);
//			c.add(Calendar.HOUR, -h);
			c.add(Calendar.HOUR, -24);

			// Convert calendar back to Date
			Date currentDatePlusOne = c.getTime();

			//System.out.println("Updated Datevccxzcz " + dateFormat.format(currentDatePlusOne));
			// //System.out.println("s =" + s);
			Criteria crit = getSession().createCriteria(siem_events_merged_all.class);
			ProjectionList proList = Projections.projectionList();
			proList.add(Projections.property("r_time"));
			proList.add(Projections.property("l_source_ip"));
			proList.add(Projections.property("ip_address"));
			proList.add(Projections.property("l_destination_ip"));
			proList.add(Projections.property("l_param"));
			proList.add(Projections.property("l_value"));
			proList.add(Projections.property("l_msg"));
			proList.add(Projections.property("l_count"));
			proList.add(Projections.property("l_destination_port"));
			proList.add(Projections.property("l_level"));

//			if (type.equalsIgnoreCase("User_act")) {
//				crit.add(Restrictions.eq("l_param", data));
//			}
			if (type.equalsIgnoreCase("impact_host")) {
				if (data.equals("all")) {
					crit.add(Restrictions.ne("ip_address", n).ignoreCase());
					crit.add(Restrictions.ne("ip_address", space));
					crit.add(Restrictions.isNotNull("ip_address"));

				} else {

					crit.add(Restrictions.eq("ip_address", data));

				}
			} else if (type.equalsIgnoreCase("top_user")) {
				if (data.equals("all")) {
					crit.add(Restrictions.ne("l_value", n).ignoreCase());
					crit.add(Restrictions.ne("l_value", space));
					crit.add(Restrictions.isNotNull("l_value"));

				} else {
					crit.add(Restrictions.eq("l_value", data));
				}

			} else if (type.equalsIgnoreCase("src_ip")) {
				if (data.equals("all")) {
					crit.add(Restrictions.ne("l_source_ip", n).ignoreCase());
					crit.add(Restrictions.ne("l_source_ip", space));
					crit.add(Restrictions.isNotNull("l_source_ip"));
					crit.add(Restrictions.sqlRestriction("l_source_ip REGEXP '^[A-Za-z0-9]'"));

				} else {
					crit.add(Restrictions.eq("l_source_ip", data));
				}
			} else if (type.equalsIgnoreCase("dest_ip")) {
				if (data.equals("all")) {
					crit.add(Restrictions.ne("l_destination_ip", n).ignoreCase());
					crit.add(Restrictions.ne("l_destination_ip", space));
					crit.add(Restrictions.isNotNull("l_destination_ip"));
					crit.add(Restrictions.sqlRestriction("l_destination_ip REGEXP '^[A-Za-z0-9]'"));

				} else {
					crit.add(Restrictions.eq("l_destination_ip", data));
				}
			} else if (type.equalsIgnoreCase("dest_port")) {
				//System.out.println("Data1:" + data);
				if (data.equals("all")) {
					crit.add(Restrictions.ne("l_destination_port", n).ignoreCase());
					crit.add(Restrictions.ne("l_destination_port", space));
					crit.add(Restrictions.isNotNull("l_destination_port"));

				} else {
					if (data.equalsIgnoreCase("Multiport ")) {
						//System.out.println("Multiport");
						String matchString = "'%[%'";
//				      criteria.add(Restrictions.like(
//				"empName", matchString));
						crit.add(Restrictions.like("l_destination_port", "[%"));
					} else {
						//System.out.println("not Multiport");
						crit.add(Restrictions.eq("l_destination_port", data));
					}
				}
			} else if (type.equalsIgnoreCase("threat")) {
				if (data.equals("all")) {
					crit.add(Restrictions.ne("l_threat", n).ignoreCase());
					crit.add(Restrictions.ne("l_threat", space));
					crit.add(Restrictions.isNotNull("l_threat"));

				} else {
					crit.add(Restrictions.eq("l_threat", data));
				}
			}

			crit.setProjection(proList);

//			Calendar cal = Calendar.getInstance();
//			cal.add(Calendar.HOUR, -24);
//			Date date = cal.getTime();
//			Timestamp timestamp = new Timestamp(System.currentTimeMillis());
//			crit.add(Restrictions.gt("r_time", date));
//			crit.add(Restrictions.lt("r_time", timestamp));
			//System.out.println("currentDatePlusOne "+currentDatePlusOne+" "+date1);
			crit.add(Restrictions.gt("r_time", currentDatePlusOne));
			crit.add(Restrictions.lt("r_time", date1));

			@SuppressWarnings("unchecked")
			List<Object[]> lis = crit.list();
			//System.out.println("The List :- " + lis.toString());
			for (Object[] objects : lis) {
				JSONArray array = null;
				array = new JSONArray();
				siem_events_merged_all commandList = null;
				commandList = new siem_events_merged_all();
				JSONObject jsonrow = new JSONObject();
				jsonrow.put("date", objects[0]);
				jsonrow.put("ip", objects[2]);
				// array.put(objects[0]);

				// array.put(objects[2]);
				String ipp = objects[2].toString();
				String type1 = hm.get(ipp);

				// array.put(stringarray[0]);
				// array.put(stringarray[1]);
				if (type1 == null) {
					jsonrow.put("device", "NA");
					jsonrow.put("branch", "NA");
				} else {
					String[] stringarray = type1.split("[~]+");

					jsonrow.put("device", stringarray[0]);
					jsonrow.put("branch", stringarray[1]);
				}

				// jsonrow.put("sourceip",objects[1].toString());
				if (objects[1].toString().equalsIgnoreCase("NA")) {
					jsonrow.put("sourceip", objects[2].toString());
				} else {
					jsonrow.put("sourceip",
							"<a href='#'  style='color:#60a3e8'  data-target='#modal-editdevice' data-toggle='modal' onclick='viewsourceip(\""
									+ objects[1].toString() + "\")'>" + objects[1].toString() + "</a>");
				}
				if (data.equalsIgnoreCase("Multiport ")) {
					if (objects[3].toString().equalsIgnoreCase("NA")) {
						jsonrow.put("destionip", objects[2]);
					} else {
						jsonrow.put("destionip", "<a href='#' style='color: #71aaf1cc;'onclick='eventDetails11(\""
								+ objects[8].toString() + "\")'>" + objects[3] + " >>(Port) </a>");
					}

				} else {
					// array.put(objects[3]);
					if (objects[3].toString().equalsIgnoreCase("NA")) {
						jsonrow.put("destionip", objects[2]);
					} else {
						jsonrow.put("destionip", objects[3]);
					}

				}
				// jsonrow.put("rule", objects[5].toString());
				jsonrow.put("param", objects[4]);
				// jsonrow.put("value",objects[5].toString());
				String pattern = ".*T[^u]\\d+\\..*";
				String pattern1 = ".*T[^u]\\d+";
				// //System.out.println("objects1[7].toString().matches(pattern1):"+objects1[7].toString().matches(pattern1));
				if (objects[5].toString().matches(pattern) || objects[5].toString().matches(pattern1)) {
					jsonrow.put("value",
							"<a href='#'  style='color:#60a3e8'  data-target='#modal-editdevice' data-toggle='modal' onclick='viewRule(\""
									+ objects[5].toString() + "\")'>" + objects[5].toString() + "</a>");
				} else {
					// //System.out.println("NO MATCH");
					jsonrow.put("value", objects[5].toString());
				}
				jsonrow.put("count", objects[7]);
				jsonrow.put("msg", objects[6]);
				String level1;
				String isLevel = "";
				if (objects[9] == null) {
					level1 = "0";

					// isLevel = "false";
				} else {
					level1 = objects[9].toString();

					total_per = Double.parseDouble(level1) / 7;

					percentage = (int) (total_per * 100);

				}
				jsonrow.put("level", percentage);

				array1.put(jsonrow);
			}
		} catch (Exception e) {
			//System.out.println("[Error Geting Onclick info DaoIMPL ]" + e);
			e.printStackTrace();
		}
		return array1;
	}

	@Override
	public JSONArray getModalDetails() {
		// TODO Auto-generated method stub
		return null;
	}
}
