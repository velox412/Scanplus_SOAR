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
@Table(name="xsoar_playbooks")
public class soar_playbooks_rules implements Serializable{
	
	
	
	private static final long serialVersionUID = -8686551403633930699L;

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
	
	@Column(name = "inputs" ,columnDefinition="TEXT")
	private String inputs;
	
	@Column(name = "itemVersion")
	private String itemVersion;
	
	@Column(name = "outputs" ,columnDefinition="TEXT")
	private String outputs;
	
	@Column(name = "packID")
	private String packID;
	
	@Column(name = "packName")
	private String packName;
	
	@Column(name = "playbook_description" ,columnDefinition="TEXT")
	private String playbook_description;
	
	@Column(name = "playbook_name")
	private String playbook_name;
	
	@Column(name = "starttaskid")
	private String starttaskid;
	
	@Column(name = "system")
	private String system;
	
	@Column(name = "tasks" ,columnDefinition="LONGTEXT")
	private Date tasks;
	
	@Column(name = "toServerVersion")
	private String toServerVersion;
	
	@Column(name = "vcShouldKeepItemLegacyProdMachine")
	private String vcShouldKeepItemLegacyProdMachine; 
	
	@Column(name = "view_system" ,columnDefinition="TEXT")
	private String view_system; 

}
