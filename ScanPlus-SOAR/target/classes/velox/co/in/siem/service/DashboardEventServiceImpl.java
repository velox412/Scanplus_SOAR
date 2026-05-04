package velox.co.in.siem.service;

import java.util.List;

import org.json.JSONArray;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import velox.co.in.siem.dao.DashboardEventDao;

import velox.co.in.siem.listing.detailsListing;

@Service("DashboardEventService")
@Transactional
public class DashboardEventServiceImpl implements DashboardEventService  {
	@Autowired
	DashboardEventDao dashboardevent_dao;
	public List<detailsListing> getEventDetails() {
		return dashboardevent_dao.getEventDetails();
		
	}
//	@Override
//	public JSONArray getDeviceIPfor() {
//		// TODO Auto-generated method stub
//		return dashboardevent_dao.getDeviceIPfor();
//	}
	
	
	
}
