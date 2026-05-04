package velox.co.in.siem.config;

import java.util.EnumSet;

import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.SessionTrackingMode;

import org.springframework.web.context.request.RequestContextListener;
import org.springframework.web.servlet.support.AbstractAnnotationConfigDispatcherServletInitializer;

import velox.co.in.siem.security.SessionListener;

//web.xml
public class AppInitializer extends AbstractAnnotationConfigDispatcherServletInitializer {

	
		 
	    @Override
	    protected Class<?>[] getRootConfigClasses() {
	        return new Class[] { AppConfig.class };
	    }
	  
	    @Override
	    protected Class<?>[] getServletConfigClasses() {
	        return null;
	    }
	  
	    @Override
	    protected String[] getServletMappings() {
	        return new String[] { "/" };
	    }
	    @Override
		public void onStartup(ServletContext servletContext) throws ServletException {
			super.onStartup(servletContext);
			servletContext.addListener(new SessionListener());
			servletContext.addListener(new RequestContextListener());
			servletContext.setSessionTrackingModes(EnumSet.of(SessionTrackingMode.COOKIE));
			servletContext.getSessionCookieConfig().setHttpOnly(true);
//			servletContext.getSessionCookieConfig().setSecure(true);
		}
}
