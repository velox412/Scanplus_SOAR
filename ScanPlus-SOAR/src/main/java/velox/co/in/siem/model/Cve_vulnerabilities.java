package velox.co.in.siem.model;

import java.util.Date;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.Id;
import javax.persistence.Table;
import javax.persistence.Temporal;
import javax.persistence.TemporalType;

@Entity
@Table(name = "cve_vulnerabilities")
public class Cve_vulnerabilities {

	@Id
	@Column(name = "cve_id", length = 50, nullable = false)
	private String cveId;

	@Column(name = "description", columnDefinition = "TEXT")
	private String description;

	@Column(name = "published_date")
	@Temporal(TemporalType.TIMESTAMP)
	private Date publishedDate;

	@Column(name = "last_modified")
	@Temporal(TemporalType.TIMESTAMP)
	private Date lastModified;

	@Column(name = "severity", length = 10)
	private String severity;

	@Column(name = "base_score")
	private Float baseScore;

	@Column(name = "vector_string", length = 100)
	private String vectorString;

	@Column(name = "affected_products", columnDefinition = "TEXT")
	private String affectedProducts;

	@Column(name = "cwe", columnDefinition = "TEXT")
	private String cwe;

	@Column(name = "reference_links", columnDefinition = "TEXT")
	private String referenceLinks;

	@Column(name = "Status", length = 50)
	private String status;

	@Column(name = "Description_EN", columnDefinition = "TEXT")
	private String descriptionEN;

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

	public String getDescription() {
		return description;
	}

	public void setDescription(String description) {
		this.description = description;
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

	public String getSeverity() {
		return severity;
	}

	public void setSeverity(String severity) {
		this.severity = severity;
	}

	public Float getBaseScore() {
		return baseScore;
	}

	public void setBaseScore(Float baseScore) {
		this.baseScore = baseScore;
	}

	public String getVectorString() {
		return vectorString;
	}

	public void setVectorString(String vectorString) {
		this.vectorString = vectorString;
	}

	public String getAffectedProducts() {
		return affectedProducts;
	}

	public void setAffectedProducts(String affectedProducts) {
		this.affectedProducts = affectedProducts;
	}

	public String getCwe() {
		return cwe;
	}

	public void setCwe(String cwe) {
		this.cwe = cwe;
	}

	public String getReferenceLinks() {
		return referenceLinks;
	}

	public void setReferenceLinks(String referenceLinks) {
		this.referenceLinks = referenceLinks;
	}

	public void setCreatedAt(Date createdAt) {
		this.createdAt = createdAt;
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

	public Date getCreatedAt() {
		return createdAt;
	}

	@Override
	public String toString() {
		return "Cve_vulnerabilities [cveId=" + cveId + ", description=" + description + ", publishedDate="
				+ publishedDate + ", lastModified=" + lastModified + ", severity=" + severity + ", baseScore="
				+ baseScore + ", vectorString=" + vectorString + ", affectedProducts=" + affectedProducts + ", cwe="
				+ cwe + ", referenceLinks=" + referenceLinks + ", status=" + status + ", descriptionEN=" + descriptionEN
				+ ", accessVector=" + accessVector + ", accessComplexity=" + accessComplexity + ", authentication="
				+ authentication + ", confidentialityImpact=" + confidentialityImpact + ", integrityImpact="
				+ integrityImpact + ", availabilityImpact=" + availabilityImpact + ", createdAt=" + createdAt + "]";
	}

}
