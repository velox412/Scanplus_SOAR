package velox.co.in.siem.dao;

import java.net.InetAddress;
import java.net.UnknownHostException;
import java.sql.Timestamp;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpServletRequest;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;
import org.elasticsearch.action.search.SearchResponse;
import org.elasticsearch.search.SearchHit;
import org.elasticsearch.search.aggregations.AggregationBuilders;
import org.elasticsearch.search.aggregations.bucket.terms.TermsAggregationBuilder;
import org.elasticsearch.search.builder.SearchSourceBuilder;
import org.elasticsearch.search.sort.SortBuilders;
import org.elasticsearch.search.sort.SortOrder;
import org.hibernate.Criteria;
import org.hibernate.Query;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.ProjectionList;
import org.hibernate.criterion.Projections;

import org.hibernate.transform.Transformers;
import org.json.JSONArray;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

import org.springframework.transaction.annotation.Transactional;

import ElasticSearch.ElasticConnection;
import ElasticSearch.ElasticConnectionNew;
import velox.co.in.siem.model.AD_INTEGRATION;
import velox.co.in.siem.model.L_level;
import velox.co.in.siem.model.ManageUserScope;
import velox.co.in.siem.model.add_device;

import velox.co.in.siem.model.login_scanplus;
import velox.co.in.siem.model.setdashboardparameter;
import velox.co.in.siem.model.siem_audit_login_user;
import java.util.Iterator;

@Repository("login_dao")
@Transactional
public class LoginDaoImpl extends AbstractDao<Integer, login_scanplus> implements LoginDao {

	@Autowired
	SessionFactory sessionFactory;

	ElasticConnection ElasticConnection = new ElasticConnection();

	HttpServletResponse response = null;
	HttpServletRequest request = null;

	@Override
	public String getAuthentication(String username, String Password) {
		// //System.out.println("Inside LoginDaoImpl getAuthentication method");
		String db_password = null;
		String db_username = null;
//		String db_usertype = null;
//		String db_userfullname = null;

		try {
			// System.out.println("Before Projection List ");
			Session s = getSession();
			// System.out.println("s =" + s);
			// System.out.println("user: " + username + "pass: " + Password);

			//// System.out.println("inside user");
			Query query = getSession().createQuery("from login_scanplus where USERNAME=:USERNAME");
			query.setParameter("USERNAME", username);
			//// System.out.println("usernameeeee:" + username);
			// query.setParameter("USER_TYPE", "User");
			List<login_scanplus> dataList = query.list();
			for (login_scanplus sourceDrive : dataList) {
				//// System.out.println("array = " + sourceDrive.getPass());

				db_password = sourceDrive.getPass();
				db_username = sourceDrive.getUsername();

				// System.out.println(db_password);
			}

		} catch (Exception e) {
			e.printStackTrace();
			// TODO: handle exception
		}

		// System.out.println(db_password + "~" + db_username);
		return db_password + "~" + db_username;
	}

//	@Override
//	public String getlogout(String username) {
//		// //System.out.println("Inside LoginDaoImpl getAuthentication method");
//		String db_password = null;
//		String db_username = null;
//
////		String db_usertype = null;
////		String db_userfullname = null;
//
//		try {
//			// System.out.println("Before Projection List ");
//			Session s = getSession();
//			siem_audit_login_user saveLoginaudit = null;
//			saveLoginaudit = new siem_audit_login_user();
//			Timestamp timestamp1 = new Timestamp(System.currentTimeMillis());
//			saveLoginaudit.setUSERNAME(username);
//			saveLoginaudit.setACTION("Logout");
//			saveLoginaudit.setACTIVITY("Successfully Logout User  '" + username + "'");
//			saveLoginaudit.setCDATE(timestamp1);
//			saveLoginaudit.setSTATUS("Success");
//
//			System.out.println("=== Logout Audit Data to Insert ===");
//			System.out.println("USERNAME : " + saveLoginaudit.getUSERNAME());
//			System.out.println("ACTION   : " + saveLoginaudit.getACTION());
//			System.out.println("ACTIVITY : " + saveLoginaudit.getACTIVITY());
//			System.out.println("CDATE    : " + saveLoginaudit.getCDATE());
//			System.out.println("===================================");
//
//			getSession().persist(saveLoginaudit);
//			System.out.println("✅ Logout audit inserted successfully!");
//
//		} catch (Exception e) {
//			e.printStackTrace();
//			// TODO: handle exception
//		}
//		// System.out.println(db_password + "~" + db_username);
//		return db_password + "~" + db_username;
//	}
	
	
	 @Override
	    public String getlogout(String username, HttpServletRequest request) {
	        // Your implementation with request parameter
		 System.out.println("inside the logout");
	        try {
	            Session s = getSession();
	            siem_audit_login_user saveLoginaudit = new siem_audit_login_user();
	            Timestamp timestamp1 = new Timestamp(System.currentTimeMillis());
	            
	            // Get IP addresses from request
	            String clientIP = getClientIP(request);
	            String hostIP = getServerIP(request);
	            
	            // Set all fields
	            saveLoginaudit.setUSERNAME(username);
	            saveLoginaudit.setACTION("Logout");
	            saveLoginaudit.setACTIVITY("Successfully Logout User '" + username + "'");
	            saveLoginaudit.setCDATE(timestamp1);
	            saveLoginaudit.setSTATUS("Success");
	            saveLoginaudit.setIP(clientIP);
	            saveLoginaudit.setHostIp(hostIP);
	            
	            System.out.println("=== Logout Audit Data ===");
	            System.out.println("USERNAME: " + username);
	            System.out.println("IP: " + clientIP);
	            System.out.println("HOST_IP: " + hostIP);
	            
	            getSession().persist(saveLoginaudit);
	            getSession().flush();
	            
	            return "Success";
	            
	        } catch (Exception e) {
	            e.printStackTrace();
	            return "Error";
	        }
	    }
	    


	// Helper method to get client IP address
	private String getClientIP(HttpServletRequest request) {
	    String ipAddress = request.getHeader("X-Forwarded-For");
	    
	    if (ipAddress == null || ipAddress.isEmpty() || "unknown".equalsIgnoreCase(ipAddress)) {
	        ipAddress = request.getHeader("Proxy-Client-IP");
	    }
	    if (ipAddress == null || ipAddress.isEmpty() || "unknown".equalsIgnoreCase(ipAddress)) {
	        ipAddress = request.getHeader("WL-Proxy-Client-IP");
	    }
	    if (ipAddress == null || ipAddress.isEmpty() || "unknown".equalsIgnoreCase(ipAddress)) {
	        ipAddress = request.getHeader("HTTP_CLIENT_IP");
	    }
	    if (ipAddress == null || ipAddress.isEmpty() || "unknown".equalsIgnoreCase(ipAddress)) {
	        ipAddress = request.getHeader("HTTP_X_FORWARDED_FOR");
	    }
	    if (ipAddress == null || ipAddress.isEmpty() || "unknown".equalsIgnoreCase(ipAddress)) {
	        ipAddress = request.getRemoteAddr();
	    }
	    
	    // Handle IPv6 loopback address
	    if ("0:0:0:0:0:0:0:1".equals(ipAddress) || "::1".equals(ipAddress)) {
	        ipAddress = "127.0.0.1";
	    }
	    
	    return ipAddress;
	}

	// Helper method to get server IP address
	private String getServerIP(HttpServletRequest request) {
	    try {
	        String serverIP = request.getLocalAddr();
	        
	        // If server IP is IPv6 loopback, convert to IPv4
	        if ("0:0:0:0:0:0:0:1".equals(serverIP) || "::1".equals(serverIP)) {
	            serverIP = "127.0.0.1";
	        }
	        
	        // If still getting 0.0.0.0, try alternative methods
	        if ("0.0.0.0".equals(serverIP) || serverIP == null || serverIP.isEmpty()) {
	            try {
	                // Try to get actual server IP
	                InetAddress localHost = InetAddress.getLocalHost();
	                serverIP = localHost.getHostAddress();
	            } catch (UnknownHostException e) {
	                serverIP = "127.0.0.1"; // Default fallback
	            }
	        }
	        
	        return serverIP;
	    } catch (Exception e) {
	        return "127.0.0.1"; // Default fallback
	    }
	}

	public HashMap<String, String> getDeviceTypeDao() {

		System.out.println("inside host ip");

		List<String> list = new ArrayList<>();
		HashMap<String, String> hmip = new HashMap<>();

		try {
//			System.out.println("inside host ip try");
			hmip = new HashMap<String, String>();
			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			searchSourceBuilder.size(2000);
			TermsAggregationBuilder aggregation = AggregationBuilders.terms("device_ip_group")
					.field("device_ip.keyword").size(2000);

			// Add the aggregation to the search source builder
			searchSourceBuilder.aggregation(aggregation);
			searchSourceBuilder.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));
			SearchResponse searchResponse = ElasticConnectionNew.searchrequest(searchSourceBuilder,
					ElasticConnectionNew.SCOPE_INDEX);

//			System.out.println("arrarylist searchResponse::::::::::::::" + searchResponse);

			if (searchResponse != null && searchResponse.getAggregations() != null) {

				SearchHit[] hits1 = searchResponse.getHits().getHits();

				for (SearchHit hit : hits1) {

					Map<String, Object> sourceAsMap = hit.getSourceAsMap();

//					System.out.println("final result" + sourceAsMap);
//					System.out.println("sourceAsMap:" + sourceAsMap.get("device_ip").toString() + ":"
//							+ sourceAsMap.get("device_type").toString());

					String ipaddress = sourceAsMap.get("device_ip").toString();
					String logsource = sourceAsMap.get("log_source").toString();

//					System.out.println("ipaddresss" + ipaddress);
//					System.out.println("logsource" + logsource);

					hmip.put(ipaddress, logsource);

				}

			} else {

			}

			// System.out.println("arr:" + list);
			System.out.println("arrarylist hmip::::::::::::::" + hmip);
			// System.out.println("hm:"+hm);
		} catch (Exception e) {
			// System.out.println("Exception in ApplicationUserController
			// getCommandReportDao method: " + e);

			System.out.println("inside host ip catch" + e);
			e.printStackTrace();
		}
		return hmip;
	}

	public HashMap<String, String> getDeviceTypeDao_bk() {
		HashMap<String, String> hm = null;
		HashMap<String, String> hm1 = null;
		try {
			hm = new HashMap<String, String>();
			hm1 = new HashMap<String, String>();

			ProjectionList proList1 = Projections.projectionList();
			proList1.add(Projections.property("device_type"), "device_type");
			proList1.add(Projections.property("device_ip"), "device_ip");
			proList1.add(Projections.property("location"), "location");
			Criteria detailscriteria1 = getSession().createCriteria(add_device.class)
					.setProjection(Projections.distinct(proList1));

			@SuppressWarnings("unchecked")
			List<add_device> data11 = detailscriteria1.setResultTransformer(Transformers.aliasToBean(add_device.class))
					.list();
			for (add_device all1 : data11) {

				String type = all1.getDevice_type().toString() + "~" + all1.getLocation().toString();
				String ip = all1.getDevice_ip().toString();
				String ip1 = all1.getDevice_ip().toString();
				String branch = all1.getLocation().toString();
				//// System.out.println("ipppdfskjgfjkldskj:" +type);
				hm.put(ip, type);
				// hm.put(ip1, branch);

				// System.out.println("The value :- " + hm.get(ip));
				// System.out.println("The value of branch of first :- " + hm.get(ip1));

			}

		} catch (Exception e) {
			// System.out.println("Exception in ApplicationUserController
			// getCommandReportDao method: " + e);
			e.printStackTrace();
		}
		return hm;
	}

	@Override
	public HashMap<Integer, String> getsetparameterDao() {
		HashMap<Integer, String> values = null;
		try {
			values = new HashMap<Integer, String>();

			ProjectionList proList1 = Projections.projectionList();
			proList1.add(Projections.property("monthly"), "monthly");
			proList1.add(Projections.property("daily"), "daily");
			proList1.add(Projections.property("hours"), "hours");

			Criteria detailscriteria1 = getSession().createCriteria(setdashboardparameter.class)
					.setProjection(Projections.distinct(proList1));

			@SuppressWarnings("unchecked")
			List<setdashboardparameter> data11 = detailscriteria1
					.setResultTransformer(Transformers.aliasToBean(setdashboardparameter.class)).list();
			for (setdashboardparameter all1 : data11) {

				String type = all1.getMonthly().toString() + "~" + all1.getDaily().toString() + "~"
						+ all1.getHours().toString();

				// System.out.println("ipppdfskjgfjkldskj tupessss:" +type);
				values.put(1, type);
				// hm.put(ip1, branch);
				System.out.println("The value of :- " + values.get(1));
			}

		} catch (Exception e) {
			// System.out.println("Exception in ApplicationUserController
			// getCommandReportDao method: " + e);
			e.printStackTrace();
		}
		System.out.println("values :::" + values);
		return values;
	}

	@Override
	public HashMap<Integer, String> getl_level() {
		// TODO Auto-generated method stub

		HashMap<Integer, String> l_level = null;
		try {

			l_level = new HashMap<Integer, String>();
			ProjectionList proList1 = Projections.projectionList();
			proList1.add(Projections.property("l_level"), "l_level");
			proList1.add(Projections.property("piechart_level"), "piechart_level");

			Criteria detailscriteria1 = getSession().createCriteria(L_level.class)
					.setProjection(Projections.distinct(proList1));

			@SuppressWarnings("unchecked")
			List<L_level> data11 = detailscriteria1.setResultTransformer(Transformers.aliasToBean(L_level.class))
					.list();
			for (L_level all1 : data11) {
				String type = all1.getL_level() + "~" + all1.getPiechart_level();
				l_level.put(1, type);
			}

		} catch (Exception e) {
			// System.out.println("Exception in getl_level daoimpl method: " + e);
			e.printStackTrace();
		}
		return l_level;

	}

	@Override
	public String getParameterByUsername(String user) {
		// TODO Auto-generated method stub
		String result = null;

		try {
			Query query = getSession()
					.createSQLQuery("Select BRANCH_NAME from login_scanplus where USERNAME='" + user + "'");
			List<Object> lis = query.list();
			for (Object l : lis) {
				result = l.toString();
			}
			System.out.println(result);
		} catch (Exception e) {
			e.printStackTrace();
		}
		return result;
	}

	@Override
	public JSONArray getmanagescop(String session_username) {
		JSONArray final_array = new JSONArray();
		List<ManageUserScope> datalist = getSession()
				.createQuery("FROM ManageUserScope WHERE USERNAME = '" + session_username + "' ").list();
		if (datalist.isEmpty()) {
			final_array.put("error");
		} else {
			for (ManageUserScope user_scope : datalist) {
				final_array.put(user_scope.getAdmin());
//				System.out.println("type123 " + user_scope);
			}
		}
//		System.out.println("alert managescope data :: " + final_array);
		return final_array;
	}

	public HashMap<String, String> getDeviceTypeDaodata() {

		List<String> list = new ArrayList<>();
		HashMap<String, String> hmip = new HashMap<>();

		try {
			hmip = new HashMap<String, String>();
			SearchSourceBuilder searchSourceBuilder = new SearchSourceBuilder();
			TermsAggregationBuilder aggregation = AggregationBuilders.terms("device_ip_group")
					.field("device_ip.keyword").size(1000);

			// Add the aggregation to the search source builder
			searchSourceBuilder.aggregation(aggregation);
			searchSourceBuilder.sort(SortBuilders.fieldSort("@timestamp").order(SortOrder.DESC));
			SearchResponse searchResponse = ElasticConnectionNew.searchrequest(searchSourceBuilder,
					ElasticConnectionNew.SCOPE_INDEX);
			if (searchResponse != null && searchResponse.getAggregations() != null) {

				SearchHit[] hits1 = searchResponse.getHits().getHits();

				for (SearchHit hit : hits1) {

					Map<String, Object> sourceAsMap = hit.getSourceAsMap();
//					System.out.println("final result" + sourceAsMap);
//					System.out.println("sourceAsMap:" + sourceAsMap.get("device_ip").toString() + ":"
//							+ sourceAsMap.get("device_type").toString());
					String ipaddress = sourceAsMap.get("device_ip").toString();
					String logsource = sourceAsMap.get("log_source").toString();

//					System.out.println("ipaddresss" + ipaddress);
//					System.out.println("logsource" + logsource);

					hmip.put(ipaddress, logsource);

				}

			} else {

			}

			// System.out.println("arr:" + list);

//			System.out.println("arrarylist hmip::::::::::" + hmip);
//System.out.println("hm:"+hm);
		} catch (Exception e) {
			// System.out.println("Exception in ApplicationUserController
			// getCommandReportDao method: " + e);
			e.printStackTrace();
		}
		return hmip;

	}
//	 Method to save login audit (with IP normalization for localhost)
	public String saveLoginAudit(String username, String status, HttpServletRequest request) {
	    try {
	        Session s = getSession();
	        siem_audit_login_user loginAudit = new siem_audit_login_user();
	        Timestamp timestamp = new Timestamp(System.currentTimeMillis());
	        
	        // ✅ Get IP addresses with NORMALIZATION for login
	        String clientIP = getClientIPForLogin(request);
	        String hostIP = getServerIPForLogin(request);
	        
	        // Set all fields for login
	        loginAudit.setUSERNAME(username);
	        loginAudit.setACTION("Login");
	        loginAudit.setACTIVITY("User login attempt - " + status);
	        loginAudit.setCDATE(timestamp);
	        loginAudit.setSTATUS(status);
	        loginAudit.setIP(clientIP);           // Normalized IP
	        loginAudit.setHostIp(hostIP);         // Normalized Host IP
	        
	        System.out.println("=== Login Audit Data (with normalization) ===");
	        System.out.println("USERNAME: " + username);
	        System.out.println("STATUS: " + status);
	        System.out.println("IP: " + clientIP);
	        System.out.println("HOST_IP: " + hostIP);
	        System.out.println("============================================");
	        
	        getSession().persist(loginAudit);
	        getSession().flush();
	        
	        return "Success";
	        
	    } catch (Exception e) {
	        e.printStackTrace();
	        return "Error: " + e.getMessage();
	    }
	}

	// ✅ IP Helper method SPECIFICALLY FOR LOGIN (with normalization)
	private String getClientIPForLogin(HttpServletRequest request) {
	    String ipAddress = request.getHeader("X-Forwarded-For");
	    
	    if (ipAddress == null || ipAddress.isEmpty() || "unknown".equalsIgnoreCase(ipAddress)) {
	        ipAddress = request.getHeader("Proxy-Client-IP");
	    }
	    if (ipAddress == null || ipAddress.isEmpty() || "unknown".equalsIgnoreCase(ipAddress)) {
	        ipAddress = request.getHeader("WL-Proxy-Client-IP");
	    }
	    if (ipAddress == null || ipAddress.isEmpty() || "unknown".equalsIgnoreCase(ipAddress)) {
	        ipAddress = request.getHeader("HTTP_CLIENT_IP");
	    }
	    if (ipAddress == null || ipAddress.isEmpty() || "unknown".equalsIgnoreCase(ipAddress)) {
	        ipAddress = request.getHeader("HTTP_X_FORWARDED_FOR");
	    }
	    if (ipAddress == null || ipAddress.isEmpty() || "unknown".equalsIgnoreCase(ipAddress)) {
	        ipAddress = request.getRemoteAddr();
	    }
	    
	    // ✅ NORMALIZE for login: Convert IPv6 loopback to 127.0.0.1
	    return normalizeIPForLogin(ipAddress);
	}

	// ✅ Server IP Helper method SPECIFICALLY FOR LOGIN (with normalization)
	private String getServerIPForLogin(HttpServletRequest request) {
	    String serverIP = request.getLocalAddr();
	    
	    // ✅ NORMALIZE for login: Convert IPv6 loopback to 127.0.0.1
	    return normalizeIPForLogin(serverIP);
	}

	// ✅ Normalization method SPECIFICALLY FOR LOGIN
	private String normalizeIPForLogin(String ipAddress) {
	    if (ipAddress == null || ipAddress.trim().isEmpty()) {
	        return "0.0.0.0";
	    }
	    
	    ipAddress = ipAddress.trim();
	    
	    // Convert all IPv6 loopback variations to 127.0.0.1 for login
	    if ("0:0:0:0:0:0:0:1".equals(ipAddress) || 
	        "::1".equals(ipAddress) || 
	        "0.0.0.0.0.0.0.1".equals(ipAddress) ||
	        "::0.0.0.1".equals(ipAddress) ||
	        "localhost".equalsIgnoreCase(ipAddress)) {
	        return "127.0.0.1";
	    }
	    
	    // Keep 127.0.0.1 as is
	    if ("127.0.0.1".equals(ipAddress)) {
	        return "127.0.0.1";
	    }
	    
	    // Handle 0.0.0.0 - return as is for login
	    if ("0.0.0.0".equals(ipAddress) || 
	        "::".equals(ipAddress) ||
	        "0:0:0:0:0:0:0:0".equals(ipAddress)) {
	        return "0.0.0.0";
	    }
	    
	    // For any other IP, return as is
	    return ipAddress;
	}
	
	@Override
	public String getADVerified(String username) {

        String user="";
        String host="";
        String port="";
        String domain_name="";
        System.out.println("%%%%%%%%%%%%%");
      
		try {
			System.out.println("Before Projection List ");
			Session s=getSession();
			
			System.out.println("s ="+s);
			Criteria crit = sessionFactory.getCurrentSession().createCriteria(AD_INTEGRATION.class);
			ProjectionList proList = Projections.projectionList();
			System.out.println("Projection List started");
			
			proList.add(Projections.property("HOST"), "HOST");
			proList.add(Projections.property("PORT"), "PORT");
			proList.add(Projections.property("DOMAIN_NAME"), "DOMAIN_NAME");
			crit.setProjection(Projections.distinct(proList));
		
			long row=0;
			String SQL_QUERY = "SELECT COUNT(*) FROM AD_INTEGRATION";
			  Query query = s.createQuery(SQL_QUERY);
			  for(Iterator it=query.iterate();it.hasNext();)
			  {
			  row = (Long) it.next();
			   System.out.print("Count here: " + row+" ");
			  }
			  
			  if(row!=0) {
			@SuppressWarnings("unchecked")
			List<AD_INTEGRATION> dataList = crit.setResultTransformer(Transformers.aliasToBean(AD_INTEGRATION.class))
					.list();

			for (AD_INTEGRATION sourceDrive : dataList) {
				
				System.out.println("getUsername = "+sourceDrive.getUSERNAME());
				System.out.println("getHost = "+sourceDrive.getHOST());
				System.out.println("getPort = "+sourceDrive.getPORT());
				System.out.println("getDomain_name = "+sourceDrive.getDOMAIN_NAME());
				
						host=sourceDrive.getHOST();
						port=sourceDrive.getPORT();
						domain_name=sourceDrive.getDOMAIN_NAME();
						
			}
			  }
		} catch (Exception e) {
			e.printStackTrace();
			System.out.println("ERRROR inf AD get values"+e);
		}
		
		System.out.println(" host~port~domain_name==="+ host+"~"+port+"~"+domain_name);
		return host+"~"+port+"~"+domain_name;
	}
	
}
