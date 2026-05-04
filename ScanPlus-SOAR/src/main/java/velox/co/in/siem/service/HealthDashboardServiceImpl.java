package velox.co.in.siem.service;

import org.json.JSONArray;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import velox.co.in.siem.dao.HealthDashboardDao;


@Service("HealthDashboardService")
@Transactional
public class HealthDashboardServiceImpl implements HealthDashboardService{

	
	@Autowired
	HealthDashboardDao healthdashboard_dao;
	
	@Override
	public JSONArray getDestIpDetails() {
		// TODO Auto-generated method stub
		return healthdashboard_dao.getDestIpDetails();
	}

	public JSONArray getModalDetails() {
		// TODO Auto-generated method stub
		return healthdashboard_dao.getModalDetails();
	}
	@Override
	public JSONArray getlcount(){
		System.out.println("Inside dashboardServiceImpl ");

		return healthdashboard_dao.getlcount();
	}

	@Override
	public JSONArray getOnClickInfoService(String type, String data) {
		// TODO Auto-generated method stub
		return healthdashboard_dao.getOnClickInfoDao(type,data);
	}
	
}
