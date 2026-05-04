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
@Table(name = "mitre_rule_set")
public class mitre_rule_set implements Serializable {

	/**
	 * 
	 */
	private static final long serialVersionUID = -6994620378281147497L;

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "SR_NO", updatable = false, nullable = false)
	private int sr_no;

	@Column(name = "ID",columnDefinition="TEXT")
	private String ID;
	@Column(name = "Name",columnDefinition="TEXT")
	private String Name;

	@Column(name = "Data_Source",columnDefinition="TEXT")
	private String Data_Source;

	@Column(name = "Platforms",columnDefinition="TEXT")
	private String Platforms;

	@Column(name = "Detection",columnDefinition="TEXT")
	private String Detection;

	@Column(name = "Description" ,columnDefinition="TEXT")
	private String Description;

	@Column(name = "Tactic",columnDefinition="TEXT")
	private String Tactic;

	@Column(name = "Defense_Bypassed",columnDefinition="TEXT")
	private String Defense_Bypassed;

	public int getSr_no() {
		return sr_no;
	}

	public void setSr_no(int sr_no) {
		this.sr_no = sr_no;
	}

	public String getID() {
		return ID;
	}

	public void setID(String iD) {
		ID = iD;
	}

	public String getName() {
		return Name;
	}

	public void setName(String name) {
		Name = name;
	}

	public String getData_Source() {
		return Data_Source;
	}

	public void setData_Source(String data_Source) {
		Data_Source = data_Source;
	}

	public String getPlatforms() {
		return Platforms;
	}

	public void setPlatforms(String platforms) {
		Platforms = platforms;
	}

	public String getDetection() {
		return Detection;
	}

	public void setDetection(String detection) {
		Detection = detection;
	}

	public String getDescription() {
		return Description;
	}

	public void setDescription(String description) {
		Description = description;
	}

	public String getTactic() {
		return Tactic;
	}

	public void setTactic(String tactic) {
		Tactic = tactic;
	}

	public String getDefense_Bypassed() {
		return Defense_Bypassed;
	}

	public void setDefense_Bypassed(String defense_Bypassed) {
		Defense_Bypassed = defense_Bypassed;
	}

	@Override
	public String toString() {
		return "mitre_rule_set [sr_no=" + sr_no + ", ID=" + ID + ", Name=" + Name + ", Data_Source=" + Data_Source
				+ ", Platforms=" + Platforms + ", Detection=" + Detection + ", Description=" + Description + ", Tactic="
				+ Tactic + ", Defense_Bypassed=" + Defense_Bypassed + "]";
	}

	

}
