package velox.co.in.siem.model;

import java.io.Serializable;

import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "connector_manager")
public class connector_manager implements Serializable {

	private static final long serialVersionUID = -6994620378281147497L;
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private int sr_no;
	
	private String connector_name;
	

	public int getSr_no() {
		return sr_no;
	}

	public void setSr_no(int sr_no) {
		this.sr_no = sr_no;
	}

	public String getConnector_name() {
		return connector_name;
	}

	public void setConnector_name(String connector_name) {
		this.connector_name = connector_name;
	}

	

	public static long getSerialversionuid() {
		return serialVersionUID;
	}

	@Override
	public String toString() {
		return "connector_manager [sr_no=" + sr_no + ", connector_name=" + connector_name + "]";
	}
	
	
	
	
	
	
}
