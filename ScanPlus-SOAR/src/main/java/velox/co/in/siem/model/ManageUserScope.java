package velox.co.in.siem.model;

import java.io.Serializable;
import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;
import org.hibernate.validator.constraints.Length;

@Entity
@Table(name = "soar_manage_user_scope")
public class ManageUserScope implements Serializable {

	private static final long serialVersionUID = -8419019043106024683L;

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "SR_NO")
	private int sr_no;

	@Column(name = "USERNAME")
	private String username;

	@Column(name = "ADMIN", length = 5000)
	@Length(max = 8000)
	private String admin;

	@Column(name = "DASHBOARD", length = 5000)
	@Length(max = 8000)
	private String dashboard;

	public int getSr_no() {
		return sr_no;
	}

	public void setSr_no(int sr_no) {
		this.sr_no = sr_no;
	}

	public String getUsername() {
		return username;
	}

	public void setUsername(String username) {
		this.username = username;
	}

	public String getAdmin() {
		return admin;
	}

	public void setAdmin(String admin) {
		this.admin = admin;
	}

	public String getDashboard() {
		return dashboard;
	}

	public void setDashboard(String dashboard) {
		this.dashboard = dashboard;
	}

	@Override
	public String toString() {
		return "ManageUserScope [sr_no=" + sr_no + ", username=" + username + ", admin=" + admin + ", dashboard="
				+ dashboard + "]";
	}

}
