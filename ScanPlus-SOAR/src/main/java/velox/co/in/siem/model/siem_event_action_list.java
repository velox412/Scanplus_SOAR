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
@Table(name = "siem_event_action_list")
public class siem_event_action_list implements Serializable {

	/**
	 * 
	 */
	private static final long serialVersionUID = -6994620378281147497L;

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "SR_NO", updatable = false, nullable = false)
	private int SR_NO;
	@Column(name = "ip_address")
	private String ip_address;
	@Column(name = "source_ip")
	private String source_ip;
	@Column(name = "source_port")
	private String source_port;
	@Column(name = "destination_ip",length = 4000)
	private String destination_ip;
	@Column(name = "destination_port",length = 4000)
	private String destination_port;
	@Column(name = "l_threat")
	private String l_threat;
	@Column(name = "l_param")
	private String l_param;
	@Column(name = "l_value")
	private String l_value;
	@Column(name = "l_action")
	private String l_action;
	@Column(name = "l_date")
	private Timestamp l_date;
	
	@Column(name = "l_ac_id")
	private String l_ac_id;
	
	public String getL_ac_id() {
		return l_ac_id;
	}
	public void setL_ac_id(String l_ac_id) {
		this.l_ac_id = l_ac_id;
	}
	public int getSR_NO() {
		return SR_NO;
	}
	public void setSR_NO(int sR_NO) {
		SR_NO = sR_NO;
	}
	public String getIp_address() {
		return ip_address;
	}
	public void setIp_address(String ip_address) {
		this.ip_address = ip_address;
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
	public String getL_threat() {
		return l_threat;
	}
	public void setL_threat(String l_threat) {
		this.l_threat = l_threat;
	}
	public String getL_param() {
		return l_param;
	}
	public void setL_param(String l_param) {
		this.l_param = l_param;
	}
	public String getL_value() {
		return l_value;
	}
	public void setL_value(String l_value) {
		this.l_value = l_value;
	}
	public String getL_action() {
		return l_action;
	}
	public void setL_action(String l_action) {
		this.l_action = l_action;
	}
	public Timestamp getL_date() {
		return l_date;
	}
	public void setL_date(Timestamp l_date) {
		this.l_date = l_date;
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
	@Override
	public String toString() {
		return "siem_event_action_list [SR_NO=" + SR_NO + ", ip_address=" + ip_address + ", source_ip=" + source_ip
				+ ", source_port=" + source_port + ", destination_ip=" + destination_ip + ", destination_port="
				+ destination_port + ", l_threat=" + l_threat + ", l_param=" + l_param + ", l_value=" + l_value
				+ ", l_action=" + l_action + ", l_date=" + l_date + ", l_ac_id=" + l_ac_id + "]";
	}
	
	


}
