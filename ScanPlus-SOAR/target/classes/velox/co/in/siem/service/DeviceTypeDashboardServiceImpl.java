package velox.co.in.siem.service;

import org.json.JSONArray;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import velox.co.in.siem.dao.DashboardDao;
import velox.co.in.siem.dao.DeviceTypeDashboardDao;
@Service("DeviceTypeDashboardServicee")
@Transactional
public class DeviceTypeDashboardServiceImpl  implements DeviceTypeDashboardService{
	@Autowired
	DeviceTypeDashboardDao DeviceTypeDashboard_dao;
	@Override
	public JSONArray getDeviceTypecount() {
		// TODO Auto-generated method stub
		return DeviceTypeDashboard_dao.getDeviceTypecount();
	}
	@Override
	public JSONArray getDevicetypeDetails() {
		// TODO Auto-generated method stub
		return DeviceTypeDashboard_dao.getDevicetypeDetails();
	}
	@Override
	public JSONArray getDevicetypeeventDetails() {
		// TODO Auto-generated method stub
				return DeviceTypeDashboard_dao.getDevicetypeeventDetails();
	}
	@Override
	public JSONArray getOnClickInfodeviceService(String type, String data) {
		// TODO Auto-generated method stub
		return DeviceTypeDashboard_dao.getOnClickInfodeviceService(type, data);
	}

}
