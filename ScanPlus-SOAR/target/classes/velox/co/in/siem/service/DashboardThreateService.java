package velox.co.in.siem.service;

import java.util.List;

import org.json.JSONArray;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import velox.co.in.siem.dao.DashboardDao;
import velox.co.in.siem.listing.ThreatEventListing;

public interface DashboardThreateService {
	public JSONArray getCurrentThreatCounts1(String ip);
	public List<ThreatEventListing> getThreatDetails(String ip_val);
}
	
	

