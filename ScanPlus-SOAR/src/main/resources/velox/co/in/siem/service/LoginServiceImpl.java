package velox.co.in.siem.service;






import java.util.HashMap;
import java.util.List;

import org.json.JSONArray;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import velox.co.in.siem.dao.LoginDao;





@Service("LoginService")
@Transactional
public class LoginServiceImpl implements LoginService {

	
	@Autowired
	LoginDao login_dao;

	@Override
	public String getAuthentication(String username, String Password) {
		System.out.println("Inside LoginServiceImpl ");

		return login_dao.getAuthentication(username, Password);
	}

	@Override
	public HashMap<String, String> getDeviceType() {
		// TODO Auto-generated method stub
		return login_dao.getDeviceTypeDao();
	}

	@Override
	public HashMap<Integer, String> getSetparameter() {
		// TODO Auto-generated method stub
		return login_dao.getsetparameterDao();
	}

	
//	@Override
//	public JSONArray getIP() {
//		// TODO Auto-generated method stub
//		return login_dao.getIP();
//	}
	
}	
	

	
	

	


