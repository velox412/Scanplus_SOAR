package velox.co.in.siem.model;

import java.io.Serializable;
import java.sql.Date;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "Asset_Health")
public class Asset_Health implements Serializable {

	private static final long serialVersionUID = -6994620378281147497L;

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "SR_NO")
	private int sr_no;

	@Column(name = "Asset")
	private String Asset;

	@Column(name = "Last_Attempt")
	private String Last_Attempt;

	@Column(name = "Status")
	private String Status;

	public int getSr_no() {
		return sr_no;
	}

	public void setSr_no(int sr_no) {
		this.sr_no = sr_no;
	}

	public String getAsset() {
		return Asset;
	}

	public void setAsset(String asset) {
		Asset = asset;
	}

	public String getLast_Attempt() {
		return Last_Attempt;
	}

	public void setLast_Attempt(String last_Attempt) {
		Last_Attempt = last_Attempt;
	}

	public String getStatus() {
		return Status;
	}

	public void setStatus(String status) {
		Status = status;
	}

	@Override
	public String toString() {
		return "Asset_Health [sr_no=" + sr_no + ", Asset=" + Asset + ", Last_Attempt=" + Last_Attempt + ", Status="
				+ Status + "]";
	}

}
