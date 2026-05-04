package velox.co.in.siem.model;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "Smart_Action_Master")
public class Smart_Action_Master {
	
	private static final long serialVersionUID = -6994620378281147497L;
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "SR_NO")
	private int SR_NO;
	
	@Column(name = "Threat")
	private String Threat;
	
	@Column(name = "SmartAction")
	private String SmartAction;

	public int getSR_NO() {
		return SR_NO;
	}

	public void setSR_NO(int sR_NO) {
		SR_NO = sR_NO;
	}

	public String getThreat() {
		return Threat;
	}

	public void setThreat(String threat) {
		Threat = threat;
	}

	public String getSmartAction() {
		return SmartAction;
	}

	public void setSmartAction(String smartAction) {
		SmartAction = smartAction;
	}

	public static long getSerialversionuid() {
		return serialVersionUID;
	}

	@Override
	public String toString() {
		return "Smart_Action_Master [SR_NO=" + SR_NO + ", Threat=" + Threat + ", SmartAction=" + SmartAction + "]";
	}
	
	
	
	

}
