package velox.co.in.siem.model;

import java.util.ArrayList;
import java.util.List;

import javax.persistence.CascadeType;
import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.FetchType;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.JoinColumn;
import javax.persistence.ManyToOne;
import javax.persistence.OneToMany;
import javax.persistence.OneToOne;
import javax.persistence.Table;

@Entity
@Table(name = "Drawflow")
public class Drawflow {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private long id;

	private String name;

	@OneToMany(mappedBy = "drawflow", cascade = CascadeType.ALL)
	private List<DrawflowNode> nodes = new ArrayList<>();

//    @ManyToOne
//    @JoinColumn(name = "PlaybookId")
//    private CreatePlaybookWorkFlow createPlaybookWorkFlow;

	@OneToOne(mappedBy = "drawflow", fetch = FetchType.LAZY)
	private DrawflowHtml drawflowhtml;

	@Column(name = "PlaybookData", columnDefinition = "TEXT")
	private String PlaybookData;

	public DrawflowHtml getDrawflowhtml() {
		return drawflowhtml;
	}

	public void setDrawflowhtml(DrawflowHtml drawflowhtml) {
		this.drawflowhtml = drawflowhtml;
	}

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

	public List<DrawflowNode> getNodes() {
		return nodes;
	}

	public void setNodes(List<DrawflowNode> nodes) {
		this.nodes = nodes;
	}

	public String getPlaybookData() {
		return PlaybookData;
	}

	public void setPlaybookData(String playbookData) {
		PlaybookData = playbookData;
	}

	public Drawflow() {
		super();
		// TODO Auto-generated constructor stub
	}

}
