package velox.co.in.siem.model;

import java.io.Serializable;

import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "siem_widgets_Chart")
public class SIEMwidgetsChart implements Serializable {

	private static final long serialVersionUID = -6994620378281147497L;
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private int sr_no;
	private String title;
	private String group_by;
	private String datalimit;

	public int getSr_no() {
		return sr_no;
	}

	public void setSr_no(int sr_no) {
		this.sr_no = sr_no;
	}

	public String getTitle() {
		return title;
	}

	public void setTitle(String title) {
		this.title = title;
	}

	public String getGroup_by() {
		return group_by;
	}

	public void setGroup_by(String group_by) {
		this.group_by = group_by;
	}

	public String getDatalimit() {
		return datalimit;
	}

	public void setDatalimit(String datalimit) {
		this.datalimit = datalimit;
	}

	@Override
	public String toString() {
		return "SIEMwidgetsChart [sr_no=" + sr_no + ", title=" + title + ", group_by=" + group_by + ", datalimit="
				+ datalimit + "]";
	}
}
