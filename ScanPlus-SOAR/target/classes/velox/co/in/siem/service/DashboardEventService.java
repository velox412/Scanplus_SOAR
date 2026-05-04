package velox.co.in.siem.service;

import java.util.List;

import org.json.JSONArray;

import velox.co.in.siem.listing.detailsListing;

public interface DashboardEventService {
	public List<detailsListing> getEventDetails();
	//public JSONArray getDeviceIPfor();
}
