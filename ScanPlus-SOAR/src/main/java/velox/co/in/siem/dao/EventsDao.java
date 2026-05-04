package velox.co.in.siem.dao;

import org.json.JSONArray;

public interface EventsDao {


	JSONArray FilterData(String value, String fromDate, String toDate, String Timeperiod);

	//JSONArray logreportlisting(String data);



	//String SAVE(String value,String username1,String iinputt);

	JSONArray aliaslisting();

	JSONArray savedReportlisting(String alias);

	JSONArray viewUserList();

	String SAVE(String value, String username1, String iinputt, String fromDate, String toDate);

	JSONArray viewreport(String query);

}
