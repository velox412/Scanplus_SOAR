package velox.co.in.siem.security;
import org.springframework.security.web.context.AbstractSecurityWebApplicationInitializer;

public class SecurityWebApplicationInitializer extends AbstractSecurityWebApplicationInitializer {

	 protected Class<?>[] getRootConfigClasses() {
	        return new Class[] {SecurityConfiguration.class};
	    }

	@Override
	protected boolean enableHttpSessionEventPublisher() {
		// TODO Auto-generated method stub
		return true;
	}
}

