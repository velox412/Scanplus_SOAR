package velox.co.in.siem.model;

import java.io.Serializable;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "mail_msg")
public class mail_msg  implements Serializable {

	private static final long serialVersionUID = -6994620378281147497L;

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "SR_NO", updatable = false, nullable = false)
	private int sr_no;

	@Column(name = "MSG_TEXT",length = 4000)
	private String MSG_TEXT;
	@Column(name = "MSG_TYPE",length = 4000)
	private String MSG_TYPE;

	@Column(name = "SUBJECT",length = 4000)
	private String SUBJECT;

	public int getSr_no() {
		return sr_no;
	}

	public void setSr_no(int sr_no) {
		this.sr_no = sr_no;
	}

	public String getMSG_TEXT() {
		return MSG_TEXT;
	}

	public void setMSG_TEXT(String mSG_TEXT) {
		MSG_TEXT = mSG_TEXT;
	}

	public String getMSG_TYPE() {
		return MSG_TYPE;
	}

	public void setMSG_TYPE(String mSG_TYPE) {
		MSG_TYPE = mSG_TYPE;
	}

	public String getSUBJECT() {
		return SUBJECT;
	}

	public void setSUBJECT(String sUBJECT) {
		SUBJECT = sUBJECT;
	}



	@Override
	public String toString() {
		return "mail_msg [sr_no=" + sr_no + ", MSG_TEXT=" + MSG_TEXT + ", MSG_TYPE=" + MSG_TYPE + ", SUBJECT=" + SUBJECT
				+ "]";
	}
 

}
