package velox.co.in.siem.service;



import org.json.JSONArray;
import org.json.simple.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import velox.co.in.siem.dao.DashboardDao;



@Service("DashboardService")
@Transactional
public class DashboardServiceImpl implements DashboardService{

	
	@Autowired
	DashboardDao dashboard_dao;
	
	@Override
	public JSONArray geteventViewerData11(String ip){
		System.out.println("Inside dashboardServiceImpl ");

		return dashboard_dao.geteventViewerData11(ip);
	}
	public JSONArray getunreadeventViewerData11(String ip){
		System.out.println("Inside dashboardServiceImpl ");

		return dashboard_dao.getunreadereventViewerData11(ip);
	}
	
	public JSONArray assetCount(String ip)
	{
		return dashboard_dao.assetCount(ip);
	}
	public JSONArray chart(String ip)
	{
		return dashboard_dao.chart(ip);
	}

	@Override
	public JSONArray getAllDevicesService() {
		// TODO Auto-generated method stub
		return dashboard_dao.getAllDevicesDao();
	}

	@Override
	public JSONArray getAlert() {
		// TODO Auto-generated method stub
		return dashboard_dao.getAlert();
	}

	@Override
	public String updatealert(String id) {
		// TODO Auto-generated method stub
		return dashboard_dao.updatealert(id);
	}

	@Override
	public JSONArray getActiontaken(String ip) {
		// TODO Auto-generated method stub
		return dashboard_dao.getActiontaken(ip);
	}
	@Override
	public JSONArray getAlertevents() {
		// TODO Auto-generated method stub
		return dashboard_dao.getAlertevents();
	}

}
