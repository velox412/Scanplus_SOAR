package ElasticSearch;

import java.util.ArrayList;
import java.util.List;

public class QueryFilters {

	private String date;
	private String time;
	private List<Conditions> fieldFilters;



	public String getDate() {
		return date;
	}

	public void setDate(String date) {
		this.date = date;
	}

	public String getTime() {
		return time;
	}

	public void setTime(String time) {
		this.time = time;
	}

	public List<Conditions> getFieldFilters() {
		return fieldFilters;
	}

	public void setFieldFilters(List<Conditions> listofconditions) {
		this.fieldFilters = listofconditions;
	}
	@Override
	public String toString() {
		return "Filters [date=" + date + ", time=" + time + ", fieldFilters=" + fieldFilters + "]";
	}
}
