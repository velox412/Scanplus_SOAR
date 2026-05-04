package velox.co.in.siem.service;

import javax.servlet.http.HttpServletRequest;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import velox.co.in.siem.dao.HomeDao;

@Service("HomeService")
@Transactional
public class HomeServiceImpl implements HomeService {

	@Autowired
	HomeDao home_dao;

	@Override
	public StringBuilder SideUserScopeList(String username, String contextPath, HttpServletRequest req) {
		// TODO Auto-generated method stub
		return home_dao.SideUserScopeList(username, contextPath, req);
	}

	@Override
	public StringBuilder HeaderUserScopeList(String username, String contextPath, HttpServletRequest req) {
		// TODO Auto-generated method stub
		return home_dao.HeaderUserScopeList(username, contextPath, req);
	}

}
