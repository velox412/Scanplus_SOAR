package velox.co.in.siem.model;

import java.io.Serializable;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name="footerdb")
public class footerdb implements Serializable {

	/**
	 * 
	 */
	private static final long serialVersionUID = -6994620378281147497L;
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "SR_NO")
	private int sr_no;
	@Column(name = "VERSION_NAME")
	private String VERSION_NAME;

	@Column(name = "COMPANY")
	private String COMPANY;

	@Column(name = "VERSION")
	private String VERSION;

	@Column(name = "WEBSITE")
	private String WEBSITE;

	@Column(name = "YEAR")
	private String YEAR;

	public String getVERSION_NAME() {
		return VERSION_NAME;
	}

	public void setVERSION_NAME(String vERSION_NAME) {
		VERSION_NAME = vERSION_NAME;
	}

	public String getCOMPANY() {
		return COMPANY;
	}

	public void setCOMPANY(String cOMPANY) {
		COMPANY = cOMPANY;
	}

	public String getVERSION() {
		return VERSION;
	}

	public void setVERSION(String vERSION) {
		VERSION = vERSION;
	}

	public String getWEBSITE() {
		return WEBSITE;
	}

	public void setWEBSITE(String wEBSITE) {
		WEBSITE = wEBSITE;
	}

	public String getYEAR() {
		return YEAR;
	}

	public void setYEAR(String yEAR) {
		YEAR = yEAR;
	}
	public int getSr_no() {
		return sr_no;
	}

	public void setSr_no(int sr_no) {
		this.sr_no = sr_no;
	}

	@Override
	public String toString() {
		return "footerdb [VERSION_NAME=" + VERSION_NAME + ", COMPANY=" + COMPANY + ", VERSION=" + VERSION + ", WEBSITE="
				+ WEBSITE + ", YEAR=" + YEAR + "]";
	}
	
	
	
}
