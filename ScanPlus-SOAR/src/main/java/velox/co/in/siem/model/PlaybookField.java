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
@Table(name="PlaybookField")
public class PlaybookField implements Serializable{

	private static final long serialVersionUID = -5815738254702486719L;
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "PlaybookFieldId")
	private int PlaybookFieldId;
	
	@Column(name = "Fields")
	private String Fields;
	
	
//	@ManyToOne
//    @JoinColumn(name="PlaybookId")
//	private CreatePlaybookWorkFlow createPlaybookWorkFlow;


	public int getPlaybookFieldId() {
		return PlaybookFieldId;
	}


	public void setPlaybookFieldId(int playbookFieldId) {
		PlaybookFieldId = playbookFieldId;
	}


	public String getFields() {
		return Fields;
	}


	public void setFields(String fields) {
		Fields = fields;
	}


	





	public static long getSerialversionuid() {
		return serialVersionUID;
	}


	
	
	
	

}
