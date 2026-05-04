package velox.co.in.siem.model;

import java.io.Serializable;

import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;
@Entity
@Table(name = "TimePerIncident")
public class TimePerIncident implements Serializable {

	@Id	
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	
	private int SR_NO;
	
	private String Network;
	
	private String Phishing;
	
	private String UEBAAlert;

	public int getSR_NO() {
		return SR_NO;
	}

	public void setSR_NO(int sR_NO) {
		SR_NO = sR_NO;
	}

	public String getNetwork() {
		return Network;
	}

	public void setNetwork(String network) {
		Network = network;
	}

	public String getPhishing() {
		return Phishing;
	}

	public void setPhishing(String phishing) {
		Phishing = phishing;
	}

	public String getUEBAAlert() {
		return UEBAAlert;
	}

	public void setUEBAAlert(String uEBAAlert) {
		UEBAAlert = uEBAAlert;
	}

	@Override
	public String toString() {
		return "TimePerIncident [SR_NO=" + SR_NO + ", Network=" + Network + ", Phishing=" + Phishing + ", UEBAAlert="
				+ UEBAAlert + "]";
	}
	
	
}
