package velox.co.in.siem.model;

import java.io.Serializable;

import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "siem_widgets_Chart_Detail")
public class SIEMwidgetsChartDetail implements Serializable {
	private static final long serialVersionUID = -6994620378281147497L;
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private int id;
	private int widget_id;
	private int widget_sq;
	private String wparameter;
	private String woperator;
	private String wvalue;
	private String wcondition;

	public int getId() {
		return id;
	}

	public void setId(int id) {
		this.id = id;
	}

	public int getWidget_id() {
		return widget_id;
	}

	public void setWidget_id(int widget_id) {
		this.widget_id = widget_id;
	}

	public int getWidget_sq() {
		return widget_sq;
	}

	public void setWidget_sq(int widget_sq) {
		this.widget_sq = widget_sq;
	}

	public String getWparameter() {
		return wparameter;
	}

	public void setWparameter(String wparameter) {
		this.wparameter = wparameter;
	}

	public String getWoperator() {
		return woperator;
	}

	public void setWoperator(String woperator) {
		this.woperator = woperator;
	}

	public String getWvalue() {
		return wvalue;
	}

	public void setWvalue(String wvalue) {
		this.wvalue = wvalue;
	}

	public String getWcondition() {
		return wcondition;
	}

	public void setWcondition(String wcondition) {
		this.wcondition = wcondition;
	}

	@Override
	public String toString() {
		return "SIEMwidgetsChartDetail [id=" + id + ", widget_id=" + widget_id + ", widget_sq=" + widget_sq
				+ ", wparameter=" + wparameter + ", woperator=" + woperator + ", wvalue=" + wvalue + ", wcondition="
				+ wcondition + "]";
	}
}
