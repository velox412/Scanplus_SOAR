package velox.co.in.siem.model;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;


@Entity
@Table(name = "nvd_data")
public class NvdData {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @Column(unique = true, nullable = false) 
    private String cveId;
    
    @Column(name = "published_date")
    private String publishedDate;

    @Column(name = "last_modified")
    private String lastModified;

    @Column(name = "vuln_status")
    private String vulnStatus;

    @Column(columnDefinition = "TEXT")
    private String description;

    private String severity;

    @Column(name = "base_score")
    private Double baseScore;

    @Column(name = "access_vector")
    private String accessVector;

    @Column(name = "confidentiality_impact")
    private String confidentialityImpact;

    @Column(name = "integrity_impact")
    private String integrityImpact;

    @Column(name = "availability_impact")
    private String availabilityImpact;

    @Column(name = "weakness_cwe")
    private String weaknessCWE;

    @Column(name = "affected_products", columnDefinition = "TEXT")
    private String affectedProducts;

    @Column(name = "reference_links", columnDefinition = "TEXT")
    private String references;

    // Getters & Setters
    public int getId() { return id; }
    public void setId(int id) { this.id = id; }
    
    public String getCveId() { return cveId; }
    public void setCveId(String cveId) { this.cveId = cveId; }
    
    public String getPublishedDate() { return publishedDate; }
    public void setPublishedDate(String publishedDate) { this.publishedDate = publishedDate; }
    
    public String getLastModified() { return lastModified; }
    public void setLastModified(String lastModified) { this.lastModified = lastModified; }
    
    public String getVulnStatus() { return vulnStatus; }
    public void setVulnStatus(String vulnStatus) { this.vulnStatus = vulnStatus; }
    
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    
    public String getSeverity() { return severity; }
    public void setSeverity(String severity) { this.severity = severity; }
    
    public Double getBaseScore() { return baseScore; }
    public void setBaseScore(Double baseScore) { this.baseScore = baseScore; }
    
    public String getAccessVector() { return accessVector; }
    public void setAccessVector(String accessVector) { this.accessVector = accessVector; }
    
    public String getConfidentialityImpact() { return confidentialityImpact; }
    public void setConfidentialityImpact(String confidentialityImpact) { this.confidentialityImpact = confidentialityImpact; }
    
    public String getIntegrityImpact() { return integrityImpact; }
    public void setIntegrityImpact(String integrityImpact) { this.integrityImpact = integrityImpact; }
    
    public String getAvailabilityImpact() { return availabilityImpact; }
    public void setAvailabilityImpact(String availabilityImpact) { this.availabilityImpact = availabilityImpact; }
    
    public String getWeaknessCWE() { return weaknessCWE; }
    public void setWeaknessCWE(String weaknessCWE) { this.weaknessCWE = weaknessCWE; }
    
    public String getAffectedProducts() { return affectedProducts; }
    public void setAffectedProducts(String affectedProducts) { this.affectedProducts = affectedProducts; }
    
    public String getReferences() { return references; }
    public void setReferences(String references) { this.references = references; }
}

