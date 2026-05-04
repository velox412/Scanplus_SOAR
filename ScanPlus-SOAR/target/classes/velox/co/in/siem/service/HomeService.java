package velox.co.in.siem.service;

import javax.servlet.http.HttpServletRequest;

public interface HomeService {

	StringBuilder SideUserScopeList(String username, String contextPath, HttpServletRequest req);

	StringBuilder HeaderUserScopeList(String username, String contextPath, HttpServletRequest req);

}
