package velox.co.in.siem.dao;

import java.net.InetAddress;
import java.sql.Timestamp;
import java.util.List;

import javax.servlet.http.HttpServletRequest;

import org.hibernate.Criteria;
import org.hibernate.Hibernate;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Repository;

import velox.co.in.siem.model.User;
import velox.co.in.siem.model.siem_audit_login_user;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;

@Repository("userDao")
public class UserDaoImpl extends AbstractDao<Integer, User> implements UserDao {

	static final Logger logger = LoggerFactory.getLogger(UserDaoImpl.class);

	public User findById(int id) {
		User user = getByKey(id);
		if (user != null) {
			Hibernate.initialize(user.getUserProfiles());
		}
		return user;
	}

	public User findBySSO(String sso) {
		logger.info("SSO : {}", sso);
		Criteria crit = createEntityCriteria();
		crit.add(Restrictions.eq("ssoId", sso));
		User user = (User) crit.uniqueResult();

		if (user != null) {
			Hibernate.initialize(user.getUserProfiles());
			String user1 = user.getSsoId().toString();

			String clientIp = "UNKNOWN";
			String hostIp = "UNKNOWN";

			try {
				HttpServletRequest request = ((ServletRequestAttributes) RequestContextHolder
						.currentRequestAttributes()).getRequest();

				// ✅ Get Client IP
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

				if ("UNKNOWN".equals(clientIp) || clientIp.isEmpty()) {
					clientIp = request.getRemoteAddr();
				}

				// ✅ Get Host IP (server machine)
				InetAddress localHost = InetAddress.getLocalHost();
				hostIp = localHost.getHostAddress();

				System.out.println("Client IP (resolved): " + clientIp);
				System.out.println("Host IP (server): " + hostIp);

			} catch (Exception e) {
				logger.warn("Could not fetch IP addresses", e);
			}

			// ✅ Save login audit with both IPs
			siem_audit_login_user saveLoginaudit = new siem_audit_login_user();
			Timestamp timestamp1 = new Timestamp(System.currentTimeMillis());
			saveLoginaudit.setUSERNAME(user1);
			saveLoginaudit.setACTION("Login");
			saveLoginaudit.setACTIVITY("Successfully Login User '" + user1 + "'");
			saveLoginaudit.setCDATE(timestamp1);
			saveLoginaudit.setSTATUS("Success");
			saveLoginaudit.setIP(clientIp);
			saveLoginaudit.setHostIp(hostIp); // ✅ insert host IP

			getSession().persist(saveLoginaudit);
		}

		return user;
	}

//	public User findBySSO(String sso) {
//		logger.info("SSO : {}", sso);
//		Criteria crit = createEntityCriteria();
//		crit.add(Restrictions.eq("ssoId", sso));
//		User user = (User) crit.uniqueResult();
//		if (user != null) {
//			Hibernate.initialize(user.getUserProfiles());
//			String user1 = user.getSsoId().toString();
//
//			String clientIp = "UNKNOWN";
//			try {
//				HttpServletRequest request = ((ServletRequestAttributes) RequestContextHolder
//						.currentRequestAttributes()).getRequest();
//
//				// Try to fetch IP from common proxy headers first
//				String[] headerNames = { "X-Forwarded-For", "Proxy-Client-IP", "WL-Proxy-Client-IP",
//						"HTTP_X_FORWARDED_FOR", "HTTP_X_FORWARDED", "HTTP_X_CLUSTER_CLIENT_IP", "HTTP_CLIENT_IP",
//						"HTTP_FORWARDED_FOR", "HTTP_FORWARDED", "HTTP_VIA", "REMOTE_ADDR" };
//
//				for (String header : headerNames) {
//					String ip = request.getHeader(header);
//					if (ip != null && ip.length() != 0 && !"unknown".equalsIgnoreCase(ip)) {
//						clientIp = ip.split(",")[0].trim(); // Take first if multiple
//						break;
//					}
//				}
//
//				// Fallback to remote address if still unknown
//				if ("UNKNOWN".equals(clientIp) || clientIp.isEmpty()) {
//					clientIp = request.getRemoteAddr();
//				}
//
//				// Convert IPv6 loopback to real LAN IP
//				if ("0:0:0:0:0:0:0:1".equals(clientIp) || "127.0.0.1".equals(clientIp)) {
//					InetAddress localHost = InetAddress.getLocalHost();
//					clientIp = localHost.getHostAddress();
//				}
//
//				System.out.println("Client IP (resolved): " + clientIp);
//
//			} catch (Exception e) {
//				logger.warn("Could not fetch client IP address", e);
//			}
//
//			siem_audit_login_user saveLoginaudit = null;
//			saveLoginaudit = new siem_audit_login_user();
//			Timestamp timestamp1 = new Timestamp(System.currentTimeMillis());
//			saveLoginaudit.setUSERNAME(user1);
//			saveLoginaudit.setACTION("Login");
//			saveLoginaudit.setACTIVITY("Successfully Login User  '" + user1 + "'");
//			saveLoginaudit.setCDATE(timestamp1);
//			saveLoginaudit.setSTATUS("Success");
//			saveLoginaudit.setIP(clientIp); // ✅ set IP here
//
//			getSession().persist(saveLoginaudit);
//		}
//		return user;
//	}

	@SuppressWarnings("unchecked")
	public List<User> findAllUsers() {
		Criteria criteria = createEntityCriteria().addOrder(Order.asc("firstName"));
		criteria.setResultTransformer(Criteria.DISTINCT_ROOT_ENTITY);// To avoid duplicates.
		List<User> users = (List<User>) criteria.list();

		// No need to fetch userProfiles since we are not showing them on list page. Let
		// them lazy load.
		// Uncomment below lines for eagerly fetching of userProfiles if you want.
		/*
		 * for(User user : users){ Hibernate.initialize(user.getUserProfiles()); }
		 */
		return users;
	}

	public void save(User user) {
		persist(user);
	}

	public void deleteBySSO(String sso) {
		Criteria crit = createEntityCriteria();
		crit.add(Restrictions.eq("ssoId", sso));
		User user = (User) crit.uniqueResult();
		delete(user);
	}

}
