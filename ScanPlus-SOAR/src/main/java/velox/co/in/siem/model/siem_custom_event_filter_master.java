package velox.co.in.siem.model;

import java.io.Serializable;

import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;
@Entity
@Table(name = "siem_custom_event_filter_master")
public class siem_custom_event_filter_master implements Serializable {

	private static final long serialVersionUID = -6994620378281147497L;
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private int srno;
	private int id;
	private int group_id;
	private String filter;

	public int getSrno() {
		return srno;
	}

	public void setSrno(int srno) {
		this.srno = srno;
	}

	public int getId() {
		return id;
	}

	public void setId(int id) {
		this.id = id;
	}
	
	public int getGroup_id() {
		return group_id;
	}

	public void setGroup_id(int group_id) {
		this.group_id = group_id;
	}

	public String getFilter() {
		return filter;
	}

	public void setFilter(String filter) {
		this.filter = filter;
	}

	@Override
	public String toString() {
		return "siem_custom_event_filter_master [srno=" + srno + ", id=" + id + ", group_id=" + group_id + ", filter="
				+ filter + "]";
	}

}

