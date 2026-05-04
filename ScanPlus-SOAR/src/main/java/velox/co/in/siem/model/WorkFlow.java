package velox.co.in.siem.model;

import java.io.Serializable;
import java.util.Arrays;
import java.util.Date;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Lob;
import javax.persistence.Table;



@Entity
@Table(name = "WorkFlow")
public class WorkFlow implements Serializable{
	
	private static final long serialVersionUID = 1L;


		@Id @GeneratedValue(strategy=GenerationType.IDENTITY)
	    private Integer SR_NO;
	 
	   
	    @Column(name="Name")
	    private String name;
	     
	    @Column(name="Work_Flow")
	    private String workflow;
	         
	    
	    @Column(name="Type")
	    private String type;
	 
	   
	    @Column(name="Created_By")
	    private String created_by;
	    
	    @Column(name="Last_Updated")
	    private Date last_updated;
	    
	    @Lob
	    private byte[] data;
	    
	   

		public WorkFlow() {
			super();
			
		}
		
		public WorkFlow(String name, String workflow, String type, String created_by, Date last_updated, byte[] data) {
			super();
			this.name = name;
			this.workflow = workflow;
			this.type = type;
			this.created_by = created_by;
			this.last_updated = last_updated;
			this.data = data;
		}


		public Integer getSR_NO() {
			return SR_NO;
		}

		public void setSR_NO(Integer sR_NO) {
			SR_NO = sR_NO;
		}

		public String getName() {
			return name;
		}

		public void setName(String name) {
			this.name = name;
		}

		public String getWorkflow() {
			return workflow;
		}

		public void setWorkflow(String workflow) {
			this.workflow = workflow;
		}

		public String getType() {
			return type;
		}

		public void setType(String type) {
			this.type = type;
		}

		public String getCreated_by() {
			return created_by;
		}

		public void setCreated_by(String created_by) {
			this.created_by = created_by;
		}

		public Date getLast_updated() {
			return last_updated;
		}

		public void setLast_updated(Date last_updated) {
			this.last_updated = last_updated;
		}

		public byte[] getData() {
			return data;
		}

		public void setData(byte[] data) {
			this.data = data;
		}

		@Override
		public String toString() {
			return "WorkFlow [SR_NO=" + SR_NO + ", name=" + name + ", workflow=" + workflow + ", type=" + type
					+ ", created_by=" + created_by + ", last_updated=" + last_updated + ", data="
					+ Arrays.toString(data) + "]";
		}
	    
	    
	    
	    
	 

}
