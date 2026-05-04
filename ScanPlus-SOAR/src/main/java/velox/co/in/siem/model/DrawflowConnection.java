package velox.co.in.siem.model;

import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.JoinColumn;
import javax.persistence.ManyToOne;
import javax.persistence.Table;

@Entity
@Table(name = "DrawflowConnection")
public class DrawflowConnection {
	
	@Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id;

//    @ManyToOne
//    @JoinColumn(name = "drawflow_input_id")
//    private DrawflowInput drawflowInput;
//
//    @ManyToOne
//    @JoinColumn(name = "drawflow_output_id")
//    private DrawflowOutput drawflowOutput;

    private String node;
    private String input;
	
    
    
    

}
