package velox.co.in.siem.model;

import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.JoinColumn;
import javax.persistence.OneToOne;
import javax.persistence.Table;

@Entity
@Table(name = "DrawflowHtml")
public class DrawflowHtml {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private long id;

	@OneToOne
	@JoinColumn(name = "drawflow_id", unique = true)
	private Drawflow drawflow;

	private String integration;
	private String action;
	private String fields;
	private String manualFields;
	private String undefinedField;

	public String getIntegration() {
		return integration;
	}

	public void setIntegration(String integration) {
		this.integration = integration;
	}

	public String getAction() {
		return action;
	}

	public void setAction(String action) {
		this.action = action;
	}

	public String getFields() {
		return fields;
	}

	public void setFields(String fields) {
		this.fields = fields;
	}

	public String getManualFields() {
		return manualFields;
	}

	public void setManualFields(String manualFields) {
		this.manualFields = manualFields;
	}

	public String getUndefinedField() {
		return undefinedField;
	}

	public void setUndefinedField(String undefinedField) {
		this.undefinedField = undefinedField;
	}

	public Drawflow getDrawflow() {
		return drawflow;
	}

	public void setDrawflow(Drawflow drawflow) {
		this.drawflow = drawflow;
	}

	@Override
	public String toString() {
		return "DrawflowHtml [id=" + id + ", drawflow=" + drawflow + ", integration=" + integration + ", action="
				+ action + ", fields=" + fields + ", manualFields=" + manualFields + ", undefinedField="
				+ undefinedField + "]";
	}

	public long getId() {
		return id;
	}

	public void setId(long id) {
		this.id = id;
	}

	public DrawflowHtml() {

	}

}
