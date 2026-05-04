package velox.co.in.siem.service;

import org.json.JSONArray;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import velox.co.in.siem.dao.EventsDao;


@Service("EventsService")
public class EventsServiceIMPL  implements EventsService{
	

	@Autowired
	EventsDao dao;


	
	


	/*
	 * @Override public JSONArray logreportlisting(String data) { // TODO
	 * Auto-generated method stub return dao.logreportlisting(data); }
	 */

	

	@Override
	public JSONArray aliaslisting() {
		// TODO Auto-generated method stub
		return dao.aliaslisting();
	}


	@Override
	public JSONArray savedReportlisting(String alias) {
		// TODO Auto-generated method stub
		return  dao.savedReportlisting(alias);
	}


	@Override
	public JSONArray viewUserList() {
		// TODO Auto-generated method stub
		return dao.viewUserList();
	}


	@Override
	public String SAVE(String value, String username1, String iinputt, String fromDate, String toDate) {
		// TODO Auto-generated method stub
		return dao.SAVE(value,username1,iinputt,fromDate,toDate);
	}


	@Override
	public JSONArray viewreport(String query) {
		// TODO Auto-generated method stub
		return dao.viewreport(query);
		
	}


	@Override
	public JSONArray FilterData(String value, String fromDate, String toDate, String Timeperiod) {
		// TODO Auto-generated method stub
		return dao.FilterData(value,fromDate,toDate,Timeperiod);
	}

}
