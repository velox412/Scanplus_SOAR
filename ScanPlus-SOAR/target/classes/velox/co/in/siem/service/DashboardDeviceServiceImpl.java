package velox.co.in.siem.service;

import org.json.JSONArray;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import velox.co.in.siem.dao.DashboardDao;
import velox.co.in.siem.dao.DashboardDevieDao;


@Service("DashboardDeviceService")
@Transactional
public class DashboardDeviceServiceImpl implements DashboardDeviceService1{

	
	@Autowired
	DashboardDevieDao dashboarddevice_dao;
	
	

	@Override
	public JSONArray getDevice1() {
		// TODO Auto-generated method stub
		return dashboarddevice_dao.getDevice1();
	}
	
}
