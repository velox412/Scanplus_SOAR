package velox.co.in.siem.model;

import javax.persistence.*;

import org.json.JSONObject;


@Entity
@Table(name = "threat_data")
public class ThreatData {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;
    
    @Column(unique = true, nullable = false)
    private String ioc;

    @Column(name = "threat_type")
    private String threatType;

    @Column(name = "threat_type_desc", columnDefinition = "TEXT")
    private String threatTypeDesc;

    @Column(name = "ioc_type")
    private String iocType;

    @Column(name = "ioc_type_desc", columnDefinition = "TEXT")
    private String iocTypeDesc;

    @Column(name = "malware")
    private String malware;

    @Column(name = "malware_printable")
    private String malwarePrintable;

    @Column(name = "confidence_level")
    private int confidenceLevel;

    @Column(name = "first_seen")
    private String firstSeen;

    @Column(name = "last_seen")
    private String lastSeen;

    @Column(name = "reference", columnDefinition = "TEXT")
    private String reference;

    @Column(name = "reporter")
    private String reporter;

    @Column(name = "tags", columnDefinition = "TEXT")
    private String tags;

    // Getters and Setters
    public int getId() { return id; }
    public void setId(int id) { this.id = id; }
    
    public String getIoc() { return ioc; }
    public void setIoc(String ioc) { this.ioc = ioc; }
    
    public String getThreatType() { return threatType; }
    public void setThreatType(String threatType) { this.threatType = threatType; }
    
    public String getThreatTypeDesc() { return threatTypeDesc; }
    public void setThreatTypeDesc(String threatTypeDesc) { this.threatTypeDesc = threatTypeDesc; }
    
    public String getIocType() { return iocType; }
    public void setIocType(String iocType) { this.iocType = iocType; }
    
    public String getIocTypeDesc() { return iocTypeDesc; }
    public void setIocTypeDesc(String iocTypeDesc) { this.iocTypeDesc = iocTypeDesc; }
    
    public String getMalware() { return malware; }
    public void setMalware(String malware) { this.malware = malware; }
    
    public String getMalwarePrintable() { return malwarePrintable; }
    public void setMalwarePrintable(String malwarePrintable) { this.malwarePrintable = malwarePrintable; }
    
    public int getConfidenceLevel() { return confidenceLevel; }
    public void setConfidenceLevel(int confidenceLevel) { this.confidenceLevel = confidenceLevel; }
    
    public String getFirstSeen() { return firstSeen; }
    public void setFirstSeen(String firstSeen) { this.firstSeen = firstSeen; }
    
    public String getLastSeen() { return lastSeen; }
    public void setLastSeen(String lastSeen) { this.lastSeen = lastSeen; }
    
    public String getReference() { return reference; }
    public void setReference(String reference) { this.reference = reference; }
    
    public String getReporter() { return reporter; }
    public void setReporter(String reporter) { this.reporter = reporter; }
    
    public String getTags() { return tags; }
    public void setTags(String tags) { this.tags = tags; }
    public static ThreatData fromJson(JSONObject obj) {
        ThreatData t = new ThreatData();
        t.setIoc(obj.optString("ioc"));
        t.setThreatType(obj.optString("threatType"));
        t.setThreatTypeDesc(obj.optString("threatTypeDesc"));
        t.setIocType(obj.optString("iocType"));
        t.setIocTypeDesc(obj.optString("iocTypeDesc"));
        t.setMalware(obj.optString("malware"));
        t.setMalwarePrintable(obj.optString("malwarePrintable"));
        t.setConfidenceLevel(obj.optInt("confidence", 0));
        t.setFirstSeen(obj.optString("firstSeen"));
        t.setLastSeen(obj.optString("lastSeen"));
        t.setReference(obj.optString("reference"));
        t.setReporter(obj.optString("reporter"));
        t.setTags(obj.optString("tags"));
        return t;
    }


}