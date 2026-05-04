package velox.co.in.siem.dao;

import velox.co.in.siem.model.RunTestPlaybook;

public interface RunTestPlaybookDao {
	
	RunTestPlaybook findPlaybookByName(String name);

}
