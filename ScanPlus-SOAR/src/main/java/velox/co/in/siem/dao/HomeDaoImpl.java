package velox.co.in.siem.dao;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpSession;

import org.hibernate.Criteria;
import org.hibernate.criterion.ProjectionList;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.hibernate.transform.Transformers;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import velox.co.in.siem.model.ManageUserScope;
import velox.co.in.siem.model.login_scanplus;

@Repository("home_dao")
@Transactional
public class HomeDaoImpl extends AbstractDao<Integer, login_scanplus> implements HomeDao {

	@Override
	public StringBuilder SideUserScopeList(String username, String contextPath, HttpServletRequest req) {
		System.out.println("username side bar  " + username);

		HttpSession session = req.getSession();
		String highlight = (String) session.getAttribute("highlight");
		if (highlight == null) {
			highlight = "NA";
		}
		System.out.println("Highlight Sidebar: " + highlight);
		StringBuilder sb = new StringBuilder();
		String valueDash = "Dashboards";
		String valueWhitelist = "Admin";
		String valueBlacklist = "Report";

		String sidebarvalues = "";
		try {

			ProjectionList proList = Projections.projectionList();
			proList.add(Projections.property("admin"), "admin");
			Criteria criteria = getSession().createCriteria(ManageUserScope.class)
					.add(Restrictions.eq("username", username)).setProjection(proList);

			ManageUserScope mp = (ManageUserScope) criteria
					.setResultTransformer(Transformers.aliasToBean(ManageUserScope.class)).uniqueResult();
			System.out.println("mp header values sidebar=" + mp);
			try {
				sidebarvalues = mp.getAdmin();
				session.setAttribute("sidebarvalues", sidebarvalues);
			} catch (Exception e) {
				System.out.println("exception e " + e);
			}
			System.out.println("admin header values " + sidebarvalues);

			if (sidebarvalues == "" || sidebarvalues == null || sidebarvalues == "") {
				System.out.println("In database if");
				sb.append("<a onclick='return setSidebar(\"Home\");' href='" + contextPath
						+ "/login/UserHome' class='dropdown-item preview-item' ><div class='preview-thumbnail'><div><img style='width:25px;height:25px' src='"
						+ contextPath
						+ "/resources/LoginPage/images/HomeDasborad.png'></div></div><div class='preview-item-content'><p class='preview-subject ellipsis mb-1'>Home</p></div></a>");
				sb.append("<div class='dropdown-divider'></div> ");
				sb.append("<a onclick='return setSidebar(\"Health\");' href='" + contextPath
						+ "/healthdashboard/healthdashboardhome' class='dropdown-item preview-item' ><div class='preview-thumbnail'><div><img style='width:25px;height:25px' src='"
						+ contextPath
						+ "/resources/LoginPage/images/HealthDas.png'></div></div><div class='preview-item-content'><p class='preview-subject ellipsis mb-1'>Health</p></div></a>");
				sb.append("<div class='dropdown-divider'></div> ");
				sb.append("<a  onclick='return setSidebar(\"Geograph\");'href='" + contextPath
						+ "/geographicaldashboard/geographicaldashboardhome' class='dropdown-item preview-item'><div class='preview-thumbnail'><div style='margin-left:-17%'><img style='width:35px;height:35px' src='"
						+ contextPath
						+ "/resources/LoginPage/images/Eventttt.png'></div></div><div class='preview-item-content'style='margin-left:-5%'><p class='preview-subject ellipsis mb-1' >All Event</p></div></a>");
				sb.append("<div class='dropdown-divider'></div> ");
				sb.append("<a  onclick='return setSidebar(\"Compliance\");'href='" + contextPath
						+ "/compliancedashboard/compliancedashboardhome' class='dropdown-item preview-item'><div class='preview-thumbnail'><div style='margin-left:-17%'><img style='width:35px;height:35px' src='"
						+ contextPath
						+ "/resources/LoginPage/images/Eventttt.png'></div></div><div class='preview-item-content'style='margin-left:-5%'><p class='preview-subject ellipsis mb-1' >Compliance Monitoring</p></div></a>");

				sb.append("<a  onclick='return setSidebar(\"Compliance\");'href='" + contextPath
						+ "/admin/customFilterDashboard' class='dropdown-item preview-item'><div class='preview-thumbnail'><div style='margin-left:-17%'><img style='width:35px;height:35px' src='"
						+ contextPath
						+ "/resources/LoginPage/images/Eventttt.png'></div></div><div class='preview-item-content'style='margin-left:-5%'><p class='preview-subject ellipsis mb-1' >Filter</p></div></a>");

				sb.append("<div class='dropdown-divider'></div> ");
				sb.append("<a  onclick='return setSidebar(\"device\");'href='" + contextPath
						+ "/devicetypedashboard/devicetypedashboardhome' class='dropdown-item preview-item'><div class='preview-thumbnail'><div style='margin-left:15%'><img style='width:23px;height:23px' src='"
						+ contextPath
						+ "/resources/LoginPage/images/DeviceFl.png'></div></div><div class='preview-item-content'><p class='preview-subject ellipsis mb-1'>Hosts</p></div></a>");
				sb.append("<a  onclick='return setSidebar(\"external_device\");'href='" + contextPath
						+ "/externaldevicedashboard/externaldevicedashboardhome' class='dropdown-item preview-item'><div class='preview-thumbnail'><div style='margin-left:15%'><img style='width:23px;height:23px' src='"
						+ contextPath
						+ "/resources/LoginPage/images/ObjectAccess.png'></div></div><div class='preview-item-content'><p class='preview-subject ellipsis mb-1'>Object Access</p></div></a>");
				sb.append("<a  onclick='return setSidebar(\"geoipmapping\");'href='" + contextPath
						+ "/dashboard/geoipmappingdashboardhome' class='dropdown-item preview-item'><div class='preview-thumbnail'><div style='margin-left:15%'><img style='width:23px;height:23px' src='"
						+ contextPath
						+ "/resources/LoginPage/images/ObjectAccess.png'></div></div><div class='preview-item-content'><p class='preview-subject ellipsis mb-1'>Geographical</p></div></a>");
				sb.append("<a  onclick='return setSidebar(\"active_directory\");'href='" + contextPath
						+ "/dashboard/activedirectoryhome' class='dropdown-item preview-item'><div class='preview-thumbnail'><div style='margin-left:-8%'><img style='width:35px;height:35px' src='"
						+ contextPath
						+ "/resources/LoginPage/images/ActiveDirectory.png'></div></div><div class='preview-item-content' style='margin-left: -11px;'><p class='preview-subject ellipsis mb-1'>Active Directory</p></div></a>");
				sb.append("<a  onclick='return setSidebar(\"active_directory\");'href='" + contextPath
						+ "/dashboard/rcadashboardhome' class='dropdown-item preview-item'><div class='preview-thumbnail'><div style='margin-left:-8%'><img style='width:35px;height:35px' src='"
						+ contextPath
						+ "/resources/LoginPage/images/Eventttt.png'></div></div><div class='preview-item-content' style='margin-left: -11px;'><p class='preview-subject ellipsis mb-1'>RCA Dashboard</p></div></a>");

//				sb.append("</div>");
//
//				sb.append("</li>");

//				/* For Appl Whitelisting */
//
//				
//				
//					sb.append("<li class='nav-item nav-settings d-none d-lg-block'>");
//				
//				sb.append("<a href='" + contextPath + "/healthdashboard/healthdashboardadmin' class='nav-link'><i class='mdi mdi-account-settings-variant'></i></a>");
//
//				sb.append("</li>");

			} else {

				/* For Dashboard */
				if (sidebarvalues.contains("Home-Dashboard") || sidebarvalues.contains("Health-Dashboard")
						|| sidebarvalues.contains("Compliance-Dashboard")
						|| sidebarvalues.contains("Deviceetype-Dashboard")
						|| sidebarvalues.contains("ExternalDevice-Dashboard")
						|| sidebarvalues.contains("Geographical-Dashboard")) {
					System.out.println("insdie else part");

//					sb.append("<ul class='navbar-nav navbar-nav-right'>");
//					if (highlight.contentEquals("Dashboards") || highlight.equalsIgnoreCase("Dashboards")) {
//						sb.append("<li class='nav-item dropdown d-none d-lg-block' style='background-color: #071b2d;'>");
//					} else {
//						sb.append("<li class='nav-item dropdown d-none d-lg-block'>");
//					}

//					sb.append("<li class='nav-item dropdown d-none d-lg-block'>");
//					sb.append(
//							"<a href='#' data-toggle='dropdown' id='createbuttonDropdown' aria-expanded='false'  class='nav-link btn btn-success create-new-button' onclick='return setSidebar(\""
//									+ valueDash
//									+ "\");'>Dashboards</a>");
//					sb.append("<div aria-labelledby='createbuttonDropdown' class='dropdown-menu dropdown-menu-right navbar-dropdown preview-list'>");
//					sb.append("<h6 class='p-3 mb-0'>Dashboards</h6>");
//					sb.append("<div class='dropdown-divider'></div>");

					// setSidebar("Dashboards",req);
					if (sidebarvalues.contains("Home-Dashboard")) {
						sb.append("<a onclick='return setSidebar(\"Home\");' href='" + contextPath
								+ "/login/UserHome' class='dropdown-item preview-item' ><div class='preview-thumbnail'><div><img style='width:25px;height:25px' src='"
								+ contextPath
								+ "/resources/LoginPage/images/HomeDasborad.png'></div></div><div class='preview-item-content'><p class='preview-subject ellipsis mb-1'>Home</p></div></a>");
					}
					if (sidebarvalues.contains("Health-Dashboard")) {
						sb.append("<a  onclick='return setSidebar(\"Health\");' href='" + contextPath
								+ "/healthdashboard/healthdashboardhome' class='dropdown-item preview-item' ><div class='preview-thumbnail'><div><img style='width:25px;height:25px' src='"
								+ contextPath
								+ "/resources/LoginPage/images/HealthDas.png'></div></div><div class='preview-item-content'><p class='preview-subject ellipsis mb-1'>Health</p></div></a>");
						sb.append("<div class='dropdown-divider'></div> ");
					}

					if (sidebarvalues.contains("Geographic-Dashboard")) {
						sb.append("<a onclick='return setSidebar(\"Geograph\");' href='" + contextPath
								+ "/geographicaldashboard/geographicaldashboardhome' class='dropdown-item preview-item'><div class='preview-thumbnail'><div style='margin-left:-17%'><img style='width:35px;height:35px' src='"
								+ contextPath
								+ "/resources/LoginPage/images/Eventttt.png'></div></div><div class='preview-item-content' style='margin-left:-5%'><p class='preview-subject ellipsis mb-1'>All Event</p></div></a>");
						sb.append("<div class='dropdown-divider'></div> ");
					}
					if (sidebarvalues.contains("Compliance-Dashboard")) {
						sb.append("<a  onclick='return setSidebar(\"Compliance\");'href='" + contextPath
								+ "/compliancedashboard/compliancedashboardhome' class='dropdown-item preview-item'><div class='preview-thumbnail'><div style='margin-left:-17%'><img style='width:35px;height:35px' src='"
								+ contextPath
								+ "/resources/LoginPage/images/Eventttt.png'></div></div><div class='preview-item-content'style='margin-left:-5%'><p class='preview-subject ellipsis mb-1' >Compliance Monitoring</p></div></a>");

						sb.append("<a  onclick='return setSidebar(\"Compliance\");'href='" + contextPath
								+ "/admin/customFilterDashboard' class='dropdown-item preview-item'><div class='preview-thumbnail'><div style='margin-left:-17%'><img style='width:35px;height:35px' src='"
								+ contextPath
								+ "/resources/LoginPage/images/Eventttt.png'></div></div><div class='preview-item-content'style='margin-left:-5%'><p class='preview-subject ellipsis mb-1' >Filter</p></div></a>");

						sb.append("<div class='dropdown-divider'></div> ");
						sb.append("<a  onclick='return setSidebar(\"active_directory\");'href='" + contextPath
								+ "/dashboard/activedirectoryhome' class='dropdown-item preview-item'><div class='preview-thumbnail'><div style='margin-left:-8%'><img style='width:35px;height:35px' src='"
								+ contextPath
								+ "/resources/LoginPage/images/ActiveDirectory.png'></div></div><div class='preview-item-content' style='margin-left: -11px;'><p class='preview-subject ellipsis mb-1'>Active Directory</p></div></a>");
						sb.append("<a  onclick='return setSidebar(\"active_directory\");'href='" + contextPath
								+ "/dashboard/rcadashboardhome' class='dropdown-item preview-item'><div class='preview-thumbnail'><div style='margin-left:-8%'><img style='width:35px;height:35px' src='"
								+ contextPath
								+ "/resources/LoginPage/images/Eventttt.png'></div></div><div class='preview-item-content' style='margin-left: -11px;'><p class='preview-subject ellipsis mb-1'>RCA Dashboard</p></div></a>");

					}

					if (sidebarvalues.contains("Deviceetype-Dashboard")) {
						sb.append("<a onclick='return setSidebar(\"device\");' href='" + contextPath
								+ "/devicetypedashboard/devicetypedashboardhome' class='dropdown-item preview-item'><div class='preview-thumbnail'><div style='margin-left:15%'><img style='width:30px;height:30px' src='"
								+ contextPath
								+ "/resources/LoginPage/images/DeviceFl.png'></div></div><div class='preview-item-content'><p class='preview-subject ellipsis mb-1'>Hosts</p></div></a>");
						// Device Type

					}
					if (sidebarvalues.contains("ExternalDevice-Dashboard")) {
						sb.append("<a  onclick='return setSidebar(\"external_device\");'href='" + contextPath
								+ "/externaldevicedashboard/externaldevicedashboardhome' class='dropdown-item preview-item'><div class='preview-thumbnail'><div style='margin-left:15%'><img style='width:25px;height:25px' src='"
								+ contextPath
								+ "/resources/LoginPage/images/ObjectAccess.png'></div></div><div class='preview-item-content'><p class='preview-subject ellipsis mb-1'>Object Access</p></div></a>");
					}
					if (sidebarvalues.contains("Geographical-Dashboard")) {
						sb.append("<a  onclick='return setSidebar(\"geoipmapping\");'href='" + contextPath
								+ "/dashboard/geoipmappingdashboardhome' class='dropdown-item preview-item'><div class='preview-thumbnail'><div style='margin-left:15%'><img style='width:23px;height:23px' src='"
								+ contextPath
								+ "/resources/LoginPage/images/ObjectAccess.png'></div></div><div class='preview-item-content'><p class='preview-subject ellipsis mb-1'>Geographical</p></div></a>");
					}
//					sb.append("</div>");
				}
//				sb.append("</li>");

			}

		} catch (Exception e) {
			e.printStackTrace();
		}

		return sb;
	}

	@Override
	public StringBuilder HeaderUserScopeList(String username, String contextPath, HttpServletRequest req) {
		HttpSession session = req.getSession();
		String highlight = (String) session.getAttribute("highlight");
		System.out.println("username for selection" + username);
		StringBuilder sb = new StringBuilder();

		System.out.println("Highlight Sidebar: " + highlight);
		String valueMast = "Admin";
		String valueATMMast = "Report";

		String sidebarvalues = "";
		try {

			ProjectionList proList = Projections.projectionList();
			proList.add(Projections.property("admin"), "admin");
			Criteria criteria = getSession().createCriteria(ManageUserScope.class)
					.add(Restrictions.eq("username", username)).setProjection(proList);

			ManageUserScope mp = (ManageUserScope) criteria
					.setResultTransformer(Transformers.aliasToBean(ManageUserScope.class)).uniqueResult();
			System.out.println("mp header values header=" + mp);
			try {
				sidebarvalues = mp.getAdmin();
				session.setAttribute("sidebarvalues", sidebarvalues);
			} catch (Exception e) {
				System.out.println("exception e " + e);
			}
			System.out.println("admin header values " + sidebarvalues);

			if (sidebarvalues == "" || sidebarvalues == null || sidebarvalues == "") {
				// sb.append("<div id='report' style='display:none'>");

				if (highlight.contentEquals("Report") || highlight.equalsIgnoreCase("Report")) {
					sb.append(
							"<ul class='nav nav-pills nav-sidebar flex-column' data-widget='treeview' role='menu' data-accordion='false'>");

					sb.append("<li class='nav-item'>");

					sb.append(
							"<a href='#ui-basic'  class='nav-link active'> <i class='nav-icon fas fa-tachometer-alt'></i><p>Report<i class='right fas fa-angle-left'></i></p></a>");
//					sb.append("<div class='collapse' id='ui-basic'>");
					sb.append("<ul class='nav nav-treeview'>");
//					sb.append("<li class='nav-item'>");
					sb.append("<li class='nav-item'><a  class='nav-link' href='" + contextPath
							+ "/report/logreport'><i class='far fa-circle nav-icon'></i> <p>Log Report</p></a></li>");
					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
							+ "/report/policylog'><i class='far fa-circle nav-icon'></i> <p>Threat Report</p></a></li>");
					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
							+ "/report/severitylog'><i class='far fa-circle nav-icon'></i> <p>Severity Report</p></a></li>");

					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
							+ "/report/mitrelog'><i class='far fa-circle nav-icon'></i> <p>MITRE Report</p></a></li>");
					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
							+ "/report/anomalylog'><i class='far fa-circle nav-icon'></i> <p>Anomaly Detection Report</p></a></li>");
					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
							+ "/report/networklog'><i class='far fa-circle nav-icon'></i> <p>Network Traffic Report</p></a></li>");
					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
							+ "/report/activedirlog'><i class='far fa-circle nav-icon'></i> <p>Active Directory Report</p></a></li>");
					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
							+ "/report/userEventreport'><i class='far fa-circle nav-icon'></i> <p>User Events Report</p></a></li>");
					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
							+ "/report/sharefilelog' style='height: fit-content;'><i class='far fa-circle nav-icon'></i> <p>Shared files access and authorization monitoring</p></a></li>");
					/*
					 * sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath +
					 * "/report/remediationlog'><i class='far fa-circle nav-icon'></i> <p>Remediation Reports</p></a></li>"
					 * );
					 */
					sb.append("<li class='nav-item'><a  class='nav-link' href='" + contextPath
							+ "/report/threatcorrreport'><i class='far fa-circle nav-icon'></i> <p>Threat Correlation Report</p></a></li>");
					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
							+ "/report/dnsreportlog'><i class='far fa-circle nav-icon'></i> <p>DNS Reports</p></a></li>");
					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
							+ "/report/compliancereportlog' style='height: fit-content;'><i class='far fa-circle nav-icon'></i> <p>Remediation Recommendations Reports</p></a></li>");
					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
							+ "/report/useractivityreport'><i class='far fa-circle nav-icon'></i> <p>User Activity Report</p></a></li>");
					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
							+ "/report/userauthenticationreport' style='height: fit-content;'><i class='far fa-circle nav-icon'></i> <p>User Authentication Report</p></a></li>");
					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
							+ "/report/actiontakenreport'><i class='far fa-circle nav-icon'></i> <p>Action Taken Report</p></a></li>");

//					sb.append("<li class='nav-item'><a  class='nav-link' href='" + contextPath
//							+ "/report/misreport'><i class='far fa-circle nav-icon'></i> <p>MIS Report</p></a></li>");

					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
							+ "/report/maliciousnetwork' style='height: fit-content;'><i class='far fa-circle nav-icon'></i> <p>Malicious Network Communication Report</p></a></li>");
					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
							+ "/report/filedeletionalert' style='height: fit-content;'><i class='far fa-circle nav-icon'></i> <p>File deletion alerts and user identification Report</p></a></li>");
					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
							+ "/report/usereventlog'><i class='far fa-circle nav-icon'></i> <p>User Audit Report</p></a></li>");

					//
					sb.append("</ul>");
//					sb.append("</div>");
					sb.append("</li>");
					sb.append("</ul>");

				}
				/* For Admin */
				// sb.append("<div id='admin' style='display:none'>");
				if (highlight.contentEquals("Admin") || highlight.equalsIgnoreCase("Admin")) {
					sb.append(
							"<ul class='nav nav-pills nav-sidebar flex-column' data-widget='treeview' role='menu' data-accordion='false'>");

					sb.append("<li class='nav-item'>");

					/*
					 * sb.append(
					 * "<a href='#ui-basic'  class='nav-link active'> <i class='nav-icon fas fa-tachometer-alt'></i><p>Admin<i class='right fas fa-angle-left'></i></p></a>"
					 * );
					 */
//					sb.append("<div class='collapse' id='ui-basic'>");
					sb.append("<ul class='nav nav-treeview'>");
//					sb.append("<li class='nav-item'>");

					sb.append("<li class='nav-item'><a  class='nav-link' href='" + contextPath
							+ "/admin/adminuser'><i class='far fa-circle nav-icon'></i> <p>Create Application User</p></a></li>");
					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
							+ "/admin/adminviewuser'><i class='far fa-circle nav-icon'></i> <p>View Application User</p></a></li>");

					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
							+ "/Tenant/CreateUser1'><i class='far fa-circle nav-icon'></i> <p>Create User</p></a></li>");

					/*
					 * sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath +
					 * "/report/CaseReport'><i class='far fa-circle nav-icon'></i> <p>Case Report</p></a></li>"
					 * );
					 */

					sb.append(
							"<a href='#ui-basic'  class='nav-link active'><p>playbook<i class='right fas fa-angle-left'></i></p></a>");
					sb.append(
							"<a href='#ui-basic'  class='nav-link active'><p>API INTEGRETION<i class='right fas fa-angle-left'></i></p></a>");
//					
					sb.append("<ul class='nav nav-treeview'>");

					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
							+ "/admin/adminaddnode'><i class='far fa-circle nav-icon'></i> <p>Add Node</p></a></li>");
					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
							+ "/admin/adminviewnode'><i class='far fa-circle nav-icon'></i> <p>View Node</p></a></li>");
					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
							+ "/admin/adminconnector'><i class='far fa-circle nav-icon'></i> <p>Connectors</p></a></li>");

					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
							+ "/admin/adminviewnbulkupload'><i class='far fa-circle nav-icon'></i> <p>Upload Device Data</p></a></li>");

					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
							+ "/admin/adminSourceIpBulkupload'><i class='far fa-circle nav-icon'></i> <p>Upload Blacklisted IP Data</p></a></li>");

					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
							+ "/Playbook/CreatePlaybook'><i class='far fa-circle nav-icon'></i> <p>Playbook</p></a></li>");

					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
							+ "/admin/adminapiinteg'><i class='far fa-circle nav-icon'></i> <p>API Integeretion</p></a></li>");
					sb.append("</ul>");

					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
							+ "/Escalation/Escalationmatrix1'><i class='far fa-circle nav-icon'></i> <p>Escalation Matrix</p></a></li>");

					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
							+ "/Tenant/CreateTenant1'><i class='far fa-circle nav-icon'></i> <p>Create Tenant</p></a></li>");

					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
							+ "/Backup/backupConfig1'><i class='far fa-circle nav-icon'></i> <p>Backup Config</p></a></li>");

					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
							+ "/TIP/TIP1'><i class='far fa-circle nav-icon'></i> <p>TIP</p></a></li>");

					/*
					 * sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath +
					 * "/addEventSource/AddEventSrc1'><i class='far fa-circle nav-icon'></i> <p>Add Event Source</p></a></li>"
					 * );
					 */
					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
							+ "/admin/adminviewSourceIP'><i class='far fa-circle nav-icon'></i> <p>View Blacklisted IP</p></a></li>");
//					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
//							+ "/admin/adminviewnbulkuploadmitrerule'><i class='far fa-circle nav-icon'></i> <p>Upload Mitre Rule Data</p></a></li>");
					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
							+ "/admin/adminalertconfig'><i class='far fa-circle nav-icon'></i> <p>Alert Config</p></a></li>");
					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
							+ "/admin/adminmailconfig'><i class='far fa-circle nav-icon'></i> <p>Mail Config</p></a></li>");
					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
							+ "/admin/adminsmsconfig'><i class='far fa-circle nav-icon'></i> <p>SMS Config</p></a></li>");
					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
							+ "/admin/adminaddbranch'><i class='far fa-circle nav-icon'></i> <p>Add Branch</p></a></li>");
					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
							+ "/admin/adminsetnotification'><i class='far fa-circle nav-icon'></i> <p>Set Notification</p></a></li>");
					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
							+ "/admin/adminaddfilter'><i class='far fa-circle nav-icon'></i> <p>Add Filter</p></a></li>");
					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
							+ "/admin/adminaddrule'><i class='far fa-circle nav-icon'></i> <p>Add Rule</p></a></li>");
					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
							+ "/admin/QueryBuilder'><i class='far fa-circle nav-icon'></i> <p>Query Builder</p></a></li>");

					/*
					 * sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath +
					 * "/admin/adminaddGroup'><i class='far fa-circle nav-icon'></i> <p>Add Group</p></a></li>"
					 * );
					 */
					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
							+ "/admin/adminviewrule'><i class='far fa-circle nav-icon'></i> <p>View Rule</p></a></li>");
					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
							+ "/admin/adminaddaction1'><i class='far fa-circle nav-icon'></i> <p>Add Action</p></a></li>");
					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
							+ "/admin/adminaddlic'><i class='far fa-circle nav-icon'></i> <p>License</p></a></li>");
					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
							+ "/admin/adminsetTicket'><i class='far fa-circle nav-icon'></i> <p>Set Ticket Action</p></a></li>");
					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
							+ "/admin/adminsetdashboard'><i class='far fa-circle nav-icon'></i> <p>Data Retention Period</p></a></li>");

//					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
//							+ "/admin/LPie_level'><i class='far fa-circle nav-icon'></i> <p>Set Levels</p></a></li>");

					/*
					 * sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath +
					 * "/admin/adminsetscanning'><i class='far fa-circle nav-icon'></i> <p>Compliance Monitoring</p></a></li>"
					 * );
					 */

					/*
					 * sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath +
					 * "/admin/customFilterDashboard'><i class='far fa-circle nav-icon'></i> <p>Filter</p></a></li>"
					 * );
					 */

					/*
					 * sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath +
					 * "/admin/adminviewruledesc'><i class='far fa-circle nav-icon'></i> <p>View Events Details</p></a></li>"
					 * );
					 */

					sb.append("</ul>");
//					sb.append("</div>");
					sb.append("</li>");
					sb.append("</ul>");
//					sb.append("<ul class='nav'>");
//
//					sb.append("<li class='nav-item menu-items'>");
//
//					sb.append(
//							"<a href='#ui-basic' data-toggle='collapse' aria-controls='ui-basic' aria-expanded='false' class='nav-link'><span class='menu-icon'><i class='mdi mdi-speedometer'></i></span><span class='menu-title'>Admin</span><i class='menu-arrow'></i></a>");
//					sb.append("<div class='collapse' id='ui-basic'>");
//					sb.append("<ul class='nav flex-column sub-menu'>");
//					sb.append("<li class='nav-item'>");
//
//					sb.append("<li class='nav-item'><a  class='nav-link' href='" + contextPath
//							+ "/admin/adminuser'><div><img style='width:20px;height:20px' src='" + contextPath
//							+ "/resources/LoginPage/images/Createapplication.png'></div>&nbsp;Create Application User</a></li>");
//					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
//							+ "/admin/adminviewuser'><div><img style='width:20px;height:20px' src='" + contextPath
//							+ "/resources/LoginPage/images/viewapplication.png'></div>&nbsp;View Application User</a></li>");
//					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
//							+ "/admin/adminaddnode'><div><img style='width:20px;height:20px' src='" + contextPath
//							+ "/resources/LoginPage/images/Addnode.png'></div>&nbsp;Add Node</a></li>");
//					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
//							+ "/admin/adminviewnode'><div><img style='width:20px;height:20px' src='" + contextPath
//							+ "/resources/LoginPage/images/Viewnode.png'></div>&nbsp;View Node</a></li>");
//					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
//							+ "/admin/adminviewnbulkupload'><div><img style='width:20px;height:20px' src='"
//							+ contextPath
//							+ "/resources/LoginPage/images/UploadDevice.png'></div>&nbsp;Upload Device Data</a></li>");
//					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
//							+ "/admin/adminviewnbulkuploadmitrerule'><div><img style='width:20px;height:20px' src='"
//							+ contextPath
//							+ "/resources/LoginPage/images/UploadDevice.png'></div>&nbsp;Upload Mitre Rule Data</a></li>");
//					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
//							+ "/admin/adminalertconfig'><div><img style='width:20px;height:20px' src='" + contextPath
//							+ "/resources/LoginPage/images/AlertConfig.png'></div>&nbsp;Alert Config</a></li>");
//					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
//							+ "/admin/adminmailconfig'><div><img style='width:20px;height:20px' src='" + contextPath
//							+ "/resources/LoginPage/images/Mailconfig.png'></div>&nbsp;Mail Config</a></li>");
//					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
//							+ "/admin/adminaddbranch'><div><img style='width:20px;height:20px' src='" + contextPath
//							+ "/resources/LoginPage/images/AddBranch.png'></div>&nbsp;Add Branch</a></li>");
//					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
//							+ "/admin/adminsetnotification'> <div><img style='width:20px;height:20px' src='"
//							+ contextPath
//							+ "/resources/LoginPage/images/Sentnotification.png'></div>&nbsp;Set Notification</a></li>");
//					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
//							+ "/admin/adminaddrule'><div><img style='width:20px;height:20px' src='" + contextPath
//							+ "/resources/LoginPage/images/AddRule.png'></div>&nbsp;Add Rule</a></li>");
//					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
//							+ "/admin/adminviewrule'><div><img style='width:20px;height:20px' src='" + contextPath
//							+ "/resources/LoginPage/images/Viewrule.png'></div>&nbsp;View Rule</a></li>");
//					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
//							+ "/admin/adminaddaction1'><div><img style='width:20px;height:20px' src='" + contextPath
//							+ "/resources/LoginPage/images/addaction.png'></div>&nbsp;Add Action</a></li>");
//					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
//							+ "/admin/adminsetTicket'><div><img style='width:20px;height:20px' src='" + contextPath
//							+ "/resources/LoginPage/images/addaction.png'></div>&nbsp;Set Ticket Action</a></li>");
//					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
//							+ "/admin/adminsetdashboard'><div><img style='width:20px;height:20px' src='" + contextPath
//							+ "/resources/LoginPage/images/addaction.png'></div>&nbsp;Data Retention Period</a></li>");
//					
//					sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
//							+ "/admin/adminsetscanning'><div><img style='width:20px;height:20px' src='" + contextPath
//							+ "/resources/LoginPage/images/addaction.png'></div>&nbsp;Compliance Monitoring</a></li>");
//					
//					sb.append("</ul>");
//					sb.append("</div>");
//					sb.append("</li>");
//					sb.append("</ul>");

				}
			} else {
				/* Header */
				/* For Master */
//				if (highlight.contentEquals("Admin") || highlight.equalsIgnoreCase("Admin")) {
				if ("Admin".equalsIgnoreCase(highlight)) {

					if (sidebarvalues.contains("CreateApplicationUser") || sidebarvalues.contains("ViewApplicationUser")
							|| sidebarvalues.contains("AddNode") || sidebarvalues.contains("ViewNode")
							|| sidebarvalues.contains("CreateUser") || sidebarvalues.contains("ADIntegration")
							|| sidebarvalues.contains("UploadDevice") || sidebarvalues.contains("VAIntegration")
							|| sidebarvalues.contains("Forwarder") || sidebarvalues.contains("APIIntegration")
							|| sidebarvalues.contains("FilterRuleMaster") || sidebarvalues.contains("Backuponfig")
							|| sidebarvalues.contains("SMSMConfig") || sidebarvalues.contains("License")
							|| sidebarvalues.contains("AddLogSource") || sidebarvalues.contains("Connectors")
							|| sidebarvalues.contains("Playbook") || sidebarvalues.contains("eMatrix")
							|| sidebarvalues.contains("UploadBlacklistedIPData")
							|| sidebarvalues.contains("QueryBuilder") || sidebarvalues.contains("tip")
							|| sidebarvalues.contains("cTenant") || sidebarvalues.contains("ShortListedip")
							|| sidebarvalues.contains("AlertConfig") || sidebarvalues.contains("ViewRule")
							|| sidebarvalues.contains("AddAction") || sidebarvalues.contains("AddRule")
							|| sidebarvalues.contains("MailConfig") || sidebarvalues.contains("AddBranch")
							|| sidebarvalues.contains("SetNotification") || sidebarvalues.contains("Setparameter")
							|| sidebarvalues.contains("ViewRuleDesc") || sidebarvalues.contains("SetTicketAction")
							|| sidebarvalues.contains("setscanning") || sidebarvalues.contains("Set_Levels")
							|| sidebarvalues.contains("apiiiIntegratn"))

					{
						sb.append(
								"<ul class='nav nav-pills nav-sidebar flex-column' data-widget='treeview' role='menu' data-accordion='false'>");

						if (sidebarvalues.contains("CreateApplicationUser")
								|| sidebarvalues.contains("ViewApplicationUser") || sidebarvalues.contains("CreateUser")

								|| sidebarvalues.contains("ADIntegration") || sidebarvalues.contains("VAIntegration")
								|| sidebarvalues.contains("Forwarder")) {
							sb.append(
									"<li class='nav-item menu-is-opening' data-widget='treeview' role='menu' data-accordion='false'>");

							sb.append(
									"<a href='#ui-basic'  class='nav-link active'> <i class='nav-icon fas fa-tachometer-alt'></i><p>User<i class='right fas fa-angle-left'></i></p></a>");

							sb.append("<ul class='nav nav-treeview'>");
							if (sidebarvalues.contains("CreateApplicationUser")) {
								sb.append("<li class='nav-item'><a  class='nav-link' href='" + contextPath
										+ "/admin/adminuser'><i class='far fa-circle nav-icon'></i> <p>Create Application User</p></a></li>");
							}
							if (sidebarvalues.contains("ViewApplicationUser")) {
								sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
										+ "/admin/adminviewuser'><i class='far fa-circle nav-icon'></i> <p>View Application User</p></a></li>");

							}

							if (sidebarvalues.contains("ADIntegration")) {

								sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
										+ "/admin/AdAuthentication'><i class='far fa-circle nav-icon'></i> <p>AD Integration</p></a></li>");

							}

							if (sidebarvalues.contains("Forwarder")) {

								sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
										+ "/admin/forwarder'><i class='far fa-circle nav-icon'></i> <p>Forwarder</p></a></li>");

							}

							if (sidebarvalues.contains("APIIntegration")) {

								sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
										+ "/API/apiIntegration'><i class='far fa-circle nav-icon'></i> <p>API Integration</p></a></li>");
							}

							sb.append("</ul>");
							sb.append("</li>");
						}
						if (sidebarvalues.contains("ViewNode") || sidebarvalues.contains("AddNode")) {
							sb.append(
									"<li class='nav-item menu-is-opening' data-widget='treeview' role='menu' data-accordion='false'>");

							sb.append(
									"<a href='#ui-basic'  class='nav-link active'> <i class='nav-icon fas fa-tachometer-alt'></i><p>Node<i class='right fas fa-angle-left'></i></p></a>");
							sb.append("<ul class='nav nav-treeview'>");
							if (sidebarvalues.contains("AddNode")) {

								sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
										+ "/admin/adminaddnode'><i class='far fa-circle nav-icon'></i> <p>Add Node</p></a></li>");
							}

							if (sidebarvalues.contains("ViewNode")) {
								sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
										+ "/admin/adminviewnode'><i class='far fa-circle nav-icon'></i> <p>View Node</p></a></li>");
							}

							sb.append("</ul>");
							sb.append("</li>");
						}
						if (sidebarvalues.contains("AddRule") || sidebarvalues.contains("ViewRule")
								|| sidebarvalues.contains("FilterRuleMaster")) {

							sb.append(
									"<li class='nav-item menu-is-opening' data-widget='treeview' role='menu' data-accordion='false'>");
							sb.append(
									"<a href='#ui-basic'  class='nav-link active'> <i class='nav-icon fas fa-tachometer-alt'></i><p>Rule Master<i class='right fas fa-angle-left'></i></p></a>");
							sb.append("<ul class='nav nav-treeview'>");

							if (sidebarvalues.contains("FilterRuleMaster")) {

								sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
										+ "/admin/FilterRuleMaster'><i class='far fa-circle nav-icon'></i> <p>View Rule Master</p></a></li>");
							}

							sb.append("</ul>");
							sb.append("</li>");
						}

						/** // */
						if (sidebarvalues.contains("Backuponfig") || sidebarvalues.contains("AlertConfig")
								|| sidebarvalues.contains("MailConfig")) {
							sb.append(
									"<li class='nav-item menu-is-opening' data-widget='treeview' role='menu' data-accordion='false'>");

							sb.append(
									"<a href='#ui-basic'  class='nav-link active'> <i class='nav-icon fas fa-tachometer-alt'></i><p>Config<i class='right fas fa-angle-left'></i></p></a>");

							sb.append("<ul class='nav nav-treeview'>");

							if (sidebarvalues.contains("MailConfig")) {
								sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
										+ "/admin/adminmailconfig'><i class='far fa-circle nav-icon'></i> <p>Mail Config</p></a></li>");
							}

							sb.append("</ul>");
							sb.append("</li>");
						}

						if (sidebarvalues.contains("AddBranch") || sidebarvalues.contains("apintegretion")
								|| sidebarvalues.contains("AddFilter") || sidebarvalues.contains("AddAction")
								|| sidebarvalues.contains("License") || sidebarvalues.contains("UploadDevice")
								|| sidebarvalues.contains("AddLogSource") || sidebarvalues.contains("Connectors")
								|| sidebarvalues.contains("QueryBuilder") || sidebarvalues.contains("UploadDevice")
								|| sidebarvalues.contains("UploadBlacklistedIPData")
								|| sidebarvalues.contains("Playbook") || sidebarvalues.contains("Forwarder")
								|| sidebarvalues.contains("syslog")) {
							sb.append(
									"<li class='nav-item menu-is-opening' data-widget='treeview' role='menu' data-accordion='false'>");

							sb.append(
									"<a href='#ui-basic'  class='nav-link active'> <i class='nav-icon fas fa-tachometer-alt'></i><p>Master<i class='right fas fa-angle-left'></i></p></a>");

							sb.append("<ul class='nav nav-treeview'>");
							if (sidebarvalues.contains("AddBranch")) {
								sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
										+ "/admin/adminaddbranch'><i class='far fa-circle nav-icon'></i> <p>Add Branch</p></a></li>");
							}

							if (sidebarvalues.contains("AddLogSource")) {
								/*
								 * sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath +
								 * "/admin/adminaddGroup'><i class='far fa-circle nav-icon'></i> <p>Add Group</p></a></li>"
								 * );
								 */
								sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
										+ "/admin/AddLogSource'><i class='far fa-circle nav-icon'></i> <p>Add Log Source</p></a></li>");
							}

							if (sidebarvalues.contains("Connectors")) {

								sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
										+ "/admin/adminconnector'><i class='far fa-circle nav-icon'></i> <p>Connectors</p></a></li>");
							}

							if (sidebarvalues.contains("Playbook")) {
								sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
										+ "/Playbook/CreatePlaybook'><i class='far fa-circle nav-icon'></i> <p>Playbook</p></a></li>");
								sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
										+ "/API/apiIntegration'><i class='far fa-circle nav-icon'></i> <p>API Integration</p></a></li>");
								sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
										+ "/admin/forwarder'><i class='far fa-circle nav-icon'></i> <p>Forwarder</p></a></li>");
								sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
										+ "/admin/AddLogSource'><i class='far fa-circle nav-icon'></i> <p>Add SysLog</p></a></li>");
							}

							sb.append("</ul>");
							sb.append("</li>");
						}

						if (sidebarvalues.contains("ViewRuleDesc") || sidebarvalues.contains("SetTicketAction")
								|| sidebarvalues.contains("Setparameter")) {
							sb.append(
									"<li class='nav-item menu-is-opening' data-widget='treeview' role='menu' data-accordion='false'>");

							sb.append(
									"<a href='#ui-basic'  class='nav-link active'> <i class='nav-icon fas fa-tachometer-alt'></i><p>Dashboard retention period<i class='right fas fa-angle-left'></i></p></a>");

							sb.append("<ul class='nav nav-treeview'>");

							if (sidebarvalues.contains("ViewRuleDesc")) {

							}

							if (sidebarvalues.contains("Setparameter")) {
								sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
										+ "/admin/adminsetdashboard'><i class='far fa-circle nav-icon'></i> <p>Data Retention Period</p></a></li>");
							}

							if (sidebarvalues.contains("setscanning")) {

							}
							if (sidebarvalues.contains("setscanning")) {

							}
							sb.append("</ul>");
							sb.append("</li>");
						}

						if (sidebarvalues.contains("Set_Levels")) {
							sb.append(
									"<li class='nav-item menu-is-opening' data-widget='treeview' role='menu' data-accordion='false'>");

							sb.append(
									"<a href='#ui-basic'  class='nav-link active'> <i class='nav-icon fas fa-tachometer-alt'></i><p>Set Levels<i class='right fas fa-angle-left'></i></p></a>");

							sb.append("<ul class='nav nav-treeview'>");

							if (sidebarvalues.contains("Set_Levels")) {
								sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
										+ "/admin/LPie_level'><i class='far fa-circle nav-icon'></i> <p>Set Levels</p></a></li>");
							}

							sb.append("</ul>");
							sb.append("</li>");
						}

					}
				}

//					else {
//					if (sidebarvalues.contains("LogReport") || sidebarvalues.contains("ThreatReport")
//							|| sidebarvalues.contains("SeverityReport") || sidebarvalues.contains("UserWiseReport")
//							|| sidebarvalues.contains("UserActivityReport")
//							|| sidebarvalues.contains("FileDeletionReport")
//						    || sidebarvalues.contains("MitreReport")
//							|| sidebarvalues.contains("UserAuthenticationReport")
//							|| sidebarvalues.contains("AnomalyReport") || sidebarvalues.contains("NetworkReport")
//							|| sidebarvalues.contains("ThreatCorrelationReport")
//							|| sidebarvalues.contains("compliancemonitoring")
//							|| sidebarvalues.contains("RemediationReport") || sidebarvalues.contains("ShareFileReport")
//							|| sidebarvalues.contains("DnsReport"))
//					
//
//					{
//
//
//						sb.append(
//								"<ul class='nav nav-pills nav-sidebar flex-column' data-widget='treeview' role='menu' data-accordion='false'>");
//
//						sb.append("<li class='nav-item'>");
//
//						sb.append(
//								"<a href='#ui-basic'  class='nav-link active'> <i class='nav-icon fas fa-tachometer-alt'></i><p>Report<i class='right fas fa-angle-left'></i></p></a>");
////						sb.append("<div class='collapse' id='ui-basic'>");
//						sb.append("<ul class='nav nav-treeview'>");
////						sb.append("<li class='nav-item'>");
//						if (sidebarvalues.contains("LogReport")) {
//							sb.append("<li class='nav-item'><a  class='nav-link' href='" + contextPath
//									+ "/report/logreport'><i class='far fa-circle nav-icon'></i> <p>Log Report</p></a></li>");
//						}
//						if (sidebarvalues.contains("compliancemonitoring")) {
//
////							sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
////									+ "/admin/adminsetscanning'><i class='far fa-circle nav-icon'></i> <p>Compliance Monitoring</p></a></li>");
//						}
//						if (sidebarvalues.contains("ThreatReport")) {
//							sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
//									+ "/report/policylog'><i class='far fa-circle nav-icon'></i> <p>Threat Report</p></a></li>");
//
//						}
//						
//
//						if (sidebarvalues.contains("NetworkReport")) {
////							sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
////									+ "/report/networklog'><i class='far fa-circle nav-icon'></i> <p>Network Traffic Report</p></a></li>");
//						}
//
//
//
//						if (sidebarvalues.contains("UserActivityReport")) {
//							sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
//									+ "/report/useractivityreport'><i class='far fa-circle nav-icon'></i> <p>User Activity Report</p></a></li>");
//						}
//						if (sidebarvalues.contains("UserAuthenticationReport")) {
//							sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
//									+ "/report/userauthenticationreport'><i class='far fa-circle nav-icon'></i> <p>User Authentication <br> Report</p></a></li>");
//						}
////						if (sidebarvalues.contains("ActionTakenReport")) {
////							sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
////									+ "/report/actiontakenreport'><i class='far fa-circle nav-icon'></i> <p>Action Taken Report</p></a></li>");
////						}
//
//						if (sidebarvalues.contains("FileDeletionReport")) {
////							sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
////									+ "/report/filedeletionalert'><i class='far fa-circle nav-icon'></i> <p>File Deletion Alerts and User Identification Report</p></a></li>");
//						}
//						if (sidebarvalues.contains("UserWiseReport")) {
//
////							sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
////									+ "/report/usereventlog'><i class='far fa-circle nav-icon'></i> <p>User Audit Report</p></a></li>");
//						}
//
////						if (sidebarvalues.contains("ActiveDirReport")) {
////							sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
////									+ "/report/activedirlog'><i class='far fa-circle nav-icon'></i> <p>Active Directory Report</p></a></li>");
////
////						}
//
//						if (sidebarvalues.contains("ThreatCorrelationReport")) {
//
////							sb.append("<li class='nav-item'><a  class='nav-link' href='" + contextPath
////									+ "/report/threatcorrreport'><i class='far fa-circle nav-icon'></i> <p>Threat Correlation Report</p></a></li>");
//						}
//						if (sidebarvalues.contains("ShareFileReport")) {
//							sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
//									+ "/report/sharefilelog'><i class='far fa-circle nav-icon' style='padding-left:7px;'></i> <p style='padding-left:6px;'>Shared files access and authorization monitoring</p></a></li>");
//						}
//
////						if (sidebarvalues.contains("MaliciousNetworkReport")) {
////							sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
////									+ "/report/maliciousnetwork'><i class='far fa-circle nav-icon'></i> <p>Malicious Network Communication Report</p></a></li>");
////						}
//
//						if (sidebarvalues.contains("AnomalyReport")) {
////							sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
////									+ "/report/anomalylog'><i class='far fa-circle nav-icon'></i> <p>Anomaly Detection Report</p></a></li>");
//						}
//
//						if (sidebarvalues.contains("SeverityReport")) {
//							sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
//									+ "/report/severitylog'><i class='far fa-circle nav-icon'></i> <p>Severity Report</p></a></li>");
//						}
//
//						if (sidebarvalues.contains("MitreReport")) {
////							sb.append("<li class='nav-item'><a class='nav-link' href='" + contextPath
////									+ "/report/mitrelog'><i class='far fa-circle nav-icon'></i> <p>MITRE Report</p></a></li>");
//						}
//
//
//						
//						sb.append("</ul>");
////						sb.append("</div>");
//						sb.append("</li>");
//						sb.append("</ul>");
//
//					}
//				}

			}
			/* array1.add(array); */
		} catch (

		Exception e) {
			e.printStackTrace();
		}
		return sb;
	}

}
