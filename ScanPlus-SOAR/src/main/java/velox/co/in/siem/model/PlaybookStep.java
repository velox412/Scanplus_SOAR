package velox.co.in.siem.model;


public class PlaybookStep {

	private String stepName;
    private String result;
    private String nextStep;
	public String getStepName() {
		return stepName;
	}
	public void setStepName(String stepName) {
		this.stepName = stepName;
	}
	public String getResult() {
		return result;
	}
	public void setResult(String result) {
		this.result = result;
	}
	public String getNextStep() {
		return nextStep;
	}
	public void setNextStep(String nextStep) {
		this.nextStep = nextStep;
	}
	@Override
	public String toString() {
		return "PlaybookStep [stepName=" + stepName + ", result=" + result + ", nextStep=" + nextStep + "]";
	}
	public PlaybookStep(String stepName, String result, String nextStep) {
		super();
		this.stepName = stepName;
		this.result = result;
		this.nextStep = nextStep;
	}
	
    
    
    
}
