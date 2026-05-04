package ElasticSearch;

public class Conditions {
	private String filtertype;
	private String Operator;
	private String value;

	public String getFiltertype() {
		return filtertype;
	}

	public void setFiltertype(String filtertype) {
		this.filtertype = filtertype;
	}

	public String getOperator() {
		return Operator;
	}

	public void setOperator(String operator) {
		Operator = operator;
	}

	public String getValue() {
		return value;
	}

	public void setValue(String value) {
		this.value = value;
	}

	@Override
	public String toString() {
		return "Conditions [filtertype=" + filtertype + ", Operator=" + Operator + ", value=" + value + "]";
	}

}
