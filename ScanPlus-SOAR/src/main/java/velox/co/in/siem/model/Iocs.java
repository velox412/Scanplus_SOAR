package velox.co.in.siem.model;

import java.util.Date;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Table;
import javax.persistence.Id;
import javax.persistence.Temporal;
import javax.persistence.TemporalType;

@Entity
@Table(name = "iocs")
public class Iocs {

	    @Id
	    @GeneratedValue(strategy = GenerationType.IDENTITY)
	    private int id;

	    @Column(name = "ioc_value", columnDefinition = "TEXT")
	    private String iocValue;

	    @Column(name = "ioc_type")
	    private String iocType;

	    @Column(name = "threat_type")
	    private String threatType;

	    @Column(name = "malware")
	    private String malware;

	    @Column(name = "malware_alias")
	    private String malwareAlias;

	    @Column(name = "malware_printable")
	    private String malwarePrintable;

	    @Column(name = "first_seen_utc")
	    @Temporal(TemporalType.TIMESTAMP)
	    private Date firstSeenUtc;

	    @Column(name = "last_seen_utc")
	    @Temporal(TemporalType.TIMESTAMP)
	    private Date lastSeenUtc;

	    @Column(name = "confidence_level")
	    private Integer confidenceLevel;

	    @Column(name = "reference", columnDefinition = "TEXT")
	    private String reference;

	    @Column(name = "tags")
	    private String tags;

	    @Column(name = "anonymous")
	    private Integer anonymous;

	    @Column(name = "reporter")
	    private String reporter;

	    @Column(name = "created_at")
	    @Temporal(TemporalType.TIMESTAMP)
	    private Date createdAt;

		public int getId() {
			return id;
		}

		public void setId(int id) {
			this.id = id;
		}

		public String getIocValue() {
			return iocValue;
		}

		public void setIocValue(String iocValue) {
			this.iocValue = iocValue;
		}

		public String getIocType() {
			return iocType;
		}

		public void setIocType(String iocType) {
			this.iocType = iocType;
		}

		public String getThreatType() {
			return threatType;
		}

		public void setThreatType(String threatType) {
			this.threatType = threatType;
		}

		public String getMalware() {
			return malware;
		}

		public void setMalware(String malware) {
			this.malware = malware;
		}

		public String getMalwareAlias() {
			return malwareAlias;
		}

		public void setMalwareAlias(String malwareAlias) {
			this.malwareAlias = malwareAlias;
		}

		public String getMalwarePrintable() {
			return malwarePrintable;
		}

		public void setMalwarePrintable(String malwarePrintable) {
			this.malwarePrintable = malwarePrintable;
		}

		public Date getFirstSeenUtc() {
			return firstSeenUtc;
		}

		public void setFirstSeenUtc(Date firstSeenUtc) {
			this.firstSeenUtc = firstSeenUtc;
		}

		public Date getLastSeenUtc() {
			return lastSeenUtc;
		}

		public void setLastSeenUtc(Date lastSeenUtc) {
			this.lastSeenUtc = lastSeenUtc;
		}

		public Integer getConfidenceLevel() {
			return confidenceLevel;
		}

		public void setConfidenceLevel(Integer confidenceLevel) {
			this.confidenceLevel = confidenceLevel;
		}

		public String getReference() {
			return reference;
		}

		public void setReference(String reference) {
			this.reference = reference;
		}

		public String getTags() {
			return tags;
		}

		public void setTags(String tags) {
			this.tags = tags;
		}

		public Integer getAnonymous() {
			return anonymous;
		}

		public void setAnonymous(Integer anonymous) {
			this.anonymous = anonymous;
		}

		public String getReporter() {
			return reporter;
		}

		public void setReporter(String reporter) {
			this.reporter = reporter;
		}

		public Date getCreatedAt() {
			return createdAt;
		}

		public void setCreatedAt(Date createdAt) {
			this.createdAt = createdAt;
		}

		@Override
		public String toString() {
			return "Iocs [id=" + id + ", iocValue=" + iocValue + ", iocType=" + iocType + ", threatType=" + threatType
					+ ", malware=" + malware + ", malwareAlias=" + malwareAlias + ", malwarePrintable="
					+ malwarePrintable + ", firstSeenUtc=" + firstSeenUtc + ", lastSeenUtc=" + lastSeenUtc
					+ ", confidenceLevel=" + confidenceLevel + ", reference=" + reference + ", tags=" + tags
					+ ", anonymous=" + anonymous + ", reporter=" + reporter + ", createdAt=" + createdAt + "]";
		}

	
	    
}
