package velox.co.in.siem.dao;

import javax.servlet.http.HttpServletRequest;

public interface HomeDao {
	StringBuilder SideUserScopeList(String username, String contextPath, HttpServletRequest req);
	StringBuilder HeaderUserScopeList(String username, String contextPath, HttpServletRequest req);
}
