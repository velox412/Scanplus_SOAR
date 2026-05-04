package velox.co.in.siem.model;

import javax.persistence.Entity;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "statuswise")
public class Status {
	@Id
	private int Srno;
	private String Status;
	private String Count;
	public int getSrno() {
		return Srno;
	}
	public void setSrno(int srno) {
		Srno = srno;
	}
	public String getStatus() {
		return Status;
	}
	public void setStatus(String status) {
		Status = status;
	}
	public String getCount() {
		return Count;
	}
	public void setCount(String count) {
		Count = count;
	}

}
