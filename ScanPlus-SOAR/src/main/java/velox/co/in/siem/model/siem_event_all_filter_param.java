package velox.co.in.siem.model;

import java.io.Serializable;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "siem_event_all_filter_param")
public class siem_event_all_filter_param implements Serializable {

	/**
	 * 
	 */
	private static final long serialVersionUID = -6994620378281147497L;

	@Id
@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "SR_NO", updatable = false, nullable = false)
	private int sr_no;

	@Column(name = "TYPE")
	private String TYPE;
	@Column(name = "SUBTYPE")
	private String SUBTYPE;
	@Column(name = "QUERY_PARAM")
	private String QUERY_PARAM;
	@Column(name = "QUERY_TYPE")
	private String QUERY_TYPE;
	@Override
	public String toString() {
		return "siem_event_all_filter_param [TYPE=" + TYPE + ", SUBTYPE=" + SUBTYPE + ", QUERY_PARAM=" + QUERY_PARAM
				+ ", QUERY_TYPE=" + QUERY_TYPE + "]";
	}
	public String getTYPE() {
		return TYPE;
	}
	public void setTYPE(String tYPE) {
		TYPE = tYPE;
	}
	public String getSUBTYPE() {
		return SUBTYPE;
	}
	public void setSUBTYPE(String sUBTYPE) {
		SUBTYPE = sUBTYPE;
	}
	public String getQUERY_PARAM() {
		return QUERY_PARAM;
	}
	public void setQUERY_PARAM(String qUERY_PARAM) {
		QUERY_PARAM = qUERY_PARAM;
	}
	public String getQUERY_TYPE() {
		return QUERY_TYPE;
	}
	public void setQUERY_TYPE(String qUERY_TYPE) {
		QUERY_TYPE = qUERY_TYPE;
	}

}
