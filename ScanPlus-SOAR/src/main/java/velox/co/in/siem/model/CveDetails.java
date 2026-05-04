package velox.co.in.siem.model;



import java.util.Date;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.Id;
import javax.persistence.Table;
import javax.persistence.Temporal;
import javax.persistence.TemporalType;

@Entity
@Table(name = "cve_details")  // Replace with actual table name if different
public class CveDetails {

    @Id
    @Column(name = "CVE_ID", length = 50, nullable = false)
    private String cveId;

    @Column(name = "Published_Date")
    @Temporal(TemporalType.TIMESTAMP)
    private Date publishedDate;

    @Column(name = "Last_Modified")
    @Temporal(TemporalType.TIMESTAMP)
    private Date lastModified;

    @Column(name = "Status", length = 50)
    private String status;

    @Column(name = "Description_EN", columnDefinition = "TEXT")
    private String descriptionEN;

    @Column(name = "Base_Score")
    private Float baseScore;

    @Column(name = "Severity", length = 20)
    private String severity;

    @Column(name = "Access_Vector", length = 50)
    private String accessVector;

    @Column(name = "Access_Complexity", length = 50)
    private String accessComplexity;

    @Column(name = "Authentication", length = 50)
    private String authentication;

    @Column(name = "Confidentiality_Impact", length = 50)
    private String confidentialityImpact;

    @Column(name = "Integrity_Impact", length = 50)
    private String integrityImpact;

    @Column(name = "Availability_Impact", length = 50)
    private String availabilityImpact;
    
    @Column(name = "created_at")
    @Temporal(TemporalType.TIMESTAMP)
    private Date createdAt;

    
	public String getCveId() {
		return cveId;
	}

	public void setCveId(String cveId) {
		this.cveId = cveId;
	}

	public Date getPublishedDate() {
		return publishedDate;
	}

	public void setPublishedDate(Date publishedDate) {
		this.publishedDate = publishedDate;
	}

	public Date getLastModified() {
		return lastModified;
	}

	public void setLastModified(Date lastModified) {
		this.lastModified = lastModified;
	}

	public String getStatus() {
		return status;
	}

	public void setStatus(String status) {
		this.status = status;
	}

	public String getDescriptionEN() {
		return descriptionEN;
	}

	public void setDescriptionEN(String descriptionEN) {
		this.descriptionEN = descriptionEN;
	}

	public Float getBaseScore() {
		return baseScore;
	}

	public void setBaseScore(Float baseScore) {
		this.baseScore = baseScore;
	}

	public String getSeverity() {
		return severity;
	}

	public void setSeverity(String severity) {
		this.severity = severity;
	}

	public String getAccessVector() {
		return accessVector;
	}

	public void setAccessVector(String accessVector) {
		this.accessVector = accessVector;
	}

	public String getAccessComplexity() {
		return accessComplexity;
	}

	public void setAccessComplexity(String accessComplexity) {
		this.accessComplexity = accessComplexity;
	}

	public String getAuthentication() {
		return authentication;
	}

	public void setAuthentication(String authentication) {
		this.authentication = authentication;
	}

	public String getConfidentialityImpact() {
		return confidentialityImpact;
	}

	public void setConfidentialityImpact(String confidentialityImpact) {
		this.confidentialityImpact = confidentialityImpact;
	}

	public String getIntegrityImpact() {
		return integrityImpact;
	}

	public void setIntegrityImpact(String integrityImpact) {
		this.integrityImpact = integrityImpact;
	}

	public String getAvailabilityImpact() {
		return availabilityImpact;
	}

	public void setAvailabilityImpact(String availabilityImpact) {
		this.availabilityImpact = availabilityImpact;
	}
	
	public void setCreatedAt(Date createdAt) {
		this.createdAt = createdAt;
	}

	@Override
	public String toString() {
		return "CveDetails [cveId=" + cveId + ", publishedDate=" + publishedDate + ", lastModified=" + lastModified
				+ ", status=" + status + ", descriptionEN=" + descriptionEN + ", baseScore=" + baseScore + ", severity="
				+ severity + ", accessVector=" + accessVector + ", accessComplexity=" + accessComplexity
				+ ", authentication=" + authentication + ", confidentialityImpact=" + confidentialityImpact
				+ ", integrityImpact=" + integrityImpact + ", availabilityImpact=" + availabilityImpact + "]";
	}

    
}
