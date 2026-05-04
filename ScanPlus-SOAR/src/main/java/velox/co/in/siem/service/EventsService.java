package velox.co.in.siem.service;

import org.json.JSONArray;

public interface EventsService {



	//public JSONArray FilterData(String value);

	//public JSONArray logreportlisting(String data);

	//public String SAVE(String value, String username1,String iinputt);

	public JSONArray aliaslisting();

	public JSONArray savedReportlisting(String alias);

	public JSONArray FilterData(String value, String fromDate, String toDate, String Timeperiod);

	public JSONArray viewUserList();

	public String SAVE(String value, String username1, String iinputt, String fromDate, String toDate);

	public JSONArray viewreport(String query);



}
