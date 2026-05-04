package velox.co.in.siem.model;

import java.io.Serializable;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;


@Entity
@Table(name = "add_filter")
public class add_filter implements Serializable{
private static final long serialVersionUID = -6994620378281147497L;
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "SR_NO")
	private int sr_no;
	
	@Column(name = "event_source")
	private String event_source;

	@Column(name = "custome_source_ip")
	private String custome_source_ip;
	
	@Column(name = "jsonType")
	private String jsonType;
	
	

	public int getSr_no() {
		return sr_no;
	}

	public void setSr_no(int sr_no) {
		this.sr_no = sr_no;
	}

	public String getEvent_source() {
		return event_source;
	}

	public void setEvent_source(String event_source) {
		this.event_source = event_source;
	}

	public String getCustome_source_ip() {
		return custome_source_ip;
	}

	public void setCustome_source_ip(String custome_source_ip) {
		this.custome_source_ip = custome_source_ip;
	}

	public String getJsonType() {
		return jsonType;
	}

	public void setJsonType(String array2) {
		this.jsonType = array2;
	}

	public static long getSerialversionuid() {
		return serialVersionUID;
	}

	@Override
	public String toString() {
		return "add_filter [sr_no=" + sr_no + ", event_source=" + event_source + ", custome_source_ip="
				+ custome_source_ip + ", jsonType=" + jsonType + "]";
	}

	
	
	
	

}
