package velox.co.in.siem.service;

import org.json.JSONArray;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import velox.co.in.siem.dao.MasterDao;
import org.json.JSONArray;

@Service("AllMasterService")
@Transactional
public class AllMasterServiceImpl implements AllMasterService {
	
	@Autowired
	MasterDao masterDao;
	
	public String saveadIntegration(String username, String password, String hostname, String port, String domainname) {

		String res = masterDao.saveadIntegration(username, password, hostname, port, domainname);

		return res;
	}
	
	
	@Override
	public JSONArray adddetailsListing(String userlist) {
		System.out.println("Inside adddetailsListing ");

		System.out.println("adddetailsListing" + userlist);
		JSONArray adddetailsListing_dao_output = masterDao.adddetailsListing(userlist);
		System.out.println("From Service_IMPL_output response " + adddetailsListing_dao_output);
		return adddetailsListing_dao_output;
	}
	
	@Override
	public String testadIntegration(String username, String password, String hostname, String domainname, String port) {
		// TODO Auto-generated method stub
		String res = masterDao.testadIntegration(username, password, hostname, domainname, port);
		return res;
	}
	
	@Override
	public String UpdateAdIntegration(String username, String password, String host, int port_no,
			String dName) {
		String AdIntegrationList = masterDao.UpdateAdIntegration(username, password, host, port_no, dName);
		return AdIntegrationList;
	}
	
	@Override
	public String DeleteList(String username) {
		return masterDao.DeleteList(username);
	}
	
	@Override
	public String adintegtestlist(String username) {
		System.out.println("company name" + username);
		String CompanyName_dao_output = masterDao.adintegtestlist(username);
		System.out.println("From Service_IMPL_output response " + CompanyName_dao_output);
		return CompanyName_dao_output;
	}
	
	@Override
	public String FetchADusers(String username) {
		// TODO Auto-generated method stub
		return masterDao.FetchADusers(username);
		
	}
	@Override
	public JSONArray getsyncloglisting(String userlist) {
		// TODO Auto-generated method stub
		JSONArray adddetailsListing_dao_output = masterDao.getsyncloglisting(userlist);
		return adddetailsListing_dao_output;
	}
	
}
