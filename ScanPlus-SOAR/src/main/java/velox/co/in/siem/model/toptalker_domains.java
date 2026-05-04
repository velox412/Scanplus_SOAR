package velox.co.in.siem.model;

import java.io.Serializable;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "toptalker_domains")
public class toptalker_domains implements Serializable {
	private static final long serialVersionUID = -6994620378281147497L;

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
		@Column(name = "SR_NO", updatable = false, nullable = false)
		private int sr_no;
		@Column(name = "domain_ip")
		private String domain_ip;
		@Column(name = "domain_isp",length = 4000)
		private String domain_isp;
		@Column(name = "domain_org",length = 4000)
		private String domain_org;
		@Column(name = "domain_as")
		private String domain_as;
		@Column(name = "domain_country")
		private String domain_country;
		@Column(name = "domain_city")
		private String domain_city;
		@Column(name = "domain_lat")
		private String domain_lat;
		@Column(name = "domain_lon")
		private String domain_lon;
		@Column(name = "domain_countrycode")
		private String domain_countrycode;
		public int getSr_no() {
			return sr_no;
		}
		public void setSr_no(int sr_no) {
			this.sr_no = sr_no;
		}
		public String getDomain_ip() {
			return domain_ip;
		}
		public void setDomain_ip(String domain_ip) {
			this.domain_ip = domain_ip;
		}
		public String getDomain_isp() {
			return domain_isp;
		}
		public void setDomain_isp(String domain_isp) {
			this.domain_isp = domain_isp;
		}
		public String getDomain_org() {
			return domain_org;
		}
		public void setDomain_org(String domain_org) {
			this.domain_org = domain_org;
		}
		public String getDomain_as() {
			return domain_as;
		}
		public void setDomain_as(String domain_as) {
			this.domain_as = domain_as;
		}
		public String getDomain_city() {
			return domain_city;
		}
		public void setDomain_city(String domain_city) {
			this.domain_city = domain_city;
		}
		public String getDomain_lat() {
			return domain_lat;
		}
		public void setDomain_lat(String domain_lat) {
			this.domain_lat = domain_lat;
		}
		public String getDomain_lon() {
			return domain_lon;
		}
		public void setDomain_lon(String domain_lon) {
			this.domain_lon = domain_lon;
		}
		public String getDomain_country() {
			return domain_country;
		}
		public void setDomain_country(String domain_country) {
			this.domain_country = domain_country;
		}
		public String getDomain_countrycode() {
			return domain_countrycode;
		}
		public void setDomain_countrycode(String domain_countrycode) {
			this.domain_countrycode = domain_countrycode;
		}
		@Override
		public String toString() {
			return "toptalker_domains [sr_no=" + sr_no + ", domain_ip=" + domain_ip + ", domain_isp=" + domain_isp
					+ ", domain_org=" + domain_org + ", domain_as=" + domain_as + ", domain_country=" + domain_country
					+ ", domain_city=" + domain_city + ", domain_lat=" + domain_lat + ", domain_lon=" + domain_lon
					+ ", domain_countrycode=" + domain_countrycode + "]";
		}
	
	
}
