package velox.co.in.siem.dao;

import java.util.ArrayList;
import java.util.List;

import org.hibernate.Query;
import org.json.JSONArray;
import org.json.JSONObject;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import velox.co.in.siem.model.siem_events_todays_stats;

@Repository("MainMasterDao")
@Transactional
public class MainMasterDaoImpl extends AbstractDao<Integer, siem_events_todays_stats> implements MainMasterDao {

	@Override
	public JSONArray labelCount(String type, String group, String criteria, String data) {

		JSONObject jobj = null;
		JSONArray jarray = new JSONArray();
		ArrayList<String> dataarray = new ArrayList<String>();

		try {

			if (type.equals("summary")) {

				Query query = null;

				query = getSession().createSQLQuery("SELECT COUNT(" + group + "), " + group
						+ " FROM pattern_table GROUP BY " + group + " LIMIT " + criteria + "");

				List<Object[]> lis = query.list();

				for (Object[] objects : lis) {
					jobj = new JSONObject();

					if (objects[1].toString() == "" || objects[1] == null) {

						jobj.put("Count", objects[0]);
						jobj.put("Group", "NA");

					} else {

						jobj.put("Count", objects[0]);
						jobj.put("Group", objects[1]);
					}

					jarray.put(jobj);

				}

			} else if (type.equals("details")) {

				Query query = null;

				query = getSession().createSQLQuery("SELECT " + data + " FROM pattern_table WHERE " + criteria + "");

				List<Object[]> lis = query.list();

				int count = 0;
				String[] arrOfStr = data.split(",");

				for (int i = 0; i < arrOfStr.length; i++) {
					count = count + 1;
					dataarray.add(arrOfStr[i]);

				}

				for (Object[] objects : lis) {
					jobj = new JSONObject();

					for (int i = 0; i < count; i++) {

						jobj.put("" + dataarray.get(i) + "", objects[i]);

					}

					jarray.put(jobj);

				}

			}

		} catch (Exception e) {
			//System.out.println("Exception in labelCount Dao impl method: " + e);
			e.printStackTrace();
		}
		return jarray;

	}

}
