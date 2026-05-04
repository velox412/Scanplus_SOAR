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
	@Table(name = "alert_job")
	public class alert_job implements Serializable {

		/**
		 * 
		 */
		private static final long serialVersionUID = -6994620378281147497L;

		@Id
		@GeneratedValue(strategy = GenerationType.IDENTITY)
		@Column(name = "SR_NO", updatable = false, nullable = false)
		private int sr_no;
		
		@Column(name = "IP_ADDRESS")
		private String IP_ADDRESS;

		@Column(name = "PROBLEM_TYPE")
		private String PROBLEM_TYPE;

		@Column(name = "SUBJECT")
		private String SUBJECT;

		@Column(name = "MAIL_MSG" ,length=4000)
		private String MAIL_MSG;

		@Column(name = "SMS_MSG" ,length=4000)
		private String SMS_MSG;

		@Column(name = "FLAG")
		private String FLAG;

		@Column(name = "BRANCH_NAME")
		private String BRANCH_NAME;

		@Column(name = "R_DATE")
		private Timestamp R_DATE;

		public int getSr_no() {
			return sr_no;
		}

		public void setSr_no(int sr_no) {
			this.sr_no = sr_no;
		}

		public String getIP_ADDRESS() {
			return IP_ADDRESS;
		}

		public void setIP_ADDRESS(String iP_ADDRESS) {
			IP_ADDRESS = iP_ADDRESS;
		}

		public String getPROBLEM_TYPE() {
			return PROBLEM_TYPE;
		}

		public void setPROBLEM_TYPE(String pROBLEM_TYPE) {
			PROBLEM_TYPE = pROBLEM_TYPE;
		}

		public String getSUBJECT() {
			return SUBJECT;
		}

		public void setSUBJECT(String sUBJECT) {
			SUBJECT = sUBJECT;
		}

		public String getMAIL_MSG() {
			return MAIL_MSG;
		}

		public void setMAIL_MSG(String mAIL_MSG) {
			MAIL_MSG = mAIL_MSG;
		}

		public String getSMS_MSG() {
			return SMS_MSG;
		}

		public void setSMS_MSG(String sMS_MSG) {
			SMS_MSG = sMS_MSG;
		}

		public String getFLAG() {
			return FLAG;
		}

		public void setFLAG(String fLAG) {
			FLAG = fLAG;
		}

		public String getBRANCH_NAME() {
			return BRANCH_NAME;
		}

		public void setBRANCH_NAME(String bRANCH_NAME) {
			BRANCH_NAME = bRANCH_NAME;
		}

		public Timestamp getR_DATE() {
			return R_DATE;
		}

		public void setR_DATE(Timestamp r_DATE) {
			R_DATE = r_DATE;
		}

		@Override
		public String toString() {
			return "alert_job [sr_no=" + sr_no + ", IP_ADDRESS=" + IP_ADDRESS + ", PROBLEM_TYPE=" + PROBLEM_TYPE
					+ ", SUBJECT=" + SUBJECT + ", MAIL_MSG=" + MAIL_MSG + ", SMS_MSG=" + SMS_MSG + ", FLAG=" + FLAG
					+ ", BRANCH_NAME=" + BRANCH_NAME + ", R_DATE=" + R_DATE + "]";
		}

		
}
