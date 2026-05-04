package velox.co.in.siem.dao;

import java.io.Serializable;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.*;

import javax.persistence.Query;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import velox.co.in.siem.model.AD_INTEGRATION;
import velox.co.in.siem.model.AD_SYNC_LOG;
import velox.co.in.siem.model.COMPANYMASTER;
import velox.co.in.siem.model.seim_playbook_master;
import velox.co.in.siem.security.ActiveDirectory;

import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.json.JSONArray;
import org.json.JSONObject;

import javax.naming.ldap.InitialLdapContext;
import javax.naming.ldap.LdapContext;
import javax.naming.Context;
import javax.naming.ldap.Control;
import javax.naming.ldap.PagedResultsControl;
import javax.naming.directory.SearchControls;
import javax.naming.directory.SearchResult;
import javax.naming.NamingEnumeration;
import javax.naming.directory.Attributes;
import javax.naming.NamingException;
import javax.naming.ldap.PagedResultsResponseControl;

@Repository("masterDao")
@Transactional
public class MasterDaoImpl extends AbstractDao<Integer, seim_playbook_master> implements MasterDao {
	
	@Autowired
	SessionFactory sessionFactory;
	
	static String emailId = null;
	static String loginName = null;
	static String accountInfo = null;
	static String name = null;
	static String surName = null;
	static String contactNo = null;
	static String firstName = null;
	static String designation = null;
	static String reporting_to_manager = null;
	@Override
	public String saveadIntegration(String username, String password, String hostname, String port, String domainname) {
		// TODO Auto-generated method stub
		//// //System.out.println("Inside dao");
		Query q = getSession().createQuery("FROM AD_INTEGRATION where username=:username");
		q.setParameter("username", username);

		List<COMPANYMASTER> dup = ((org.hibernate.query.Query) q).list();
		String result = "";
		int sr_no = 0;
		if (dup.isEmpty()) {
			try {
				Query max = getSession().createQuery("select max(SR_NO) from AD_INTEGRATION");
				List<Integer> l = ((org.hibernate.query.Query) max).list();
				if (l.isEmpty()) {
					//// //System.out.println("sr is empty");
					sr_no = 1;
				} else {
					//// //System.out.println("sr is not empty" + l.get(0));
					int temp = Integer.parseInt(String.valueOf(l.get(0)));
					sr_no = temp + 1;
				}
				//// //System.out.println("srno=====" + sr_no);
			} catch (Exception e) {
				//// //System.out.println("Exception in max");
			}
			try {

				AD_INTEGRATION register = new AD_INTEGRATION();
				register.setSR_NO(sr_no);
				register.setDOMAIN_NAME(domainname);
				register.setHOST(hostname);
				register.setPASSWORD(password);
				register.setPORT(port);
				register.setUSERNAME(username);
				getSession().save(register);
				
				result = "success";
			} catch (Exception e) {
				e.printStackTrace();
				result = "error";
				//// //System.out.println("Exception in max");
			}

			// --

//			try {
//				 int srno=0;
//			     try {
//			             Criteria crit=sessionFactory.getCurrentSession().createCriteria(AD_USER_MANAGE.class).setProjection(Projections.max("SR_NO"));
//			             Integer srno1= (Integer) crit.uniqueResult();
//			             
//			             //////System.out.println(" SRNO IS: "+srno1);
//
//			             if(srno1 !=null)
//			             {
//			                     srno=srno1.intValue();
//			                     srno=srno+1;
//			                     //////System.out.println("IN IF SRNO IS: "+srno);
//			             }
//			             else {
//			                     srno=1;
//			                     //////System.out.println("IN ELSE SRNO IS: "+srno);
//			             }
//			     } catch (Exception e) {
//			             // TODO Auto-generated catch block
//			             e.printStackTrace();
//			             //////System.out.println(e);
//			     }
//			     AD_USER_MANAGE user1= new AD_USER_MANAGE();
//
//
//			               user1.setSR_NO(srno);
//			               user1.setNAME("NA");
//			               user1.setEMAIL("NA");
//			               user1.setPHONE_NO("NA");
//			               user1.setPASSWORD(password);
//			               user1.setUSERTYPE("NA");
//			               user1.setUSERNAME(username);
//			               user1.setDEPT("NA");
//			               user1.setB_NAME("NA");
//			              // user1.setDOB(null);
//			               sessionFactory.getCurrentSession().persist(user1);
//
//						result = "success";
//
//					
//					} catch (Exception e) {
//						//////System.out.println("Exception in add integration " + e);
//					}

			// --

		} else {
			result = "duplicate";
		}

		// insert in login

		return result;
	}
	
	
	@Override
	public JSONArray adddetailsListing(String userlist) {
		//// //System.out.println("Inside adddetailsListing method DAO IMPL");
		JSONArray array = null;

		JSONArray array1 = null;
		int srno = 0;

		try {
			//// //System.out.println("Before Projection List ");
			Session s = getSession();
			//// //System.out.println("s =" + s);

			List<AD_INTEGRATION> dataList = sessionFactory.getCurrentSession().createQuery("from AD_INTEGRATION")
					.list();
//		query.setParameter("ut", "Admin");
			array1 = new JSONArray();
			for (AD_INTEGRATION sourceDrive : dataList) {
				srno = srno + 1;
//				//////System.out.println("array = " + sourceDrive.getSUBJECT());
				array = new JSONArray();
				/// int PrimarySrNo = sourceDrive.getSR_NO();

				array.put(srno);
				array.put(
					    "<button class='btn btn-info' id='edit' onclick='Edit(\""
					        + sourceDrive.getUSERNAME() + "\",\""
					        + sourceDrive.getPASSWORD() + "\",\""
					        + sourceDrive.getHOST() + "\",\""
					        + sourceDrive.getPORT() + "\",\""
					        + sourceDrive.getDOMAIN_NAME()
					        + "\")'><i class='mdi mdi-table-edit'></i></button>"
					);
				array.put("<button class='btn btn-sm btn-danger' id='delete' onclick='Delete(\""
				        + sourceDrive.getUSERNAME() + "\")'><i class='fa fa-trash'></i></button>");
				
				array.put(sourceDrive.getUSERNAME());
				array.put(sourceDrive.getHOST());
				array.put(sourceDrive.getDOMAIN_NAME());
				array.put(sourceDrive.getPORT());
				array.put("<button class='btn btn-info'  onclick='SyncTest(\"" + sourceDrive.getUSERNAME() + "\",\""
						+ sourceDrive.getSR_NO() + "\")'><i  id=test" + srno
						+ " name='test' class='mdi mdi-table-edit'> </i></button>");
				array.put("<button class='btn btn-info'  onclick='SyncList(\"" + sourceDrive.getUSERNAME() + "\",\""
						+ sourceDrive.getSR_NO() + "\")'>" + "<i id=sync" + srno
						+ "  name='sync' class='fas fa-sync'></i></button>");
//	
				array1.put(array);
			 System.out.println("ARRAY OUTPUT: " + array1);

			}

		} catch (Exception e) {
			e.printStackTrace();
			// TODO: handle exception
		}

		return array1;
	}
	
	@Override
	public String testadIntegration(String username, String password, String hostname, String domainname, String port) {
		String result = "";

		try {

			ActiveDirectory ad = new ActiveDirectory();

			boolean status = ad.checkCredentilas(username, password, "@" + domainname, "ldap://" + hostname + ":" + port);
			//// //System.out.println("Statussss " + status);
			if (status == true) {
				result = "success";
			} else {
				result = "error";
			}
		} catch (Exception er) {
			//// //System.out.println("Errror in ad test" + er);
		}

		return result;
	}
	
	@Override
	public String UpdateAdIntegration(String username, String password, String host, int port_no,
			String dName) {
		String status = null;

		try {
			String port_n = Integer.toString(port_no);
			//// //System.out.println("inside UpdateSLADetails");
			Query query = getSession().createQuery(
					"update AD_INTEGRATION set PASSWORD=:password,HOST=:host,PORT=:port_no,DOMAIN_NAME=:dName  where USERNAME = :username");

			
			query.setParameter("username", username);
			query.setParameter("password", password);
			query.setParameter("host", host);

			query.setParameter("port_no", port_n);
			query.setParameter("dName", dName);

			int i = query.executeUpdate();

			if (i == 0) {
				status = "error";
			} else {

				status = "success";
			}
		} catch (Exception e) {
			e.printStackTrace();
			// TODO: handle exception
		}
		//// //System.out.println("saTATUS" + status);
		return status;
	}
	
	
	@Override
	public String DeleteList(String username) {
		String status = null;
		try {

			//// //System.out.println("inside DeleteList");
			Query query = sessionFactory.getCurrentSession()
					.createQuery("delete from AD_INTEGRATION where username=:username");

			query.setParameter("username", username);

			int i = query.executeUpdate();

			if (i == 0) {
				status = "error";
			} else {

				status = "success";
			}
		} catch (Exception e) {
			e.printStackTrace();
			// TODO: handle exception
		}
		return status;
	}
	
	@Override
	public String adintegtestlist(String username) {
		//// //System.out.println("Inside UserActivityDaoImpl gatherUserTicketDetails
		//// method");
		String db_cname = null;
		JSONArray array = null;

		
		String username1 = null;
		String domainName = null;
		String host = null;
		String password = null;
		String port = null;
		Integer SR_No = 0;
		String result = null;
		try {

			List<AD_INTEGRATION> ticketList1 = sessionFactory.getCurrentSession()
					.createQuery("from AD_INTEGRATION where username ='" + username + "'").list();

			for (AD_INTEGRATION ad : ticketList1) {
				// company1=ad.getCOMPANY();
				username1 = ad.getUSERNAME();
				domainName = ad.getDOMAIN_NAME();
				host = ad.getHOST();
				password = ad.getPASSWORD();
				port = ad.getPORT();
				// SR_No=ad.getSR_NO();

			}
			//// //System.out.println("Company=================================" + company);
			//// //System.out.println("Company=================================" +
			//// username);
			//// //System.out.println("Company=================================" +
			//// domainName);
			//// //System.out.println("Company=================================" + host);
			//// //System.out.println("Company=================================" +
			//// password);
			//// //System.out.println("Company=================================" + port);

			ActiveDirectory ad = new ActiveDirectory();
			boolean status = ad.checkCredentilas(username1, password, "@" + domainName, "ldap://" + host + ":" + port);
			//// //System.out.println("Statussss " + status);

			if (status == true) {
				result = "success";
			} else {
				result = "error";
			}

		} catch (Exception e) {
			e.printStackTrace();
		}
		return result;
	}
	
	
//	@Override
//	public String FetchADusers(String company) {
//		String result = "NA";
//		String username = "";
//		String password = "";
//		String host = "";
//		String port = "";
//		String domain_name = "";
//		String db_cname = null;
//		JSONArray array = null;
//
//		String username1 = null;
//		String password1 = null;
//		String host1 = null;
//		String port1 = null;
//		String domain_name1 = null;
//		int SRNOLOG = 1;
//		Integer USERCOUNT = 0;
//
//		String LOGSTATUS = "Fail";
//
//		DateTimeFormatter format = DateTimeFormatter.ofPattern("dd-MM-yyyy HH:mm:ss");
//		String activitystarttime = LocalDateTime.now().format(format);
//
//		Set<String> desigantionset = new HashSet<String>();
//
//		////////// INSERT INTO SYNC LOG
//
//		List<Object> list= sessionFactory.openSession().createSQLQuery("Select max(SRNO) from AD_SYNC_LOG").list();
//		if (list.get(0) != null) {
//			SRNOLOG = (int) list.get(0) + 1;
//		}
//		AD_SYNC_LOG logsave = new AD_SYNC_LOG();
//		logsave.setSRNO(SRNOLOG);
//		logsave.setACTIVITY_START_DATE_TIME(activitystarttime);
//		logsave.setCOMPANY(company);
//		logsave.setSTATUS("Fail");
//		logsave.setACTIVITY_END_DATE_TIME("NA");
//		logsave.setUSER_COUNT("NA");
////		//System.out.println("00000000000000000000009999");
//		Serializable savevalue1 = sessionFactory.getCurrentSession().save(logsave);
//
//		try {
//			Session s = getSession();
//
//			List<AD_INTEGRATION> ticketList1 = sessionFactory.getCurrentSession()
//					.createQuery("from AD_INTEGRATION where COMPANY ='" + company + "'").list();
//
//			for (AD_INTEGRATION ad : ticketList1) {
//				// company=ad.getCOMPANY();
//				username1 = ad.getUSERNAME();
//				domain_name1 = ad.getDOMAIN_NAME();
//				host1 = ad.getHOST();
//				password1 = ad.getPASSWORD();
//				port1 = ad.getPORT();
//				// SR_No=ad.getSR_NO();
//
//			}
//			//// //System.out.println("Company in
//			//// FetchADusers=================================" + company);
//			//// //System.out.println("username=================================" +
//			//// username1);
//			//// //System.out.println("domain name=================================" +
//			//// domain_name1);
//			//// //System.out.println("host=================================" + host1);
//			//// //System.out.println("password=================================" +
//			//// password1);
//			//// //System.out.println("port=================================" + port1);
//
//			username = username1;
//			password = password1;
//			host = host1;
//			port = port1;
//			domain_name = domain_name1;
//			////////// SPLITTING DOMAIN NAME /////////
//			//// //System.out.println("DOMAIN NAME: " + domain_name);
//			String domain_name_final = "";
//			String[] domainnametempArray = domain_name.split("\\.");
//			//// //System.out.println("domain_name_length: " + domainnametempArray.length);
//			String domain_name_new = domainnametempArray[0];
//			//// //System.out.println("domain_name_new: " + domain_name_new);
//
//			for (int i = 0; i < domainnametempArray.length; i++) {
//				//// //System.out.println("domainnametemp: " + domainnametempArray[i]);
//				domain_name_final = domain_name_final + "DC=" + domainnametempArray[i] + ",";
//			}
//			if (domain_name_final.endsWith(",")) {
//
//				domain_name_final = domain_name_final.substring(0, domain_name_final.length() - 1);
//			}
//			//// //System.out.println("domain_name_final: " + domain_name_final);
//			////////// SPLITTING DOMAIN NAME ENDS /////////
//
//			Hashtable env = new Hashtable();
//			String pass = "";
//
//			String adminName = username + "@" + domain_name_new; // chang username
//
//			String adminPassword = password;
//			String ldapURL = "ldap://" + host + ":" + port;
//
//			env.put(Context.INITIAL_CONTEXT_FACTORY, "com.sun.jndi.ldap.LdapCtxFactory");
//
//			env.put(Context.SECURITY_AUTHENTICATION, "simple");
//			env.put(Context.SECURITY_PRINCIPAL, adminName);
//
//			env.put(Context.SECURITY_CREDENTIALS, adminPassword);
//
//			env.put(Context.PROVIDER_URL, ldapURL);
//			env.put(Context.REFERRAL, "follow");
//
//			//// //System.out.println("till try catch.........");
//			try {
//
//				LdapContext ctx = new InitialLdapContext(env, null);
//				// Activate paged results
//				int pageSize = 100;
//				byte[] cookie = null;
//				ctx.setRequestControls(new Control[] { new PagedResultsControl(pageSize, Control.NONCRITICAL) });
//				int total;
//				//// //System.out.println("till ctx.........");
//
////					SearchControls searchCtls = new SearchControls();
////					//////System.out.println("till searchCtls.........");
//
//				int totalResults = 0;
//
//				SearchControls constraints = new SearchControls();
//				constraints.setSearchScope(SearchControls.SUBTREE_SCOPE);
//				String[] attrIDs = { "distinguishedName", "sn", "cn", "givenname", "mail", "telephonenumber",
//						"canonicalName", "userAccountControl", "samaccountname", "displayName", "employeeid",
//						"userpassword", "accountExpires", "title", "manager", "userAccountControl" };
//				constraints.setReturningAttributes(attrIDs);
//				int count = 1;
//				do {
//					String convertDomainToLDAP = convertDomainToLDAP(domain_name_new);
//
//					/* perform the search */
////				            NamingEnumeration results =
////						ctx.search(domain_name_final, "(|(objectclass=user) (objectclass=person)(objectclass=inetOrgPerson) (objectclass=organizationalPerson) (objectCategory=user) (objectCategory=person) (cn=person) (cn=user))", constraints);
////					NamingEnumeration results = ctx.search(domain_name_final, "(& (objectCategory=user))", constraints);
//					NamingEnumeration<SearchResult> results = ctx.search(domain_name_final,
//							"(&(objectCategory=user)(!(userAccountControl:1.2.840.113556.1.4.803:=2)))", constraints);
//
//					/* for each entry print out name + all attrs and values */
//					try {
//						System.out.println(" User Login name FOUND sdsadd: ");
//						while (results != null && results.hasMore()) {
//							SearchResult sr = (SearchResult) results.next();
//							String name = "NA";
//							Attributes attrs = sr.getAttributes();
//
////							if(!accountinfo.contains("ACCOUNTDISABLE")) {
//
//							if (attrs.get("samaccountname") != null) {
//
//								if (attrs.get("samaccountname") != null) {
//									loginName = (String) attrs.get("samaccountname").get();
//
//									System.out.println(" User Login name FOUND : " + loginName);
//								}
//								if (attrs.get("userAccountControl") != null) {
//
//									accountInfo = attrs.get("userAccountControl").get().toString();
//								} else {
//									accountInfo = "NA";
//								}
//
//								if (attrs.get("displayName") != null) {
//
//									name = (String) attrs.get("displayName").get();
//
//									//// //System.out.println("Full Name FOUND: " + name);
//								} else {
//									name = "NA";
//									//// //System.out.println("Full Name NOT FOUND: " + name);
//
//								}
//
//								if (attrs.get("givenName") != null) {
//									firstName = (String) attrs.get("givenName").get();
//
//									//// //System.out.println("First Name Found : " + firstName);
//								} else {
//									firstName = "NA";
//									//// //System.out.println("First Name NOT Found : " + firstName);
//
//								}
//
//								if (attrs.get("sn") != null) {
//									surName = (String) attrs.get("sn").get();
//
//									//// //System.out.println("Surname FOUND : " + surName);
//								} else {
//									surName = "NA";
//									//// //System.out.println("Surname NOT FOUND : " + surName);
//								}
//
//								if (attrs.get("mail") != null) {
//									emailId = (String) attrs.get("mail").get();
//
//									//// //System.out.println(" Email FOUND : " + emailId);
//								} else {
//									emailId = "NA";
//									//// //System.out.println(" Email NOT FOUND : " + emailId);
//								}
//
//								if (attrs.get("telephonenumber") != null) {
//									contactNo = (String) attrs.get("telephonenumber").get();
//
//									contactNo = contactNo.replace("-", "");
//
//									//// //System.out.println("telephonenumber FOUND : " + contactNo);
//								} else {
//									contactNo = "NA";
//									//// //System.out.println("telephonenumber NOT FOUND : " + contactNo);
//
//								}
//
//								if (attrs.get("title") != null) {
//
//									designation = (String) attrs.get("title").get();
//									designation = designation.toUpperCase();
//									//// //System.out.println("designation FOUND Upercase: " + designation);
//								} else {
//									designation = "NA";
//									//// //System.out.println("designation NOT FOUND : " + designation);
//								}
//								if (attrs.get("manager") != null) {
//									reporting_to_manager = (String) attrs.get("manager").get();
//									//// System.out.println("reporting to manager gfoundf"+reporting_to_manager);
//								} else {
//									reporting_to_manager = "NA";
//								}
//
//							if (attrs.get("userpassword") != null) {
//								//////System.out.println("in pass if cond....");
//								pass = (String) attrs.get("userpassword").get();
//								
//								//////System.out.println("userpassword  : " + pass);
//							} else {
//								//////System.out.println("in pass else cond....");
//								pass = "NA";
//								
//							}
//
////							result = "success";
//								int sr_no = 0;
//								int loginsrno = 0;
//								System.out.println("ACCOUNT INFO::::" + accountInfo);
//
//							
//
//								//////////////////// FOR LOGIN MASTER //////////////////////
//
//								//// //System.out.println("befor run query");
//								Query queryforloginmaster = getSession().createQuery(
//										"FROM loginmaster where USERNAME=:USERNAME and  COMPANY=:COMPANY ");
//
//								queryforloginmaster.setParameter("USERNAME", loginName);
//								queryforloginmaster.setParameter("COMPANY", company);
//								//// //System.out.println("NAME is__" + loginName);
//								//// //System.out.println("company is__" + company);
//
//								List<loginmaster> duplogin = queryforloginmaster.list();
//								if (duplogin.isEmpty()) {
//
//									//// //System.out.println(" IN IF BLOBK ++++");
//
//									try {
//										Criteria crit = sessionFactory.getCurrentSession()
//												.createCriteria(loginmaster.class)
//												.setProjection(Projections.max("LOGINID"));
//										Integer srno2 = (Integer) crit.uniqueResult();
//
//										//// //System.out.println(" LOGINID IS: " + srno2);
//
//										if (srno2 != null) {
//											loginsrno = srno2.intValue();
//											loginsrno = loginsrno + 1;
//											//// //System.out.println("IN IF LOGINID IS: " + loginsrno);
//										} else {
//											loginsrno = 1;
//											//// //System.out.println("IN ELSE LOGINID IS: " + loginsrno);
//										}
//									} catch (Exception e) {
//										// TODO Auto-generated catch block
//										//// //System.out.println("EXCEPTION IN GETTING SR NO: " + e);
//										e.printStackTrace();
//										//// //System.out.println(e);
//									}
//
//									try {
//
//										loginmaster loginmaster = new loginmaster();
//										loginmaster.setLOGINID(loginsrno);
//										loginmaster.setFULL_NAME(name);
//										loginmaster.setUSERNAME(loginName);
//										loginmaster.setROLE_TYPE("User");
//										loginmaster.setCOMPANY(company);
//										loginmaster.setBRANCH("NA");
//										loginmaster.setDEPARTMENT("NA");
//										loginmaster.setSUB_DEPARTMENT("NA");
//										loginmaster.setLOCATION("NA");
//										loginmaster.setEMAIL(emailId);
//										loginmaster.setPHONE(contactNo);
//										loginmaster.setLOGIN_TYPE("AD");
//										loginmaster.setLEVEL("");
//										loginmaster.setLOGIN_SCOPE("NA");
//										loginmaster.setFIRST_LOGIN("True");
//										loginmaster.setVIP_LOGIN("false");
//										loginmaster.setCATEGORY("NA");
//										loginmaster.setGROUP_NAME("NA");
//										loginmaster.setDESIGNATION(designation);
//										loginmaster.setREPORTING_TO_MANAGER(reporting_to_manager);
//										loginmaster.setVISIBILITY("");
//										loginmaster.setIDTYPE(accountInfo);
//										loginmaster.setPASSWORD(pass);
//										Serializable saveobject = getSession().save(loginmaster);
//										result = "success";
//										if (result.equals("success")) {
//											USERCOUNT = USERCOUNT + 1;
//											LOGSTATUS = "success";
//										}
//										//// //System.out.println("INSERT LOGIN MASTER: " + result);
//									} catch (Exception e) {
//										result = "failed";
//										LOGSTATUS = "Fail";
//										//// //System.out.println("INSERT LOGIN MASTER: " + result);
//										e.printStackTrace();
//										//// //System.out.println(e);
//									}
//								} else {
//									try {
//										//// //System.out.println("Duplicate Username Loginmaster****");
//										String hqllogin = "UPDATE loginmaster set EMAIL=:EMAIL, PHONE=:PHONE,PASSWORD=:PASSWORD, FULL_NAME=:FULL_NAME,DESIGNATION=:DESIGNATION, IDTYPE=:IDTYPE, REPORTING_TO_MANAGER=:REPORTING_TO_MANAGER  WHERE USERNAME=:USERNAME and COMPANY=:COMPANY  ";
//										// query1.setParameter("IDTYPE", loginName); and
//										Query queryforupdatedesigantion = sessionFactory.getCurrentSession()
//												.createQuery(hqllogin);
//										queryforupdatedesigantion.setParameter("EMAIL", emailId);
//										queryforupdatedesigantion.setParameter("PHONE", contactNo);
//										queryforupdatedesigantion.setParameter("FULL_NAME", name);
//										queryforupdatedesigantion.setParameter("COMPANY", company);
//										queryforupdatedesigantion.setParameter("DESIGNATION", designation);
//										queryforupdatedesigantion.setParameter("USERNAME", loginName);
//										queryforupdatedesigantion.setParameter("PASSWORD", pass);
//										queryforupdatedesigantion.setParameter("REPORTING_TO_MANAGER",
//												reporting_to_manager);
//										queryforupdatedesigantion.setParameter("IDTYPE", accountInfo);
//										
//										int i2 = queryforupdatedesigantion.executeUpdate();
//										//// //System.out.println("update AD_USER_MANAGE master" + i2);
//										if (i2 > 0) {
//											LOGSTATUS = "success";
//											result = "success";
//											// //System.out.println("UPDATE LOGIN MASTER: " + result);
//										} else {
//											LOGSTATUS = "Fail";
//											result = "failed";
//											// System.out.println("UPDATE LOGIN MASTER: " + result);
//										}
//									} catch (Exception e) {
//										//// //System.out.println("UPDATE LOGIN MASTER EXCEPTION: " + e);
//										e.printStackTrace();
//									}
//								}
//								//////////////////// FOR LOGIN MASTER ENDS //////////////////////
//								if (!designation.equalsIgnoreCase("NA")
//										&& !desigantionset.stream().anyMatch(designation::equalsIgnoreCase)) {
//									//// //System.out.println("IN FILE " + desigantionset);
//									desigantionset.add(designation);
//
//								}
//								if (!results.hasMoreElements()) {
//									//// //System.out.println(" IN LAST ITRATOR");
//									//// //System.out.println(desigantionset + "SET out loop OF ALL DESIGANTION");
//									for (String valdesig : desigantionset) {
//										try {
//											int desigsrno2 = 0;
//											Query queryForDesigantion = getSession().createQuery(
//													"FROM designationmaster where DESIGNATION=:DESIGNATION and  COMPANY=:COMPANY ");
//											queryForDesigantion.setParameter("DESSIGNATION", valdesig);
//											queryForDesigantion.setParameter("COMPANY", company);
//											List<designationmaster> queryvalue2 = queryForDesigantion.list();
//											if (queryvalue2.isEmpty()) {
//												try {
//													Criteria crit = sessionFactory.getCurrentSession()
//															.createCriteria(designationmaster.class)
//															.setProjection(Projections.max("SR_NO"));
//													Integer desigsrno = (Integer) crit.uniqueResult();
//													if (desigsrno != null) {
//														desigsrno2 = desigsrno.intValue();
//														desigsrno2 = desigsrno2 + 1;
//														//// //System.out.println("IN IF LOGINID IS: " + desigsrno2);
//													} else {
//														loginsrno = 1;
//														//// //System.out.println("IN ELSE LOGINID IS: " + desigsrno2);
//													}
//												} catch (Exception e) {
//													//// //System.out.println("EXCEPTION IN GETTING SR NO: " + e);
//													e.printStackTrace();
//													//// //System.out.println(e);
//												}
//												designationmaster designation1 = new designationmaster();
//												designation1.setSR_NO(desigsrno2);
//												designation1.setCOMPANY(company);
//												designation1.setDESIGNATION(valdesig);
//												getSession().save(designation1);
//											}
//										} catch (Exception e) {
//											e.printStackTrace();
//											//// //System.out.println(e);
//										}
//
//									}
//
//								}
//
//							}
//						}
//					} catch (Exception e) {
//						e.printStackTrace();
//						// System.out.println("CATCH " + e);
//						// TODO: handle exception
//					}
//					//// //System.out.println(desigantionset + "SET OF ALL DESIGANTION");
////sag
//					// Examine the paged results control response
//					Control[] controls = ctx.getResponseControls();
//					if (controls != null) {
//						for (int i = 0; i < controls.length; i++) {
//							if (controls[i] instanceof PagedResultsResponseControl) {
//								PagedResultsResponseControl prrc = (PagedResultsResponseControl) controls[i];
//								total = prrc.getResultSize();
//								if (total != 0) {
//									/*
//									 * //////System.out.println("***************** END-OF-PAGE " + "(total : " +
//									 * total + ") *****************\n");
//									 */
//
//									//// //System.out.println("***************** END-OF-PAGE " + "(total : "
//									// + ((count++) * 100) + ") *****************\n");
//								} else {
//									//// //System.out.println("***************** END-OF-PAGE " + "(total: " +
//									//// ((count++) * 100)
//									// + " ) ***************\n");
//								}
//								cookie = prrc.getCookie();
//							}
//						}
//					} else {
//						//// //System.out.println("No controls were sent from the server");
//					}
//					// Re-activate paged results
//					ctx.setRequestControls(
//							new Control[] { new PagedResultsControl(pageSize, cookie, Control.CRITICAL) });
//
//				} while (cookie != null);
//
//				ctx.close();
//				//// //System.out.println(desigantionset + "SET OF ALL DESIGANTION FINAL");
//				//// //System.out.println("FINAL COUNT: " + totalResults);
//			} catch (PartialResultException ignore) {
//				//// //System.out.println("INSIDE PartialResultException");
//
//			} catch (Exception e) {
//				result = "failed";
//				//// //System.out.println("INSIDE COMMON EXCEPTION");
//				e.printStackTrace();
//			}
//
//		} catch (Exception e) {
//			e.printStackTrace();
//			//// //System.out.println("FetchADusers Exception" + e);
//			result = "failed";
//		}
//
//		return result + "~" + LOGSTATUS + "~" + USERCOUNT.toString() + "~" + SRNOLOG;
//	}
//	
	
	
	@Override
	public String FetchADusers(String username) {

	    String result = "NA";
	    Integer USERCOUNT = 0;
	    String LOGSTATUS = "Fail";

	    JSONArray adUsers = new JSONArray();   // ONLY FETCH USERS

	    DateTimeFormatter format = DateTimeFormatter.ofPattern("dd-MM-yyyy HH:mm:ss");
	    String activitystarttime = LocalDateTime.now().format(format);

	    int SRNOLOG = 1;

	    // ================== AD SYNC LOG (KEEP) ==================
	    List<Object> list = sessionFactory.openSession()
	            .createSQLQuery("Select max(SRNO) from AD_SYNC_LOG").list();
	    if (list.get(0) != null) {
	        SRNOLOG = (int) list.get(0) + 1;
	    }

	    AD_SYNC_LOG logsave = new AD_SYNC_LOG();
	    logsave.setSRNO(SRNOLOG);
	    logsave.setACTIVITY_START_DATE_TIME(activitystarttime);
	    logsave.setCOMPANY(username);
	    logsave.setSTATUS("Fail");
	    logsave.setACTIVITY_END_DATE_TIME("NA");
	    logsave.setUSER_COUNT("NA");

	    sessionFactory.getCurrentSession().save(logsave);
	    // ========================================================

	    try {

	        // -------- FETCH AD CONFIG --------
	        AD_INTEGRATION ad = (AD_INTEGRATION) sessionFactory.getCurrentSession()
	                .createQuery("from AD_INTEGRATION where username=:username")
	                .setParameter("username", username)
	                .uniqueResult();

//	        String username = ad.getUSERNAME();
	        String password = ad.getPASSWORD();
	        String host = ad.getHOST();
	        String port = ad.getPORT();
	        String domain_name = ad.getDOMAIN_NAME();

	        String domain_name_final = "";
	        String[] domainArr = domain_name.split("\\.");
	        for (String d : domainArr) {
	            domain_name_final += "DC=" + d + ",";
	        }
	        domain_name_final = domain_name_final.substring(0, domain_name_final.length() - 1);

	        Hashtable<String, String> env = new Hashtable<>();
	        env.put(Context.INITIAL_CONTEXT_FACTORY, "com.sun.jndi.ldap.LdapCtxFactory");
	        env.put(Context.SECURITY_AUTHENTICATION, "simple");
	        env.put(Context.SECURITY_PRINCIPAL, username + "@" + domainArr[0]);
	        env.put(Context.SECURITY_CREDENTIALS, password);
	        env.put(Context.PROVIDER_URL, "ldap://" + host + ":" + port);
	        env.put(Context.REFERRAL, "follow");

	        LdapContext ctx = new InitialLdapContext(env, null);

	        int pageSize = 100;
	        byte[] cookie = null;
	        ctx.setRequestControls(new Control[]{
	                new PagedResultsControl(pageSize, Control.NONCRITICAL)
	        });

	        SearchControls constraints = new SearchControls();
	        constraints.setSearchScope(SearchControls.SUBTREE_SCOPE);

	        String[] attrs = {
	                "samaccountname", "displayName", "givenName",
	                "sn", "mail", "telephonenumber", "title", "manager"
	        };
	        constraints.setReturningAttributes(attrs);

	        do {

	            NamingEnumeration<SearchResult> results = ctx.search(
	                    domain_name_final,
	                    "(&(objectCategory=user)(!(userAccountControl:1.2.840.113556.1.4.803:=2)))",
	                    constraints
	            );

	            while (results.hasMore()) {
	                SearchResult sr = results.next();
	                Attributes a = sr.getAttributes();

	                JSONObject user = new JSONObject();
	                user.put("username", getAttr(a, "samaccountname"));
	                user.put("fullName", getAttr(a, "displayName"));
	                user.put("firstName", getAttr(a, "givenName"));
	                user.put("lastName", getAttr(a, "sn"));
	                user.put("email", getAttr(a, "mail"));
	                user.put("phone", getAttr(a, "telephonenumber"));
	                user.put("designation", getAttr(a, "title"));
	                user.put("manager", getAttr(a, "manager"));

	                adUsers.put(user);
	                USERCOUNT++;
	            }

	            Control[] controls = ctx.getResponseControls();
	            if (controls != null) {
	                for (Control c : controls) {
	                    if (c instanceof PagedResultsResponseControl) {
	                        cookie = ((PagedResultsResponseControl) c).getCookie();
	                    }
	                }
	            }

	            ctx.setRequestControls(new Control[]{
	                    new PagedResultsControl(pageSize, cookie, Control.CRITICAL)
	            });

	        } while (cookie != null);

	        ctx.close();

	        LOGSTATUS = "success";
	        result = "success";

	    } catch (Exception e) {
	        e.printStackTrace();
	        result = "failed";
	        LOGSTATUS = "Fail";
	    }

	    return result + "~" + LOGSTATUS + "~" + USERCOUNT + "~" + SRNOLOG;
	}

	
	
	
	
	
	
	
	public static String convertDomainToLDAP(String domainName) {
		String[] parts = domainName.split("\\.");
		StringBuilder ldapBuilder = new StringBuilder();
		for (int i = 0; i < parts.length; i++) {
			if (i != 0) {
				ldapBuilder.append(",DC=");
			} else {
				ldapBuilder.append("DC=");
			}
			ldapBuilder.append(parts[i]);
		}
		return ldapBuilder.toString();
	}
	private String getAttr(Attributes attrs, String key) throws NamingException {
	    return attrs.get(key) != null ? attrs.get(key).get().toString() : "NA";
	}
	
	
	@Override
	public JSONArray getsyncloglisting(String userlist) {

		//// //System.out.println("Inside adddetailsListing method DAO IMPL");
		JSONArray array = null;

		JSONArray array1 = null;
		int srno = 0;

		try {
			System.out.println("Before Projection List ");
			Session s = getSession();
			//// //System.out.println("s =" + s);

			Query dataList = sessionFactory.getCurrentSession().createSQLQuery(
					"select COMPANY,USER_COUNT,STATUS,ACTIVITY_START_DATE_TIME,ACTIVITY_END_DATE_TIME from AD_SYNC_LOG WHERE STR_TO_DATE(ACTIVITY_START_DATE_TIME,'%d-%m-%Y %H:%i:%s')  >= NOW() - INTERVAL 30 DAY order by SRNO desc ");
			List<Object[]> list = dataList.getResultList();
			array1 = new JSONArray();
			for (Object[] sourceDrive : list) {
				srno = srno + 1;
				array = new JSONArray();
				array.put(srno);
				array.put(sourceDrive[0].toString());
				array.put(sourceDrive[1].toString());
				array.put(sourceDrive[2].toString());
				array.put(sourceDrive[3].toString());
				array.put(sourceDrive[4].toString());

				array1.put(array);

			}

		} catch (Exception e) {
			e.printStackTrace();
			// TODO: handle exception
		}

		return array1;

	}

	

}
