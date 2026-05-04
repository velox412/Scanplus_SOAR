package velox.co.in.siem.model;

import java.io.Serializable;
import java.sql.Timestamp;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "Custom_filter_report")
public class Custom_filter_report implements Serializable{
	
	private static final long serialVersionUID = -6994620378281147497L;
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	
		@Column(name = "SR_NO", updatable = false, nullable = false)
		private int sr_no;
	
		@Column(name = "Date")
		private String Date;
		
		@Column(name = "Time",length = 4000)
		private String Time;
		
		@Column(name = "query",length = 4000)
		private String query;
		
		
		@Column(name = "Count")
		private int Count;
		
		@Column(name = "User")
		private String User;
		
		@Column(name = "Alias")
		private String Alias;
		
		
		

		public String getAlias() {
			return Alias;
		}

		public void setAlias(String alias) {
			Alias = alias;
		}

		public int getSr_no() {
			return sr_no;
		}

		public void setSr_no(int sr_no) {
			this.sr_no = sr_no;
		}

		public String getDate() {
			return Date;
		}

		public void setDate(String date) {
			Date = date;
		}

		public String getTime() {
			return Time;
		}

		public void setTime(String time) {
			Time = time;
		}

		public String getQuery() {
			return query;
		}

		public void setQuery(String query) {
			this.query = query;
		}

		public int getCount() {
			return Count;
		}

		public void setCount(int count) {
			Count = count;
		}

		public String getUser() {
			return User;
		}

		public void setUser(String user) {
			User = user;
		}

		public static long getSerialversionuid() {
			return serialVersionUID;
		}

		@Override
		public String toString() {
			return "Custom_filter_report [sr_no=" + sr_no + ", Date=" + Date + ", Time=" + Time + ", query=" + query
					+ ", Count=" + Count + ", User=" + User + ", Alias=" + Alias + "]";
		}

		
		
		
		

}
