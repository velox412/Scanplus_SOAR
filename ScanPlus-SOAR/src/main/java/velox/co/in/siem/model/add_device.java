package velox.co.in.siem.model;

import java.io.Serializable;


import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "add_device")
public class add_device implements Serializable {

	
	private static final long serialVersionUID = -6994620378281147497L;

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "SR_NO", updatable = false, nullable = false)
	private int sr_no;

	@Column(name = "device_ip")
	private String device_ip;

	@Column(name = "device_id")
	private String device_id;

	@Column(name = "site_Address")
	private String site_Address;

	@Column(name = "location")
	private String location;

	@Column(name = "region_name")
	private String region_name;

	@Column(name = "city")
	private String city;

	@Column(name = "country")
	private String country;

	@Column(name = "pin_code")
	private String pin_code;

	@Column(name = "customer")
	private String customer;
	
	@Column(name = "sub_customer")
	private String sub_customer;
	
	@Column(name = "band")
	private String band;

	@Column(name = "technology")
	private String technology;
	
	@Column(name = "device_type")
	private String device_type;
	
	@Column(name = "subdevice_type")
	private String subdevice_type;
	
	@Column(name = "nms_ip")
	private String nms_ip;
	
	@Column(name = "nms_type")
	private String nms_type;
	
	@Column(name = "hub")
	private String hub;
	
	@Column(name = "network_id")
	private String network_id;
	
	@Column(name = "derived_id")
	private String derived_id;
	
	@Column(name = "subnet_mask")
	private String subnet_mask;
	
	@Column(name = "community")
	private String community;
	
	@Column(name = "os")
	private String os;
	
	@Column(name = "make")
	private String make;
	
	@Column(name = "model")
	private String model;
	
	@Column(name = "criticality")
	private String criticality;
	
	@Column(name = "asset")
	private String asset;
	
	@Column(name = "description")
	private String description;
	
	@Column(name = "Connector_type")
	private String Connector_type;
	
	public int getSr_no() {
		return sr_no;
	}

	public void setSr_no(int sr_no) {
		this.sr_no = sr_no;
	}

	public String getDevice_ip() {
		return device_ip;
	}

	public void setDevice_ip(String device_ip) {
		this.device_ip = device_ip;
	}

	public String getDevice_id() {
		return device_id;
	}

	public void setDevice_id(String device_id) {
		this.device_id = device_id;
	}

	public String getSite_Address() {
		return site_Address;
	}

	public void setSite_Address(String site_Address) {
		this.site_Address = site_Address;
	}

	public String getLocation() {
		return location;
	}

	public void setLocation(String location) {
		this.location = location;
	}

	public String getRegion_name() {
		return region_name;
	}

	public void setRegion_name(String region_name) {
		this.region_name = region_name;
	}

	public String getCity() {
		return city;
	}

	public void setCity(String city) {
		this.city = city;
	}

	public String getCountry() {
		return country;
	}

	public void setCountry(String country) {
		this.country = country;
	}

	public String getPin_code() {
		return pin_code;
	}

	public void setPin_code(String pin_code) {
		this.pin_code = pin_code;
	}

	public String getCustomer() {
		return customer;
	}

	public void setCustomer(String customer) {
		this.customer = customer;
	}

	public String getSub_customer() {
		return sub_customer;
	}

	public void setSub_customer(String sub_customer) {
		this.sub_customer = sub_customer;
	}

	public String getBand() {
		return band;
	}

	public void setBand(String band) {
		this.band = band;
	}

	public String getTechnology() {
		return technology;
	}

	public void setTechnology(String technology) {
		this.technology = technology;
	}

	public String getDevice_type() {
		return device_type;
	}

	public void setDevice_type(String device_type) {
		this.device_type = device_type;
	}

	public String getSubdevice_type() {
		return subdevice_type;
	}

	public void setSubdevice_type(String subdevice_type) {
		this.subdevice_type = subdevice_type;
	}

	public String getNms_ip() {
		return nms_ip;
	}

	public void setNms_ip(String nms_ip) {
		this.nms_ip = nms_ip;
	}

	public String getNms_type() {
		return nms_type;
	}

	public void setNms_type(String nms_type) {
		this.nms_type = nms_type;
	}

	public String getHub() {
		return hub;
	}

	public void setHub(String hub) {
		this.hub = hub;
	}

	public String getNetwork_id() {
		return network_id;
	}

	public void setNetwork_id(String network_id) {
		this.network_id = network_id;
	}

	public String getDerived_id() {
		return derived_id;
	}

	public void setDerived_id(String derived_id) {
		this.derived_id = derived_id;
	}

	public String getSubnet_mask() {
		return subnet_mask;
	}

	public void setSubnet_mask(String subnet_mask) {
		this.subnet_mask = subnet_mask;
	}

	public String getCommunity() {
		return community;
	}

	public void setCommunity(String community) {
		this.community = community;
	}

	public String getOs() {
		return os;
	}

	public void setOs(String os) {
		this.os = os;
	}

	public String getMake() {
		return make;
	}

	public void setMake(String make) {
		this.make = make;
	}

	public String getModel() {
		return model;
	}

	public void setModel(String model) {
		this.model = model;
	}
	
	
	

	public String getCriticality() {
		return criticality;
	}

	public void setCriticality(String criticality) {
		this.criticality = criticality;
	}

	public String getAsset() {
		return asset;
	}

	public void setAsset(String asset) {
		this.asset = asset;
	}

	public String getDescription() {
		return description;
	}

	public void setDescription(String description) {
		this.description = description;
	}
	

	public String getConnector_type() {
		return Connector_type;
	}

	public void setConnector_type(String connector_type) {
		this.Connector_type = connector_type;
	}

	public static long getSerialversionuid() {
		return serialVersionUID;
	}

	@Override
	public String toString() {
		return "add_device [sr_no=" + sr_no + ", device_ip=" + device_ip + ", device_id=" + device_id
				+ ", site_Address=" + site_Address + ", location=" + location + ", region_name=" + region_name
				+ ", city=" + city + ", country=" + country + ", pin_code=" + pin_code + ", customer=" + customer
				+ ", sub_customer=" + sub_customer + ", band=" + band + ", technology=" + technology + ", device_type="
				+ device_type + ", subdevice_type=" + subdevice_type + ", nms_ip=" + nms_ip + ", nms_type=" + nms_type
				+ ", hub=" + hub + ", network_id=" + network_id + ", derived_id=" + derived_id + ", subnet_mask="
				+ subnet_mask + ", community=" + community + ", os=" + os + ", make=" + make + ", model=" + model
				+ ", criticality=" + criticality + ", asset=" + asset + ", description=" + description
				+ ", Connector_type=" + Connector_type + ", getSr_no()=" + getSr_no() + ", getDevice_ip()="
				+ getDevice_ip() + ", getDevice_id()=" + getDevice_id() + ", getSite_Address()=" + getSite_Address()
				+ ", getLocation()=" + getLocation() + ", getRegion_name()=" + getRegion_name() + ", getCity()="
				+ getCity() + ", getCountry()=" + getCountry() + ", getPin_code()=" + getPin_code() + ", getCustomer()="
				+ getCustomer() + ", getSub_customer()=" + getSub_customer() + ", getBand()=" + getBand()
				+ ", getTechnology()=" + getTechnology() + ", getDevice_type()=" + getDevice_type()
				+ ", getSubdevice_type()=" + getSubdevice_type() + ", getNms_ip()=" + getNms_ip() + ", getNms_type()="
				+ getNms_type() + ", getHub()=" + getHub() + ", getNetwork_id()=" + getNetwork_id()
				+ ", getDerived_id()=" + getDerived_id() + ", getSubnet_mask()=" + getSubnet_mask()
				+ ", getCommunity()=" + getCommunity() + ", getOs()=" + getOs() + ", getMake()=" + getMake()
				+ ", getModel()=" + getModel() + ", getCriticality()=" + getCriticality() + ", getAsset()=" + getAsset()
				+ ", getDescription()=" + getDescription() + ", getConnector_type()=" + getConnector_type()
				+ ", getClass()=" + getClass() + ", hashCode()=" + hashCode() + ", toString()=" + super.toString()
				+ "]";
	}
	
	


	
	

}
