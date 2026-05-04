package velox.co.in.siem.dao;

import java.io.FileNotFoundException;
import java.sql.Timestamp;
import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.List;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
//import org.apache.naming.java.javaURLContextFactory;
import org.hibernate.Criteria;
import org.hibernate.Query;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.ProjectionList;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.hibernate.transform.Transformers;
import org.json.JSONArray;
import org.json.simple.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.env.Environment;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import ATM.DeviceType;
import ATM.Elastic;
import velox.co.in.siem.model.GroupNamesMaster;
import velox.co.in.siem.model.ReputationIpDetails;
import velox.co.in.siem.model.User_events_action;
import velox.co.in.siem.model.User_inventory_stat;
import velox.co.in.siem.model.add_brances;
import velox.co.in.siem.model.add_device;
import velox.co.in.siem.model.device_all_syslogs;
import velox.co.in.siem.model.login_scanplus;
import velox.co.in.siem.model.os_complience;
import velox.co.in.siem.model.siem_audit_login_user;
import velox.co.in.siem.model.siem_auth_events_merged_all;
import velox.co.in.siem.model.siem_event_action_list;
import velox.co.in.siem.model.siem_events_merged_all;
import velox.co.in.siem.model.siem_events_todays_stats;
import velox.co.in.siem.model.siem_network_events_merged_all;
import velox.co.in.siem.model.siem_tip;

@Repository("report_dao")
@Transactional
public class ReportDaoImpl extends AbstractDao<add_device, Integer> implements ReportDao {
	@Autowired
	SessionFactory sessionFactory;

//	@Autowired
//	Environment environment;
//	ElasticSearchConnector es = null;
//private static final Logger logger = LogManager.getLogger( ElasticSearchRun.class.getName() );

//	private static String NUMBER_OF_SHARDS  = "number_of_shards";
//	private static String NUMBER_OF_REPLICAS= "number_of_replicas";
//	
//	private static String CLUSTER_NAME 		= "cluster_name";
//	
//	private static String INDEX_NAME 		= "index_name";
//	private static String INDEX_TYPE 		= "index_type";
//	
//	private static String IP  = "master_ip";
//	private static String PORT= "master_port";
//	PropertyReader properties = null;
//	ElasticSearchConnector es = null;

	@Override
	public JSONArray getbranch() {
		JSONArray array1 = new JSONArray();
		try {
			// Criteria crit = createEntityCriteria();
			ProjectionList proList = Projections.projectionList();
			proList.add(Projections.property("location"), "location");
			// crit.setProjection(Projections.distinct(proList));
			Criteria detailscriteria = getSession().createCriteria(add_device.class)
					.setProjection(Projections.distinct(proList));

			@SuppressWarnings("unchecked")
			List<add_device> data = detailscriteria.setResultTransformer(Transformers.aliasToBean(add_device.class))
					.list();
			for (add_device all : data) {

				array1.put(all.getLocation());
			}

		} catch (Exception e) {
			// System.out.println("Exception in ApplicationUserController
			// getCommandReportDao method: " + e);
			e.printStackTrace();
		}
		return array1;
	}

	@Override
	public JSONArray getDevicePCName(String branchName1) {
		JSONArray array2 = null;
		try {
			array2 = new JSONArray();
			// //System.out.println(branchName1);
			String branch[] = branchName1.split(",");
			ProjectionList proList = Projections.projectionList();
			proList.add(Projections.property("device_ip"), "device_ip");
			// crit.setProjection(Projections.distinct(proList));
			Criteria detailscriteria = getSession().createCriteria(add_device.class)
					.setProjection(Projections.distinct(proList));
			detailscriteria.add(Restrictions.in("location", branch));
			@SuppressWarnings("unchecked")
			List<add_device> data = detailscriteria.setResultTransformer(Transformers.aliasToBean(add_device.class))
					.list();

			for (add_device all : data) {
				// //System.out.println("Devive IP : " + all.getDevice_ip());
				array2.put(all.getDevice_ip());
			}

		} catch (Exception e) {
			// System.out.println("Exception in ApplicationUserController
			// getCommandReportDao method: " + e);
			e.printStackTrace();
		}

		return array2;

	}

	@Override
	public JSONArray logreportList(String FromDate, String ToDate, String BranchName, String DeviceIP) {
		// System.out.println("IP" + DeviceIP);

		JSONArray jarray = new JSONArray();
		JSONArray array1 = new JSONArray();
		// System.out.println("Inside the getthreatdetailslogrport...!!!");
		Timestamp timestamp = new Timestamp(System.currentTimeMillis());
		// System.out.println("timestamp before" + timestamp);
		try {
			String IP1[] = DeviceIP.split(",");
			String IP[] = DeviceIP.split(",");
			// //System.out.println("TP:" + IP1);
			// //System.out.println("Before Projection List ");
			Session s = getSession();
//			SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd hh:mm:ss");
//			Date parsedDate = dateFormat.parse(FromDate);
//			Timestamp from_date = new java.sql.Timestamp(parsedDate.getTime());
//			Date parsedDate1 = dateFormat.parse(ToDate);
//			Timestamp to_date = new java.sql.Timestamp(parsedDate1.getTime());
			DateFormat df2 = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
			Date from_date = df2.parse(FromDate);

			Date to_date = df2.parse(ToDate);
			// //System.out.println("c.setTime(to_date);"+to_date);
			// //System.out.println("s =" + s);

			Criteria crit = getSession().createCriteria(device_all_syslogs.class);
			crit = crit.setProjection(Projections.projectionList().add(Projections.property("r_time"))
					.add(Projections.property("ip_address")).add(Projections.property("l_severity"))
					.add(Projections.property("l_facility")).add(Projections.property("l_type"))
					.add(Projections.property("l_source_ip")).add(Projections.property("l_source_port"))
					.add(Projections.property("l_destination_ip")).add(Projections.property("l_destination_port"))
					.add(Projections.property("l_protocol")).add(Projections.property("l_datasource"))
					.add(Projections.property("l_param")).add(Projections.property("l_value"))
					.add(Projections.property("l_msg"))

					.add(Projections.property("l_threat")).add(Projections.property("l_date"))
					.add(Projections.property("l_time")).add(Projections.property("l_level")));
			crit.add(Restrictions.in("ip_address", IP1));
			crit.add(Restrictions.ge("r_time", from_date));
			crit.add(Restrictions.le("r_time", to_date));

			@SuppressWarnings("unchecked")
			List<Object[]> lis = crit.list();

			for (Object[] objects : lis) {

				JSONArray jarray1 = null;
				jarray1 = new JSONArray();
				jarray1.put(objects[0].toString());
				jarray1.put(objects[1].toString());
				jarray1.put(objects[2].toString());
				jarray1.put(objects[17].toString());
				jarray1.put(objects[3].toString());
				jarray1.put(objects[4].toString());
				jarray1.put(objects[5].toString());
				if (objects[6].toString().contains(",")) {
					jarray1.put("Multiple ports");
				} else {
					jarray1.put(objects[6].toString());
				}
				// jarray1.put(objects[6].toString());
				// jarray1.put(objects[7].toString());
				if (objects[7].toString().equalsIgnoreCase("NA")) {
					jarray1.put(objects[1]);
				} else {
					jarray1.put(objects[7]);
				}
				if (objects[8].toString().contains(",")) {
					jarray1.put("Multiple ports");
				} else {
					jarray1.put(objects[8].toString());
				}
				jarray1.put(objects[9].toString());
				jarray1.put(objects[10].toString());
				jarray1.put(objects[11].toString());
				jarray1.put(objects[12].toString());
				jarray1.put(objects[13].toString());
				jarray1.put(objects[14].toString());
				jarray1.put(objects[15].toString());
				jarray1.put(objects[16].toString());

				jarray.put(jarray1);
				// //System.out.println(jarray);
				// finalList.add(dataSet);

			}

		} catch (Exception e) {
			// System.out.println("Exception in ApplicationUserController
			// getCommandReportDao method: " + e);
			e.printStackTrace();
		}
		// System.out.println("jsonarray length" + jarray.length());
		Timestamp timestamp2 = new Timestamp(System.currentTimeMillis());
		// System.out.println("timestamp after:" + timestamp2);

		return jarray;
		// try {
//				properties = new PropertyReader( getRelativeResourcePath( "config.properties" ) );
//			
//			
//			String numberOfShards  	= properties.read( NUMBER_OF_SHARDS );
//			String numberOfReplicas	= properties.read( NUMBER_OF_REPLICAS );
//			
//			String clusterName 		= properties.read( CLUSTER_NAME );
//			
//			String indexName 		= properties.read( INDEX_NAME );
//			String indexType 		= properties.read( INDEX_TYPE );
//			
//			String ip 				= properties.read( IP );
//			int    port				= Integer.parseInt( properties.read( PORT ) );
//		
//			es = new ElasticSearchConnector( clusterName, ip, port );
//			
//			// check if elastic search cluster is healthy
//			es.isClusterHealthy();
//			JSONArray jarray1 = null;
//			//jarray1 = new JSONArray();
//			jarray=es.queryResultsWithAgeFilter( indexName, indexType,from_date,to_date);
//			//jarray.put(jarray1);
//			} catch ( Exception e) {
//	            //System.out.println("[ERROR0 ]+"+e.toString());
//	            e.printStackTrace();
//	        }
		// return jarray;
	}

	@Override
	public JSONArray policyreportList(String fromDate, String toDate, String branchName, String deviceIP,
			String policyName) {
		// //System.out.println("IP" + deviceIP);
		// //System.out.println("Policy" + policyName);

		JSONArray jarray = new JSONArray();
		JSONArray array1 = new JSONArray();
		// //System.out.println("Inside the getthreatdetailslogrport...!!!");

		try {
			String IP1[] = deviceIP.split(",");
			// String IP[] =DeviceIP.split(",");
			// System.out.println("TP:" + IP1);
			// System.out.println("Before Projection List " + policyName);
			Session s = getSession();
			// String ploicylist = "";
			String ploicylist[] = policyName.split(",");
//			if (policyName.equalsIgnoreCase("authentication")) {
//				ploicylist = " l_param in('loginsuccess','loginfailed')";
//			} else if (policyName.equalsIgnoreCase("useractivity")) {
//				ploicylist = " l_param in('New user created','User Delete','User password reset','User disable')";
//			} else if (policyName.equalsIgnoreCase("NETWORK")) {
//				ploicylist = "l_threat='NETWORK'";
//			} else if (policyName.equalsIgnoreCase("authentication,useractivity")) {
//				ploicylist = " l_param in('loginsuccess','loginfailed','New user created','User Delete','User password reset','User disable')";
//			} else if (policyName.equalsIgnoreCase("authentication,NETWORK")) {
//				ploicylist = " (l_param in('loginsuccess','loginfailed') OR l_threat='NETWORK')";
//			} else if (policyName.equalsIgnoreCase("useractivity,NETWORK")) {
//				ploicylist = " (l_param in('New user created','User Delete','User password reset','User disable') OR l_threat='NETWORK')";
//			} else if (policyName.equalsIgnoreCase("authentication,useractivity,NETWORK")) {
//				ploicylist = " (l_param in('loginsuccess','loginfailed','New user created','User Delete','User password reset','User disable') OR l_threat='NETWORK')";
//			}

//			SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd hh:mm:ss");
//			Date parsedDate = dateFormat.parse(fromDate);
//			Timestamp from_date = new java.sql.Timestamp(parsedDate.getTime());
//			Date parsedDate1 = dateFormat.parse(toDate);
//			Timestamp to_date = new java.sql.Timestamp(parsedDate1.getTime());
			DateFormat df2 = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
			Date from_date = df2.parse(fromDate);

			Date to_date = df2.parse(toDate);
			// System.out.println("c.setTime(to_date);" + to_date);
			// System.out.println("s =" + s);
			Criteria crit = getSession().createCriteria(siem_events_merged_all.class);
			crit = crit.setProjection(Projections.projectionList().add(Projections.property("r_time"))
					.add(Projections.property("ip_address")).add(Projections.property("l_severity"))
					.add(Projections.property("l_facility")).add(Projections.property("l_type"))
					.add(Projections.property("l_source_ip")).add(Projections.property("l_source_port"))
					.add(Projections.property("l_destination_ip")).add(Projections.property("l_destination_port"))
					.add(Projections.property("l_protocol")).add(Projections.property("l_datasource"))
					.add(Projections.property("l_param")).add(Projections.property("l_value"))
					.add(Projections.property("l_msg")).add(Projections.property("l_threat"))
					.add(Projections.property("l_count")).add(Projections.property("l_date"))
					.add(Projections.property("l_time")));
			crit.add(Restrictions.in("ip_address", IP1));
			crit.add(Restrictions.ge("r_time", from_date));
			crit.add(Restrictions.le("r_time", to_date));
			// crit.add(Restrictions.sqlRestriction(ploicylist));
			crit.add(Restrictions.in("l_threat", ploicylist));

			@SuppressWarnings("unchecked")
			List<Object[]> lis = crit.list();

			for (Object[] objects : lis) {

				JSONArray jarray1 = null;
				jarray1 = new JSONArray();
				jarray1.put(objects[0].toString());
				jarray1.put(objects[1].toString());
				jarray1.put(objects[2].toString());
				jarray1.put(objects[3].toString());
				jarray1.put(objects[4].toString());
				jarray1.put(objects[5].toString());
				if (objects[6].toString().contains(",")) {
					jarray1.put("Multiple ports");
				} else {
					jarray1.put(objects[6].toString());
				}
				// jarray1.put(objects[6].toString());
				// jarray1.put(objects[7].toString());
				if (objects[7].toString().equalsIgnoreCase("NA")) {
					jarray1.put(objects[1]);
				} else {
					jarray1.put(objects[7]);
				}
				if (objects[8].toString().contains(",")) {
					jarray1.put("Multiple ports");
				} else {
					jarray1.put(objects[8].toString());
				}
				jarray1.put(objects[9].toString());
				jarray1.put(objects[10].toString());
				jarray1.put(objects[11].toString());
				jarray1.put(objects[12].toString());
				jarray1.put(objects[13].toString());
				jarray1.put(objects[14].toString());
				jarray1.put(objects[15].toString());
				jarray1.put(objects[16].toString());
				jarray1.put(objects[17].toString());

				jarray.put(jarray1);
				// //System.out.println(jarray);
				// finalList.add(dataSet);

			}

		} catch (Exception e) {
			// System.out.println("Exception in ApplicationUserController
			// getCommandReportDao method: " + e);
			e.printStackTrace();
		}
//			//System.out.println("jsonarray"+finalList);
		return jarray;
	}

	@Override
	public JSONArray severityreportList(String fromDate, String toDate, String branchName, String deviceIP,
			String severityName) {
		// //System.out.println("IP"+deviceIP);
		// //System.out.println("Policy"+severityName);

		JSONArray jarray = new JSONArray();
		JSONArray array1 = new JSONArray();
		// System.out.println("Inside the getthreatdetailslogrport...!!!");

		try {
			String IP1[] = deviceIP.split(",");
			String severitylist[] = severityName.split(",");

			// String IP[] =DeviceIP.split(",");
			// System.out.println("severitylist:" + severityName);
			// //System.out.println("Before Projection List ");
			Session s = getSession();

//			SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd hh:mm:ss");
//			Date parsedDate = dateFormat.parse(fromDate);
//			Timestamp from_date = new java.sql.Timestamp(parsedDate.getTime());
//			Date parsedDate1 = dateFormat.parse(toDate);
//			Timestamp to_date = new java.sql.Timestamp(parsedDate1.getTime());
			DateFormat df2 = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
			Date from_date = df2.parse(fromDate);

			Date to_date = df2.parse(toDate);
			// System.out.println("c.setTime(to_date);" + to_date);
			// System.out.println("s =" + s);
			Criteria crit = getSession().createCriteria(siem_events_merged_all.class);
			crit = crit.setProjection(Projections.projectionList().add(Projections.property("r_time"))
					.add(Projections.property("ip_address")).add(Projections.property("l_severity"))
					.add(Projections.property("l_facility")).add(Projections.property("l_type"))
					.add(Projections.property("l_source_ip")).add(Projections.property("l_source_port"))
					.add(Projections.property("l_destination_ip")).add(Projections.property("l_destination_port"))
					.add(Projections.property("l_protocol")).add(Projections.property("l_datasource"))
					.add(Projections.property("l_param")).add(Projections.property("l_value"))
					.add(Projections.property("l_msg")).add(Projections.property("l_threat"))
					.add(Projections.property("l_count")).add(Projections.property("l_date"))
					.add(Projections.property("l_time")).add(Projections.property("l_level")));
			crit.add(Restrictions.in("ip_address", IP1));
			crit.add(Restrictions.ge("r_time", from_date));
			crit.add(Restrictions.le("r_time", to_date));
			crit.add(Restrictions.in("l_severity", severitylist));

			@SuppressWarnings("unchecked")
			List<Object[]> lis = crit.list();

			for (Object[] objects : lis) {

				JSONArray jarray1 = null;
				jarray1 = new JSONArray();
				jarray1.put(objects[0].toString());
				jarray1.put(objects[1].toString());
				jarray1.put(objects[2].toString());
				jarray1.put(objects[18].toString());
				jarray1.put(objects[3].toString());
				jarray1.put(objects[4].toString());
				jarray1.put(objects[5].toString());
				if (objects[6].toString().contains(",")) {
					jarray1.put("Multiple ports");
				} else {
					jarray1.put(objects[6].toString());
				}
				// jarray1.put(objects[6].toString());
				// jarray1.put(objects[7].toString());
				if (objects[7].toString().equalsIgnoreCase("NA")) {
					jarray1.put(objects[1]);
				} else {
					jarray1.put(objects[7]);
				}
				if (objects[8].toString().contains(",")) {
					jarray1.put("Multiple ports");
				} else {
					jarray1.put(objects[8].toString());
				}
				jarray1.put(objects[9].toString());
				jarray1.put(objects[10].toString());
				jarray1.put(objects[11].toString());
				jarray1.put(objects[12].toString());
				jarray1.put(objects[13].toString());
				jarray1.put(objects[14].toString());
				jarray1.put(objects[15].toString());
				jarray1.put(objects[16].toString());
				jarray1.put(objects[17].toString());

				jarray.put(jarray1);
				// //System.out.println(jarray);
				// finalList.add(dataSet);

			}

		} catch (Exception e) {
			// System.out.println("Exception in ApplicationUserController
			// getCommandReportDao method: " + e);
			e.printStackTrace();
		}
//			//System.out.println("jsonarray"+finalList);
		return jarray;
	}

//	@Override
//	public JSONArray misreportList(String fromDate, String toDate, String branchName, String deviceIP) {
//
//		JSONArray jarray = new JSONArray();
//		JSONArray array1 = new JSONArray();
//		//System.out.println("Inside the getthreatdetailslogrport...!!!");
//
//		try {
//			String IP1[] = deviceIP.split(",");
//
//			Session s = getSession();
//
//			DateFormat df2 = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
//			Date from_date = df2.parse(fromDate);
//
//			Date to_date = df2.parse(toDate);
//
//			SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'");
//
//			//System.out.println(sdf.format(from_date));
//			//System.out.println(sdf.format(to_date));
//
//			// es = new ElasticSearchConnector( Elastic.CLUSTER_NAME, Elastic.IP,
//			// Elastic.PORT );
//			es = new ElasticSearchConnector(environment.getRequiredProperty("cluster_name"),
//					environment.getRequiredProperty("master_ip"),
//					Integer.parseInt(environment.getRequiredProperty("master_port")));
//			// check if elastic search cluster is healthy
//			es.isClusterHealthy();
//			// jarray=es.queryResultsWithAgeFilter(Elastic.INDEX_NAME,
//			// Elastic.INDEX_TYPE,sdf.format(from_date),sdf.format(to_date),IP1);
//			jarray = es.queryResultsWithAgeFilter(environment.getRequiredProperty("index_name"),
//					environment.getRequiredProperty("index_type"), sdf.format(from_date), sdf.format(to_date), IP1);
//		} catch (Exception e) {
//			//System.out.println("Exception in ApplicationUserController getCommandReportDao method: " + e);
//			e.printStackTrace();
//		}
////			//System.out.println("jsonarray"+finalList);
//		return jarray;
//	}

	@Override
	public JSONArray getuser() {
		JSONArray array1 = new JSONArray();
		try {
			// Criteria crit = createEntityCriteria();
			ProjectionList proList = Projections.projectionList();
			proList.add(Projections.property("username"), "username");
			// crit.setProjection(Projections.distinct(proList));
			Criteria detailscriteria = getSession().createCriteria(login_scanplus.class)
					.setProjection(Projections.distinct(proList));

			@SuppressWarnings("unchecked")
			List<login_scanplus> data = detailscriteria
					.setResultTransformer(Transformers.aliasToBean(login_scanplus.class)).list();
			for (login_scanplus all : data) {

				array1.put(all.getUsername());
			}

		} catch (Exception e) {
			// System.out.println("Exception in ApplicationUserController
			// getCommandReportDao method: " + e);
			e.printStackTrace();
		}
		return array1;
	}

	@Override
	public JSONArray useractivityreportList(String fromDate, String toDate, String userName, String action) {

		JSONArray jarray = new JSONArray();
		JSONArray array1 = new JSONArray();
		// System.out.println("Inside the getthreatdetailslogrport...!!!");

		try {

			String actionlist[] = action.split(",");

			Session s = getSession();

			DateFormat df2 = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
			Date from_date = df2.parse(fromDate);

			Date to_date = df2.parse(toDate);
			// System.out.println("c.setTime(to_date);" + to_date);
			Criteria crit = getSession().createCriteria(siem_audit_login_user.class);
			crit = crit.setProjection(Projections.projectionList().add(Projections.property("CDATE"))
					.add(Projections.property("USERNAME")).add(Projections.property("ACTIVITY")));
			crit.add(Restrictions.eq("USERNAME", userName));
			crit.add(Restrictions.ge("CDATE", from_date));
			crit.add(Restrictions.le("CDATE", to_date));
			crit.add(Restrictions.in("ACTION", actionlist));

			List<Object[]> lis = crit.list();
			// //System.out.println("list size:="+lis.size());
			for (Object[] objects : lis) {

				JSONArray jarray1 = null;
				jarray1 = new JSONArray();
				jarray1.put(objects[0].toString());
				jarray1.put(objects[1].toString());
				jarray1.put(objects[2].toString());
				// //System.out.println("objects[0].toString()):="+objects[0].toString());
				jarray.put(jarray1);
				// //System.out.println(jarray);
				// finalList.add(dataSet);

			}

		} catch (Exception e) {
			// System.out.println("Exception in ApplicationUserController
			// getCommandReportDao method: " + e);
			e.printStackTrace();
		}
		// //System.out.println("jsonarray"+jarray);
		return jarray;
	}

//	@Override
//	public JSONArray areachart(String parameter) {
//		// //System.out.println("areachartss");
//		JSONObject jobj = null;
//		JSONArray jarray = null;
//
//		try {
//			jarray = new JSONArray();
//			
//			Query branch1 = null;
//		
//			List<String> branches=new ArrayList<String>();
//			String[] parametervalues = parameter.split(",");
//			for(String paraval:parametervalues)
//			{
//				branches.add("'"+paraval+"'");
//
//			}
//
//			branch1=getSession().createSQLQuery("select device_ip from add_device where location in("+branches.toString().replace("[","").replace("]","")+")");
//		//	System.out.println("branch query:::::::"+branch1);
//			List<Object> iplist1 = branch1.list();
//			List<String> ipaddresslist1=new ArrayList<>();
//			for(Object ips:iplist1)
//			{
//				String ip_ad =ips.toString();
//				ip_ad="'" +  ip_ad  + "'";
//				ipaddresslist1.add(ip_ad);
//			}
//			// Query query = getSession().createSQLQuery(
//			// "SELECT (DATE(NOW()) - INTERVAL `day` DAY) AS
//			// `Date`,SUM(COALESCE(l_emergancy,0)) AS `Emergency`,SUM(COALESCE(l_alerts,0))
//			// AS `Alerts`,SUM(COALESCE(l_critical,0)) AS
//			// `Critical`,SUM(COALESCE(l_error,0)) AS `Error`,SUM(COALESCE(l_warning,0)) AS
//			// `Warning`,SUM(COALESCE(l_notice,0)) AS
//			// `Notice`,SUM(COALESCE(l_information,0)) AS
//			// `Information`,SUM(COALESCE(l_debug,0)) AS `Debug` FROM (SELECT 0 AS `day`
//			// UNION SELECT 1 UNION SELECT 2 UNION SELECT 3 UNION SELECT 4 UNION SELECT 5
//			// UNION SELECT 6 UNION SELECT 7 UNION SELECT 8 UNION SELECT 9 UNION SELECT 10
//			// UNION SELECT 11 UNION SELECT 12 UNION SELECT 13 UNION SELECT 14) AS `week`
//			// LEFT JOIN `siem_events_todays_stats` ON DATE(`c_time`) = (DATE(CURDATE()) -
//			// INTERVAL `day` DAY) GROUP BY `Date` ORDER BY `Date` ASC");
//			Calendar cal = Calendar.getInstance();
//			cal.add(Calendar.DATE, -15);
//			// //System.out.println("Date = " + cal.getTime());
//			Timestamp timestamp = new Timestamp(System.currentTimeMillis());
//			// //System.out.println("timestamp" + timestamp);
//			DateFormat formatter;
//			List<Date> dates = new ArrayList<Date>();
//			formatter = new SimpleDateFormat("yyyy-MM-dd");
//			Query query = null;
//
//			Date startDate = timestamp;
//			Date endDate = cal.getTime();
//			Date date = cal.getTime();
//			// Calendar cal = Calendar.getInstance();
//			cal.setTime(date);
//			if (cal.getTime().before(timestamp)) {
//				cal.add(Calendar.DATE, 1);
//				// //System.out.println(cal.getTime());
//				Date date1 = cal.getTime();
//				// //System.out.println("date1:" + formatter.format(date1));
//				// //System.out.println("DB Type:::" +
//				// environment.getRequiredProperty("jdbc.url"));
//				String DBType = environment.getRequiredProperty("jdbc.url");
//				if (DBType.contains("mysql")) {
//					query = getSession().createSQLQuery(
//							" SELECT  DATE_FORMAT(c_time, '%Y-%m-%d') as y1_ ,SUM(COALESCE(l_emergancy,0)) AS Emergency,SUM(COALESCE(l_alerts,0)) AS Alerts,SUM(COALESCE(l_critical,0)) AS Critical,SUM(COALESCE(l_error,0)) AS Error,SUM(COALESCE(l_warning,0)) AS Warning,SUM(COALESCE(l_notice,0)) AS Notice,SUM(COALESCE(l_information,0)) AS Information,SUM(COALESCE(l_debug,0)) AS Debug FROM siem_events_todays_stats where ip_address in ("+ipaddresslist1.toString().replace("[","").replace("]","")+")  group BY DATE_FORMAT(c_time, '%Y-%m-%d') ORDER BY c_time desc");
//
//				} else {
//					query = getSession().createSQLQuery(
//							" SELECT  convert(date,c_time,103) as y1_ ,SUM(COALESCE(l_emergancy,0)) AS Emergency,SUM(COALESCE(l_alerts,0)) AS Alerts,SUM(COALESCE(l_critical,0)) AS Critical,SUM(COALESCE(l_error,0)) AS Error,SUM(COALESCE(l_warning,0)) AS Warning,SUM(COALESCE(l_notice,0)) AS Notice,SUM(COALESCE(l_information,0)) AS Information,SUM(COALESCE(l_debug,0)) AS Debug FROM siem_events_todays_stats where ip_address in ("+ipaddresslist1.toString().replace("[","").replace("]","")+")  group BY CONVERT(date,c_time,103),c_time ORDER BY c_time desc");
//				}
//				// //System.out.println("Query:"+query);
//
//				// query=SELECT convert(date,c_time,103) AS Date, SUM(COALESCE(l_count,0)) AS
//				// l_count FROM siem_events_todays_stats where convert(date,c_time,103) BETWEEN
//				// convert(date,DATEADD(DAY, -9, GETDATE()),103) AND convert(date,GETDATE(),103)
//				// GROUP BY convert(date,c_time,103) ORDER BY convert(date,c_time,103) ASC
//
////			    Criteria crit = getSession().createCriteria(siem_events_todays_stats.class);
////				ProjectionList proList = Projections.projectionList();
////
////				//proList.add(Projections.property("c_time"));
////				proList.add(Projections.sum("l_count"));
////				proList.add(Projections.groupProperty("c_time"));
////			
////
////				crit.setProjection(proList);
////				
////				crit.add(Restrictions.eq("c_time", formatter.format(date1)));
//				String s = formatter.format(date1);
//				List<Object[]> lis = query.list();
//
//				int sr_no = 0;
//				// //System.out.println("list11"+lis.size());
//				if (lis.size() == 0) {
//					jobj = new JSONObject();
//					// //System.out.println("inside lis.size()" + s);
//					jobj.put("Date1", s);
//					// //System.out.println("jobj:" + jobj);
//					jobj.put("Emergency1", 0);
//					jobj.put("Alerts1", 0);
//					jobj.put("Critical1", 0);
//					jobj.put("Error1", 0);
//					jobj.put("Warning1", 0);
//					jobj.put("Notice1", 0);
//					jobj.put("Information1", 0);
//					jobj.put("Debug1", 0);
//
//					jarray.put(jobj);
//					// //System.out.println("jarray:" + jarray);
//				} else {
//
//					for (Object[] objects : lis) {
//						jobj = new JSONObject();
//						siem_events_todays_stats commandList = null;
//						commandList = new siem_events_todays_stats();
//						// //System.out.println("Date :- " + objects[0].toString());
//						jobj.put("Date1", objects[0]);
//						jobj.put("Emergency1", objects[1]);
//						jobj.put("Alerts1", objects[2]);
//						jobj.put("Critical1", objects[3]);
//						jobj.put("Error1", objects[4]);
//						jobj.put("Warning1", objects[5]);
//						jobj.put("Notice1", objects[6]);
//						jobj.put("Information1", objects[7]);
//						jobj.put("Debug1", objects[8]);
//
//						jarray.put(jobj);
//
//					}
//				}
//			}
//			////System.out.println("jarray output1" + jarray);
//			// out.print(jarray);
//		} catch (Exception e) {
//			//System.out.println("Exception in system count in datewise details :-" + e);
//			e.printStackTrace();
//		}
//
//		return jarray;
//
//	}

	@Override
	public JSONArray getviewevents() {
		JSONArray array1 = new JSONArray();
		try {
			// Criteria crit = createEntityCriteria();
			ProjectionList proList = Projections.projectionList();
			proList.add(Projections.property("l_threat"), "l_threat");
			// crit.setProjection(Projections.distinct(proList));
			Criteria detailscriteria = getSession().createCriteria(siem_event_action_list.class)
					.setProjection(Projections.distinct(proList));

			@SuppressWarnings("unchecked")
			List<siem_event_action_list> data = detailscriteria
					.setResultTransformer(Transformers.aliasToBean(siem_event_action_list.class)).list();
			for (siem_event_action_list all : data) {

				array1.put(all.getL_threat());
			}

		} catch (Exception e) {
			// System.out.println("Exception in ApplicationUserController
			// getCommandReportDao method: " + e);
			e.printStackTrace();
		}
		return array1;
	}

	@Override
	public JSONArray getActionName(String eventName1) {
		JSONArray array2 = null;
		try {
			array2 = new JSONArray();
			// System.out.println(eventName1);
			String eventName[] = eventName1.split(",");
			ProjectionList proList = Projections.projectionList();
			proList.add(Projections.property("l_action"), "l_action");
			// crit.setProjection(Projections.distinct(proList));
			Criteria detailscriteria = getSession().createCriteria(siem_event_action_list.class)
					.setProjection(Projections.distinct(proList));
			detailscriteria.add(Restrictions.in("l_threat", eventName));
			@SuppressWarnings("unchecked")
			List<siem_event_action_list> data = detailscriteria
					.setResultTransformer(Transformers.aliasToBean(siem_event_action_list.class)).list();
			for (siem_event_action_list all : data) {
				// //System.out.println("Action Name : " + all.getL_action());
				array2.put(all.getL_action());
			}

		} catch (Exception e) {
			// System.out.println("Exception in ApplicationUserController
			// getCommandReportDao method: " + e);
			e.printStackTrace();
		}
		return array2;
	}

	@Override
	public JSONArray actiontakenreportListDao(String fromDate, String toDate, String BranchName, String DeviceIP) {
		JSONArray jarray = new JSONArray();
		JSONArray array1 = new JSONArray();
		// //System.out.println("Inside the getthreatdetailslogrport...!!!");

		try {
			String BranchName1[] = BranchName.split(",");
			String DeviceIP1[] = DeviceIP.split(",");
			// String IP[] =DeviceIP.split(",");
			// //System.out.println("TP:"+IP1);
			// //System.out.println("Before Projection List ");
			Session s = getSession();

			SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd hh:mm:ss");
			Date parsedDate = dateFormat.parse(fromDate);
			Timestamp from_date = new java.sql.Timestamp(parsedDate.getTime());
			Date parsedDate1 = dateFormat.parse(toDate);
			Timestamp to_date = new java.sql.Timestamp(parsedDate1.getTime());

			// //System.out.println("s =" + s);
			Criteria crit = getSession().createCriteria(siem_event_action_list.class);
			crit = crit.setProjection(Projections.projectionList().add(Projections.property("l_date"))
					.add(Projections.property("ip_address")).add(Projections.property("l_threat"))
					.add(Projections.property("l_param")).add(Projections.property("l_value"))

					.add(Projections.property("l_action")).add(Projections.property("source_ip"))
					.add(Projections.property("source_port")));

			// crit.add(Restrictions.in("l_threat", eventName1));
			crit.add(Restrictions.ge("l_date", from_date));
			crit.add(Restrictions.le("l_date", to_date));
			crit.add(Restrictions.in("ip_address", DeviceIP1));

			@SuppressWarnings("unchecked")
			List<Object[]> lis = crit.list();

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
				jarray.put(jarray1);
				// //System.out.println(jarray);
				// finalList.add(dataSet);

			}

		} catch (Exception e) {
			// System.out.println("Exception in ApplicationUserController
			// getCommandReportDao method: " + e);
			e.printStackTrace();
		}
//		//System.out.println("jsonarray"+finalList);
		return jarray;
	}

	@Override
	public JSONArray applyGetIpAddressesDao(String branch, String ip) {
		String branch123 = branch.replace(",", "','");
		// System.out.println("Branch Values:-" + branch123);
		String atmid123 = ip.replace(",", "','");
		// System.out.println("ATM Values:-" + atmid123);
		JSONArray array = null;
		List<add_device> finalList = new ArrayList<>();
		try {
			array = new JSONArray();
			List<Object[]> lis = getSession().createSQLQuery(
					"select device_type, device_ip,location,customer from add_device where  location in('" + branch123
							+ "') and device_ip in ('" + atmid123 + "')")
					.list();
			int srno = 0;
			for (Object[] objects : lis) {
				srno++;
				JSONArray array1 = null;
				array1 = new JSONArray();
//				array1.put(
//						"<input type='checkbox' class='check2' id='check' name='check' value=\"" + objects[1] + "\"");
				array1.put("<input type='text' style='display:none' id='sr" + objects[1] + "' value='" + srno + "'>"
						+ srno);
				array1.put(objects[1]);
				array1.put(objects[2]);
				array1.put(objects[0]);
				array1.put(objects[3]);
				array1.put("Applying Policy&nbsp;&nbsp;<span id='spin" + srno
						+ "' style='display: none;'><i class='fa fa-refresh fa-spin fa-10x'></i></span>");
//				array1.put(
//						"<button class='btn btn-info' data-toggle='modal' data-target='#editUser' onclick='editUserDetails(\""
//								+ objects[1].toString() 
//								+ "\")'><i class='mdi mdi-table-edit'></button>");
				array.put(array1);
			}
			// //System.out.println("This is the complete list array:::::-----" + array);
		} catch (Exception e) {
			// System.out.println("Exception in apply maintenance policy dao ipml :- " + e);
			e.printStackTrace();
		}
		return array;

	}

	@Override
	public String GetIpToRunPolicyDao(String atmid) {
		String ip_address = null;
		String oem = null;

		try {
			@SuppressWarnings("unchecked")
			List<add_device> dataList = getSession().createQuery("from add_device where device_ip='" + atmid + "'")
					.list();

			for (add_device ipList : dataList) {
				ip_address = ipList.getDevice_ip();
				oem = ipList.getLocation();
				// System.out.println("IpAddress - " + ip_address + " OEM - " + oem);
			}
		} catch (Exception e) {
			// System.out.println("Exception in ATMDetailsDaoImpl getIpAddressDao method: "
			// + e);
			e.printStackTrace();
		}
		return String.valueOf(ip_address) + "~" + oem;
	}

	private static String getRelativeResourcePath(String resource) throws FileNotFoundException {

		String d = "D:\\Siem\\server agent\\21-9-2021\\SecureITSIEM\\SecureITSIEM\\src\\config.properties";

//	        if (resource == null || resource.equals("")) {
//	            throw new IllegalArgumentException(resource);
//	        }
		//
//	        URL url = ElasticSearchRun.class.getClassLoader().getResource(resource);
		//
//	        if (url == null) {
//	            throw new FileNotFoundException(resource);
//	        }

		return d;
	}

	@Override
	public JSONArray MitreList(String fromDate, String toDate, String branchName, String deviceIP, String subtype) {
		// //System.out.println("IP"+deviceIP);
		// //System.out.println("Policy"+severityName);

		JSONArray jarray = new JSONArray();
		JSONArray array1 = new JSONArray();
		// System.out.println("Inside the MitreListReport...!!!" + subtype + deviceIP);

		try {
			String IP1[] = deviceIP.split(",");
			String subtype1[] = subtype.split(",");
			// subtype = subtype.replaceAll(",", "','");

			// String IP[] =DeviceIP.split(",");

			// //System.out.println("Before Projection List ");
			Session s = getSession();

//			SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd hh:mm:ss");
//			Date parsedDate = dateFormat.parse(fromDate);
//			Timestamp from_date = new java.sql.Timestamp(parsedDate.getTime());
//			Date parsedDate1 = dateFormat.parse(toDate);
//			Timestamp to_date = new java.sql.Timestamp(parsedDate1.getTime());
			DateFormat df2 = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
			Date from_date = df2.parse(fromDate);

			Date to_date = df2.parse(toDate);
			// System.out.println("c.setTime(to_date);" + to_date);
			// System.out.println("s =" + s);
			Criteria crit = getSession().createCriteria(siem_events_merged_all.class);
			crit = crit.setProjection(Projections.projectionList().add(Projections.property("r_time"))
					.add(Projections.property("ip_address")).add(Projections.property("l_severity"))
					.add(Projections.property("l_facility")).add(Projections.property("l_type"))
					.add(Projections.property("l_source_ip")).add(Projections.property("l_source_port"))
					.add(Projections.property("l_destination_ip")).add(Projections.property("l_destination_port"))
					.add(Projections.property("l_protocol")).add(Projections.property("l_datasource"))
					.add(Projections.property("l_param")).add(Projections.property("l_value"))
					.add(Projections.property("l_msg")).add(Projections.property("l_threat"))
					.add(Projections.property("l_count")).add(Projections.property("l_date"))
					.add(Projections.property("l_time")));
			crit.add(Restrictions.in("ip_address", IP1));
			crit.add(Restrictions.ge("r_time", from_date));
			crit.add(Restrictions.le("r_time", to_date));
			crit.add(Restrictions.eq("l_threat", "MITRE"));
			crit.add(Restrictions.in("l_param", subtype1));

			@SuppressWarnings("unchecked")
			List<Object[]> lis = crit.list();

			for (Object[] objects : lis) {

				JSONArray jarray1 = null;
				jarray1 = new JSONArray();
				jarray1.put(objects[0].toString());
				jarray1.put(objects[1].toString());
				jarray1.put(objects[2].toString());
				jarray1.put(objects[3].toString());
				jarray1.put(objects[4].toString());
				jarray1.put(objects[5].toString());
				if (objects[6].toString().contains(",")) {
					jarray1.put("Multiple ports");
				} else {
					jarray1.put(objects[6].toString());
				}
				// jarray1.put(objects[6].toString());
				// jarray1.put(objects[7].toString());
				if (objects[7].toString().equalsIgnoreCase("NA")) {
					jarray1.put(objects[1]);
				} else {
					jarray1.put(objects[7]);
				}
				if (objects[8].toString().contains(",")) {
					jarray1.put("Multiple ports");
				} else {
					jarray1.put(objects[8].toString());
				}
				jarray1.put(objects[9].toString());
				jarray1.put(objects[10].toString());
				jarray1.put(objects[11].toString());
				jarray1.put(objects[12].toString());
				jarray1.put(objects[13].toString());
				jarray1.put(objects[14].toString());
				jarray1.put(objects[15].toString());
				jarray1.put(objects[16].toString());
				jarray1.put(objects[17].toString());

				jarray.put(jarray1);
				// //System.out.println(jarray);
				// finalList.add(dataSet);

			}

		} catch (Exception e) {
			// System.out.println("Exception in MitreListReport getCommandReportDao method:
			// " + e);
			e.printStackTrace();
		}
		// System.out.println("jsonarray" + jarray);
		return jarray;
	}

	@Override
	public JSONArray getType() {
		JSONArray array1 = new JSONArray();
		try {
			// Criteria crit = createEntityCriteria();
			ProjectionList proList = Projections.projectionList();
			proList.add(Projections.property("l_threat"), "l_threat");
			// crit.setProjection(Projections.distinct(proList));
			Criteria detailscriteria = getSession().createCriteria(siem_event_action_list.class)
					.setProjection(Projections.distinct(proList));

			@SuppressWarnings("unchecked")
			List<siem_event_action_list> data = detailscriteria
					.setResultTransformer(Transformers.aliasToBean(siem_event_action_list.class)).list();
			for (siem_event_action_list all : data) {

				array1.put(all.getL_threat());
			}

		} catch (Exception e) {
			// System.out.println("Exception in ApplicationUserController
			// getCommandReportDao method: " + e);
			e.printStackTrace();
		}
		return array1;
	}

	@Override
	public JSONArray viewSubtype(String typeNameName1) {

		JSONArray jarray = new JSONArray();
		JSONArray array1 = new JSONArray();
		// System.out.println("Inside the viewSubtype...!!!");
		// System.out.println("typeNameName1: " + typeNameName1);

		try {

			Session session = getSession();

			Query query = session.createQuery("SELECT distinct l_subtype FROM siem_events_merged_all WHERE l_threat='"
					+ typeNameName1 + "'AND l_subtype IN('Login Success','Login Failed')");
			List<add_device> dataList = query.list();

			for (int i = 0; i < dataList.size(); i++) {
				JSONArray arrayput = new JSONArray();
				arrayput.put(dataList.get(i));
				jarray.put(arrayput);
			}

		} catch (Exception e) {
			// System.out.println("Exception in viewSubtype getCommandReportDao method: " +
			// e);
			e.printStackTrace();
		}
		// System.out.println("jsonarray of viewSubtype" + jarray);
		return jarray;

	}

	@Override
	public JSONArray UserAuthenticationList(String fromDate, String toDate, String typeName, String subtype) {

		JSONArray jarray = new JSONArray();
		JSONArray array1 = new JSONArray();
		// System.out.println("Inside the UserAuthenticationList...!!!");
		// System.out.println("fromDate: " + fromDate + "toDate: " + toDate + "typeName:
		// " + typeName + "subtype: " + subtype);

		try {
			/* String IP1[] = deviceIP.split(","); */

			// String IP[] =DeviceIP.split(",");

			// //System.out.println("Before Projection List ");
			Session s = getSession();

//			SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd hh:mm:ss");
//			Date parsedDate = dateFormat.parse(fromDate);
//			Timestamp from_date = new java.sql.Timestamp(parsedDate.getTime());
//			Date parsedDate1 = dateFormat.parse(toDate);
//			Timestamp to_date = new java.sql.Timestamp(parsedDate1.getTime());
//			DateFormat df2 = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
//			Date from_date = df2.parse(fromDate);
//
//			Date to_date = df2.parse(toDate);
//			//System.out.println("c.setTime(to_date);" + to_date);
//			//System.out.println("s =" + s);

//			Criteria crit = getSession().createCriteria(siem_events_merged_all.class);
//			crit = crit.setProjection(Projections.projectionList().add(Projections.property("r_time"))
//					.add(Projections.property("ip_address")).add(Projections.property("l_severity"))
//					.add(Projections.property("l_facility")).add(Projections.property("l_type"))
//					.add(Projections.property("l_source_ip")).add(Projections.property("l_source_port"))
//					.add(Projections.property("l_destination_ip")).add(Projections.property("l_destination_port"))
//					.add(Projections.property("l_protocol")).add(Projections.property("l_datasource"))
//					.add(Projections.property("l_param")).add(Projections.property("l_value"))
//					.add(Projections.property("l_msg")).add(Projections.property("l_threat"))
//					.add(Projections.property("l_count")).add(Projections.property("l_date"))
//					.add(Projections.property("l_time")));
//			crit.add(Restrictions.ge("r_time", from_date));
//			crit.add(Restrictions.le("r_time", to_date));
//			crit.add(Restrictions.eq("l_threat", "l_threat"));
//			crit.add(Restrictions.in("l_param", typeName));
//
//			@SuppressWarnings("unchecked")
//			List<Object[]> lis = crit.list();

			subtype = subtype.replaceAll(",", "','");

			List<Object[]> list = getSession().createSQLQuery(
					"select  s.r_time as y0_,s.ip_address as y1_,s.l_severity as y2_,s.l_facility as y3_,s.l_type as y4_,s.l_source_ip as y5_,s.l_source_port as y6_,s.l_destination_ip as y7_,s.l_destination_port as y8_,s.l_protocol as y9_,s.l_datasource as y10_,s.l_param as y11_,s.l_value as y12_,s.l_msg as y13_,s.l_threat as y14_,s.l_count as y15_,s.l_date as y16_,s.l_time as y17_  FROM siem_events_merged_all s INNER JOIN add_device a ON s.ip_address=a.device_ip WHERE  s.r_time>='"
							+ fromDate + "' AND s.r_time<='" + toDate + "'AND s.l_threat='" + typeName
							+ "' AND s.l_subtype IN('" + subtype + "')")
					.list();

			for (Object[] objects : list) {

				JSONArray jarray1 = null;
				jarray1 = new JSONArray();
				jarray1.put(objects[0].toString());
				jarray1.put(objects[1].toString());
				jarray1.put(objects[2].toString());
				jarray1.put(objects[3].toString());
				jarray1.put(objects[4].toString());
				jarray1.put(objects[5].toString());
				if (objects[6].toString().contains(",")) {
					jarray1.put("Multiple ports");
				} else {
					jarray1.put(objects[6].toString());
				}
				// jarray1.put(objects[6].toString());
				// jarray1.put(objects[7].toString());
				if (objects[7].toString().equalsIgnoreCase("NA")) {
					jarray1.put(objects[1]);
				} else {
					jarray1.put(objects[7]);
				}
				if (objects[8].toString().contains(",")) {
					jarray1.put("Multiple ports");
				} else {
					jarray1.put(objects[8].toString());
				}
				jarray1.put(objects[9].toString());
				jarray1.put(objects[10].toString());
				jarray1.put(objects[11].toString());
				jarray1.put(objects[12].toString());
				jarray1.put(objects[13].toString());
				jarray1.put(objects[14].toString());
				jarray1.put(objects[15].toString());
				jarray1.put(objects[16].toString());
				jarray1.put(objects[17].toString());

				jarray.put(jarray1);
				// //System.out.println(jarray);
				// finalList.add(dataSet);

			}
		} catch (Exception e) {
			// System.out.println("Exception in MitreListReport getCommandReportDao method:
			// " + e);
			e.printStackTrace();
		}
		// System.out.println("jsonarray" + jarray);
		return jarray;

		/*
		 * 
		 * JSONArray jarray = new JSONArray(); JSONArray array1 = null;
		 * //System.out.println("Inside the UserAuthenticationList...!!!");
		 * 
		 * try { String subtypelist[] = subtype.split(",");
		 * 
		 * Session s = getSession();
		 * 
		 * DateFormat df2 = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss"); Date from_date
		 * = df2.parse(fromDate);
		 * 
		 * Date to_date = df2.parse(toDate); //System.out.println("c.setTime(to_date);"
		 * + to_date); Criteria crit =
		 * getSession().createCriteria(siem_events_merged_all.class); ProjectionList
		 * proList = Projections.projectionList();
		 * proList.add(Projections.property("l_param"), "l_param");
		 * proList.add(Projections.property("r_time"));
		 * proList.add(Projections.property("ip_address"));
		 * proList.add(Projections.property("l_severity"));
		 * proList.add(Projections.property("l_facility"));
		 * proList.add(Projections.property("l_type"));
		 * proList.add(Projections.property("l_source_ip"));
		 * proList.add(Projections.property("l_source_port"));
		 * proList.add(Projections.property("l_destination_ip"));
		 * proList.add(Projections.property("l_destination_port"));
		 * proList.add(Projections.property("l_protocol"));
		 * proList.add(Projections.property("l_datasource"));
		 * proList.add(Projections.property("l_param"));
		 * proList.add(Projections.property("l_value"));
		 * proList.add(Projections.property("l_msg"));
		 * proList.add(Projections.property("l_threat"));
		 * proList.add(Projections.property("l_count"));
		 * proList.add(Projections.property("l_date"));
		 * proList.add(Projections.property("l_time")); //
		 * crit.setProjection(Projections.distinct(proList));
		 * crit.add(Restrictions.in("l_threat", typeName));
		 * crit.add(Restrictions.ge("r_time", from_date));
		 * crit.add(Restrictions.le("r_time", to_date));
		 * crit.add(Restrictions.in("l_param", subtypelist)); crit =
		 * getSession().createCriteria(siem_events_merged_all.class)
		 * .setProjection(Projections.distinct(proList));
		 * 
		 * @SuppressWarnings("unchecked") List<siem_events_merged_all> data = crit
		 * .setResultTransformer(Transformers.aliasToBean(siem_events_merged_all.class))
		 * .list(); int srno=0; for (siem_events_merged_all all : data) { srno++;
		 * array1=new JSONArray(); array1.put(srno); array1.put(all.getR_time());
		 * 
		 * 
		 * }
		 * 
		 * 
		 * 
		 * 
		 * } catch (Exception e) { System.out.
		 * println("Exception in UserAuthenticationList getCommandReportDao method: " +
		 * e); e.printStackTrace(); } // //System.out.println("jsonarray"+jarray);
		 * return jarray;
		 * 
		 */
	}

	@Override
	public JSONArray AnomalyList(String fromDate, String toDate, String branchName, String deviceIP) {
		// //System.out.println("IP"+deviceIP);
		// //System.out.println("Policy"+severityName);

		JSONArray jarray = new JSONArray();
		JSONArray array1 = new JSONArray();
		// System.out.println("Inside the AnomalyList Report...!!!");

		try {
			String IP1[] = deviceIP.split(",");

			// String IP[] =DeviceIP.split(",");

			// //System.out.println("Before Projection List ");
			Session s = getSession();

//			SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd hh:mm:ss");
//			Date parsedDate = dateFormat.parse(fromDate);
//			Timestamp from_date = new java.sql.Timestamp(parsedDate.getTime());
//			Date parsedDate1 = dateFormat.parse(toDate);
//			Timestamp to_date = new java.sql.Timestamp(parsedDate1.getTime());
			DateFormat df2 = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
			Date from_date = df2.parse(fromDate);

			Date to_date = df2.parse(toDate);
			// System.out.println("c.setTime(to_date);" + to_date);
			// System.out.println("s =" + s);
			Criteria crit = getSession().createCriteria(siem_events_merged_all.class);
			crit = crit.setProjection(Projections.projectionList().add(Projections.property("r_time"))
					.add(Projections.property("ip_address")).add(Projections.property("l_severity"))
					.add(Projections.property("l_facility")).add(Projections.property("l_type"))
					.add(Projections.property("l_source_ip")).add(Projections.property("l_source_port"))
					.add(Projections.property("l_destination_ip")).add(Projections.property("l_destination_port"))
					.add(Projections.property("l_protocol")).add(Projections.property("l_datasource"))
					.add(Projections.property("l_param")).add(Projections.property("l_value"))
					.add(Projections.property("l_msg")).add(Projections.property("l_threat"))
					.add(Projections.property("l_count")).add(Projections.property("l_date"))
					.add(Projections.property("l_time")));
			crit.add(Restrictions.in("ip_address", IP1));
			crit.add(Restrictions.ge("r_time", from_date));
			crit.add(Restrictions.le("r_time", to_date));
			crit.add(Restrictions.in("l_threat", "ProcessExecution"));

			@SuppressWarnings("unchecked")
			List<Object[]> lis = crit.list();

			for (Object[] objects : lis) {

				JSONArray jarray1 = null;
				jarray1 = new JSONArray();
				jarray1.put(objects[0].toString());
				jarray1.put(objects[1].toString());
				jarray1.put(objects[2].toString());
				jarray1.put(objects[3].toString());
				jarray1.put(objects[4].toString());
				jarray1.put(objects[5].toString());
				if (objects[6].toString().contains(",")) {
					jarray1.put("Multiple ports");
				} else {
					jarray1.put(objects[6].toString());
				}
				// jarray1.put(objects[6].toString());
				// jarray1.put(objects[7].toString());
				if (objects[7].toString().equalsIgnoreCase("NA")) {
					jarray1.put(objects[1]);
				} else {
					jarray1.put(objects[7]);
				}
				if (objects[8].toString().contains(",")) {
					jarray1.put("Multiple ports");
				} else {
					jarray1.put(objects[8].toString());
				}
				jarray1.put(objects[9].toString());
				jarray1.put(objects[10].toString());
				jarray1.put(objects[11].toString());
				jarray1.put(objects[12].toString());
				jarray1.put(objects[13].toString());
				jarray1.put(objects[14].toString());
				jarray1.put(objects[15].toString());
				jarray1.put(objects[16].toString());
				jarray1.put(objects[17].toString());

				jarray.put(jarray1);
				// //System.out.println(jarray);
				// finalList.add(dataSet);

			}

		} catch (Exception e) {
			// System.out.println("Exception in MitreListReport getCommandReportDao method:
			// " + e);
			e.printStackTrace();
		}
		// System.out.println("jsonarray" + jarray);
		return jarray;
	}

	@Override
	public JSONArray NetworkList(String fromDate, String toDate, String branchName, String deviceIP) {
		// //System.out.println("IP"+deviceIP);
		// //System.out.println("Policy"+severityName);

		JSONArray jarray = new JSONArray();
		JSONArray array1 = new JSONArray();
		// System.out.println("Inside the NetworkListReport...!!!");

		try {
			String IP1[] = deviceIP.split(",");

			// String IP[] =DeviceIP.split(",");

			// //System.out.println("Before Projection List ");
			Session s = getSession();

//			SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd hh:mm:ss");
//			Date parsedDate = dateFormat.parse(fromDate);
//			Timestamp from_date = new java.sql.Timestamp(parsedDate.getTime());
//			Date parsedDate1 = dateFormat.parse(toDate);
//			Timestamp to_date = new java.sql.Timestamp(parsedDate1.getTime());
			DateFormat df2 = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
			Date from_date = df2.parse(fromDate);

			Date to_date = df2.parse(toDate);
			// System.out.println("c.setTime(to_date);" + to_date);
			// System.out.println("s =" + s);
			Criteria crit = getSession().createCriteria(siem_network_events_merged_all.class);
			crit = crit.setProjection(Projections.projectionList().add(Projections.property("r_time"))
					.add(Projections.property("ip_address")).add(Projections.property("l_severity"))
					.add(Projections.property("l_facility")).add(Projections.property("l_type"))
					.add(Projections.property("l_source_ip")).add(Projections.property("l_source_port"))
					.add(Projections.property("l_destination_ip")).add(Projections.property("l_destination_port"))
					.add(Projections.property("l_protocol")).add(Projections.property("l_datasource"))
					.add(Projections.property("l_param")).add(Projections.property("l_value"))
					.add(Projections.property("l_msg")).add(Projections.property("l_threat"))
					.add(Projections.property("l_count")).add(Projections.property("l_date"))
					.add(Projections.property("l_time")));
			crit.add(Restrictions.in("ip_address", IP1));
			crit.add(Restrictions.ge("r_time", from_date));
			crit.add(Restrictions.le("r_time", to_date));

			@SuppressWarnings("unchecked")
			List<Object[]> lis = crit.list();

			for (Object[] objects : lis) {

				JSONArray jarray1 = null;
				jarray1 = new JSONArray();
				jarray1.put(objects[0].toString());
				jarray1.put(objects[1].toString());
				jarray1.put(objects[2].toString());
				jarray1.put(objects[3].toString());
				jarray1.put(objects[4].toString());
				jarray1.put(objects[5].toString());
				if (objects[6].toString().contains(",")) {
					jarray1.put("Multiple ports");
				} else {
					jarray1.put(objects[6].toString());
				}
				// jarray1.put(objects[6].toString());
				// jarray1.put(objects[7].toString());
				if (objects[7].toString().equalsIgnoreCase("NA")) {
					jarray1.put(objects[1]);
				} else {
					jarray1.put(objects[7]);
				}
				if (objects[8].toString().contains(",")) {
					jarray1.put("Multiple ports");
				} else {
					jarray1.put(objects[8].toString());
				}
				jarray1.put(objects[9].toString());
				jarray1.put(objects[10].toString());
				jarray1.put(objects[11].toString());
				jarray1.put(objects[12].toString());
				jarray1.put(objects[13].toString());
				jarray1.put(objects[14].toString());
				jarray1.put(objects[15].toString());
				jarray1.put(objects[16].toString());
				jarray1.put(objects[17].toString());

				jarray.put(jarray1);
				// //System.out.println(jarray);
				// finalList.add(dataSet);

			}

		} catch (Exception e) {
			// System.out.println("Exception in MitreListReport getCommandReportDao method:
			// " + e);
			e.printStackTrace();
		}
		// System.out.println("jsonarray" + jarray);
		return jarray;
	}

	@Override
	public JSONArray ActiveDirList(String fromDate, String toDate, String branchName, String deviceIP) {

		JSONArray jarray = new JSONArray();
		JSONArray array1 = new JSONArray();
		// System.out.println("Inside the ActiveDirList...!!!");
		// System.out.println("fromDate: " + fromDate + "toDate: " + toDate +
		// "branchName: " + branchName + "deviceIP: " + deviceIP);

		try {

			Session s = getSession();

			deviceIP = deviceIP.replaceAll(",", "','");

			List<Object[]> list = getSession().createSQLQuery(
					"select s.r_time as y0_,s.ip_address as y1_,s.l_severity as y2_,s.l_facility as y3_,s.l_type as y4_,s.l_source_ip as y5_,s.l_source_port as y6_,s.l_destination_ip as y7_,s.l_destination_port as y8_,s.l_protocol as y9_,s.l_datasource as y10_,s.l_param as y11_,s.l_value as y12_,s.l_msg as y13_,s.l_threat as y14_,s.l_count as y15_,s.l_date as y16_,s.l_time as y17_ FROM siem_events_merged_all s INNER JOIN add_device a  ON s.ip_address=a.device_ip WHERE a.device_type='active-directory'  AND s.ip_address IN('"
							+ deviceIP + "') AND s.r_time>='" + fromDate + "' AND s.r_time<='" + toDate + "'")
					.list();

			for (Object[] objects : list) {

				JSONArray jarray1 = null;
				jarray1 = new JSONArray();
				jarray1.put(objects[0].toString());
				jarray1.put(objects[1].toString());
				jarray1.put(objects[2].toString());
				jarray1.put(objects[3].toString());
				jarray1.put(objects[4].toString());
				jarray1.put(objects[5].toString());
				if (objects[6].toString().contains(",")) {
					jarray1.put("Multiple ports");
				} else {
					jarray1.put(objects[6].toString());
				}
				// jarray1.put(objects[6].toString());
				// jarray1.put(objects[7].toString());
				if (objects[7].toString().equalsIgnoreCase("NA")) {
					jarray1.put(objects[1]);
				} else {
					jarray1.put(objects[7]);
				}
				if (objects[8].toString().contains(",")) {
					jarray1.put("Multiple ports");
				} else {
					jarray1.put(objects[8].toString());
				}
				jarray1.put(objects[9].toString());
				jarray1.put(objects[10].toString());
				jarray1.put(objects[11].toString());
				jarray1.put(objects[12].toString());
				jarray1.put(objects[13].toString());
				jarray1.put(objects[14].toString());
				jarray1.put(objects[15].toString());
				jarray1.put(objects[16].toString());
				jarray1.put(objects[17].toString());

				jarray.put(jarray1);
				// //System.out.println(jarray);
				// finalList.add(dataSet);

			}
		} catch (Exception e) {
			// System.out.println("Exception in ActiveDirListReport getCommandReportDao
			// method: " + e);
			e.printStackTrace();
		}
		// System.out.println("jsonarray" + jarray);
		return jarray;

		/*
		 * 
		 * JSONArray jarray = new JSONArray(); JSONArray array1 = null;
		 * //System.out.println("Inside the UserAuthenticationList...!!!");
		 * 
		 * try { String subtypelist[] = subtype.split(",");
		 * 
		 * Session s = getSession();
		 * 
		 * DateFormat df2 = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss"); Date from_date
		 * = df2.parse(fromDate);
		 * 
		 * Date to_date = df2.parse(toDate); //System.out.println("c.setTime(to_date);"
		 * + to_date); Criteria crit =
		 * getSession().createCriteria(siem_events_merged_all.class); ProjectionList
		 * proList = Projections.projectionList();
		 * proList.add(Projections.property("l_param"), "l_param");
		 * proList.add(Projections.property("r_time"));
		 * proList.add(Projections.property("ip_address"));
		 * proList.add(Projections.property("l_severity"));
		 * proList.add(Projections.property("l_facility"));
		 * proList.add(Projections.property("l_type"));
		 * proList.add(Projections.property("l_source_ip"));
		 * proList.add(Projections.property("l_source_port"));
		 * proList.add(Projections.property("l_destination_ip"));
		 * proList.add(Projections.property("l_destination_port"));
		 * proList.add(Projections.property("l_protocol"));
		 * proList.add(Projections.property("l_datasource"));
		 * proList.add(Projections.property("l_param"));
		 * proList.add(Projections.property("l_value"));
		 * proList.add(Projections.property("l_msg"));
		 * proList.add(Projections.property("l_threat"));
		 * proList.add(Projections.property("l_count"));
		 * proList.add(Projections.property("l_date"));
		 * proList.add(Projections.property("l_time")); //
		 * crit.setProjection(Projections.distinct(proList));
		 * crit.add(Restrictions.in("l_threat", typeName));
		 * crit.add(Restrictions.ge("r_time", from_date));
		 * crit.add(Restrictions.le("r_time", to_date));
		 * crit.add(Restrictions.in("l_param", subtypelist)); crit =
		 * getSession().createCriteria(siem_events_merged_all.class)
		 * .setProjection(Projections.distinct(proList));
		 * 
		 * @SuppressWarnings("unchecked") List<siem_events_merged_all> data = crit
		 * .setResultTransformer(Transformers.aliasToBean(siem_events_merged_all.class))
		 * .list(); int srno=0; for (siem_events_merged_all all : data) { srno++;
		 * array1=new JSONArray(); array1.put(srno); array1.put(all.getR_time());
		 * 
		 * 
		 * }
		 * 
		 * 
		 * 
		 * 
		 * } catch (Exception e) { System.out.
		 * println("Exception in UserAuthenticationList getCommandReportDao method: " +
		 * e); e.printStackTrace(); } // //System.out.println("jsonarray"+jarray);
		 * return jarray;
		 * 
		 */
	}

	@Override
	public JSONArray getBranchName(String branchName1) {
		JSONArray array2 = new JSONArray();
		try {
			branchName1 = branchName1.replaceAll(",", "','");

			List<add_device> data = getSession().createQuery(
					"FROM add_device WHERE location IN ('" + branchName1 + "') and device_type='active-directory'")
					.list();

			for (add_device all : data) {
				JSONArray array = new JSONArray();
				array.put(all.getDevice_ip());
				array2.put(array);

			}
			// //System.out.println("array2 is:: "+array2);

		} catch (Exception e) {
			// System.out.println("Exception in getBranchName getCommandReportDao method: "
			// + e);
			e.printStackTrace();
		}
		return array2;
	}

	@Override
	public JSONArray RemediationList(String fromDate, String toDate, String branchName, String deviceIP) {

		JSONArray jarray = new JSONArray();
		JSONArray array1 = new JSONArray();
		// System.out.println("Inside theRemediationList...!!!");
		// System.out.println("fromDate: " + fromDate + "toDate: " + toDate + "typeName:
		// " + branchName + "subtype: " + deviceIP);

		try {

			Session s = getSession();

			deviceIP = deviceIP.replaceAll(",", "','");

			List<Object[]> list = getSession().createSQLQuery(
					"select s.r_time as y0_r_time,s.ip_address as y1_ip_address,s.l_severity as y2_l_severity,s.l_facility as y3_l_facility,s.l_type as y4_l_type,s.l_source_ip as y5_l_source_ip,s.l_source_port as y6_l_source_port,s.l_destination_ip as y7_l_destination_ip,s.l_destination_port as y8_l_destination_port,s.l_protocol as y9_l_protocol,s.l_datasource as y10_l_datasource,s.l_param as y11_l_param,s.l_value as y12_l_value,s.l_msg as y13_l_msg,s.l_threat as y14_l_threat,s.l_count as y15_l_count,s.l_date as y16_l_date,s.l_time as y17_l_time FROM siem_events_merged_all s INNER JOIN toptalker_domains t ON s.l_source_ip=t.domain_ip WHERE s.ip_address IN ('"
							+ deviceIP + "') AND s.r_time>='" + fromDate + "' AND s.r_time<='" + toDate + "'")
					.list();

			for (Object[] objects : list) {

				JSONArray jarray1 = null;
				jarray1 = new JSONArray();
				jarray1.put(objects[0].toString());
				jarray1.put(objects[1].toString());
				jarray1.put(objects[2].toString());
				jarray1.put(objects[3].toString());
				jarray1.put(objects[4].toString());
				jarray1.put(objects[5].toString());
				if (objects[6].toString().contains(",")) {
					jarray1.put("Multiple ports");
				} else {
					jarray1.put(objects[6].toString());
				}
				// jarray1.put(objects[6].toString());
				// jarray1.put(objects[7].toString());
				if (objects[7].toString().equalsIgnoreCase("NA")) {
					jarray1.put(objects[1]);
				} else {
					jarray1.put(objects[7]);
				}
				if (objects[8].toString().contains(",")) {
					jarray1.put("Multiple ports");
				} else {
					jarray1.put(objects[8].toString());
				}
				jarray1.put(objects[9].toString());
				jarray1.put(objects[10].toString());
				jarray1.put(objects[11].toString());
				jarray1.put(objects[12].toString());
				jarray1.put(objects[13].toString());
				jarray1.put(objects[14].toString());
				jarray1.put(objects[15].toString());
				jarray1.put("We recommend to Block");
				jarray1.put(objects[17].toString());

				jarray.put(jarray1);
				// //System.out.println(jarray);
				// finalList.add(dataSet);

			}
		} catch (Exception e) {
			// System.out.println("Exception in MitreListReport getCommandReportDao method:
			// " + e);
			e.printStackTrace();
		}
		// System.out.println("jsonarray" + jarray);
		return jarray;

	}

	@Override
	public JSONArray ShareFileList(String fromDate, String toDate, String branchName, String deviceIP) {

		// System.out.println("inside ShareFileList..." + fromDate + " " + toDate);
		JSONArray array = null;
		try {
			String nowDate = null;
			String afterDate = null;
			array = new JSONArray();
			deviceIP = deviceIP.replaceAll(",", "','");

			try {
				DateTimeFormatter format = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");

				LocalDateTime now = LocalDateTime.now();
				LocalDateTime then = now.minusDays(7);
				nowDate = now.format(format);
				afterDate = then.format(format);
				// System.out.println(String.format("Now: %s\nThen: %s", nowDate, afterDate));
			} catch (Exception e) {
				e.printStackTrace();
			}
//			List<Object[]> list = getSession().createSQLQuery(
//					"SELECT COALESCE(b.event_time,'NA'), COALESCE(b.ip_address,'NA'),  COALESCE(a.ips,'NA'), COALESCE(a.usageType,'NA'), COALESCE(a.isp,'NA'), COALESCE(a.domain,'NA'), COALESCE(a.abuseConfidenceScore,'NA'), COALESCE(a.type,'NA') FROM ip_reputation a  INNER JOIN client_ip_repuataion_entry b ON a.sr_no=b.ip_repuataion_id WHERE  b.ip_address in ('"
//							+ deviceIP + "') AND b.event_time>='" + fromDate + "' AND b.event_time<='" + toDate + "'")
//					.list();
			List<Object[]> list = null;
			if (fromDate.equalsIgnoreCase("All") && toDate.equalsIgnoreCase("All")) {
				list = getSession().createSQLQuery(
						"select r_time as y0_,ip_address as y1_,l_severity as y2_,l_source_ip as y3_,l_source_port as y4_,l_destination_ip as y5_,l_destination_port as y6_,l_protocol as y7_,l_datasource as y8_,l_param as y9_,l_value as y10_,l_msg as y11_  from siem_events_merged_all where l_threat='Network file access' AND r_time>='"
								+ afterDate + "' AND r_time<='" + nowDate + "'")
						.list();
			} else {
				list = getSession().createSQLQuery(
						"select r_time as y0_,ip_address as y1_,l_severity as y2_,l_source_ip as y3_,l_source_port as y4_,l_destination_ip as y5_,l_destination_port as y6_,l_protocol as y7_,l_datasource as y8_,l_param as y9_,l_value as y10_,l_msg as y11_  from siem_events_merged_all where l_threat='Network file access' AND r_time>='"
								+ fromDate + "' AND r_time<='" + toDate + "' AND ip_address IN('" + deviceIP + "')")
						.list();
			}
			for (Object[] objects : list) {

				JSONArray array1 = new JSONArray();
				array1.put(objects[0].toString());
				array1.put(objects[1].toString());
				array1.put(objects[2].toString());
				array1.put(objects[3].toString());
				array1.put(objects[4].toString());
				array1.put(objects[5].toString());
				array1.put(objects[6].toString());
				array1.put(objects[7].toString());
				array1.put(objects[8].toString());
				array1.put(objects[9].toString());
				array1.put(objects[10].toString());
				array1.put(objects[11].toString());

				array.put(array1);

			}

		} catch (Exception e) {
			// System.out.println("[ERROR] Get maliciousNetworkListing :: " + e);
			e.printStackTrace();
		}
		return array;

	}

	@SuppressWarnings("unchecked")
	@Override
	public JSONArray maliciousNetworkListing(String fromDate, String toDate, String branchName, String deviceIP) {
		// System.out.println("inside maliciousNetworkListing" + fromDate + " " +
		// toDate);
		JSONArray array = null;
		try {
			String nowDate = null;
			String afterDate = null;
			array = new JSONArray();
			deviceIP = deviceIP.replaceAll(",", "','");

			try {
				DateTimeFormatter format = DateTimeFormatter.ofPattern("dd-MM-yyyy");

				LocalDateTime now = LocalDateTime.now();
				LocalDateTime then = now.minusDays(6);
				nowDate = now.format(format);
				afterDate = then.format(format);
				// System.out.println(String.format("Now: %s\nThen: %s", nowDate, afterDate));
			} catch (Exception e) {
				e.printStackTrace();
			}
//			List<Object[]> list = getSession().createSQLQuery(
//					"SELECT COALESCE(b.event_time,'NA'), COALESCE(b.ip_address,'NA'),  COALESCE(a.ips,'NA'), COALESCE(a.usageType,'NA'), COALESCE(a.isp,'NA'), COALESCE(a.domain,'NA'), COALESCE(a.abuseConfidenceScore,'NA'), COALESCE(a.type,'NA') FROM ip_reputation a  INNER JOIN client_ip_repuataion_entry b ON a.sr_no=b.ip_repuataion_id WHERE  b.ip_address in ('"
//							+ deviceIP + "') AND b.event_time>='" + fromDate + "' AND b.event_time<='" + toDate + "'")
//					.list();
			List<Object[]> list = null;
			if (fromDate.equalsIgnoreCase("All") && toDate.equalsIgnoreCase("All")) {
				// //System.out.println("maliciousNetworkListing "+"SELECT
				// COALESCE(b.event_time,'NA'), COALESCE(b.ip_address,'NA'),
				// COALESCE(a.ips,'NA'), COALESCE(a.usageType,'NA'), COALESCE(a.isp,'NA'),
				// COALESCE(a.domain,'NA'), COALESCE(a.abuseConfidenceScore,'NA'),
				// COALESCE(a.type,'NA') FROM ip_reputation a INNER JOIN
				// client_ip_repuataion_entry b ON a.sr_no=b.ip_repuataion_id WHERE
				// a.abuseConfidenceScore>65 AND b.event_time>='" + afterDate + "' AND
				// b.event_time<='" + nowDate + "'");
				list = getSession().createSQLQuery(
						"SELECT COALESCE(b.event_time,'NA'), COALESCE(b.ip_address,'NA'),  COALESCE(a.ips,'NA'), COALESCE(a.usageType,'NA'), COALESCE(a.isp,'NA'), COALESCE(a.domain,'NA'), COALESCE(a.abuseConfidenceScore,'NA'), COALESCE(a.type,'NA') FROM ip_reputation a  INNER JOIN client_ip_repuataion_entry b ON a.sr_no=b.ip_repuataion_id WHERE a.abuseConfidenceScore>65 AND b.event_time>='"
								+ afterDate + "' AND b.event_time<='" + nowDate + "'")
						.list();
			} else {
				list = getSession().createSQLQuery(
						"SELECT COALESCE(b.event_time,'NA'), COALESCE(b.ip_address,'NA'),  COALESCE(a.ips,'NA'), COALESCE(a.usageType,'NA'), COALESCE(a.isp,'NA'), COALESCE(a.domain,'NA'), COALESCE(a.abuseConfidenceScore,'NA'), COALESCE(a.type,'NA') FROM ip_reputation a  INNER JOIN client_ip_repuataion_entry b ON a.sr_no=b.ip_repuataion_id WHERE a.abuseConfidenceScore>65 AND b.event_time>='"
								+ fromDate + "' AND b.event_time<='" + toDate + "' AND b.ip_address in('" + deviceIP
								+ "')")
						.list();
			}
			for (Object[] objects : list) {
				String score = objects[6].toString();
				if (score.equalsIgnoreCase("NA")) {

				} else {
					int intScore = Integer.parseInt(score);
					JSONArray array1 = new JSONArray();
					array1.put(objects[0].toString());
					array1.put(objects[1].toString());
					array1.put(objects[2].toString());
					array1.put(objects[3].toString());
					array1.put(objects[4].toString());
					array1.put(objects[5].toString());
					int tempScore = intScore - 65;
					int tempScore1 = (100 * tempScore) / 35;
//					int actualScore = 100 - tempScore1;
					array1.put(
							"<div class='progress'><div class='progress-bar bg-danger progress-bar-striped active' role='progressbar'  aria-valuemin='0' aria-valuemax='100' style='width: "
									+ Math.round(tempScore1) + "%' ><span style='color:black'><b>"
									+ Math.round(tempScore1) + "%</b></span></div></div>");
					array1.put(objects[7].toString());
					array.put(array1);
				}
			}

		} catch (Exception e) {
			// System.out.println("[ERROR] Get maliciousNetworkListing :: " + e);
			e.printStackTrace();
		}
		return array;
	}

	@Override
	public JSONArray fileDeletionListing(String fromDate, String toDate, String branchName, String deviceIP) {
		JSONArray array = null;
		try {
			array = new JSONArray();
			deviceIP = deviceIP.replaceAll(",", "','");

			List<Object[]> list = getSession().createSQLQuery(
					"SELECT event_time,ip_address,username,file_path,event_type FROM file_monitoring WHERE ip_address IN ('"
							+ deviceIP + "') AND event_time>='" + fromDate + "' AND event_time<='" + toDate + "' ")
					.list();

			for (Object[] objects : list) {
				JSONArray array1 = new JSONArray();
				array1.put(objects[0].toString());
				array1.put(objects[1].toString());
				/* array1.put(objects[2].toString()); */
				array1.put(objects[2].toString());
				array1.put(objects[3].toString());
				array1.put(objects[4].toString());
				/*
				 * array1.put(objects[6].toString());
				 * 
				 * array1.put(objects[8].toString());
				 */
				array.put(array1);
			}
		} catch (Exception e) {
			// System.out.println("[ERROR] Get fileDeletionListing :: " + e);
			e.printStackTrace();
		}
		return array;
	}

	@Override
	public JSONArray getTopShareFile(String fromDate, String toDate) {

		JSONArray jarray = new JSONArray();
		JSONArray array1 = new JSONArray();
		// System.out.println("Inside the getTopShareFile...!!!" + fromDate + ":" +
		// toDate);

		try {
			@SuppressWarnings("unchecked")
			List<Object[]> list = getSession()
					.createSQLQuery("SELECT DISTINCT l_param,COUNT(l_param) FROM siem_events_merged_all WHERE  "
							+ " l_threat='Network file access' GROUP BY l_param HAVING COUNT(l_param)>0 ORDER BY COUNT(l_param) DESC LIMIT 10")
					.list();
			for (Object[] objects : list) {
				JSONArray jarray1 = null;
				if (objects[0].toString().equalsIgnoreCase("") || objects[0].toString().equalsIgnoreCase("NA")
						|| objects[0].toString().equalsIgnoreCase("null")) {

				} else {
					jarray1 = new JSONArray();

					jarray1.put(objects[0].toString());
					jarray1.put(objects[1].toString());
					jarray.put(jarray1);
				}

			}

		} catch (Exception e) {
			// System.out.println("Exception in getTopShareFile Dao method: " + e);
			e.printStackTrace();
		}
		// System.out.println("jsonarray shareeventuserlist" + jarray);
		return jarray;

	}

	@SuppressWarnings("unchecked")
	@Override
	public JSONArray MaliciousNetworkChart(String fromDate, String toDate, String deviceIP) {
		JSONArray topSrcIP = new JSONArray();
		try {
			deviceIP = deviceIP.replaceAll(",", "','");
			String nowDate = null;
			String afterDate = null;
			try {
				DateTimeFormatter format = DateTimeFormatter.ofPattern("dd-MM-yyyy");

				LocalDateTime now = LocalDateTime.now();
				LocalDateTime then = now.minusDays(6);
				nowDate = now.format(format);
				afterDate = then.format(format);
				// System.out.println(String.format("Now: %s\nThen: %s", nowDate, afterDate));
			} catch (Exception e) {
				e.printStackTrace();
			}

			if (fromDate.equalsIgnoreCase("All") && toDate.equalsIgnoreCase("All")) {
				@SuppressWarnings("unchecked")
				List<Object[]> list = getSession().createSQLQuery(
						"SELECT  a.ip_address,COUNT(a.ip_address) FROM  ip_reputation b INNER JOIN client_ip_repuataion_entry a ON  a.ip_repuataion_id=b.sr_no WHERE b.abuseConfidenceScore>65 AND a.event_time>='"
								+ afterDate + "' AND a.event_time<='" + nowDate + "' GROUP BY a.ip_address")
						.list();
				for (Object[] objects : list) {
					// System.out.println("List" + objects[0].toString());
					JSONObject JSONSrcObj = new JSONObject();
					JSONSrcObj.put("y", objects[1].toString());
					JSONSrcObj.put("name", objects[0].toString());
					topSrcIP.put(JSONSrcObj);
				}
			} else {
				@SuppressWarnings("unchecked")
				List<Object[]> list = getSession().createSQLQuery(
						"SELECT  a.ip_address,COUNT(a.ip_address) FROM  ip_reputation b INNER JOIN client_ip_repuataion_entry a ON  a.ip_repuataion_id=b.sr_no WHERE b.abuseConfidenceScore>65 AND a.event_time>='"
								+ fromDate + "' AND a.event_time<='" + toDate + "' AND a.ip_address IN ('" + deviceIP
								+ "') GROUP BY a.ip_address")
						.list();
				for (Object[] objects : list) {
					// System.out.println("List" + objects[0].toString());
					JSONObject JSONSrcObj = new JSONObject();
					JSONSrcObj.put("y", objects[1].toString());
					JSONSrcObj.put("name", objects[0].toString());
					topSrcIP.put(JSONSrcObj);
				}
			}

		} catch (Exception e) {
			// System.out.println("Exception in MaliciousNetworkChart Dao method: " + e);
			e.printStackTrace();
		}
		JSONObject final_jobj = new JSONObject();

		final_jobj.put("srcip", topSrcIP);
		JSONArray final_jarray = new JSONArray();
		final_jarray.put(final_jobj);
		return final_jarray;
	}

	@Override
	public JSONArray getNatworkGhraph(String fromDate, String toDate, String deviceIP) {
		JSONArray topSrcIP = new JSONArray();
		try {
			deviceIP = deviceIP.replaceAll(",", "','");
			// System.out.println("From Date :: " + fromDate + " TO Date :: " + toDate);
			LocalDateTime now = null;
			LocalDateTime then = null;
			LocalDate now1 = null;
			LocalDate then1 = null;
			String nowDate = null;
			DateTimeFormatter format = null;
			DateTimeFormatter format1 = null;
			if (fromDate.equalsIgnoreCase("All") && toDate.equalsIgnoreCase("All")) {
				try {
					format = DateTimeFormatter.ofPattern("dd-MM-yyyy");
					format1 = DateTimeFormatter.ofPattern("dd-MM");
					now = LocalDateTime.now();
				} catch (Exception e) {
					e.printStackTrace();
				}
				for (int i = 0; i < 7; i++) {
					int count = 0;
					then = now.minusDays(i);
					String tempFromDate = then.format(format) + " 00:01:00";
					String tempToDate = then.format(format) + " 23:59:59";
					String tempDate = then.format(format1);
					@SuppressWarnings("unchecked")
					List<Object[]> list = getSession().createSQLQuery(
							"SELECT  a.ip_address,COUNT(a.ip_address) FROM  ip_reputation b INNER JOIN client_ip_repuataion_entry a ON  a.ip_repuataion_id=b.sr_no WHERE b.abuseConfidenceScore>65 AND a.event_time>='"
									+ tempFromDate + "' AND a.event_time<='" + tempToDate + "' GROUP BY a.ip_address")
							.list();
					for (Object[] objects : list) {
						// System.out.println("List" + objects[0].toString());
						count = count + Integer.parseInt(objects[1].toString());
					}
					JSONObject JSONSrcObj = new JSONObject();
					JSONSrcObj.put("Date1", tempDate);
					JSONSrcObj.put("Count", count);
					topSrcIP.put(JSONSrcObj);
				}
			} else {
				LocalDate tempThen = null;
				try {
					format = DateTimeFormatter.ofPattern("dd-MM-yyyy");
					format1 = DateTimeFormatter.ofPattern("dd-MM");
					now1 = LocalDate.parse(toDate, format);
					then1 = LocalDate.parse(fromDate, format);
					tempThen = LocalDate.parse(fromDate, format);
				} catch (Exception e) {
					e.printStackTrace();
				}
				int Dayecount = 0;
				// System.out.println("From Date :: " + then1.isBefore(now1) + " TO Date :: " +
				// tempThen);
				while (then1.isBefore(now1)) {
					Dayecount++;
					int count = 0;
					then1 = now1.minusDays(Dayecount);
					String tempFromDate = then1.format(format) + " 00:01:00";
					String tempToDate = then1.format(format) + " 23:59:59";
					String tempDate = then1.format(format1);
					@SuppressWarnings("unchecked")
					List<Object[]> list = getSession().createSQLQuery(
							"SELECT  a.ip_address,COUNT(a.ip_address) FROM  ip_reputation b INNER JOIN client_ip_repuataion_entry a ON  a.ip_repuataion_id=b.sr_no WHERE b.abuseConfidenceScore>65 AND a.event_time>='"
									+ tempFromDate + "' AND a.event_time<='" + tempToDate + "' AND a.ip_address IN ('"
									+ deviceIP + "') GROUP BY a.ip_address")
							.list();
					for (Object[] objects : list) {
						// System.out.println("List" + objects[0].toString());
						count = count + Integer.parseInt(objects[1].toString());
					}
					JSONObject JSONSrcObj = new JSONObject();
					JSONSrcObj.put("Date1", tempDate);
					JSONSrcObj.put("Count", count);
					topSrcIP.put(JSONSrcObj);
					if (tempThen.equals(then1)) {
						break;
					}
				}
			}

		} catch (Exception e) {
			// System.out.println("Exception in MaliciousNetworkChart Dao method: " + e);
			e.printStackTrace();
		}

		return topSrcIP;
	}

	@Override
	public JSONArray MaliciousNetworkDestIPChart(String fromDate, String toDate, String deviceIP) {

		JSONArray topSrcIP = new JSONArray();
		try {
			deviceIP = deviceIP.replaceAll(",", "','");
			String nowDate = null;
			String afterDate = null;
			try {
				DateTimeFormatter format = DateTimeFormatter.ofPattern("dd-MM-yyyy");

				LocalDateTime now = LocalDateTime.now();
				LocalDateTime then = now.minusDays(6);
				nowDate = now.format(format);
				afterDate = then.format(format);
				// System.out.println(String.format("Now: %s\nThen: %s", nowDate, afterDate));
			} catch (Exception e) {
				e.printStackTrace();
			}

			if (fromDate.equalsIgnoreCase("All") && toDate.equalsIgnoreCase("All")) {
				@SuppressWarnings("unchecked")
				List<Object[]> list = getSession().createSQLQuery(
						"SELECT b.ips,COUNT(b.ips) FROM  ip_reputation b INNER JOIN client_ip_repuataion_entry a ON  a.ip_repuataion_id=b.sr_no WHERE b.abuseConfidenceScore>65 AND a.event_time>='"
								+ afterDate + "' AND a.event_time<='" + nowDate + "' GROUP BY b.ips")
						.list();
				for (Object[] objects : list) {
					// System.out.println("List" + objects[0].toString());
					JSONObject JSONSrcObj = new JSONObject();
					JSONSrcObj.put("y", objects[1].toString());
					JSONSrcObj.put("name", objects[0].toString());
					topSrcIP.put(JSONSrcObj);
				}
			} else {
				@SuppressWarnings("unchecked")
				List<Object[]> list = getSession().createSQLQuery(
						"SELECT b.ips,COUNT(b.ips) FROM  ip_reputation b INNER JOIN client_ip_repuataion_entry a ON  a.ip_repuataion_id=b.sr_no WHERE b.abuseConfidenceScore>65 AND a.event_time>='"
								+ fromDate + "' AND a.event_time<='" + toDate + "' AND a.ip_address IN ('" + deviceIP
								+ "') GROUP BY   b.ips")
						.list();
				for (Object[] objects : list) {
					// System.out.println("List" + objects[0].toString());
					JSONObject JSONSrcObj = new JSONObject();
					JSONSrcObj.put("y", objects[1].toString());
					JSONSrcObj.put("name", objects[0].toString());
					topSrcIP.put(JSONSrcObj);
				}
			}

		} catch (Exception e) {
			// System.out.println("Exception in MaliciousNetworkChart Dao method: " + e);
			e.printStackTrace();
		}
		JSONObject final_jobj = new JSONObject();

		final_jobj.put("srcip", topSrcIP);
		JSONArray final_jarray = new JSONArray();
		final_jarray.put(final_jobj);
		return final_jarray;
	}

	@Override
	public JSONArray NetworkFileShareChart(String fromDate, String toDate, String deviceIP) {
		// System.out.println("inside NetworkFileShareChart@@");

		JSONArray topSrcIP = new JSONArray();
		try {
			deviceIP = deviceIP.replaceAll(",", "','");
			String nowDate = null;
			String afterDate = null;
			try {
				DateTimeFormatter format = DateTimeFormatter.ofPattern("yyyy-MM-dd");

				LocalDateTime now = LocalDateTime.now();
				LocalDateTime then = now.minusDays(7);
				nowDate = now.format(format);
				afterDate = then.format(format);
				// System.out.println(String.format("Now: %s\nThen: %s", nowDate, afterDate));
//				System.out.println("Now:  "+nowDate);
//				System.out.println("then:  "+afterDate);
			} catch (Exception e) {
				e.printStackTrace();
			}

			if (fromDate.equalsIgnoreCase("All") && toDate.equalsIgnoreCase("All")) {
				@SuppressWarnings("unchecked")
				List<Object[]> list = getSession().createSQLQuery(
						"SELECT  ip_address,COUNT(ip_address) FROM  siem_events_merged_all  WHERE l_threat='Network file access' AND r_time>='"
								+ afterDate + "' AND r_time<='" + nowDate + "' GROUP BY ip_address")
						.list();
				for (Object[] objects : list) {
					// System.out.println("List" + objects[0].toString());
					JSONObject JSONSrcObj = new JSONObject();
					JSONSrcObj.put("y", objects[1].toString());
					JSONSrcObj.put("name", objects[0].toString());
					topSrcIP.put(JSONSrcObj);
				}
			} else {
				@SuppressWarnings("unchecked")
				List<Object[]> list = getSession().createSQLQuery(
						"SELECT ip_address,COUNT(ip_address) FROM  siem_events_merged_all  WHERE l_threat='Network file access' AND r_time>='"
								+ fromDate + "' AND r_time<='" + toDate + "' AND ip_address IN ('" + deviceIP
								+ "') GROUP BY ip_address")
						.list();
				for (Object[] objects : list) {
					// System.out.println("List" + objects[0].toString());
					JSONObject JSONSrcObj = new JSONObject();
					JSONSrcObj.put("y", objects[1].toString());
					JSONSrcObj.put("name", objects[0].toString());
					topSrcIP.put(JSONSrcObj);
				}
			}

		} catch (Exception e) {
			// System.out.println("Exception in MaliciousNetworkChart Dao method: " + e);
			e.printStackTrace();
		}
		JSONObject final_jobj = new JSONObject();

		final_jobj.put("srcip", topSrcIP);
		JSONArray final_jarray = new JSONArray();
		final_jarray.put(final_jobj);
		return final_jarray;

	}

	@Override
	public JSONArray NetworkShareFileTypeChart(String fromDate, String toDate, String deviceIP) {
		// System.out.println("NetworkShareFileTypeChart " + fromDate + " " + toDate);
		JSONArray topSrcIP = new JSONArray();
		try {
			deviceIP = deviceIP.replaceAll(",", "','");
			String nowDate = null;
			String afterDate = null;
			try {
				DateTimeFormatter format = DateTimeFormatter.ofPattern("yyyy-MM-dd");

				LocalDateTime now = LocalDateTime.now();
				LocalDateTime then = now.minusDays(7);
				nowDate = now.format(format);
				afterDate = then.format(format);
				// System.out.println(String.format("Now: %s\nThen: %s", nowDate, afterDate));
			} catch (Exception e) {
				e.printStackTrace();
			}

			if (fromDate.equalsIgnoreCase("All") && toDate.equalsIgnoreCase("All")) {
				@SuppressWarnings("unchecked")
				List<Object[]> list = getSession().createSQLQuery(
						"SELECT  l_type,COUNT(l_type) FROM  siem_events_merged_all  WHERE l_threat='Network file access' AND l_type!='NA' AND r_time>='"
								+ afterDate + "' AND r_time<='" + nowDate + "' GROUP BY l_type")
						.list();
				for (Object[] objects : list) {
					// System.out.println("List" + objects[0].toString());
					JSONObject JSONSrcObj = new JSONObject();
					JSONSrcObj.put("y", objects[1].toString());
					JSONSrcObj.put("name", objects[0].toString());
					topSrcIP.put(JSONSrcObj);
				}
			} else {
				@SuppressWarnings("unchecked")
				List<Object[]> list = getSession().createSQLQuery(
						"SELECT  l_type,COUNT(l_type) FROM  siem_events_merged_all  WHERE l_threat='Network file access' AND l_type!='NA' AND r_time>='"
								+ fromDate + "' AND r_time<='" + toDate + "' AND ip_address IN ('" + deviceIP
								+ "') GROUP BY l_type")
						.list();
				for (Object[] objects : list) {
					// System.out.println("List" + objects[0].toString());
					JSONObject JSONSrcObj = new JSONObject();
					JSONSrcObj.put("y", objects[1].toString());
					JSONSrcObj.put("name", objects[0].toString());
					topSrcIP.put(JSONSrcObj);
				}
			}

		} catch (Exception e) {
			// System.out.println("Exception in MaliciousNetworkChart Dao method: " + e);
			e.printStackTrace();
		}
		JSONObject final_jobj = new JSONObject();

		final_jobj.put("srcip", topSrcIP);
		JSONArray final_jarray = new JSONArray();
		final_jarray.put(final_jobj);
		return final_jarray;

	}

	@Override
	public JSONArray NetworkFileShareBarGhraph(String fromDate, String toDate, String deviceIP) {

		JSONArray topSrcIP = new JSONArray();
		try {
			deviceIP = deviceIP.replaceAll(",", "','");
			// System.out.println("From Date :: " + fromDate + " TO Date :: " + toDate);
			LocalDateTime now = null;
			LocalDateTime then = null;
			LocalDate now1 = null;
			LocalDate then1 = null;
			String nowDate = null;
			DateTimeFormatter format = null;
			DateTimeFormatter format1 = null;
			if (fromDate.equalsIgnoreCase("All") && toDate.equalsIgnoreCase("All")) {
				try {
					format = DateTimeFormatter.ofPattern("yyyy-MM-dd");
					format1 = DateTimeFormatter.ofPattern("dd-MM");
					now = LocalDateTime.now();
				} catch (Exception e) {
					e.printStackTrace();
				}
				for (int i = 0; i < 7; i++) {
					int count = 0;
					then = now.minusDays(i);
					String tempFromDate = then.format(format) + " 00:01:00";
					String tempToDate = then.format(format) + " 23:59:59";
					String tempDate = then.format(format1);
					@SuppressWarnings("unchecked")
					List<Object[]> list = getSession().createSQLQuery(
							"SELECT  ip_address,COUNT(*) FROM  siem_events_merged_all  WHERE l_threat='Network file access' AND r_time>='"
									+ tempFromDate + "' AND r_time<='" + tempToDate + "' GROUP BY ip_address")
							.list();
					for (Object[] objects : list) {
//						//System.out.println("List" + objects[0].toString());
						count = count + Integer.parseInt(objects[1].toString());
					}
					JSONObject JSONSrcObj = new JSONObject();
					JSONSrcObj.put("Date1", tempDate);
					JSONSrcObj.put("Count", count);
					topSrcIP.put(JSONSrcObj);
				}
			} else {
				LocalDate tempThen = null;
				try {
					format = DateTimeFormatter.ofPattern("yyyy-MM-dd");
					format1 = DateTimeFormatter.ofPattern("dd-MM");
					now1 = LocalDate.parse(toDate, format);
					then1 = LocalDate.parse(fromDate, format);
					tempThen = LocalDate.parse(fromDate, format);
				} catch (Exception e) {
					e.printStackTrace();
				}
				int Dayecount = 0;
				// System.out.println("From Date :: " + then1.isBefore(now1) + " TO Date :: " +
				// tempThen);
				while (then1.isBefore(now1)) {
					Dayecount++;
					int count = 0;
					then1 = now1.minusDays(Dayecount);
					String tempFromDate = tempThen.format(format) + " 00:01:00";
					String tempToDate = then1.format(format) + " 23:59:59";
					String tempDate = then1.format(format1);
					@SuppressWarnings("unchecked")
					List<Object[]> list = getSession().createSQLQuery(
							"SELECT  ip_address,COUNT(*) FROM  siem_events_merged_all WHERE l_threat='Network file access' AND r_time>='"
									+ tempFromDate + "' AND r_time<='" + tempToDate + "' AND ip_address IN ('"
									+ deviceIP + "') GROUP BY ip_address")
							.list();
					for (Object[] objects : list) {
						// System.out.println("List" + objects[0].toString());
						count = count + Integer.parseInt(objects[1].toString());
					}
					JSONObject JSONSrcObj = new JSONObject();
					JSONSrcObj.put("Date1", tempDate);
					JSONSrcObj.put("Count", count);
					topSrcIP.put(JSONSrcObj);
					if (tempThen.equals(then1)) {
						break;
					}
				}
			}

		} catch (Exception e) {
			// System.out.println("Exception in MaliciousNetworkChart Dao method: " + e);
			e.printStackTrace();
		}

		return topSrcIP;

	}

	@Override
	public JSONArray SharedFileChart(String fromDate, String toDate, String deviceIP) {
		JSONArray topSrcIP = new JSONArray();
		try {
			deviceIP = deviceIP.replaceAll(",", "','");
			String nowDate = null;
			String afterDate = null;
			try {
				DateTimeFormatter format = DateTimeFormatter.ofPattern("dd-MM-yyyy");

				LocalDateTime now = LocalDateTime.now();
				LocalDateTime then = now.minusDays(6);
				nowDate = now.format(format);
				afterDate = then.format(format);
				// System.out.println(String.format("Now: %s\nThen: %s", nowDate, afterDate));
			} catch (Exception e) {
				e.printStackTrace();
			}

			if (fromDate.equalsIgnoreCase("All") && toDate.equalsIgnoreCase("All")) {
				@SuppressWarnings("unchecked")
				List<Object[]> list = getSession().createSQLQuery(
						"SELECT  a.ip_address,COUNT(a.ip_address) FROM  ip_reputation b INNER JOIN client_ip_repuataion_entry a ON  a.ip_repuataion_id=b.sr_no WHERE b.abuseConfidenceScore>65 AND a.event_time>='"
								+ afterDate + "' AND a.event_time<='" + nowDate + "' GROUP BY a.ip_address")
						.list();
				for (Object[] objects : list) {
					// System.out.println("List" + objects[0].toString());
					JSONObject JSONSrcObj = new JSONObject();
					JSONSrcObj.put("y", objects[1].toString());
					JSONSrcObj.put("name", objects[0].toString());
					topSrcIP.put(JSONSrcObj);
				}
			} else {
				@SuppressWarnings("unchecked")
				List<Object[]> list = getSession().createSQLQuery(
						"SELECT  a.ip_address,COUNT(a.ip_address) FROM  ip_reputation b INNER JOIN client_ip_repuataion_entry a ON  a.ip_repuataion_id=b.sr_no WHERE b.abuseConfidenceScore>65 AND a.event_time>='"
								+ fromDate + "' AND a.event_time<='" + toDate + "' AND a.ip_address IN ('" + deviceIP
								+ "') GROUP BY a.ip_address")
						.list();
				for (Object[] objects : list) {
					// System.out.println("List" + objects[0].toString());
					JSONObject JSONSrcObj = new JSONObject();
					JSONSrcObj.put("y", objects[1].toString());
					JSONSrcObj.put("name", objects[0].toString());
					topSrcIP.put(JSONSrcObj);
				}
			}

		} catch (Exception e) {
			// System.out.println("Exception in MaliciousNetworkChart Dao method: " + e);
			e.printStackTrace();
		}
		JSONObject final_jobj = new JSONObject();

		final_jobj.put("srcip", topSrcIP);
		JSONArray final_jarray = new JSONArray();
		final_jarray.put(final_jobj);
		return final_jarray;
	}

	@Override
	public JSONArray getDNSip() {
		JSONArray array1 = new JSONArray();
		try {
			// Criteria crit = createEntityCriteria();
			ProjectionList proList = Projections.projectionList();
			proList.add(Projections.property("device_ip"), "device_ip");
			// crit.setProjection(Projections.distinct(proList));
			Criteria detailscriteria = getSession().createCriteria(add_device.class)
					.setProjection(Projections.distinct(proList));
			detailscriteria.add(Restrictions.eq("device_type", "DNS_server"));
			@SuppressWarnings("unchecked")
			List<add_device> data = detailscriteria.setResultTransformer(Transformers.aliasToBean(add_device.class))
					.list();
			for (add_device all : data) {

				array1.put(all.getDevice_ip());
			}

		} catch (Exception e) {
			// System.out.println("Exception in ApplicationUserController
			// getCommandReportDao method: " + e);
			e.printStackTrace();
		}
		return array1;
	}

	@Override
	public JSONArray DNSReportList(String fromDate, String toDate, String deviceIP, String subtypeName) {
		// //System.out.println("IP"+deviceIP);
		// //System.out.println("Policy"+severityName);

		JSONArray jarray = new JSONArray();
		JSONArray array1 = new JSONArray();
		// System.out.println("Inside the DNSReportList...!!!" + subtypeName +
		// deviceIP);

		try {
			String IP1[] = deviceIP.split(",");
			String subtype1[] = subtypeName.split(",");
			// subtype = subtype.replaceAll(",", "','");

			// String IP[] =DeviceIP.split(",");

			// //System.out.println("Before Projection List ");
			Session s = getSession();

//			SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd hh:mm:ss");
//			Date parsedDate = dateFormat.parse(fromDate);
//			Timestamp from_date = new java.sql.Timestamp(parsedDate.getTime());
//			Date parsedDate1 = dateFormat.parse(toDate);
//			Timestamp to_date = new java.sql.Timestamp(parsedDate1.getTime());
			DateFormat df2 = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
			Date from_date = df2.parse(fromDate);

			Date to_date = df2.parse(toDate);
			// System.out.println("c.setTime(to_date);" + to_date);
			// System.out.println("s =" + s);
			Criteria crit = getSession().createCriteria(siem_events_merged_all.class);
			crit = crit.setProjection(Projections.projectionList().add(Projections.property("r_time"))
					.add(Projections.property("ip_address")).add(Projections.property("l_severity"))
					.add(Projections.property("l_facility")).add(Projections.property("l_type"))
					.add(Projections.property("l_source_ip")).add(Projections.property("l_source_port"))
					.add(Projections.property("l_destination_ip")).add(Projections.property("l_destination_port"))
					.add(Projections.property("l_protocol")).add(Projections.property("l_datasource"))
					.add(Projections.property("l_param")).add(Projections.property("l_value"))
					.add(Projections.property("l_msg")).add(Projections.property("l_threat"))
					.add(Projections.property("l_count")).add(Projections.property("l_date"))
					.add(Projections.property("l_time")));
			crit.add(Restrictions.in("ip_address", IP1));
			crit.add(Restrictions.ge("r_time", from_date));
			crit.add(Restrictions.le("r_time", to_date));
			crit.add(Restrictions.in("l_threat", subtype1));

			@SuppressWarnings("unchecked")
			List<Object[]> lis = crit.list();

			for (Object[] objects : lis) {

				JSONArray jarray1 = null;
				jarray1 = new JSONArray();
				jarray1.put(objects[0].toString());
				jarray1.put(objects[1].toString());
				jarray1.put(objects[2].toString());
				jarray1.put(objects[3].toString());
				jarray1.put(objects[4].toString());
				jarray1.put(objects[5].toString());
				if (objects[6].toString().contains(",")) {
					jarray1.put("Multiple ports");
				} else {
					jarray1.put(objects[6].toString());
				}
				// jarray1.put(objects[6].toString());
				// jarray1.put(objects[7].toString());
				if (objects[7].toString().equalsIgnoreCase("NA")) {
					jarray1.put(objects[1]);
				} else {
					jarray1.put(objects[7]);
				}
				if (objects[8].toString().contains(",")) {
					jarray1.put("Multiple ports");
				} else {
					jarray1.put(objects[8].toString());
				}
				jarray1.put(objects[9].toString());
				jarray1.put(objects[10].toString());
				jarray1.put(objects[11].toString());
				jarray1.put(objects[12].toString());
				jarray1.put(objects[13].toString());
				jarray1.put(objects[14].toString());
				jarray1.put(objects[15].toString());
				jarray1.put(objects[16].toString());
				jarray1.put(objects[17].toString());

				jarray.put(jarray1);
				// //System.out.println(jarray);
				// finalList.add(dataSet);

			}

		} catch (Exception e) {
			// System.out.println("Exception in MitreListReport getCommandReportDao method:
			// " + e);
			e.printStackTrace();
		}
		// System.out.println("jsonarray" + jarray);
		return jarray;
	}

	@Override
	public JSONArray getcomplianceIP() {
		JSONArray array1 = new JSONArray();
		try {
			Query queryparam = getSession().createSQLQuery("SELECT DISTINCT(device_ip) FROM add_device");
			@SuppressWarnings("unchecked")
			List<add_device> lisparam = queryparam.setResultTransformer(Transformers.aliasToBean(add_device.class))
					.list();
			for (add_device objects : lisparam) {

				JSONArray jarray1 = null;
				jarray1 = new JSONArray();
				jarray1.put(objects.getDevice_ip());
				array1.put(jarray1);

			}
		} catch (Exception e) {
			// System.out.println("Exception in ApplicationUserController
			// getCommandReportDao method: " + e);
			e.printStackTrace();
		}
		return array1;
	}

	@Override
	public JSONArray ComplianceReportList(String fromDate, String toDate, String deviceIP, String typeName) {
		// System.out.println("ComplianceReportList@@ " + fromDate + " " + toDate + " "
		// + deviceIP + " " + typeName);
		JSONArray array1 = new JSONArray();
		try {
			if (typeName.equalsIgnoreCase("compliance")) {
				deviceIP = deviceIP.replaceAll(",", "','");
				// //System.out.println("ComplianceReportList "+"SELECT
				// distinct(o.cis_id),o.c_date_time,o.ip_address,o.cis_type,o.compliance_value,o.current_configuration,o.is_complaint
				// FROM os_complience o INNER JOIN add_device a ON o.ip_address = a.device_ip
				// WHERE o.ip_address IN ('"+deviceIP+"') AND o.is_complaint='true' AND
				// o.c_date_time >= '"+fromDate+"' AND o.c_date_time <= '"+toDate+"'");
				List<Object[]> list = getSession().createSQLQuery(
						"SELECT distinct(s.points),o.c_date_time,o.ip_address,o.cis_type,s.string_value,o.compliance_value,o.current_configuration,o.is_complaint FROM os_complience o INNER JOIN add_device a ON o.ip_address = a.device_ip INNER JOIN standard_cis_compliance_new s ON o.cis_id=s.id_cis WHERE o.ip_address IN ('"
								+ deviceIP + "') AND o.is_complaint='true' AND o.c_date_time >= '" + fromDate
								+ "' AND o.c_date_time <= '" + toDate + "'")
						.list();

				for (Object[] objects : list) {

					JSONArray jarray1 = null;
					jarray1 = new JSONArray();
					jarray1.put(objects[1].toString());
					jarray1.put(objects[2].toString());
					jarray1.put(objects[0].toString());
					jarray1.put(objects[3].toString());
					jarray1.put(objects[4].toString());
					jarray1.put(objects[5].toString());
					jarray1.put(objects[6].toString());
					if (objects[7].toString().equalsIgnoreCase("true")) {
						jarray1.put("Complied");
					} else {
						jarray1.put("Non-Complied");
					}

					array1.put(jarray1);

				}

			} else if (typeName.equalsIgnoreCase("non-compliance")) {
				deviceIP = deviceIP.replaceAll(",", "','");
				List<Object[]> list = getSession().createSQLQuery(
						"SELECT distinct(s.points),o.c_date_time,o.ip_address,o.cis_type,s.string_value,o.compliance_value,o.current_configuration,o.is_complaint FROM os_complience o INNER JOIN add_device a ON o.ip_address = a.device_ip INNER JOIN standard_cis_compliance_new s ON o.cis_id=s.id_cis WHERE o.ip_address IN ('"
								+ deviceIP + "') AND o.is_complaint='false' AND o.c_date_time >= '" + fromDate
								+ "' AND o.c_date_time <= '" + toDate + "'")
						.list();

				for (Object[] objects : list) {

					JSONArray jarray1 = null;
					jarray1 = new JSONArray();
					jarray1.put(objects[1].toString());
					jarray1.put(objects[2].toString());
					jarray1.put(objects[0].toString());
					jarray1.put(objects[3].toString());
					jarray1.put(objects[4].toString());
					jarray1.put(objects[5].toString());
					jarray1.put(objects[6].toString());
					if (objects[7].toString().equalsIgnoreCase("false")) {
						jarray1.put("Non-Complied");
					} else {
						jarray1.put("Complied");
					}

					array1.put(jarray1);

				}

			} else {
				deviceIP = deviceIP.replaceAll(",", "','");
				List<Object[]> list = getSession().createSQLQuery(
						"SELECT distinct(s.points),o.c_date_time,o.ip_address,o.cis_type,s.string_value,o.compliance_value,o.current_configuration,o.is_complaint FROM os_complience o INNER JOIN add_device a ON o.ip_address = a.device_ip INNER JOIN standard_cis_compliance_new s ON o.cis_id=s.id_cis WHERE o.ip_address IN ('"
								+ deviceIP + "')  AND o.c_date_time >= '" + fromDate + "' AND o.c_date_time <= '"
								+ toDate + "'")
						.list();

				for (Object[] objects : list) {

					JSONArray jarray1 = null;
					jarray1 = new JSONArray();
					jarray1.put(objects[1].toString());
					jarray1.put(objects[2].toString());
					jarray1.put(objects[0].toString());
					jarray1.put(objects[3].toString());
					jarray1.put(objects[4].toString());
					jarray1.put(objects[5].toString());
					jarray1.put(objects[6].toString());
					if (objects[7].toString().equalsIgnoreCase("false")) {
						jarray1.put("Non-Complied");
					} else {
						jarray1.put("Complied");
					}

					array1.put(jarray1);

				}

			}

		} catch (Exception e) {
			// System.out.println("[Error] in ComplianceReportList " + e);
			e.printStackTrace();
		}
		return array1;
	}

	@Override
	public JSONArray ThreatCorrList(String fromDate, String toDate, String deviceIP) {
		// System.out.println("ThreatCorrList@@ " + fromDate + " " + toDate + " " +
		// deviceIP);
		JSONArray array1 = null;
		try {
			String nowDate = null;
			String afterDate = null;
			array1 = new JSONArray();
			deviceIP = deviceIP.replaceAll(",", "','");
			try {
				DateTimeFormatter format = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");

				LocalDateTime now = LocalDateTime.now();
				LocalDateTime then = now.minusDays(6);
				nowDate = now.format(format);
				afterDate = then.format(format);
				// System.out.println(String.format("Now: %s\nThen: %s", nowDate, afterDate));
			} catch (Exception e) {
				e.printStackTrace();
			}
			List<Object[]> list = null;
			if (fromDate.equalsIgnoreCase("All") && toDate.equalsIgnoreCase("All")) {
				list = getSession().createSQLQuery(
						"SELECT d.r_time,d.ip_address,d.l_source_ip,d.l_source_port,d.l_destination_ip,d.l_destination_port , d.l_param, d.l_value ,s.l_count,d.l_msg, d.l_threat, d.l_severity FROM   device_all_syslogs d  join  siem_events_merged_all s on d.l_source_ip=s.l_source_ip where  s.l_count >=3 and d.l_param in ('ICMP Flood','TCP Flood','Remote Access Login Failed','User Login Failure') and  d.r_time >= '"
								+ afterDate + "' AND d.r_time <= '" + nowDate + "'")
						.list();
			} else {
				list = getSession().createSQLQuery(
						"SELECT d.r_time,d.ip_address,d.l_source_ip,d.l_source_port,d.l_destination_ip,d.l_destination_port , d.l_param, d.l_value ,s.l_count,d.l_msg, d.l_threat, d.l_severity FROM   device_all_syslogs d  join  siem_events_merged_all s on d.l_source_ip=s.l_source_ip where  d.ip_address in ('"
								+ deviceIP
								+ "') and s.l_count >=3 and d.l_param in ('ICMP Flood','TCP Flood','Remote Access Login Failed','User Login Failure') and  d.r_time >= '"
								+ fromDate + "' AND d.r_time <= '" + toDate + "'")
						.list();
			}

			for (Object[] objects : list) {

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
				jarray1.put(objects[8].toString());
				jarray1.put(objects[9].toString());
				jarray1.put(objects[10].toString());
				jarray1.put(objects[11].toString());

				array1.put(jarray1);

			}

		} catch (Exception e) {
			// System.out.println("[Error] in ComplianceReportList " + e);
			e.printStackTrace();
		}
		return array1;
	}

	@Override
	public JSONArray getAllDeviceIp() {
		JSONArray array1 = new JSONArray();
		try {
			Query queryparam = getSession().createSQLQuery(
					"SELECT distinct(s.l_source_ip) FROM siem_events_merged_all s INNER JOIN device_all_syslogs d ON s.l_source_ip = d.l_source_ip WHERE s.l_count >=3 AND s.l_param IN ('ICMP Flood','TCP Flood','Remote Access Login Failed','User Login Failure') GROUP BY s.l_source_ip");
			@SuppressWarnings("unchecked")
			List<siem_events_merged_all> lisparam = queryparam
					.setResultTransformer(Transformers.aliasToBean(siem_events_merged_all.class)).list();
			for (siem_events_merged_all objects : lisparam) {

				JSONArray jarray1 = null;
				jarray1 = new JSONArray();
				jarray1.put(objects.getL_source_ip());
				array1.put(jarray1);

			}

			/*
			 * List<siem_events_merged_all[]> list = getSession().createSQLQuery(
			 * "SELECT distinct(s.l_source_ip) FROM siem_events_merged_all s INNER JOIN device_all_syslogs d ON s.l_source_ip = d.l_source_ip WHERE s.l_count >=3 \r\n"
			 * +
			 * "AND s.l_param IN ('ICMP Flood','TCP Flood','Remote Access Login Failed','User Login Failure')  GROUP BY s.l_source_ip"
			 * ) .list(); for (siem_events_merged_all[] objects : list) { JSONArray jarray1
			 * = null; jarray1 = new JSONArray(); jarray1.put(objects[0].toString());
			 * array1.put(jarray1); }
			 */

		} catch (Exception e) {
			// System.out.println("Exception in ApplicationUserController
			// getCommandReportDao method: " + e);
			e.printStackTrace();
		}
		return array1;
	}

	@Override
	public JSONArray ThreatcorrChart(String fromDate, String toDate, String deviceIP) {
		JSONArray topSrcIP = new JSONArray();
		try {
			// System.out.println("inside ThreatcorrChart");
			deviceIP = deviceIP.replaceAll(",", "','");
			String nowDate = null;
			String afterDate = null;
			try {
				DateTimeFormatter format = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");

				LocalDateTime now = LocalDateTime.now();
				LocalDateTime then = now.minusDays(6);
				nowDate = now.format(format);
				afterDate = then.format(format);
				// System.out.println(String.format("ThreatcorrChart Now: %s\nThen: %s",
				// nowDate, afterDate));
			} catch (Exception e) {
				e.printStackTrace();
			}

			if (fromDate.equalsIgnoreCase("All") && toDate.equalsIgnoreCase("All")) {
				@SuppressWarnings("unchecked")
				List<Object[]> list = getSession().createSQLQuery(
						"SELECT d.l_source_ip,COUNT(d.l_source_ip) FROM  device_all_syslogs d  join  siem_events_merged_all s on d.l_source_ip=s.l_source_ip WHERE s.l_count >=3 AND d.l_param in ('ICMP Flood','TCP Flood','Remote Access Login Failed','User Login Failure') AND d.r_time >= '"
								+ afterDate + "' AND d.r_time <= '" + nowDate + "' GROUP BY d.l_source_ip")
						.list();
				for (Object[] objects : list) {
					// //System.out.println("List" + objects[0].toString());
					JSONObject JSONSrcObj = new JSONObject();
					JSONSrcObj.put("y", objects[1].toString());
					JSONSrcObj.put("name", objects[0].toString());
					topSrcIP.put(JSONSrcObj);
				}
			} else {
				@SuppressWarnings("unchecked")
				List<Object[]> list = getSession().createSQLQuery(
						"SELECT d.l_source_ip,COUNT(d.l_source_ip) FROM  device_all_syslogs d  join  siem_events_merged_all s on d.l_source_ip=s.l_source_ip WHERE s.l_count >=3 AND d.l_param in ('ICMP Flood','TCP Flood','Remote Access Login Failed','User Login Failure') AND d.r_time >= '"
								+ fromDate + "' AND d.r_time <= '" + toDate + "' GROUP BY d.l_source_ip")
						.list();
				for (Object[] objects : list) {
					// //System.out.println("List" + objects[0].toString());
					JSONObject JSONSrcObj = new JSONObject();
					JSONSrcObj.put("y", objects[1].toString());
					JSONSrcObj.put("name", objects[0].toString());
					topSrcIP.put(JSONSrcObj);
				}
			}

		} catch (Exception e) {
			// System.out.println("Exception in ThreatCorreDestIPChart Dao method: " + e);
			e.printStackTrace();
		}
		JSONObject final_jobj = new JSONObject();

		final_jobj.put("srcip", topSrcIP);
		JSONArray final_jarray = new JSONArray();
		final_jarray.put(final_jobj);
		return final_jarray;
	}

	@Override
	public JSONArray ThreatCorreDestIPChart(String fromDate, String toDate, String deviceIP) {

		JSONArray topSrcIP = new JSONArray();
		try {
			deviceIP = deviceIP.replaceAll(",", "','");
			String nowDate = null;
			String afterDate = null;
			try {
				DateTimeFormatter format = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");

				LocalDateTime now = LocalDateTime.now();
				LocalDateTime then = now.minusDays(6);
				nowDate = now.format(format);
				afterDate = then.format(format);
				// System.out.println(String.format("ThreatCorreDestIPChart Now: %s\nThen: %s",
				// nowDate, afterDate));
			} catch (Exception e) {
				e.printStackTrace();
			}

			if (fromDate.equalsIgnoreCase("All") && toDate.equalsIgnoreCase("All")) {
				@SuppressWarnings("unchecked")
				List<Object[]> list = getSession().createSQLQuery(
						"SELECT d.l_param,COUNT(d.l_param)  FROM  device_all_syslogs d  join  siem_events_merged_all s on d.l_source_ip=s.l_source_ip WHERE s.l_count >=3 AND d.l_param in ('ICMP Flood','TCP Flood','Remote Access Login Failed','User Login Failure') AND d.r_time >= '"
								+ afterDate + "' AND d.r_time <= '" + nowDate + "'  GROUP BY d.l_param")
						.list();
				for (Object[] objects : list) {
					// //System.out.println("List" + objects[0].toString());
					JSONObject JSONSrcObj = new JSONObject();
					JSONSrcObj.put("y", objects[1].toString());
					JSONSrcObj.put("name", objects[0].toString());
					topSrcIP.put(JSONSrcObj);
				}
			} else {
				@SuppressWarnings("unchecked")
				List<Object[]> list = getSession().createSQLQuery(
						"SELECT d.l_param,COUNT(d.l_param)  FROM  device_all_syslogs d  join  siem_events_merged_all s on d.l_source_ip=s.l_source_ip WHERE s.l_count >=3 AND d.l_param in ('ICMP Flood','TCP Flood','Remote Access Login Failed','User Login Failure') AND d.r_time >= '"
								+ fromDate + "' AND d.r_time <= '" + toDate + "'  GROUP BY d.l_param")
						.list();
				for (Object[] objects : list) {
					// //System.out.println("List" + objects[0].toString());
					JSONObject JSONSrcObj = new JSONObject();
					JSONSrcObj.put("y", objects[1].toString());
					JSONSrcObj.put("name", objects[0].toString());
					topSrcIP.put(JSONSrcObj);
				}
			}

		} catch (Exception e) {
			// System.out.println("Exception in ThreatCorreDestIPChart Dao method: " + e);
			e.printStackTrace();
		}
		JSONObject final_jobj = new JSONObject();

		final_jobj.put("srcip", topSrcIP);
		JSONArray final_jarray = new JSONArray();
		final_jarray.put(final_jobj);
		return final_jarray;

	}

	@Override
	public JSONArray getThreatcorrGhraph(String fromDate, String toDate, String deviceIP) {
		JSONArray topSrcIP = new JSONArray();
		try {
			deviceIP = deviceIP.replaceAll(",", "','");
//			//System.out.println("getThreatcorrGhraph From Date :: " + fromDate + " TO Date :: " + toDate);
			LocalDateTime now = null;
			LocalDateTime then = null;
			LocalDate now1 = null;
			LocalDate then1 = null;
			String nowDate = null;
			DateTimeFormatter format = null;
			DateTimeFormatter format1 = null;
			if (fromDate.equalsIgnoreCase("All") && toDate.equalsIgnoreCase("All")) {
//				//System.out.println("inside getThreatcorrGhraph");
				try {
					format = DateTimeFormatter.ofPattern("yyyy-MM-dd");
					format1 = DateTimeFormatter.ofPattern("dd-MM");
					now = LocalDateTime.now();
				} catch (Exception e) {
					e.printStackTrace();
				}
				for (int i = 0; i < 7; i++) {
					int count = 0;
					then = now.minusDays(i);
					String tempFromDate = then.format(format) + " 00:01:00";
					String tempToDate = then.format(format) + " 23:59:59";
					String tempDate = then.format(format1);
					@SuppressWarnings("unchecked")
					List<Object[]> list = getSession().createSQLQuery(
							"SELECT d.l_source_ip,COUNT(*) FROM  device_all_syslogs d  join  siem_events_merged_all s on d.l_source_ip=s.l_source_ip WHERE s.l_count >=3 AND d.l_param in ('ICMP Flood','TCP Flood','Remote Access Login Failed','User Login Failure') AND d.r_time >= '"
									+ tempFromDate + "' AND d.r_time <= '" + tempToDate + "'")
							.list();
					for (Object[] objects : list) {
						// //System.out.println("List" + objects[0].toString());
						count = count + Integer.parseInt(objects[1].toString());
					}
					JSONObject JSONSrcObj = new JSONObject();
					JSONSrcObj.put("Date1", tempDate);
					JSONSrcObj.put("Count", count);
					topSrcIP.put(JSONSrcObj);
				}
			} else {
				LocalDate tempThen = null;
				try {
					format = DateTimeFormatter.ofPattern("yyyy-MM-dd");
					format1 = DateTimeFormatter.ofPattern("dd-MM");
					// System.out.println("from date::: " + fromDate + " to date::: " + toDate);
					now1 = LocalDate.parse(toDate, format);
					then1 = LocalDate.parse(fromDate, format);
					tempThen = LocalDate.parse(fromDate, format);
				} catch (Exception e) {
					e.printStackTrace();
				}
				int Dayecount = 0;
				// System.out.println("getThreatcorrGhraph@@ From Date :: " +
				// then1.isBefore(now1) + " TO Date :: " + tempThen);
				while (then1.isBefore(now1)) {
					Dayecount++;
					int count = 0;
					then1 = now1.minusDays(Dayecount);
					String tempFromDate = tempThen.format(format) + " 00:01:00";
					String tempToDate = then1.format(format) + " 23:59:59";
					String tempDate = then1.format(format1);
					/*
					 * //System.out.println("mac " +
					 * "SELECT  s.l_source_ip,COUNT(*) FROM siem_events_merged_all s WHERE s.ip_address in('"
					 * + deviceIP +
					 * "') AND   s.l_count >=3 AND s.l_param IN ('ICMP Flood','TCP Flood','Remote Access Login Failed','User Login Failure') AND s.r_time >= '"
					 * + tempFromDate + "' AND s.r_time <= '" + tempToDate +
					 * "' GROUP BY s.l_source_ip");
					 */
					@SuppressWarnings("unchecked")
					List<Object[]> list = getSession().createSQLQuery(
							"SELECT d.l_source_ip,COUNT(*) FROM  device_all_syslogs d  join  siem_events_merged_all s on d.l_source_ip=s.l_source_ip WHERE s.l_count >=3 AND d.l_param in ('ICMP Flood','TCP Flood','Remote Access Login Failed','User Login Failure') AND d.r_time >= '"
									+ tempFromDate + "' AND d.r_time <= '" + tempToDate + "'")
							.list();
					for (Object[] objects : list) {
						// //System.out.println("List" + objects[0].toString());
						count = count + Integer.parseInt(objects[1].toString());
					}
					JSONObject JSONSrcObj = new JSONObject();
					JSONSrcObj.put("Date1", tempDate);
					JSONSrcObj.put("Count", count);
					topSrcIP.put(JSONSrcObj);
					if (tempThen.equals(then1)) {
						break;
					}
				}
			}

		} catch (Exception e) {
			// System.out.println("Exception in MaliciousNetworkChart Dao method: " + e);
			e.printStackTrace();
		}

		return topSrcIP;
	}

	@Override
	public JSONArray ActivDirectoryChart(String fromDate, String toDate, String deviceIP) {
		JSONArray topSrcIP = new JSONArray();
		try {
			// System.out.println("inside ActivDirectoryChart");
			deviceIP = deviceIP.replaceAll(",", "','");
			String nowDate = null;
			String afterDate = null;

			try {
				DateTimeFormatter format = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");

				LocalDateTime now = LocalDateTime.now();
				LocalDateTime then = now.minusDays(6);
				nowDate = now.format(format);
				afterDate = then.format(format);
				// System.out.println(String.format("ActivDirectoryChart Now: %s\nThen: %s",
				// nowDate, afterDate));
			} catch (Exception e) {
				e.printStackTrace();
			}

			if (fromDate.equalsIgnoreCase("All") && toDate.equalsIgnoreCase("All")) {
				@SuppressWarnings("unchecked")
				List<Object[]> list = getSession().createSQLQuery(
						"SELECT distinct(u.ip_address),COUNT(distinct(u.ip_address)) FROM add_device a INNER JOIN user_events_action u ON a.device_ip = u.ip_address WHERE a.device_type='AD_Server' AND u.event_time >= '"
								+ afterDate + "' AND u.event_time <= '" + nowDate + "' GROUP BY u.ip_address")
						.list();
				for (Object[] objects : list) {
					// //System.out.println("List" + objects[0].toString());
					JSONObject JSONSrcObj = new JSONObject();
					JSONSrcObj.put("y", objects[1].toString());
					JSONSrcObj.put("name", objects[0].toString());
					topSrcIP.put(JSONSrcObj);
				}
			} else {
				// //System.out.println("inside else ActivDirectoryChart "+"SELECT
				// distinct(a.device_ip),COUNT(distinct(a.device_ip)) FROM add_device a INNER
				// JOIN user_events_action u ON a.device_ip = u.ip_address WHERE
				// a.device_type='AD_Server' AND u.ip_address IN ('"+deviceIP+"') AND
				// u.event_time >= '"+fromDate+"' AND u.event_time <= '"+toDate+"' GROUP BY
				// a.device_ip");
				@SuppressWarnings("unchecked")

				List<Object[]> list = getSession().createSQLQuery(
						"SELECT distinct(u.ip_address),COUNT(distinct(u.ip_address)) FROM add_device a INNER JOIN user_events_action u ON a.device_ip = u.ip_address WHERE a.device_type='AD_Server' AND u.ip_address IN ('"
								+ deviceIP + "') AND u.event_time >= '" + fromDate + "' AND u.event_time <= '" + toDate
								+ "' GROUP BY u.ip_address")
						.list();
				for (Object[] objects : list) {
					// //System.out.println("List" + objects[0].toString());
					JSONObject JSONSrcObj = new JSONObject();
					JSONSrcObj.put("y", objects[1].toString());
					JSONSrcObj.put("name", objects[0].toString());
					topSrcIP.put(JSONSrcObj);
				}
			}

		} catch (Exception e) {
			// System.out.println("Exception in ThreatCorreDestIPChart Dao method: " + e);
			e.printStackTrace();
		}
		JSONObject final_jobj = new JSONObject();

		final_jobj.put("srcip", topSrcIP);
		JSONArray final_jarray = new JSONArray();
		final_jarray.put(final_jobj);
		return final_jarray;
	}

	@Override
	public JSONArray ActiveDirectSouIPChart(String fromDate, String toDate, String deviceIP) {

		JSONArray topSrcIP = new JSONArray();
		try {
			deviceIP = deviceIP.replaceAll(",", "','");
			String nowDate = null;
			String afterDate = null;
			try {
				DateTimeFormatter format = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");

				LocalDateTime now = LocalDateTime.now();
				LocalDateTime then = now.minusDays(6);
				nowDate = now.format(format);
				afterDate = then.format(format);
				// System.out.println(String.format("ActiveDirectSouIPChart Now: %s\nThen: %s",
				// nowDate, afterDate));
			} catch (Exception e) {
				e.printStackTrace();
			}

			if (fromDate.equalsIgnoreCase("All") && toDate.equalsIgnoreCase("All")) {
				@SuppressWarnings("unchecked")
				List<Object[]> list = getSession().createSQLQuery(
						"SELECT DISTINCT(THREAT),COUNT(DISTINCT(THREAT)) FROM user_events_action where event_time >='"
								+ afterDate + "' AND event_time <='" + nowDate + "' GROUP BY THREAT")
						.list();
				for (Object[] objects : list) {
					// //System.out.println("List" + objects[0].toString());
					JSONObject JSONSrcObj = new JSONObject();
					JSONSrcObj.put("y", objects[1].toString());
					JSONSrcObj.put("name", objects[0].toString());
					topSrcIP.put(JSONSrcObj);
				}
			} else {
				// //System.out.println("inside else ActiveDirectSouIPChart"+"SELECT
				// DISTINCT(source_ip),COUNT(DISTINCT(source_ip)) FROM user_events_action WHERE
				// ip_address IN ('"+deviceIP+"') and event_time >='"+fromDate+"' AND event_time
				// <='"+toDate+"'");
				@SuppressWarnings("unchecked")
				List<Object[]> list = getSession().createSQLQuery(
						"SELECT DISTINCT(THREAT),COUNT(DISTINCT(THREAT)) FROM user_events_action where ip_address in ('"
								+ deviceIP + "') and event_time >='" + fromDate + "' AND event_time <='" + toDate
								+ "' GROUP BY THREAT")
						.list();
				for (Object[] objects : list) {
					// //System.out.println("List" + objects[0].toString());
					JSONObject JSONSrcObj = new JSONObject();
					JSONSrcObj.put("y", objects[1].toString());
					JSONSrcObj.put("name", objects[0].toString());
					topSrcIP.put(JSONSrcObj);
				}
			}

		} catch (Exception e) {
			// System.out.println("Exception in ActiveDirectSouIPChart Dao method: " + e);
			e.printStackTrace();
		}
		JSONObject final_jobj = new JSONObject();

		final_jobj.put("srcip", topSrcIP);
		JSONArray final_jarray = new JSONArray();
		final_jarray.put(final_jobj);
		return final_jarray;

	}

//	@Override
//	public JSONArray ActiveDirectoryGhraph(String fromDate, String toDate, String deviceIP) {
//		JSONArray topSrcIP = new JSONArray();
//
//		try {
//			deviceIP = deviceIP.replaceAll(",", "','");
////			//System.out.println("ActiveDirectoryGhraph From Date :: " + fromDate + " TO Date :: " + toDate);
//			LocalDateTime now = null;
//			LocalDateTime then = null;
//			LocalDate now1 = null;
//			LocalDate then1 = null;
//			String nowDate = null;
//			DateTimeFormatter format = null;
//			DateTimeFormatter format1 = null;
//
//			if (fromDate.equalsIgnoreCase("All") && toDate.equalsIgnoreCase("All")) {
////				//System.out.println("inside ActiveDirectoryGhraph");
//				try {
//					format = DateTimeFormatter.ofPattern("yyyy-MM-dd");
//					format1 = DateTimeFormatter.ofPattern("dd-MM");
//					now = LocalDateTime.now();
//				} catch (Exception e) {
//					e.printStackTrace();
//				}
//				for (int i = 0; i < 7; i++) {
//					int count = 0;
//					then = now.minusDays(i);
//					String tempFromDate = then.format(format) + " 00:01:00";
//					String tempToDate = then.format(format) + " 23:59:59";
//					String tempDate = then.format(format1);
//
//					@SuppressWarnings("unchecked")
//
//					String DBType = environment.getRequiredProperty("jdbc.url");
//					List<Object[]> list = null;
//					if (DBType.contains("mysql")) {
//						list = getSession().createSQLQuery(
//								"SELECT COUNT(*),ip_address FROM user_events_action WHERE event_time >='" + tempFromDate
//										+ "' AND event_time <='" + tempToDate + "'")
//								.list();
//
//					} else {
//
//						list = getSession().createSQLQuery(
//								"SELECT COUNT(*),ip_address FROM user_events_action WHERE event_time >='" + tempFromDate
//										+ "' AND event_time <='" + tempToDate + "' GROUP BY ip_address ")
//								.list();
//
//					}
//
////					List<Object[]> list = getSession()
////							.createSQLQuery("SELECT COUNT(*),ip_address FROM user_events_action WHERE event_time >='"
////									+ tempFromDate + "' AND event_time <='" + tempToDate + "'")
////							.list();
//
////					//System.out.println("ActiveDirectoryGhraph bar chart "+"SELECT DISTINCT(ip_address),count(DISTINCT(ip_address)) FROM user_events_action WHERE event_time >='	"+ tempFromDate + "' AND event_time <='" + tempToDate + "' GROUP BY ip_address");
//					for (Object[] objects : list) {
//						// //System.out.println("List" + objects[0].toString());
//						count = count + Integer.parseInt(objects[0].toString());
//					}
//					JSONObject JSONSrcObj = new JSONObject();
//					JSONSrcObj.put("Date1", tempDate);
//					JSONSrcObj.put("Count", count);
//					topSrcIP.put(JSONSrcObj);
//				}
//			} else {
//				LocalDate tempThen = null;
//				try {
//					format = DateTimeFormatter.ofPattern("yyyy-MM-dd");
//					format1 = DateTimeFormatter.ofPattern("dd-MM");
////					//System.out.println("from date::: " + fromDate + " to date::: " + toDate);
//					now1 = LocalDate.parse(toDate, format);
//					then1 = LocalDate.parse(fromDate, format);
//					tempThen = LocalDate.parse(fromDate, format);
//				} catch (Exception e) {
//					e.printStackTrace();
//				}
//				int Dayecount = 0;
////				//System.out.println(
////						"ActiveDirectoryGhraph@@ From Date :: " + then1.isBefore(now1) + " TO Date :: " + tempThen);
//				while (then1.isBefore(now1)) {
//					Dayecount++;
//					int count = 0;
//					then1 = now1.minusDays(Dayecount);
//					String tempFromDate = tempThen.format(format) + " 00:01:00";
//					String tempToDate = then1.format(format) + " 23:59:59";
//					String tempDate = then1.format(format1);
//					// //System.out.println("mac "+"SELECT s.l_source_ip,COUNT(s.l_source_ip) FROM
//					// siem_events_merged_all s WHERE s.ip_address in('"+deviceIP+"') AND s.l_count
//					// >=3 AND s.l_param IN ('ICMP Flood','TCP Flood','Remote Access Login
//					// Failed','User Login Failure') AND s.r_time >= '"+tempFromDate+"' AND s.r_time
//					// <= '"+tempToDate+"' GROUP BY s.l_source_ip");
//					@SuppressWarnings("unchecked")
//					List<Object[]> list = getSession()
//							.createSQLQuery("SELECT COUNT(*),ip_address FROM user_events_action WHERE ip_address IN ('"
//									+ deviceIP + "') and event_time >='" + tempFromDate + "' AND event_time <='"
//									+ tempToDate + "' GROUP BY ip_address")
//							.list();
//					for (Object[] objects : list) {
//						// //System.out.println("List" + objects[0].toString());
//						count = count + Integer.parseInt(objects[0].toString());
//					}
//					JSONObject JSONSrcObj = new JSONObject();
//					JSONSrcObj.put("Date1", tempDate);
//					JSONSrcObj.put("Count", count);
//					topSrcIP.put(JSONSrcObj);
//					if (tempThen.equals(then1)) {
//						break;
//					}
//				}
//			}
//
//		} catch (Exception e) {
//			//System.out.println("Exception in ActiveDirectoryGhraph Dao method: " + e);
//			e.printStackTrace();
//		}
//
//		return topSrcIP;
//	}

	@Override
	public JSONArray ActiveDirectoryList(String fromDate, String toDate, String deviceIP) {
//		//System.out.println("ActiveDirectoryList@@ " + fromDate + " " + toDate + " " + deviceIP);
		JSONArray array1 = null;
		try {
			String nowDate = null;
			String afterDate = null;
			array1 = new JSONArray();
			deviceIP = deviceIP.replaceAll(",", "','");
			try {
				DateTimeFormatter format = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");

				LocalDateTime now = LocalDateTime.now();
				LocalDateTime then = now.minusDays(6);
				nowDate = now.format(format);
				afterDate = then.format(format);
//				//System.out.println(String.format("ActiveDirectoryList nowDate:  %s\nafterDate: %s", nowDate, afterDate));
			} catch (Exception e) {
				e.printStackTrace();
			}
			List<Object[]> list = null;
			if (fromDate.equalsIgnoreCase("All") && toDate.equalsIgnoreCase("All")) {
				list = getSession().createSQLQuery(
						"SELECT u.event_time,a.device_ip,a.device_type,u.host_name,u.source_ip,u.username_event_by,u.username_event_on,u.threat,u.msg FROM add_device a INNER JOIN user_events_action u ON a.device_ip=u.ip_address WHERE u.event_time >='"
								+ afterDate + "' AND u.event_time <='" + nowDate + "'")
						.list();
			} else {
				list = getSession().createSQLQuery(
						"SELECT u.event_time,a.device_ip,a.device_type,u.host_name,u.source_ip,u.username_event_by,u.username_event_on,u.threat,u.msg FROM add_device a INNER JOIN user_events_action u ON a.device_ip=u.ip_address WHERE u.ip_address IN ('"
								+ deviceIP + "') AND  u.event_time >='" + fromDate + "' AND u.event_time <='" + toDate
								+ "' ")
						.list();
			}

			for (Object[] objects : list) {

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
				jarray1.put(objects[8].toString());

				array1.put(jarray1);
			}

		} catch (Exception e) {
			// System.out.println("[Error] in ActiveDirectoryList " + e);
			e.printStackTrace();
		}
		return array1;
	}

	@Override
	public JSONArray getUser() {
		JSONArray array1 = new JSONArray();
		try {
//			 Criteria crit = createEntityCriteria();
			ProjectionList proList = Projections.projectionList();
			proList.add(Projections.property("l_value"), "l_value");
//			 crit.setProjection(Projections.distinct(proList));
			Criteria detailscriteria = getSession().createCriteria(siem_auth_events_merged_all.class)
					.setProjection(Projections.distinct(proList));

			@SuppressWarnings("unchecked")
			List<siem_auth_events_merged_all> data = detailscriteria
					.setResultTransformer(Transformers.aliasToBean(siem_auth_events_merged_all.class)).list();
			for (siem_auth_events_merged_all all : data) {

				array1.put(all.getL_value());

			}

		} catch (Exception e) {
			// System.out.println("Exception in getUser getCommandReportDao method: " + e);
			e.printStackTrace();
		}
		return array1;
	}

	@Override
	public JSONArray getDeviceip() {
		JSONArray array1 = new JSONArray();
		try {
			ProjectionList proList = Projections.projectionList();
			proList.add(Projections.property("device_ip"), "device_ip");
			Criteria detailscriteria = getSession().createCriteria(add_device.class)
					.setProjection(Projections.distinct(proList));
			// detailscriteria.add(Restrictions.eq("device_type", "DNS_server"));
			@SuppressWarnings("unchecked")
			List<add_device> data = detailscriteria.setResultTransformer(Transformers.aliasToBean(add_device.class))
					.list();
			for (add_device all : data) {

				array1.put(all.getDevice_ip());
			}

		} catch (Exception e) {
			// System.out.println("Exception in ApplicationUserController
			// getCommandReportDao method: " + e);
			e.printStackTrace();
		}
		return array1;
	}

	@Override
	public JSONArray UserEventReportList(String fromDate, String toDate, String userName, String deviceIP) {
		// //System.out.println("IP"+deviceIP);
		// //System.out.println("Policy"+severityName);

		JSONArray jarray = new JSONArray();
		JSONArray array1 = new JSONArray();
//		//System.out.println(
//				"Inside the UserEventReportList...!!!" + fromDate + " " + toDate + " " + userName + " " + deviceIP);

		try {
			String IP1[] = deviceIP.split(",");
			String userNamelist[] = userName.split(",");

			// String IP[] =DeviceIP.split(",");
			// //System.out.println("severitylist:" + severityName);
			// //System.out.println("Before Projection List ");
			Session s = getSession();

//			SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd hh:mm:ss");
//			Date parsedDate = dateFormat.parse(fromDate);
//			Timestamp from_date = new java.sql.Timestamp(parsedDate.getTime());
//			Date parsedDate1 = dateFormat.parse(toDate);
//			Timestamp to_date = new java.sql.Timestamp(parsedDate1.getTime());
			DateFormat df2 = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
			Date from_date = df2.parse(fromDate);

			Date to_date = df2.parse(toDate);
//			//System.out.println("c.setTime(to_date);" + to_date);
			// System.out.println("s =" + s);
			Criteria crit = getSession().createCriteria(siem_events_merged_all.class);
			crit = crit.setProjection(Projections.projectionList().add(Projections.property("r_time"))
					.add(Projections.property("ip_address")).add(Projections.property("l_severity"))
					.add(Projections.property("l_facility")).add(Projections.property("l_type"))
					.add(Projections.property("l_source_ip")).add(Projections.property("l_source_port"))
					.add(Projections.property("l_destination_ip")).add(Projections.property("l_destination_port"))
					.add(Projections.property("l_protocol")).add(Projections.property("l_datasource"))
					.add(Projections.property("l_param")).add(Projections.property("l_value"))
					.add(Projections.property("l_msg")).add(Projections.property("l_threat"))
					.add(Projections.property("l_count")).add(Projections.property("l_date"))
					.add(Projections.property("l_time")));
			crit.add(Restrictions.in("ip_address", IP1));
			crit.add(Restrictions.ge("r_time", from_date));
			crit.add(Restrictions.le("r_time", to_date));
			crit.add(Restrictions.in("l_value", userNamelist));

			@SuppressWarnings("unchecked")
			List<Object[]> lis = crit.list();

			for (Object[] objects : lis) {

				JSONArray jarray1 = null;
				jarray1 = new JSONArray();
				jarray1.put(objects[0].toString());
				jarray1.put(objects[1].toString());
				jarray1.put(objects[2].toString());
				jarray1.put(objects[3].toString());
				jarray1.put(objects[4].toString());
				jarray1.put(objects[5].toString());
				if (objects[6].toString().contains(",")) {
					jarray1.put("Multiple ports");
				} else {
					jarray1.put(objects[6].toString());
				}
				if (objects[7].toString().equalsIgnoreCase("NA")) {
					jarray1.put(objects[1]);
				} else {
					jarray1.put(objects[7]);
				}
				if (objects[8].toString().contains(",")) {
					jarray1.put("Multiple ports");
				} else {
					jarray1.put(objects[8].toString());
				}
				jarray1.put(objects[9].toString());
				jarray1.put(objects[10].toString());
				jarray1.put(objects[11].toString());
				jarray1.put(objects[12].toString());
				jarray1.put(objects[13].toString());
				jarray1.put(objects[14].toString());
				jarray1.put(objects[15].toString());
				jarray1.put(objects[16].toString());
				jarray1.put(objects[17].toString());

				jarray.put(jarray1);

			}

		} catch (Exception e) {
			// System.out.println("Exception in ApplicationUserController
			// getCommandReportDao method: " + e);
			e.printStackTrace();
		}
		return jarray;
	}

	@Override
	public JSONArray getUserEventOnEvent() {
		JSONArray array1 = new JSONArray();
		try {

			// Criteria crit = getSession().createCriteria(User_events_action.class);
			ProjectionList proList = Projections.projectionList();
			proList.add(Projections.property("username_event_on"), "username_event_on");
			Criteria detailscriteria = getSession().createCriteria(User_events_action.class)
					.setProjection(Projections.distinct(proList)).addOrder(Order.asc("username_event_on"));

			@SuppressWarnings("unchecked")
			List<User_events_action> data = detailscriteria
					.setResultTransformer(Transformers.aliasToBean(User_events_action.class)).list();
			for (User_events_action all : data) {

				array1.put(all.getUsername_event_on());
			}

		} catch (Exception e) {
			// System.out.println("Exception in ApplicationUserController
			// getCommandReportDao method: " + e);
			e.printStackTrace();
		}
		return array1;
	}

//	@Override
//	public JSONArray EventLogReport(String user_name, String event_name) {
//		JSONArray jarray = new JSONArray();
//		try {
//			Query queryparam = getSession().createSQLQuery(
//					"SELECT MAX(SR_NO) as SR_NO,username_event_on as username_event_on FROM User_events_action WHERE username_event_on='"
//							+ user_name + "' AND threat='" + event_name + "' GROUP BY username_event_on");
//////System.out.println("EventLogReport@@ "+"SELECT MAX(SR_NO) as SR_NO,username_event_on as username_event_on FROM User_events_action WHERE username_event_on='" + user_name	+ "' AND threat='" + event_name + "'");
//			@SuppressWarnings("unchecked")
//			List<Object[]> lisparam = queryparam.list();
//			int logData = 0;
//			for (Object[] sourceDrive : lisparam) {
//
//				logData = Integer.parseInt(sourceDrive[0].toString());
//			}
//			Query query = null;
//			// //System.out.println("logData @@ " + logData);
//
//			String DBType = environment.getRequiredProperty("jdbc.url");
//			if (DBType.contains("mysql")) {
////				//System.out.println("Inside MYSQL "+"SELECT event_time,ip_address,username_event_on,source_ip,threat,msg FROM user_events_action WHERE SR_NO='"+ logData + "'");
//
//				query = getSession().createSQLQuery(
//						"SELECT event_time,ip_address,username_event_on,source_ip,threat,msg FROM user_events_action WHERE SR_NO='"
//								+ logData + "'");
//
//			} else {
////				//System.out.println("Inside SQL "+"SELECT event_time,ip_address,username_event_on,source_ip,threat,msg FROM user_events_action WHERE SR_NO='"+ logData + "'");
//				query = getSession().createSQLQuery(
//						"SELECT event_time,ip_address,username_event_on,source_ip,threat,msg FROM user_events_action WHERE SR_NO='"
//								+ logData + "'");
//
//			}
//
//			List<Object[]> lis = query.list();
//			for (Object[] objects : lis) {
//
//				JSONArray jarray1 = null;
//				jarray1 = new JSONArray();
//				jarray1.put(objects[0].toString());
//				jarray1.put(objects[1].toString());
//				jarray1.put(objects[2].toString());
//				jarray1.put(objects[3].toString());
//				jarray1.put(objects[4].toString());
//				jarray1.put(objects[5].toString());
//				jarray.put(jarray1);
//
//			}
//
//		} catch (Exception e) {
//			//System.out.println("ERROR in EventLogReport@@ " + e);
//			e.printStackTrace();
//		}
//		return jarray;
//
//	}

//	@Override
//	public JSONArray getEventForUser(String user_name) {
//		JSONArray jarray = new JSONArray();
//		try {
//
//			Query query = null;
//
//			String DBType = environment.getRequiredProperty("jdbc.url");
//			if (DBType.contains("mysql")) {
//
//				query = getSession().createSQLQuery(
//						"SELECT DISTINCT(threat),ip_address FROM user_events_action WHERE username_event_on='"
//								+ user_name + "'");
//
//			} else {
//				query = getSession().createSQLQuery(
//						"SELECT DISTINCT(threat),ip_address FROM user_events_action WHERE username_event_on='"
//								+ user_name + "'");
//
//			}
//
//			List<Object[]> lis = query.list();
//			for (Object[] objects : lis) {
//
//				JSONArray jarray1 = null;
//				jarray1 = new JSONArray();
//				jarray1.put(objects[0].toString());
//				jarray.put(jarray1);
//
//			}
//
//		} catch (Exception e) {
//			//System.out.println("ERROR in getUserNameforEvent@@ " + e);
//			e.printStackTrace();
//		}
//		return jarray;
//
//	}
//
	@Override
	public JSONArray getIpEvents() {
		JSONArray array1 = new JSONArray();
		try {
			// Criteria crit = createEntityCriteria();
			ProjectionList proList = Projections.projectionList();
			proList.add(Projections.property("ip_address"), "ip_address");
			// crit.setProjection(Projections.distinct(proList));
			Criteria detailscriteria = getSession().createCriteria(siem_events_merged_all.class)
					.setProjection(Projections.distinct(proList));

			@SuppressWarnings("unchecked")
			List<siem_events_merged_all> data = detailscriteria
					.setResultTransformer(Transformers.aliasToBean(siem_events_merged_all.class)).list();
			for (siem_events_merged_all all : data) {

				array1.put(all.getIp_address());
			}

		} catch (Exception e) {
			// System.out.println("Exception in ApplicationUserController getIpEvents
			// method: " + e);
			e.printStackTrace();
		}
		return array1;
	}

	@Override
	public JSONArray EvetsAlllisting(String fromDate, String toDate, String UserName, String DeviceIP) {
		// //System.out.println("IP"+deviceIP);
		// //System.out.println("Policy"+severityName);

		JSONArray jarray = new JSONArray();
		JSONArray array1 = new JSONArray();

		try {
			String IP1[] = DeviceIP.split(",");
			String userNamelist[] = UserName.split(",");

			Session s = getSession();

			DateFormat df2 = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
			Date from_date = df2.parse(fromDate);

			Date to_date = df2.parse(toDate);

			// System.out.println("s =" + s);
			Criteria crit = getSession().createCriteria(siem_events_merged_all.class);
			crit = crit.setProjection(Projections.projectionList().add(Projections.property("r_time"))
					.add(Projections.property("ip_address")).add(Projections.property("l_severity"))
					.add(Projections.property("l_facility")).add(Projections.property("l_type"))
					.add(Projections.property("l_source_ip")).add(Projections.property("l_source_port"))
					.add(Projections.property("l_destination_ip")).add(Projections.property("l_destination_port"))
					.add(Projections.property("l_protocol")).add(Projections.property("l_datasource"))
					.add(Projections.property("l_param")).add(Projections.property("l_value"))
					.add(Projections.property("l_msg")).add(Projections.property("l_threat"))
					.add(Projections.property("l_count")).add(Projections.property("l_date"))
					.add(Projections.property("l_time")).add(Projections.property("sr_no")));
			crit.add(Restrictions.in("ip_address", IP1));
			crit.add(Restrictions.ge("r_time", from_date));
			crit.add(Restrictions.le("r_time", to_date));
			crit.add(Restrictions.in("l_value", userNamelist));
			int smcount = 0;

			@SuppressWarnings("unchecked")
			List<Object[]> lis = crit.list();

			for (Object[] objects : lis) {

				List<Object[]> list1 = null;

				list1 = getSession().createSQLQuery(
						"SELECT alert_name,smart_action_name,user_name,approve_time From siem_soar_action_approoved where alert_id="
								+ objects[18].toString() + " ")
						.list();

				if (list1.isEmpty()) {

					JSONArray jarray1 = null;
					jarray1 = new JSONArray();
					jarray1.put("  ");
					jarray1.put(objects[0].toString());
					jarray1.put(objects[1].toString());
					jarray1.put(objects[2].toString());
					jarray1.put(objects[3].toString());
					jarray1.put(objects[4].toString());
					jarray1.put(objects[5].toString());
					if (objects[6].toString().contains(",")) {
						jarray1.put("Multiple ports");
					} else {
						jarray1.put(objects[6].toString());
					}
					if (objects[7].toString().equalsIgnoreCase("NA")) {
						jarray1.put(objects[1]);
					} else {
						jarray1.put(objects[7]);
					}
					if (objects[8].toString().contains(",")) {
						jarray1.put("Multiple ports");
					} else {
						jarray1.put(objects[8].toString());
					}
					jarray1.put(objects[9].toString());
					jarray1.put(objects[10].toString());
					jarray1.put(objects[11].toString());
					jarray1.put(objects[12].toString());
					jarray1.put(objects[13].toString());
					jarray1.put(objects[14].toString());
					jarray1.put(objects[15].toString());
					jarray1.put(objects[16].toString());
					jarray1.put(objects[17].toString());
					jarray1.put(smcount);

					jarray.put(jarray1);

				} else {

					for (Object[] objects1 : list1) {

						smcount = smcount + 1;

					}

					JSONArray jarray1 = null;
					jarray1 = new JSONArray();
					jarray1.put(
							"<a href='#' data-toggle='modal' data-target='#actionTakenModel'onclick='actionTakenDetails("
									+ objects[18].toString() + ")'>+</a>");
					jarray1.put(objects[0].toString());
					jarray1.put(objects[1].toString());
					jarray1.put(objects[2].toString());
					jarray1.put(objects[3].toString());
					jarray1.put(objects[4].toString());
					jarray1.put(objects[5].toString());
					if (objects[6].toString().contains(",")) {
						jarray1.put("Multiple ports");
					} else {
						jarray1.put(objects[6].toString());
					}
					if (objects[7].toString().equalsIgnoreCase("NA")) {
						jarray1.put(objects[1]);
					} else {
						jarray1.put(objects[7]);
					}
					if (objects[8].toString().contains(",")) {
						jarray1.put("Multiple ports");
					} else {
						jarray1.put(objects[8].toString());
					}
					jarray1.put(objects[9].toString());
					jarray1.put(objects[10].toString());
					jarray1.put(objects[11].toString());
					jarray1.put(objects[12].toString());
					jarray1.put(objects[13].toString());
					jarray1.put(objects[14].toString());
					jarray1.put(objects[15].toString());
					jarray1.put(objects[16].toString());
					jarray1.put(objects[17].toString());
					jarray1.put(smcount);

					jarray.put(jarray1);

				}

			}
			// System.out.println("listing on filter events mergreddd all ::::: " + jarray);

		} catch (Exception e) {
			// System.out.println("Exception in ApplicationUserController
			// getCommandReportDao method: " + e);
			e.printStackTrace();
		}
		return jarray;
	}

	@Override
	public JSONArray EvetsAssignlisting(String ip) {
		// //System.out.println("IP"+deviceIP);
		// //System.out.println("Policy"+severityName);

		JSONArray jarray = new JSONArray();
		JSONArray array1 = new JSONArray();

		try {

			List<Object[]> list = null;

			list = getSession().createSQLQuery(
					"SELECT alert_name,smart_action_name,user_name,approve_time From siem_soar_action_approoved where alert_id="
							+ ip + " ")
					.list();

			for (Object[] objects : list) {

				JSONArray jarray1 = null;
				jarray1 = new JSONArray();
				jarray1.put(objects[0].toString());
				jarray1.put(objects[3].toString());
				jarray1.put(objects[1].toString());
				jarray1.put(objects[2].toString());

				array1.put(jarray1);

			}
		} catch (Exception e) {
			// System.out.println("Exception in ApplicationUserController EvetsAssignlisting
			// method: " + e);
			e.printStackTrace();
		}
		return array1;
	}

	@Override
	public JSONArray getDeviceIp1() {
		JSONArray array1 = new JSONArray();
		try {
			ProjectionList proList = Projections.projectionList();
			proList.add(Projections.property("ip_address"), "ip_address");
			Criteria detailscriteria = getSession().createCriteria(siem_events_merged_all.class)
					.setProjection(Projections.distinct(proList));

			@SuppressWarnings("unchecked")
			List<siem_events_merged_all> data = detailscriteria
					.setResultTransformer(Transformers.aliasToBean(siem_events_merged_all.class)).list();
			for (siem_events_merged_all all : data) {

				array1.put(all.getIp_address());
			}

		} catch (Exception e) {
			// System.out.println("Exception in getDeviceIp1 method: " + e);
			e.printStackTrace();
		}
		return array1;

	}

	@Override
	public JSONArray getUser1() {
		JSONArray array1 = new JSONArray();
		try {

			ProjectionList proList = Projections.projectionList();
			proList.add(Projections.property("l_value"), "l_value");

			Criteria detailscriteria = getSession().createCriteria(siem_events_merged_all.class)
					.setProjection(Projections.distinct(proList));

			@SuppressWarnings("unchecked")
			List<siem_events_merged_all> data = detailscriteria
					.setResultTransformer(Transformers.aliasToBean(siem_events_merged_all.class)).list();
			for (siem_events_merged_all all : data) {

				array1.put(all.getL_value());

			}

		} catch (Exception e) {
			// System.out.println("Exception in getUser getCommandReportDao method: " + e);
			e.printStackTrace();
		}
		return array1;

	}

	@Override
	public JSONArray Showallip() {

		// TODO Auto-generated method stub

		JSONArray array = null;

		List<Object[]> lis1 = new ArrayList<>();
		try {

			Session s = getSession();

			array = new JSONArray();

			List<Object[]> list = null;

			list = getSession().createSQLQuery("SELECT DISTINCT(ip_address) FROM siem_events_merged_all").list();

			// System.out.println("list:" + list);

			for (int i = 0; i < list.size(); i++) {
				JSONArray array1 = new JSONArray();
				array1.put(list.get(i));
				array.put(array1);
			}

		} catch (Exception e) {
			// System.out.println("Exception in the Showallip DaoImpl method: " + e);
			e.printStackTrace();
		}
		// System.out.println("jsonarray Showallip daoimpl" + array);
		return array;

	}

	@Override
	public JSONArray geteventsoccuredcount(String fromDate, String toDate, String device_ip) {
		// TODO Auto-generated method stub

		String sqlQuery = "";

		JSONArray array = null;

		try {
			//
			Session s = getSession();
			array = new JSONArray();
			List<Object[]> list = null;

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

			list = getSession().createSQLQuery("Select COUNT(*) From device_all_syslogs where r_time >'" + fromDate
					+ "' and r_time < '" + toDate + "' AND  ip_address  IN( " + sqlQuery + "   )  ").list();

			for (int i = 0; i < list.size(); i++) {
				JSONArray array1 = new JSONArray();
				array1.put(list.get(i));
				array.put(array1);
			}

		} catch (Exception e) {
			// System.out.println("Exception in geteventsoccuredcount DaoImpl method: " +
			// e);
			e.printStackTrace();
		}
		// System.out.println("jsonarray from geteventsoccuredcount" + array);
		return array;

	}

//	@Override
//	public JSONArray SharefileListing777(String lastsevendays) {
//		
//		
//
//
//		//System.out.println("inside ShareFileList..." + fromDate + " " + toDate);
//		JSONArray array = null;
//		try {
//			String nowDate = null;
//			String afterDate = null;
//			array = new JSONArray();
//			
//
//			try {
//				DateTimeFormatter format = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");
//
//				LocalDateTime now = LocalDateTime.now();
//				LocalDateTime then = now.minusDays(6);
//				nowDate = now.format(format);
//				afterDate = then.format(format);
//				//System.out.println(String.format("Now:  %s\nThen: %s", nowDate, afterDate));
//			} catch (Exception e) {
//				e.printStackTrace();
//			}
//
//			List<Object[]> list = null;
//			String DBType = environment.getRequiredProperty("jdbc.url");
//			if (lastsevendays.isEmpty() || lastsevendays.equalsIgnoreCase("null") || lastsevendays == null
//					|| lastsevendays.equalsIgnoreCase(" ")) {
//
//			} else {
//			
//				if (lastsevendays.equalsIgnoreCase("Last 7 Days")) {
//					if (DBType.contains("mysql")) {
//				list = getSession().createSQLQuery(
//						"select r_time as y0_,ip_address as y1_,l_severity as y2_,l_source_ip as y3_,l_source_port as y4_,l_destination_ip as y5_,l_destination_port as y6_,l_protocol as y7_,l_datasource as y8_,l_param as y9_,l_value as y10_,l_msg as y11_  from siem_events_merged_all where l_threat='Network file access' AND r_time > now() - INTERVAL 7 DAY ")
//						.list();
//					}else {
//						list = getSession().createSQLQuery(
//								"select r_time as y0_,ip_address as y1_,l_severity as y2_,l_source_ip as y3_,l_source_port as y4_,l_destination_ip as y5_,l_destination_port as y6_,l_protocol as y7_,l_datasource as y8_,l_param as y9_,l_value as y10_,l_msg as y11_  from siem_events_merged_all where l_threat='Network file access' AND r_time between dateadd(DAY, -7, getdate()) and getdate() ")
//								.list();
//					}
//			} 
//	}
//			
//			for (Object[] objects : list) {
//
//				JSONArray array1 = new JSONArray();
//				array1.put(objects[0].toString());
//				array1.put(objects[1].toString());
//				array1.put(objects[2].toString());
//				array1.put(objects[3].toString());
//				array1.put(objects[4].toString());
//				array1.put(objects[5].toString());
//				array1.put(objects[6].toString());
//				array1.put(objects[7].toString());
//				array1.put(objects[8].toString());
//				array1.put(objects[9].toString());
//				array1.put(objects[10].toString());
//				array1.put(objects[11].toString());
//
//				array.put(array1);
//
//			}
//
//		} catch (Exception e) {
//			//System.out.println("[ERROR] Get maliciousNetworkListing :: " + e);
//			e.printStackTrace();
//		}
//		return array;
//
//	
//		
//	}

//	@Override
//	public JSONArray NetworkfileshareChart777(String lastsevendays) {
//		
//
//		//System.out.println("inside NetworkFileShareChart@@");
//
//		JSONArray topSrcIP = new JSONArray();
//		try {
//			
//			String nowDate = null;
//			String afterDate = null;
//			try {
//				DateTimeFormatter format = DateTimeFormatter.ofPattern("yyyy-MM-dd");
//
//				LocalDateTime now = LocalDateTime.now();
//				LocalDateTime then = now.minusDays(6);
//				nowDate = now.format(format);
//				afterDate = then.format(format);
//				//System.out.println(String.format("Now:  %s\nThen: %s", nowDate, afterDate));
//			} catch (Exception e) {
//				e.printStackTrace();
//			}
//			String DBType = environment.getRequiredProperty("jdbc.url");
//			if (lastsevendays.isEmpty() || lastsevendays.equalsIgnoreCase("null") || lastsevendays == null
//					|| lastsevendays.equalsIgnoreCase(" ")) {
//
//			} 
//			else {
//				
//			if (lastsevendays.equalsIgnoreCase("Last 7 Days"))  {
//				if (DBType.contains("mysql")) {
//				@SuppressWarnings("unchecked")
//				List<Object[]> list = getSession().createSQLQuery(
//						"SELECT  ip_address,COUNT(ip_address) FROM  siem_events_merged_all  WHERE l_threat='Network file access' AND r_time > now() - INTERVAL 7 DAY GROUP BY ip_address")
//						.list();
//				for (Object[] objects : list) {
//					//System.out.println("List" + objects[0].toString());
//					JSONObject JSONSrcObj = new JSONObject();
//					JSONSrcObj.put("y", objects[1].toString());
//					JSONSrcObj.put("name", objects[0].toString());
//					topSrcIP.put(JSONSrcObj);
//				}
//			} 
//				else {
//					@SuppressWarnings("unchecked")
//					List<Object[]> list = getSession().createSQLQuery(
//							"SELECT  ip_address,COUNT(ip_address) FROM  siem_events_merged_all  WHERE l_threat='Network file access' AND r_time between dateadd(DAY, -7, getdate()) and getdate()  GROUP BY ip_address")
//							.list();
//					for (Object[] objects : list) {
//						//System.out.println("List" + objects[0].toString());
//						JSONObject JSONSrcObj = new JSONObject();
//						JSONSrcObj.put("y", objects[1].toString());
//						JSONSrcObj.put("name", objects[0].toString());
//						topSrcIP.put(JSONSrcObj);
//					}
//				}
//		}
//	}			
//} catch (Exception e) {
//			//System.out.println("Exception in MaliciousNetworkChart Dao method: " + e);
//			e.printStackTrace();
//		}
//		JSONObject final_jobj = new JSONObject();
//
//		final_jobj.put("srcip", topSrcIP);
//		JSONArray final_jarray = new JSONArray();
//		final_jarray.put(final_jobj);
//		return final_jarray;
//
//	
//		
//	}

//	@Override
//	public JSONArray NetworkSharefileTypechart777(String lastsevendays) {
//
//		//System.out.println("NetworkShareFileTypeChart " + fromDate + " " + toDate);
//		JSONArray topSrcIP = new JSONArray();
//		try {
//			
//			String nowDate = null;
//			String afterDate = null;
//			try {
//				DateTimeFormatter format = DateTimeFormatter.ofPattern("yyyy-MM-dd");
//
//				LocalDateTime now = LocalDateTime.now();
//				LocalDateTime then = now.minusDays(6);
//				nowDate = now.format(format);
//				afterDate = then.format(format);
//				//System.out.println(String.format("Now:  %s\nThen: %s", nowDate, afterDate));
//			} catch (Exception e) {
//				e.printStackTrace();
//			}
//			String DBType = environment.getRequiredProperty("jdbc.url");
//			if (lastsevendays.isEmpty() || lastsevendays.equalsIgnoreCase("null") || lastsevendays == null
//					|| lastsevendays.equalsIgnoreCase(" ")) {
//
//			}
//			else {
//			if (lastsevendays.equalsIgnoreCase("Last 7 Days")){
//				if (DBType.contains("mysql")) {
//
//				@SuppressWarnings("unchecked")
//				List<Object[]> list = getSession().createSQLQuery(
//						"SELECT  l_type,COUNT(l_type) FROM  siem_events_merged_all  WHERE l_threat='Network file access' AND l_type!='NA' AND r_time > now() - INTERVAL 7 DAY  GROUP BY l_type")
//						.list();
//				for (Object[] objects : list) {
//					//System.out.println("List" + objects[0].toString());
//					JSONObject JSONSrcObj = new JSONObject();
//					JSONSrcObj.put("y", objects[1].toString());
//					JSONSrcObj.put("name", objects[0].toString());
//					topSrcIP.put(JSONSrcObj);
//				}
//			  }
//				else {
//
//
//					@SuppressWarnings("unchecked")
//					List<Object[]> list = getSession().createSQLQuery(
//							"SELECT  l_type,COUNT(l_type) FROM  siem_events_merged_all  WHERE l_threat='Network file access' AND l_type!='NA'  AND r_time between dateadd(DAY, -7, getdate()) and getdate() GROUP BY l_type")
//							.list();
//					for (Object[] objects : list) {
//						//System.out.println("List" + objects[0].toString());
//						JSONObject JSONSrcObj = new JSONObject();
//						JSONSrcObj.put("y", objects[1].toString());
//						JSONSrcObj.put("name", objects[0].toString());
//						topSrcIP.put(JSONSrcObj);
//					}
//				  
//				}
//			}
//		}
//} catch (Exception e) {
//			//System.out.println("Exception in MaliciousNetworkChart Dao method: " + e);
//			e.printStackTrace();
//		}
//		JSONObject final_jobj = new JSONObject();
//
//		final_jobj.put("srcip", topSrcIP);
//		JSONArray final_jarray = new JSONArray();
//		final_jarray.put(final_jobj);
//		return final_jarray;
//
//	
//	}

	@Override
	public String getBranch_createuser() {
		JSONArray jsonArray = new JSONArray();
		String output = "";

		try {
			ProjectionList proList = Projections.projectionList();
			proList.add(Projections.property("BRANCH_NAME"), "BRANCH_NAME");

			Criteria detailscriteria = getSession().createCriteria(add_brances.class)
					.setProjection(Projections.distinct(proList));

			@SuppressWarnings("unchecked")
			List<add_brances> data = detailscriteria.setResultTransformer(Transformers.aliasToBean(add_brances.class))
					.list();
			for (add_brances branch : data) {
				// Debug print to check if branch names are being fetched correctly
				System.out.println("Branch Name: " + branch.getBRANCH_NAME());

				// Ensure proper escaping for HTML attribute value
				output += "<option value=\"" + branch.getBRANCH_NAME() + "\">" + branch.getBRANCH_NAME() + "</option>";
			}

		} catch (Exception e) {
			e.printStackTrace();
		}
		return output;
	}
//	public JSONArray getBranch_createuser() {
//
//		JSONArray array1 = new JSONArray();
//		try {
//			
//			ProjectionList proList = Projections.projectionList();
//			proList.add(Projections.property("BRANCH_NAME"), "BRANCH_NAME");
//			
//			Criteria detailscriteria = getSession().createCriteria(add_brances.class)
//					.setProjection(Projections.distinct(proList));
//
//			@SuppressWarnings("unchecked")
//			List<add_brances> data = detailscriteria.setResultTransformer(Transformers.aliasToBean(add_brances.class))
//					.list();
//			for (add_brances all : data) {
//
//				array1.put(all.getBRANCH_NAME());
//			}
//
//		} catch (Exception e) {
//			//System.out.println("Exception in ApplicationUserController getCommandReportDao method: " + e);
//			e.printStackTrace();
//		}
//		return array1;
//	
//	}

	@Override
	public JSONArray getBranchinNode() {

		JSONArray array1 = new JSONArray();
		try {

			ProjectionList proList = Projections.projectionList();
			proList.add(Projections.property("BRANCH_NAME"), "BRANCH_NAME");
			Criteria detailscriteria = getSession().createCriteria(add_brances.class)
					.setProjection(Projections.distinct(proList));
			@SuppressWarnings("unchecked")
			List<add_brances> data = detailscriteria.setResultTransformer(Transformers.aliasToBean(add_brances.class))
					.list();
			for (add_brances all : data) {

				array1.put(all.getBRANCH_NAME());
			}

		} catch (Exception e) {
			// System.out.println("Exception in ApplicationUserController
			// getCommandReportDao method: " + e);
			e.printStackTrace();
		}
		System.out.println("getBranchinNode in ApplicationUserController :" + array1);
		return array1;
	}

	@Override
	public JSONArray misreportList(String fromDate, String toDate, String branchName, String deviceIP) {
		// TODO Auto-generated method stub
		return null;
	}

	@Override
	public JSONArray ActiveDirectoryGhraph(String fromDate, String toDate, String deviceIP) {
		// TODO Auto-generated method stub
		return null;
	}

	@Override
	public JSONArray EventLogReport(String user_name, String event_name) {
		// TODO Auto-generated method stub
		return null;
	}

	@Override
	public JSONArray getEventForUser(String user_name) {
		// TODO Auto-generated method stub
		return null;
	}

	@Override
	public JSONArray SharefileListing777(String lastsevendays) {
		// TODO Auto-generated method stub
		return null;
	}

	@Override
	public JSONArray NetworkfileshareChart777(String lastsevendays) {
		// TODO Auto-generated method stub
		return null;
	}

	@Override
	public JSONArray NetworkSharefileTypechart777(String lastsevendays) {
		// TODO Auto-generated method stub
		return null;
	}

	@Override
	public JSONArray areachart(String parameter) {
		// TODO Auto-generated method stub
		return null;
	}

}
