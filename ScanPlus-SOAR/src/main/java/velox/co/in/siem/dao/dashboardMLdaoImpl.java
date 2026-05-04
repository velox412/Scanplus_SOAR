package velox.co.in.siem.dao;

import java.util.List;

import org.hibernate.Query;
import org.hibernate.transform.Transformers;
import org.json.JSONArray;
import org.json.JSONObject;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import velox.co.in.siem.model.Log_Fields;
import velox.co.in.siem.model.device_all_syslogs;


@Repository("DashboardMLDao")
@Transactional

public class dashboardMLdaoImpl extends AbstractDao<Integer, device_all_syslogs> implements DashboardMLDao {

	@SuppressWarnings("unchecked")
	@Override
	public JSONArray Showallthreats() {

		JSONArray array = null;
		JSONArray final_array = new JSONArray();
		
		try {			
			Query query = getSession()
					.createSQLQuery("SELECT DISTINCT l_threat FROM device_all_syslogs");
			List<device_all_syslogs> datalist = query.setResultTransformer(Transformers.aliasToBean(device_all_syslogs.class)).list();
			JSONObject obj = null;
			for (device_all_syslogs user_details : datalist) {
				obj = new JSONObject();
				array = new JSONArray();				
				obj.put("threat", user_details.getL_threat());				
				array.put(obj);			
				final_array.put(array);
			}
			//System.out.println("all Showallthreats data  :: " + final_array);
		} catch (Exception e) {
			//System.out.println("[ERROR in Showallthreats dao impl]" + e);
			e.printStackTrace();
		}
		return final_array;
	}

}
