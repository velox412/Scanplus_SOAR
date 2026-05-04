package velox.co.in.siem.authentications;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpSession;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.ApplicationListener;
import org.springframework.security.authentication.event.AuthenticationSuccessEvent;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.web.authentication.WebAuthenticationDetails;
import org.springframework.stereotype.Component;

import velox.co.in.siem.service.HomeService;
import velox.co.in.siem.service.LoginService;


/**
 * @author use
 * we're notifying the LoginAttemptService of the IP address 
 * from which the authentication request originated.
 */
@Component
public class AuthenticationSuccessEventListener 
	implements ApplicationListener<AuthenticationSuccessEvent> {

	public AuthenticationSuccessEventListener() {
		System.out.println("##AuthenticationSuccessEventListener");
//		super();
	}

//	@Autowired
//	private LoginAttemptService loginAttemptService;
	
	@Autowired
	private HttpServletRequest request;
	
	@Autowired
	private LoginService loginService;
	
	@Autowired
	private HomeService homeService;

	@Override
	public void onApplicationEvent(AuthenticationSuccessEvent event) {
		System.out.println("Login success recorded");
		WebAuthenticationDetails auth = (WebAuthenticationDetails)
				event.getAuthentication().getDetails();
		String user = ((User)event.getAuthentication().getPrincipal()).getUsername();
		
		HttpSession session = request.getSession(true);
		
			session.setAttribute("username", user);
	//		session.setAttribute("isFirstLogin", "true");
			//String branchname = loginService.getParameterByUsername(user);
			//session.setAttribute("parameter", branchname);
			homeService.SideUserScopeList(user, request.getContextPath(), request);
			
			
		

		

	}

}
