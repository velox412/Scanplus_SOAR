package velox.co.in.siem.model;

import java.io.Serializable;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "siem_rules_and_filter")
public class siem_rules_and_filter implements Serializable {

	/**
	 * 
	 */
	private static final long serialVersionUID = -6994620378281147497L;

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "SR_NO", updatable = false, nullable = false)
	private int SR_NO;

	@Column(name = "r_Name",length = 4000)
	private String r_Name;
    
	@Column(name = "r_id",length = 4000)
	private String r_id;
	
	@Column(name = "r_version",length = 4000)
	private String r_version;

	@Column(name = "r_date",length = 4000)
	private String r_date;
	
	@Column(name = "r_author",length = 4000)
	private String r_author;
	
	@Column(name = "r_type",length = 4000)
	private String r_type;
	
	@Column(name = "r_datamodel",columnDefinition = "text")
	private String r_datamodel;
	
	@Column(name = "r_description",columnDefinition = "text")
	private String r_description;
	
	@Column(name = "r_references",columnDefinition = "text")
	private String r_references;

	@Column(name = "how_to_implement",columnDefinition = "text")
	private String how_to_implement;
	
	@Column(name = "known_false_positives",columnDefinition = "text")
	private String known_false_positives;
	
	@Column(name = "r_impact",length = 4000)
	private String r_impact;
	
	@Column(name = "r_risk_score",length = 4000)
	private String r_risk_score;
	
	@Column(name = "r_security_domain",length = 4000)
	private String r_security_domain;
	
	@Column(name = "r_search",columnDefinition = "text")
	private String r_search;
	
	@Column(name = "r_confidence",columnDefinition = "text")
	private String r_confidence;
	
	@Column(name = "r_message",columnDefinition = "text")
	private String r_message;
	

	@Column(name = "r_asset_type",columnDefinition = "text")
	private String r_asset_type;


	public int getSR_NO() {
		return SR_NO;
	}


	public void setSR_NO(int sR_NO) {
		SR_NO = sR_NO;
	}


	public String getR_Name() {
		return r_Name;
	}


	public void setR_Name(String r_Name) {
		this.r_Name = r_Name;
	}


	public String getR_id() {
		return r_id;
	}


	public void setR_id(String r_id) {
		this.r_id = r_id;
	}


	public String getR_version() {
		return r_version;
	}


	public void setR_version(String r_version) {
		this.r_version = r_version;
	}


	public String getR_date() {
		return r_date;
	}


	public void setR_date(String r_date) {
		this.r_date = r_date;
	}


	public String getR_author() {
		return r_author;
	}


	public void setR_author(String r_author) {
		this.r_author = r_author;
	}


	public String getR_type() {
		return r_type;
	}


	public void setR_type(String r_type) {
		this.r_type = r_type;
	}


	public String getR_datamodel() {
		return r_datamodel;
	}


	public void setR_datamodel(String r_datamodel) {
		this.r_datamodel = r_datamodel;
	}


	public String getR_description() {
		return r_description;
	}


	public void setR_description(String r_description) {
		this.r_description = r_description;
	}


	public String getR_references() {
		return r_references;
	}


	public void setR_references(String r_references) {
		this.r_references = r_references;
	}


	public String getHow_to_implement() {
		return how_to_implement;
	}


	public void setHow_to_implement(String how_to_implement) {
		this.how_to_implement = how_to_implement;
	}


	public String getKnown_false_positives() {
		return known_false_positives;
	}


	public void setKnown_false_positives(String known_false_positives) {
		this.known_false_positives = known_false_positives;
	}


	public String getR_impact() {
		return r_impact;
	}


	public void setR_impact(String r_impact) {
		this.r_impact = r_impact;
	}


	public String getR_risk_score() {
		return r_risk_score;
	}


	public void setR_risk_score(String r_risk_score) {
		this.r_risk_score = r_risk_score;
	}


	public String getR_security_domain() {
		return r_security_domain;
	}


	public void setR_security_domain(String r_security_domain) {
		this.r_security_domain = r_security_domain;
	}


	public String getR_search() {
		return r_search;
	}


	public void setR_search(String r_search) {
		this.r_search = r_search;
	}


	public String getR_confidence() {
		return r_confidence;
	}


	public void setR_confidence(String r_confidence) {
		this.r_confidence = r_confidence;
	}


	public String getR_message() {
		return r_message;
	}


	public void setR_message(String r_message) {
		this.r_message = r_message;
	}


	public String getR_asset_type() {
		return r_asset_type;
	}


	public void setR_asset_type(String r_asset_type) {
		this.r_asset_type = r_asset_type;
	}


	public static long getSerialversionuid() {
		return serialVersionUID;
	}


	@Override
	public String toString() {
		return "siem_rules_and_filter [SR_NO=" + SR_NO + ", r_Name=" + r_Name + ", r_id=" + r_id + ", r_version="
				+ r_version + ", r_date=" + r_date + ", r_author=" + r_author + ", r_type=" + r_type + ", r_datamodel="
				+ r_datamodel + ", r_description=" + r_description + ", r_references=" + r_references
				+ ", how_to_implement=" + how_to_implement + ", known_false_positives=" + known_false_positives
				+ ", r_impact=" + r_impact + ", r_risk_score=" + r_risk_score + ", r_security_domain="
				+ r_security_domain + ", r_search=" + r_search + ", r_confidence=" + r_confidence + ", r_message="
				+ r_message + ", r_asset_type=" + r_asset_type + ", getSR_NO()=" + getSR_NO() + ", getR_Name()="
				+ getR_Name() + ", getR_id()=" + getR_id() + ", getR_version()=" + getR_version() + ", getR_date()="
				+ getR_date() + ", getR_author()=" + getR_author() + ", getR_type()=" + getR_type()
				+ ", getR_datamodel()=" + getR_datamodel() + ", getR_description()=" + getR_description()
				+ ", getR_references()=" + getR_references() + ", getHow_to_implement()=" + getHow_to_implement()
				+ ", getKnown_false_positives()=" + getKnown_false_positives() + ", getR_impact()=" + getR_impact()
				+ ", getR_risk_score()=" + getR_risk_score() + ", getR_security_domain()=" + getR_security_domain()
				+ ", getR_search()=" + getR_search() + ", getR_confidence()=" + getR_confidence() + ", getR_message()="
				+ getR_message() + ", getR_asset_type()=" + getR_asset_type() + ", getClass()=" + getClass()
				+ ", hashCode()=" + hashCode() + ", toString()=" + super.toString() + "]";
	}
	

	}

	

	

	



	
	

