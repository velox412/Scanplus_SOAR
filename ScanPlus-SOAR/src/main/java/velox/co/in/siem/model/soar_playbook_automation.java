package velox.co.in.siem.model;

import java.io.Serializable;
import java.util.Date;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "playbook_automation")
public class soar_playbook_automation implements Serializable {
	/**
	 * 
	 */
	private static final long serialVersionUID = 4356955233628980062L;

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "SR_NO")
	private int sr_no;

	@Column(name = "version")
	private int version;

	@Column(name = "definitionid")
	private String definitionid;

	@Column(name = "fromServerVersion")
	private String fromServerVersion;

	@Column(name = "inputs", columnDefinition = "TEXT")
	private String inputs;

	@Column(name = "itemVersion")
	private String itemVersion;

	@Column(name = "outputs", columnDefinition = "TEXT")
	private String outputs;

	@Column(name = "packID")
	private String packID;

	@Column(name = "packName")
	private String packName;

	@Column(name = "playbook_description", columnDefinition = "TEXT")
	private String playbook_description;

	@Column(name = "playbook_name")
	private String playbook_name;

	@Column(name = "starttaskid")
	private String starttaskid;

	@Column(name = "system")
	private String system;

	@Column(name = "tasks", columnDefinition = "LONGTEXT")
	private Date tasks;

	@Column(name = "toServerVersion")
	private String toServerVersion;

	@Column(name = "vcShouldKeepItemLegacyProdMachine")
	private String vcShouldKeepItemLegacyProdMachine;

	@Column(name = "view_system", columnDefinition = "TEXT")
	private String view_system;

	@Column(name = "rulestatus")
	private String rulestatus;

	public int getSr_no() {
		return sr_no;
	}

	public void setSr_no(int sr_no) {
		this.sr_no = sr_no;
	}

	public int getVersion() {
		return version;
	}

	public void setVersion(int version) {
		this.version = version;
	}

	public String getDefinitionid() {
		return definitionid;
	}

	public void setDefinitionid(String definitionid) {
		this.definitionid = definitionid;
	}

	public String getFromServerVersion() {
		return fromServerVersion;
	}

	public void setFromServerVersion(String fromServerVersion) {
		this.fromServerVersion = fromServerVersion;
	}

	public String getInputs() {
		return inputs;
	}

	public void setInputs(String inputs) {
		this.inputs = inputs;
	}

	public String getItemVersion() {
		return itemVersion;
	}

	public void setItemVersion(String itemVersion) {
		this.itemVersion = itemVersion;
	}

	public String getOutputs() {
		return outputs;
	}

	public void setOutputs(String outputs) {
		this.outputs = outputs;
	}

	public String getPackID() {
		return packID;
	}

	public void setPackID(String packID) {
		this.packID = packID;
	}

	public String getPackName() {
		return packName;
	}

	public void setPackName(String packName) {
		this.packName = packName;
	}

	public String getPlaybook_description() {
		return playbook_description;
	}

	public void setPlaybook_description(String playbook_description) {
		this.playbook_description = playbook_description;
	}

	public String getPlaybook_name() {
		return playbook_name;
	}

	public void setPlaybook_name(String playbook_name) {
		this.playbook_name = playbook_name;
	}

	public String getStarttaskid() {
		return starttaskid;
	}

	public void setStarttaskid(String starttaskid) {
		this.starttaskid = starttaskid;
	}

	public String getSystem() {
		return system;
	}

	public void setSystem(String system) {
		this.system = system;
	}

	public Date getTasks() {
		return tasks;
	}

	public void setTasks(Date tasks) {
		this.tasks = tasks;
	}

	public String getToServerVersion() {
		return toServerVersion;
	}

	public void setToServerVersion(String toServerVersion) {
		this.toServerVersion = toServerVersion;
	}

	public String getVcShouldKeepItemLegacyProdMachine() {
		return vcShouldKeepItemLegacyProdMachine;
	}

	public void setVcShouldKeepItemLegacyProdMachine(String vcShouldKeepItemLegacyProdMachine) {
		this.vcShouldKeepItemLegacyProdMachine = vcShouldKeepItemLegacyProdMachine;
	}

	public String getView_system() {
		return view_system;
	}

	public void setView_system(String view_system) {
		this.view_system = view_system;
	}

	public static long getSerialversionuid() {
		return serialVersionUID;
	}

	public String getRulestatus() {
		return rulestatus;
	}

	public void setRulestatus(String rulestatus) {
		this.rulestatus = rulestatus;
	}

	@Override
	public String toString() {
		return "soar_playbook_automation [sr_no=" + sr_no + ", version=" + version + ", definitionid=" + definitionid
				+ ", fromServerVersion=" + fromServerVersion + ", inputs=" + inputs + ", itemVersion=" + itemVersion
				+ ", outputs=" + outputs + ", packID=" + packID + ", packName=" + packName + ", playbook_description="
				+ playbook_description + ", playbook_name=" + playbook_name + ", starttaskid=" + starttaskid
				+ ", system=" + system + ", tasks=" + tasks + ", toServerVersion=" + toServerVersion
				+ ", vcShouldKeepItemLegacyProdMachine=" + vcShouldKeepItemLegacyProdMachine + ", view_system="
				+ view_system + ", rulestatus=" + rulestatus + "]";
	}

}
