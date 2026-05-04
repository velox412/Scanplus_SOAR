package velox.co.in.siem.model;

import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

import com.carrotsearch.hppc.Generated;

@Entity
@Table(name = "severitywise")
public class Severity {
	
	@Id
	@GeneratedValue( strategy = GenerationType.IDENTITY)
	private int SR_No;
	private String Severity;
	private int Count;
	public String getSeverity() {
		return Severity;
	}
	public void setSeverity(String severity) {
		Severity = severity;
	}
	public int getCount() {
		return Count;
	}
	public void setCount(int count) {
		Count = count;
	}
	public int getSR_No() {
		return SR_No;
	}
	public void setSR_No(int sR_No) {
		SR_No = sR_No;
	}
	@Override
	public String toString() {
		return "Severity [SR_No=" + SR_No + ", Severity=" + Severity + ", Count=" + Count + "]";
	}
	
	

}
