package velox.co.in.siem.model;

import java.io.Serializable;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;


@Entity
@Table(name = "sms_config")
public class SMS_CONFIG implements Serializable {

	/**
	 * 
	 */
	private static final long serialVersionUID = 4137108156429353666L;
	
	@Id	
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	
	private int SR_NO;
	
	private String API_NAME;
	
	private String URL;
	
	private String PARAM;
	
	private String ACTIVE;

	public int getSR_NO() {
		return SR_NO;
	}

	public void setSR_NO(int sR_NO) {
		SR_NO = sR_NO;
	}

	public String getAPI_NAME() {
		return API_NAME;
	}

	public void setAPI_NAME(String aPI_NAME) {
		API_NAME = aPI_NAME;
	}

	public String getURL() {
		return URL;
	}

	public void setURL(String uRL) {
		URL = uRL;
	}

	public String getPARAM() {
		return PARAM;
	}

	public void setPARAM(String pARAM) {
		PARAM = pARAM;
	}

	public String getACTIVE() {
		return ACTIVE;
	}

	public void setACTIVE(String aCTIVE) {
		ACTIVE = aCTIVE;
	}

	@Override
	public String toString() {
		return "SMS_CONFIG [SR_NO=" + SR_NO + ", API_NAME=" + API_NAME + ", URL=" + URL + ", PARAM=" + PARAM
				+ ", ACTIVE=" + ACTIVE + "]";
	}
	
	
	
	
	

}
