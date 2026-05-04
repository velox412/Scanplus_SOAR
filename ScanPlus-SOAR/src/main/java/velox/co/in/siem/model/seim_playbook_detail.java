package velox.co.in.siem.model;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "seim_playbook_detail")
public class seim_playbook_detail {
	
	private static final long serialVersionUID = -6994620378281147497L;
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "SR_NO")
	private int sr_no;
	
	@Column(name="playbook_ID")
	private int playbook_ID;
	
	
	@Column(name = "Procedure_Number")
	private int Procedure_Number;
	
	@Column(name = "procedure_name")
	private String procedure_name;
	
	@Column(name = "procedure_detail")
	private String procedure_detail;
	
	@Column(name = "time")
	private String time;

	public int getSr_no() {
		return sr_no;
	}

	public void setSr_no(int sr_no) {
		this.sr_no = sr_no;
	}

	public int getPlaybook_ID() {
		return playbook_ID;
	}

	public void setPlaybook_ID(int playbook_ID) {
		this.playbook_ID = playbook_ID;
	}

	public String getProcedure_name() {
		return procedure_name;
	}

	public void setProcedure_name(String procedure_name) {
		this.procedure_name = procedure_name;
	}

	public String getProcedure_detail() {
		return procedure_detail;
	}

	public void setProcedure_detail(String procedure_detail) {
		this.procedure_detail = procedure_detail;
	}

	public String getTime() {
		return time;
	}

	public void setTime(String time) {
		this.time = time;
	}

	public static long getSerialversionuid() {
		return serialVersionUID;
	}

	

	public int getProcedure_Number() {
		return Procedure_Number;
	}

	public void setProcedure_Number(int procedure_Number) {
		Procedure_Number = procedure_Number;
	}

	@Override
	public String toString() {
		return "seim_playbook_detail [sr_no=" + sr_no + ", playbook_ID=" + playbook_ID + ", Procedure_Number="
				+ Procedure_Number + ", procedure_name=" + procedure_name + ", procedure_detail=" + procedure_detail
				+ ", time=" + time + "]";
	}
	
	
	
	
	
}
