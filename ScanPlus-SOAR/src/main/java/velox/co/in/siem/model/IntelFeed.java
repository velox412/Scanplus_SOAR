package velox.co.in.siem.model;


import javax.persistence.*;
import java.sql.Timestamp;

@Entity
@Table(
    name = "intel_feed",
    uniqueConstraints = {
        @UniqueConstraint(columnNames = {
            "source", "indicator_value"
        })
    }
)


public class IntelFeed {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private String source;

    @Column(name = "intel_category")
    private String intelCategory;

    @Column(name = "indicator_value")
    private String indicatorValue;

    @Column(name = "indicator_type")
    private String indicatorType;

    private String malware;
  

	public int getId() {
		return id;
	}

	public void setId(int id) {
		this.id = id;
	}
	
	private String severity;
    private Integer confidence;

    @Column(name = "first_seen")
    private Timestamp firstSeen;

    @Column(name = "last_seen")
    private Timestamp lastSeen;

    private String status;

//    @Column(name = "import_batch_id")
//    private String importBatchId;

    @Column(name = "ingested_at")
    private Timestamp ingestedAt;
    
	public String getSource() {
		return source;
	}

	public void setSource(String source) {
		this.source = source;
	}

	public String getIntelCategory() {
		return intelCategory;
	}

	public void setIntelCategory(String intelCategory) {
		this.intelCategory = intelCategory;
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

	public String getMalware() {
		return malware;
	}

	public void setMalware(String malware) {
		this.malware = malware;
	}

	public String getSeverity() {
		return severity;
	}

	public void setSeverity(String severity) {
		this.severity = severity;
	}

	public Integer getConfidence() {
		return confidence;
	}

	public void setConfidence(Integer confidence) {
		this.confidence = confidence;
	}

	public Timestamp getFirstSeen() {
		return firstSeen;
	}

	public void setFirstSeen(Timestamp firstSeen) {
		this.firstSeen = firstSeen;
	}

	public Timestamp getLastSeen() {
		return lastSeen;
	}

	public void setLastSeen(Timestamp lastSeen) {
		this.lastSeen = lastSeen;
	}

	public String getStatus() {
		return status;
	}

	public void setStatus(String status) {
		this.status = status;
	}

	public Timestamp getIngestedAt() {
		return ingestedAt;
	}

	public void setIngestedAt(Timestamp ingestedAt) {
		this.ingestedAt = ingestedAt;
	}


    @Override
  	public String toString() {
  		return "IntelFeed [id=" + id + ", source=" + source + ", intelCategory=" + intelCategory + ", indicatorValue="
  				+ indicatorValue + ", indicatorType=" + indicatorType + ", malware=" + malware + ", severity="
  				+ severity + ", confidence=" + confidence + ", firstSeen=" + firstSeen + ", lastSeen=" + lastSeen
  				+ ", status=" + status + ",  ingestedAt=" + ingestedAt + "]";
  	}
}
