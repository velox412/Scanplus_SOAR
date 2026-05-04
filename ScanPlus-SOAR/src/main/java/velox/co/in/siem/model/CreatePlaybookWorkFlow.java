package velox.co.in.siem.model;

import java.io.Serializable;

import java.util.List;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;

import javax.persistence.OneToMany;
import javax.persistence.Table;

@Entity
@Table(name = "CreatePlaybook")
public class CreatePlaybookWorkFlow implements Serializable {

	private static final long serialVersionUID = 1390013165488373739L;

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "PlaybookId")
	private int PlaybookId;

	@Column(name = "PlaybookName")
	private String playbook_name;

	@Column(name = "PlaybookType")
	private String PlaybookType;

	@Column(name = "Description")
	private String Description;

	@Column(name = "Date")
	private String Date;

	@Column(name = "PlaybookData", columnDefinition = "TEXT")
	private String PlaybookData;

	@Column(name = "Tags")
	private String Tags;

	@Column(name = "PlaybookStatus")
	private String PlaybookStatus;

	@OneToMany(mappedBy = "createPlaybookWorkFlow")
	private List<PlaybookNode> playbookNodes;

//	@OneToMany(mappedBy="createPlaybookWorkFlow")
//	private List<Node> nodes;

	@Column(name = "PlaybookUser")
	private String PlaybookUser;

	@Column(name = "EnabledBy")
	private String EnabledBy;

	public int getPlaybookId() {
		return PlaybookId;
	}

	public void setPlaybookId(int playbookId) {
		PlaybookId = playbookId;
	}

	public String getPlaybook_name() {
		return playbook_name;
	}

	public void setPlaybook_name(String playbook_name) {
		this.playbook_name = playbook_name;
	}

	public String getPlaybookType() {
		return PlaybookType;
	}

	public void setPlaybookType(String playbookType) {
		PlaybookType = playbookType;
	}

	public String getDescription() {
		return Description;
	}

	public void setDescription(String description) {
		Description = description;
	}

	public String getDate() {
		return Date;
	}

	public void setDate(String date) {
		Date = date;
	}

	public String getPlaybookData() {
		return PlaybookData;
	}

	public void setPlaybookData(String playbookData) {
		PlaybookData = playbookData;
	}

	public String getTags() {
		return Tags;
	}

	public void setTags(String tags) {
		Tags = tags;
	}

	public String getPlaybookStatus() {
		return PlaybookStatus;
	}

	public void setPlaybookStatus(String playbookStatus) {
		PlaybookStatus = playbookStatus;
	}

	public static long getSerialversionuid() {
		return serialVersionUID;
	}

	public String getPlaybookUser() {
		return PlaybookUser;
	}

	public void setPlaybookUser(String playbookUser) {
		PlaybookUser = playbookUser;
	}

	public String getEnabledBy() {
		return EnabledBy;
	}

	public void setEnabledBy(String enabledBy) {
		EnabledBy = enabledBy;
	}

}
