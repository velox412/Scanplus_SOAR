package velox.co.in.siem.model;

import java.io.Serializable;

import java.util.Arrays;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.SequenceGenerator;
import javax.persistence.Table;



@Entity
@Table(name="USER_MASTER" )
public class User_Master implements Serializable  {

	/**
	 * 
	 */
	private static final long serialVersionUID = -2264642949863409860L;
	@Id
	@Column
	private String USERNAME;
	@Column
	private String NAME;
	@Column
	private String EMAIL;
	@Column
	private String CONTACT;
	@Column
	private String USER_TYPE;
	@Column
	private String PASSWORD;


	public String getUSERNAME() {
		return USERNAME;
	}

	public void setUSERNAME(String uSERNAME) {
		USERNAME = uSERNAME;
	}

	public String getNAME() {
		return NAME;
	}

	public void setNAME(String nAME) {
		NAME = nAME;
	}

	public String getEMAIL() {
		return EMAIL;
	}

	public void setEMAIL(String eMAIL) {
		EMAIL = eMAIL;
	}

	public String getCONTACT() {
		return CONTACT;
	}

	public void setCONTACT(String cONTACT) {
		CONTACT = cONTACT;
	}

	public String getUSER_TYPE() {
		return USER_TYPE;
	}

	public void setUSER_TYPE(String uSER_TYPE) {
		USER_TYPE = uSER_TYPE;
	}

	public String getPASSWORD() {
		return PASSWORD;
	}

	public void setPASSWORD(String pASSWORD) {
		PASSWORD = pASSWORD;
	}

	

	@Override
	public String toString() {
		return "Login [USERNAME=" + USERNAME + ", NAME=" + NAME + ", EMAIL=" + EMAIL + ", CONTACT=" + CONTACT
				+ ", USER_TYPE=" + USER_TYPE + ", PASSWORD=" + PASSWORD + "]";
	}
	

}
