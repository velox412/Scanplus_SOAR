package velox.co.in.siem.dao;

import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;

import velox.co.in.siem.model.RunTestPlaybook;

public class RunTestPlaybookDaoImpl implements RunTestPlaybookDao{
	
	@Autowired
	SessionFactory sessionFactory;

	@Override
	public RunTestPlaybook findPlaybookByName(String name) {
		
		return null;
	}

}
