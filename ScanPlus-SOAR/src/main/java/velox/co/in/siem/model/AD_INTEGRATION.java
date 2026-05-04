package velox.co.in.siem.model;



import java.io.Serializable;
import java.sql.Timestamp;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "AD_INTEGRATION")
public class AD_INTEGRATION implements Serializable {

    private static final long serialVersionUID = 4L;

    @Id
    @Column(name = "SR_NO")
    private int SR_NO;

//    @Column(name = "CONFIG_NAME", length = 500, nullable = false)
//    private String CONFIG_NAME;

    @Column(name = "DOMAIN_NAME", length = 500, nullable = false)
    private String DOMAIN_NAME;

    @Column(name = "USERNAME", length = 500, nullable = false)
    private String USERNAME;

    @Column(name = "PASSWORD", length = 500, nullable = false)
    private String PASSWORD;

//    @Column(name = "DOMAIN_USERNAME", length = 500)
//    private String DOMAIN_USERNAME;

    @Column(name = "HOST", length = 500, nullable = false)
    private String HOST;

    @Column(name = "PORT")
    private String PORT = "389";

//    @Column(name = "BASE_DN", length = 1000)
//    private String BASE_DN;
//
//    @Column(name = "OU_SCOPE", length = 1000)
//    private String OU_SCOPE;
//
//    @Column(name = "GROUP_FILTER", length = 1000)
//    private String GROUP_FILTER;
//
//    @Column(name = "SYNC_INTERVAL")
//    private String SYNC_INTERVAL;
//
//    @Column(name = "LAST_SYNC_TIME")
//    private Timestamp LAST_SYNC_TIME;
//
//    @Column(name = "STATUS", length = 50)
//    private String STATUS = "ACTIVE";

//    @Column(name = "CREATED_AT")
//    private Timestamp CREATED_AT;

//    @Column(name = "UPDATED_AT")
//    private Timestamp UPDATED_AT;

    // Getters & Setters
    public int getSR_NO() { return SR_NO; }
    public void setSR_NO(int SR_NO) { this.SR_NO = SR_NO; }

//    public String getCONFIG_NAME() { return CONFIG_NAME; }
//    public void setCONFIG_NAME(String CONFIG_NAME) { this.CONFIG_NAME = CONFIG_NAME; }

    public String getDOMAIN_NAME() { return DOMAIN_NAME; }
    public void setDOMAIN_NAME(String DOMAIN_NAME) { this.DOMAIN_NAME = DOMAIN_NAME; }

    public String getUSERNAME() { return USERNAME; }
    public void setUSERNAME(String USERNAME) { this.USERNAME = USERNAME; }

    public String getPASSWORD() { return PASSWORD; }
    public void setPASSWORD(String PASSWORD) { this.PASSWORD = PASSWORD; }

//    public String getDOMAIN_USERNAME() { return DOMAIN_USERNAME; }
//    public void setDOMAIN_USERNAME(String DOMAIN_USERNAME) { this.DOMAIN_USERNAME = DOMAIN_USERNAME; }

    public String getHOST() { return HOST; }
    public void setHOST(String HOST) { this.HOST = HOST; }

    public String getPORT() { return PORT; }
    public void setPORT(String PORT) { this.PORT = PORT; }
	@Override
	public String toString() {
		return "AD_INTEGRATION [SR_NO=" + SR_NO + ", DOMAIN_NAME=" + DOMAIN_NAME + ", USERNAME=" + USERNAME
				+ ", PASSWORD=" + PASSWORD + ", HOST=" + HOST + ", PORT=" + PORT + "]";
	}

//    public String getBASE_DN() { return BASE_DN; }
//    public void setBASE_DN(String BASE_DN) { this.BASE_DN = BASE_DN; }
//
//    public String getOU_SCOPE() { return OU_SCOPE; }
//    public void setOU_SCOPE(String OU_SCOPE) { this.OU_SCOPE = OU_SCOPE; }
//
//    public String getGROUP_FILTER() { return GROUP_FILTER; }
//    public void setGROUP_FILTER(String GROUP_FILTER) { this.GROUP_FILTER = GROUP_FILTER; }
//
//    public String getSYNC_INTERVAL() { return SYNC_INTERVAL; }
//    public void setSYNC_INTERVAL(String SYNC_INTERVAL) { this.SYNC_INTERVAL = SYNC_INTERVAL; }
//
//    public Timestamp getLAST_SYNC_TIME() { return LAST_SYNC_TIME; }
//    public void setLAST_SYNC_TIME(Timestamp LAST_SYNC_TIME) { this.LAST_SYNC_TIME = LAST_SYNC_TIME; }
//
//    public String getSTATUS() { return STATUS; }
//    public void setSTATUS(String STATUS) { this.STATUS = STATUS; }
//
//    public Timestamp getCREATED_AT() { return CREATED_AT; }
//    public void setCREATED_AT(Timestamp CREATED_AT) { this.CREATED_AT = CREATED_AT; }
//
//    public Timestamp getUPDATED_AT() { return UPDATED_AT; }
//    public void setUPDATED_AT(Timestamp UPDATED_AT) { this.UPDATED_AT = UPDATED_AT; }

//    @Override
//    public String toString() {
//        return "AD_INTEGRATION{" +
//                "SR_NO=" + SR_NO +
//                ", CONFIG_NAME='" + CONFIG_NAME + '\'' +
//                ", DOMAIN_NAME='" + DOMAIN_NAME + '\'' +
//                ", USERNAME='" + USERNAME + '\'' +
//                ", PASSWORD='" + PASSWORD + '\'' +
//                ", DOMAIN_USERNAME='" + DOMAIN_USERNAME + '\'' +
//                ", HOST='" + HOST + '\'' +
//                ", PORT='" + PORT + '\'' +
//                ", BASE_DN='" + BASE_DN + '\'' +
//                ", OU_SCOPE='" + OU_SCOPE + '\'' +
//                ", GROUP_FILTER='" + GROUP_FILTER + '\'' +
//                ", SYNC_INTERVAL='" + SYNC_INTERVAL + '\'' +
//                ", LAST_SYNC_TIME=" + LAST_SYNC_TIME +
//                ", STATUS='" + STATUS + '\'' +
//                ", CREATED_AT=" + CREATED_AT +
//                ", UPDATED_AT=" + UPDATED_AT +
//                '}';
//    }
    
    
    
}
