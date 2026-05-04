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
@Table(name = "siem_events_current_stats_update")
public class siem_events_current_stats_update implements Serializable {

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

//	@Column(name = "l_count")
//	private String l_count;
	@Column(name = "l_count")
	private int l_count;
	@Column(name = "l_threats")
	private String l_threats;

	@Column(name = "l_emergancy")
	private String l_emergancy;

	@Column(name = "l_alerts")
	private String l_alerts;

	@Column(name = "l_critical")
	private String l_critical;

	@Column(name = "l_error")
	private String l_error;

	@Column(name = "l_warning")
	private String l_warning;

	@Column(name = "l_notice")
	private String l_notice;
	
	@Column(name = "l_information")
	private String l_information;
	
	@Column(name = "l_debug")
	private String l_debug;

	@Column(name = "c_time")
	private Timestamp c_time;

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

	

	public String getL_threats() {
		return l_threats;
	}

	public void setL_threats(String l_threats) {
		this.l_threats = l_threats;
	}

	public String getL_emergancy() {
		return l_emergancy;
	}

	public void setL_emergancy(String l_emergancy) {
		this.l_emergancy = l_emergancy;
	}

	public String getL_alerts() {
		return l_alerts;
	}

	public void setL_alerts(String l_alerts) {
		this.l_alerts = l_alerts;
	}

	public String getL_critical() {
		return l_critical;
	}

	public void setL_critical(String l_critical) {
		this.l_critical = l_critical;
	}

	public String getL_error() {
		return l_error;
	}

	public void setL_error(String l_error) {
		this.l_error = l_error;
	}

	public String getL_warning() {
		return l_warning;
	}

	public void setL_warning(String l_warning) {
		this.l_warning = l_warning;
	}

	public String getL_notice() {
		return l_notice;
	}

	public void setL_notice(String l_notice) {
		this.l_notice = l_notice;
	}

	public String getL_information() {
		return l_information;
	}

	public void setL_information(String l_information) {
		this.l_information = l_information;
	}

	public String getL_debug() {
		return l_debug;
	}

	public void setL_debug(String l_debug) {
		this.l_debug = l_debug;
	}

	public Timestamp getC_time() {
		return c_time;
	}

	public void setC_time(Timestamp c_time) {
		this.c_time = c_time;
	}

	public int getL_count() {
		return l_count;
	}

	public void setL_count(int l_count) {
		this.l_count = l_count;
	}

	@Override
	public String toString() {
		return "siem_events_current_stats_update [sr_no=" + sr_no + ", ip_address=" + ip_address + ", l_count="
				+ l_count + ", l_threats=" + l_threats + ", l_emergancy=" + l_emergancy + ", l_alerts=" + l_alerts
				+ ", l_critical=" + l_critical + ", l_error=" + l_error + ", l_warning=" + l_warning + ", l_notice="
				+ l_notice + ", l_information=" + l_information + ", l_debug=" + l_debug + ", c_time=" + c_time + "]";
	}

	

}
