package velox.co.in.siem.model;

import java.util.ArrayList;
import java.util.Date;

import org.json.JSONArray;
import org.json.simple.JSONObject;

public class ActionMapping {
	ActionEvent event = null;
	AddRuleEvent ruleEvent = null;

	public ActionMapping(ActionEvent event) {
		this.event = event;
	}

	public ActionMapping(AddRuleEvent event) {
		this.ruleEvent = event;
	}

	public JSONArray mapAction() {
		JSONArray array = new JSONArray();
		JSONObject job = new JSONObject();
		job.put("param", event.getL_param());
		job.put("value", event.getL_value());
		job.put("threat", event.getL_threat());
		job.put("ip_address", event.getIp_address());
		job.put("for_ip", event.getFor_ipaddress());
		job.put("device_type",event.getDevice_type());
		job.put("city",event.getCity());
		job.put("country",event.getCountry());
		job.put("location",event.getLocation());
		job.put("custmor",event.getCustmor());
		job.put("subcustomer",event.getSubcustomer());
		job.put("region",event.getRegion());
		job.put("action_name", event.getAction_name());
		job.put("time", new java.sql.Timestamp(new Date().getTime()));
		job.put("source_ip", event.getSource_ip());
		job.put("source_port", event.getSource_port());
	    job.put("action_id", event.getL_action_id());
		job.put("msg", event.getMessage());
		job.put("msgsha", event.getHash());
		
		
		// job.put("type", event.getProtocol());F
//		ArrayList<String> listdata = new ArrayList<String>();   
//		System.out.println( " event.getFor_ipaddress()"+event.getFor_ipaddress());
//
			String[] stringarray = event.getIp_address().toString().split("~,");
			for (int i = 0; i < stringarray.length; i++) {
				//System.out.println("for_ipaddress"+i+""+(stringarray[i].substring(stringarray[i].lastIndexOf("[")+1,stringarray[i].indexOf("]"))));
				job.put("for_ipaddress", stringarray[i]);
				//job.put(1, stringarray[1]);
			}
			
		//}
		array.put(job);
		return array;
	}

	public JSONArray mapActionRule() {
		JSONArray array = new JSONArray();
		JSONObject job = new JSONObject();
		System.out.println("##The Data Is " + ruleEvent.getRulename());
		job.put("Activity", ruleEvent.getActivity());
		job.put("rulename", ruleEvent.getRulename());
		job.put("event_source", ruleEvent.getSetsource());
		job.put("source_ip", ruleEvent.getSource_ip());
		job.put("source_port", ruleEvent.getSource_port());
		job.put("destination_ip", ruleEvent.getDestination_ip());
		job.put("destination_port", ruleEvent.getDestination_port());
		job.put("sevierity", ruleEvent.getSetsevierity());
		job.put("msg", ruleEvent.getRulemsg());
		job.put("action_name", ruleEvent.getActionName());
		job.put("action_type", ruleEvent.getRuleaction());
		job.put("type", ruleEvent.getType());
		job.put("count", ruleEvent.getCount());
		job.put("time", ruleEvent.getTimepicker());
		array.put(job);
		return array;
	}
}