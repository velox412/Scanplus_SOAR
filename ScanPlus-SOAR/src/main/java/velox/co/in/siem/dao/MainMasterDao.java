package velox.co.in.siem.dao;

import org.json.JSONArray;

public interface MainMasterDao {

	public JSONArray labelCount(String type, String group, String criteria, String data);

}
