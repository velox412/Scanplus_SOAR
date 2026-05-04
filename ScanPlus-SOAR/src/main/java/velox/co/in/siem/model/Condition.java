package velox.co.in.siem.model;

public class Condition {
	
	private String expectedResult;
    private String onSuccess;
    private String onFailure;
	public String getExpectedResult() {
		return expectedResult;
	}
	public void setExpectedResult(String expectedResult) {
		this.expectedResult = expectedResult;
	}
	public String getOnSuccess() {
		return onSuccess;
	}
	public void setOnSuccess(String onSuccess) {
		this.onSuccess = onSuccess;
	}
	public String getOnFailure() {
		return onFailure;
	}
	public void setOnFailure(String onFailure) {
		this.onFailure = onFailure;
	}
	@Override
	public String toString() {
		return "Condition [expectedResult=" + expectedResult + ", onSuccess=" + onSuccess + ", onFailure=" + onFailure
				+ "]";
	}
    
    
    

}
