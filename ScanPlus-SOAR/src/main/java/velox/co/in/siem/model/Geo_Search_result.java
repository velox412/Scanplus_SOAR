package velox.co.in.siem.model;

import java.io.Serializable;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "Geo_Search_result")
public class Geo_Search_result implements Serializable{
	
	
	
	private static final long serialVersionUID = -6994620378281147497L;
	
	@Id
	@Column
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private int sr_no;
	
	@Column(name = "search_result")
	private String search_result;
	
	@Column(name = "Username")
	private String Username;
	
	@Column(name = "Alias")
	private String Alias;

	public int getSr_no() {
		return sr_no;
	}

	public void setSr_no(int sr_no) {
		this.sr_no = sr_no;
	}

	public String getSearch_result() {
		return search_result;
	}

	public void setSearch_result(String search_result) {
		this.search_result = search_result;
	}

	public String getUsername() {
		return Username;
	}

	public void setUsername(String username) {
		Username = username;
	}

	public String getAlias() {
		return Alias;
	}

	public void setAlias(String alias) {
		Alias = alias;
	}

	@Override
	public String toString() {
		return "Geo_Search_result [sr_no=" + sr_no + ", search_result=" + search_result + ", Username=" + Username
				+ ", Alias=" + Alias + "]";
	}
	
}
