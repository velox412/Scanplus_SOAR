package velox.co.in.siem.model;

import java.util.ArrayList;
import java.util.List;

import javax.persistence.CascadeType;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.JoinColumn;
import javax.persistence.ManyToOne;
import javax.persistence.OneToMany;
import javax.persistence.OneToOne;
import javax.persistence.Table;

@Entity
@Table(name = "DrawflowNode")
public class DrawflowNode {
	
	
	@Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id;
    private String name;
    private String className;
    private boolean typenode;
    private double posX;
    private double posY;

    @OneToOne(cascade = CascadeType.ALL)
    @JoinColumn(name = "html_id", referencedColumnName = "id")
    private DrawflowHtml html;

    @OneToMany(mappedBy = "node", cascade = CascadeType.ALL)
    private List<DrawflowInput> inputs = new ArrayList<>();

    @OneToMany(mappedBy = "node", cascade = CascadeType.ALL)
    private List<DrawflowOutput> outputs = new ArrayList<>();

    @ManyToOne
    @JoinColumn(name = "drawflow_id")
    private Drawflow drawflow;
    
    
	public long getId() {
		return id;
	}

	public void setId(long id) {
		this.id = id;
	}

	public String getName() {
		return name;
	}

	public void setName(String name) {
		this.name = name;
	}

	public String getClassName() {
		return className;
	}

	public void setClassName(String className) {
		this.className = className;
	}

	public boolean isTypenode() {
		return typenode;
	}

	public void setTypenode(boolean typenode) {
		this.typenode = typenode;
	}

	public double getPosX() {
		return posX;
	}

	public void setPosX(double posX) {
		this.posX = posX;
	}

	public double getPosY() {
		return posY;
	}

	public void setPosY(double posY) {
		this.posY = posY;
	}

	public DrawflowHtml getHtml() {
		return html;
	}

	public void setHtml(DrawflowHtml html) {
		this.html = html;
	}

	public List<DrawflowInput> getInputs() {
		return inputs;
	}

	public void setInputs(List<DrawflowInput> inputs) {
		this.inputs = inputs;
	}

	public List<DrawflowOutput> getOutputs() {
		return outputs;
	}

	public void setOutputs(List<DrawflowOutput> outputs) {
		this.outputs = outputs;
	}

	public Drawflow getDrawflow() {
		return drawflow;
	}

	public void setDrawflow(Drawflow drawflow) {
		this.drawflow = drawflow;
	}

	public DrawflowNode() {
		super();
		// TODO Auto-generated constructor stub
	}
    
    
    
    

}
