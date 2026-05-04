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
@Table(name = "siem_events_merged_all")
public class siem_events_merged_all implements Serializable {

	/**
	 * 
	 */
	private static final long serialVersionUID = -6994620378281147497L;

	@Id
	@Column(name = "SR_NO", updatable = false, nullable = false)
	private int sr_no;
	
	@Column(name = "ip_address")
	private String ip_address;

	@Column(name = "l_severity")
	private String l_severity;

	@Column(name = "l_facility",length = 4000)
	private String l_facility;

	@Column(name = "l_type")
	private String l_type;

	@Column(name = "l_subtype")
	private String l_subtype;

	@Column(name = "l_source_ip")
	private String l_source_ip;

	@Column(name = "l_source_port")
	private String l_source_port;

	@Column(name = "l_destination_ip")
	private String l_destination_ip;
	@Column(name = "l_destination_port",length = 4000)
	private String l_destination_port;
	@Column(name = "l_flag", columnDefinition = "varchar(255) default 'false'")
	private String l_flag;
	
	@Column(name = "l_level")
	private String l_level;
	
	@Column(name = "l_protocol")
	private String l_protocol;
	
	@Column(name = "l_datasource")
	private String l_datasource;
	
	@Column(name = "l_param",length = 4000)
	private String l_param;

	@Column(name = "l_value",length = 4000)
	private String l_value;
	
	@Column(name = "l_msg",length = 4000)
	private String l_msg;
	
	@Column(name = "l_threat")
	private String l_threat;
	@Column(name = "l_time")
	private String l_time;
	@Column(name = "l_date")
	private String l_date;
	@Column(name = "l_count")
	private int l_count;
	@Column(name = "r_time")
	private Timestamp r_time;
	@Column(name = "tip_id",columnDefinition = "varchar(255) default 'NA'")
	private String tip_id;
	@Column(name = "src_country",columnDefinition = "varchar(255) default 'N/A'")
	private String src_country;
	@Column(name = "l_hash",columnDefinition = "varchar(255) default 'NA'")
	private String l_hash;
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
	public String getL_severity() {
		return l_severity;
	}
	public void setL_severity(String l_severity) {
		this.l_severity = l_severity;
	}
	public String getL_facility() {
		return l_facility;
	}
	public void setL_facility(String l_facility) {
		this.l_facility = l_facility;
	}
	public String getL_type() {
		return l_type;
	}
	public void setL_type(String l_type) {
		this.l_type = l_type;
	}
	public String getL_subtype() {
		return l_subtype;
	}
	public void setL_subtype(String l_subtype) {
		this.l_subtype = l_subtype;
	}
	public String getL_source_ip() {
		return l_source_ip;
	}
	public void setL_source_ip(String l_source_ip) {
		this.l_source_ip = l_source_ip;
	}
	public String getL_source_port() {
		return l_source_port;
	}
	public void setL_source_port(String l_source_port) {
		this.l_source_port = l_source_port;
	}
	public String getL_destination_ip() {
		return l_destination_ip;
	}
	public void setL_destination_ip(String l_destination_ip) {
		this.l_destination_ip = l_destination_ip;
	}
	public String getL_destination_port() {
		return l_destination_port;
	}
	public void setL_destination_port(String l_destination_port) {
		this.l_destination_port = l_destination_port;
	}
	public String getL_protocol() {
		return l_protocol;
	}
	public void setL_protocol(String l_protocol) {
		this.l_protocol = l_protocol;
	}
	public String getL_datasource() {
		return l_datasource;
	}
	public void setL_datasource(String l_datasource) {
		this.l_datasource = l_datasource;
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
	public String getL_msg() {
		return l_msg;
	}
	public void setL_msg(String l_msg) {
		this.l_msg = l_msg;
	}
	public String getL_threat() {
		return l_threat;
	}
	public void setL_threat(String l_threat) {
		this.l_threat = l_threat;
	}
	public String getL_time() {
		return l_time;
	}
	public void setL_time(String l_time) {
		this.l_time = l_time;
	}
	public String getL_date() {
		return l_date;
	}
	public void setL_date(String l_date) {
		this.l_date = l_date;
	}
	public int getL_count() {
		return l_count;
	}
	public void setL_count(int l_count) {
		this.l_count = l_count;
	}
	public Timestamp getR_time() {
		return r_time;
	}
	public void setR_time(Timestamp r_time) {
		this.r_time = r_time;
	}
	
	public String getL_flag() {
		return l_flag;
	}
	public void setL_flag(String l_flag) {
		this.l_flag = l_flag;
	}
	public String getL_level() {
		return l_level;
	}
	public void setL_level(String l_level) {
		this.l_level = l_level;
	}
	public String getSrc_country() {
		return src_country;
	}
	public void setSrc_country(String src_country) {
		this.src_country = src_country;
	}
	public String getTip_id() {
		return tip_id;
	}
	public void setTip_id(String tip_id) {
		this.tip_id = tip_id;
	}
	public String getL_hash() {
		return l_hash;
	}
	public void setL_hash(String l_hash) {
		this.l_hash = l_hash;
	}
	@Override
	public String toString() {
		return "siem_events_merged_all [sr_no=" + sr_no + ", ip_address=" + ip_address + ", l_severity=" + l_severity
				+ ", l_facility=" + l_facility + ", l_type=" + l_type + ", l_subtype=" + l_subtype + ", l_source_ip="
				+ l_source_ip + ", l_source_port=" + l_source_port + ", l_destination_ip=" + l_destination_ip
				+ ", l_destination_port=" + l_destination_port + ", l_flag=" + l_flag + ", l_level=" + l_level
				+ ", l_protocol=" + l_protocol + ", l_datasource=" + l_datasource + ", l_param=" + l_param
				+ ", l_value=" + l_value + ", l_msg=" + l_msg + ", l_threat=" + l_threat + ", l_time=" + l_time
				+ ", l_date=" + l_date + ", l_count=" + l_count + ", r_time=" + r_time + ", tip_id=" + tip_id
				+ ", src_country=" + src_country + ", l_hash=" + l_hash + "]";
	}

	
	
	
}
