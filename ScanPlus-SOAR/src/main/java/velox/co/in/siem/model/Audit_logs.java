package velox.co.in.siem.model;




import java.io.Serializable;
import java.sql.Timestamp;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.SequenceGenerator;
import javax.persistence.Table;

@Entity
@Table(name = "AUDIT_LOGS")
public class Audit_logs implements Serializable {
    
    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "audit_seq")
    @SequenceGenerator(name = "audit_seq", sequenceName = "audit_logs_seq", allocationSize = 1)
    @Column(name = "SR_NO")
    private int SR_NO;

    @Column(name = "USERNAME")
    private String USERNAME;

    @Column(name = "MESSAGE", length = 1000)
    private String MESSAGE;

    @Column(name = "LOG_TIMESTAMP") 
    private Timestamp Timestamp;

    @Column(name = "HOST_NAME")
    private String HOST_NAME;

    @Column(name = "ACTIVITY", length = 1000)
    private String ACTIVITY;
    
    @Column(name = "EVENT", length = 1000)
    private String EVENT;
	
    
    
    
	public String getEVENT() {
		return EVENT;
	}
	public void setEVENT(String eVENT) {
		EVENT = eVENT;
	}
	public int getSR_NO() {
		return SR_NO;
	}
	public void setSR_NO(int sR_NO) {
		SR_NO = sR_NO;
	}
	public String getUSERNAME() {
		return USERNAME;
	}
	public void setUSERNAME(String uSERNAME) {
		USERNAME = uSERNAME;
	}
	public String getMESSAGE() {
		return MESSAGE;
	}
	public void setMESSAGE(String mESSAGE) {
		MESSAGE = mESSAGE;
	}
	public Timestamp getTimestamp() {
		return Timestamp;
	}
	public void setTimestamp(Timestamp timestamp) {
		Timestamp = timestamp;
	}
	public String getHOST_NAME() {
		return HOST_NAME;
	}
	public void setHOST_NAME(String hOST_NAME) {
		HOST_NAME = hOST_NAME;
	}
	public String getACTIVITY() {
		return ACTIVITY;
	}
	public void setACTIVITY(String aCTIVITY) {
		ACTIVITY = aCTIVITY;
	}
	
	@Override
	public String toString() {
		return "Audit_logs [SR_NO=" + SR_NO + ", USERNAME=" + USERNAME + ", MESSAGE=" + MESSAGE + ", Timestamp="
				+ Timestamp + ", HOST_NAME=" + HOST_NAME + ", ACTIVITY=" + ACTIVITY + ", EVENT=" + EVENT + "]";
	}
	
	
	

	
	
}
