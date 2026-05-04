package velox.co.in.siem.security;

import java.sql.Timestamp;
import java.util.ArrayList;
import java.util.List;
 
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import velox.co.in.siem.dao.AbstractDao;
import velox.co.in.siem.model.User;
import velox.co.in.siem.model.UserProfile;
import velox.co.in.siem.model.login_scanplus;
import velox.co.in.siem.model.siem_audit_login_user;
import velox.co.in.siem.service.LoginService;
import velox.co.in.siem.service.UserService;
import javax.servlet.http.HttpServletRequest;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;
 
 
@Service("customUserDetailsService")
public class CustomUserDetailsService  implements UserDetailsService {
 
    static final Logger logger = LoggerFactory.getLogger(CustomUserDetailsService.class);
     
    @Autowired
    private UserService userService;
    @Autowired
    private LoginService loginService;
    
    
    @Transactional(readOnly = true)
	public UserDetails loadUserByUsername(String ssoId) throws UsernameNotFoundException {

		System.out.println("Inside loadUserByUsername");
		HttpServletRequest request = ((ServletRequestAttributes) RequestContextHolder.getRequestAttributes())
				.getRequest();

		String password = request.getParameter("password");
		String adLogin = request.getParameter("adLogin");

		System.out.println("AD Login checkbox value: " + adLogin);

		// ---------------- AD LOGIN ----------------
		if ("on".equalsIgnoreCase(adLogin)) {
             System.out.println("In side if ");
			String result = loginService.getAuthentication(ssoId, password, "true");

			if (!"success".equalsIgnoreCase(result)) {
				throw new UsernameNotFoundException("AD Authentication Failed");
			}
			User user = userService.findBySSO(ssoId);
			return new org.springframework.security.core.userdetails.User(user.getSsoId(), user.getPassword(), true,
					true, true, true, getGrantedAuthorities(user));
		} else {

			User user = userService.findBySSO(ssoId);
			System.out.println("Inside CustomUserDetails..#@$" + user);
			logger.info("User : {}", user);
			if (user == null) {
				logger.info("User not found");
				throw new UsernameNotFoundException("Username not found");
			}
			System.out.println("usernaMe: " + user.getSsoId() + " ,passsword: " + user.getPassword());
			System.out.println("getGrantedAuthorities(user): " + getGrantedAuthorities(user));
			return new org.springframework.security.core.userdetails.User(user.getSsoId(), user.getPassword(), true,
					true, true, true, getGrantedAuthorities(user));

		}

	}
    
    
    
    
     
//    @Transactional(readOnly=true)
//    public UserDetails loadUserByUsername(String ssoId)
//            throws UsernameNotFoundException {
//    	
//		
//		System.out.println("app contorler loginuser");
//        User user = userService.findBySSO(ssoId);
//        System.out.println("Inside CustomUserDetails..#@$");
//        logger.info("User : {}", user);
//        if(user==null){
//            logger.info("User not found");
//            throw new UsernameNotFoundException("Username not found");
//        }
//        System.out.println("usernaMe: "+user.getSsoId()+" ,passsword: "+user.getPassword());
//            return new org.springframework.security.core.userdetails.User(user.getSsoId(), user.getPassword(), 
//                 true, true, true, true, getGrantedAuthorities(user));
//           
//    }
   
     
    private List<GrantedAuthority> getGrantedAuthorities(User user){
        List<GrantedAuthority> authorities = new ArrayList<GrantedAuthority>();
         
        for(UserProfile userProfile : user.getUserProfiles()){
            logger.info("UserProfile : {}", userProfile);
            authorities.add(new SimpleGrantedAuthority("ROLE_"+userProfile.getType()));
        }
        logger.info("authorities : {}", authorities);
        return authorities;
    }
     
}