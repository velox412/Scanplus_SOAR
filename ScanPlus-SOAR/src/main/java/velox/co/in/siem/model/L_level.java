package velox.co.in.siem.model;

import java.io.Serializable;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "L_level")
public class L_level implements Serializable {

	private static final long serialVersionUID = -6994620378281147497L;

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "SR_NO")
	private int SR_NO;

	@Column(name = "l_level")
	private String l_level;

	@Column(name = "piechart_level")
	private String piechart_level;

	public int getSR_NO() {
		return SR_NO;
	}

	public void setSR_NO(int sR_NO) {
		SR_NO = sR_NO;
	}

	public String getL_level() {
		return l_level;
	}

	public void setL_level(String l_level) {
		this.l_level = l_level;
	}

	public String getPiechart_level() {
		return piechart_level;
	}

	public void setPiechart_level(String piechart_level) {
		this.piechart_level = piechart_level;
	}

	public static long getSerialversionuid() {
		return serialVersionUID;
	}

	@Override
	public String toString() {
		return "L_level [SR_NO=" + SR_NO + ", l_level=" + l_level + ", piechart_level=" + piechart_level
				+ ", getSR_NO()=" + getSR_NO() + ", getL_level()=" + getL_level() + ", getPiechart_level()="
				+ getPiechart_level() + ", getClass()=" + getClass() + ", hashCode()=" + hashCode() + ", toString()="
				+ super.toString() + "]";
	}

}
