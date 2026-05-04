package velox.co.in.siem.model;

import java.io.Serializable;

import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "siem_custom_event_filter_Details")
public class siem_custom_event_filter_Details implements Serializable {

	private static final long serialVersionUID = -6994620378281147497L;
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private int id;
	private int filter_id;
	private int filter_sq;
	private String fparameter;
	private String foperator;
	private String fvalue;
	private String fcondition;

	public int getId() {
		return id;
	}

	public void setId(int id) {
		this.id = id;
	}

	public int getFilter_id() {
		return filter_id;
	}

	public void setFilter_id(int filter_id) {
		this.filter_id = filter_id;
	}

	public int getFilter_sq() {
		return filter_sq;
	}

	public void setFilter_sq(int filter_sq) {
		this.filter_sq = filter_sq;
	}

	public String getFparameter() {
		return fparameter;
	}

	public void setFparameter(String fparameter) {
		this.fparameter = fparameter;
	}

	public String getFoperator() {
		return foperator;
	}

	public void setFoperator(String foperator) {
		this.foperator = foperator;
	}

	public String getFvalue() {
		return fvalue;
	}

	public void setFvalue(String fvalue) {
		this.fvalue = fvalue;
	}

	public String getFcondition() {
		return fcondition;
	}

	public void setFcondition(String fcondition) {
		this.fcondition = fcondition;
	}

	@Override
	public String toString() {
		return "siem_custom_event_filter_Details [id=" + id + ", filter_id=" + filter_id + ", filter_sq=" + filter_sq
				+ ", fparameter=" + fparameter + ", foperator=" + foperator + ", fvalue=" + fvalue + ", fcondition="
				+ fcondition + "]";
	}
}
