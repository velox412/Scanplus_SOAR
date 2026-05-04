package velox.co.in.siem.model;

import java.io.Serializable;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.JoinColumn;
import javax.persistence.ManyToOne;
import javax.persistence.Table;

@Entity
@Table(name = "TypeAction")
public class TypeAction implements Serializable {

	private static final long serialVersionUID = -4302439875299866674L;

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "ActionId")
	private int action_id;

	@Column(name = "Type")
	private String type;

	@Column(name = "ActionName")
	private String action_name;

	@Column(name = "ActualActionName")
	private String actual_action_name;

	@Column(name = "ActionFrom")
	private String action_from;

	@Column(name = "Fields")
	private String fields;

	@Column(name = "CommandLine")
	private String commandLine;

	public int getAction_id() {
		return action_id;
	}

	public void setAction_id(int action_id) {
		this.action_id = action_id;
	}

	public String getType() {
		return type;
	}

	public void setType(String type) {
		this.type = type;
	}

	public String getAction_name() {
		return action_name;
	}

	public void setAction_name(String action_name) {
		this.action_name = action_name;
	}

	public String getActual_action_name() {
		return actual_action_name;
	}

	public void setActual_action_name(String actual_action_name) {
		this.actual_action_name = actual_action_name;
	}

	public String getAction_from() {
		return action_from;
	}

	public void setAction_from(String action_from) {
		this.action_from = action_from;
	}

	public String getFields() {
		return fields;
	}

	public void setFields(String fields) {
		this.fields = fields;
	}

	public static long getSerialversionuid() {
		return serialVersionUID;
	}

	public String getCommandLine() {
		return commandLine;
	}

	public void setCommandLine(String commandLine) {
		this.commandLine = commandLine;
	}

	@Override
	public String toString() {
		return "TypeAction [action_id=" + action_id + ", type=" + type + ", action_name=" + action_name
				+ ", actual_action_name=" + actual_action_name + ", action_from=" + action_from + ", fields=" + fields
				+ ", commandLine=" + commandLine + "]";
	}

}
