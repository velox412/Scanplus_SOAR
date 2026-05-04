package velox.co.in.siem.model;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.JoinColumn;
import javax.persistence.ManyToOne;
import javax.persistence.Table;

@Entity
@Table(name = "Connection")
public class Connection {
	
	
	@Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "id")
    private long id;
    private long node;
    private String inputOrOutput;

    @ManyToOne
    @JoinColumn(name = "input_id")
    private DrawflowInput input;

    @ManyToOne
    @JoinColumn(name = "output_id")
    private DrawflowOutput output;
    
    
    @ManyToOne
    @JoinColumn(name = "drawflow_id") // Adjust the column name if necessary
    private Drawflow drawflow;
    
    
    private String connectedType;
    
    
   
    private long connectedNode;
   

	public long getId() {
		return id;
	}

	public void setId(long id) {
		this.id = id;
	}

	public long getNode() {
		return node;
	}

	public void setNode(long node) {
		this.node = node;
	}

	public String getInputOrOutput() {
		return inputOrOutput;
	}

	public void setInputOrOutput(String inputOrOutput) {
		this.inputOrOutput = inputOrOutput;
	}

	public DrawflowInput getInput() {
		return input;
	}

	public void setInput(DrawflowInput input) {
		this.input = input;
	}

	public DrawflowOutput getOutput() {
		return output;
	}

	public void setOutput(DrawflowOutput output) {
		this.output = output;
	}

	public Connection() {
		super();
		// TODO Auto-generated constructor stub
	}

	

	

	public Drawflow getDrawflow() {
		return drawflow;
	}

	public void setDrawflow(Drawflow drawflow) {
		this.drawflow = drawflow;
	}

	public String getConnectedType() {
		return connectedType;
	}

	public void setConnectedType(String connectedType) {
		this.connectedType = connectedType;
	}

	public long getConnectedNode() {
		return connectedNode;
	}

	public void setConnectedNode(long connectedNode) {
		this.connectedNode = connectedNode;
	}

	@Override
	public String toString() {
		return "Connection [id=" + id + ", node=" + node + ", inputOrOutput=" + inputOrOutput + ", input=" + input
				+ ", output=" + output + ", drawflow=" + drawflow + ", connectedType=" + connectedType
				+ ", connectedNode=" + connectedNode + "]";
	}

	public Connection(long id, long node, String inputOrOutput, DrawflowInput input, DrawflowOutput output,
			Drawflow drawflow, String connectedType, long connectedNode) {
		super();
		this.id = id;
		this.node = node;
		this.inputOrOutput = inputOrOutput;
		this.input = input;
		this.output = output;
		this.drawflow = drawflow;
		this.connectedType = connectedType;
		this.connectedNode = connectedNode;
	}
    
	
	
	
	
    
    

}
