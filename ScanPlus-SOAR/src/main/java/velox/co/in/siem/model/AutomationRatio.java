package velox.co.in.siem.model;

import java.io.Serializable;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "AutomationRatio")
public class AutomationRatio implements Serializable{
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "SR_NO")
	private int sr_no;
	
	@Column(name = "FullyAutoamted")
	private String FullyAutoamted;

	@Column(name = "PartiallyAutomated")
	private String PartiallyAutomated;

	public int getSr_no() {
		return sr_no;
	}

	public void setSr_no(int sr_no) {
		this.sr_no = sr_no;
	}

	public String getFullyAutoamted() {
		return FullyAutoamted;
	}

	public void setFullyAutoamted(String fullyAutoamted) {
		FullyAutoamted = fullyAutoamted;
	}

	public String getPartiallyAutomated() {
		return PartiallyAutomated;
	}

	public void setPartiallyAutomated(String partiallyAutomated) {
		PartiallyAutomated = partiallyAutomated;
	}

	@Override
	public String toString() {
		return "AutomationRatio [sr_no=" + sr_no + ", FullyAutoamted=" + FullyAutoamted + ", PartiallyAutomated="
				+ PartiallyAutomated + "]";
	}
	
	
}
