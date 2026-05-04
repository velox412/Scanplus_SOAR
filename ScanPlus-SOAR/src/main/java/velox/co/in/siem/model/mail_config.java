package velox.co.in.siem.model;

import java.io.Serializable;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "mail_config")
public class mail_config implements Serializable {
	/**
	 * 
	 */
	private static final long serialVersionUID = 1L;
		    @Id
			private int SR_NO;
			
			private String HOST;

			private String AUTHENTICATION;

			private String PORT;

			private String SENDEREMAIL;

			private String SENDERID;

			private String PASSWORD;

			public int getSR_NO() {
				return SR_NO;
			}

			public void setSR_NO(int sR_NO) {
				SR_NO = sR_NO;
			}

			@Override
			public String toString() {
				return "mail_config [SR_NO=" + SR_NO + ", HOST=" + HOST + ", AUTHENTICATION=" + AUTHENTICATION
						+ ", PORT=" + PORT + ", SENDEREMAIL=" + SENDEREMAIL + ", SENDERID=" + SENDERID + ", PASSWORD="
						+ PASSWORD + "]";
			}

			public String getHOST() {
				return HOST;
			}

			public void setHOST(String hOST) {
				HOST = hOST;
			}

			public String getAUTHENTICATION() {
				return AUTHENTICATION;
			}

			public void setAUTHENTICATION(String aUTHENTICATION) {
				AUTHENTICATION = aUTHENTICATION;
			}

			public String getPORT() {
				return PORT;
			}

			public void setPORT(String pORT) {
				PORT = pORT;
			}

			public String getSENDEREMAIL() {
				return SENDEREMAIL;
			}

			public void setSENDEREMAIL(String sENDEREMAIL) {
				SENDEREMAIL = sENDEREMAIL;
			}

			public String getSENDERID() {
				return SENDERID;
			}

			public void setSENDERID(String sENDERID) {
				SENDERID = sENDERID;
			}

			public String getPASSWORD() {
				return PASSWORD;
			}

			public void setPASSWORD(String pASSWORD) {
				PASSWORD = pASSWORD;
			}



}
