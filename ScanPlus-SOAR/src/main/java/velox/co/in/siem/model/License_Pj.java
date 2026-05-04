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
@Table(name = "License_Pj")

public class License_Pj implements Serializable{

	/**
	 * 
	 */
	private static final long serialVersionUID = -9009291357999636022L;
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY) 
	
	private int sr_no; 
	
	private String License_Key;
	
	private String Company_name;
	
	private Timestamp pricing_plan;

	public int getSr_no() {
		return sr_no;
	}

	public void setSr_no(int sr_no) {
		this.sr_no = sr_no;
	}

	public String getLicense_Key() {
		return License_Key;
	}

	public void setLicense_Key(String license_Key) {
		License_Key = license_Key;
	}

	public String getCompany_name() {
		return Company_name;
	}

	public void setCompany_name(String company_name) {
		Company_name = company_name;
	}

	public Timestamp getPricing_plan() {
		return pricing_plan;
	}

	public void setPricing_plan(Timestamp pricing_plan) {
		this.pricing_plan = pricing_plan;
	}

	public static long getSerialversionuid() {
		return serialVersionUID;
	}

	@Override
	public String toString() {
		return "License_Pj [sr_no=" + sr_no + ", License_Key=" + License_Key + ", Company_name=" + Company_name
				+ ", pricing_plan=" + pricing_plan + "]";
	}
	
	
	
	
	
	

}
