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
import javax.persistence.Table;

@Entity
@Table(name = "DrawflowInput")
public class DrawflowInput {
	
	@Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id;
    private String name;

    @OneToMany(mappedBy = "input", cascade = CascadeType.ALL)
	private List<Connection> connections = new ArrayList<>();

    @ManyToOne
    @JoinColumn(name = "node_id", nullable = false)
    private DrawflowNode node;
    
    
    
    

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

	public List<Connection> getConnections() {
		return connections;
	}

	public void setConnections(List<Connection> connections) {
		this.connections = connections;
	}

	public DrawflowNode getNode() {
		return node;
	}

	public void setNode(DrawflowNode node) {
		this.node = node;
	}

	public DrawflowInput() {
		super();
		// TODO Auto-generated constructor stub
	}

	@Override
	public String toString() {
		return "DrawflowInput [id=" + id + ", name=" + name + ", connections=" + connections + ", node=" + node + "]";
	}
    
    
	
	
	
	
    
    
    
    
	
	
	

}
