package velox.co.in.siem.service;

import java.util.HashMap;
import java.util.List;

import org.json.JSONArray;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpServletRequest;
import velox.co.in.siem.dao.LoginDao;
import velox.co.in.siem.model.Audit_logs;
import velox.co.in.siem.security.ActiveDirectory;

import java.net.InetAddress;
import java.sql.Timestamp;
import org.hibernate.SessionFactory;


@Service("LoginService")
@Transactional
public class LoginServiceImpl implements LoginService {

	@Autowired
	LoginDao login_dao;
	@Autowired
	private SessionFactory sessionFactory;

	@Override
	public String getAuthentication(String username, String Password) {
		System.out.println("Inside LoginServiceImpl ");

		return login_dao.getAuthentication(username, Password);
	}

//	@Override
//	public String getlogout(String username) {
//		// System.out.println("Inside LoginServiceImpl ");
//
//		return login_dao.getlogout(username);
//	}
	
	@Override
    public String getlogout(String username, HttpServletRequest request) {
        // Pass request to DAO
        return login_dao.getlogout(username, request);
    }

	@Override
	public HashMap<String, String> getDeviceType() {
		// TODO Auto-generated method stub
		return login_dao.getDeviceTypeDao();
	}

	@Override
	public HashMap<Integer, String> getSetparameter() {
		// TODO Auto-generated method stub
		return login_dao.getsetparameterDao();
	}

	@Override
	public HashMap<Integer, String> getl_level() {
		// TODO Auto-generated method stub
		return login_dao.getl_level();
	}

	@Override
	public String getParameterByUsername(String user) {
		// TODO Auto-generated method stub
		return login_dao.getParameterByUsername(user);
	}

	@Override
	public JSONArray managescope(String session_username) {
		// TODO Auto-generated method stub
		return login_dao.getmanagescop(session_username);
	}

	@Override
	public HashMap<String, String> getDeviceTypeDaodata() {
		// TODO Auto-generated method stub
		return login_dao.getDeviceTypeDaodata();
	}

//	@Override
//	public JSONArray getIP() {
//		// TODO Auto-generated method stub
//		return login_dao.getIP();
//	}
	
	@Override
    public String saveLoginAudit(String username, String status, HttpServletRequest request) {
        return login_dao.saveLoginAudit(username, status, request);
    }
	
	
	@Override
	public String getAuthentication(String username, String password, String activitydash1) {

		System.out.println("Inside LoginServiceImpl ");
		System.out.println("username:::::::::::: "+username);
		System.out.println("password:::::::::::: "+password);
		System.out.println("activitydash1:::::::::::: "+activitydash1);
		
		
		String output = null;
		String controller_response = null;
		String username11 = "";
		String pass11 = "";
		String domainname11 = "";
		String host11 = "";
		String port11 = "";
		 String dateString = "";
		 JSONObject jsonuser = new JSONObject(); 
		 
		 try {
		        jsonuser.put("timestamp", new Timestamp(System.currentTimeMillis()).toString());
		    } catch (Exception e) {
		        e.printStackTrace();
		    }


		
		if (activitydash1 != null && activitydash1.equals("true")) {
//			System.out.println("ActivityDash@@@@@@@@" + activitydash1);
			String ad_output = login_dao.getADVerified(username);
			
			String[] arrOfStr22 = ad_output.split("~");
			// username11=arrOfStr22[0];
			host11 = arrOfStr22[0];
			port11 = arrOfStr22[1];
			domainname11 = arrOfStr22[2];
//			System.out.println("host:" + host11 + " port:" + port11 + " domain:" + domainname11 + " username:"
//					+ username + " password:" + password);

			ActiveDirectory ad = new ActiveDirectory();
			
			boolean status = ad.checkCredentilas(username, password, "@" + domainname11, "ldap://" + host11 + ":" + port11);
			
			System.out.println("Statusss:" + status);
			if (status == true) {
				
				controller_response = "success";
				
				
				    jsonuser.put("eventType", "LoginSuccess");
		            jsonuser.put("username", username);
		            jsonuser.put("message", "AD login successful");
//		            saveAuditLog(jsonuser.toString(), username + " login successfully", username);
		            
				
			} else {
				controller_response = "error";
				
				    jsonuser.put("eventType", "LoginFailed");
		            jsonuser.put("username", username);
		            jsonuser.put("message", "AD login failed");
//		            saveAuditLog(jsonuser.toString(), username + " login failed", username);
			}

		} 

		    return controller_response;

	}
	
private void saveAuditLog(String activity, String message, String user) {
		
        try {
            Audit_logs log = new Audit_logs();
            log.setHOST_NAME(InetAddress.getLocalHost().getHostName());
            log.setMESSAGE(message);
            log.setACTIVITY(activity);
            log.setTimestamp(new Timestamp(System.currentTimeMillis()));
            
            String desktopUsername = System.getProperty("user.name");
           

            String username = user;
            System.out.println("App User (login controller): " + user);
            System.out.println("PC User (desktop): " + desktopUsername);
            log.setUSERNAME(username);

            // Save in DB
            sessionFactory.getCurrentSession().save(log);

            

        } catch (Exception e) {
            e.printStackTrace();
        }
    }
	

}
