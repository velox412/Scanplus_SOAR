package velox.co.in.siem.model;

import java.io.Serializable;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name="Siem_Api_integration_detail")
public class Siem_Api_integration_detail implements Serializable {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name="ID")
	private int ID;
	
	@Column(name="API_ID")
	private int api_id;
	
	@Column(name="api_KEY")
	private String api_KEY;
	
	@Column(name="api_VALUE")
	private String api_VALUE;

	public int getID() {
		return ID;
	}

	public void setID(int iD) {
		ID = iD;
	}

	public int getApi_id() {
		return api_id;
	}

	public void setApi_id(int api_id) {
		this.api_id = api_id;
	}

	public String getApi_KEY() {
		return api_KEY;
	}

	public void setApi_KEY(String api_KEY) {
		this.api_KEY = api_KEY;
	}

	public String getApi_VALUE() {
		return api_VALUE;
	}

	public void setApi_VALUE(String api_VALUE) {
		this.api_VALUE = api_VALUE;
	}

	@Override
	public String toString() {
		return "Siem_Api_integration_detail [ID=" + ID + ", api_id=" + api_id + ", api_KEY=" + api_KEY + ", api_VALUE="
				+ api_VALUE + "]";
	}

	

}
