package velox.co.in.siem.service;

import java.util.ArrayList;

import javax.servlet.http.HttpSession;

import org.json.JSONArray;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import ElasticSearch.Conditions;
import ElasticSearch.Field_SET;
import ElasticSearch.QueryFilters;
import velox.co.in.siem.dao.GeographicalDao;

@Service("GeographicalService")
@Transactional
public class GeographicalServiceImpl implements GeographicalService {
	@Autowired
	GeographicalDao geograph_dao;

	@Override
	public JSONArray getType() {
		// TODO Auto-generated method stub
		return geograph_dao.getType();
	}

	@Override
	public JSONArray getSubType(String type) {
		// TODO Auto-generated method stub
		return geograph_dao.getSubType(type);
	}

	@Override
	public JSONArray getAllEventListing(String value, String ip, String range, String range1, HttpSession session) {
		// TODO Auto-generated method stub
		return geograph_dao.getAllEventListing(value, ip, range, range1,session);
	}

	@Override
	public JSONArray barchart(String ip) {
		// TODO Auto-generated method stub
		return geograph_dao.barchart(ip);
	}
	
	
	@Override
	public JSONArray searchservice(String query) {
		// TODO Auto-generated method stub
		return  geograph_dao.searchDAO(query);
	}
	
	
	@Override
	public JSONArray  viewAllEventListing4(String kqlQuery){
		// TODO Auto-generated method stub
		return  geograph_dao.viewAllEventListing4(kqlQuery);
	}
	
//	@Override
//	public JSONArray  viewAllsearchquerybuilder(String query, String timerange){
//		// TODO Auto-generated method stub
//		return  geograph_dao.viewAllsearchquerybuilder(query,timerange);
//	}
	
	
	
	@Override
	public   JSONArray getFilteredRecords(QueryFilters filter, ArrayList<Conditions> fieldFilters, Field_SET fieldofset)
	{
		// TODO Auto-generated method stub
		return  geograph_dao.getFilteredRecords(filter,fieldFilters,fieldofset);
	}
	

//	@Override
////	public JSONArray logreportList(String value, String ip) {
////		// TODO Auto-generated method stub
////		return geograph_dao.logreportList(value, ip);
////	}

	

	@Override
	public JSONArray loginfomodal(String ip, String sr_no) {
		// TODO Auto-generated method stub
		return geograph_dao.loginfomodal(ip,sr_no);
	}

	@Override
	public JSONArray viewAllEventListing4(String value, String ip, HttpSession session) {
		// TODO Auto-generated method stub
		return geograph_dao.viewAllEventListing4(value,ip,session);
	}

	public JSONArray ShowallthreatsService() {
		return geograph_dao.Showallthreats();
	}

	@Override
	public JSONArray listQuery() {
		// TODO Auto-generated method stub
		return geograph_dao.listQuery();
	}

	@Override
	public JSONArray EventsPerHour() {
		// TODO Auto-generated method stub
		return geograph_dao.EventsPerHour();
	}
	

}
