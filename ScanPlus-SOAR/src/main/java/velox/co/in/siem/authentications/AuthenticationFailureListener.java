package velox.co.in.siem.authentications;

import java.net.InetAddress;
import java.sql.Timestamp;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpSession;

import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.ApplicationListener;
import org.springframework.security.authentication.event.AuthenticationFailureBadCredentialsEvent;
import org.springframework.security.web.authentication.WebAuthenticationDetails;
import org.springframework.stereotype.Component;

import velox.co.in.siem.model.siem_audit_login_user;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;

/**
 * @author use when authentication fails, we inform the LoginAttemptService of
 *         the IP address from where the unsuccessful attempt originated.
 */
@Component
public class AuthenticationFailureListener implements ApplicationListener<AuthenticationFailureBadCredentialsEvent> {

	public AuthenticationFailureListener() {
		System.out.println("##AuthenticationFailureListener");
//		super();
	}

	// @Autowired
	// public LoginAttemptService loginAttemptService;

	@Autowired
	public HttpSession session;

	@Autowired
	private SessionFactory sessionFactory;

//	@Override
//	public void onApplicationEvent(AuthenticationFailureBadCredentialsEvent event) {
//		System.out.println("Login Failured recorded");
//		WebAuthenticationDetails auth = (WebAuthenticationDetails)
//				event.getAuthentication().getDetails();
//		session.setAttribute("loginFail", "true");
//		//loginAttemptService.loginFailed(auth.getRemoteAddress(),event.getAuthentication().getPrincipal().toString());
//	}

	@Override
	public void onApplicationEvent(AuthenticationFailureBadCredentialsEvent event) {
		System.out.println("Login Failure recorded");

		Session hibernateSession = null;

		try {
			WebAuthenticationDetails auth = (WebAuthenticationDetails) event.getAuthentication().getDetails();
			String username = event.getAuthentication().getPrincipal().toString();
			String clientIp = auth.getRemoteAddress();
			String hostIp = "UNKNOWN"; // ✅ Added for server IP

			// ✅ Enhanced IP detection for LAN / Proxy / Localhost
			try {
				HttpServletRequest request = ((ServletRequestAttributes) RequestContextHolder
						.currentRequestAttributes()).getRequest();

				String[] headerNames = { "X-Forwarded-For", "Proxy-Client-IP", "WL-Proxy-Client-IP",
						"HTTP_X_FORWARDED_FOR", "HTTP_X_FORWARDED", "HTTP_X_CLUSTER_CLIENT_IP", "HTTP_CLIENT_IP",
						"HTTP_FORWARDED_FOR", "HTTP_FORWARDED", "HTTP_VIA", "REMOTE_ADDR" };

				for (String header : headerNames) {
					String ip = request.getHeader(header);
					if (ip != null && ip.length() != 0 && !"unknown".equalsIgnoreCase(ip)) {
						clientIp = ip.split(",")[0].trim();
						break;
					}
				}

				// fallback to request remote addr
				if (clientIp == null || clientIp.isEmpty() || "unknown".equalsIgnoreCase(clientIp)) {
					clientIp = request.getRemoteAddr();
				}

				// handle IPv6 localhost → LAN IP conversion
				if ("0:0:0:0:0:0:0:1".equals(clientIp) || "127.0.0.1".equals(clientIp)) {
					InetAddress localHost = InetAddress.getLocalHost();
					clientIp = localHost.getHostAddress();
				}

				// ✅ Capture host (server) IP
				InetAddress serverHost = InetAddress.getLocalHost();
				hostIp = serverHost.getHostAddress();

			} catch (Exception ex) {
				System.out.println("⚠️ Could not resolve real client IP, fallback to auth.getRemoteAddress()");
			}

			System.out.println("=== Login Failure Detected ===");
			System.out.println("USERNAME : " + username);
			System.out.println("CLIENT IP: " + clientIp);
			System.out.println("HOST IP  : " + hostIp);
			System.out.println("==============================");

			session.setAttribute("loginFail", "true");

			// Prepare audit entity
			siem_audit_login_user saveLoginaudit = new siem_audit_login_user();
			Timestamp timestamp1 = new Timestamp(System.currentTimeMillis());
			saveLoginaudit.setUSERNAME(username);
			saveLoginaudit.setACTION("Login");
			saveLoginaudit.setACTIVITY("Failed Login Attempt for user '" + username + "'");
			saveLoginaudit.setSTATUS("Failed");
			saveLoginaudit.setIP(clientIp);
			saveLoginaudit.setHostIp(hostIp); // ✅ Added line
			saveLoginaudit.setCDATE(timestamp1);

			System.out.println("=== Audit Data to be Inserted ===");
			System.out.println("USERNAME : " + saveLoginaudit.getUSERNAME());
			System.out.println("ACTION   : " + saveLoginaudit.getACTION());
			System.out.println("ACTIVITY : " + saveLoginaudit.getACTIVITY());
			System.out.println("STATUS   : " + saveLoginaudit.getSTATUS());
			System.out.println("CLIENT IP: " + saveLoginaudit.getIP());
			System.out.println("HOST IP  : " + saveLoginaudit.getHostIp());
			System.out.println("CDATE    : " + saveLoginaudit.getCDATE());
			System.out.println("=================================");

			// ✅ Open Hibernate session manually since listener is not transactional
			hibernateSession = sessionFactory.openSession();
			hibernateSession.beginTransaction();
			hibernateSession.persist(saveLoginaudit);
			hibernateSession.getTransaction().commit();
			System.out.println("❌ Login failure audit inserted successfully for USERNAME: " + username);

		} catch (Exception e) {
			System.out.println("⚠️ Exception while inserting login failure record.");
			e.printStackTrace();
		} finally {
			if (hibernateSession != null && hibernateSession.isOpen()) {
				hibernateSession.close();
				System.out.println("Hibernate session closed.");
			}
		}
	}

//	@Override
//	public void onApplicationEvent(AuthenticationFailureBadCredentialsEvent event) {
//		System.out.println("Login Failure recorded");
//
//		Session hibernateSession = null;
//
//		try {
//			WebAuthenticationDetails auth = (WebAuthenticationDetails) event.getAuthentication().getDetails();
//			String username = event.getAuthentication().getPrincipal().toString();
//			String clientIp = auth.getRemoteAddress();
//
//			// ✅ Enhanced IP detection for LAN / Proxy / Localhost
//			try {
//				HttpServletRequest request = ((ServletRequestAttributes) RequestContextHolder
//						.currentRequestAttributes()).getRequest();
//
//				String[] headerNames = { "X-Forwarded-For", "Proxy-Client-IP", "WL-Proxy-Client-IP",
//						"HTTP_X_FORWARDED_FOR", "HTTP_X_FORWARDED", "HTTP_X_CLUSTER_CLIENT_IP", "HTTP_CLIENT_IP",
//						"HTTP_FORWARDED_FOR", "HTTP_FORWARDED", "HTTP_VIA", "REMOTE_ADDR" };
//
//				for (String header : headerNames) {
//					String ip = request.getHeader(header);
//					if (ip != null && ip.length() != 0 && !"unknown".equalsIgnoreCase(ip)) {
//						clientIp = ip.split(",")[0].trim();
//						break;
//					}
//				}
//
//				// fallback to request remote addr
//				if (clientIp == null || clientIp.isEmpty() || "unknown".equalsIgnoreCase(clientIp)) {
//					clientIp = request.getRemoteAddr();
//				}
//
//				// handle IPv6 localhost → LAN IP conversion
//				if ("0:0:0:0:0:0:0:1".equals(clientIp) || "127.0.0.1".equals(clientIp)) {
//					InetAddress localHost = InetAddress.getLocalHost();
//					clientIp = localHost.getHostAddress();
//				}
//
//			} catch (Exception ex) {
//				System.out.println("⚠️ Could not resolve real client IP, fallback to auth.getRemoteAddress()");
//			}
//
//			System.out.println("=== Login Failure Detected ===");
//			System.out.println("USERNAME : " + username);
//			System.out.println("CLIENT IP: " + clientIp);
//			System.out.println("==============================");
//
//			session.setAttribute("loginFail", "true");
//
//			// Prepare audit entity
//			siem_audit_login_user saveLoginaudit = new siem_audit_login_user();
//			Timestamp timestamp1 = new Timestamp(System.currentTimeMillis());
//			saveLoginaudit.setUSERNAME(username);
//			saveLoginaudit.setACTION("Login");
//			saveLoginaudit.setACTIVITY("Failed Login Attempt for user '" + username + "'");
//			saveLoginaudit.setSTATUS("Failed");
//			saveLoginaudit.setIP(clientIp);
//			saveLoginaudit.setCDATE(timestamp1);
//
//			System.out.println("=== Audit Data to be Inserted ===");
//			System.out.println("USERNAME : " + saveLoginaudit.getUSERNAME());
//			System.out.println("ACTION   : " + saveLoginaudit.getACTION());
//			System.out.println("ACTIVITY : " + saveLoginaudit.getACTIVITY());
//			System.out.println("STATUS   : " + saveLoginaudit.getSTATUS());
//			System.out.println("IP       : " + saveLoginaudit.getIP());
//			System.out.println("CDATE    : " + saveLoginaudit.getCDATE());
//			System.out.println("=================================");
//
//			// ✅ Open Hibernate session manually since listener is not transactional
//			hibernateSession = sessionFactory.openSession();
//			hibernateSession.beginTransaction();
//			hibernateSession.persist(saveLoginaudit);
//			hibernateSession.getTransaction().commit();
//			System.out.println("❌ Login failure audit inserted successfully for USERNAME: " + username);
//
//		} catch (Exception e) {
//			System.out.println("⚠️ Exception while inserting login failure record.");
//			e.printStackTrace();
//		} finally {
//			if (hibernateSession != null && hibernateSession.isOpen()) {
//				hibernateSession.close();
//				System.out.println("Hibernate session closed.");
//			}
//		}
//	}

}
