package velox.co.in.siem.service;

import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.io.PrintWriter;
import java.net.InetAddress;
import java.net.Socket;
import java.net.UnknownHostException;
import java.sql.Timestamp;
import java.util.ArrayList;
import java.util.Date;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import org.json.JSONArray;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.env.Environment;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import ATM.Encryption;
import AgentCommunication.AgentCommunication;
import velox.co.in.siem.dao.DashboardDevieDao;
import velox.co.in.siem.dao.DashboardListingDao;
import velox.co.in.siem.model.ActionEvent;
import velox.co.in.siem.model.ActionMapping;

@Service("DashboardListingService")
@Transactional
public class DashboardListingServiceImpl implements DashboardListingService {

	@Autowired
	DashboardListingDao dashboardlist_dao;
	@Autowired
	Environment environment;
	@Override
	public JSONArray getListing(String ip) {
		// TODO Auto-generated method stub
		return dashboardlist_dao.getListing(ip);
	}

	@Override
	public JSONArray editmsg(String rulename) {
		// TODO Auto-generated method stub
		return dashboardlist_dao.editmsg(rulename);
	}
	@Override
	public String sendActionServices(String ip, String event_threat, String event_action, String foripaddress, String source_ip,String source_port,String srno) {
		// TODO Auto-generated method stub
		Encryption encryp = new Encryption();
		PrintWriter out = null;
		Socket s = null;
		ObjectInputStream din = null;
		String responce = "";
		AgentCommunication com = null;

		try {
			String device_type1 ="";
			String city1="";
			String country1="";
			String location1="";
			String custmor1="";
			String subcustomer1="";
			String region1="";
			String value1 = "";
			String param1 = "";
			String threat = "";
			String ip_address="";
			String apply_action = "";
			String action_type = "";
			String action_name = "";
			String timepicker1 = "";
			String source_ip1 = "";
			String source_port1 = "";
			String message1 = "";
			String eventName1111="";
			ArrayList<String> listdata = new ArrayList<String>();    
			ArrayList<String> listdata1 = new ArrayList<String>();    
			JSONArray for_ipaddress1 = new JSONArray();
			JSONArray ac_id1 = new JSONArray();
			String for_ipaddress11="";
			Timestamp time =new java.sql.Timestamp(new Date().getTime());
			JSONArray array = new JSONArray();
			JSONArray array1 = new JSONArray();
			array1 = dashboardlist_dao.suggestion(ip,event_threat,event_action, foripaddress,source_ip,source_port,srno);
			System.out.println("array:" + array1+"lenght:="+array1.length());
			for (int i = 0; i < array1.length(); i++) {
				//System.out.println("inside array"+array1.getJSONObject(i));
				JSONObject jsonobject = array1.getJSONObject(i);
			for_ipaddress11=jsonobject.getString("for_ip");
			//System.out.println("data of sfor ipaddress" +for_ipaddress11);
			device_type1=jsonobject.getString("device_type");
			//System.out.println("data of sfor device_type" +device_type1);
			city1=jsonobject.getString("city");
			//System.out.println("data of sfor city1" +city1);
			country1=jsonobject.getString("country");
			//System.out.println("data of sfor country1" +country1);
			location1=jsonobject.getString("location");
			//System.out.println("data of sfor location1" +location1);
			custmor1=jsonobject.getString("custmor");
			//System.out.println("data of sfor custmor1" +custmor1);
			subcustomer1=jsonobject.getString("subcustomer");
			//System.out.println("data of sfor subcustomer1" +subcustomer1);
			region1=jsonobject.getString("region");
			//System.out.println("data of sfor region1" +region1);
			ac_id1=jsonobject.getJSONArray("ac_id");
			//System.out.println("data of sfor ac_id1" +ac_id1);
			message1=jsonobject.getString("message");
			//System.out.println("data of sfor message1" +message1);
			param1=jsonobject.getString("param");
			//System.out.println("data of sfor param1" +param1);
			value1=jsonobject.getString("value");
			//System.out.println("data of sfor value1" +value1);
			}
			String sha=message1.substring(message1.indexOf("SHA256:")+7, message1.length());
			
			System.out.println("data of servicesasa final" + message1.substring(message1.indexOf("SHA256:")+7, message1.length()));
			System.out.println("data of sfor ipaddress" +for_ipaddress11);
		
			//String idd=ac_id1.replaceAll("[\"\"]*", "");
//			if (for_ipaddress1 != null) { 
//				System.out.println("inside forip"+for_ipaddress1.length());
//				   for (int i=0;i<for_ipaddress1.length();i++){ 
//				    listdata.add(for_ipaddress1.getJSONArray(i).toString()+"~");
//				   } 
//				} 
//			
			if (ac_id1 != null) { 
				   for (int i=0;i<ac_id1.length();i++){ 
					 
					    eventName1111+= ac_id1.getString(i).toString()+",";
				   } 
				} 
//		ActionEvent event = new ActionEvent();
//
//			event.setL_param(param1);
//			event.setL_value(value1);	
//			event.setL_threat(event_threat);
//			event.setHash(sha);
//			//event.setIp_address(ip);
//			event.setFor_ipaddress(for_ipaddress11);
//		    event.setDevice_type(device_type1);
//		    event.setCity(city1);
//		    event.setCountry(country1);
//		    event.setCustmor(custmor1);
//		    event.setSubcustomer(subcustomer1);
//		    event.setRegion(region1);
//		    event.setSource_ip(source_ip);
//		    event.setSource_port(source_port);
//		    event.setSource_port(source_port);
//		    event.setL_action_id(eventName1111);
//		    event.setMessage(message1);
//			//System.out.println("listdata:- "+listdata.toString());
////				for (int i = 0; i < listdata.size(); i++) { 
////		            System.out.print(listdata.get(i) + " ");
////		            String singleip=listdata.get(i) ;
//				//event.setFor_ipaddress(listdata.toString());
//				event.setIp_address(array1.toString());
//
////				}
//		 
////System.out.println();
//			ActionMapping obj = new ActionMapping(event);
//			array = obj.mapAction();

			try {
				 
				//System.out.println("Array:- "+array.toString());
			//	System.out.println("listdata:- "+listdata.toString());
			//	for (int i = 0; i < listdata.size(); i++) { 
		         //   System.out.print(listdata.get(i) + " ");
		           // String singleip=listdata.get(i) ;
		            InetAddress ipp = null;
			        String hostname="";
			        String ipsender="";
			        try {
			            ipp = InetAddress.getLocalHost();
			            hostname = ipp.getHostName();
			             ipsender=ipp.toString();
			 
			        } catch (UnknownHostException e) {
			 
			            e.printStackTrace();
			        }
//				for (int i = 0; i < for_ipaddress1.length(); i++) {
//					for_ipaddress1.getJSONObject(i);
//		            System.out.println("DB Type:::"+environment.getRequiredProperty("jdbc.url"));
//			        String DBType=environment.getRequiredProperty("jdbc.url");
//			        System.out.println(DBType.substring(DBType.indexOf("//")+1, DBType.lastIndexOf(":")));
//			        ipsender=DBType.substring(DBType.indexOf("//")+1, DBType.lastIndexOf(":"));
//			      
		            System.out.println("Your current Hostname : " + ipsender);
		            
		            String  ips=ipsender.substring(ipsender.indexOf("/")+1,ipsender.length());
		            System.out.println("Your current IP address : " + ips);
		          //  s = new Socket("203.112.156.115", 5555);
				//s = new Socket(singleip, 5555);
//				   
	                System.out.println("Send Administrator policy sucess"+array.toString());
//	                Thread.sleep(1000);
//	                dout.flush();
				//com = new AgentCommunication("203.112.156.115", 5555);
	                com = new AgentCommunication("192.168.0.201", 5555);

				responce = com.requestFor("ACTIONSENDER=" + array1.toString());

				Thread.sleep(1000);

				System.out.println("Responce :- " + responce);
				//}
			} catch (Exception e) {
				System.out.println("Client Not Communicating" + e);
				JSONArray responce1 = new JSONArray();
				responce1.put("clinetfail");
				out.print("clinetfail");
			}

			out.print(responce);

		} catch (Exception e) {

		}
		return responce;
	}

//	@Override
//	public String sendActionServices(String ruleaction,String ip, String event_threat, String event_param, String event_value, String event_action,String foripaddress,String ruleaction11,String count, String source_ip, String source_port, String type, String timepicker) {
//		// TODO Auto-generated method stub
//		Encryption encryp = new Encryption();
//		PrintWriter out = null;
//		Socket s = null;
//		ObjectInputStream din = null;
//		String responce = "";
//		AgentCommunication com = null;
//
//		try {
//			String param = "";
//			String value = "";
//			String count1 = "";
//			String threat = "";
//			String ip_address="";
//			String apply_action = "";
//			String action_type = "";
//			String action_name = "";
//			String timepicker1 = "";
//			String source_ip1 = "";
//			String source_port1 = "";
//			String type1 = "";
//			
//			ArrayList<String> listdata = new ArrayList<String>();     
//			JSONArray for_ipaddress1 = new JSONArray();
//			String for_ipaddress="";
//			Timestamp time =new java.sql.Timestamp(new Date().getTime());
//			JSONArray array = new JSONArray();
//			JSONArray array1 = new JSONArray();
//			array1 = dashboardlist_dao.suggestion(ruleaction,ip,event_threat,event_param,event_value,event_action, foripaddress,ruleaction11, count,source_ip,source_port, type, timepicker);
//			System.out.println("array:" + array1);
//			for (int i = 0; i < array1.length(); i++) {
//				System.out.println("inside array"+foripaddress);
//				JSONObject jsonobject = array1.getJSONObject(i);
//				
//				param = jsonobject.getString("param");
//			
//				value = jsonobject.getString("value");
//			
//				count1 = jsonobject.getString("count");
//				
//				threat = jsonobject.getString("threat");
//				
//				apply_action = jsonobject.getString("apply_action");
//				
//				action_type = jsonobject.getString("action_type");
//			
//				action_name = jsonobject.getString("action_name");
//				
//				ip_address=jsonobject.getString("ip_address");
//				timepicker1=jsonobject.getString("timepicker");
//				source_ip1=jsonobject.getString("source_ip");
//				source_port1=jsonobject.getString("source_port");
//				type1=jsonobject.getString("type");
//				
//			//	System.out.println("data of servicesasa " + param + value + count + threat + action_value + action_name + ip_address+for_ipaddress);
//				for_ipaddress1=jsonobject.getJSONArray("forip");
//		
//				System.out.println("data of servicesasa " + param + value + count + threat + action_type + action_name + ip_address+for_ipaddress1+type1+source_port1+source_ip1+timepicker1);
//			
//			//	time=jsonobject.getString("time").toString();
//				//System.out.println("data of servicesasa " + param + value + count + threat + action_value + action_name + ip_address+time);
//				
//			}
//			System.out.println("data of servicesasa final" + param + value + count + threat + action_type + action_name + ip_address+for_ipaddress1+type1+source_port1+source_ip1+timepicker1);
//			if (for_ipaddress1 != null) { 
//				   for (int i=0;i<for_ipaddress1.length();i++){ 
//				    listdata.add(for_ipaddress1.getString(i));
//				   } 
//				} 
//			
//			String encrypt_param = encryp.encrypt(param);
//			String encrypt_value = encryp.encrypt(value);
//			String encrypt_count = encryp.encrypt(count);
//			String encrypt_threat = encryp.encrypt(threat);
//			String encrypt_apply_action = encryp.encrypt(apply_action);
//			String encrypt_action_value = encryp.encrypt(action_type);
//			//String encrypt_actionid = encryp.encrypt(act_id);
//			String encrypt_ip = encryp.encrypt(ip_address);
//			String encrypt_action_name=encryp.encrypt(action_name);
//
//			ActionEvent event = new ActionEvent();
//
//			event.setL_param(param);
//			event.setL_value(value);
//			event.setL_count(count);
//			event.setL_threat(threat);
//			event.setAction_type(action_type);
//			event.setAction_name(action_name);
//			event.setIp_address(ip_address);
//			event.setApply_action(apply_action);
//		    event.setTimepicker(timepicker1);
//		    event.setProtocol(type1);
//		    event.setSource_ip(source_ip1);
//		    event.setSource_port(source_port1);
//		  //  event.setFor_ipaddress(foripaddress);
//		   // event.setRuleaction(type);
//		    
////			event.setL_param(encrypt_param);
////			event.setL_value(encrypt_value);
////			event.setL_count(encrypt_count);
////			event.setL_threat(encrypt_threat);
////			event.setL_facility(encrypt_facility);
////			event.setL_severity(encrypt_severity);
//		   // event.setIp_address(encrypt_ip);
//		   // event.setL_action_id(encrypt_actionid);
//			// event.setUsername(encrypt_username);
//			// event.setPassword(encrypt_password);
//			// event.setActivity_status(encrypt_activitystatus);
//			ActionMapping obj = new ActionMapping(event);
//			array = obj.mapAction();
//
//			try {
//				System.out.println("Array:- "+array.toString());
//				for (int i = 0; i < listdata.size(); i++) { 
//		            System.out.print(listdata.get(i) + " ");
//		            String singleip=listdata.get(i) ;
////				for (int i = 0; i < for_ipaddress1.length(); i++) {
////					for_ipaddress1.getJSONObject(i);
//				
//				s = new Socket(singleip, 5555);
////				   ObjectOutputStream dout = new ObjectOutputStream(s.getOutputStream());
////	                dout.writeObject(array.toString());
//	                System.out.println("Send Administrator policy sucess"+array.toString());
////	                Thread.sleep(1000);
////	                dout.flush();
//				com = new AgentCommunication(singleip, 5555);
//
//				responce = com.requestFor("ACTIONSENDER=" + array.toString());
//
//				Thread.sleep(1000);
//
//				System.out.println("Responce :- " + responce);
//				}
//			} catch (Exception e) {
//				System.out.println("Client Not Communicating" + e);
//				JSONArray responce1 = new JSONArray();
//				responce1.put("clinetfail");
//				out.print("clinetfail");
//			}
//
//			out.print(responce);
//
//		} catch (Exception e) {
//
//		}
//		return responce;
//	}

	@Override
	public JSONArray getActionname() {
		// TODO Auto-generated method stub
		return dashboardlist_dao.getactionname1();
	}

	@Override
	public JSONArray geteventListing() {
		// TODO Auto-generated method stub
		return dashboardlist_dao.geteventcountlist();
	}
	@Override
	public JSONArray geteventListing1() {
		// TODO Auto-generated method stub
		return dashboardlist_dao.geteventcountlist1();
	}

	@Override
	public JSONArray footerlisting() {
		// TODO Auto-generated method stub
		return dashboardlist_dao.footerlistingview();
	}

	@Override
	public JSONArray geteventactiondatailslist() {
		// TODO Auto-generated method stub
		return dashboardlist_dao.geteventactiondatailslistcount();
	}

	@Override
	public JSONArray getListingaction(String ip, String rule) {
		// TODO Auto-generated method stub
		return dashboardlist_dao.getListingaction(ip,rule);
		
	}

	@Override
	public JSONArray getactiondetailslist(String action_id) {
		// TODO Auto-generated method stub
		return dashboardlist_dao.getactiondetailslist(action_id);
	}

	@Override
	public JSONArray getmappingservice() {
		// TODO Auto-generated method stub
		return dashboardlist_dao. getmappingdao();
	}

}
