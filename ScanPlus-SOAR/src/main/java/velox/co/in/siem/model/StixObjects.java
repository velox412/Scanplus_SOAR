package velox.co.in.siem.model;

import javax.persistence.*;
import java.sql.Timestamp;

@Entity
@Table(name = "stix_objects")
public class StixObjects {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @Column(name = "stix_id", unique = true)
    private String stixId;

    @Column(name = "stix_type")
    private String stixType;

    @Column(name = "spec_version")
    private String specVersion;

    @Column(name = "name")
    private String name;

    @Column(name = "source")
    private String source;

    @Column(name = "indicator_value")
    private String indicatorValue;

    @Column(name = "indicator_type")
    private String indicatorType;

    @Column(name = "confidence")
    private Integer confidence;

    @Column(name = "severity")
    private String severity;

    @Column(name = "tlp")
    private String tlp;

    @Column(name = "created")
    private Timestamp created;

    @Column(name = "modified")
    private Timestamp modified;

    @Lob
    @Column(name = "raw_json")
    private String rawJson;
    
    @Column(name = "feed_first_seen")
    private Timestamp feedFirstSeen;

    @Column(name = "feed_last_seen")
    private Timestamp feedLastSeen;

    

    // ================= GETTERS & SETTERS =================

    public int getId() {
        return id;
    }

    public String getStixId() {
        return stixId;
    }

    public void setStixId(String stixId) {
        this.stixId = stixId;
    }

    public String getStixType() {
        return stixType;
    }

    public void setStixType(String stixType) {
        this.stixType = stixType;
    }

    public String getSpecVersion() {
        return specVersion;
    }

    public void setSpecVersion(String specVersion) {
        this.specVersion = specVersion;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getSource() {
        return source;
    }

    public void setSource(String source) {
        this.source = source;
    }

    public String getIndicatorValue() {
        return indicatorValue;
    }

    public void setIndicatorValue(String indicatorValue) {
        this.indicatorValue = indicatorValue;
    }

    public String getIndicatorType() {
        return indicatorType;
    }

    public void setIndicatorType(String indicatorType) {
        this.indicatorType = indicatorType;
    }

    public Integer getConfidence() {
        return confidence;
    }

    public void setConfidence(Integer confidence) {
        this.confidence = confidence;
    }

    public String getSeverity() {
        return severity;
    }

    public void setSeverity(String severity) {
        this.severity = severity;
    }

    public String getTlp() {
        return tlp;
    }

    public void setTlp(String tlp) {
        this.tlp = tlp;
    }

    public Timestamp getCreated() {
        return created;
    }

    public void setCreated(Timestamp created) {
        this.created = created;
    }

    public Timestamp getModified() {
        return modified;
    }

    public void setModified(Timestamp modified) {
        this.modified = modified;
    }

    public String getRawJson() {
        return rawJson;
    }

    public void setRawJson(String rawJson) {
        this.rawJson = rawJson;
    }
    
    public Timestamp getFeedFirstSeen() {
        return feedFirstSeen;
    }

    public void setFeedFirstSeen(Timestamp feedFirstSeen) {
        this.feedFirstSeen = feedFirstSeen;
    }

    public Timestamp getFeedLastSeen() {
        return feedLastSeen;
    }

    public void setFeedLastSeen(Timestamp feedLastSeen) {
        this.feedLastSeen = feedLastSeen;
    }

}
