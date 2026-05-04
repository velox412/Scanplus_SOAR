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
@Table(name="playbookdata")
public class PlaybookData implements Serializable  {
	
	private static final long serialVersionUID = -6994620378281147497L;

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "SR_NO")
	private int sr_no;

	@Column(name = "category")
	private String category;

	@Column(name = "description",columnDefinition="TEXT")
	private String description;
	
	@Column(name = "file_name")
	private String file_name;
	
	@Column(name = "file_path")
	private String file_path;
	
	@Column(name = "action")
	private String action;
	
	@Column(name = "type")
	private String type;
	
	@Column(name = "activation")
	private String activation;
	
	@Column(name = "status")
	private String status;
	
	@Column(name = "instance")
	private String instance;
	
	@Column(name = "action_count")
	private String action_count;
	
	@Column(name = "execute_time")
	private String execute_time;
	
	@Column(name = "start_time")
	private Date start_time;
	
	@Column(name = "rulestatus")
	private String rulestatus; 
	
	@Override
	public String toString() {
		return "PlaybookData [sr_no=" + sr_no + ", category=" + category + ", description=" + description
				+ ", file_name=" + file_name + ", file_path=" + file_path + ", action=" + action + ", type=" + type
				+ ", activation=" + activation + ", status=" + status + ", instance=" + instance + ", action_count="
				+ action_count + ", execute_time=" + execute_time + ", start_time=" + start_time + ", rulestatus="
				+ rulestatus + "]";
	}

	public String getRulestatus() {
		return rulestatus;
	}

	public void setRulestatus(String rulestatus) {
		this.rulestatus = rulestatus;
	}

	public int getSr_no() {
		return sr_no;
	}

	public void setSr_no(int sr_no) {
		this.sr_no = sr_no;
	}

	public String getCategory() {
		return category;
	}

	public void setCategory(String category) {
		this.category = category;
	}

	public String getDescription() {
		return description;
	}

	public void setDescription(String description) {
		this.description = description;
	}

	public String getFile_name() {
		return file_name;
	}

	public void setFile_name(String file_name) {
		this.file_name = file_name;
	}

	public String getFile_path() {
		return file_path;
	}

	public void setFile_path(String file_path) {
		this.file_path = file_path;
	}

	public String getAction() {
		return action;
	}

	public void setAction(String action) {
		this.action = action;
	}
	

	public String getAction_count() {
		return action_count;
	}

	public void setAction_count(String action_count) {
		this.action_count = action_count;
	}

	public String getExecute_time() {
		return execute_time;
	}

	public void setExecute_time(String execute_time) {
		this.execute_time = execute_time;
	}
	
	
	

	public String getType() {
		return type;
	}

	public void setType(String type) {
		this.type = type;
	}

	public String getActivation() {
		return activation;
	}

	public void setActivation(String activation) {
		this.activation = activation;
	}

	public String getStatus() {
		return status;
	}

	public void setStatus(String status) {
		this.status = status;
	}

	public String getInstance() {
		return instance;
	}

	public void setInstance(String instance) {
		this.instance = instance;
	}

	public Date getStart_time() {
		return start_time;
	}

	public void setStart_time(Date start_time) {
		this.start_time = start_time;
	}

	public static long getSerialversionuid() {
		return serialVersionUID;
	}

}
