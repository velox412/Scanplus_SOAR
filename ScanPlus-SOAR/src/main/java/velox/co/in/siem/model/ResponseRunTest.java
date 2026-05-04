package velox.co.in.siem.model;

import java.util.ArrayList;
import java.util.List;

public class ResponseRunTest {
	
	private String playbookName;
    private List<PlaybookStep> steps = new ArrayList<>();
	public String getPlaybookName() {
		return playbookName;
	}
	public void setPlaybookName(String playbookName) {
		this.playbookName = playbookName;
	}
	public List<PlaybookStep> getSteps() {
		return steps;
	}
	public void setSteps(List<PlaybookStep> steps) {
		this.steps = steps;
	}
	@Override
	public String toString() {
		return "ResponseRunTest [playbookName=" + playbookName + ", steps=" + steps + "]";
	}
    
    
    

}
