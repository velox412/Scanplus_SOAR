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
@Table(name = "PlaybookNode")
public class PlaybookNode implements Serializable {

	private static final long serialVersionUID = 1080352452619705603L;

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "PlaybookNodeId")
	private int PlaybookNodeId;

	@Column(name = "NodeName")
	private String NodeName;

	@Column(name = "Integration")
	private String Integration;

	@Column(name = "Type")
	private String Type;

	@Column(name = "Action")
	private String Action;

	@Column(name = "ActionType")
	private String ActionType;

	@Column(name = "fields")
	private String fields;

	@ManyToOne
	@JoinColumn(name = "PlaybookId")
	private CreatePlaybookWorkFlow createPlaybookWorkFlow;

	public int getPlaybookNodeId() {
		return PlaybookNodeId;
	}

	public void setPlaybookNodeId(int playbookNodeId) {
		PlaybookNodeId = playbookNodeId;
	}

	public String getNodeName() {
		return NodeName;
	}

	public void setNodeName(String nodeName) {
		NodeName = nodeName;
	}

	public String getIntegration() {
		return Integration;
	}

	public void setIntegration(String integration) {
		Integration = integration;
	}

	public String getType() {
		return Type;
	}

	public void setType(String type) {
		Type = type;
	}

	public String getActionType() {
		return ActionType;
	}

	public void setActionType(String actionType) {
		ActionType = actionType;
	}

	public CreatePlaybookWorkFlow getCreatePlaybookWorkFlow() {
		return createPlaybookWorkFlow;
	}

	public void setCreatePlaybookWorkFlow(CreatePlaybookWorkFlow createPlaybookWorkFlow) {
		this.createPlaybookWorkFlow = createPlaybookWorkFlow;
	}

	public static long getSerialversionuid() {
		return serialVersionUID;
	}

	public String getAction() {
		return Action;
	}

	public void setAction(String action) {
		Action = action;
	}

	public String getFields() {
		return fields;
	}

	public void setFields(String fields) {
		this.fields = fields;
	}

	@Override
	public String toString() {
		return "PlaybookNode [PlaybookNodeId=" + PlaybookNodeId + ", NodeName=" + NodeName + ", Integration="
				+ Integration + ", Type=" + Type + ", Action=" + Action + ", ActionType=" + ActionType + ", fields="
				+ fields + ", createPlaybookWorkFlow=" + createPlaybookWorkFlow + "]";
	}

}
