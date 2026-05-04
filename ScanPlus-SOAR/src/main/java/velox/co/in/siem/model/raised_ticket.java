package velox.co.in.siem.model;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "raised_ticket")
public class raised_ticket {
	private static final long serialVersionUID = 1L;
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "SR_NO", updatable = false, nullable = false)
	private int sr_no;
    @Column(name = "t_id")
   	private int t_id;
   	@Column(name = "t_idassign")
   	private int t_idassign;
	@Column(name = "event_id")
   	private int event_id;
	@Column(name = "status")
   	private String status;

	public int getT_id() {
		return t_id;
	}
	public void setT_id(int t_id) {
		this.t_id = t_id;
	}
	public int getT_idassign() {
		return t_idassign;
	}
	public void setT_idassign(int t_idassign) {
		this.t_idassign = t_idassign;
	}
	public int getEvent_id() {
		return event_id;
	}
	public void setEvent_id(int event_id) {
		this.event_id = event_id;
	}
	public String getStatus() {
		return status;
	}
	public void setStatus(String status) {
		this.status = status;
	}
	public int getSr_no() {
		return sr_no;
	}
	public void setSr_no(int sr_no) {
		this.sr_no = sr_no;
	}
	@Override
	public String toString() {
		return "raised_ticket [sr_no=" + sr_no + ", t_id=" + t_id + ", t_idassign=" + t_idassign + ", event_id="
				+ event_id + ", status=" + status + "]";
	}

	
   	
}
