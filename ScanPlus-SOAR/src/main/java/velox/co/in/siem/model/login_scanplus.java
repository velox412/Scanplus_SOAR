package velox.co.in.siem.model;

import java.io.Serializable;

import javax.persistence.Basic;
import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;
import javax.validation.constraints.NotNull;

import org.hibernate.validator.constraints.Length;

@Entity
@Table(name = "login_scanplus")
public class login_scanplus implements Serializable {

	/**
	 * 
	 */
	private static final long serialVersionUID = -6994620378281147497L;

//	@Id
//	@GeneratedValue(strategy = GenerationType.IDENTITY)
//	@Basic(optional = false)
//	@Column(name = "SR_NO")
//	@NotNull
//	private int sr_no;
	// @Id
//@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	// @GeneratedValue(strategy = GenerationType.SEQUENCE) for mssql
	@Column(name = "SR_NO")
	private int sr_no;

	@Column(name = "USERNAME")
	private String username;

	@Column(name = "PASS")
	private String pass;

	@Column(name = "TYPE")
	private String type;

	@Column(name = "PASS1")
	private String pass1;

	@Column(name = "CONTACT_NO", length = 100)
	private String contact_no;

	@Column(name = "EMAIL_ID")
	private String email_id;

	@Column(name = "FIRST_NAME")
	private String first_name;

	@Column(name = "LAST_NAME")
	private String last_name;

	@Column(name = "BRANCH_NAME")
	private String branch_name;

	@Column(name = "CUSTOMER_NAME")
	private String CUSTOMER_NAME;
	@Column(name = "LOCK_STATUS")
	private String LOCK_STATUS;
	@Column(name = "LOGIN_ATTEMPT")
	private int LOGIN_ATTEMPT;
	@Column(name = "PARAMETER", length = 5000)
	@Length(max = 8000)
	private String parameter;

	public int getSr_no() {
		return sr_no;
	}

	public void setSr_no(int sr_no) {
		this.sr_no = sr_no;
	}

	public String getUsername() {
		return username;
	}

	public void setUsername(String username) {
		this.username = username;
	}

	public String getPass() {
		return pass;
	}

	public void setPass(String pass) {
		this.pass = pass;
	}

	public String getType() {
		return type;
	}

	public void setType(String type) {
		this.type = type;
	}

	public String getPass1() {
		return pass1;
	}

	public void setPass1(String pass1) {
		this.pass1 = pass1;
	}

	public String getContact_no() {
		return contact_no;
	}

	public String getBranch_name() {
		return branch_name;
	}

	public void setBranch_name(String branch_name) {
		this.branch_name = branch_name;
	}

	public static long getSerialversionuid() {
		return serialVersionUID;
	}

	@Override
	public String toString() {
		return "login_scanplus [sr_no=" + sr_no + ", username=" + username + ", pass=" + pass + ", type=" + type
				+ ", pass1=" + pass1 + ", contact_no=" + contact_no + ", email_id=" + email_id + ", first_name="
				+ first_name + ", last_name=" + last_name + ", branch_name=" + branch_name + ", CUSTOMER_NAME="
				+ CUSTOMER_NAME + ", LOCK_STATUS=" + LOCK_STATUS + ", LOGIN_ATTEMPT=" + LOGIN_ATTEMPT + ", parameter="
				+ parameter + ", getSr_no()=" + getSr_no() + ", getUsername()=" + getUsername() + ", getPass()="
				+ getPass() + ", getType()=" + getType() + ", getPass1()=" + getPass1() + ", getContact_no()="
				+ getContact_no() + ", getBranch_name()=" + getBranch_name() + ", getEmail_id()=" + getEmail_id()
				+ ", getFirst_name()=" + getFirst_name() + ", getLast_name()=" + getLast_name() + ", getParameter()="
				+ getParameter() + ", getCUSTOMER_NAME()=" + getCUSTOMER_NAME() + ", getLOCK_STATUS()="
				+ getLOCK_STATUS() + ", getLOGIN_ATTEMPT()=" + getLOGIN_ATTEMPT() + ", getClass()=" + getClass()
				+ ", hashCode()=" + hashCode() + ", toString()=" + super.toString() + "]";
	}

	public void setContact_no(String contact_no) {
		this.contact_no = contact_no;
	}

	public String getEmail_id() {
		return email_id;
	}

	public void setEmail_id(String email_id) {
		this.email_id = email_id;
	}

	public String getFirst_name() {
		return first_name;
	}

	public void setFirst_name(String first_name) {
		this.first_name = first_name;
	}

	public String getLast_name() {
		return last_name;
	}

	public void setLast_name(String last_name) {
		this.last_name = last_name;
	}

	public String getParameter() {
		return parameter;
	}

	public void setParameter(String parameter) {
		this.parameter = parameter;
	}

	public String getCUSTOMER_NAME() {
		return CUSTOMER_NAME;
	}

	public void setCUSTOMER_NAME(String cUSTOMER_NAME) {
		CUSTOMER_NAME = cUSTOMER_NAME;
	}

	public String getLOCK_STATUS() {
		return LOCK_STATUS;
	}

	public void setLOCK_STATUS(String lOCK_STATUS) {
		LOCK_STATUS = lOCK_STATUS;
	}

	public int getLOGIN_ATTEMPT() {
		return LOGIN_ATTEMPT;
	}

	public void setLOGIN_ATTEMPT(int lOGIN_ATTEMPT) {
		LOGIN_ATTEMPT = lOGIN_ATTEMPT;
	}

}
