package velox.co.in.siem.model;

import java.io.Serializable;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "set_notification")
public class set_notification implements Serializable {

	private static final long serialVersionUID = 1L;
    @Id
	private int SR_NO;
	
	
    
    @Column(name = "PROBLEM_TYPE")
	private String PROBLEM_TYPE;
	@Column(name = "NOTIFICATION")
	private String NOTIFICATION;

	
	

	@Override
	public String toString() {
		return "set_notification [SR_NO=" + SR_NO + ", PROBLEM_TYPE=" + PROBLEM_TYPE + ", NOTIFICATION=" + NOTIFICATION
				+ "]";
	}

	public String getPROBLEM_TYPE() {
		return PROBLEM_TYPE;
	}

	public void setPROBLEM_TYPE(String pROBLEM_TYPE) {
		PROBLEM_TYPE = pROBLEM_TYPE;
	}

	public int getSR_NO() {
		return SR_NO;
	}

	public void setSR_NO(int sR_NO) {
		SR_NO = sR_NO;
	}

	public String getNOTIFICATION() {
		return NOTIFICATION;
	}

	public void setNOTIFICATION(String nOTIFICATION) {
		NOTIFICATION = nOTIFICATION;
	}
}
