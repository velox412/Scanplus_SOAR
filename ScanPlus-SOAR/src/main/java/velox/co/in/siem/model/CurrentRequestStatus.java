package velox.co.in.siem.model;

import java.io.Serializable;
import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "CurrentRequestStatus")
public class CurrentRequestStatus implements Serializable {

	private static final long serialVersionUID = -6062521300662795038L;
	@Id
	private int SR_NO;
	private String IPADDRESS;
	private int REQUEST_COUNT;
	private String REQUEST_TYPE;
	private String TYPE_RULES;
	private String ACTION;
	private String INDEX_ID;
	private String STATUS;
	private String DATE;
	private String CLOSURE_TIME;
	private String RESPONSE_TIME;
	private String SEVERITY;
	private String SUSPICIOUS;
	private String PASSWORD;
	@Column(columnDefinition = "TEXT")
	private String REQUESTJSON;
	private String REQUESTID;
	private String ACTIONTYPE;
	private String PLAYBOOKNAME;
	private String ACTION_TAKEN_BY;

	public int getSR_NO() {
		return SR_NO;
	}

	public void setSR_NO(int sR_NO) {
		SR_NO = sR_NO;
	}

	public String getIPADDRESS() {
		return IPADDRESS;
	}

	public void setIPADDRESS(String iPADDRESS) {
		IPADDRESS = iPADDRESS;
	}

	public int getREQUEST_COUNT() {
		return REQUEST_COUNT;
	}

	public void setREQUEST_COUNT(int rEQUEST_COUNT) {
		REQUEST_COUNT = rEQUEST_COUNT;
	}

	public String getREQUEST_TYPE() {
		return REQUEST_TYPE;
	}

	public void setREQUEST_TYPE(String rEQUEST_TYPE) {
		REQUEST_TYPE = rEQUEST_TYPE;
	}

	public String getSTATUS() {
		return STATUS;
	}

	public void setSTATUS(String sTATUS) {
		STATUS = sTATUS;
	}

	public String getDATE() {
		return DATE;
	}

	public void setDATE(String dATE) {
		DATE = dATE;
	}

	public String getREQUESTJSON() {
		return REQUESTJSON;
	}

	public void setREQUESTJSON(String reuestJson) {
		REQUESTJSON = reuestJson;
	}

	public String getREQUESTID() {
		return REQUESTID;
	}

	public void setREQUESTID(String rEQUESTID) {
		REQUESTID = rEQUESTID;
	}

	public String getTYPE_RULES() {
		return TYPE_RULES;
	}

	public void setTYPE_RULES(String tYPE_RULES) {
		TYPE_RULES = tYPE_RULES;
	}

	public String getACTION() {
		return ACTION;
	}

	public void setACTION(String aCTION) {
		ACTION = aCTION;
	}

	public String getINDEX_ID() {
		return INDEX_ID;
	}

	public void setINDEX_ID(String iNDEX_ID) {
		INDEX_ID = iNDEX_ID;
	}

	public static long getSerialversionuid() {
		return serialVersionUID;
	}

	public String getSUSPICIOUS() {
		return SUSPICIOUS;
	}

	public void setSUSPICIOUS(String sUSPICIOUS) {
		SUSPICIOUS = sUSPICIOUS;
	}

	public String getPASSWORD() {
		return PASSWORD;
	}

	public void setPASSWORD(String pASSWORD) {
		PASSWORD = pASSWORD;
	}

	public String getACTIONTYPE() {
		return ACTIONTYPE;
	}

	public void setACTIONTYPE(String aCTIONTYPE) {
		ACTIONTYPE = aCTIONTYPE;
	}

	public String getCLOSURE_TIME() {
		return CLOSURE_TIME;
	}

	public void setCLOSURE_TIME(String cLOSURE_TIME) {
		CLOSURE_TIME = cLOSURE_TIME;
	}

	public String getRESPONSE_TIME() {
		return RESPONSE_TIME;
	}

	public void setRESPONSE_TIME(String rESPONSE_TIME) {
		RESPONSE_TIME = rESPONSE_TIME;
	}

	public String getSEVERITY() {
		return SEVERITY;
	}

	public void setSEVERITY(String sEVERITY) {
		SEVERITY = sEVERITY;
	}

	public String getPLAYBOOKNAME() {
		return PLAYBOOKNAME;
	}

	public void setPLAYBOOKNAME(String pLAYBOOKNAME) {
		PLAYBOOKNAME = pLAYBOOKNAME;
	}

	public CurrentRequestStatus() {
		// TODO Auto-generated constructor stub
	}

	public String getACTION_TAKEN_BY() {
		return ACTION_TAKEN_BY;
	}

	public void setACTION_TAKEN_BY(String aCTION_TAKEN_BY) {
		ACTION_TAKEN_BY = aCTION_TAKEN_BY;
	}

	@Override
	public String toString() {
		return "CurrentRequestStatus [SR_NO=" + SR_NO + ", IPADDRESS=" + IPADDRESS + ", REQUEST_COUNT=" + REQUEST_COUNT
				+ ", REQUEST_TYPE=" + REQUEST_TYPE + ", TYPE_RULES=" + TYPE_RULES + ", ACTION=" + ACTION + ", INDEX_ID="
				+ INDEX_ID + ", STATUS=" + STATUS + ", DATE=" + DATE + ", CLOSURE_TIME=" + CLOSURE_TIME
				+ ", RESPONSE_TIME=" + RESPONSE_TIME + ", SEVERITY=" + SEVERITY + ", SUSPICIOUS=" + SUSPICIOUS
				+ ", PASSWORD=" + PASSWORD + ", REQUESTJSON=" + REQUESTJSON + ", REQUESTID=" + REQUESTID
				+ ", ACTIONTYPE=" + ACTIONTYPE + ", PLAYBOOKNAME=" + PLAYBOOKNAME + ", ACTION_TAKEN_BY="
				+ ACTION_TAKEN_BY + "]";
	}

	public CurrentRequestStatus(int sR_NO, String iPADDRESS, int rEQUEST_COUNT, String rEQUEST_TYPE, String tYPE_RULES,
			String aCTION, String iNDEX_ID, String sTATUS, String dATE, String cLOSURE_TIME, String rESPONSE_TIME,
			String sEVERITY, String sUSPICIOUS, String pASSWORD, String rEQUESTJSON, String rEQUESTID,
			String aCTIONTYPE, String pLAYBOOKNAME, String aCTION_TAKEN_BY) {
		super();
		
		SR_NO = sR_NO;
		IPADDRESS = iPADDRESS;
		REQUEST_COUNT = rEQUEST_COUNT;
		REQUEST_TYPE = rEQUEST_TYPE;
		TYPE_RULES = tYPE_RULES;
		ACTION = aCTION;
		INDEX_ID = iNDEX_ID;
		STATUS = sTATUS;
		DATE = dATE;
		CLOSURE_TIME = cLOSURE_TIME;
		RESPONSE_TIME = rESPONSE_TIME;
		SEVERITY = sEVERITY;
		SUSPICIOUS = sUSPICIOUS;
		PASSWORD = pASSWORD;
		REQUESTJSON = rEQUESTJSON;
		REQUESTID = rEQUESTID;
		ACTIONTYPE = aCTIONTYPE;
		PLAYBOOKNAME = pLAYBOOKNAME;
		ACTION_TAKEN_BY = aCTION_TAKEN_BY;
	}
}
