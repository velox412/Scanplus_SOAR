package velox.co.in.siem.model;

import java.io.Serializable;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "alert_config")
public class alert_config implements Serializable {

	/**
	 * 
	 */
	private static final long serialVersionUID = 1L;

	public int getSr_no() {
		return sr_no;
	}

	public void setSr_no(int sr_no) {
		this.sr_no = sr_no;
	}

	public String getFUNC_NAME() {
		return FUNC_NAME;
	}

	public void setFUNC_NAME(String fUNC_NAME) {
		FUNC_NAME = fUNC_NAME;
	}

	public String getFUNC_BRANCH() {
		return FUNC_BRANCH;
	}

	public void setFUNC_BRANCH(String fUNC_BRANCH) {
		FUNC_BRANCH = fUNC_BRANCH;
	}

	public String getFUNC_ESC_EMAIL() {
		return FUNC_ESC_EMAIL;
	}

	public void setFUNC_ESC_EMAIL(String fUNC_ESC_EMAIL) {
		FUNC_ESC_EMAIL = fUNC_ESC_EMAIL;
	}

	public String getFUNC_ESC_EMAIL_CC() {
		return FUNC_ESC_EMAIL_CC;
	}

	public void setFUNC_ESC_EMAIL_CC(String fUNC_ESC_EMAIL_CC) {
		FUNC_ESC_EMAIL_CC = fUNC_ESC_EMAIL_CC;
	}

	public String getFUNC_CONTACT() {
		return FUNC_CONTACT;
	}

	public void setFUNC_CONTACT(String fUNC_CONTACT) {
		FUNC_CONTACT = fUNC_CONTACT;
	}

	public String getFUNC_MAIL_ACTIVE() {
		return FUNC_MAIL_ACTIVE;
	}

	public void setFUNC_MAIL_ACTIVE(String fUNC_MAIL_ACTIVE) {
		FUNC_MAIL_ACTIVE = fUNC_MAIL_ACTIVE;
	}

	public String getFUNC_SMS_ACTIVE() {
		return FUNC_SMS_ACTIVE;
	}

	public void setFUNC_SMS_ACTIVE(String fUNC_SMS_ACTIVE) {
		FUNC_SMS_ACTIVE = fUNC_SMS_ACTIVE;
	}

	public String getFUNC_TIME() {
		return FUNC_TIME;
	}

	public void setFUNC_TIME(String fUNC_TIME) {
		FUNC_TIME = fUNC_TIME;
	}


	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "SR_NO", updatable = false, nullable = false)
	private int sr_no;
	
	private String FUNC_NAME;

	private String FUNC_BRANCH;

	private String FUNC_ESC_EMAIL;

	private String FUNC_ESC_EMAIL_CC;

	private String FUNC_CONTACT;

	private String FUNC_MAIL_ACTIVE;

	private String FUNC_SMS_ACTIVE;

	private String FUNC_TIME;


	
}
