package velox.co.in.siem.security;
import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.util.Date;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpSession;
import javax.servlet.http.HttpSessionEvent;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.web.authentication.WebAuthenticationDetails;
import org.springframework.security.web.session.HttpSessionEventPublisher;

import velox.co.in.siem.model.login_scanplus;


public class SessionListener extends HttpSessionEventPublisher {


	@Autowired
	HttpServletRequest request;

	@Override
	public void sessionCreated(HttpSessionEvent event) {
		// TODO Auto-generated method stub
		System.out.println("SESSION CREATED " + new Date());
		event.getSession().setMaxInactiveInterval(60*15);
		
	
	}

	@Override
	public void sessionDestroyed(HttpSessionEvent event) {
		// TODO Auto-generated method stub
		System.out.println("SESSION DESTROYED " + new Date());
		HttpSession session = event.getSession();
		String sourceIp = event.getSource().toString();
		System.out.println("sesion user"+session.getAttribute("username"));
		String user="";
		try {
		user = session.getAttribute("username").toString();
		}
		catch (Exception e) {
			// TODO: handle exception
		}
		System.out.println("session des: \"" + user + "\"\nfrom source: "+sourceIp);
		if (user != null) {
			getDateAndTime();
			System.out.println("testing..1");
			try {
				System.out.println("testing..2");
//				auditLoginUserDao.persistAuditLogin(user,
//						"User Login Session Invalidated sourceIP: ["+sourceIp+"]", loginDate, loginCDate);
				System.out.println("testing..3");
			} catch (Exception e) {
				System.out.println("Excepiton in invalid logging" + e);
				e.printStackTrace();
			}
			System.out.println("testing..4");
		
	    	
		}
	
	}

	String loginCDate;
	Date loginDate;

	public void getDateAndTime() {
		SimpleDateFormat formatter = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
		String ctime = null;
		Date date = null;
		String timestamp = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss").format(new java.util.Date());
		try {
			DateFormat sdf = new SimpleDateFormat("HH:mm:ss");
			date = formatter.parse(timestamp);
			System.out.println("timstamp=" + date);
			ctime = sdf.format(date);
		} catch (Exception e) {
			System.err.println("[LOGIN EXP] exception in date convert: " + e);
		}
		this.loginDate = date;
		this.loginCDate = ctime;
	}
}
