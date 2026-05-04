package velox.co.in.siem.model;

import java.io.Serializable;

public class AddRuleEvent implements Serializable {

    @Override
	public String toString() {
		return "AddRuleEvent [activity=" + activity + ", rulename=" + rulename + ", setsource=" + setsource
				+ ", setsevierity=" + setsevierity + ", rulemsg=" + rulemsg + ", ruleaction=" + ruleaction
				+ ", action1=" + action1 + ", source_ip=" + source_ip + ", destination_ip=" + destination_ip
				+ ", source_port=" + source_port + ", destination_port=" + destination_port + ", type=" + type
				+ ", count=" + count + ", merg=" + merg + ", timepicker=" + timepicker + ", actionName=" + actionName
				+ "]";
	}
	public String getActivity() {
		return activity;
	}
	public void setActivity(String activity) {
		this.activity = activity;
	}
	public String getRulename() {
		return rulename;
	}
	public void setRulename(String rulename) {
		this.rulename = rulename;
	}
	public String getSetsource() {
		return setsource;
	}
	public void setSetsource(String setsource) {
		this.setsource = setsource;
	}
	public String getSetsevierity() {
		return setsevierity;
	}
	public void setSetsevierity(String setsevierity) {
		this.setsevierity = setsevierity;
	}
	public String getRulemsg() {
		return rulemsg;
	}
	public void setRulemsg(String rulemsg) {
		this.rulemsg = rulemsg;
	}
	public String getRuleaction() {
		return ruleaction;
	}
	public void setRuleaction(String ruleaction) {
		this.ruleaction = ruleaction;
	}
	public String getAction1() {
		return action1;
	}
	public void setAction1(String action1) {
		this.action1 = action1;
	}
	public String getSource_ip() {
		return source_ip;
	}
	public void setSource_ip(String source_ip) {
		this.source_ip = source_ip;
	}
	public String getDestination_ip() {
		return destination_ip;
	}
	public void setDestination_ip(String destination_ip) {
		this.destination_ip = destination_ip;
	}
	public String getSource_port() {
		return source_port;
	}
	public void setSource_port(String source_port) {
		this.source_port = source_port;
	}
	public String getDestination_port() {
		return destination_port;
	}
	public void setDestination_port(String destination_port) {
		this.destination_port = destination_port;
	}
	public String getType() {
		return type;
	}
	public void setType(String type) {
		this.type = type;
	}
	public String getCount() {
		return count;
	}
	public void setCount(String count) {
		this.count = count;
	}
	public String getMerg() {
		return merg;
	}
	public void setMerg(String merg) {
		this.merg = merg;
	}
	public String getTimepicker() {
		return timepicker;
	}
	public void setTimepicker(String timepicker) {
		this.timepicker = timepicker;
	}
	public String getActionName() {
		return actionName;
	}
	public void setActionName(String actionName) {
		this.actionName = actionName;
	}
	public AddRuleEvent() {

    }
    private String activity;
    private String rulename;
    private String setsource;
    private String setsevierity;
    private String rulemsg;
    private String ruleaction;
    private String action1;
    private String source_ip;
    private String destination_ip;
    private String source_port;
    private String destination_port;
    private String type;
    private String count;
    private String merg;
    private String timepicker;
    private String actionName;
}
