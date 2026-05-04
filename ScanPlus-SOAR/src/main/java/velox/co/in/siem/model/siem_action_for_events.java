package velox.co.in.siem.model;

import java.io.Serializable;
import java.sql.Timestamp;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "siem_action_for_events")
public class siem_action_for_events implements Serializable {

	/**
	 * 
	 */
	private static final long serialVersionUID = -6994620378281147497L;

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "SR_NO", updatable = false, nullable = false)
	private int sr_no;

	@Column(name = "ip_address")
	private String ip_address;

	@Column(name = "count")
	private String count;
	@Column(name = "action_name")
	private String action_name;
	@Column(name = "source_ip")
	private String source_ip;
	@Column(name = "source_port")
	private String source_port;
	@Column(name = "destination_ip",length = 4000)
	private String destination_ip;
	@Column(name = "destination_port",length = 4000)
	private String destination_port;
//	@Column(name = "protocol")
//	private String protocol;
//	@Column(name = "timepicker")
//	private String timepicker;
	@Column(name = "value")
	private String value;
	@Column(name = "param")
	private String param;
	@Column(name = "threat")
	private String threat;
//	@Column(name = "apply_action")
//	private String apply_action;
//	@Column(name = "action_type")
//	private String action_type;
	
	@Column(name = "event_time")
	private Timestamp event_time;
	@Column(name = "l_date")
	private Timestamp l_date;
	@Column(name = "msg" ,length = 5000)
	private String msg;
	@Column(name = "action_id")
	private String action_id;
	
	public String getAction_id() {
		return action_id;
	}
	public void setAction_id(String action_id) {
		this.action_id = action_id;
	}
	public Timestamp getEvent_time() {
		return event_time;
	}
	public String getMsg() {
		return msg;
	}
	public void setMsg(String msg) {
		this.msg = msg;
	}
	public void setEvent_time(Timestamp event_time) {
		this.event_time = event_time;
	}
	
	

	public Timestamp getL_date() {
		return l_date;
	}
	public void setL_date(Timestamp l_date) {
		this.l_date = l_date;
	}
	public String getSource_ip() {
		return source_ip;
	}
	public void setSource_ip(String source_ip) {
		this.source_ip = source_ip;
	}
	public String getSource_port() {
		return source_port;
	}
	public void setSource_port(String source_port) {
		this.source_port = source_port;
	}

	public String getDestination_ip() {
		return destination_ip;
	}
	public void setDestination_ip(String destination_ip) {
		this.destination_ip = destination_ip;
	}
	public String getDestination_port() {
		return destination_port;
	}
	public void setDestination_port(String destination_port) {
		this.destination_port = destination_port;
	}
	public int getSr_no() {
		return sr_no;
	}
	public void setSr_no(int sr_no) {
		this.sr_no = sr_no;
	}
	public String getIp_address() {
		return ip_address;
	}
	public void setIp_address(String ip_address) {
		this.ip_address = ip_address;
	}
	public String getCount() {
		return count;
	}
	public void setCount(String count) {
		this.count = count;
	}
	public String getAction_name() {
		return action_name;
	}
	public void setAction_name(String action_name) {
		this.action_name = action_name;
	}
	
	public String getValue() {
		return value;
	}
	public void setValue(String value) {
		this.value = value;
	}
	public String getParam() {
		return param;
	}
	public void setParam(String param) {
		this.param = param;
	}
	public String getThreat() {
		return threat;
	}
	public void setThreat(String threat) {
		this.threat = threat;
	}
	@Override
	public String toString() {
		return "siem_action_for_events [sr_no=" + sr_no + ", ip_address=" + ip_address + ", count=" + count
				+ ", action_name=" + action_name + ", source_ip=" + source_ip + ", source_port=" + source_port
				+ ", destination_ip=" + destination_ip + ", destination_port=" + destination_port + ", value=" + value
				+ ", param=" + param + ", threat=" + threat + ", event_time=" + event_time + ", l_date=" + l_date
				+ ", msg=" + msg + ", action_id=" + action_id + "]";
	}





	
	
}