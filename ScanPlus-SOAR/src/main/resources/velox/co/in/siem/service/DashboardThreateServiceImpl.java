package velox.co.in.siem.service;

import java.util.List;

import org.json.JSONArray ;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import velox.co.in.siem.dao.DashboardDao;
import velox.co.in.siem.dao.DashboardThreateDao;
import velox.co.in.siem.listing.ThreatEventListing;

@Service("DashboardThreateService")
@Transactional
public class DashboardThreateServiceImpl implements DashboardThreateService{

	
	@Autowired
	DashboardThreateDao dashboardthreate_dao;
	
	public JSONArray getCurrentThreatCounts1(String ip) {
		// TODO Auto-generated method stub
		return dashboardthreate_dao.getCurrentThreatCounts1(ip);
	}
//	public JSONArray getThreatDetails()
//	{
//		// TODO Auto-generated method stub
//		return dashboardthreate_dao.getThreatDetails();
//	}
	
	@Override
	public List<ThreatEventListing> getThreatDetails(String ip_val) {
		return dashboardthreate_dao.getThreatDetails(ip_val);

	}
	
}

