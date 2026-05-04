package velox.co.in.siem.model;

import java.io.Serializable;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "Siem_alert_card_flag")
public class Siem_alert_card_flag implements Serializable {

	private static final long serialVersionUID = -6994620378281147497L;

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "SR_NO", updatable = false, nullable = false)
	private int SR_NO;

	@Column(name = "Card_Sr_no")
	private String Card_Sr_no;
	@Column(name = "Card_flag")
	private String Card_flag;
	@Column(name = "msg")
	private String msg;
	@Column(name = "Time")
	private String Time;
	@Column(name = "Username")
	private String Username;

	public int getSR_NO() {
		return SR_NO;
	}

	public void setSR_NO(int sR_NO) {
		SR_NO = sR_NO;
	}

	public String getCard_Sr_no() {
		return Card_Sr_no;
	}

	public void setCard_Sr_no(String card_Sr_no) {
		Card_Sr_no = card_Sr_no;
	}

	public String getCard_flag() {
		return Card_flag;
	}

	public void setCard_flag(String card_flag) {
		Card_flag = card_flag;
	}

	public static long getSerialversionuid() {
		return serialVersionUID;
	}

	
	public String getMsg() {
		return msg;
	}

	public void setMsg(String msg) {
		this.msg = msg;
	}
	
	

	public String getTime() {
		return Time;
	}

	public void setTime(String time) {
		Time = time;
	}
	
	

	public String getUsername() {
		return Username;
	}

	public void setUsername(String username) {
		Username = username;
	}

	@Override
	public String toString() {
		return "Siem_alert_card_flag [SR_NO=" + SR_NO + ", Card_Sr_no=" + Card_Sr_no + ", Card_flag=" + Card_flag
				+ ", msg=" + msg + ", Time=" + Time + ", Username=" + Username + ", getSR_NO()=" + getSR_NO()
				+ ", getCard_Sr_no()=" + getCard_Sr_no() + ", getCard_flag()=" + getCard_flag() + ", getMsg()="
				+ getMsg() + ", getTime()=" + getTime() + ", getUsername()=" + getUsername() + ", getClass()="
				+ getClass() + ", hashCode()=" + hashCode() + ", toString()=" + super.toString() + "]";
	}

	


	

}
