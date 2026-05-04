package velox.co.in.siem.dao;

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
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Arrays;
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
import org.hibernate.Query;
import org.hibernate.Session;
import java.util.StringTokenizer;

import velox.co.in.siem.model.ActionEvent;
import velox.co.in.siem.model.ActionMapping;
import velox.co.in.siem.model.AdIntegration;
import velox.co.in.siem.model.AddRuleEvent;
import velox.co.in.siem.model.Geo_Search_result;
import velox.co.in.siem.model.GroupNamesMaster;
import velox.co.in.siem.model.L_level;
import velox.co.in.siem.model.License_Pj;
import velox.co.in.siem.model.ManageUserScope;
import velox.co.in.siem.model.PlaybookData;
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
import velox.co.in.siem.model.seim_playbook_detail;
import velox.co.in.siem.model.seim_playbook_master;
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
import velox.co.in.siem.model.allEvent_search_query_save;
import velox.co.in.siem.model.SIEMHostConnector;
import velox.co.in.siem.model.SIEM_connector_syslog;
import velox.co.in.siem.model.SMS_CONFIG;
import velox.co.in.siem.model.Siem_Api_integration_detail;
import velox.co.in.siem.model.TpAppIntegration;
import velox.co.in.siem.model.SIEM_connector_api;
import velox.co.in.siem.model.siem_log_sources_SysLog;
import velox.co.in.siem.model.siem_playbook_task_assign;
import velox.co.in.siem.model.SIEMwidgetsChart;
import velox.co.in.siem.model.SIEMwidgetsChartDetail;

import org.hibernate.criterion.Projections;
import org.hibernate.criterion.MatchMode;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Projection;
import org.hibernate.criterion.ProjectionList;
import org.hibernate.criterion.Restrictions;
import org.hibernate.event.spi.SaveOrUpdateEvent;
import org.hibernate.loader.custom.Return;
import org.hibernate.transform.Transformers;
import org.json.JSONArray;
import org.json.simple.JSONObject;

import velox.co.in.siem.model.siem_custom_event_filter_Details;
import velox.co.in.siem.model.siem_custom_event_filter_group;
import velox.co.in.siem.model.siem_custom_event_filter_master;

@Repository("admin_dao")
@Transactional
public class AdminDaoImpl extends AbstractDao<Integer, login_scanplus> implements AdminDao {

	@Autowired
	SessionFactory sessionFactory;

	@Autowired
	Environment environment;

	@Override
	public String SaveUser(String loginUsername, String username, String encPass, String cpassword, String type,
			String firstname, String lastname, String email, String contact, String customerName, String lockStatus,
			int logiAttempt, String parameter, String userrights, String BranchName, String rght_click, String p1) {
		// //System.out.println("User type is :- " + type);
		// //System.out.println("user right is :- " + userrights);
		// //System.out.println("User right click is :- " + rght_click);
		// //System.out.println("contact :- " + contact);
		login_scanplus saveLogin = null;
		saveLogin = new login_scanplus();
		String result = null;

		try {
			Criteria crit = createEntityCriteria();
			ProjectionList proList = Projections.projectionList();
			proList.add(Projections.property("username"), "username");
			crit.setProjection(Projections.distinct(proList));
			crit.add(Restrictions.eq("username", username));

			login_scanplus dataList = (login_scanplus) crit
					.setResultTransformer(Transformers.aliasToBean(login_scanplus.class)).uniqueResult();
			// //System.out.println("dataList values: " + dataList);

			int srno = 0;
			if (dataList != null) {

				// //System.out.println("Inside user if");
				result = "duplicate";
			}

			else {

				// //System.out.println("Inside user else" + "********Customer name====" +
				// username);

				// saveLogin.setSr_no(3);
				saveLogin.setUsername(username);
				saveLogin.setBranch_name(BranchName);
				saveLogin.setPass(encPass);
				saveLogin.setPass1(encPass);
				saveLogin.setType(type);
				saveLogin.setFirst_name(firstname);
				saveLogin.setLast_name(lastname);
				saveLogin.setEmail_id(email);
				saveLogin.setContact_no(contact);
				saveLogin.setLOCK_STATUS("false");
				saveLogin.setLOGIN_ATTEMPT(0);
				saveLogin.setCUSTOMER_NAME("NA");
				saveLogin.setParameter(parameter);

				// //System.out.println("SaveLogin values: " + saveLogin);

				try {
					getSession().persist(saveLogin);
					// result = "success";
				} catch (Exception e) {
					System.out.println("Exception in save login=" + e);
					e.printStackTrace();
				}

				Timestamp timestamp = new Timestamp(System.currentTimeMillis());
				// new SimpleDateFormat("yyyy-MM-dd.H:mm:ss").format(timestamp);
				ArrayList row = new ArrayList<>();
				siem_audit_login_user saveLoginaudit = null;
				saveLoginaudit = new siem_audit_login_user();
				row.add(saveLogin);
				if (row.size() > 0) {

					saveLoginaudit.setUSERNAME(loginUsername);
					saveLoginaudit.setACTION("Create User");
					saveLoginaudit.setACTIVITY("New User '" + username + "' Created.");
					saveLoginaudit.setCDATE(timestamp);
					getSession().persist(saveLoginaudit);
					result = "success";
				} else {

					saveLoginaudit.setUSERNAME(loginUsername);
					saveLoginaudit.setACTION("Create User");
					saveLoginaudit.setACTIVITY(" Failed to Create New User '" + username + "'.");
					saveLoginaudit.setCDATE(timestamp);
					getSession().persist(saveLoginaudit);
					result = "error";
					// out.print("error");
				}
				// //System.out.println("SaveLogin valuesUset first name: " + firstname);
				User saveLoginuser = null;
				saveLoginuser = new User();
				saveLoginuser.setSsoId(username);
				saveLoginuser.setFirstName(firstname);
				saveLoginuser.setLastName(lastname);
				saveLoginuser.setEmail(email);
				saveLoginuser.setPassword(p1);

				// //System.out.println("SaveLogin valuesUset: " + saveLoginuser);

				try {
					getSession().persist(saveLoginuser);
					// result = "success";
				} catch (Exception e) {
					System.out.println("Exception in save login=" + e);
					e.printStackTrace();
				}

				try {
					ManageUserScope manageuserscope = null;
					manageuserscope = new ManageUserScope();

					manageuserscope.setUsername(username);
					manageuserscope.setAdmin(userrights);
					manageuserscope.setDashboard(rght_click);

					getSession().save(manageuserscope);
				} catch (Exception e) {
					System.err.println("Exception" + e);
				}

			}
		} catch (Exception e) {
			System.out.println("Exception in save login=" + e);
			e.printStackTrace();
		}

		return result;
	}

	@Override
	public JSONArray viewUserList() {
		List<login_scanplus> finalList = new ArrayList();
		JSONArray jarray = new JSONArray();
		JSONArray array1 = new JSONArray();
		// //System.out.println("Inside the getthreatdetails...!!!");

		try {
			// //System.out.println("Before Projection List ");
			Session s = getSession();

			// System.out.println("s =" + s);
			Criteria crit = getSession().createCriteria(login_scanplus.class);
			crit = crit.setProjection(Projections.projectionList().add(Projections.property("username"))
					.add(Projections.property("type")).add(Projections.property("contact_no"))
					.add(Projections.property("email_id")).add(Projections.property("first_name"))
					.add(Projections.property("last_name")).add(Projections.property("sr_no")));

			@SuppressWarnings("unchecked")
			List<Object[]> lis = crit.list();

			for (Object[] objects : lis) {
				login_scanplus dataSet = new login_scanplus();
				JSONArray jarray1 = null;
				jarray1 = new JSONArray();

				jarray1.put(objects[0] != null ? objects[0].toString() : "");
				jarray1.put(objects[1] != null ? objects[1].toString() : "");
				jarray1.put(objects[2] != null ? objects[2].toString() : "");
				jarray1.put(objects[3] != null ? objects[3].toString() : "");
				jarray1.put(objects[4] != null ? objects[4].toString() : "");
				jarray1.put(objects[5] != null ? objects[5].toString() : "");
				jarray1.put(
						"<button class='btn btn-danger' data-toggle='modal' data-target='#modelCompany' onclick='deleteUser(\""
								+ (objects[0] != null ? objects[0].toString() : "") + "_"
								+ (objects[6] != null ? objects[6].toString() : "")
								+ "\")'><span class='mdi mdi-delete'></span></button>");
				jarray1.put(
						"<button class='btn btn-info' data-toggle='modal' data-target='#editUser' onclick='editUserDetails(\""
								+ (objects[0] != null ? objects[0].toString() : "") + "_"
								+ (objects[2] != null ? objects[2].toString() : "") + "_"
								+ (objects[3] != null ? objects[3].toString() : "") + "_"
								+ (objects[4] != null ? objects[4].toString() : "") + "_"
								+ (objects[5] != null ? objects[5].toString() : "")
								+ "\")'><i class='mdi mdi-table-edit'></button>");
				jarray1.put(
						"<button class='btn btn-success' data-toggle='modal' data-target='#resetPasswordUser' onclick='resetPasswordUserDetails(\""
								+ (objects[0] != null ? objects[0].toString() : "")
								+ "\")'><i class='mdi mdi-lock-reset'></i></button>");
				jarray1.put(
						"<button class='btn btn-default' data-toggle='modal' data-target='#Manage-Application' onclick='manageuserdetails(\""
								+ (objects[0] != null ? objects[0].toString() : "")
								+ "\")'><i class='mdi mdi-account'></i></button>");

				jarray.put(jarray1);

				// System.out.println(jarray);
				// finalList.add(dataSet);
			}

		} catch (Exception e) {
			// //System.out.println("Exception in ApplicationUserController
			// getCommandReportDao method: " + e);
			e.printStackTrace();
		}
		// //System.out.println("jsonarray"+finalList);
		return jarray;
	}

	@Override
	public String DeleteUser(String srno, String username) {
		System.out.println("Inn delete method");
		Query q = getSession().createQuery("Delete from login_scanplus where SR_NO=:srno and USERNAME=:username");
		q.setParameter("srno", srno);
		q.setParameter("username", username);

		Query q2 = getSession().createQuery("Delete from ManageUserScope where USERNAME=:username");
		q2.setParameter("username", username);
		int i2 = q2.executeUpdate();

		int i = q.executeUpdate();
		Query q1 = getSession().createQuery("Delete from User where SSO_ID=:username");
		q1.setParameter("username", username);

		int i1 = q1.executeUpdate();
		return "success";
	}

	public String resetPasswordApplicationUser(String usernameUser, String encPass, String p1) {
		String result = null;
		try {

			JSONArray jsarray = null;
			Query q = getSession()
					.createQuery("Update login_scanplus set PASS=:PASS,PASS1=:PASS1 where USERNAME=:uname");
			q.setParameter("PASS", encPass);

			q.setParameter("PASS1", encPass);
			q.setParameter("uname", usernameUser);

			int i = q.executeUpdate();
			Query q1 = getSession()
					.createSQLQuery("Update APP_USER set PASSWORD='" + p1 + "'where SSO_ID='" + usernameUser + "'");
			// q1.setParameter("password", p1);

			// q1.setParameter("uname", usernameUser);

			int i1 = q1.executeUpdate();

			if (i != 0) {
				// //System.out.println("inside add user");
				result = "success";
			} else {
				result = "error";
			}
			// }
		} catch (Exception e) {
			e.printStackTrace();

		}
		return result;
	}

	@Override
	public String SaveNode(String username, String deviceip, String deviceid, String siteaddress, String location,
			String regionname, String city, String deviceid_1, String pincode, String customer, String subcustomer,
			String criticality, String asset, String description, String value) {
		add_device saveLogin = null;
		saveLogin = new add_device();
		String result = null;

		try {

			// //System.out.println("Inside user else" + "********Customer name====" +
			// username);
			// saveLogin.setSr_no(3);

			saveLogin.setDevice_ip(deviceip);
			saveLogin.setDevice_id("NA");
			saveLogin.setSite_Address(siteaddress);
			saveLogin.setLocation(location);
			saveLogin.setRegion_name(regionname);
			saveLogin.setCity(city);
			saveLogin.setCountry("NA");
			saveLogin.setPin_code(pincode);
			saveLogin.setCustomer(customer);
			saveLogin.setSub_customer(subcustomer);
			saveLogin.setBand("NA");
			saveLogin.setTechnology("NA");
			saveLogin.setDevice_type(deviceid);
			saveLogin.setSubdevice_type("NA");
			saveLogin.setNms_ip("NA");
			saveLogin.setNms_type("NA");
			saveLogin.setHub("NA");
			saveLogin.setNetwork_id("NA");
			saveLogin.setDerived_id("NA");
			saveLogin.setSubnet_mask(deviceid_1);
			saveLogin.setCommunity("NA");
			saveLogin.setCriticality(criticality);
			saveLogin.setAsset(asset);
			saveLogin.setDescription(description);
			saveLogin.setConnector_type(value);
			// //System.out.println("SaveLogin values: " + saveLogin);

			try {
				getSession().persist(saveLogin);
				// result = "success";
			} catch (Exception e) {
				// //System.out.println("Exception in save login=" + e);
				e.printStackTrace();
			}

			Timestamp timestamp = new Timestamp(System.currentTimeMillis());
			// new SimpleDateFormat("yyyy-MM-dd.H:mm:ss").format(timestamp);
			ArrayList row = new ArrayList<>();
			siem_audit_login_user saveLoginaudit = null;
			saveLoginaudit = new siem_audit_login_user();
			row.add(saveLogin);
			if (row.size() > 0) {
				saveLoginaudit.setUSERNAME(username);
				saveLoginaudit.setACTION("Add Device");
				saveLoginaudit.setACTIVITY("New Device '" + deviceip + "' Added.");
				saveLoginaudit.setCDATE(timestamp);
				getSession().persist(saveLoginaudit);
				result = "success";
			}
		} catch (Exception e) {
			// //System.out.println("Exception in save login=" + e);
			e.printStackTrace();
		}

		return result;
	}

	@Override
	public JSONArray viewNodeList() {
		List<add_device> finalList = new ArrayList();
		JSONArray jarray = new JSONArray();
		JSONArray array1 = new JSONArray();
		// //System.out.println("Inside the getthreatdetails...!!!");

		try {
			// //System.out.println("Before Projection List ");
			Session s = getSession();
			// //System.out.println("s =" + s);
			Criteria crit = getSession().createCriteria(add_device.class);
			crit = crit.setProjection(Projections.projectionList().add(Projections.property("device_ip"))
					.add(Projections.property("device_type")).add(Projections.property("location"))
					.add(Projections.property("region_name")).add(Projections.property("city"))
					.add(Projections.property("customer")).add(Projections.property("sub_customer"))
					.add(Projections.property("Connector_type")));

			@SuppressWarnings("unchecked")
			List<Object[]> lis = crit.list();

			for (Object[] objects : lis) {

				JSONArray jarray1 = null;
				jarray1 = new JSONArray();
				jarray1.put(
						"<button class='btn btn-danger' data-toggle='modal' data-target='#modelCompany' onclick='deleteData_device(\""
								+ objects[0].toString() + "\")'><span class='mdi mdi-delete'></span></button>");
				jarray1.put(
						"<button class='btn btn-info edit-data' data-target='#modal-editdevice' data-toggle='modal' onclick='editeData_device(\""
								+ objects[0].toString() + "\",\"" + objects[1].toString() + "\",\""
								+ objects[2].toString() + "\",\"" + objects[3].toString() + "\",\""
								+ objects[4].toString() + "\",\"" + objects[5].toString() + "\",\""
//								+ objects[6].toString() + "\",\"" + objects[7].toString()
								+ "\")'><i class='mdi mdi-table-edit'></button>");

				jarray1.put(objects[0].toString());
				jarray1.put(objects[1].toString());
				jarray1.put(objects[2].toString());
				jarray1.put(objects[3].toString());
				jarray1.put(objects[4].toString());
				jarray1.put(objects[5].toString());
				jarray1.put(objects[6].toString());

				if (objects[7] == null || objects[7].toString().isEmpty() || objects[7].toString().equals("NULL")) {
					jarray1.put("NA");

				} else {
					jarray1.put(objects[7].toString());
				}

				jarray.put(jarray1);
				// //System.out.println("jarray o view node is:" + jarray);
				// finalList.add(dataSet);

			}

		} catch (Exception e) {
			// //System.out.println("Exception in ApplicationUserController
			// getCommandReportDao method: " + e);
			e.printStackTrace();
		}
//		//System.out.println("jsonarray"+finalList);
		return jarray;
	}

	@Override
	public String Deletedevice(String device_ip) {
		Query q = getSession().createQuery("Delete from add_device where device_ip=:device_ip");
		q.setParameter("device_ip", device_ip);

		int i = q.executeUpdate();
		return "success";
	}

	@Override
	public String updateEditdevice(String deviceip_edit, String deviceid_edit, String location_edit,
			String regionname_edit, String city_edit, String pincode_edit, String customer_edit,
			String subcustomer_edit) {
		String result = null;
		try {

			JSONArray jsarray = null;
			Query q = getSession().createQuery(
					"UPDATE add_device set device_type=:deviceid_edit,location=:location_edit,region_name=:regionname_edit,city=:city_edit,customer=:customer_edit,sub_customer=:subcustomer_edit,pin_code=:pincode_edit where device_ip=:deviceip_edit");
			q.setParameter("deviceip_edit", deviceip_edit);
			q.setParameter("deviceid_edit", deviceid_edit);
			q.setParameter("location_edit", location_edit);
			q.setParameter("regionname_edit", regionname_edit);
			q.setParameter("city_edit", city_edit);
			q.setParameter("pincode_edit", pincode_edit);
			q.setParameter("customer_edit", customer_edit);
			q.setParameter("subcustomer_edit", subcustomer_edit);
			q.setParameter("deviceip_edit", deviceip_edit);
			int i = q.executeUpdate();

			if (i > 0) {
				// //System.out.println("inside add user");
				result = "success";
			} else {
				result = "error";
			}
			// }
		} catch (Exception e) {
			e.printStackTrace();

		}
		return result;

	}

	@Override
	public String Savebranch1(String loginUsername, String branch) {
		add_brances savebranch = null;
		savebranch = new add_brances();
		String result = null;

		try {
			Criteria crit = getSession().createCriteria(add_brances.class);
			ProjectionList proList = Projections.projectionList();
			proList.add(Projections.property("BRANCH_NAME"), "BRANCH_NAME");
			crit.setProjection(Projections.distinct(proList));
			crit.add(Restrictions.eq("BRANCH_NAME", branch));

			add_brances dataList1 = (add_brances) crit.setResultTransformer(Transformers.aliasToBean(add_brances.class))
					.uniqueResult();
			// //System.out.println("dataList values: " + dataList1);

			// int srno = 0;
			if (dataList1 != null) {

				// //System.out.println("Inside user if");
				result = "duplicate";
			}

			else {

				// //System.out.println("Inside user else" + "********Customer name====" +
				// loginUsername);

				// saveLogin.setSr_no(3);
				savebranch.setBRANCH_NAME(branch);
				savebranch.setCOMPANY_NAME("NA");

				// //System.out.println("SaveLogin values: " + savebranch);

				try {
					getSession().persist(savebranch);
					result = "success";
				} catch (Exception e) {
					// //System.out.println("Exception in save login=" + e);
					e.printStackTrace();
				}

			}
		} catch (Exception e) {
			// //System.out.println("Exception in save login=" + e);
			e.printStackTrace();
		}

		return result;
	}

	@Override
	public JSONArray viewBranchList() {
		List<add_brances> finalList = new ArrayList();
		JSONArray jarray = new JSONArray();
		JSONArray array1 = new JSONArray();
		// //System.out.println("Inside the getthreatdetails...!!!");

		try {

			// //System.out.println("Before Projection List ");
			Session s = getSession();

			// //System.out.println("s =" + s);
			Criteria crit = getSession().createCriteria(add_brances.class);
			crit = crit.setProjection(Projections.projectionList().add(Projections.property("sr_no"))
					.add(Projections.property("BRANCH_NAME")));

			@SuppressWarnings("unchecked")
			List<Object[]> lis = crit.list();
			for (Object[] objects : lis) {

				add_brances dataSet = new add_brances();
				JSONArray jarray1 = null;
				jarray1 = new JSONArray();
				jarray1.put(
						"<button class='btn btn-danger' data-toggle='modal' data-target='#modelCompany' onclick='deleteData_branch(\""
								+ objects[0].toString() + "\")'><span class='mdi mdi-delete'></span></button>");
				jarray1.put(
						"<button class='btn btn-info' data-toggle='modal' data-target='#editBranch' onclick='update_branch(\""
								+ objects[0].toString() + "_" + objects[1].toString()
								+ "\")'><i class='mdi mdi-table-edit'></button>");

				jarray1.put(objects[0].toString());
				jarray1.put(objects[1].toString());
				jarray.put(jarray1);

				// System.out.println(jarray);
				// finalList.add(dataSet);

			}

		} catch (Exception e) {
			// //System.out.println("Exception in ApplicationUserController
			// getCommandReportDao method: " + e);
			e.printStackTrace();
		}
//		//System.out.println("jsonarray"+finalList);
		return jarray;
	}

	@Override
	public String updateBranch(String branchUpdate, String sr_no) {
		String result = null;
		try {

			JSONArray jsarray = null;
			Query q = getSession().createQuery("UPDATE add_brances set BRANCH_NAME=:branchUpdate where SR_NO=:sr_no");
			q.setParameter("branchUpdate", branchUpdate);
			q.setParameter("sr_no", sr_no);

			int i = q.executeUpdate();

			if (i > 0) {
				// //System.out.println("inside add user");
				result = "success";
			} else {
				result = "error";
			}
			// }
		} catch (Exception e) {
			e.printStackTrace();

		}
		return result;
	}

	@Override
	public String DeleteBranch(String userSrno) {
		Query q = getSession().createQuery("Delete from add_brances where SR_NO=:userSrno");
		q.setParameter("userSrno", userSrno);

		int i = q.executeUpdate();
		return "success";
	}

	@Override
	public JSONArray getbranchforalertconfig() {
		JSONArray array1 = new JSONArray();
		try {
			// Criteria crit = createEntityCriteria();
			ProjectionList proList = Projections.projectionList();
			proList.add(Projections.property("BRANCH_NAME"), "BRANCH_NAME");
			// crit.setProjection(Projections.distinct(proList));
			Criteria detailscriteria = getSession().createCriteria(add_brances.class)
					.setProjection(Projections.distinct(proList));

			@SuppressWarnings("unchecked")
			List<add_brances> data = detailscriteria.setResultTransformer(Transformers.aliasToBean(add_brances.class))
					.list();
			for (add_brances all : data) {

				array1.put(all.getBRANCH_NAME());
			}

		} catch (Exception e) {
			// //System.out.println("Exception in ApplicationUserController
			// getCommandReportDao method: " + e);
			e.printStackTrace();
		}
		return array1;
	}

	@Override
	public String Savealertconfig(String cname, String branchname1, String esc_mail, String func2, String esc_mailcc,
			String mailActive, String smsActive, String time) {

		String result = null;
		List array1 = new ArrayList<>();
		try {

			alert_config saveLogin1 = new alert_config();

//	        //saveLogin1.setSr_no(1);
			saveLogin1.setFUNC_BRANCH(branchname1);
			saveLogin1.setFUNC_CONTACT(cname);
			saveLogin1.setFUNC_ESC_EMAIL(esc_mail);
			saveLogin1.setFUNC_ESC_EMAIL_CC(esc_mailcc);
			saveLogin1.setFUNC_MAIL_ACTIVE(mailActive);
			saveLogin1.setFUNC_NAME(func2);
			saveLogin1.setFUNC_SMS_ACTIVE(smsActive);
			saveLogin1.setFUNC_TIME(time);

			try {
				getSession().save(saveLogin1);
				result = "success";
			} catch (Exception e) {
				// //System.out.println("Exception in save login=" + e);
				e.printStackTrace();
			}
		} catch (Exception e) {
			// //System.out.println("Exception in save login=" + e);
			e.printStackTrace();
		}

		return result;
	}

	@Override
	public String Savemailconfig(String hostname, String authentication, String port, String mailid, String senderid,
			String pass) {
		String result = null;
		List array1 = new ArrayList<>();

		try {

			mail_config saveLogin1 = new mail_config();
			Criteria crit = getSession().createCriteria(mail_config.class);
			crit = crit.setProjection(Projections.projectionList().add(Projections.property("HOST"), "HOST"));

			crit.add(Restrictions.eq("SR_NO", 1));
			@SuppressWarnings("unchecked")
			List totalRowCount = crit.list();
			// //System.out.println("list" + totalRowCount.size());
			if (totalRowCount.size() != 0) {
				Query q = getSession().createQuery(
						"UPDATE mail_config set HOST=:hostname, AUTHENTICATION=:authentication,PORT=:port, SENDEREMAIL=:mailid, SENDERID=:senderid,PASSWORD=:pass where  SR_NO=:SR_NO");
				q.setParameter("hostname", hostname);

				q.setParameter("authentication", authentication);
				q.setParameter("port", port);

				q.setParameter("mailid", mailid);
				q.setParameter("senderid", senderid);
				q.setParameter("pass", pass);
				q.setParameter("SR_NO", 1);

				int i = q.executeUpdate();
				result = "update";
			} else {
//        //saveLogin1.setSr_no(1);
				saveLogin1.setHOST(hostname);
				saveLogin1.setAUTHENTICATION(authentication);
				saveLogin1.setPORT(port);
				saveLogin1.setSENDEREMAIL(mailid);
				saveLogin1.setSENDERID(senderid);
				saveLogin1.setPASSWORD(pass);
				saveLogin1.setSR_NO(1);

				getSession().save(saveLogin1);
				result = "insert";

			}

		} catch (Exception e) {
			// //System.out.println("Exception in save login=" + e);
			e.printStackTrace();
		}

		return result;
	}

	@Override
	public JSONArray listingmailconfig() {
		List<mail_config> finalList = new ArrayList();
		JSONArray jarray = new JSONArray();
		JSONArray array1 = new JSONArray();
		// //System.out.println("Inside the getthreatdetails...!!!");

		try {

			// //System.out.println("Before Projection List ");
			Session s = getSession();

			// //System.out.println("s =" + s);
			Criteria crit = getSession().createCriteria(mail_config.class);
			crit = crit.setProjection(Projections.projectionList()
//					.add(Projections.property("SR_NO"))
					.add(Projections.property("HOST")).add(Projections.property("AUTHENTICATION"))
					.add(Projections.property("PORT")).add(Projections.property("SENDEREMAIL"))
					.add(Projections.property("SENDERID")));

			@SuppressWarnings("unchecked")
			List<Object[]> lis = crit.list();

			for (Object[] objects : lis) {

				mail_config dataSet = new mail_config();

				JSONArray jarray1 = null;
				jarray1 = new JSONArray();
				jarray1.put(objects[0].toString());
				jarray1.put(objects[1].toString());
				jarray1.put(objects[2].toString());
				jarray1.put(objects[3].toString());
				jarray1.put(objects[4].toString());
//				jarray1.put(objects[5].toString());

				jarray.put(jarray1);
				// //System.out.println(jarray);
				// finalList.add(dataSet);

			}

		} catch (Exception e) {
			// //System.out.println("Exception in ApplicationUserController
			// getCommandReportDao method: " + e);
			e.printStackTrace();
		}
//		//System.out.println("jsonarray"+finalList);
		return jarray;
	}

	public String manageUserDao(String username) {
		// TODO Auto-generated method stub

		String result = null;
		String admin = null;
		String dashboard = null;
		// //System.out.println("username=" + username);

		try {
			ProjectionList prolis = Projections.projectionList();
			prolis.add(Projections.property("admin"), "admin");
			prolis.add(Projections.property("dashboard"), "dashboard");

			Criteria criteria = getSession().createCriteria(ManageUserScope.class)
					.add(Restrictions.eq("username", username)).setProjection(prolis);
			ManageUserScope mp = (ManageUserScope) criteria
					.setResultTransformer(Transformers.aliasToBean(ManageUserScope.class)).uniqueResult();
			admin = mp.getAdmin();
			dashboard = mp.getDashboard();

			result = admin + "#" + dashboard;
			// System.out.println("result in manageUserDao method:" + result);

		} catch (Exception e) {
			// System.out.println("Exception in manageUserDao method:" + e);
			e.printStackTrace();
		}

		return result;
	}

	public String UpdatemanageUserDao(String username, String userright, String rght_click) {
		// TODO Auto-generated method stub

		// //System.out.println("username=" + username);
		// //System.out.println("Inside UpdatemanageUserDao" + rght_click);

		try {

			// //System.out.println("inside tryyyyyyyy");
			ManageUserScope manageuserscope = null;
			manageuserscope = new ManageUserScope();
			manageuserscope.setUsername(username);
			manageuserscope.setAdmin(userright);
			manageuserscope.setDashboard(rght_click);

			ProjectionList prolist = Projections.projectionList();
			prolist.add(Projections.property("username"), "username");
			Criteria criteria = getSession().createCriteria(ManageUserScope.class)
					.add(Restrictions.eq("username", username)).setProjection(prolist);

			@SuppressWarnings("unchecked")
			ManageUserScope mscop = (ManageUserScope) criteria
					.setResultTransformer(Transformers.aliasToBean(ManageUserScope.class)).uniqueResult();
			// //System.out.println("record:" + mscop);

			if (mscop == null) {

				ManageUserScope saveLogin1 = null;
				saveLogin1 = new ManageUserScope();

				saveLogin1.setAdmin(userright);
				saveLogin1.setDashboard(rght_click);
				saveLogin1.setUsername(username);

				getSession().save(saveLogin1);

			} else {
				Query query = getSession().createSQLQuery(
						"update soar_manage_user_scope set admin=:admin,dashboard=:dashboard  where username=:username");

				query.setParameter("admin", userright);
				query.setParameter("dashboard", rght_click);
				query.setParameter("username", username);

				// //System.out.println("Query update=" + query);
				int i = query.executeUpdate();

			}
		} catch (Exception e) {
			// //System.out.println("Exception in ApplicationUserController
			// saveUpdateUserDao
			// method:" + e);
			e.printStackTrace();
		}

		return "success";
	}

	@Override
	public String Savenotification1(String loginUsername, String action, String SeverityName) {
		set_notification saveLogin1 = new set_notification();
		String result = null;
		List array1 = new ArrayList<>();
		Criteria crit = getSession().createCriteria(set_notification.class);
		crit = crit
				.setProjection(Projections.projectionList().add(Projections.property("NOTIFICATION"), "NOTIFICATION"));

		crit.add(Restrictions.eq("SR_NO", 1));
		@SuppressWarnings("unchecked")
		List totalRowCount = crit.list();
		// //System.out.println("list" + totalRowCount.size());
		if (totalRowCount.size() != 0) {

			Query q = getSession().createQuery(
					"UPDATE set_notification set NOTIFICATION=:NOTIFICATION , PROBLEM_TYPE=:PROBLEM_TYPE where  SR_NO=:SR_NO");
			q.setParameter("NOTIFICATION", action);
			q.setParameter("SR_NO", 1);
			if (action.equals("on")) {

				q.setParameter("PROBLEM_TYPE", SeverityName);

			} else {
				q.setParameter("PROBLEM_TYPE", "-");
			}

			int i = q.executeUpdate();
			result = "update";
		} else {
//    //saveLogin1.setSr_no(1);
			saveLogin1.setNOTIFICATION(action);

			saveLogin1.setSR_NO(1);
			if (action.equals("on")) {
				saveLogin1.setPROBLEM_TYPE(SeverityName);
			} else {
				saveLogin1.setPROBLEM_TYPE("-");
			}

			getSession().save(saveLogin1);
			result = "insert";

		}

		return result;
	}

	@Override
	public JSONArray viewnotificationList() {
		List<set_notification> finalList = new ArrayList();
		JSONArray jarray = new JSONArray();
		JSONArray array1 = new JSONArray();
		// //System.out.println("Inside the getthreatdetails...!!!");

		try {

			// //System.out.println("Before Projection List ");
			Session s = getSession();

			// //System.out.println("s =" + s);
			Criteria crit = getSession().createCriteria(set_notification.class);
			crit = crit.setProjection(Projections.projectionList().add(Projections.property("SR_NO"))
					.add(Projections.property("NOTIFICATION")).add(Projections.property("PROBLEM_TYPE")));

			@SuppressWarnings("unchecked")
			List<Object[]> lis = crit.list();

			for (Object[] objects : lis) {

				set_notification dataSet = new set_notification();

				JSONArray jarray1 = null;
				jarray1 = new JSONArray();

				jarray1.put(objects[0].toString());
				jarray1.put(objects[1].toString());
				jarray1.put(objects[2].toString());
				if ((objects[1].toString()).equals("on")) {
					jarray1.put(
							"<button class='btn btn-info' data-toggle='modal' data-target='#editUser' onclick='editUserDetails(\""
									+ objects[0].toString() + "_" + objects[1].toString()
									+ "\")'><i class='mdi mdi-table-edit'></button>");
				} else {
					jarray1.put("-");
				}
				jarray.put(jarray1);
				// //System.out.println(jarray);
				// finalList.add(dataSet);

			}

		} catch (Exception e) {
			// //System.out.println("Exception in ApplicationUserController
			// getCommandReportDao method: " + e);
			e.printStackTrace();
		}
//		//System.out.println("jsonarray"+finalList);
		return jarray;

	}

	@Override
	public String updatesetnotification(String actionEdit, String severity_typeedit) {
		String result = null;
		try {

			JSONArray jsarray = null;
			Query q = getSession().createQuery(
					"Update set_notification set PROBLEM_TYPE=:PROBLEM_TYPE where NOTIFICATION=:NOTIFICATION");
			q.setParameter("NOTIFICATION", actionEdit);

			q.setParameter("PROBLEM_TYPE", severity_typeedit);

			int i = q.executeUpdate();

			if (i != 0) {
				// //System.out.println("inside add user");
				result = "success";
			} else {
				result = "error";
			}
			// }
		} catch (Exception e) {
			e.printStackTrace();

		}
		return result;
	}

	@Override
	public String Saverule(String rulename, String setsource, String setsevierity, String rulemsg, String ruleaction,
			String action1, String source_ip, String destination_ip, String source_port, String destination_port,
			String type, String count, String merg, String timepicker, String actionName) {
		Socket s = null;
		String result = null;
		String exsiting_rule = "NA";

		try {

			ProjectionList proList = Projections.projectionList();
			proList.add(Projections.property("rule_name"), "rule_name");

			Criteria detailscriteria = getSession().createCriteria(add_rule.class).setProjection(proList);
			detailscriteria.add(Restrictions.eq("rule_name", rulename));
			@SuppressWarnings("unchecked")
			List<add_rule> data = detailscriteria.setResultTransformer(Transformers.aliasToBean(add_rule.class)).list();
			for (add_rule all : data) {
				// //System.out.println("Rulee : " + all.getRule_name());
				exsiting_rule = "true";
			}

			int final_count = Integer.parseInt(count);
			int i = 0;
			if (!exsiting_rule.equalsIgnoreCase("true")) {
				if (ruleaction.equalsIgnoreCase("threat") || ruleaction.equalsIgnoreCase("drop")) {
					String device_type = "";
					StringTokenizer st2 = new StringTokenizer(setsource, ",");
					while (st2.hasMoreTokens()) {
						String singleIP = st2.nextToken();
						// //System.out.println("SingleIP:" + singleIP);
						ProjectionList proList1 = Projections.projectionList();
						proList1.add(Projections.property("device_type"), "device_type");

						Criteria detailscriteria1 = getSession().createCriteria(add_device.class)
								.setProjection(proList1);

						detailscriteria1.add(Restrictions.eq("device_ip", singleIP));
						@SuppressWarnings("unchecked")
						List<add_device> data1 = detailscriteria1
								.setResultTransformer(Transformers.aliasToBean(add_device.class)).list();
						for (add_device all1 : data1) {
							// //System.out.println("Rulee IPPPP : " + all1.getDevice_type());
							device_type = all1.getDevice_type();
						}
						String ip = "";
						if (device_type.equalsIgnoreCase("windows-server")) {
							ip = singleIP;
						} else {
							// ip = AppData.ORA_IP_ADD_RESSSS;
							ip = "192.168.0.201";
						}
						JSONArray array = new JSONArray();
						Encryption encryp = new Encryption();
						String rulename_enc = encryp.encrypt(rulename);
						String setsource_enc = encryp.encrypt(ip);
						String setsevierity_enc = encryp.encrypt(setsevierity);
						String rulemsg_enc = encryp.encrypt(rulemsg);
						String ruleaction_enc = encryp.encrypt(ruleaction);
						String action1_enc = encryp.encrypt(action1);
						String source_ip_enc = encryp.encrypt(source_ip);
						String destination_ip_enc = encryp.encrypt(destination_ip);
						String source_port_enc = encryp.encrypt(source_port);
						String destination_port_enc = encryp.encrypt(destination_port);
						String type_enc = encryp.encrypt(type);
						String count_enc = encryp.encrypt(count);
						String merg_enc = encryp.encrypt(merg);
						String timepicker_enc = encryp.encrypt(timepicker);
						String actionName_enc = encryp.encrypt(actionName);

						AddRuleEvent event = new AddRuleEvent();
						event.setActivity(encryp.encrypt("AddRule"));
						event.setRulename(rulename_enc);
						event.setSetsource(setsource_enc);
						event.setSetsevierity(setsevierity_enc);
						event.setRulemsg(rulemsg_enc);
						event.setRuleaction(ruleaction_enc);
						event.setAction1(action1_enc);
						event.setSource_ip(source_ip_enc);
						event.setDestination_ip(destination_ip_enc);
						event.setSource_port(source_port_enc);
						event.setDestination_port(destination_port_enc);
						event.setType(type_enc);
						event.setCount(count_enc);
						event.setTimepicker(timepicker_enc);
						event.setActionName(actionName_enc);
						ActionMapping obj = new ActionMapping(event);
						array = obj.mapActionRule();
//						try {
//
//							// s = new Socket(ip, Integer.parseInt(AppData.ORA_PORT));
//							s = new Socket(ip, 5555);
//							ObjectOutputStream dout = new ObjectOutputStream(s.getOutputStream());
//							dout.writeObject(array.toString());
//							//System.out.println("Send Administrator policy sucess");
//							Thread.sleep(1000);
//							dout.flush();
//
//						} catch (Exception e) {
//							//System.out.println("[ERROR SENDING RULE " + e);
//							e.printStackTrace();
//						}

					}
				}

				add_rule saveLogin1 = null;
				saveLogin1 = new add_rule();

				saveLogin1.setRule_name(rulename);
				saveLogin1.setDevice_source(setsource);
				saveLogin1.setSevierity(setsevierity);
				saveLogin1.setMessage("%" + rulemsg + "%");
				saveLogin1.setAction(ruleaction);
				if (action1.equals("")) {
					saveLogin1.setSubaction("NA");
				} else {
					saveLogin1.setSubaction(action1);
				}

				saveLogin1.setSource_ip(source_ip);
				saveLogin1.setSource_port(source_port);
				saveLogin1.setDestination_ip(destination_ip);
				saveLogin1.setDestination_port(destination_port);
				saveLogin1.setType(type);
				saveLogin1.setCount(final_count);
				saveLogin1.setInterval_time(timepicker);
				saveLogin1.setMerge_to(merg);
				saveLogin1.setAction_name(actionName);

				// //System.out.println("SaveLogin values: " + saveLogin1);

				try {
					getSession().persist(saveLogin1);
					result = "success";
				} catch (Exception e) {
					// //System.out.println("Exception in save login=" + e);
					e.printStackTrace();
				}

			}
		}

		catch (Exception e) {
			// //System.out.println("Exception in save login=" + e);
			e.printStackTrace();
		}

		return result;
	}

	@Override
	public JSONArray getDeviceIP() {
		JSONArray array2 = null;
		try {
			array2 = new JSONArray();

			ProjectionList proList = Projections.projectionList();
			proList.add(Projections.property("device_ip"), "device_ip");
			// crit.setProjection(Projections.distinct(proList));
			Criteria detailscriteria = getSession().createCriteria(add_device.class)
					.setProjection(Projections.distinct(proList));

			@SuppressWarnings("unchecked")
			List<add_device> data = detailscriteria.setResultTransformer(Transformers.aliasToBean(add_device.class))
					.list();
			for (add_device all : data) {
				// //System.out.println("Devive IP : " + all.getDevice_ip());
				array2.put(all.getDevice_ip());
			}

		} catch (Exception e) {
			// //System.out.println("Exception in ApplicationUserController
			// getCommandReportDao method: " + e);
			e.printStackTrace();
		}
		return array2;
	}

	@Override
	public JSONArray getActionEventSource(String actionType) {
		String param = "";
		if (actionType.equalsIgnoreCase("ciscorouter")) {
			param = "device_type ='cisco'";
		} else if (actionType.equalsIgnoreCase("fortigaterouter")) {
			param = "device_type ='fortigate'";
		} else if (actionType.equalsIgnoreCase("huaweirouter")) {
			param = "device_type ='huawei'";
		} else if (actionType.equalsIgnoreCase("huaweirouter")) {
			param = "device_type ='huawei'";
		} else if (actionType.equalsIgnoreCase("junniperrouter")) {
			param = "device_type='junniper'";
		} else if (actionType.equalsIgnoreCase("sonicwallrouter")) {
			param = "device_type='sonicwall'";
		} else if (actionType.equalsIgnoreCase("fortigatefirewall")) {
			param = "device_type='fortigatefirewall'";
		} else if (actionType.equalsIgnoreCase("huaweifirewall")) {
			param = "device_type='huaweifirewall'";
		} else if (actionType.equalsIgnoreCase("junniperfirewall")) {
			param = "device_type='junniperfirewall'";
		} else if (actionType.equalsIgnoreCase("sonicwallfirewall")) {
			param = "device_type='sonicwallfirewall'";
		} else if (actionType.equalsIgnoreCase("windows-server")) {
			param = "device_type='windows-server'";
		} else if (actionType.equalsIgnoreCase("linux-server")) {
			param = "device_type='linux'";
		}
		JSONArray array = null;
		try {
			array = new JSONArray();

			ProjectionList proList = Projections.projectionList();
			proList.add(Projections.property("device_ip"), "device_ip");
			// crit.setProjection(Projections.distinct(proList));
			Criteria detailscriteria = getSession().createCriteria(add_device.class)
					.setProjection(Projections.distinct(proList));
			detailscriteria.add(Restrictions.sqlRestriction(param));
			@SuppressWarnings("unchecked")
			List<add_device> data = detailscriteria.setResultTransformer(Transformers.aliasToBean(add_device.class))
					.list();
			for (add_device all : data) {
				// //System.out.println("Devive IP : " + all.getDevice_ip());
				array.put(all.getDevice_ip());
			}

		} catch (Exception e) {
			// //System.out.println("Exception in ApplicationUserController
			// getCommandReportDao method: " + e);
			e.printStackTrace();
		}
		return array;
	}

	@Override
	public String Saveaction(String action_name, String action_tyrp, String event_source, String source_ip,
			String source_port, String protocol, String source_ip2, String username, String source_port2,
			String password, String activitystatus) {
		String result = null;
		Socket s = null;
		ObjectInputStream din = null;
		siem_all_action saveLogin1 = null;
		saveLogin1 = new siem_all_action();

		saveLogin1.setAction_name(action_name);
		saveLogin1.setAction_type(action_tyrp);
		saveLogin1.setEvent_source(event_source);
		saveLogin1.setSource_ip(source_ip);
		saveLogin1.setSource_port(source_port);

		saveLogin1.setProtocol(protocol);
		saveLogin1.setApp_name("NA");
		saveLogin1.setActivity_status(activitystatus);

		// //System.out.println("SaveLogin values: " + saveLogin1);

		try {
			getSession().persist(saveLogin1);
			result = "success";
		} catch (Exception e) {
			// //System.out.println("Exception in save login=" + e);
			e.printStackTrace();
		}

		// try {
		// out = response.getWriter();
		// JSONArray array = new JSONArray();
		// Encryption encryp = new Encryption();

//    			            String encrypt_action_name = encryp.encrypt(action_name);
//    			            String encrypt_action_tyrp = encryp.encrypt(action_tyrp);
//    			            String encrypt_event_source = encryp.encrypt(event_source);
//    			            String encrypt_source_ip = encryp.encrypt(source_ip);
//    			            String encrypt_source_port = encryp.encrypt(source_port);
//    			            String encrypt_username = encryp.encrypt(username);
//    			            String encrypt_password = encryp.encrypt(password);
//    			            String encrypt_activitystatus = encryp.encrypt(activitystatus);
//    			            String encrypt_protocol = encryp.encrypt(protocol);

//    			            ActionEvent event = new ActionEvent();
//    			            event.setActivity(encryp.encrypt("SIEM_ACTION"));
//    			            event.setActionName(encrypt_action_name);
//    			            event.setActionType(encrypt_action_tyrp);
//    			            event.setEventSource(encrypt_event_source);
//    			            event.setSourceIP(encrypt_source_ip);
//    			            event.setSourcePort(encrypt_source_port);
//    			            event.setProtocol(encrypt_protocol);
//    			            event.setUsername(encrypt_username);
//    			            event.setPassword(encrypt_password);
//    			            event.setActivity_status(encrypt_activitystatus);
		// ActionMapping obj = new ActionMapping(event);
		// array = obj.mapAction();

//			try {
//				// String ip = AppData.ORA_IP_ADD_RESSSS;
//				String ip = "192.168.0.98";
//				if (action_tyrp.equalsIgnoreCase("windowserveraction")) {
//					ip = event_source;
//				}
//				// s = new Socket(ip, Integer.parseInt(AppData.ORA_PORT));
//				s = new Socket(ip, 5555);
//				ObjectOutputStream dout = new ObjectOutputStream(s.getOutputStream());
//				dout.writeObject(array.toString());
//				//System.out.println("Send Administrator policy sucess");
//				Thread.sleep(1000);
//				dout.flush();
//			} catch (Exception e) {
//				//System.out.println("Client Not Communicating" + e);
//				JSONArray responce = new JSONArray();
//				responce.put("clinetfail");
//				result = "clinetfail";
//			}
//			din = new ObjectInputStream(s.getInputStream());
//			String responce = din.readObject().toString();
//
//			result = responce;
		// } catch (Exception e) {
		// //System.out.println("[ERROR SENDING ACTION]" + e);
		// e.printStackTrace();
		// } finally {
		// try {
		// out.close();
		// try {
		// s.close();
		// } catch (Exception ex) {
		// //System.out.println("[ERROR]" + ex);
		// }
		// din.close();
		// } catch (Exception ex) {
		// //System.out.println("[ERROR]" + ex);
		// }
		// }

		return result;
	}

	@Override
	public JSONArray viewRuleList() {
		List<add_rule> finalList = new ArrayList();
		JSONArray jarray = new JSONArray();
		JSONArray array1 = new JSONArray();
		// //System.out.println("Inside the getthreatdetails...!!!");

		try {

			// //System.out.println("Before Projection List ");
			Session s = getSession();

			// //System.out.println("s =" + s);
			Criteria crit = getSession().createCriteria(rule_addupdate.class);
			crit = crit.setProjection(Projections.projectionList().add(Projections.property("sr_no"))
					.add(Projections.property("rule_name")));

			@SuppressWarnings("unchecked")
			List<Object[]> lis = crit.list();

			for (Object[] objects : lis) {

				JSONArray jarray1 = null;
				jarray1 = new JSONArray();

				jarray1.put(objects[0].toString());
				jarray1.put(objects[1].toString());
				jarray1.put(
						"<button class='btn btn-info edit-data' data-target='#modal-editdevice' data-toggle='modal' onclick='viewRule(\""
								+ objects[1].toString() + "\")'><i class='mdi mdi-table-edit'></button>");
				jarray1.put(
						"<button class='btn btn-danger' data-toggle='modal' data-target='#modelCompany' onclick='deleteRule(\""
								+ objects[1].toString() + "\")'><span class='mdi mdi-delete'></span></button>");

				jarray.put(jarray1);
				// //System.out.println(jarray);
				// finalList.add(dataSet);

			}

		} catch (Exception e) {
			// //System.out.println("Exception in ApplicationUserController
			// getCommandReportDao method: " + e);
			e.printStackTrace();
		}
//		//System.out.println("jsonarray"+finalList);
		return jarray;
	}

	@Override
	public JSONArray editrule(String rulename) {
		List<add_rule> finalList = new ArrayList();
		JSONArray jarray = new JSONArray();
		JSONArray array1 = new JSONArray();

		try {

			// //System.out.println("Before Projection List ");
			Session s = getSession();

			// //System.out.println("s =" + s);
			Criteria crit = getSession().createCriteria(rule_addupdate.class);
			crit = crit.setProjection(Projections.projectionList().add(Projections.property("rule_name"))
					.add(Projections.property("device_source")).add(Projections.property("source_port"))
					.add(Projections.property("source_ip")).add(Projections.property("event"))
					.add(Projections.property("eventtype")).add(Projections.property("interval_timefrom"))
					.add(Projections.property("interval_timeto")).add(Projections.property("hours"))
					.add(Projections.property("minutes")).add(Projections.property("action_name"))
					.add(Projections.property("count")));
			crit.add(Restrictions.eq("rule_name", rulename));
			@SuppressWarnings("unchecked")
			List<Object[]> lis = crit.list();

			for (Object[] objects : lis) {

				add_rule dataSet = new add_rule();
				String msg = objects[0].toString().replaceAll("%", "");
				JSONArray jarray1 = null;
				jarray1 = new JSONArray();
				jarray1.put(objects[0].toString() + "#");
				jarray1.put(objects[1].toString() + "#");
				jarray1.put(objects[2].toString() + "#");
				jarray1.put(objects[3].toString() + "#");
				jarray1.put(objects[4].toString() + "#");
				jarray1.put(objects[5].toString() + "#");
				jarray1.put(objects[11].toString() + "#");
				jarray1.put(objects[10].toString() + "#");
				jarray1.put(objects[6].toString() + "#");
				jarray1.put(objects[7].toString() + "#");
				jarray1.put(objects[8].toString() + "#");
				// jarray1.put(msg + "#");
				jarray1.put(objects[9].toString());

				// jarray1.put(objects[12].toString());
				jarray.put(jarray1);
				// //System.out.println(jarray);
				// finalList.add(dataSet);

			}

		} catch (Exception e) {
			// //System.out.println("Exception in ApplicationUserController
			// getCommandReportDao method: " + e);
			e.printStackTrace();
		}
//		//System.out.println("jsonarray"+finalList);
		return jarray;
	}

//	@Override
//	public JSONArray editrule(String rulename) {
//		List<add_rule> finalList = new ArrayList();
//		JSONArray jarray = new JSONArray();
//		JSONArray array1 = new JSONArray();
//
//		try {
//
//			// //System.out.println("Before Projection List ");
//			Session s = getSession();
//
//			// //System.out.println("s =" + s);
//			Criteria crit = getSession().createCriteria(add_rule.class);
//			crit = crit.setProjection(Projections.projectionList().add(Projections.property("rule_name"))
//					.add(Projections.property("device_source")).add(Projections.property("source_port"))
//					.add(Projections.property("destination_ip")).add(Projections.property("destination_port"))
//					.add(Projections.property("type")).add(Projections.property("count"))
//					.add(Projections.property("sevierity")).add(Projections.property("message"))
//					.add(Projections.property("action")).add(Projections.property("subaction"))
//					.add(Projections.property("interval_time")).add(Projections.property("merge_to")));
//			crit.add(Restrictions.eq("rule_name", rulename));
//			@SuppressWarnings("unchecked")
//			List<Object[]> lis = crit.list();
//
//			for (Object[] objects : lis) {
//
//				add_rule dataSet = new add_rule();
//				String msg = objects[0].toString().replaceAll("%", "");
//				JSONArray jarray1 = null;
//				jarray1 = new JSONArray();
//				jarray1.put(objects[0].toString() + "#");
//				jarray1.put(objects[1].toString() + "#");
//				jarray1.put(objects[2].toString() + "#");
//				jarray1.put(objects[3].toString() + "#");
//				jarray1.put(objects[4].toString() + "#");
//				jarray1.put(objects[5].toString() + "#");
//				jarray1.put(objects[6].toString() + "#");
//				jarray1.put(objects[7].toString() + "#");
//				jarray1.put(msg + "#");
//				jarray1.put(objects[9].toString() + "#");
//				jarray1.put(objects[10].toString() + "#");
//				jarray1.put(objects[11].toString() + "#");
//				jarray1.put(objects[12].toString());
//				jarray.put(jarray1);
//				// //System.out.println(jarray);
//				// finalList.add(dataSet);
//
//			}
//
//		} catch (Exception e) {
//			//System.out.println("Exception in ApplicationUserController getCommandReportDao method: " + e);
//			e.printStackTrace();
//		}
////		//System.out.println("jsonarray"+finalList);
//		return jarray;
//	}

	@Override
	public String DeleteRule(String rule_name) {
		String result = null;
		Query q = getSession().createQuery("Delete from rule_addupdate where rule_name=:rule_name");
		q.setParameter("rule_name", rule_name);

		int i = q.executeUpdate();
		if (i > 0) {
			result = "success";
		} else {
			result = "fail";
		}
		return result;
	}

	@Override
	public String saveticketaction11(String loginUsername, String action) {
		set_ticketaction saveLogin1 = new set_ticketaction();
		String result = null;
		List array1 = new ArrayList<>();
		Criteria crit = getSession().createCriteria(set_ticketaction.class);
		crit = crit
				.setProjection(Projections.projectionList().add(Projections.property("TicketAction"), "TicketAction"));

		crit.add(Restrictions.eq("SR_NO", 1));
		@SuppressWarnings("unchecked")
		List totalRowCount = crit.list();
		// //System.out.println("list" + totalRowCount.size());
		if (totalRowCount.size() != 0) {

			Query q = getSession()
					.createQuery("UPDATE set_ticketaction set TicketAction=:TicketAction where  SR_NO=:SR_NO");
			q.setParameter("TicketAction", action);
			q.setParameter("SR_NO", 1);

			int i = q.executeUpdate();
			result = "update";
		} else {
//    //saveLogin1.setSr_no(1);
			saveLogin1.setTicketAction(action);

			saveLogin1.setSR_NO(1);

			getSession().save(saveLogin1);
			result = "insert";

		}
		return result;

	}

	@Override
	public JSONArray viewactionticketList11() {
		List<set_notification> finalList = new ArrayList();
		JSONArray jarray = new JSONArray();
		JSONArray array1 = new JSONArray();
		// //System.out.println("Inside the getthreatdetails...!!!");

		try {

			// //System.out.println("Before Projection List ");
			Session s = getSession();

			// //System.out.println("s =" + s);
			Criteria crit = getSession().createCriteria(set_ticketaction.class);
			crit = crit.setProjection(Projections.projectionList().add(Projections.property("SR_NO"))
					.add(Projections.property("TicketAction")));

			@SuppressWarnings("unchecked")
			List<Object[]> lis = crit.list();

			for (Object[] objects : lis) {

				set_ticketaction dataSet = new set_ticketaction();

				JSONArray jarray1 = null;
				jarray1 = new JSONArray();

				jarray1.put(objects[0].toString());
				jarray1.put(objects[1].toString());

				jarray1.put(
						"<button class='btn btn-info' data-toggle='modal' data-target='#editUser' onclick='editUserDetails(\""
								+ objects[0].toString() + "\")'><i class='mdi mdi-table-edit'></button>");

				jarray.put(jarray1);
				// //System.out.println(jarray);
				// finalList.add(dataSet);

			}

		} catch (Exception e) {
			// //System.out.println("Exception in ApplicationUserController
			// getCommandReportDao method: " + e);
			e.printStackTrace();
		}
//		//System.out.println("jsonarray"+finalList);
		return jarray;
	}

	@Override
	public String updatsetactionticket11(String ticketactionupdate, String sr) {
		String result = null;
		try {
////System.out.println("update notification:"+ticketactionupdate+""+sr);
			JSONArray jsarray = null;

			Query q1 = getSession()
					.createQuery("UPDATE set_ticketaction set TicketAction=:TicketAction where  SR_NO=:SR_NO");
			q1.setParameter("TicketAction", ticketactionupdate);
			q1.setParameter("SR_NO", 1);

			int i = q1.executeUpdate();

			if (i != 0) {
				// //System.out.println("inside add user");
				result = "success";
			} else {
				result = "error";
			}
			// }
		} catch (Exception e) {
			e.printStackTrace();

		}
		return result;
	}

	@Override
	public String saveaddaction1(String action_id, String action_name, String action_type, String action_subtype,
			String msg, String param) {
		String result = null;

		siem_action_master saveLogin1 = null;
		saveLogin1 = new siem_action_master();

		saveLogin1.setAction_name(action_name);
		saveLogin1.setAction_type(action_type);
		saveLogin1.setAction_id(action_id);
		saveLogin1.setMessage(msg);
		saveLogin1.setAction_sub_type(action_subtype);
		saveLogin1.setParam(param);

		// //System.out.println("SaveLogin values: " + saveLogin1);

		try {
			getSession().persist(saveLogin1);
			result = "success";
		} catch (Exception e) {
			// //System.out.println("Exception in save login=" + e);
			e.printStackTrace();
		}

		return result;
	}

	@Override
	public String Savesetparameter1(String days, String month, String hours) {
		String result = null;
		String exsiting_rule = "NA";

		try {

			setdashboardparameter saveLogin1 = null;
			saveLogin1 = new setdashboardparameter();
			Criteria crit = getSession().createCriteria(setdashboardparameter.class);
			crit = crit.setProjection(Projections.projectionList().add(Projections.property("daily"), "daily"));

			crit.add(Restrictions.eq("SR_NO", 1));
			@SuppressWarnings("unchecked")
			List totalRowCount = crit.list();
			//// System.out.println("list" + totalRowCount.size());
			//// System.out.println("totalRowCount ::: " + totalRowCount);
			if (totalRowCount.size() != 0) {
				Query q = getSession().createQuery(
						"UPDATE setdashboardparameter set daily=:daily, monthly=:monthly,hours=:hours where  SR_NO=:SR_NO");
				q.setParameter("daily", days);

				q.setParameter("monthly", month);
				q.setParameter("hours", hours);
				q.setParameter("SR_NO", 1);

				int i = q.executeUpdate();
				result = "update";
			} else {
				saveLogin1.setDaily(days);
				saveLogin1.setMonthly(month);
				saveLogin1.setHours(hours);

				// //System.out.println("SaveLogin values: " + saveLogin1);

				try {
					getSession().persist(saveLogin1);
					result = "insert";
				} catch (Exception e) {
					// //System.out.println("Exception in save login=" + e);
					e.printStackTrace();
				}

			}

		}

		catch (Exception e) {
			// //System.out.println("Exception in save login=" + e);
			e.printStackTrace();
		}

		return result;
	}

	@Override
	public JSONArray listingsetparameterdashboard1() {
		List<setdashboardparameter> finalList = new ArrayList();
		JSONArray jarray = new JSONArray();
		JSONArray array1 = new JSONArray();
		// //System.out.println("Inside the getthreatdetails...!!!");

		try {

			// //System.out.println("Before Projection List ");
			Session s = getSession();

			// //System.out.println("s =" + s);
			Criteria crit = getSession().createCriteria(setdashboardparameter.class);
			crit = crit.setProjection(Projections.projectionList().add(Projections.property("monthly"))
					.add(Projections.property("daily")).add(Projections.property("hours")));

			@SuppressWarnings("unchecked")
			List<Object[]> lis = crit.list();

			for (Object[] objects : lis) {

				setdashboardparameter dataSet = new setdashboardparameter();

				JSONArray jarray1 = null;
				jarray1 = new JSONArray();
				jarray1.put(objects[0].toString());
				jarray1.put(objects[1].toString());
				jarray1.put(objects[2].toString());
//				jarray1.put(objects[3].toString());

				jarray.put(jarray1);
				// //System.out.println(jarray);
				// finalList.add(dataSet);

			}

		} catch (Exception e) {
			// //System.out.println("Exception in setdashborad getCommandReportDao method: "
			// +
			// e);
			e.printStackTrace();
		}
//		//System.out.println("jsonarray"+finalList);
		return jarray;
	}

	@Override
	public add_device getByIp(String ip) {
		Criteria crt = getSession().createCriteria(add_device.class);
		crt.add(Restrictions.eq("device_ip", ip));
		add_device obj = (add_device) crt.uniqueResult();

		return obj;
	}

	@Override
	public String Saverule1(String rulename, String setsource, String eventtype, String hrs, String minutes,
			String action1, String source_ip, String destination_ip, String source_port, String destination_port,
			String event_flow, String count, String timepickerfrom, String timepickerto, String actionName) {
		String result = null;
		String exsiting_rule = "NA";
		JSONArray array2 = new JSONArray();
		AgentCommunication com = null;
		try {

			ProjectionList proList = Projections.projectionList();
			proList.add(Projections.property("rule_name"), "rule_name");

			Criteria detailscriteria = getSession().createCriteria(add_rule.class).setProjection(proList);
			detailscriteria.add(Restrictions.eq("rule_name", rulename));
			@SuppressWarnings("unchecked")
			List<rule_add> data = detailscriteria.setResultTransformer(Transformers.aliasToBean(rule_add.class)).list();
			for (rule_add all : data) {
				// //System.out.println("Rulee : " + all.getRule_name());
				exsiting_rule = "true";
			}

			int final_count = Integer.parseInt(count);
			int i = 0;
			if (!exsiting_rule.equalsIgnoreCase("true")) {

				rule_add saveLogin1 = null;
				saveLogin1 = new rule_add();

				saveLogin1.setRule_name(rulename);
				saveLogin1.setDevice_source(setsource);
				saveLogin1.setAction(action1);
				saveLogin1.setSource_ip(source_ip);
				saveLogin1.setSource_port(source_port);
				saveLogin1.setDestination_ip(destination_ip);
				saveLogin1.setDestination_port(destination_port);
				saveLogin1.setEvent(event_flow);
				saveLogin1.setEventtype(eventtype);
				saveLogin1.setCount(final_count);
				saveLogin1.setInterval_timefrom(timepickerfrom);
				saveLogin1.setInterval_timeto(timepickerto);
				saveLogin1.setAction_name(actionName);
				saveLogin1.setHours(hrs);
				saveLogin1.setMinutes(minutes);
				// //System.out.println("SaveLogin values: " + saveLogin1);

				try {
					getSession().persist(saveLogin1);
					result = "success";
				} catch (Exception e) {
					// //System.out.println("Exception in save login=" + e);
					e.printStackTrace();
				}
				try {
					JSONObject jobj = new JSONObject();
					jobj.put("rulename", rulename);
					jobj.put("count", final_count);
					jobj.put("for_ip", setsource);
					jobj.put("action", action1);
					jobj.put("source_ip", source_ip);
					jobj.put("source_port", source_port);
					jobj.put("destination_ip", destination_ip);
					jobj.put("destination_port", destination_port);
					jobj.put("event", event_flow);
					jobj.put("eventtype", eventtype);
					jobj.put("actionname", actionName);
					jobj.put("timepickerfrom", timepickerfrom);
					jobj.put("timepickerto", timepickerto);
					jobj.put("hours", hrs);
					jobj.put("minutes", minutes);

					array2.put(jobj);
					String[] stringarray = setsource.split("[,]+");
					for (int i1 = 0; i1 < stringarray.length; i1++) {
						com = new AgentCommunication(stringarray[i1], 5557);

						String responce = com.requestFor("ACTIONSENDERRULE=" + array2.toString());

						Thread.sleep(1000);

						// //System.out.println("Responce :- " + responce);
					}
				} catch (Exception e) {
					// //System.out.println("Communication with rule:= " + e);
					e.printStackTrace();
				}

			}
		}

		catch (Exception e) {
			// //System.out.println("Exception in save login=" + e);
			e.printStackTrace();
		}

		return result;
	}

	@Override
	public String Saveruleupdate(String rulename, String setsource, String eventtype, String hrs, String minutes,
			String action1, String source_ip, String source_port, String event_flow, String count,
			String timepickerfrom, String timepickerto, String actionName) {
		String result = null;
		String responce = null;
		String exsiting_rule = "NA";
		JSONArray array2 = new JSONArray();
		AgentCommunication com = null;
		try {

			ProjectionList proList = Projections.projectionList();
			proList.add(Projections.property("rule_name"), "rule_name");

			Criteria detailscriteria = getSession().createCriteria(add_rule.class).setProjection(proList);
			detailscriteria.add(Restrictions.eq("rule_name", rulename));
			@SuppressWarnings("unchecked")
			List<rule_addupdate> data = detailscriteria
					.setResultTransformer(Transformers.aliasToBean(rule_addupdate.class)).list();
			for (rule_addupdate all : data) {
				// //System.out.println("Rulee : " + all.getRule_name());
				exsiting_rule = "true";
			}

			int final_count = Integer.parseInt(count);
			int i = 0;
			if (!exsiting_rule.equalsIgnoreCase("true")) {

				rule_addupdate saveLogin1 = null;
				saveLogin1 = new rule_addupdate();

				saveLogin1.setRule_name(rulename);
				saveLogin1.setDevice_source(setsource);
				saveLogin1.setAction(action1);
				saveLogin1.setSource_ip(source_ip);
				saveLogin1.setSource_port(source_port);
				// saveLogin1.setDestination_ip(destination_ip);
				// saveLogin1.setDestination_port(destination_port);
				saveLogin1.setEvent(event_flow);
				saveLogin1.setEventtype(eventtype);
				saveLogin1.setCount(final_count);
				saveLogin1.setInterval_timefrom(timepickerfrom);
				saveLogin1.setInterval_timeto(timepickerto);
				saveLogin1.setAction_name(actionName);
				saveLogin1.setHours(hrs);
				saveLogin1.setMinutes(minutes);
				// //System.out.println("SaveLogin values: " + saveLogin1);

				try {
					getSession().persist(saveLogin1);
					result = "success";
				} catch (Exception e) {
					// //System.out.println("Exception in save login=" + e);
					e.printStackTrace();
				}
				try {
					JSONObject jobj = new JSONObject();
					jobj.put("rulename", rulename);
					jobj.put("count", final_count);
					jobj.put("for_ip", setsource);
					jobj.put("action", action1);
					jobj.put("source_ip", source_ip);
					jobj.put("source_port", source_port);
					// jobj.put("destination_ip", destination_ip);
					// jobj.put("destination_port", destination_port);
					jobj.put("event", event_flow);
					jobj.put("eventtype", eventtype);
					jobj.put("actionname", actionName);
					jobj.put("timepickerfrom", timepickerfrom);
					jobj.put("timepickerto", timepickerto);
					jobj.put("hours", hrs);
					jobj.put("minutes", minutes);

					array2.put(jobj);
					String[] stringarray = setsource.split("[,]+");
					for (int i1 = 0; i1 < stringarray.length; i1++) {
						com = new AgentCommunication(stringarray[i1], 5557);

						responce = com.requestFor("ACTIONSENDERRULE=" + array2.toString());

						Thread.sleep(1000);

					}
				} catch (Exception e) {
					// //System.out.println("Communication with rule:= " + e);
					e.printStackTrace();
				}

			}
		}

		catch (Exception e) {
			// System.out.println("Exception in Saveruleupdate=" + e);
			e.printStackTrace();
		}
		//// System.out.println("Responce :- " + responce);
		return result;
	}

	@Override
	public String Saverule11(String rulename, String setsource, String eventtype, String hrs, String minutes,
			String action1, String source_ip, String source_port, String eventtype1, String count,
			String timepickerfrom, String timepickerto, String actionName, String user, String pass, String user1,
			String pass1, String event_flow, String application_name) {
		String result = null;
		String exsiting_rule = "NA";
		JSONArray array2 = new JSONArray();
		AgentCommunication com = null;
		try {

			ProjectionList proList = Projections.projectionList();
			proList.add(Projections.property("rule_name"), "rule_name");

			Criteria detailscriteria = getSession().createCriteria(create_rule.class).setProjection(proList);
			detailscriteria.add(Restrictions.eq("rule_name", rulename));
			@SuppressWarnings("unchecked")
			List<create_rule> data = detailscriteria.setResultTransformer(Transformers.aliasToBean(create_rule.class))
					.list();
			for (create_rule all : data) {
				// //System.out.println("Rulee : " + all.getRule_name());
				exsiting_rule = "true";
				result = "duplicate";
			}

			int final_count = Integer.parseInt(count);
			int i = 0;
			if (!exsiting_rule.equalsIgnoreCase("true")) {

				create_rule saveLogin1 = null;
				saveLogin1 = new create_rule();
				if (application_name.equals("NA")) {
					application_name = "NA";
				} else {
					if (application_name.contains(".exe")) {
						application_name = application_name;
					} else {
						application_name = application_name + ".exe";
					}
				}
				saveLogin1.setRule_name(rulename);
				saveLogin1.setDevice_source(setsource);
				saveLogin1.setAction(action1);
				saveLogin1.setSource_ip(source_ip);
				saveLogin1.setSource_port(source_port);
				saveLogin1.setEvent(event_flow);
				saveLogin1.setEventtype(eventtype);
				saveLogin1.setSubeventtype(eventtype1);
				saveLogin1.setCount(final_count);
				saveLogin1.setInterval_timefrom(timepickerfrom);
				saveLogin1.setInterval_timeto(timepickerto);
				saveLogin1.setAction_name(actionName);
				saveLogin1.setHours(hrs);
				saveLogin1.setMinutes(minutes);
				saveLogin1.setUsername(user);
				saveLogin1.setPassword(pass);
				saveLogin1.setUsernamereset(user1);
				saveLogin1.setPasswordreset(pass1);
				saveLogin1.setApplication_name(application_name);
				// //System.out.println("SaveLogin values: " + saveLogin1);

				try {
					getSession().persist(saveLogin1);
					result = "success";
				} catch (Exception e) {
					// //System.out.println("Exception in save login=" + e);
					e.printStackTrace();
				}
				try {
					JSONObject jobj = new JSONObject();
					jobj.put("rulename", rulename);
					jobj.put("count", count);
					jobj.put("for_ip", setsource);
					jobj.put("action", action1);
					jobj.put("source_ip", source_ip);
					jobj.put("source_port", source_port);
					jobj.put("event", event_flow);
					jobj.put("eventtype", eventtype);
					jobj.put("subeventtype", eventtype1);
					jobj.put("actionname", actionName);
					jobj.put("timepickerfrom", timepickerfrom);
					jobj.put("timepickerto", timepickerto);
					jobj.put("hours", hrs);
					jobj.put("minutes", minutes);
					jobj.put("username", user);
					jobj.put("password", pass);
					jobj.put("usernamereset", user1);
					jobj.put("passwordreset", pass1);
					jobj.put("application_name", application_name);

					array2.put(jobj);
					String[] stringarray = setsource.split("[,]+");
					for (int i1 = 0; i1 < stringarray.length; i1++) {
						com = new AgentCommunication(stringarray[i1], 5557);

						String responce = com.requestFor("ACTIONSENDERRULE=" + array2.toString());

						Thread.sleep(1000);

						// //System.out.println("Responce :- " + responce);
					}
				} catch (Exception e) {
					// //System.out.println("Communication with rule:= " + e);
					e.printStackTrace();
				}

			}
		}

		catch (Exception e) {
			// //System.out.println("Exception in save login=" + e);
			e.printStackTrace();
		}

		return result;
	}

	@Override
	public JSONArray viewaRuleTreedao() {
		/// //System.out.println("Inside getAuthorizeTreeDetails Method");
		org.json.JSONArray finalarray = new org.json.JSONArray();
		org.json.JSONArray finalarray_region = new org.json.JSONArray();
		List<String> values = new ArrayList<String>();
		// JSONObject object = null;
		org.json.JSONArray array = new org.json.JSONArray();
		String rule = null;
		String param = null;

		String severity = "NA";

		int parent_value = 0;
		int idcount = 0;
		int idvalue = 10000;
		double idcount1 = 0.0;
		double idcount12 = 1.0;

		JSONObject object = null;
		Map<String, List<String>> hm = new HashMap<String, List<String>>();
		HashMap<String, String> map = new HashMap<>();
//		try {
//			
//
//					Query query1 = getSession()
//							.createSQLQuery("select  param,rule ,count(rule) FROM siem_rule  group by param");
//					@SuppressWarnings("unchecked")
//					List<Object[]> lis1 = query1.list();
//					////System.out.println("The List :- " + lis1.toString());
//					for (Object[] objects1 : lis1) {
//
//						param = objects1[0].toString();
//
//						//map.put("parent1",objects1[1].toString() );
//						
//						//values.add(objects1[1].toString());
//						
//						if(map.containsKey(objects1[1].toString())) {
//							String oldString=map.get(objects1[1].toString());
//							map.put(objects1[1].toString(), oldString+"~"+param);
//						}else {
//							map.put(objects1[1].toString(), param);
//						}
//					
//						//values.add("Value 2");
//						//hm.put("Key1", values);
////							JSONObject object = new JSONObject();
////							object.put("parent", objects1[1].toString());
////							object.put("text",  objects1[1].toString() + "(" +  objects1[2].toString() + ")");
////							object.put("mainName",  objects1[0].toString());
////							array.put(object);
//							
//
//														}
//					
//					
//					for( Entry<String, String> entry : map.entrySet() ) {
//			    		//System.out.println( "data " + entry.getKey() + " --> " + entry.getValue());
//			    		JSONObject object = new JSONObject();
//			    		object.put(entry.getKey() , entry.getValue());
//			    		array.put(object);
//	                        }
//				//}
//					
//														
//					////System.out.println("hashmap:="+map.get("Authentication"));								
//////System.out.println("hashmap:="+hm.get("key1"));
//
//										
//
//												
//
//										
//										
//
//										
//
//			
////					if (ip_id_value == 0) {
////					} else {
////						
////						
////						//object.put("id", rule);
////						object.put("parent",rule);
////						object.put("text", rule + "(" + ip_id_value + ")");
////						object.put("mainName", array1);
////				
////						array.put(object);
////
////						ip_id_value = 0;
////					}
//
//			
//				
//				//finalarray_region.put(array1);
//				////System.out.println("finalarray_region " + finalarray_region);
//			
//			//}
//		} catch (Exception e) {
//			System.err.println("normal Exception in autorizetree dao" + e);
//			e.printStackTrace();
//		}

		// //System.out.println("finalarray_region :: " + finalarray_region);
		try {

			Query query1 = getSession().createSQLQuery("select  distinct rule  FROM siem_rule");

			List<siem_rule> dataList = query1.list();
			object = new JSONObject();
			object.put("id", String.valueOf(0));
			object.put("name", "Rules");
			object.put("parent", "");
			array.put(object);
			for (int i = 0; i < dataList.size(); i++) {

				idcount = idcount + 1;
				// rule =dataList.get(i).toString();
				parent_value = 0;
				object = new JSONObject();
				object.put("id", String.valueOf(idcount));
				object.put("name", dataList.get(i));
				object.put("parent", String.valueOf(parent_value));
				array.put(object);

				Query query11 = getSession().createSQLQuery(
						"select  distinct severity,rule  FROM siem_rule where rule='" + dataList.get(i) + "'");

				List<Object[]> lis1 = query11.list();
//				////System.out.println("The List :- " + lis1.toString());
				for (Object[] objects1 : lis1) {
					idcount1 = idcount1 + 0.1;
					int severityint = Integer.parseInt(objects1[0].toString());
					// //System.out.println("severityint="+severityint);
					if (severityint < 4) {
						// //System.out.println("low");
						severity = "Low";
					} else if (severityint >= 4 && severityint <= 6) {
						// //System.out.println("medium");
						severity = "Medium";
					} else {
						// //System.out.println("High");
						severity = "High";
					}
					object = new JSONObject();
					object.put("id", String.valueOf(idcount1));
					object.put("name", severity);
					object.put("parent", String.valueOf(idcount));
					array.put(object);
					Query query12 = getSession()
							.createSQLQuery("select  distinct param  FROM siem_rule where severity='" + objects1[0]
									+ "' and rule='" + dataList.get(i) + "'");

					List<siem_rule> dataList12 = query12.list();

					for (int i12 = 0; i12 < dataList12.size(); i12++) {
						idcount12 = idcount12 + 0.1;
						idvalue = idvalue + 1;

						object = new JSONObject();
						object.put("id", String.valueOf(idcount12));
						object.put("name", dataList12.get(i12));
						object.put("parent", String.valueOf(idcount1));
						object.put("value", idvalue);
						array.put(object);
					}
				}

			}

			// //System.out.println("array of rule" + array);

		} catch (Exception e) {
			// System.err.println("normal Exception in autorizetree dao" + e);
			e.printStackTrace();
		}

		return array;
	}

	@Override
	public JSONArray getOnClickInfoDao(String rule) {
		JSONArray array1 = new JSONArray();
		try {

			// //System.out.println("The type in DaoImpl is :- " + rule);

			Criteria crit = getSession().createCriteria(siem_rule.class);
			ProjectionList proList = Projections.projectionList();
			proList.add(Projections.property("rule"));
			proList.add(Projections.property("param"));
			proList.add(Projections.property("severity"));
			proList.add(Projections.property("message"));

			if (rule.equals("all")) {

			} else {

				crit.add(Restrictions.eq("rule", rule));

			}

			crit.setProjection(proList);

			@SuppressWarnings("unchecked")
			List<Object[]> lis = crit.list();

			for (Object[] objects : lis) {

				JSONObject jsonrow = new JSONObject();
				jsonrow.put("rule", objects[0]);
				jsonrow.put("param", objects[1]);
				jsonrow.put("severity", objects[2]);

				jsonrow.put("message", objects[3]);

				array1.put(jsonrow);
			}
		} catch (Exception e) {
			// //System.out.println("[Error Geting Onclick info DaoIMPL ]" + e);
			e.printStackTrace();
		}
		return array1;
	}

	@Override
	public JSONArray geteventcountlist1() {

		JSONArray array = new JSONArray();
		JSONArray array11 = new JSONArray();

		List<Object[]> lis1 = new ArrayList<>();
		try {

			Session s = getSession();

			Criteria crit = getSession().createCriteria(siem_rule.class);
			ProjectionList proListt = Projections.projectionList();
			// proListt.add(Projections.property("r_time"));
			proListt.add(Projections.property("rule"));
			proListt.add(Projections.count("rule"));
			proListt.add(Projections.groupProperty("rule"));
			// crit.addOrder(Order.desc("l_threat"));

			crit.setProjection(proListt);

			lis1 = crit.list();

			for (Object[] objects1 : lis1) {

				JSONArray array1 = null;
				array1 = new JSONArray();

				array1.put(objects1[0]);
				array1.put(objects1[1]);
				array11.put(array1);

			}

		} catch (Exception e) {
			// //System.out.println("Exception in eventcount method: " + e);
			e.printStackTrace();
		}
		// //System.out.println("jsonarray" + array11);
		return array11;
	}

	@Override
	public JSONArray viewBlacklistedIP() {
		// TODO Auto-generated method stub
		List<add_Sourceip> finalList = new ArrayList();
		JSONArray jarray = new JSONArray();
		JSONArray array1 = new JSONArray();
		// //System.out.println("Inside the getthreatdetails...!!!");
		try {
			// //System.out.println("Before Projection List ");
			Session s = getSession();
			// //System.out.println("s =" + s);
			Criteria crit = getSession().createCriteria(add_Sourceip.class);
			crit = crit.setProjection(Projections.projectionList().add(Projections.property("sr_no"))
					.add(Projections.property("source_ip")));
			@SuppressWarnings("unchecked")
			List<Object[]> lis = crit.list();
			for (Object[] objects : lis) {
				JSONArray jarray1 = null;
				jarray1 = new JSONArray();
				jarray1.put(objects[0].toString());
				jarray1.put(objects[1].toString());
				jarray.put(jarray1);
			}
		} catch (Exception e) {
			// //System.out.println("Exception in viewBlacklistedIP DaoImpl method: " + e);
			e.printStackTrace();
		}
		// //System.out.println("jsonarray" + jarray);
		return jarray;
	}

	@Override
	public String addFilterupdate(String eventsource, String custome_source_ip) {
		String result = null;
		String responce = null;
		String exsiting_rule = "NA";
		JSONArray array2 = null;
		AgentCommunication com = null;
		int i = Integer.parseInt(AppData.LOGGER_PORT);
		// //System.out.println("custome_source_ip " + custome_source_ip + " " +
		// "eventsource " + eventsource);
		try {

//			ProjectionList proList = Projections.projectionList();
//			proList.add(Projections.property("custome_source_ip"), "custome_source_ip");
//
//			Criteria detailscriteria = getSession().createCriteria(add_filter.class).setProjection(proList);
//			detailscriteria.add(Restrictions.eq("custome_source_ip", custome_source_ip));

			try {
				array2 = new JSONArray();
				JSONObject jobj = new JSONObject();
				jobj.put("policyname", "filterData");
				jobj.put("severity", "any");
				jobj.put("destination_ip", "NA");
				jobj.put("source_ip", custome_source_ip);
				jobj.put("action", "drop");

				array2.put(jobj);

				int sr_no = 0;

				add_filter saveLogin1 = null;
				saveLogin1 = new add_filter();
				sr_no++;
				// saveLogin1.setSr_no(sr_no);
				saveLogin1.setCustome_source_ip(custome_source_ip);
				saveLogin1.setEvent_source(eventsource);
				saveLogin1.setJsonType(array2.toString());
				// //System.out.println("AddFilter SaveLogin values: " + saveLogin1);
				getSession().save(saveLogin1);

				result = "success";

				String[] stringarray = eventsource.split("[,]+");
				for (int i1 = 0; i1 < stringarray.length; i1++) {
					com = new AgentCommunication(stringarray[i1], i);
					// //System.out.println("com is== " + com);

					responce = com.requestFor("ACTION_POLICY=" + array2.toString());

					Thread.sleep(1000);

				}

			} catch (Exception e) {
				// //System.out.println("Communication with AddFilter:= " + e);
				e.printStackTrace();
			}

		}

		catch (Exception e) {
			// //System.out.println("Exception in AddFilter=" + e);
			e.printStackTrace();
		}
		// //System.out.println("Responce of AddFilter:- " + responce);
		return responce;
	}

	@Override
	public JSONArray addFilterList() {
		// TODO Auto-generated method stub
		List<add_filter> finalList = new ArrayList();
		JSONArray jarray = new JSONArray();
		JSONArray array1 = new JSONArray();
		// //System.out.println("Inside the addFilterList...!!!");
		try {
			// //System.out.println("Before Projection List ");
			Session s = getSession();
			// //System.out.println("s =" + s);
			Criteria crit = getSession().createCriteria(add_filter.class);
			crit = crit.setProjection(Projections.projectionList().add(Projections.property("sr_no"))
					.add(Projections.property("custome_source_ip")).add(Projections.property("event_source")));
			@SuppressWarnings("unchecked")
			List<Object[]> lis = crit.list();
			for (Object[] objects : lis) {
				JSONArray jarray1 = null;
				jarray1 = new JSONArray();
				jarray1.put(objects[0].toString());
				jarray1.put(objects[2].toString());
				jarray1.put(objects[1].toString());
				jarray1.put(
						"<button class='btn btn-info' data-toggle='modal' data-target='#editUser' onclick='editUserDetails(\""
								+ objects[0].toString() + "_" + objects[2].toString() + "_" + objects[1].toString()
								+ "\")'><i class='mdi mdi-table-edit'></i></button> &nbsp;&nbsp;"
								+ "&nbsp;<button class='btn btn-danger' data-toggle='modal' data-target='#deleteUser' onclick='deleteUser(\""
								+ objects[0].toString() + "\")'><i class='mdi mdi-delete'></button>");
				jarray.put(jarray1);
			}
		} catch (Exception e) {
			// //System.out.println("Exception in addFilterList DaoImpl method: " + e);
			e.printStackTrace();
		}
		// //System.out.println("jsonarray addFilterList" + jarray);
		return jarray;
	}

	@Override
	public String updateEditFilterIP(String srnoEdit, String eventSrcEdit, String custIpEdit) {
		String result = null;
		JSONArray array2 = null;
		AgentCommunication com = null;
		String responce = null;
		int i2 = Integer.parseInt(AppData.LOGGER_PORT);
		try {

			JSONArray jsarray = null;
			Query q = getSession().createQuery(
					"Update add_filter set event_source=:event_src,custome_source_ip=:cust_ip where SR_NO=:srno");

			q.setParameter("event_src", eventSrcEdit);
			q.setParameter("cust_ip", custIpEdit);
			q.setParameter("srno", srnoEdit);

			int i = q.executeUpdate();

			if (i != 0) {
				// //System.out.println("inside add user");
				result = "success";
			} else {
				result = "error";
			}
			// }

			try {
				array2 = new JSONArray();
				JSONObject jobj = new JSONObject();
				jobj.put("policyname", "filterData");
				jobj.put("severity", "any");
				jobj.put("destination_ip", "NA");
				jobj.put("source_ip", custIpEdit);
				jobj.put("action", "drop");

				array2.put(jobj);
				result = "success";

				String[] stringarray = eventSrcEdit.split("[,]+");
				for (int i1 = 0; i1 < stringarray.length; i1++) {
					com = new AgentCommunication(stringarray[i1], i2);

					responce = com.requestFor("ACTION_POLICY=" + array2.toString());

					Thread.sleep(1000);

				}

			} catch (Exception e) {
				// TODO: handle exception
			}
		} catch (Exception e) {
			e.printStackTrace();

		}
		// //System.out.println("result updateEditFilterIP " + result);
		return result;

	}

	@Override
	public JSONArray connectorsList() {
		// TODO Auto-generated method stub
		List<connector_manager> finalList = new ArrayList();
		JSONArray jarray = new JSONArray();
		JSONArray array1 = new JSONArray();
		// //System.out.println("Inside the connectorsList...!!!");
		try {
			// //System.out.println("Before Projection List ");
			Session s = getSession();
			// //System.out.println("s =" + s);
			Criteria crit = getSession().createCriteria(connector_manager.class);
			crit = crit.setProjection(Projections.projectionList().add(Projections.property("sr_no"))
					.add(Projections.property("connector_name")));
			@SuppressWarnings("unchecked")
			List<Object[]> lis = crit.list();
			for (Object[] objects : lis) {
				JSONArray jarray1 = null;
				jarray1 = new JSONArray();
				jarray1.put(objects[0].toString());
				jarray1.put(objects[1].toString());
				jarray.put(jarray1);
			}
		} catch (Exception e) {
			// //System.out.println("Exception in connectorsList DaoImpl method: " + e);
			e.printStackTrace();
		}
		// //System.out.println("jsonarray" + jarray);
		return jarray;
	}

	@Override
	public JSONArray connectorsListfornode() {
		List<connector_manager> finalList = new ArrayList();
		JSONArray jarray = new JSONArray();
		JSONArray array1 = new JSONArray();
		// //System.out.println("Inside the connectorsListfornode...!!!");
		try {
			// //System.out.println("Before Projection List ");
			Session session = getSession();

			Query query = session.createQuery("SELECT distinct(connector_name) FROM connector_manager");
			List<connector_manager> dataList = query.list();

			for (int i = 0; i < dataList.size(); i++) {
				JSONArray arrayput = new JSONArray();
				arrayput.put(dataList.get(i));
				jarray.put(arrayput);
			}
		} catch (Exception e) {
			// //System.out.println("Exception in connectorsList DaoImpl method: " + e);
			e.printStackTrace();
		}
		// //System.out.println("jsonarray" + jarray);
		return jarray;
	}

	@Override
	public JSONArray getlicnseData() {
		// TODO Auto-generated method stub
		JSONArray array = null;
		try {
			array = new JSONArray();
			List<License_Pj> license_Pj_List = getSession().createQuery("from License_Pj").list();
			for (License_Pj license_Pj : license_Pj_List) {
				JSONObject obj = new JSONObject();
				obj.put("License_Key", license_Pj.getLicense_Key());
				obj.put("company_name", license_Pj.getCompany_name());
				obj.put("pricing_plan", license_Pj.getPricing_plan());
				array.put(obj);

			}
		} catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
		// //System.out.println("getlicnseData == " + array);
		return array;

	}

	@Override
	public JSONArray getcompanytest() {

		// TODO Auto-generated method stub
		JSONArray array = null;
		try {
			array = new JSONArray();
			List<License_Pj> license_Pj_List = getSession().createQuery("from License_Pj").list();
			for (License_Pj license_Pj : license_Pj_List) {
				JSONObject obj = new JSONObject();

				obj.put("company_name", license_Pj.getCompany_name());

				array.put(obj);

			}
		} catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
		// //System.out.println("getcompanytest == " + array);
		return array;
	}

	@Override
	public JSONArray getuseractive() {
		// TODO Auto-generated method stub
		JSONArray array1 = new JSONArray();
		try {
			// License Count
			Query licenseQuery = getSession().createSQLQuery("SELECT COUNT(Company_name) FROM license_pj");

			List<Object> licenseList = licenseQuery.list();
			String licenseCount = "";
			for (int i = 0; i < licenseList.size(); i++) {
				licenseCount = licenseList.get(i).toString();
			}

			// //System.out.println("licenseCount == " + licenseCount);
//			  String licenseCount = (String) licenseQuery.uniqueResult();
//			String licenseCount = "";
//			for (Object objects : licenseList) {
////				JSONArray jarray1 = null;
////				jarray1 = new JSONArray();
////				jarray1.put(objects[0].toString());
////				jarray1.put(objects[1].toString());
////				array1.put(jarray1);
//				licenseCount = objects[0];
//			}

			// Add device count
			Query deviceQuery = getSession().createSQLQuery(
					"SELECT count(a.customer) FROM add_device a INNER JOIN license_pj l ON a.customer = l.Company_name");
			List<Object> deviceCountlist = deviceQuery.list();
			String deviceCount = "";
			for (int i = 0; i < deviceCountlist.size(); i++) {
				deviceCount = deviceCountlist.get(i).toString();
			}

			JSONObject resultJson = new JSONObject();
			resultJson.put("licenseCount", licenseCount);
			resultJson.put("deviceCount", deviceCount);
			array1.put(resultJson);

		} catch (Exception e) {
			e.printStackTrace();
		}
		// //System.out.println("array1 " + array1);
		return array1;
	}

	@Override
	public JSONArray resultListofJquery(String jData) {
		// //System.out.println("AdminDaoImpl resultListofJquery@@ " + jData);
		JSONArray array = null;
		JSONArray arr = null;

		try {
			array = new JSONArray();

			List<Object[]> list = null;

//			String default_parameter = getWhereCondition(jData);
//			parameter = getQuerydata(id, value, operator, condition);
			list = getSession().createSQLQuery(
					"select ip_address,l_datasource,l_destination_ip,l_destination_port,l_level,l_msg,l_param,"
							+ "l_protocol,l_rawmsg,l_severity,l_source_ip,l_source_port,l_subtype,l_threat,l_value "
							+ "from device_all_syslogs where ")
					.list();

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
				array.put(array1);
			}

		} catch (

		Exception e) {
			// //System.out.println("ERROR in resultListofJquery" + e);
			e.printStackTrace();
		}
		// //System.out.println("array of resultListofJquery " + array);
		return array;
	}

	private String getWhereCondition(String jData, String timeperiod) {
		String finalparam = "";

		// //System.out.println("timeperiod is:: " + timeperiod);
		try {
			// org.json.JSONObject jobj = null;
			// jobj = new org.json.JSONObject(jData);

			JSONArray ruleAaaray = new JSONArray(jData);
//			//System.out.println("ruleAaaray@@ " + ruleAaaray + " condition " + condition);
			// //System.out.println("ruleAaaray@@ " + ruleAaaray);
			String id = "";
			String operator = "";
			String value = "";
			String column = "";
			List<Object[]> list = null;
			String parameter = null;
			String condition = "";

			int count = 0;
			for (int i = 0; i < ruleAaaray.length(); i++) {
				count++;
				org.json.JSONObject ruleObj = ruleAaaray.getJSONObject(i);
				// //System.out.println("ruleObj@@ " + ruleObj);

				id = "";
				operator = "";
				value = "";
				column = "";

				// String field = ruleObj.getString("field");
				// String type = ruleObj.getString("type");
				// String input = ruleObj.getString("input");
				// operator = ruleObj.getString("operator");

//				value = ruleObj.getString("value");

				if (ruleObj.isNull("id") || ruleObj.get("id").equals(null)) {

				} else {

					column = ruleObj.getString("id");
					id = column;
					switch (id) {
					case "IPAddress":
						id = "ip_address";
						break;

					case "DataSource":
						id = "l_datasource";
						break;

					case "DestinationIP":
						id = "l_destination_ip";
						break;
					case "DestinationPort":
						id = "l_destination_port";
						break;
					case "Facility":
						id = "l_facility";
						break;
					case "Level":
						id = "l_severity";
						break;
					case "Message":
						id = "l_msg";
						break;
					case "Parameter":
						id = "l_param";
						break;
					case "Protocol":
						id = "l_protocol";
						break;
					case "SourceIP":
						id = "l_source_ip";
						break;
					case "SourcePort":
						id = "l_source_port";
						break;
					case "Threat":
						id = "l_threat";
						break;
					case "Type":
						id = "l_type";
						break;
					case "Value":
						id = "l_value";
						break;

					}

				}

				if (ruleObj.isNull("operator") || ruleObj.get("operator").equals(null)) {

				} else {

					operator = ruleObj.getString("operator");

				}

				if (ruleObj.isNull("value") || ruleObj.get("value").equals(null)) {

				} else {

					value = ruleObj.getString("value");

					if (value.contains("\"")) {

						value = value.replace("\"", "");
						// //System.out.println("value@@ " + value);
					}

				}
				if (ruleObj.isNull("condition") || ruleObj.get("condition").equals(null)) {

				} else {

					condition = ruleObj.getString("condition");

				}

				// //System.out.println(" id " + id);
				// //System.out.println(" operator " + operator);
				// //System.out.println(" condition " + condition);
				// //System.out.println(" value " + value);
				try {
					String sign = operator;
					switch (sign) {
					case "equal":
						sign = "=";
						break;
					case "not_equal":
						sign = "<>";
						break;

					case "in":
						sign = "IN";
						break;
					case "not_in":
						sign = "NOT IN";
						break;

					case "begins_with":
						sign = "LIKE";
						break;
					case "not_begins_with":
						sign = "NOT LIKE";
						break;

					case "contains":
						sign = "LIKE";
						break;
					case "not_contains":
						sign = "NOT LIKE";
						break;

					case "ends_with":
						sign = "LIKE";
						break;
					case "not_ends_with":
						sign = "NOT LIKE";
						break;
					case "is_empty":
						sign = "IS NULL";
						break;
					case "is_not_empty":
						sign = "IS NOT NULL";
						break;
					case "is_null":
						sign = "IS NULL";
						break;
					case "is_not_null":
						sign = "IS NOT NULL";
						break;
					}

					if (value.trim().length() != 0) {

//						if (value.contains(" ")) {
//							
//							String strValues[] = value.split(" ");
//							////System.out.println("strValues[] :: "+Arrays.toString(strValues));
//							
//						
//							if (strValues.length != 0) {
//								value = "";
//								
//								for (int s = 0; s < strValues.length; s++) {
//
//									value += ("%" + strValues[s]);
//									
//								}
//
//							}
//
//							if (!value.endsWith("%")) {
//
//								value += "%";
//								
//							}
//
//						} 

						if (value.contains(" ")) {

						}

						else {

							if (sign.equalsIgnoreCase("LIKE") || sign.equalsIgnoreCase("NOT LIKE")) {

								if (value.startsWith("")) {

									// //System.out.println("inside startWith");
									value = "%" + value;
								}

								if (value.endsWith("")) {

									// //System.out.println("inside endsWith");
									value = value + "%";
								}
							}

						}

					}

					if (operator.equalsIgnoreCase("equal")) {
						if (count == 1) {
							finalparam = "" + id + " " + sign + " '" + value + "'";
							// //System.out.println("finalparam :::"+finalparam); //finalparam :::l_param =
							// '%Time%Event%'
						} else {
							finalparam += " " + condition + " " + id + " " + sign + " '" + value + "' ";
						}

					} else if (operator.equalsIgnoreCase("not_equal")) {
						if (count == 1) {
							finalparam = "" + id + " " + sign + " '" + value + "'";
						} else {
							finalparam += " " + condition + " " + id + " " + sign + " '" + value + "'  ";
						}

					} else if (operator.equalsIgnoreCase("IN")) {

						String values = value.replaceAll(",", "','");
						// String p=value.replaceAll(",", "'p'");
						//// System.out.println("values :::" + values);
						// //System.out.println("p :::"+p);

						if (count == 1) {
							finalparam = "" + id + " " + sign + " ('" + values + "')";
						} else {
							finalparam += " " + condition + " " + id + " " + sign + " ('" + values + "')  ";
						}

					} else if (operator.equalsIgnoreCase("not_in")) {

						String values = value.replaceAll(",", "','");

						if (count == 1) {
							finalparam = "" + id + " " + sign + " ('" + values + "')";
						} else {
							finalparam += " " + condition + " " + id + " " + sign + " ('" + values + "')  ";
						}

					} else if (operator.equalsIgnoreCase("begins_with")) {
						if (count == 1) {
							finalparam = "" + id + " " + sign + " '" + value + "%'";
						} else {
							finalparam += " " + condition + " " + id + " " + sign + " '" + value + "%'";
						}

					} else if (operator.equalsIgnoreCase("not_begins_with")) {
						if (count == 1) {
							finalparam = "" + id + " " + sign + " '" + value + "%'";
						} else {
							finalparam += " " + condition + " " + id + " " + sign + " '" + value + "%'";
						}

					} else if (operator.equalsIgnoreCase("contains")) {
						if (count == 1) {
							finalparam = "" + id + " " + sign + " '" + value + "'";
						} else {
							finalparam += " " + condition + " " + id + " " + sign + " '" + value + "'";
						}

					} else if (operator.equalsIgnoreCase("not_contains")) {
						if (count == 1) {
							finalparam = "" + id + " " + sign + " '" + value + "'";
						} else {
							finalparam += " " + condition + " " + id + " " + sign + " '" + value + "'";
						}

					} else if (operator.equalsIgnoreCase("ends_with")) {
						if (count == 1) {
							finalparam = "" + id + " " + sign + " '%" + value + "'";
						} else {
							finalparam += " " + condition + " " + id + " " + sign + " '%" + value + "'";
						}

					} else if (operator.equalsIgnoreCase("not_ends_with")) {
						if (count == 1) {
							finalparam = "" + id + " " + sign + " '%" + value + "'";
						} else {
							finalparam += " " + condition + " " + id + " " + sign + " '%" + value + "'";
						}

					} else if (operator.equalsIgnoreCase("is_null")) {
						if (count == 1) {
							finalparam = "" + id + " " + sign + "";
						} else {
							finalparam += " " + condition + " " + id + " " + sign + "";
						}

					} else if (operator.equalsIgnoreCase("is_not_null")) {
						if (count == 1) {
							finalparam = "" + id + " " + sign + "";
						} else {
							finalparam += " " + condition + " " + id + " " + sign + "";
						}

					} else if (operator.equalsIgnoreCase("is_empty")) {
						if (count == 1) {
							finalparam = "" + id + " " + sign + "";
						} else {
							finalparam += " " + condition + " " + id + " " + sign + "";
						}

					} else if (operator.equalsIgnoreCase("is_not_empty")) {
						if (count == 1) {
							finalparam = "" + id + " " + sign + "";
						} else {
							finalparam += " " + condition + " " + id + " " + sign + "";
						}

					}

				} catch (Exception e) {
					// //System.out.println("ERROR in getQuerydata== " + e);
					e.printStackTrace();
				}
			}

		} catch (Exception e) {
			e.printStackTrace();
			// //System.out.println("[ERROR] IN getWhereCondition" + e);
		}

		// //System.out.println("[INFO] final parameter string " + finalparam);
		return finalparam;
	}

	@Override
	public JSONArray resultListforQueryBuilder(String jData, String timeperiod, String range, String range1,
			String parameter) {
		// //System.out.println("inside resultListforQueryBuilder " + jData);
		JSONArray jarray = null;
		jarray = new JSONArray();
		HashMap<String, String> hm = DeviceType.hm;
		int percentage = 0;
		double total_per = 0.0;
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

			int range0 = Integer.parseInt(range);
			int range3 = Integer.parseInt(range1);
			List<Object[]> list = null;
			String default_parameter = getWhereCondition(jData, timeperiod);

			//// System.out.println("wherecondition ::: " + jData);

//			String default_parameter = getWhereCondition(jData);
//			parameter = getQuerydata(id, value, operator, condition);

			/*
			 * //System.out.println("Query is: " +
			 * "SELECT r_time,ip_address,l_source_ip,l_source_port,l_destination_ip,l_destination_port,l_param,l_value,l_count\r\n"
			 * +
			 * ",l_msg,l_threat,l_level,l_protocol,sr_no,tip_id,l_severity FROM siem_events_merged_all where "
			 * + default_parameter + "");
			 */
			String DBType = environment.getRequiredProperty("jdbc.url");
			if (timeperiod.isEmpty() || timeperiod.equalsIgnoreCase("null") || timeperiod == null
					|| timeperiod.equalsIgnoreCase(" ")) {

			} else {
				if (timeperiod.equalsIgnoreCase("Last 10 Minutes")) {

					if (DBType.contains("mysql")) {
						list = getSession().createSQLQuery(
								"SELECT r_time,ip_address,l_source_ip,l_source_port,l_destination_ip,l_destination_port,l_param,l_value,l_count\r\n"
										+ ",l_msg,l_threat,l_level,l_protocol,sr_no,tip_id,l_severity FROM siem_events_merged_all where "
										+ default_parameter
										+ " AND r_time > now() - INTERVAL 10 MINUTE AND ip_address in ("
										+ ipaddresslist1.toString().replace("[", "").replace("]", "") + ") LIMIT  "
										+ range0 + "," + range3 + "")
								.list();
					} else {
						list = getSession().createSQLQuery(
								"SELECT r_time,ip_address,l_source_ip,l_source_port,l_destination_ip,l_destination_port,l_param,l_value,l_count\r\n"
										+ ",l_msg,l_threat,l_level,l_protocol,sr_no,tip_id,l_severity FROM siem_events_merged_all where "
										+ default_parameter
										+ " AND r_time between dateadd(minute, -10, getdate()) and getdate() AND ip_address in ("
										+ ipaddresslist1.toString().replace("[", "").replace("]", "")
										+ ") ORDER BY SR_NO  OFFSET " + range0 + " ROWS FETCH NEXT " + range3
										+ " ROWS ONLY")
								.list();
					}
				} else if (timeperiod.equalsIgnoreCase("Last 30 Minutes")) {
					if (DBType.contains("mysql")) {
						list = getSession().createSQLQuery(
								"SELECT r_time,ip_address,l_source_ip,l_source_port,l_destination_ip,l_destination_port,l_param,l_value,l_count\r\n"
										+ ",l_msg,l_threat,l_level,l_protocol,sr_no,tip_id,l_severity FROM siem_events_merged_all where "
										+ default_parameter
										+ " AND r_time > now() - INTERVAL 30 MINUTE AND  ip_address in ("
										+ ipaddresslist1.toString().replace("[", "").replace("]", "") + ") LIMIT  "
										+ range0 + "," + range3 + "")
								.list();
					} else {
						list = getSession().createSQLQuery(
								"SELECT r_time,ip_address,l_source_ip,l_source_port,l_destination_ip,l_destination_port,l_param,l_value,l_count\r\n"
										+ ",l_msg,l_threat,l_level,l_protocol,sr_no,tip_id,l_severity FROM siem_events_merged_all where "
										+ default_parameter
										+ " AND r_time between dateadd(minute, -30, getdate()) and getdate() AND  ip_address in ("
										+ ipaddresslist1.toString().replace("[", "").replace("]", "")
										+ ")  ORDER BY SR_NO  OFFSET " + range0 + " ROWS FETCH NEXT " + range3
										+ " ROWS ONLY")
								.list();
					}
				} else if (timeperiod.equalsIgnoreCase("Last 1 Hour")) {
					if (DBType.contains("mysql")) {
						list = getSession().createSQLQuery(
								"SELECT r_time,ip_address,l_source_ip,l_source_port,l_destination_ip,l_destination_port,l_param,l_value,l_count\r\n"
										+ ",l_msg,l_threat,l_level,l_protocol,sr_no,tip_id,l_severity FROM siem_events_merged_all where "
										+ default_parameter
										+ " AND r_time > now() - INTERVAL 1 HOUR AND  ip_address in ("
										+ ipaddresslist1.toString().replace("[", "").replace("]", "") + ") LIMIT  "
										+ range0 + "," + range3 + "")
								.list();
					} else {
						list = getSession().createSQLQuery(
								"SELECT r_time,ip_address,l_source_ip,l_source_port,l_destination_ip,l_destination_port,l_param,l_value,l_count\r\n"
										+ ",l_msg,l_threat,l_level,l_protocol,sr_no,tip_id,l_severity FROM siem_events_merged_all where "
										+ default_parameter
										+ "AND r_time between dateadd(hour, -1, getdate()) and getdate() AND  ip_address in ("
										+ ipaddresslist1.toString().replace("[", "").replace("]", "")
										+ ") ORDER BY SR_NO OFFSET " + range0 + " ROWS FETCH NEXT " + range3
										+ " ROWS ONLY")
								.list();
					}

				} else if (timeperiod.equalsIgnoreCase("Last 7 Days")) {
					if (DBType.contains("mysql")) {
						list = getSession().createSQLQuery(
								"SELECT r_time,ip_address,l_source_ip,l_source_port,l_destination_ip,l_destination_port,l_param,l_value,l_count\r\n"
										+ ",l_msg,l_threat,l_level,l_protocol,sr_no,tip_id,l_severity FROM siem_events_merged_all where "
										+ default_parameter
										+ " AND r_time > now() - INTERVAL 7 DAY AND  ip_address in ("
										+ ipaddresslist1.toString().replace("[", "").replace("]", "") + ")  LIMIT  "
										+ range0 + "," + range3 + "")
								.list();
					} else {
						list = getSession().createSQLQuery(
								"SELECT r_time,ip_address,l_source_ip,l_source_port,l_destination_ip,l_destination_port,l_param,l_value,l_count\r\n"
										+ ",l_msg,l_threat,l_level,l_protocol,sr_no,tip_id,l_severity FROM siem_events_merged_all where "
										+ default_parameter
										+ " AND r_time between dateadd(DAY, -7, getdate()) and getdate() AND  ip_address in ("
										+ ipaddresslist1.toString().replace("[", "").replace("]", "")
										+ ") ORDER BY SR_NO OFFSET " + range0 + " ROWS FETCH NEXT " + range3
										+ " ROWS ONLY")
								.list();

					}
				} else if (timeperiod.equalsIgnoreCase("Last 30 Days")) {
					if (DBType.contains("mysql")) {
						list = getSession().createSQLQuery(
								"SELECT r_time,ip_address,l_source_ip,l_source_port,l_destination_ip,l_destination_port,l_param,l_value,l_count\r\n"
										+ ",l_msg,l_threat,l_level,l_protocol,sr_no,tip_id,l_severity FROM siem_events_merged_all where "
										+ default_parameter
										+ " AND r_time > now() - INTERVAL 30 DAY AND  ip_address in ("
										+ ipaddresslist1.toString().replace("[", "").replace("]", "") + ")  LIMIT "
										+ range0 + "," + range3 + "")
								.list();
					} else {
						list = getSession().createSQLQuery(
								"SELECT r_time,ip_address,l_source_ip,l_source_port,l_destination_ip,l_destination_port,l_param,l_value,l_count\r\n"
										+ ",l_msg,l_threat,l_level,l_protocol,sr_no,tip_id,l_severity FROM siem_events_merged_all where "
										+ default_parameter
										+ " AND r_time between dateadd(DAY, -30, getdate()) and getdate() AND ip_address in ("
										+ ipaddresslist1.toString().replace("[", "").replace("]", "")
										+ ") ORDER BY SR_NO OFFSET " + range0 + " ROWS FETCH NEXT " + range3
										+ " ROWS ONLY")
								.list();
					}
				} else if (timeperiod.equalsIgnoreCase("Last 6 Months")) {
					if (DBType.contains("mysql")) {
						list = getSession().createSQLQuery(
								"SELECT r_time,ip_address,l_source_ip,l_source_port,l_destination_ip,l_destination_port,l_param,l_value,l_count\r\n"
										+ ",l_msg,l_threat,l_level,l_protocol,sr_no,tip_id,l_severity FROM siem_events_merged_all where "
										+ default_parameter
										+ " AND r_time > now() - INTERVAL 6 MONTH AND  ip_address in ("
										+ ipaddresslist1.toString().replace("[", "").replace("]", "") + ")  LIMIT "
										+ range0 + "," + range3 + "")
								.list();
					} else {
						list = getSession().createSQLQuery(
								"SELECT r_time,ip_address,l_source_ip,l_source_port,l_destination_ip,l_destination_port,l_param,l_value,l_count\r\n"
										+ ",l_msg,l_threat,l_level,l_protocol,sr_no,tip_id,l_severity FROM siem_events_merged_all where "
										+ default_parameter
										+ " AND r_time between dateadd(MONTH, -6, getdate()) and getdate() AND  ip_address in ("
										+ ipaddresslist1.toString().replace("[", "").replace("]", "")
										+ ") ORDER BY SR_NO OFFSET " + range0 + " ROWS FETCH NEXT " + range3
										+ " ROWS ONLY")
								.list();
					}
				} else if (timeperiod.equalsIgnoreCase("Last 1 year")) {
					if (DBType.contains("mysql")) {
						list = getSession().createSQLQuery(
								"SELECT r_time,ip_address,l_source_ip,l_source_port,l_destination_ip,l_destination_port,l_param,l_value,l_count\r\n"
										+ ",l_msg,l_threat,l_level,l_protocol,sr_no,tip_id,l_severity FROM siem_events_merged_all where "
										+ default_parameter
										+ " AND r_time > now() - INTERVAL 12 MONTH AND ip_address in ("
										+ ipaddresslist1.toString().replace("[", "").replace("]", "") + ")  LIMIT "
										+ range0 + "," + range3 + "")
								.list();
					} else {
						list = getSession().createSQLQuery(
								"SELECT r_time,ip_address,l_source_ip,l_source_port,l_destination_ip,l_destination_port,l_param,l_value,l_count\r\n"
										+ ",l_msg,l_threat,l_level,l_protocol,sr_no,tip_id,l_severity FROM siem_events_merged_all where "
										+ default_parameter
										+ " AND r_time between dateadd(MONTH, -12, getdate()) and getdate() AND  ip_address in ("
										+ ipaddresslist1.toString().replace("[", "").replace("]", "")
										+ ")  ORDER BY SR_NO OFFSET " + range0 + " ROWS FETCH NEXT " + range3
										+ " ROWS ONLY")
								.list();
					}
				} else {
					if (DBType.contains("mysql")) {
						list = getSession().createSQLQuery(
								"SELECT r_time,ip_address,l_source_ip,l_source_port,l_destination_ip,l_destination_port,l_param,l_value,l_count\r\n"
										+ ",l_msg,l_threat,l_level,l_protocol,sr_no,tip_id,l_severity FROM siem_events_merged_all where "
										+ default_parameter + "  AND ip_address in ("
										+ ipaddresslist1.toString().replace("[", "").replace("]", "") + ")  LIMIT "
										+ range0 + "," + range3 + "")
								.list();
					} else {
						list = getSession().createSQLQuery(
								"SELECT r_time,ip_address,l_source_ip,l_source_port,l_destination_ip,l_destination_port,l_param,l_value,l_count\r\n"
										+ ",l_msg,l_threat,l_level,l_protocol,sr_no,tip_id,l_severity FROM siem_events_merged_all where "
										+ default_parameter + " AND  ip_address in ("
										+ ipaddresslist1.toString().replace("[", "").replace("]", "")
										+ ")  ORDER BY SR_NO OFFSET " + range0 + " ROWS FETCH NEXT " + range3
										+ " ROWS ONLY")
								.list();
					}

				}
			}

			for (Object[] objects1 : list) {

				JSONArray jarray1 = null;
				jarray1 = new JSONArray();
				JSONObject jsonrow = new JSONObject();
				jsonrow.put("date", objects1[0]);
				jsonrow.put("insertionTime", objects1[0]);
				jsonrow.put("ruleDetectionTime", objects1[0]);
				jsonrow.put("severityLevel", objects1[15]);
				jsonrow.put("threatLevel", objects1[11].toString());
//					jsonrow.put("rawmessage", objects1[16].toString());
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
					// //System.out.println("sourceip == " + objects1[2]);
				} else {
					jsonrow.put("sourceip",
							"<a href='#'   style='color:#60a3e8'  data-target='#modal-editdevice' data-toggle='modal' onclick='viewsourceip(\""
									+ objects1[2].toString() + "\")'>" + objects1[2].toString() + "</a>");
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
					// //System.out.println("l_value of null=:");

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
//					jsonrow.put("count", objects1[8]);
				jsonrow.put("count", "1");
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
				objects1[14] = "NA";
				if (!objects1[14].toString().equalsIgnoreCase("NA")) {
					// //System.out.println("Insdie values:=" + objects1[14].toString());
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
						// //System.out.println("score == " + score);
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

				/*
				 * Criteria crit12 = getSession().createCriteria(device_all_syslogs.class);
				 * ProjectionList proListt2 = Projections.projectionList();
				 * proListt1.add(Projections.property("l_rawmsg"));
				 * crit12.setProjection(proListt1); crit12.add(Restrictions.eq("ipaddress",
				 * ip1));
				 * //System.out.println("threat in object 10..."+objects1[10].toString());
				 * crit12.add(Restrictions.eq("l_threat",objects1[10].toString()));
				 * List<Object[]> lis12 = crit12.list(); for (Object[] objects12 : lis12) {
				 * //System.out.println("inside forrrr");
				 * 
				 * }
				 */

				jarray.put(jsonrow);

			}

		} catch (Exception e) {
			// //System.out.println("[ERROR in resultListforQueryBuilder ]" + e);
			e.printStackTrace();
		}
		// //System.out.println("[INFO] out " + jarray);
		return jarray;
	}

	@Override
	public String Delete(String sr_no) {
		String result = null;
		int i = 0;
		try {
			Query query = getSession().createSQLQuery("delete from add_filter where sr_no ='" + sr_no + "'");
			i = query.executeUpdate();

			if (i == 1) {
				result = "SUCCESS";

			} else {
				result = "FAIL";
			}

		} catch (Exception e) {
			// TODO: handle exception
		}
		return result;
	}

	@Override
	public String searchresult(String JData, String Alias, String usertype) {

		String result = "";

		try {

			Geo_Search_result ser = null;
			ser = new Geo_Search_result();

			ser.setSearch_result(JData);
			ser.setUsername(usertype);
			ser.setAlias(Alias);

			getSession().persist(ser);

			result = "success";

		} catch (Exception e) {
			e.printStackTrace();
			// TODO: handle exception
		}

		return result;
	}

	@Override
	public JSONArray Laodsearchdata(String usertype) {

		JSONArray array1 = null;
		array1 = new JSONArray();

		try {

			Query query = getSession().createSQLQuery(
					"SELECT DISTINCT search_result as search_result from Geo_Search_result where Username ='" + usertype
							+ "'");

			@SuppressWarnings("unchecked")
			List<Geo_Search_result> dataList = query
					.setResultTransformer(Transformers.aliasToBean(Geo_Search_result.class)).list();
			for (Geo_Search_result custList : dataList) {
				JSONArray array = null;
				array = new JSONArray();
				array.put(custList.getSearch_result());
				array1.put(array);
			}
		} catch (Exception e) {
			e.printStackTrace();
		}
		return array1;
	}

	@Override
	public JSONArray getAliasDetail() {

		JSONArray array1 = null;
		array1 = new JSONArray();

		try {

			Query query = getSession().createSQLQuery("Select Alias as Alias from Geo_Search_result");

			@SuppressWarnings("unchecked")
			List<Geo_Search_result> dataList = query
					.setResultTransformer(Transformers.aliasToBean(Geo_Search_result.class)).list();
			for (Geo_Search_result custList : dataList) {
				JSONArray array = null;
				array = new JSONArray();
				array.put(custList.getAlias());
				array1.put(array);
			}
		} catch (Exception e) {
			e.printStackTrace();
		}
		return array1;
	}

	@Override
	public String Querry_Data(String selectalias) {

		JSONArray array2 = null;
		String array21 = null;

		try {

			Query query1 = getSession().createSQLQuery(
					"Select Distinct search_result FROM Geo_Search_result WHERE Alias in(" + selectalias + ")");

			@SuppressWarnings("unchecked")
			List<Geo_Search_result> dataList = query1
					.setResultTransformer(Transformers.aliasToBean(Geo_Search_result.class)).list();

			// //System.out.println("List of author :::::::: " + dataList);
			for (Geo_Search_result custList : dataList) {

				array21 = custList.getSearch_result();

			}
		} catch (Exception e) {
			e.printStackTrace();
		}
		return array21;

	}

	@Override
	public String VerifyQuerryData(String selectquerry, String selectalias) {

		// //System.out.println("alis in dao impl :::; " + selectalias);
		String Result = "";
		try {

			Query userQuery = getSession()
					.createSQLQuery("SELECT Alias FROM Geo_Search_result WHERE Alias=:selectalias");
			userQuery.setParameter("selectalias", selectalias);

			List<Object[]> userList = userQuery.list();
			// //System.out.println("querryyyy List ::: " + userList);

			if (userList.isEmpty()) {
				Result = "success";
			} else {
				Result = "duplicate";
			}

		} catch (Exception e) {
			e.printStackTrace();
		}

		return Result;
	}

	@Override
	public String VerifyIpAddress(String ipAddressData) {

		String Result = "";
		try {

			Query userQuery = getSession()
					.createSQLQuery("SELECT search_result FROM Geo_Search_result WHERE search_result=:ipAddressData");
			userQuery.setParameter("ipAddressData", ipAddressData);

			List<Object[]> userList = userQuery.list();

			if (userList.isEmpty()) {
				Result = "success";
			} else {
				Result = "duplicate";
			}

		} catch (Exception e) {
			e.printStackTrace();
		}

		return Result;
	}

	@Override
	public String generateListing(String jsonValue, String filter, String groupID) {
		// TODO Auto-generated method stub
		String result = null;
		try {
			// //System.out.println("filter = " + filter + " value == " + jsonValue +
			// "groupID
			// == " + groupID);
			int filterID = 0;
			Query query = getSession().createSQLQuery("SELECT MAX(id) FROM siem_custom_event_filter_master");
			List<Integer> l = new ArrayList<Integer>();
			l = query.list();
			if (l.get(0) == null) {
				filterID = 1;
			} else {
				filterID = l.get(0) + 1;
			}

			siem_custom_event_filter_master siemfilter = new siem_custom_event_filter_master();
			siemfilter.setId(filterID);
			siemfilter.setFilter(filter);
			siemfilter.setGroup_id(Integer.parseInt(groupID));
			getSession().persist(siemfilter);

			JSONArray requestArray = new JSONArray(jsonValue);
			// //System.out.println("requestArray::" + requestArray);
			int filterSeq = 0;
			for (int i = 0; i < requestArray.length(); i++) {
				filterSeq++;
				org.json.JSONObject tempObj = requestArray.getJSONObject(i);
				String indicator = null;
				String operator = null;
				String value = null;
				String condition = null;
				if (tempObj.has("indicator") && tempObj.has("operator") && tempObj.has("value")
						&& tempObj.has("condition")) {
					indicator = tempObj.getString("indicator").trim();
					operator = tempObj.getString("operator").trim();
					value = tempObj.getString("value").trim();
					condition = tempObj.getString("condition").trim();
				}

				if (indicator == null && operator == null && value == null && condition == null) {
					continue;
				}

				siem_custom_event_filter_Details siemcustomeventfilterDetails = new siem_custom_event_filter_Details();
				siemcustomeventfilterDetails.setFilter_id(filterID);
				siemcustomeventfilterDetails.setFilter_sq(filterSeq);
				siemcustomeventfilterDetails.setFparameter(indicator);
				siemcustomeventfilterDetails.setFoperator(operator);
				siemcustomeventfilterDetails.setFvalue(value);
				siemcustomeventfilterDetails.setFcondition(condition);
				getSession().persist(siemcustomeventfilterDetails);
			}
			result = "success";
		} catch (Exception e) {
			// TODO: handle exception
			result = "fail";
			e.printStackTrace();
		}
		return result;
	}

	@Override
	public JSONArray jsTreeData(String contextPath) {
		// TODO Auto-generated method stub
		JSONArray array = null;
		try {
			array = new JSONArray();
			JSONObject objMaster = new JSONObject();
			objMaster.put("id", "master");
			objMaster.put("parent", "#");
			objMaster.put("text", "Master");
			objMaster.put("icon", "" + contextPath + "/static/img/tree_icon.png");
			array.put(objMaster);

			List<siem_custom_event_filter_group> siem_custom_event_filter_groupList = getSession()
					.createQuery("from siem_custom_event_filter_group").list();
			for (siem_custom_event_filter_group siem_custom_event_filter_group : siem_custom_event_filter_groupList) {
				JSONObject obj = new JSONObject();
				obj.put("id", siem_custom_event_filter_group.getGroup_id());
				obj.put("parent", "master");
				obj.put("text", siem_custom_event_filter_group.getGroup_name());
//				obj.put("icon", "" + contextPath + "/static/img/tree_icon.png");
				array.put(obj);

				List<siem_custom_event_filter_master> siem_custom_event_filter_masterList = getSession()
						.createQuery("from siem_custom_event_filter_master where group_id='"
								+ siem_custom_event_filter_group.getGroup_id() + "'")
						.list();

				for (siem_custom_event_filter_master siem_custom_event_filter_master : siem_custom_event_filter_masterList) {
					obj.put("id", siem_custom_event_filter_master.getFilter());
					obj.put("parent", siem_custom_event_filter_master.getGroup_id());
					obj.put("text", siem_custom_event_filter_master.getFilter());
//					obj.put("icon", "glyphicon glyphicon-folder");
					array.put(obj);
				}
			}

		} catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
			// //System.out.println("[ERROR] in jsTreeData " + e);
		}
		// //System.out.println("tree json:::" + array);
		return array;

	}

	@Override
	public String addGroupInCustomEventFilterGroup(String groupName) {
		// TODO Auto-generated method stub
		String result = null;
		try {
			int groupID = 0;
			Query query = getSession().createSQLQuery("SELECT MAX(group_id) FROM siem_custom_event_filter_group");
			List<Integer> l = new ArrayList<Integer>();
			l = query.list();
			if (l.get(0) == null) {
				groupID = 1;
			} else {
				groupID = l.get(0) + 1;
			}

			siem_custom_event_filter_group siem_custom_event_filter_group = new siem_custom_event_filter_group();
			siem_custom_event_filter_group.setGroup_id(groupID);
			siem_custom_event_filter_group.setGroup_name(groupName);
			getSession().persist(siem_custom_event_filter_group);
			result = "success";
		} catch (Exception e) {
			// TODO: handle exception
			result = "error";
			e.printStackTrace();
			// //System.out.println("[ERROR] in addGroupInCustomEventFilterGroup " + e);
		}
		return result;
	}

	@Override
	public JSONArray addListing(String checkdata) {

		JSONArray array = new JSONArray();

		List<siem_events_merged_all> datalist = getSession().createQuery("FROM siem_events_merged_all").list();

		JSONObject obj = null;

		for (siem_events_merged_all user_details : datalist) {
			obj = new JSONObject();

			/*
			 * obj.put("Date", user_details.getR_time()); obj.put("log_source",
			 * user_details.getTip_id()); obj.put("magnitude", user_details.get);
			 * obj.put("device_type", user_details.getGroup_id()); obj.put("branch_name",
			 * user_details.getGroup_id()); obj.put("source_ip",
			 * user_details.getL_source_ip()); obj.put("source_port",
			 * user_details.getL_source_port()); obj.put("des_ip",
			 * user_details.getL_destination_ip()); obj.put("des_port",
			 * user_details.getL_destination_port()); obj.put("rule",
			 * user_details.getL_threat()); obj.put("param", user_details.getGroup_id());
			 * obj.put("value", user_details.getGroup_id()); obj.put("count",
			 * user_details.getGroup_id()); obj.put("message", user_details.getGroup_id());
			 */

			array.put(obj);

		}

		return array;
	}

	@Override
	public JSONArray getAllEventListing(String value, String ip) {
		int percentage = 0;
		double total_per = 0.0;
		double per = 0;
		// //System.out.println("values of evnets getAllEventListing:" + value);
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
		if (value.contains("#")) {

			String val[] = value.split("#");
			// //System.out.println("Value:val[0]:" + val[0]);
			// //System.out.println("Value:val[1]:" + val[1]);
			String type = val[0];
			String subType = val[1];
//			if (subType.contains(",")) {
//				subType = "all";
//			}
			// //System.out.println("Subtype value:" + subType);
			String[] stringarray11 = subType.split("[,]+");
			for (int i1 = 0; i1 < stringarray11.length; i1++) {
				// //System.out.println("stringarray11" + stringarray11[i1]);
				Criteria crit = getSession().createCriteria(siem_events_merged_all.class);
				crit = crit.setProjection(Projections.projectionList().add(Projections.property("r_time"))
						.add(Projections.property("ip_address")).add(Projections.property("l_source_ip"))
						.add(Projections.property("l_source_port")).add(Projections.property("l_destination_ip"))
						.add(Projections.property("l_destination_port")).add(Projections.property("l_param"))
						.add(Projections.property("l_value")).add(Projections.property("l_count"))
						.add(Projections.property("l_msg")).add(Projections.property("l_threat"))
						.add(Projections.property("l_level")).add(Projections.property("l_protocol"))
						.add(Projections.property("sr_no")).add(Projections.property("tip_id"))
						.add(Projections.property("l_severity")));

				String value1 = values.get(1);
				String[] stringarray1 = value1.split("[~]+");
				int m = Integer.parseInt(stringarray1[0]);
				int d = Integer.parseInt(stringarray1[1]);
				int h = Integer.parseInt(stringarray1[2]);
				SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
				Calendar c = Calendar.getInstance();
				Date date1 = c.getTime();
				c.setTime(date1);
				c.add(Calendar.MONTH, -m);
				c.add(Calendar.DATE, -d);
				c.add(Calendar.HOUR, -h);

				// Convert calendar back to Date
				Date currentDatePlusOne = c.getTime();
				crit.add(Restrictions.gt("r_time", currentDatePlusOne));
				crit.add(Restrictions.lt("r_time", date1));
				crit.add(Restrictions.eq("l_threat", type));
				crit.add(Restrictions.eq("l_param", stringarray11[i1]));
				List<Object[]> lis = crit.list();
				// //System.out.println("query::: size" + lis.size());
				for (Object[] objects : lis) {
					JSONArray array1 = new JSONArray();
					JSONObject jsonrowfilter = new JSONObject();
					jsonrowfilter.put("date", objects[0]);
					jsonrowfilter.put("insertionTime", objects[0]);
					jsonrowfilter.put("ruleDetectionTime", objects[0]);
					jsonrowfilter.put("severityLevel", objects[15]);
					jsonrowfilter.put("threatLevel", objects[11].toString());
					if (objects[6].toString().contains("tcp")) {
						jsonrowfilter.put("protocolType", "TCP");
					} else {
						jsonrowfilter.put("protocolType", "UDP");
					}
					jsonrowfilter.put("ip", objects[1]);
					String ip1 = objects[1].toString();
					String d_type = hm.get(ip1);
					if (d_type == null) {
						jsonrowfilter.put("device", "NA");
						jsonrowfilter.put("branch", "NA");
					} else {
						String[] stringarray = d_type.split("[~]+");
						jsonrowfilter.put("device", stringarray[0]);
						jsonrowfilter.put("branch", stringarray[1]);
					}

					if (objects[2].toString().equalsIgnoreCase("NA")) {

						jsonrowfilter.put("sourceip", objects[2]);
						// //System.out.println("sourceip == " + objects[2]);
					} else {
						jsonrowfilter.put("sourceip",
								"<a href='#' style='color:#60a3e8'   data-target='#modal-editdevice' data-toggle='modal' onclick='viewsourceip(\""
										+ objects[2].toString() + "\")'>" + objects[2].toString() + "</a>");
					}
					if (objects[3].toString().contains(",")) {
						jsonrowfilter.put("sourceport", "Multiple Ports");
					} else {
						jsonrowfilter.put("sourceport", objects[3]);
					}

					if (objects[4].toString().equalsIgnoreCase("NA")) {
						jsonrowfilter.put("destionip", objects[1]);
					} else {
						jsonrowfilter.put("destionip", objects[4]);
					}

					if (objects[5].toString().contains(",")) {
						jsonrowfilter.put("destionport", "Multiple Ports");
					} else {
						jsonrowfilter.put("destionport", objects[5]);
					}
					jsonrowfilter.put("rule", objects[10]);
					jsonrowfilter.put("param", objects[6]);
					if (objects[7] == null || objects[7].equals(" ")) {
						jsonrowfilter.put("value", "NA");
					} else {
						String pattern = ".*T[^u]\\d+\\..*";
						String pattern1 = ".*T[^u]\\d+";
						if (objects[7].toString().matches(pattern) || objects[7].toString().matches(pattern1)) {
							jsonrowfilter.put("value",
									"<a href='#'  style='color:#60a3e8'  data-target='#modal-editdevice' data-toggle='modal' onclick='viewRule(\""
											+ objects[7].toString() + "\")'>" + objects[7].toString() + "</a>");
						} else {
							jsonrowfilter.put("value", objects[7].toString());
						}
					}
					jsonrowfilter.put("count", objects[8]);
					jsonrowfilter.put("msg", objects[9]);
					jsonrowfilter.put("action",
							"<a href='#' data-toggle='modal' data-target='#editUser'onclick='suggestiopnDetails(\""
									+ objects[1] + "\",\"" + objects[2] + "\", \"" + objects[10] + "\",\"" + objects[12]
									+ "\",\"" + objects[3] + "\",\"" + objects[4] + "\",\"" + objects[5] + "\",\""
									+ objects[6] + "\",\"" + objects[13] + "\")'>" + '+' + "</a>");
					String isLevel = "";
					if (objects[11] == null) {
						isLevel = "false";
					} else {
						String level1 = objects[11].toString();
						total_per = Double.parseDouble(level1) / 7;
						percentage = (int) (total_per * 100);
					}
					jsonrowfilter.put("level", percentage);
					if (!objects[14].toString().equalsIgnoreCase("NA")) {
						// //System.out.println("Insdie values:="+objects[14].toString());
						Criteria crit1 = getSession().createCriteria(siem_tip.class);
						ProjectionList proListt1 = Projections.projectionList();
						proListt1.add(Projections.property("data"));
						proListt1.add(Projections.property("IP"));
						crit1.setProjection(proListt1);
						crit1.add(Restrictions.eq("sr_no", Integer.parseInt(objects[14].toString())));
						List<Object[]> lis11 = crit1.list();
						for (Object[] objects11 : lis11) {
							// //System.out.println("objects11[0] of tipip=" + objects11[0]);
							jsonrowfilter.put("ioc", "Compromised " + objects11[0] + " found in the event.");
						}
					} else {
						jsonrowfilter.put("ioc", "NA");
					}

					Criteria crit1 = getSession().createCriteria(ReputationIpDetails.class);
					ProjectionList proListt1 = Projections.projectionList();
					proListt1.add(Projections.property("blacklistChecks"));
					proListt1.add(Projections.property("vpnDetectionCheck"));
					proListt1.add(Projections.property("reputationScore"));
					proListt1.add(Projections.property("actionTaken"));
					crit1.setProjection(proListt1);
					crit1.add(Restrictions.eq("ipaddress", ip1));
					List<Object[]> lis11 = crit1.list();
					if (lis11.size() != 0) {
						for (Object[] objects11 : lis11) {
							String value123 = objects11[2].toString();
							String score = value123.substring(0, value123.lastIndexOf("%"));
							// //System.out.println("score == " + score);
							jsonrowfilter.put("rulematch", "Yes");
							if (Integer.valueOf(objects[11].toString()) > 5 && Integer.valueOf(score) > 50) {
								List<Object[]> list111 = getSession().createSQLQuery(
										"SELECT action_id,action_name from siem_action_for_events WHERE ip_address='"
												+ ip1 + "' AND source_ip='" + objects[2] + "' AND param='" + objects[6]
												+ "'")
										.list();
								if (list111.size() != 0) {
									for (Object[] objects111 : list111) {
										jsonrowfilter.put("actionTaken",
												"<a href='#' data-toggle='modal' data-target='#actionTakenModel'onclick='actionTakenDetails(\""
														+ objects111[0] + "\")'>" + objects11[3].toString() + " "
														+ objects111[0] + "</a>");
									}
								} else {
									jsonrowfilter.put("actionTaken", "No");
								}
							} else {
								jsonrowfilter.put("actionTaken", "No");
							}
							if (objects[2].toString().equalsIgnoreCase("NA")) {
								jsonrowfilter.put("scoreReputation", "0");
							} else {
								jsonrowfilter.put("scoreReputation", score);
							}
						}
					} else {
						jsonrowfilter.put("rulematch", "NA");
						jsonrowfilter.put("actionTaken", "NA");
						jsonrowfilter.put("scoreReputation", "NA");
					}
					jarray.put(jsonrowfilter);

				}
				// //System.out.println("jarrayaad:" + jarray);

			}

		} else if (value.contains("Hr")) {
			String val[] = value.split(" ");
			String hour = val[0];
			String hoursplit[] = hour.split("-");
			String fromHour = hoursplit[0];
			String toHour = hoursplit[1];
			String toHour1 = toHour.replace("Hr", "");
			// //System.out.println("From Hour: " + fromHour + "To Hour: " + toHour1);
			try {
				// //System.out.println("Before Projection List ");
				Session s = getSession();
				// ip_address,l_param,l_msg,l_source_ip,l_destination_ip,l_source_port,l_destination_port,l_count
				// //System.out.println("s =" + s);
				Criteria crit = getSession().createCriteria(siem_events_merged_all.class);
				ProjectionList proList = Projections.projectionList();
				proList.add(Projections.property("r_time"));
				proList.add(Projections.property("ip_address"));
				proList.add(Projections.property("l_source_ip"));
				proList.add(Projections.property("l_source_port"));
				proList.add(Projections.property("l_destination_ip"));
				proList.add(Projections.property("l_destination_port"));
				proList.add(Projections.property("l_param"));
				proList.add(Projections.property("l_value"));
				proList.add(Projections.property("l_count"));
				proList.add(Projections.property("l_msg"));
				proList.add(Projections.property("l_threat"));
				proList.add(Projections.property("l_level"));
				proList.add(Projections.property("l_protocol"));
				proList.add(Projections.property("sr_no"));
				proList.add(Projections.property("tip_id"));
				proList.add(Projections.property("l_severity"));

				crit.setProjection(proList);
				// //System.out.println("param1"+param1);
				// String s1="DATE(r_time) = DATE(CURDATE())";
				// //System.out.println("s1"+s1);
				// //System.out.println("DB Type:::" +
				// environment.getRequiredProperty("jdbc.url"));
				String DBType = environment.getRequiredProperty("jdbc.url");
				if (DBType.contains("mysql")) {
					crit.add(Restrictions.sqlRestriction("DATE(r_time) = DATE(CURDATE())"));

					crit.add(Restrictions.sqlRestriction("HOUR(r_time) = '" + fromHour + "'"));
				} else {
					crit.add(Restrictions.sqlRestriction("Convert(date,r_time,103) = Convert(date, GETDATE(),103)"));
					crit.add(Restrictions.sqlRestriction("DATEPART(HOUR,r_time) = '" + fromHour + "'"));
				}
				// " + param1 + "
				// crit.add(Restrictions.sqlRestriction(param1));
				List<Object[]> lis = crit.list();

				// int sr_no=0;
				for (Object[] objects : lis) {

					JSONArray jarray1 = null;
					jarray1 = new JSONArray();
					JSONObject jsonrowhr = new JSONObject();
					jsonrowhr.put("date", objects[0]);
					jsonrowhr.put("insertionTime", objects[0]);
					jsonrowhr.put("ruleDetectionTime", objects[0]);
					jsonrowhr.put("severityLevel", objects[15]);
					jsonrowhr.put("threatLevel", objects[11].toString());
					if (objects[6].toString().contains("tcp")) {
						jsonrowhr.put("protocolType", "TCP");
					} else {
						jsonrowhr.put("protocolType", "UDP");
					}

					jsonrowhr.put("ip", objects[1]);
					// jarray1.put(objects[0]);
					// jarray1.put(objects[1]);
					String ip1 = objects[1].toString();
					String d_type = hm.get(ip1);
					if (d_type == null) {
						jsonrowhr.put("device", "NA");
						jsonrowhr.put("branch", "NA");
					} else {
						String[] stringarray = d_type.split("[~]+");
						jsonrowhr.put("device", stringarray[0]);
						jsonrowhr.put("branch", stringarray[1]);
					}

					// jsonrowhr.put("sourceip", objects[2]);
					if (objects[2].toString().equalsIgnoreCase("NA")) {

						jsonrowhr.put("sourceip", objects[2].toString());
						// //System.out.println("sourceip == " + objects[2]);
					} else {
						jsonrowhr.put("sourceip",
								"<a href='#'   style='color:#60a3e8'  data-target='#modal-editdevice' data-toggle='modal' onclick='viewsourceip(\""
										+ objects[2].toString() + "\")'>" + objects[2].toString() + "</a>");
					}
					// array1.put(stringarray[0]);
					// array1.put(stringarray[1]);
					// array1.put(d_type);

					// array1.put(objects[2].toString());
					if (objects[3].toString().contains(",")) {
						jsonrowhr.put("sourceport", "Multiple Ports");
					} else {
						jsonrowhr.put("sourceport", objects[3]);
					}

					// jsonrowhr.put("destionip", objects[4]);
					if (objects[4].toString().equalsIgnoreCase("NA")) {
						jsonrowhr.put("destionip", objects[1]);
					} else {
						jsonrowhr.put("destionip", objects[4]);
					}

					if (objects[5].toString().contains(",")) {
						jsonrowhr.put("destionport", "Multiple Ports");
					} else {
						jsonrowhr.put("destionport", objects[5]);
					}
					jsonrowhr.put("rule", objects[10]);
					jsonrowhr.put("param", objects[6]);

					if (objects[7] == null || objects[7].equals(" ")) {
						// //System.out.println("l_value of null=:");

						jsonrowhr.put("value", "NA");
					} else {
						String pattern = ".*T[^u]\\d+\\..*";
						// String line = "Order QT300. Now!";
						String pattern1 = ".*T[^u]\\d+";
						// //System.out.println("objects1[7].toString().matches(pattern1):"+objects1[7].toString().matches(pattern1));
						if (objects[7].toString().matches(pattern) || objects[7].toString().matches(pattern1)) {
							jsonrowhr.put("value",
									"<a href='#'  style='color:#60a3e8'  data-target='#modal-editdevice' data-toggle='modal' onclick='viewRule(\""
											+ objects[7].toString() + "\")'>" + objects[7].toString() + "</a>");
						} else {
							// //System.out.println("NO MATCH");
							jsonrowhr.put("value", objects[7].toString());
						}
//					if (objects[7].toString().startsWith("T")) {
//						jsonrowhr.put("value",
//								"<a href='#'    style='color:#60a3e8' data-target='#modal-editdevice' data-toggle='modal' onclick='viewRule(\""
//										+ objects[7].toString() + "\")'>" + objects[7].toString() + "</a>");
//					} else {
//						jsonrowhr.put("value", objects[7].toString());
//					}
					}
					jsonrowhr.put("count", objects[8]);
					jsonrowhr.put("msg", objects[9]);
					jsonrowhr.put("action",
							"<a href='#' data-toggle='modal' data-target='#editUser'onclick='suggestiopnDetails(\""
									+ objects[1] + "\",\"" + objects[2] + "\", \"" + objects[10] + "\",\"" + objects[12]
									+ "\",\"" + objects[3] + "\",\"" + objects[4] + "\",\"" + objects[5] + "\",\""
									+ objects[6] + "\",\"" + objects[13] + "\")'>" + '+' + "</a>");
//					jsonrowhr.put("action",
//							"<a href='#'  data-toggle='modal' data-target='#editUser'onclick='suggestiopnDetails(\""
//									+ objects[1] + "\",\"" + objects[2] + "\", \"" + objects[10] + "\",\"" + objects[12]
//									+ "\",\"" + objects[3] + "\",\"" + objects[13] + "\")'>" + '+' + "</a>");
					String isLevel = "";
					if (objects[11] == null) {
						isLevel = "false";
					} else {
						String level1 = objects[11].toString();
						// //System.out.println("Integer.parseInt(level1):=" +
						// Double.parseDouble(level1));

						// if (Integer.parseInt(level1) >5) {
						// per= Double.parseDouble(level1)-2;
						// //System.out.println("per:" + per);
						total_per = Double.parseDouble(level1) / 7;
						// //System.out.println("inside level:=" + total_per);
						percentage = (int) (total_per * 100);

					}
					jsonrowhr.put("level", percentage);
					if (!objects[14].toString().equalsIgnoreCase("NA")) {
						// //System.out.println("Insdie values:="+objects[14].toString());
						Criteria crit1 = getSession().createCriteria(siem_tip.class);
						ProjectionList proListt1 = Projections.projectionList();
						proListt1.add(Projections.property("data"));
						proListt1.add(Projections.property("IP"));

						crit1.setProjection(proListt1);

						crit1.add(Restrictions.eq("sr_no", Integer.parseInt(objects[14].toString())));

						List<Object[]> lis11 = crit1.list();
						for (Object[] objects11 : lis11) {
							// if(objects11[0].equals(srip11)) {
							// jsonrow.put("domain_ip", objects11[0]);
							// //System.out.println("objects11[0] of tipip="+objects11[0]);
							jsonrowhr.put("ioc", "Compromised " + objects11[0] + " found in the event.");

						}

					} else {
						jsonrowhr.put("ioc", "NA");
					}

					Criteria crit1 = getSession().createCriteria(ReputationIpDetails.class);
					ProjectionList proListt1 = Projections.projectionList();
					proListt1.add(Projections.property("blacklistChecks"));
					proListt1.add(Projections.property("vpnDetectionCheck"));
					proListt1.add(Projections.property("reputationScore"));
					proListt1.add(Projections.property("actionTaken"));
					crit1.setProjection(proListt1);
					crit1.add(Restrictions.eq("ipaddress", ip1));
					List<Object[]> lis11 = crit1.list();
					if (lis11.size() != 0) {
						for (Object[] objects11 : lis11) {
							String value123 = objects11[2].toString();
							String score = value123.substring(0, value123.lastIndexOf("%"));
							// //System.out.println("score == " + score);
							jsonrowhr.put("rulematch", "Yes");
							if (Integer.valueOf(objects[11].toString()) > 5 && Integer.valueOf(score) > 50) {
								List<Object[]> lis111 = getSession().createSQLQuery(
										"SELECT action_id,action_name from siem_action_for_events WHERE ip_address='"
												+ ip1 + "' AND source_ip='" + objects[2] + "' AND param='" + objects[6]
												+ "'")
										.list();
								if (lis111.size() != 0) {
									for (Object[] objects111 : lis111) {
										jsonrowhr.put("actionTaken",
												"<a href='#' data-toggle='modal' data-target='#actionTakenModel'onclick='actionTakenDetails(\""
														+ objects111[0] + "\")'>" + objects11[3].toString() + " "
														+ objects111[0] + "</a>");
									}
								} else {
									jsonrowhr.put("actionTaken", "No");
								}
							} else {
								jsonrowhr.put("actionTaken", "No");
							}
							if (objects[2].toString().equalsIgnoreCase("NA")) {
								jsonrowhr.put("scoreReputation", "0");
							} else {
								jsonrowhr.put("scoreReputation", score);
							}
						}
					} else {
						jsonrowhr.put("rulematch", "NA");
						jsonrowhr.put("actionTaken", "NA");
						jsonrowhr.put("scoreReputation", "NA");
					}
					jarray.put(jsonrowhr);
				}
				// //System.out.println("array" + jarray);

			} catch (Exception e) {
				// //System.out.println("[EXCEPTION IN LOGIN THREATS TABLE DATA : ]" + e);
				e.printStackTrace();
			}
		}

		else {
			try {
				// //System.out.println("Before Projection List else");
				Session s = getSession();
				// ip_address,l_param,l_msg,l_source_ip,l_destination_ip,l_source_port,l_destination_port,l_count
				// //System.out.println("s =" + s);
				Criteria crit1 = getSession().createCriteria(siem_events_merged_all.class);
				ProjectionList proList1 = Projections.projectionList();
				proList1.add(Projections.property("r_time"));
				proList1.add(Projections.property("ip_address"));
				proList1.add(Projections.property("l_source_ip"));
				proList1.add(Projections.property("l_source_port"));
				proList1.add(Projections.property("l_destination_ip"));
				proList1.add(Projections.property("l_destination_port"));
				proList1.add(Projections.property("l_param"));
				proList1.add(Projections.property("l_value"));
				proList1.add(Projections.property("l_count"));
				proList1.add(Projections.property("l_msg"));
				proList1.add(Projections.property("l_threat"));
				proList1.add(Projections.property("l_level"));
				proList1.add(Projections.property("l_protocol"));
				proList1.add(Projections.property("sr_no"));
				proList1.add(Projections.property("tip_id"));
				proList1.add(Projections.property("l_severity"));
//				proList1.add(Projections.property("l_rawmsg"));

				crit1.setProjection(proList1);
				// //System.out.println("param1" + param1);

				String value12 = values.get(1);
				// //System.out.println("The Device Type of else =:- " + value12);
				String[] stringarray11 = value12.split("[~]+");
				int m = Integer.parseInt(stringarray11[0]);
				int d = Integer.parseInt(stringarray11[1]);
				int h = Integer.parseInt(stringarray11[2]);
				// //System.out.println("stringarray[0]dsfsdfsfd" + m + d + h);
				SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
				Calendar c = Calendar.getInstance();
				Date date1 = c.getTime();
				c.setTime(date1);
				// Perform addition/subtraction

				c.add(Calendar.MONTH, -m);
				c.add(Calendar.DATE, -d);
				c.add(Calendar.HOUR, -h);

				// Convert calendar back to Date
				Date currentDatePlusOne = c.getTime();
				crit1.add(Restrictions.gt("r_time", currentDatePlusOne));
				crit1.add(Restrictions.lt("r_time", date1));
				List<Object[]> lis1 = crit1.list();

				// int sr_no=0;
//				//System.out.println("lis1lis1..."+lis1.toString());
				for (Object[] objects1 : lis1) {

					JSONArray jarray1 = null;
					jarray1 = new JSONArray();
					JSONObject jsonrow = new JSONObject();
					jsonrow.put("date", objects1[0]);
					jsonrow.put("insertionTime", objects1[0]);
					jsonrow.put("ruleDetectionTime", objects1[0]);
					jsonrow.put("severityLevel", objects1[15]);
					jsonrow.put("threatLevel", objects1[11].toString());
//					jsonrow.put("rawmessage", objects1[16].toString());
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
						// //System.out.println("sourceip == " + objects1[2]);
					} else {
						jsonrow.put("sourceip",
								"<a href='#'   style='color:#60a3e8'  data-target='#modal-editdevice' data-toggle='modal' onclick='viewsourceip(\""
										+ objects1[2].toString() + "\")'>" + objects1[2].toString() + "</a>");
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
						// //System.out.println("l_value of null=:");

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
//					jsonrow.put("count", objects1[8]);
					jsonrow.put("count", "1");
					jsonrow.put("msg", objects1[9]);
					jsonrow.put("action",
							"<a href='#' data-toggle='modal' data-target='#editUser'onclick='suggestiopnDetails(\""
									+ objects1[1] + "\",\"" + objects1[2] + "\", \"" + objects1[10] + "\",\""
									+ objects1[12] + "\",\"" + objects1[3] + "\",\"" + objects1[4] + "\",\""
									+ objects1[5] + "\",\"" + objects1[6] + "\",\"" + objects1[13] + "\")'>" + '+'
									+ "</a>");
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
					objects1[14] = "NA";
					if (!objects1[14].toString().equalsIgnoreCase("NA")) {
						// //System.out.println("Insdie values:=" + objects1[14].toString());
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
							// //System.out.println("score == " + score);
							jsonrow.put("rulematch", "Yes");
							if (Integer.valueOf(objects1[11].toString()) > 5 && Integer.valueOf(score) > 50) {
								List<Object[]> lis111 = getSession().createSQLQuery(
										"SELECT action_id,action_name from siem_action_for_events WHERE ip_address='"
												+ ip1 + "' AND source_ip='" + objects1[2] + "' AND param='"
												+ objects1[6] + "'")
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

					/*
					 * Criteria crit12 = getSession().createCriteria(device_all_syslogs.class);
					 * ProjectionList proListt2 = Projections.projectionList();
					 * proListt1.add(Projections.property("l_rawmsg"));
					 * crit12.setProjection(proListt1); crit12.add(Restrictions.eq("ipaddress",
					 * ip1));
					 * //System.out.println("threat in object 10..."+objects1[10].toString());
					 * crit12.add(Restrictions.eq("l_threat",objects1[10].toString()));
					 * List<Object[]> lis12 = crit12.list(); for (Object[] objects12 : lis12) {
					 * //System.out.println("inside forrrr");
					 * 
					 * }
					 */

					jarray.put(jsonrow);

				}

				// //System.out.println("array" + jarray);

			} catch (Exception e) {
				// System.out.println("[EXCEPTION IN LOGIN THREATS TABLE DATA : ]" + e);
				e.printStackTrace();
			}
		}
		return jarray;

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

			SimpleDateFormat dateFormat = new SimpleDateFormat("dd/M/yyyy");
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

			if (!ip.equalsIgnoreCase("all")) {
				crit.add(Restrictions.eq("ip_address", ip));
			}
			// //System.out.println("Projection List started" + proList);
			List totalRowCount = crit.list();
			array.put(totalRowCount);
			array.put(dateFormat.format(date1));
			array.put(dateFormat.format(currentDatePlusOne));

		} catch (Exception e) {
			// //System.out.println("Exception Geting TOtal Event Count :- " + e);
			e.printStackTrace();

		}
		// array1.put(array);
		// //System.out.println("jsonarray"+array);
//					return array;
		return array;

	}

	@Override
	public JSONArray getidQuerry(String checkdata, String range, String range1, String parameter) {

		String queryOfWidget = "";
		int id = 0;
		int range22 = Integer.parseInt(range);
		int range33 = Integer.parseInt(range1);
		List<Object[]> lis = new ArrayList<>();

		try {

			List<siem_custom_event_filter_master> detailDatalist1 = getSession()
					.createQuery("from siem_custom_event_filter_master where filter='" + checkdata + "'").list();

			for (siem_custom_event_filter_master ser : detailDatalist1) {

				id = ser.getId();
			}

			List<siem_custom_event_filter_Details> detailDatalist = getSession()
					.createQuery("from siem_custom_event_filter_Details where filter_id='" + id + "'").list();
			for (siem_custom_event_filter_Details siemwidgetschartdetail : detailDatalist) {

				String resultQuery = getWidgetQuery(siemwidgetschartdetail);

				if (resultQuery == null) {
					// return null value to notify the user for wrong data filled

					return null;
				} else {

					queryOfWidget += resultQuery;
					// //System.out.println("queryOfWidget ..."+queryOfWidget);
				}
			}

		} catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
			// //System.out.println("[ERROR] in getWidgetCondition " + e);
		}
		// //System.out.println("[INFO] query built " + queryOfWidget);

		//
		Session s = getSession();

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

		//
		int percentage = 0;
		double total_per = 0.0;
		double per = 0;
		HashMap<Integer, String> values = DeviceType.values;
		JSONArray jarray = null;
		jarray = new JSONArray();
		HashMap<String, String> hm = DeviceType.hm;
		String param1 = "";
		String param = "";
		String value1 = values.get(1);
		String[] stringarray1 = value1.split("[~]+");
		int m = Integer.parseInt(stringarray1[0]);
		int d = Integer.parseInt(stringarray1[1]);
		int h = Integer.parseInt(stringarray1[2]);
		SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
		Calendar c = Calendar.getInstance();
		Date date1 = c.getTime();
		c.setTime(date1);
		c.add(Calendar.MONTH, -m);
		c.add(Calendar.DATE, -d);
		c.add(Calendar.HOUR, -h);
		String DBType = environment.getRequiredProperty("jdbc.url");
		if (DBType.contains("mysql")) {
			lis = getSession().createSQLQuery("SELECT r_time,ip_address,l_source_ip,l_source_port,"
					+ "l_destination_ip,l_destination_port,l_param,l_value,l_count,l_msg,l_threat,l_level,l_protocol,sr_no,tip_id,l_severity FROM siem_events_merged_all WHERE "
					+ queryOfWidget + " and ip_address in ("
					+ ipaddresslist1.toString().replace("[", "").replace("]", "") + ")  ORDER BY SR_NO LIMIT " + range22
					+ "," + range33 + " ").list();
		} else {
			lis = getSession().createSQLQuery("SELECT r_time,ip_address,l_source_ip,l_source_port,"
					+ "l_destination_ip,l_destination_port,l_param,l_value,l_count,l_msg,l_threat,l_level,l_protocol,sr_no,tip_id,l_severity FROM siem_events_merged_all WHERE "
					+ queryOfWidget + " and ip_address in ("
					+ ipaddresslist1.toString().replace("[", "").replace("]", "") + ")  ORDER BY SR_NO  OFFSET  "
					+ range22 + " ROWS FETCH NEXT " + range33 + " ROWS ONLY ").list();
		}
		for (Object[] objects : lis) {
			JSONArray array1 = new JSONArray();
			JSONObject jsonrowfilter = new JSONObject();
			jsonrowfilter.put("date", objects[0]);
			jsonrowfilter.put("insertionTime", objects[0]);
			jsonrowfilter.put("ruleDetectionTime", objects[0]);
			jsonrowfilter.put("severityLevel", objects[15]);
			jsonrowfilter.put("threatLevel", objects[11].toString());
			if (objects[6].toString().contains("tcp")) {
				jsonrowfilter.put("protocolType", "TCP");
			} else {
				jsonrowfilter.put("protocolType", "UDP");
			}
			jsonrowfilter.put("ip", objects[1]);
			String ip1 = objects[1].toString();
			String d_type = hm.get(ip1);
			if (d_type == null) {
				jsonrowfilter.put("device", "NA");
				jsonrowfilter.put("branch", "NA");
			} else {
				String[] stringarray = d_type.split("[~]+");
				jsonrowfilter.put("device", stringarray[0]);
				jsonrowfilter.put("branch", stringarray[1]);
			}

			if (objects[2].toString().equalsIgnoreCase("NA")) {

				jsonrowfilter.put("sourceip", objects[2]);
				// //System.out.println("sourceip == " + objects[2]);
			} else {
				jsonrowfilter.put("sourceip",
						"<a href='#' style='color:#60a3e8'   data-target='#modal-editdevice' data-toggle='modal' onclick='viewsourceip(\""
								+ objects[2].toString() + "\")'>" + objects[2].toString() + "</a>");
			}
			if (objects[3].toString().contains(",")) {
				jsonrowfilter.put("sourceport", "Multiple Ports");
			} else {
				jsonrowfilter.put("sourceport", objects[3]);
			}

			if (objects[4].toString().equalsIgnoreCase("NA")) {
				jsonrowfilter.put("destionip", objects[1]);
			} else {
				jsonrowfilter.put("destionip", objects[4]);
			}

			if (objects[5].toString().contains(",")) {
				jsonrowfilter.put("destionport", "Multiple Ports");
			} else {
				jsonrowfilter.put("destionport", objects[5]);
			}
			jsonrowfilter.put("rule", objects[10]);
			jsonrowfilter.put("param", objects[6]);
			if (objects[7] == null || objects[7].equals(" ")) {
				jsonrowfilter.put("value", "NA");
			} else {
				String pattern = ".*T[^u]\\d+\\..*";
				String pattern1 = ".*T[^u]\\d+";
				if (objects[7].toString().matches(pattern) || objects[7].toString().matches(pattern1)) {
					jsonrowfilter.put("value",
							"<a style='color:#60a3e8'  data-target='#modal-editdevice' data-toggle='modal' onclick='viewRule(\""
									+ objects[7].toString() + "\")'>" + objects[7].toString() + "</a>");
				} else {
					jsonrowfilter.put("value", objects[7].toString());
				}
			}
			jsonrowfilter.put("count", objects[8]);
			jsonrowfilter.put("msg", objects[9]);
			jsonrowfilter.put("action",
					"<a href='#' data-toggle='modal' data-target='#editUser'onclick='suggestiopnDetails(\"" + objects[1]
							+ "\",\"" + objects[2] + "\", \"" + objects[10] + "\",\"" + objects[12] + "\",\""
							+ objects[3] + "\",\"" + objects[4] + "\",\"" + objects[5] + "\",\"" + objects[6] + "\",\""
							+ objects[13] + "\")'>" + '+' + "</a>");
			String isLevel = "";
			if (objects[11] == null) {
				isLevel = "false";
			} else {
				String level1 = objects[11].toString();
				total_per = Double.parseDouble(level1) / 7;
				percentage = (int) (total_per * 100);
			}
			jsonrowfilter.put("level", percentage);
			if (!objects[14].toString().equalsIgnoreCase("NA")) {
				// //System.out.println("Insdie values:="+objects[14].toString());
				Criteria crit1 = getSession().createCriteria(siem_tip.class);
				ProjectionList proListt1 = Projections.projectionList();
				proListt1.add(Projections.property("data"));
				proListt1.add(Projections.property("IP"));
				crit1.setProjection(proListt1);
				crit1.add(Restrictions.eq("sr_no", Integer.parseInt(objects[14].toString())));
				List<Object[]> lis11 = crit1.list();
				for (Object[] objects11 : lis11) {
					// //System.out.println("objects11[0] of tipip=" + objects11[0]);
					jsonrowfilter.put("ioc", "Compromised " + objects11[0] + " found in the event.");
				}
			} else {
				jsonrowfilter.put("ioc", "NA");
			}

			Criteria crit1 = getSession().createCriteria(ReputationIpDetails.class);
			ProjectionList proListt1 = Projections.projectionList();
			proListt1.add(Projections.property("blacklistChecks"));
			proListt1.add(Projections.property("vpnDetectionCheck"));
			proListt1.add(Projections.property("reputationScore"));
			proListt1.add(Projections.property("actionTaken"));
			crit1.setProjection(proListt1);
			crit1.add(Restrictions.eq("ipaddress", ip1));
			List<Object[]> lis11 = crit1.list();
			if (lis11.size() != 0) {
				for (Object[] objects11 : lis11) {
					String value123 = objects11[2].toString();
					String score = value123.substring(0, value123.lastIndexOf("%"));
					// //System.out.println("score == " + score);
					jsonrowfilter.put("rulematch", "Yes");
					if (Integer.valueOf(objects[11].toString()) > 5 && Integer.valueOf(score) > 50) {
						List<Object[]> list111 = getSession().createSQLQuery(
								"SELECT action_id,action_name from siem_action_for_events WHERE ip_address='" + ip1
										+ "' AND source_ip='" + objects[2] + "' AND param='" + objects[6] + "'")
								.list();
						if (list111.size() != 0) {
							for (Object[] objects111 : list111) {
								jsonrowfilter.put("actionTaken",
										"<a href='#' data-toggle='modal' data-target='#actionTakenModel'onclick='actionTakenDetails(\""
												+ objects111[0] + "\")'>" + objects11[3].toString() + " "
												+ objects111[0] + "</a>");
							}
						} else {
							jsonrowfilter.put("actionTaken", "No");
						}
					} else {
						jsonrowfilter.put("actionTaken", "No");
					}
					if (objects[2].toString().equalsIgnoreCase("NA")) {
						jsonrowfilter.put("scoreReputation", "0");
					} else {
						jsonrowfilter.put("scoreReputation", score);
					}
				}
			} else {
				jsonrowfilter.put("rulematch", "NA");
				jsonrowfilter.put("actionTaken", "NA");
				jsonrowfilter.put("scoreReputation", "NA");
			}
			jarray.put(jsonrowfilter);

		}
		// System.out.println("jarrayaad:" + jarray);

		return jarray;
	}

	private String getWidgetQuery(siem_custom_event_filter_Details siem_custom_event_filter_Details) {

		String sqlQuery = null;

		String parameter = siem_custom_event_filter_Details.getFparameter();
		String operator = siem_custom_event_filter_Details.getFoperator();
		String value = siem_custom_event_filter_Details.getFvalue();
		String condition = siem_custom_event_filter_Details.getFcondition();

		if (parameter == null || operator == null || value == null || condition == null) {
			return null;
		}

		if (parameter.trim().length() == 0 || operator.trim().length() == 0 || value.trim().length() == 0
				|| condition.trim().length() == 0) {
			return null;
		}

		// if values are not empty now validate for thier expected format

		if (!validWidgetQueryProperty(parameter) || !validWidgetQueryProperty(operator)
				|| !validWidgetQueryProperty(value) || !validWidgetQueryProperty(condition)) {
			return null;

		}

		// as of now this is the simple query hence only concating strings will work

		sqlQuery = parameter + " " + operator + " '" + value + "'";

		// we will add pre-fix condition
		if (!condition.equalsIgnoreCase("na")) {
			sqlQuery = " " + condition + " " + sqlQuery;
		}
		// //System.out.println("sqlQuery ::"+sqlQuery);
		return sqlQuery;

	}

	private boolean validWidgetQueryProperty(String parameter) {

		// will validate properties if all properties are fixed

		return true;
	}

	@Override
	public JSONArray listBySelectId(String sqlQuery) {
		// //System.out.println("inside resultListforQueryBuilder " + sqlQuery);
		String jData = sqlQuery;
		JSONArray jarray = null;
		String timeperiod = null;
		jarray = new JSONArray();
		HashMap<String, String> hm = DeviceType.hm;
		int percentage = 0;
		double total_per = 0.0;
		try {

			List<Object[]> list = null;
			String default_parameter = getWhereCondition(jData, timeperiod);

			// //System.out.println("wherecondition for list By Id Querry ::: " +
			// default_parameter);

//			String default_parameter = getWhereCondition(jData);
//			parameter = getQuerydata(id, value, operator, condition);

			/*
			 * //System.out.println("Query is: " +
			 * "SELECT r_time,ip_address,l_source_ip,l_source_port,l_destination_ip,l_destination_port,l_param,l_value,l_count\r\n"
			 * +
			 * ",l_msg,l_threat,l_level,l_protocol,sr_no,tip_id,l_severity FROM siem_events_merged_all where "
			 * + default_parameter + "");
			 */
			list = getSession().createSQLQuery(
					"SELECT r_time,ip_address,l_source_ip,l_source_port,l_destination_ip,l_destination_port,l_param,l_value,l_count\r\n"
							+ ",l_msg,l_threat,l_level,l_protocol,sr_no,tip_id,l_severity FROM siem_events_merged_all where "
							+ default_parameter + "")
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
//					jsonrow.put("rawmessage", objects1[16].toString());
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
					// //System.out.println("sourceip == " + objects1[2]);
				} else {
					jsonrow.put("sourceip",
							"<a href='#'   style='color:#60a3e8'  data-target='#modal-editdevice' data-toggle='modal' onclick='viewsourceip(\""
									+ objects1[2].toString() + "\")'>" + objects1[2].toString() + "</a>");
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
					// //System.out.println("l_value of null=:");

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
//					jsonrow.put("count", objects1[8]);
				jsonrow.put("count", "1");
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
				objects1[14] = "NA";
				if (!objects1[14].toString().equalsIgnoreCase("NA")) {
					// //System.out.println("Insdie values:=" + objects1[14].toString());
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
						// //System.out.println("score == " + score);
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

				/*
				 * Criteria crit12 = getSession().createCriteria(device_all_syslogs.class);
				 * ProjectionList proListt2 = Projections.projectionList();
				 * proListt1.add(Projections.property("l_rawmsg"));
				 * crit12.setProjection(proListt1); crit12.add(Restrictions.eq("ipaddress",
				 * ip1));
				 * //System.out.println("threat in object 10..."+objects1[10].toString());
				 * crit12.add(Restrictions.eq("l_threat",objects1[10].toString()));
				 * List<Object[]> lis12 = crit12.list(); for (Object[] objects12 : lis12) {
				 * //System.out.println("inside forrrr");
				 * 
				 * }
				 */

				jarray.put(jsonrow);

			}

		} catch (Exception e) {
			// //System.out.println("[ERROR in resultListforQueryBuilder ]" + e);
			e.printStackTrace();
		}
		// //System.out.println("[INFO] out " + jarray);
		return jarray;
	}

	@Override
	public String getEventSummaryDetailQuerry(String checkdata) {
		// TODO Auto-generated method stub
		String queryOfWidget = "";
		int id = 0;
		try {
			List<siem_custom_event_filter_master> detailDatalist1 = getSession()
					.createQuery("from siem_custom_event_filter_master where filter='" + checkdata + "'").list();
			for (siem_custom_event_filter_master ser : detailDatalist1) {
				id = ser.getId();
			}
			List<siem_custom_event_filter_Details> detailDatalist = getSession()
					.createQuery("from siem_custom_event_filter_Details where filter_id='" + id + "'").list();
			for (siem_custom_event_filter_Details siemwidgetschartdetail : detailDatalist) {
				String resultQuery = getWidgetQuery(siemwidgetschartdetail);
				if (resultQuery == null) {
					return null;
				} else {
					queryOfWidget += resultQuery;
				}
			}
		} catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
			// //System.out.println("[ERROR] in getWidgetCondition " + e);
		}
		// //System.out.println("[queryOfWidget]::: " + queryOfWidget);
		return queryOfWidget;
	}

	@Override
	public String searchbarquerysave(String event, String username) {

		allEvent_search_query_save saveLogin = null;
		saveLogin = new allEvent_search_query_save();
		String result = null;

		String Date = new SimpleDateFormat("yyyy/MM/dd").format(Calendar.getInstance().getTime());
		String Time = new SimpleDateFormat("HH:mm:ss").format(Calendar.getInstance().getTime());

		try {

			List<allEvent_search_query_save> detailDatalist1 = getSession()
					.createQuery("from allEvent_search_query_save where query='" + event + "'").list();

			// //System.out.println("querryyyy List ::: " + detailDatalist1);
			int count1 = 1;
			for (allEvent_search_query_save ser : detailDatalist1) {
				count1 = ser.getCount();
				// //System.out.println("counnttt ::: " + count1);
			}

			if (detailDatalist1.isEmpty()) {

				int count = 1;

				saveLogin.setDate(Date);
				saveLogin.setQuery(event);
				saveLogin.setTime(Time);
				saveLogin.setUser(username);
				saveLogin.setCount(count);

				// //System.out.println("searchbarquerysave values: " + saveLogin);

				getSession().persist(saveLogin);

			} else {

				count1 = count1 + 1;

				// //System.out.println("increased count ::: " + count1);

				Query q = getSession().createSQLQuery(
						"Update allEvent_search_query_save set Count=" + count1 + " where query='" + event + "'");

				int i = q.executeUpdate();

			}

		} catch (Exception e) {
			// //System.out.println("Exception in searchbarquerysave =" + e);
			e.printStackTrace();
		}

		return null;
	}

	@Override
	public JSONArray getTopSuggestions(String username) {

		JSONArray array1 = null;
		array1 = new JSONArray();

		try {

			Query query = getSession().createSQLQuery(
					"SELECT query as query from allEvent_search_query_save ORDER BY Count DESC LIMIT 10");

			@SuppressWarnings("unchecked")
			List<allEvent_search_query_save> dataList = query
					.setResultTransformer(Transformers.aliasToBean(allEvent_search_query_save.class)).list();
			for (allEvent_search_query_save custList : dataList) {
				JSONArray array = null;
				array = new JSONArray();
				array.put(custList.getQuery());
				array1.put(array);
			}
		} catch (Exception e) {
			e.printStackTrace();
		}
		return array1;
	}

	@Override
	public JSONArray viewAllEventListing() {
		// TODO Auto-generated method stub
		// //System.out.println("hihhhhhhhhhhhhhhhhhh");
		JSONArray array = new JSONArray();
		try {

			List<String> dataList = getSession().createSQLQuery("SELECT DISTINCT device_ip FROM add_device").list();
			// //System.out.println("add device listtt ::: " + dataList.toString());
			for (int i = 0; i < dataList.size(); i++) {
				JSONObject object = new JSONObject();
				String ipaddress = dataList.get(i).toString();
				object.put("ipaddress", ipaddress);

				List<String> dataList5 = getSession()
						.createSQLQuery("SELECT device_type FROM add_device WHERE device_ip='" + ipaddress + "'")
						.list();
				for (int k = 0; k < dataList5.size(); k++) {

					String devicetype = dataList5.get(k).toString();
					object.put("devicetype", devicetype);

				}

				JSONArray ipDetails = new JSONArray();
				List<SIEMHostConnector> SIEMHostConnectorList = getSession()
						.createQuery("from SIEMHostConnector where ip_address='" + ipaddress + "'").list();
				for (SIEMHostConnector siemHostConnector : SIEMHostConnectorList) {
//					JSONObject detailobject = new JSONObject();
//					detailobject.put("connector", siemHostConnector.getConnector());
//					detailobject.put("status", siemHostConnector.getStatus());
					JSONArray detailarray = new JSONArray();
					detailarray.put(siemHostConnector.getConnector());
					detailarray.put(siemHostConnector.getStatus());
					ipDetails.put(detailarray);
				}
				object.put("mainJson", ipDetails);
				array.put(object);
			}
			// //System.out.println("arrrayy for table datta ::: " + array);
		} catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
			// //System.out.println("[ERROR] IN viewAllEventListing " + e);
		}
		// //System.out.println("array === " + array);
		return array;
	}

	@Override
	public JSONArray getEditConnectorData(String ipaddress) {
		// TODO Auto-generated method stub
		JSONArray ipDetails = new JSONArray();
		try {
			List<SIEMHostConnector> SIEMHostConnectorList = getSession()
					.createQuery("from SIEMHostConnector where ip_address='" + ipaddress + "'").list();
			for (SIEMHostConnector siemHostConnector : SIEMHostConnectorList) {
				JSONObject detailobject = new JSONObject();
				detailobject.put("connector", siemHostConnector.getConnector());
				detailobject.put("status", siemHostConnector.getStatus());
				ipDetails.put(detailobject);
			}
		} catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
			// //System.out.println("[ERROR] IN getEditConnectorData " + e);
		}
		return ipDetails;
	}

	@Override
	public String insertSyslogConnector(String ipaddress, String connectorType, String devicetype,
			String devicesubtype) {
		// TODO Auto-generated method stub
		String result = null;
		try {
			SIEMHostConnector siemhostconnector = new SIEMHostConnector();
			siemhostconnector.setIp_address(ipaddress);
			siemhostconnector.setConnector(connectorType);
			siemhostconnector.setStatus("active");
			getSession().persist(siemhostconnector);

			SIEM_connector_syslog siem_connector_syslog = new SIEM_connector_syslog();
			siem_connector_syslog.setIp_address(ipaddress);
			siem_connector_syslog.setConnectorType(connectorType);
			siem_connector_syslog.setDeviceType(devicetype);
			siem_connector_syslog.setDeviceSubType(devicesubtype);
			getSession().persist(siem_connector_syslog);
			result = "success";
		} catch (Exception e) {
			// TODO: handle exception
			result = "fail";
			e.printStackTrace();
			// //System.out.println("[ERROR] in insertSyslogConnector" + e);
		}
		return result;
	}

	@Override
	public JSONArray getAPIName() {
		JSONArray array = null;
		try {
			array = new JSONArray();
			ProjectionList proList = Projections.projectionList();
			proList.add(Projections.property("API_NAME"), "API_NAME");
			Criteria detailscriteria = getSession().createCriteria(SMS_CONFIG.class)
					.setProjection(Projections.distinct(proList));
			@SuppressWarnings("unchecked")
			List<SMS_CONFIG> data = detailscriteria.setResultTransformer(Transformers.aliasToBean(SMS_CONFIG.class))
					.list();
			for (SMS_CONFIG all : data) {
				array.put(all.getAPI_NAME());
			}
		} catch (Exception e) {
			// //System.out.println("Exception in ApplicationUserController getAPIName
			// method:
			// " + e);
			e.printStackTrace();
		}
		return array;
	}

	@Override
	public String insertAPIConnector(String ipaddress, String connectorType, String api) {
		// TODO Auto-generated method stub
		String result = null;
		try {
			String active = null;
			String param = null;
			String url = null;
			List<SMS_CONFIG> SMS_CONFIGList = getSession().createQuery("from SMS_CONFIG where API_NAME='" + api + "'")
					.list();
			for (SMS_CONFIG sms_CONFIG : SMS_CONFIGList) {
				active = sms_CONFIG.getACTIVE();
				param = sms_CONFIG.getPARAM();
				url = sms_CONFIG.getURL();
			}

			SIEM_connector_api siem_connector_api = new SIEM_connector_api();
			siem_connector_api.setIp_address(ipaddress);
			siem_connector_api.setConnectorType(connectorType);
			siem_connector_api.setApiName(api);
			siem_connector_api.setActive(active);
			siem_connector_api.setParam(param);
			siem_connector_api.setUrl(url);
			getSession().save(siem_connector_api);

			result = "success";
		} catch (Exception e) {
			// TODO: handle exception
			result = "fail";
			e.printStackTrace();
			// //System.out.println("[ERROR] in insertAPIConnector" + e);
		}
		return result;
	}

	@Override
	public String Add_SyslogSourceLog(String syslog_name, String syslog_sourceIp, String sysLog_port,
			String syslog_Logtype, String syslog_SubType, String sysLog_Version) {
		siem_log_sources_SysLog saveLogin = null;
		saveLogin = new siem_log_sources_SysLog();
		String result = null;

		String timeStamp = new SimpleDateFormat("yyyy/MM/dd_HH:mm:ss").format(Calendar.getInstance().getTime());
		String status = "Active";

		try {

			saveLogin.setDate(timeStamp);
			saveLogin.setLog_Type(syslog_Logtype);
			saveLogin.setName(syslog_name);
			saveLogin.setPort(sysLog_port);
			saveLogin.setSource_Ip(syslog_sourceIp);
			saveLogin.setSub_Type(syslog_SubType);
			saveLogin.setVersion(sysLog_Version);
			saveLogin.setStatus(status);

			// //System.out.println("SaveLogin values: " + saveLogin);

			getSession().persist(saveLogin);

			result = "success";

		} catch (Exception e) {
			// //System.out.println("Exception in save login=" + e);
			e.printStackTrace();
		}

		return result;
	}

	@Override
	public JSONArray getSyslogSourceList() {

		JSONArray array = new JSONArray();

		List<siem_log_sources_SysLog> datalist = getSession().createQuery("FROM siem_log_sources_SysLog").list();

		JSONObject obj = null;

		for (siem_log_sources_SysLog user_details : datalist) {
			obj = new JSONObject();

			obj.put("Date", user_details.getDate());
			obj.put("logtype", user_details.getLog_Type());
			obj.put("name", user_details.getName());
			obj.put("port", user_details.getPort());
			obj.put("sourceip", user_details.getSource_Ip());
			obj.put("status", user_details.getStatus());
			obj.put("subtype", user_details.getSub_Type());
			obj.put("version", user_details.getVersion());

			array.put(obj);

		}
		// //System.out.println("syslog table source data :::: " + array);

		return array;
	}

	@Override
	public JSONArray createPieChart(String groupBy, String limit) {
		// TODO Auto-generated method stub
		// //System.out.println("groupBy == " + groupBy + " limit == " + limit);
		JSONArray array = new JSONArray();
		try {
			int widget_id = 0;
			String condition = "";
			List<SIEMwidgetsChart> datalist = getSession().createQuery("from SIEMwidgetsChart").list();
			for (SIEMwidgetsChart sieMwidgetsChart : datalist) {
				groupBy = sieMwidgetsChart.getGroup_by();
				limit = sieMwidgetsChart.getDatalimit();
				widget_id = sieMwidgetsChart.getSr_no();
			}

			condition = getWidgetCondition(widget_id);
			// //System.out.println("condition == " + condition);

//			List<Object[]> lisport = getSession()
//					.createSQLQuery("select " + groupBy
//							+ ", sum(l_count) as l_count from siem_events_merged_all WHERE LOWER(" + groupBy
//							+ ") <>'na' and " + groupBy + " <>' ' and " + groupBy + " <>'-' and " + groupBy
//							+ "  is not NULL group by " + groupBy + " order by l_count DESC LIMIT " + limit + "")
//					.list();
			List<Object[]> lisport = getSession()
					.createSQLQuery("select " + groupBy + ", sum(l_count) as l_count from siem_events_merged_all WHERE "
							+ condition + " group by " + groupBy + " order by l_count DESC LIMIT " + limit + "")
					.list();
			for (Object[] object : lisport) {
				JSONObject obj = new JSONObject();
				obj.put("name", object[0]);
				obj.put("y", object[1]);
				array.put(obj);
			}
		} catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
			// //System.out.println("[ERROR] in createPieChart " + e);
		}
		// //System.out.println("dynamic dashboard " + array);
		return array;
	}

	private String getWidgetCondition(int widget_id) {
		// TODO Auto-generated method stub
		String queryOfWidget = "";
		try {
			List<SIEMwidgetsChartDetail> detailDatalist = getSession()
					.createQuery("from SIEMwidgetsChartDetail where widget_id='" + widget_id + "'").list();
			for (SIEMwidgetsChartDetail siemwidgetschartdetail : detailDatalist) {

				// check if the returned query is null as it result of worng data

				String resultQuery = getWidgetQuery2(siemwidgetschartdetail);

				if (resultQuery == null) {
					// return null value to notify the user for wrong data filled

					return null;
				} else {

					queryOfWidget += resultQuery;

				}

// 				condition += getWidgetQuery(siemwidgetschartdetail);
//				if (siemwidgetschartdetail.getWcondition().equalsIgnoreCase("na")) {
//					condition += siemwidgetschartdetail.getWparameter() + " "
//							+ siemwidgetschartdetail.getWoperator() + " '" + siemwidgetschartdetail.getWvalue()
//							+ "' ";
//				} else {
//					condition += siemwidgetschartdetail.getWcondition() + " "
//							+ siemwidgetschartdetail.getWparameter() + " " + siemwidgetschartdetail.getWoperator()
//							+ " '" + siemwidgetschartdetail.getWvalue() + "'";
//				}

			}

		} catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
			// //System.out.println("[ERROR] in getWidgetCondition " + e);
		}
		// //System.out.println("[INFO] query built " + queryOfWidget);
		return queryOfWidget;
	}

	private String getWidgetQuery2(SIEMwidgetsChartDetail siemwidgetschartdetail) {

		String sqlQuery = null;
		String parameter = siemwidgetschartdetail.getWparameter();
		String operator = siemwidgetschartdetail.getWoperator();
		String value = siemwidgetschartdetail.getWvalue();
		String condition = siemwidgetschartdetail.getWcondition();

		if (parameter == null || operator == null || value == null || condition == null) {
			return null;
		}

		if (parameter.trim().length() == 0 || operator.trim().length() == 0 || value.trim().length() == 0
				|| condition.trim().length() == 0) {
			return null;
		}

		// if values are not empty now validate for thier expected format

		if (!validWidgetQueryProperty(parameter) || !validWidgetQueryProperty(operator)
				|| !validWidgetQueryProperty(value) || !validWidgetQueryProperty(condition)) {
			return null;

		}

		// as of now this is the simple query hence only concating strings will work

		sqlQuery = parameter + " " + operator + " '" + value + "'";

		// we will add pre-fix condition
		if (!condition.equalsIgnoreCase("na")) {
			sqlQuery = " " + condition + " " + sqlQuery;
		}
		return sqlQuery;
	}

	
	@Override
	public String SaveNode2(String username, String deviceip, String deviceid, String siteaddress, String location,
			String regionname, String city, String deviceid_1, String pincode, String customer, String subcustomer,
			String criticality, String asset, String description, String tenant, String devicesubtype) {
		add_device saveLogin = null;
		saveLogin = new add_device();
		String result = null;

		try {

			// //System.out.println("Inside user else" + "********Customer name====" +
			// username);

			// saveLogin.setSr_no(3);
			saveLogin.setDevice_ip(deviceip);
			saveLogin.setDevice_id("NA");
			saveLogin.setSite_Address(siteaddress);
			saveLogin.setLocation(location);
			saveLogin.setRegion_name(regionname);
			saveLogin.setCity(city);
			saveLogin.setCountry("NA");
			saveLogin.setPin_code(pincode);
			saveLogin.setCustomer(customer);
			saveLogin.setSub_customer(subcustomer);
			saveLogin.setBand("NA");
			saveLogin.setTechnology("NA");
			saveLogin.setDevice_type(deviceid);
			saveLogin.setSubdevice_type("NA");
			saveLogin.setNms_ip("NA");
			saveLogin.setNms_type("NA");
			saveLogin.setHub("NA");
			saveLogin.setNetwork_id("NA");
			saveLogin.setDerived_id("NA");
			saveLogin.setSubnet_mask(deviceid_1);
			saveLogin.setCommunity("NA");
			saveLogin.setCriticality(criticality);
			saveLogin.setAsset(asset);
			saveLogin.setDescription(description);
			// //System.out.println("SaveLogin values: " + saveLogin);

			try {
				getSession().persist(saveLogin);
				// result = "success";
			} catch (Exception e) {
				// //System.out.println("Exception in save login=" + e);
				e.printStackTrace();
			}

			Timestamp timestamp = new Timestamp(System.currentTimeMillis());
			// new SimpleDateFormat("yyyy-MM-dd.H:mm:ss").format(timestamp);
			ArrayList row = new ArrayList<>();
			siem_audit_login_user saveLoginaudit = null;
			saveLoginaudit = new siem_audit_login_user();
			row.add(saveLogin);
			if (row.size() > 0) {

				saveLoginaudit.setUSERNAME(username);
				saveLoginaudit.setACTION("Add Device");
				saveLoginaudit.setACTIVITY("New Device '" + deviceip + "' Added.");
				saveLoginaudit.setCDATE(timestamp);
				getSession().persist(saveLoginaudit);
				result = "success";
			}
		} catch (Exception e) {
			// //System.out.println("Exception in save login=" + e);
			e.printStackTrace();
		}

		return result;
	}

	@Override
	public JSONArray Filter8(String syslog) {

		List<add_device> finalList = new ArrayList();
		JSONArray jarray = new JSONArray();
		JSONArray array1 = new JSONArray();
		// //System.out.println("Inside the Filter8....!!!"+syslog);

		try {

			// //System.out.println("Before Projection List ");
			Session s = getSession();
//			//System.out.println("thisis spartttaaa :>>" + syslog);

			// //System.out.println("s =" + s);
			Criteria crit = getSession().createCriteria(add_device.class);
			crit = crit.setProjection(Projections.projectionList().add(Projections.property("device_ip"))
					.add(Projections.property("device_type")).add(Projections.property("location"))
					.add(Projections.property("region_name")).add(Projections.property("city"))
					.add(Projections.property("customer")).add(Projections.property("sub_customer"))
					.add(Projections.property("Connector_type")));
//			crit.add(Restrictions.eq("Connector_type", syslog));

			if (syslog.contains(",")) {
				String[] res = syslog.split("[,]", 0);
				for (String myStr : res) {
					// System.out.println(myStr);
					crit.add(Restrictions.like("Connector_type", myStr, MatchMode.ANYWHERE));
				}

			} else {

				crit.add(Restrictions.like("Connector_type", syslog, MatchMode.ANYWHERE));
			}

			@SuppressWarnings("unchecked")
			List<Object[]> lis = crit.list();

			for (Object[] objects : lis) {

				JSONArray jarray1 = null;
				jarray1 = new JSONArray();
				jarray1.put(
						"<button class='btn btn-danger' data-toggle='modal' data-target='#modelCompany' onclick='deleteData_device(\""
								+ objects[0].toString() + "\")'><span class='mdi mdi-delete'></span></button>");
				jarray1.put(
						"<button class='btn btn-info edit-data' data-target='#modal-editdevice' data-toggle='modal' onclick='editeData_device(\""
								+ objects[0].toString() + "\",\"" + objects[1].toString() + "\",\""
								+ objects[2].toString() + "\",\"" + objects[3].toString() + "\",\""
								+ objects[4].toString() + "\",\"" + objects[5].toString() + "\",\""
//								+ objects[6].toString() + "\",\"" + objects[7].toString()
								+ "\")'><i class='mdi mdi-table-edit'></button>");

				jarray1.put(objects[0].toString());
				jarray1.put(objects[1].toString());
				jarray1.put(objects[2].toString());
				jarray1.put(objects[3].toString());
				jarray1.put(objects[4].toString());
				jarray1.put(objects[5].toString());
				jarray1.put(objects[6].toString());

				if (objects[7] == null || objects[7].toString().isEmpty() || objects[7].toString().equals("NULL")) {
					jarray1.put("NA");

				} else {
					jarray1.put(objects[7].toString());
				}

				jarray.put(jarray1);
				// //System.out.println("jarray o view node is:" + jarray);

				// finalList.add(dataSet);

			}

		} catch (Exception e) {
			// //System.out.println("Exception in ApplicationUserController
			// getCommandReportDao method: " + e);
			e.printStackTrace();
		}
//		//System.out.println("jsonarray"+finalList);
		return jarray;

	}

	@Override
	public String SaveGroupNames45(String groupName, String membersToBeAdded) {
		// TODO Auto-generated method stub

		GroupNamesMaster saveLogin = null;
		saveLogin = new GroupNamesMaster();
		String result = null;
		boolean flag = true;
		@SuppressWarnings("unchecked")
		List<String> list = getSession().createSQLQuery("SELECT Group_Names FROM GroupNamesMaster").list();

		// System.out.println("list size is :: " + list.size());
		// System.out.println("list Data is :: " + list);

		for (int i = 0; i < list.size(); i++) {
			String user = list.get(i).toString();
			if (user.equalsIgnoreCase(groupName)) {
				flag = false;
			}

		}

		if (flag) { // true
			try {

				saveLogin.setGroup_Names(groupName);
				saveLogin.setMemberstobeAdded(membersToBeAdded);
				getSession().persist(saveLogin);
				result = "success";

			} catch (Exception e) {
				// System.out.println("[ERROR in SaveGroupNames45]" + e);
				e.printStackTrace();
			}
		}

		return result;

	}

	@Override
	public JSONArray ShowallGroupNames11() {
		// TODO Auto-generated method stub

		JSONArray array = null;

		JSONArray final_array = new JSONArray();

		List<GroupNamesMaster> datalist = getSession().createQuery("FROM GroupNamesMaster").list();

		JSONObject obj = null;

		for (GroupNamesMaster user_details : datalist) {
			obj = new JSONObject();
			array = new JSONArray();

			obj.put("Group_Names", user_details.getGroup_Names());
			array.put(obj);

			final_array.put(array);

		}

		// System.out.println("all GroupNames data :: " + final_array);

		return final_array;

	}

	@Override
	public JSONArray GroupListing52() {

		JSONArray array1 = new JSONArray();

		try {

			Query queryparam = getSession().createSQLQuery("Select Group_Names From GroupNamesMaster");
			List<GroupNamesMaster> lisparam = queryparam
					.setResultTransformer(Transformers.aliasToBean(GroupNamesMaster.class)).list();
			for (GroupNamesMaster user_details : lisparam) {
				JSONArray jarray = null;
				jarray = new JSONArray();
				jarray.put(
						"<button class='btn btn-danger' data-toggle='modal' data-target='#modelCompany' onclick='deletegroup(\""
								+ user_details.getGroup_Names() + "\")'><span class='mdi mdi-delete'></span></button>");
				jarray.put(
						"<button class='btn btn-info edit-data' data-target='#modal-editgroup' data-toggle='modal' onclick='editgroup(\""
								+ user_details.getGroup_Names() + "\")'><i class='mdi mdi-table-edit'></button>");

				jarray.put(
						"<button class='btn btn-default' data-toggle='modal' data-target='#groupassigned'  onclick='viewgroup(\""
								+ user_details.getGroup_Names() + "\")'><i class='mdi mdi-eye'></i></button>");
				jarray.put(
						"<button class='btn btn-default' data-toggle='modal' data-target='#modal-assigngroup'  onclick='assigngroup(\""
								+ user_details.getGroup_Names() + "\")'><i class='fa fa-users'></i></button>");

				jarray.put(user_details.getGroup_Names());

				// System.out.println("jarray :::" + jarray);

				array1.put(jarray);
			}

		} catch (Exception e) {
			// System.out.println("Exception in GroupListing52 daoimpl: " + e);
			e.printStackTrace();
		}
		// System.out.println("array1" + array1);
		return array1;

	}

	@Override
	public String saveSubmit45(String groupname40, String datacategory1) {

		// TODO Auto-generated method stub

		GroupNamesMaster saveLogin = null;
		saveLogin = new GroupNamesMaster();
		String result = null;

		try {

			/*
			 * saveLogin.setGroup_Names(groupName);
			 * saveLogin.setMemberstobeAdded(membersToBeAdded);
			 */
			Query query = getSession()
					.createQuery("UPDATE GroupNamesMaster SET Category=:Category WHERE Group_Names=:GroupNames");
			// System.out.println("update query" + query);
			query.setParameter("Category", datacategory1);
			query.setParameter("GroupNames", groupname40);
			int i = query.executeUpdate();

			result = "insert";

		} catch (Exception e) {
			// System.out.println("[ERROR in SaveGroupNames45]" + e);
			e.printStackTrace();
		}

		return result;

	}

	@Override
	public String delete_group45(String deletegroup5) {
		// TODO Auto-generated method stub

		Query q = getSession().createQuery("Delete from GroupNamesMaster where Group_Names=:groupnames");
		q.setParameter("groupnames", deletegroup5);

		int i = q.executeUpdate();
		return "success";

	}

	@Override
	public String edit_group45(String groupName, String membersToBeAdded, String datacategory1, String groupnames) {
		// TODO Auto-generated method stub

		String result = null;
		try {

			JSONArray jsarray = null;
			Query q = getSession().createQuery(
					"UPDATE GroupNamesMaster SET Group_Names=:groupnames,MemberstobeAdded=:members,Category=:category where Group_Names=:Groupnames");
			q.setParameter("groupnames", groupName);
			q.setParameter("members", membersToBeAdded);
			q.setParameter("category", datacategory1);
			q.setParameter("Groupnames", groupnames);
			int i = q.executeUpdate();
			// System.out.println("i :::" + i);
			if (i > 0) {
				// //System.out.println("inside add user");
				result = "success";
			} else {
				result = "error";
			}
			// }
		} catch (Exception e) {
			e.printStackTrace();

		}
		return result;

	}

	@Override
	public JSONArray viewgroupdetails45(String viewgroupname) {
		// TODO Auto-generated method stub

		JSONArray array = new JSONArray();

		JSONArray final_array = new JSONArray();

		List<GroupNamesMaster> datalist = getSession()
				.createQuery("FROM GroupNamesMaster WHERE Group_Names = '" + viewgroupname + "' ").list();

		JSONObject obj = null;
		JSONObject obj1 = null;

		if (datalist.isEmpty()) {

			final_array.put("error");

		} else {
			for (GroupNamesMaster user_details : datalist) {
				obj = new JSONObject();

				obj.put("Group_Name", user_details.getGroup_Names());
				obj.put("MemberstobeAdded", user_details.getMemberstobeAdded());
				obj.put("Category", user_details.getCategory());
				final_array.put(obj);

			}

		}
		System.out.println(" viewgroupdetails45 data  :: " + final_array);
		return final_array;
	}

	@Override
	public String Groupchecked(String username) {
		// TODO Auto-generated method stub

		String result = null;
		String MemberstobeAdded = null;
		String Category = null;
		// System.out.println("username=" + username);

		try {
			ProjectionList prolis = Projections.projectionList();
			prolis.add(Projections.property("MemberstobeAdded"), "MemberstobeAdded");
			prolis.add(Projections.property("Category"), "Category");

			Criteria criteria = getSession().createCriteria(GroupNamesMaster.class)
					.add(Restrictions.eq("Group_Names", username)).setProjection(prolis);
			GroupNamesMaster mp = (GroupNamesMaster) criteria
					.setResultTransformer(Transformers.aliasToBean(GroupNamesMaster.class)).uniqueResult();
			MemberstobeAdded = mp.getMemberstobeAdded();
			Category = mp.getCategory();
			result = MemberstobeAdded + "#" + Category;
			// System.out.println("result in GroupNamesMasterDao method:" + result);

		} catch (Exception e) {
			// System.out.println("Exception in GroupNamesMasterrDao method:" + e);
			e.printStackTrace();
		}

		return result;

	}

	@Override
	public JSONArray Playbooktree(String contextPath) {
		// TODO Auto-generated method stub
		JSONArray array = null;
		try {
			array = new JSONArray();
			JSONObject objMaster = new JSONObject();
			objMaster.put("id", "master");
			objMaster.put("parent", "#");
			objMaster.put("text", "Master");
			objMaster.put("icon", "" + contextPath + "/static/img/tree_icon.png");
			array.put(objMaster);

			List<seim_playbook_master> seim_playbook_master = getSession().createQuery("from seim_playbook_master")
					.list();
			// System.out.println(seim_playbook_master.toString());
			int i = 0;
			int j = 0;
			int k = 0;
			for (seim_playbook_master s : seim_playbook_master) {

				JSONObject obj = new JSONObject();
				obj.put("id", s.getSR_NO());
				obj.put("parent", "master");
				obj.put("text", s.getPlaybook_name());
				array.put(obj);
				// System.out.println("1st json:::" + array);

				List<seim_playbook_detail> seim_playbook_detail = getSession()
						.createQuery("from seim_playbook_detail where playbook_ID='" + s.getSR_NO() + "' ").list();

				// System.out.println(seim_playbook_detail.toString());
				for (seim_playbook_detail s1 : seim_playbook_detail) {
					obj.put("id", "id :" + s1.getProcedure_Number() + "'" + i + "'");
					obj.put("parent", +s1.getPlaybook_ID());
					obj.put("text", "step :" + s1.getProcedure_Number());
					array.put(obj);
					i++;
					// System.out.println("2nd json:::" + array);

//					List<seim_playbook_detail> z = getSession().createQuery("from seim_playbook_detail")
//							.list();
//					
//					//System.out.println("z::"+z);
//					//System.out.println("--------------");
//					for (seim_playbook_detail p3 : z) {
//						
//						//JSONObject obj = new JSONObject();
//						obj.put("id", "idD :" +p3.getSr_no());
//						obj.put("parent",  "id :" + p3.getProcedure_Number()+ "'" + j + "'");
//						obj.put("text",p3.getProcedure_detail());
//						array.put(obj);
//						//System.out.println("child json:::" + array);
//		                j++;
//				
//			}
				}

			}

			List<seim_playbook_detail> z = getSession().createQuery("from seim_playbook_detail").list();

			// System.out.println("z::"+z);
			// System.out.println("--------------");
			for (seim_playbook_detail p3 : z) {

				JSONObject obj = new JSONObject();
				obj.put("id", "idD :" + p3.getSr_no());
				obj.put("parent", "id :" + p3.getProcedure_Number() + "'" + j + "'");
				obj.put("text", p3.getProcedure_name());

				array.put(obj);
				//// System.out.println("child json ::"+array);

				obj.put("id", "IDDD :" + p3.getSr_no());
				obj.put("parent", "id :" + p3.getProcedure_Number() + "'" + j + "'");
				obj.put("text", p3.getProcedure_detail());

				array.put(obj);
				// System.out.println("child json1 ::"+array);
				j++;

			}

		} catch (Exception e) {
			e.printStackTrace();
			// System.out.println("[ERROR] in Playbooktree " + e);
		}
		// System.out.println("Playbooktree json:::" + array);
		return array;
	}

	@Override
	public String setleveldashboard4(String l_level, String pie_Chart) {

		String result = null;

		try {

			L_level saveLogin1 = null;
			saveLogin1 = new L_level();
			Criteria crit = getSession().createCriteria(L_level.class);
			crit = crit.setProjection(Projections.projectionList().add(Projections.property("l_level"), "l_level"));

			crit.add(Restrictions.eq("SR_NO", 1));
			@SuppressWarnings("unchecked")
			List totalRowCount = crit.list();
			// System.out.println("list" + totalRowCount.size());
			// System.out.println("totalRowCount ::" + totalRowCount);

			if (totalRowCount.size() != 0) {
				Query q = getSession().createQuery(
						"UPDATE L_level set l_level=:l_level, piechart_level=:pie_Chart  where  SR_NO=:SR_NO");
				q.setParameter("l_level", l_level);
				q.setParameter("pie_Chart", pie_Chart);
				q.setParameter("SR_NO", 1);

				int i = q.executeUpdate();
				result = "update";
			} else {
				saveLogin1.setL_level(l_level);
				saveLogin1.setPiechart_level(pie_Chart);

				// //System.out.println("SaveLogin values: " + saveLogin1);

				try {
					getSession().persist(saveLogin1);
					result = "insert";
				} catch (Exception e) {
					// //System.out.println("Exception in save login=" + e);
					e.printStackTrace();
				}

			}

		}

		catch (Exception e) {
			// //System.out.println("Exception in save login=" + e);
			e.printStackTrace();
		}

		return result;

	}

	@Override
	public JSONArray lisitngsetLpieparameterdashbord() {

		List<L_level> finalList = new ArrayList();
		JSONArray jarray = new JSONArray();
		JSONArray array1 = new JSONArray();
		// //System.out.println("Inside the getthreatdetails...!!!");

		try {

			// //System.out.println("Before Projection List ");
			Session s = getSession();

			// //System.out.println("s =" + s);
			Criteria crit = getSession().createCriteria(L_level.class);
			crit = crit.setProjection(Projections.projectionList().add(Projections.property("l_level"))
					.add(Projections.property("piechart_level")));

			@SuppressWarnings("unchecked")
			List<Object[]> lis = crit.list();

			for (Object[] objects : lis) {

				L_level dataSet = new L_level();

				JSONArray jarray1 = null;
				jarray1 = new JSONArray();
				jarray1.put(objects[0].toString());
				jarray1.put(objects[1].toString());

				jarray.put(jarray1);
				// //System.out.println(jarray);
				// finalList.add(dataSet);

			}

		} catch (Exception e) {
			// //System.out.println("Exception in setdashborad getCommandReportDao method: "
			// +
			// e);
			e.printStackTrace();
		}
//		//System.out.println("jsonarray"+finalList);
		return jarray;

	}

	@Override
	public String Userchecked(String usernameEditUser) {

		// TODO Auto-generated method stub

		String result = null;
		String BRANCH_NAME = null;

		// System.out.println("username=" + usernameEditUser);

		try {
			ProjectionList prolis = Projections.projectionList();
			prolis.add(Projections.property("branch_name"), "branch_name");

			Criteria criteria = getSession().createCriteria(login_scanplus.class)
					.add(Restrictions.eq("username", usernameEditUser)).setProjection(prolis);
			login_scanplus mp = (login_scanplus) criteria
					.setResultTransformer(Transformers.aliasToBean(login_scanplus.class)).uniqueResult();
			BRANCH_NAME = mp.getBranch_name();

			result = BRANCH_NAME + "#";
			// System.out.println("result in GroupNamesMasterDao method:" + result);

		} catch (Exception e) {
			System.out.println("Exception in GroupNamesMasterrDao  method:" + e);
			e.printStackTrace();
		}
		System.out.println("result in Userchecked  method:" + result);
		return result;

	}

	@Override
	public String updateEditUserApplicationUser(String usernameEditUser, String branch_names, String contactEditUser,
			String emailEditUser, String firstNameEditUser, String lastNameEditUser) {

		String result = null;
		try {

			JSONArray jsarray = null;
			Query q = getSession().createQuery(
					"Update login_scanplus set contact_no=:contact_no,email_id=:email_id,first_name=:first_name,last_name=:last_name,branch_name=:branch_name12 where USERNAME=:uname");
			q.setParameter("contact_no", contactEditUser);
			q.setParameter("branch_name12", branch_names);
			q.setParameter("email_id", emailEditUser);
			q.setParameter("first_name", firstNameEditUser);

			q.setParameter("last_name", lastNameEditUser);
			q.setParameter("uname", usernameEditUser);

			int i = q.executeUpdate();

			if (i != 0) {
				// //System.out.println("inside add user");
				result = "success";
			} else {
				result = "error";
			}
			// }
		} catch (Exception e) {
			e.printStackTrace();

		}
		return result;

	}

	@Override
	public JSONArray kjljson() {
		JSONArray array1 = new JSONArray();
		JSONObject j = null;
		try {

			Query queryparam = getSession().createSQLQuery("Select port,username From ad_integration");
			List<AdIntegration> lisparam = queryparam
					.setResultTransformer(Transformers.aliasToBean(AdIntegration.class)).list();
			for (AdIntegration user_details : lisparam) {

				j = new JSONObject();
				j.put("port", user_details.getPort());
				j.put("username", user_details.getUsername());
				System.out.println("jarray :::" + j);
				// array1.put(j);
				// System.out.println("array1" + array1);
			}
			array1.put(j);
		} catch (Exception e) {
			// System.out.println("Exception in GroupListing52 daoimpl: " + e);
			e.printStackTrace();
		}
		System.out.println("f array1" + array1);
		return array1;
	}

	@Override
	public String saveTpIntegration(String applicationName, String apiUrl, String apiKey, String usernameApp,
			String passwordApp, String scanning) {

		TpAppIntegration tpApp = new TpAppIntegration();
		String result = null;

		try {

			tpApp.setApplicationName(applicationName);
			tpApp.setApiUrl(apiUrl);
			tpApp.setApiKey(apiKey);
			tpApp.setUsernameApp(usernameApp);
			tpApp.setPasswordApp(passwordApp);
			tpApp.setScanning(scanning);

			try {
				getSession().persist(tpApp);
				result = "success";
			} catch (Exception e) {
				result = "error";
				// //System.out.println("Exception in save login=" + e);
				e.printStackTrace();
			}

//			Timestamp timestamp = new Timestamp(System.currentTimeMillis());
//			// new SimpleDateFormat("yyyy-MM-dd.H:mm:ss").format(timestamp);
//			ArrayList row = new ArrayList<>();
//			siem_audit_login_user saveLoginaudit = null;
//			saveLoginaudit = new siem_audit_login_user();
//			row.add(saveLogin);
//			if (row.size() > 0) {}

		} catch (Exception e) {
			// //System.out.println("Exception in save login=" + e);
			e.printStackTrace();
		}

		return result;
	}
}
