package velox.co.in.siem.service;

import java.io.File;
import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.StringTokenizer;

import javax.servlet.http.HttpSession;

import org.json.JSONArray;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import AgentCommunication.AgentCommunication;

import velox.co.in.siem.dao.AdminDao;
import velox.co.in.siem.dao.ReportDao;
@Service("ReportService")
@Transactional
public class ReportServiceImpl implements ReportService{

	@Autowired
	ReportDao report_dao;
		@Override
		public JSONArray getbranch() {
		// TODO Auto-generated method stub
		return report_dao.getbranch();
	}
		
		@Override
		public JSONArray getDevicePCName(String branchName1) {
			// TODO Auto-generated method stub
			return report_dao.getDevicePCName(branchName1);
		}
		

		

		@Override
		public JSONArray logreportList(String FromDate, String ToDate, String BranchName, String DeviceIP) {
			// TODO Auto-generated method stub
			return  report_dao.logreportList(FromDate, ToDate, BranchName, DeviceIP);
		}

		@Override
		public JSONArray policyreportList(String fromDate, String toDate, String branchName, String deviceIP,
				String policyName) {
			// TODO Auto-generated method stub
			return report_dao.policyreportList(fromDate, toDate, branchName, deviceIP, policyName);
		}

		@Override
		public JSONArray severityreportList(String fromDate, String toDate, String branchName, String deviceIP,
				String severityName) {
			// TODO Auto-generated method stub
			return report_dao.severityreportList(fromDate, toDate, branchName, deviceIP, severityName);
		}
		@Override
		public JSONArray misreportList(String fromDate, String toDate, String branchName, String deviceIP) {
			// TODO Auto-generated method stub
			return report_dao.misreportList(fromDate, toDate, branchName, deviceIP);
		}
		@Override
		public JSONArray getuser() {
			// TODO Auto-generated method stub
			return report_dao.getuser();
		}
		@Override
		public JSONArray getevents() {
			// TODO Auto-generated method stub
			return report_dao.getviewevents();
		}
		@Override
		public JSONArray useractivityreportList(String fromDate, String toDate, String userName, String action) {
			// TODO Auto-generated method stub
			return report_dao.useractivityreportList(fromDate, toDate, userName, action);
		}

		@Override
		public JSONArray areachart(String parameter) {
			// TODO Auto-generated method stub
			return report_dao.areachart(parameter);
		}

		@Override
		public JSONArray getActionName(String eventName1) {
			// TODO Auto-generated method stub
			return report_dao.getActionName(eventName1);
		}

		@Override
		public JSONArray actiontakenreportList(String fromDate, String toDate, String BranchName, String DeviceIP) {
			// TODO Auto-generated method stub
			return report_dao.actiontakenreportListDao(fromDate, toDate, BranchName, DeviceIP);
		}
		@Override
		public JSONArray applyGetIpAddresses(String branch, String ip) {
			// TODO Auto-generated method stub
			return report_dao.applyGetIpAddressesDao(branch, ip);
		}

		@Override
		public String GetIpToRunPolicy(String atmid) {
			// TODO Auto-generated method stub
			return report_dao.GetIpToRunPolicyDao(atmid);
		}
		@Override
		public String applyApplicationPolicy( String ipaddress) {
			SimpleDateFormat formatter = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
			String ctime = null;
			Date date = null;
			String ret = null;
			String instatus = null;
			String hash = "";
			String returnString = "";
			String timestamp = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss").format(new java.util.Date());
			try {
				DateFormat sdf = new SimpleDateFormat("HH:mm:ss");
				date = formatter.parse(timestamp);
				ctime = sdf.format(date);
			} catch (Exception e) {
				System.err.println("exception in date convert:" + e);
			}

			System.out.println("We are here!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!");

		
				AgentCommunication com = null;
			
					boolean check;
				StringTokenizer str = new StringTokenizer(ipaddress, ",");

					try {

					while (str.hasMoreTokens()) {
						String ipadd1 = str.nextToken();

							
								System.out.println("inside new");

								//System.out.println("orc ip#####" + TCPPort.ORC_IP);
								///// aniket///
								//String natted_ipadd1 = nattingDao.getNatedIP(ipadd1);
								//System.out.println("[INFO]IP For socket=" + natted_ipadd1 + " Port=" + TCPPort.ORC_IP);
								//// changes/////

								//com = new AgentCommunication(natted_ipadd1, Integer.valueOf(TCPPort.ORC_IP));
							
								com = new AgentCommunication(ipadd1, 5556);

									//responce = com.requestFor("compliance_scanning=" + array1.toString());
								

								String response = com.requestFor("compliancescanning=" + ipaddress.toString());
								System.out.println("response@@@@@@@@@@@@" + response);
								if (response.equals("success")) {

									System.out.println("inside success");

									
										ret = "success";
										

								} 
								else if (response.equals("clientfail")) {
									System.out.println("inside clientfail");
									ret = "clientfail";
								}
								else{
									System.out.println("inside error");
									ret = "error";
								} 
							}
					}
					
						 catch (Exception e) {
							 System.out.println("Client Not Communicating" + e);
								JSONArray responce1 = new JSONArray();
							//	responce1.put("clientfail");
								ret = "clientfail";
						e.printStackTrace();
					}

				
			return ret;

		}

		@Override
		public JSONArray MitreList(String fromDate, String toDate, String branchName, String deviceIP, String subtype) {
			
			return report_dao.MitreList(fromDate, toDate, branchName, deviceIP,subtype);
		}

		@Override
		public JSONArray getType() {
			// TODO Auto-generated method stub
			 return report_dao.getType();
		}

		@Override
		public JSONArray viewSubtype(String typeNameName1) {
			// TODO Auto-generated method stub
			return report_dao.viewSubtype(typeNameName1);
			 
		}

		@Override
		public JSONArray UserAuthenticationList(String fromDate, String toDate, String typeName, String subtype) {
			// TODO Auto-generated method stub
			return report_dao.UserAuthenticationList(fromDate,toDate,typeName,subtype);
		}

		@Override
		public JSONArray AnomalyList(String fromDate, String toDate, String branchName, String deviceIP) {
			// TODO Auto-generated method stub
			return report_dao.AnomalyList(fromDate,toDate,branchName,deviceIP);
		}

		@Override
		public JSONArray NetworkList(String fromDate, String toDate, String branchName, String deviceIP) {
			// TODO Auto-generated method stub
			return report_dao.NetworkList(fromDate,toDate,branchName,deviceIP);
		}

		@Override
		public JSONArray ActiveDirList(String fromDate, String toDate, String branchName, String deviceIP) {
			// TODO Auto-generated method stub
			return report_dao.ActiveDirList(fromDate,toDate,branchName,deviceIP);
		}

		@Override
		public JSONArray getBranchName(String branchName1) {
			// TODO Auto-generated method stub
			return report_dao.getBranchName(branchName1);
		}

		@Override
		public JSONArray RemediationList(String fromDate, String toDate, String branchName, String deviceIP) {
			// TODO Auto-generated method stub
			return report_dao.RemediationList(fromDate,toDate,branchName,deviceIP);
		}

		@Override
		public JSONArray ShareFileList(String fromDate, String toDate, String branchName, String deviceIP) {
			// TODO Auto-generated method stub
			return report_dao.ShareFileList(fromDate,toDate,branchName,deviceIP);
		}

		@Override
		public JSONArray getDNSip() {
			// TODO Auto-generated method stub
			return report_dao.getDNSip();
		}

		@Override
		public JSONArray DNSReportList(String fromDate, String toDate, String deviceIP, String subtypeName) {
			// TODO Auto-generated method stub
			return report_dao.DNSReportList(fromDate,toDate,deviceIP,subtypeName);
		}

		@Override
		public JSONArray getcomplianceIP() {
			// TODO Auto-generated method stub
			return report_dao.getcomplianceIP();
		}

		@Override
		public JSONArray ComplianceReportList(String fromDate, String toDate, String deviceIP, String typeName) {
			// TODO Auto-generated method stub
			return report_dao.ComplianceReportList(fromDate,toDate,deviceIP,typeName);
		}

		@Override
		public JSONArray ThreatCorrList(String fromDate, String toDate, String deviceIP) {
			// TODO Auto-generated method stub
			return report_dao.ThreatCorrList(fromDate,toDate,deviceIP);
		}

		@Override
		public JSONArray getAllDeviceIp() {
			// TODO Auto-generated method stub
			return report_dao.getAllDeviceIp();
		}

		@Override
		public JSONArray ActiveDirectoryList(String fromDate, String toDate, String deviceIP) {
			// TODO Auto-generated method stub
			return report_dao.ActiveDirectoryList(fromDate,toDate,deviceIP);
		}

		@Override
		public JSONArray UserEventReportList(String fromDate, String toDate, String userName, String deviceIP) {
			// TODO Auto-generated method stub
			return report_dao.UserEventReportList(fromDate,toDate,userName,deviceIP);
		}

		@Override
		public JSONArray EventLogReport(String user_name, String event_name) {
			// TODO Auto-generated method stub
			return report_dao.EventLogReport(user_name,event_name);
		}

		@Override
		public JSONArray getIpEvents() {
			// TODO Auto-generated method stub
			return  report_dao.getIpEvents();
		}

		@Override
		public JSONArray EvetsAlllisting(String fromDate, String toDate, String UserName, String DeviceIP) {
			// TODO Auto-generated method stub
			return report_dao.EvetsAlllisting(fromDate,toDate,UserName,DeviceIP);
		}

		@Override
		public JSONArray EvetsAssignlisting(String ip) {
			// TODO Auto-generated method stub
			return  report_dao.EvetsAssignlisting(ip);
		}

		@Override
		public JSONArray Showallip() {
			// TODO Auto-generated method stub
			return report_dao.Showallip();
		}

		@Override
		public JSONArray geteventsoccuredcount(String fromDate, String toDate, String device_ip) {
			// TODO Auto-generated method stub
			return report_dao.geteventsoccuredcount(fromDate,toDate,device_ip);
		}

		@Override
		public JSONArray SharefileListing777(String lastsevendays) {
			// TODO Auto-generated method stub
			return report_dao.SharefileListing777(lastsevendays);
		}

		@Override
		public String getBranch_createuser() {
			// TODO Auto-generated method stub
			return report_dao.getBranch_createuser();
		}

		@Override
		public JSONArray getBranchinNode() {
			// TODO Auto-generated method stub
			return report_dao.getBranchinNode();
		}
}
