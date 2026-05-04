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
@Table(name="objectaccess_status")
public class objectaccess_status implements Serializable {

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
	@Column(name = "event_count")
	private int event_count;
	@Column(name = "object_type")
	private String object_type;
	@Column(name = "param",length = 4000)
	private String param;
	@Column(name = "value",length = 4000)
	private String value;
	@Column(name = "event_date")
	private Timestamp event_date;
	
	
	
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
	public int getEvent_count() {
		return event_count;
	}
	public void setEvent_count(int event_count) {
		this.event_count = event_count;
	}
	public String getObject_type() {
		return object_type;
	}
	public void setObject_type(String object_type) {
		this.object_type = object_type;
	}
	public String getParam() {
		return param;
	}
	public void setParam(String param) {
		this.param = param;
	}
	public String getValue() {
		return value;
	}
	public void setValue(String value) {
		this.value = value;
	}
	public Timestamp getEvent_date() {
		return event_date;
	}
	public void setEvent_date(Timestamp event_date) {
		this.event_date = event_date;
	}
	@Override
	public String toString() {
		return "objectaccess_status [SR_NO=" + SR_NO + ", ip_address=" + ip_address + ", event_count=" + event_count
				+ ", object_type=" + object_type + ", param=" + param + ", value=" + value + ", event_date="
				+ event_date + "]";
	}
	

}
