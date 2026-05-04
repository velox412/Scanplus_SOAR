package velox.co.in.siem.model;

import java.io.Serializable;
import java.sql.Date;
import java.sql.Timestamp;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

import org.springframework.format.annotation.DateTimeFormat;

@Entity
@Table(name = "siem_policy_threats_syslogs")
public class siem_policy_threats_syslogs implements Serializable {

	private static final long serialVersionUID = -6994620378281147497L;

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "SR_NO", updatable = false, nullable = false)
	private int sr_no;

	@Column(name = "ip_address")
	private String ip_address;

	@Column(name = "l_policy")
	private String l_policy;

	@Column(name = "l_datasource")
	private String l_datasource;

	@Column(name = "l_msg",length = 4000)
	private String l_msg;

	@Column(name = "l_source_ip")
	private String l_source_ip;

	@Column(name = "l_dest_ip")
	private String l_dest_ip;

	@Column(name = "l_target")
	private String l_target;

	@Column(name = "l_date")
	private String l_date;
	@Column(name = "r_time")
	private Timestamp r_time;
	@Column(name = "l_time")
	private Timestamp l_time;

	@Column(name = "l_action")
	private String l_action;

	public Timestamp getL_time() {
		return l_time;
	}

	public void setL_time(Timestamp l_time) {
		this.l_time = l_time;
	}

	public siem_policy_threats_syslogs() {
		super();
		// TODO Auto-generated constructor stub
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

	public String getL_policy() {
		return l_policy;
	}

	public void setL_policy(String l_policy) {
		this.l_policy = l_policy;
	}

	public String getL_datasource() {
		return l_datasource;
	}

	public void setL_datasource(String l_datasource) {
		this.l_datasource = l_datasource;
	}

	public String getL_msg() {
		return l_msg;
	}

	public void setL_msg(String l_msg) {
		this.l_msg = l_msg;
	}

	public String getL_source_ip() {
		return l_source_ip;
	}

	public void setL_source_ip(String l_source_ip) {
		this.l_source_ip = l_source_ip;
	}

	public String getL_dest_ip() {
		return l_dest_ip;
	}

	public void setL_dest_ip(String l_dest_ip) {
		this.l_dest_ip = l_dest_ip;
	}

	public String getL_target() {
		return l_target;
	}

	public void setL_target(String l_target) {
		this.l_target = l_target;
	}

	public String getL_date() {
		return l_date;
	}

	public void setL_date(String l_date) {
		this.l_date = l_date;
	}

	public Timestamp getR_time() {
		return r_time;
	}

	public void setR_time(Timestamp r_time) {
		this.r_time = r_time;
	}

	public String getL_action() {
		return l_action;
	}

	public void setL_action(String l_action) {
		this.l_action = l_action;
	}

	@Override
	public String toString() {
		return "siem_policy_threats_syslogs [sr_no=" + sr_no + ", ip_address=" + ip_address + ", l_policy=" + l_policy
				+ ", l_datasource=" + l_datasource + ", l_msg=" + l_msg + ", l_source_ip=" + l_source_ip
				+ ", l_dest_ip=" + l_dest_ip + ", l_target=" + l_target + ", l_date=" + l_date + ", r_time=" + r_time
				+ ", l_time=" + l_time + ", l_action=" + l_action + "]";
	}

}
