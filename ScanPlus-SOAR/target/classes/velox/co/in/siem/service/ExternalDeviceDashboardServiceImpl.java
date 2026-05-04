package velox.co.in.siem.service;

import org.json.JSONArray;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import velox.co.in.siem.dao.ExternalDeviceDashboardDao;

@Service("ExternalDeviceDashboardService")
@Transactional
public class ExternalDeviceDashboardServiceImpl implements ExternalDeviceDashboardService{
@Autowired
ExternalDeviceDashboardDao externaldeevice_dao;
	@Override
	public JSONArray getExternaldeviceDetails() {
		// TODO Auto-generated method stub
		return externaldeevice_dao.getExternaldeviceDetails();
	}
	@Override
	public JSONArray getexternaldevicecount() {
		// TODO Auto-generated method stub
		return externaldeevice_dao.getexternaldevicecount();
	}
	@Override
	public JSONArray getOnClickInfoexternaldeviceService(String type, String data) {
		// TODO Auto-generated method stub
		return externaldeevice_dao.getOnClickInfoexternaldeviceService(type, data);
	}

}
