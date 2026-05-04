package velox.co.in.siem.model;

import java.io.Serializable;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "allEvent_search_query_save")
public class allEvent_search_query_save implements Serializable  {
	
	
	private static final long serialVersionUID = -6994620378281147497L;

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "SR_NO", updatable = false, nullable = false)
	private int SR_NO;

	@Column(name = "query")
	private String query;
	
	@Column(name = "Time")
	private String Time;
	
	@Column(name = "Date")
	private String Date;
	
	@Column(name = "User")
	private String User;
	
	@Column(name = "Count")
	private int Count;

	public int getSR_NO() {
		return SR_NO;
	}

	public void setSR_NO(int sR_NO) {
		SR_NO = sR_NO;
	}

	public String getQuery() {
		return query;
	}

	public void setQuery(String query) {
		this.query = query;
	}

	public String getTime() {
		return Time;
	}

	public void setTime(String time) {
		Time = time;
	}

	public String getDate() {
		return Date;
	}

	public void setDate(String date) {
		Date = date;
	}

	public static long getSerialversionuid() {
		return serialVersionUID;
	}
	
	

	public String getUser() {
		return User;
	}

	public void setUser(String user) {
		User = user;
	}

	public int getCount() {
		return Count;
	}

	public void setCount(int count) {
		Count = count;
	}

	@Override
	public String toString() {
		return "allEvent_search_query_save [SR_NO=" + SR_NO + ", query=" + query + ", Time=" + Time + ", Date=" + Date
				+ ", User=" + User + ", Count=" + Count + "]";
	}
	
	

}
