package velox.co.in.siem.model;

import java.io.Serializable;

import javax.persistence.Column;

import org.hibernate.criterion.Projections;

public class ActionEvent implements Serializable {

    public ActionEvent() {
    }
    private static final long serialVersionUID = 1L;
   
    private String l_param;
    private String l_value;
    private String l_action_id;
    private String l_threat;
    private String device_type;
    private String city;
    private String country;
    private String location;
    private String custmor;
    private String subcustomer;
    private String region;
    private String for_ipaddress;
    private String hash;
    private String source_ip;
	private String source_port;
	//private String protocol;
	//private String timepicker;
    private String ip_address;
    //private String ruleaction;
    private String time;
    private String action_name;
    private String message;
    
    


	public String getHash() {
		return hash;
	}
	public void setHash(String hash) {
		this.hash = hash;
	}
	public String getTime() {
		return time;
	}
	public void setTime(String time) {
		this.time = time;
	}

	
	public String getAction_name() {
		return action_name;
	}
	public String getL_action_id() {
		return l_action_id;
	}
	public void setL_action_id(String l_action_id) {
		this.l_action_id = l_action_id;
	}
	public static long getSerialversionuid() {
		return serialVersionUID;
	}
	public void setAction_name(String action_name) {
		this.action_name = action_name;
	}
	public String getL_param() {
		return l_param;
	}
	public void setL_param(String l_param) {
		this.l_param = l_param;
	}
	public String getL_value() {
		return l_value;
	}
	public void setL_value(String l_value) {
		this.l_value = l_value;
	}

	public String getL_threat() {
		return l_threat;
	}
	public void setL_threat(String l_threat) {
		this.l_threat = l_threat;
	}
	
	public String getIp_address() {
		return ip_address;
	}
	public void setIp_address(String ip_address) {
		this.ip_address = ip_address;
	}

	public String getSource_ip() {
		return source_ip;
	}
	public void setSource_ip(String source_ip) {
		this.source_ip = source_ip;
	}
	public String getSource_port() {
		return source_port;
	}
	public void setSource_port(String source_port) {
		this.source_port = source_port;
	}
	public String getMessage() {
		return message;
	}
	public void setMessage(String message) {
		this.message = message;
	}
	public String getFor_ipaddress() {
		return for_ipaddress;
	}
	public void setFor_ipaddress(String for_ipaddress) {
		this.for_ipaddress = for_ipaddress;
	}
	public String getDevice_type() {
		return device_type;
	}
	public void setDevice_type(String device_type) {
		this.device_type = device_type;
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
	public String getLocation() {
		return location;
	}
	public void setLocation(String location) {
		this.location = location;
	}
	public String getCustmor() {
		return custmor;
	}
	public void setCustmor(String custmor) {
		this.custmor = custmor;
	}
	public String getSubcustomer() {
		return subcustomer;
	}
	public void setSubcustomer(String subcustomer) {
		this.subcustomer = subcustomer;
	}
	public String getRegion() {
		return region;
	}
	public void setRegion(String region) {
		this.region = region;
	}
	@Override
	public String toString() {
		return "ActionEvent [l_param=" + l_param + ", l_value=" + l_value + ", l_action_id=" + l_action_id
				+ ", l_threat=" + l_threat + ", device_type=" + device_type + ", city=" + city + ", country=" + country
				+ ", location=" + location + ", custmor=" + custmor + ", subcustomer=" + subcustomer + ", region="
				+ region + ", for_ipaddress=" + for_ipaddress + ", hash=" + hash + ", source_ip=" + source_ip
				+ ", source_port=" + source_port + ", ip_address=" + ip_address + ", time=" + time + ", action_name="
				+ action_name + ", message=" + message + "]";
	}





  
	
}
