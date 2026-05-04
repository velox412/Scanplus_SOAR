package velox.co.in.siem.service;

import org.json.JSONArray;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import velox.co.in.siem.dao.GeographicalDao;

@Service("GeographicalService")
@Transactional
public class GeographicalServiceImpl  implements GeographicalService{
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
	public JSONArray getAllEventListing(String value, String ip) {
		// TODO Auto-generated method stub
		return geograph_dao.getAllEventListing(value, ip);
	}
	@Override
	public JSONArray barchart(String ip) {
		// TODO Auto-generated method stub
		return geograph_dao.barchart(ip);
	}

}
