package velox.co.in.siem.model;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name="action_report_bk")
public class Action_Report_Bk {

	private static final long serialVersionUID = -6994620378281147497L;

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "SR_NO")
	private int sr_no;
	
	@Column(name = "action")
	private String Action;
	
	@Column(name = "type")
	private String Type;
	
	@Column(name = "ip_address")
	private String ip_address;
	
	@Column(name = "IP")
	private String ip;
	
	@Column(name = "datetime")
	private String datetime;
	
	@Column(name = "status")
	private String Status;

	public int getSr_no() {
		return sr_no;
	}

	public void setSr_no(int sr_no) {
		this.sr_no = sr_no;
	}

	public String getAction() {
		return Action;
	}

	public void setAction(String action) {
		Action = action;
	}

	public String getType() {
		return Type;
	}

	public void setType(String type) {
		Type = type;
	}

	public String getIp_address() {
		return ip_address;
	}

	public void setIp_address(String ip_address) {
		this.ip_address = ip_address;
	}

	public String getDatetime() {
		return datetime;
	}

	public void setDatetime(String datetime) {
		this.datetime = datetime;
	}

	public static long getSerialversionuid() {
		return serialVersionUID;
	}

	public String getStatus() {
		return Status;
	}

	public void setStatus(String status) {
		Status = status;
	}

	@Override
	public String toString() {
		return "Action_report [sr_no=" + sr_no + ", Action=" + Action + ", Type=" + Type + ", ip_address=" + ip_address
				+ ", datetime=" + datetime + ", Status=" + Status + "]";
	}
}
