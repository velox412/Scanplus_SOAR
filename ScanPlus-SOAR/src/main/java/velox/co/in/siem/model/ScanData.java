package velox.co.in.siem.model;

import java.io.Serializable;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name="ScanData")
public class ScanData implements Serializable{

	
	private static final long serialVersionUID = -4725984274891414303L;
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "ScanId")
	private int scanId;
	
	@Column(name = "Sha256")
	private String sha256;

	@Column(name = "Typedescription")
	private String type_description;
	
	@Column(name = "Result")
	private String result;
	
	@Column(name = "SecurityVendors")
	private String security_vendors;
	
	@Column(name = "Gen_date")
	private String gen_date;
	
	@Column(name = "EngineVersion")
	private String  engine_version;
	
	@Column(name = "Category")
	private String  category;
	
	

	public int getScanId() {
		return scanId;
	}

	public void setScanId(int scanId) {
		this.scanId = scanId;
	}

	public String getSha256() {
		return sha256;
	}

	public void setSha256(String sha256) {
		this.sha256 = sha256;
	}

	public String getType_description() {
		return type_description;
	}

	public void setType_description(String type_description) {
		this.type_description = type_description;
	}

	public String getResult() {
		return result;
	}

	public void setResult(String result) {
		this.result = result;
	}

	public String getSecurity_vendors() {
		return security_vendors;
	}

	public void setSecurity_vendors(String security_vendors) {
		this.security_vendors = security_vendors;
	}

	public String getGen_date() {
		return gen_date;
	}

	public void setGen_date(String gen_date) {
		this.gen_date = gen_date;
	}

	public String getEngine_version() {
		return engine_version;
	}

	public void setEngine_version(String engine_version) {
		this.engine_version = engine_version;
	}

	public String getCategory() {
		return category;
	}

	public void setCategory(String category) {
		this.category = category;
	}

	

	public static long getSerialversionuid() {
		return serialVersionUID;
	}

	@Override
	public String toString() {
		return "ScanData [scanId=" + scanId + ", sha256=" + sha256 + ", type_description=" + type_description
				+ ", result=" + result + ", security_vendors=" + security_vendors + ", gen_date=" + gen_date
				+ ", engine_version=" + engine_version + ", category=" + category + "]";
	}

	public ScanData(int scanId, String sha256, String type_description, String result, String security_vendors,
			String gen_date, String engine_version, String category) {
		super();
		this.scanId = scanId;
		this.sha256 = sha256;
		this.type_description = type_description;
		this.result = result;
		this.security_vendors = security_vendors;
		this.gen_date = gen_date;
		this.engine_version = engine_version;
		this.category = category;
	}

	public ScanData() {
		
	}

	

}
