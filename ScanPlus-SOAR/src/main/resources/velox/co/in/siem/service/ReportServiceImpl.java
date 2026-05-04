package velox.co.in.siem.service;

import org.json.JSONArray;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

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
		public JSONArray areachart() {
			// TODO Auto-generated method stub
			return report_dao.areachart();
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

}
