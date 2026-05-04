package velox.co.in.siem.security;

import java.io.BufferedReader;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.Hashtable;

import javax.naming.Context;
import javax.naming.NamingEnumeration;
import javax.naming.NamingException;
import javax.naming.directory.Attributes;
import javax.naming.directory.DirContext;
import javax.naming.directory.SearchControls;
import javax.naming.directory.SearchResult;
import javax.naming.ldap.InitialLdapContext;

public class ActiveDirectory {

	  static String loginName = null;
	    static String name = null;
	    static String password = null;
	    static String depatment = null;
	    static String emailId = null;
	    static String employeId = null;
	    static String surName = null;
	    static String contactNo = null;
	    static String firstName = null;
	    static ArrayList al = null;

	    public static void main(String[] args) {
	        ActiveDirectory ad = new ActiveDirectory();
	      //  boolean status = ad.checkCredentilas("adtest", "temp@123", "@test.com", "ldap://testdc:389");
	        boolean status = ad.checkCredentilas("adtest", "temp@123", "@test.com", "ldap://testdc:389");
	        System.out.println("login sttaus:" + status);
	    }

	    
	    
	    public boolean checkCredentilas(String username, String password, String domain_name, String url) {

	    	System.out.println("username=="+username);
	    	System.out.println("password=="+password);
	    	System.out.println("domain_name=="+domain_name);
	    	System.out.println("url=="+url);
	    	  String domain="";
	    	   String objectClass="";
	    	   String objectCategory="";
	    	   String member="";
	    	   String memberOf="";
	    	   String description="";
	    	   String objectGUID="";
	    	   String objectSid="";
	    	   String userPrincipalName="";
	    	   String groupType="";
	        boolean login_status = false;
	        Hashtable env = new Hashtable();
	        String adminName = username+""+domain_name;  
	        String adminPassword = password;
	        String ldapURL = url;
	// String ldapURL = "ldap://testdc"; // change url & enable port 389
	        env.put(Context.INITIAL_CONTEXT_FACTORY, "com.sun.jndi.ldap.LdapCtxFactory");
	        env.put(Context.SECURITY_AUTHENTICATION, "simple");
	        env.put(Context.SECURITY_PRINCIPAL, adminName);
	        env.put(Context.SECURITY_CREDENTIALS, adminPassword);
	        env.put(Context.PROVIDER_URL, ldapURL);
	        
	        System.out.println("till try catch.........");
	        try {

	            DirContext ctx = new InitialLdapContext(env, null);
	            System.out.println("till ctx.........");
	            int totalResults = 0;
	            SearchControls constraints = new SearchControls();
	            constraints.setSearchScope(SearchControls.SUBTREE_SCOPE);
	            String[] attrIDs = { "distinguishedName",
	            "sn",
	            "givenname",
	            "mail",
	            "telephonenumber",
	            "canonicalName",
	            "userAccountControl",
	            "samaccountname",
	            "displayName",
	            "employeeid",
	            "accountExpires",         
	            "objectClass",
                "objectCategory",
	           // "member"
//	            "memberOf",
	            "description",
	           // "objectGUID",
//	            "objectSid",
//	            "userPrincipalName",
//	            "groupType"
	            
	            };
	            constraints.setReturningAttributes(attrIDs);
	            domain=domain_name.substring(1, domain_name.length());
	            System.out.println("UPDATED DOMAIN NAME : "+domain);
	           
	          NamingEnumeration answer = ctx.search("DC="+domain+",DC=local", "(&(objectCategory=user))" , constraints);
	           
	            al = new ArrayList();
	            System.out.println("answer.hasMoreElements()======"+answer.hasMoreElements());

	            while (answer.hasMoreElements()) {
	                SearchResult sr = (SearchResult) answer.next();

	                totalResults++;

	                System.out.println("getName>>>" + sr.getName()+"#######################");
	               
	                System.out.println("getAttributes>>>" + sr.getAttributes()+"#######################");
	                System.out.println("getClass>>>" + sr.getClass()+"#######################");
	                System.out.println("getClassName>>>" + sr.getClassName()+"#######################");
	                System.out.println("getNameInNamespace>>>" + sr.getNameInNamespace()+"#######################");
	                System.out.println("getObject>>>" + sr.getObject()+"#######################");
	            
	                Attributes attrs = sr.getAttributes();
	                System.out.println("list of attr======"+attrs);
	                
	                if (attrs != null) {
	                	
	                	 System.out.println("attrs is not nulll here");
	                    if (attrs.get("displayName") != null) {

	                        name = (String) attrs.get("displayName").get();

	                            System.out.println("Full Name : " + name);
	                    } else {
	                        name = "NA";
	                        

	                    }

	                    if (attrs.get("givenName") != null) {
	                        firstName = (String) attrs.get("givenName").get();

	                         System.out.println("given Name  : " + firstName);
	                    } else {
	                        firstName = "NA";
	                        al.add(firstName);
	                    }

	                    if (attrs.get("sn") != null) {
	                        surName = (String) attrs.get("sn").get();

	                         System.out.println("Surname  : " + surName);
	                    } else {
	                        surName = "NA";
	                        al.add(surName);
	                    }

	                    if (attrs.get("samaccountname") != null) {
	                        loginName = (String) attrs.get("samaccountname").get();

	                         System.out.println(" User Login name  : " + loginName);
	                    } else {
	                        loginName = "NA";

	                    }

	                    if (attrs.get("employeeid") != null) {
	                        employeId = (String) attrs.get("employeeid").get();

	                        System.out.println(" employeeid  : " + employeId);
	                    } else {
	                        employeId = "NA";

	                    }

	                    if (attrs.get("department") != null) {
	                        depatment = (String) attrs.get("department").get();

	                          System.out.println(" department  : " + depatment);
	                    } else {
	                        depatment = "NA";

	                    }

	                    if (attrs.get("mail") != null) {
	                        emailId = (String) attrs.get("mail").get();
	                        al.add(emailId);
	                         System.out.println(" Email  : " + emailId);
	                    } else {
	                        emailId = "NA";

	                    }

	                    if (attrs.get("telephonenumber") != null) {
	                        contactNo = (String) attrs.get("telephonenumber").get();
	                        al.add(contactNo);
	                          System.out.println("telephonenumber  : " + contactNo);
	                    } else {
	                        contactNo = "NA";

	                    }
	                   
	                    
	                    if (attrs.get("objectClass") != null) {
	                    	objectClass = (String) attrs.get("objectClass").get();
	                        al.add(contactNo);
	                          System.out.println("objectClass  : " + objectClass);
	                    } else {
	                        contactNo = "NA";

	                    }
//	                   
	                    if (attrs.get("objectCategory") != null) {
	                    	objectCategory = (String) attrs.get("objectCategory").get();
	                        al.add(contactNo);
	                          System.out.println("objectCategory  : " + objectCategory);
	                    } else {
	                        contactNo = "NA";

	                    }

	                    
	                    if (attrs.get("description") != null) {
	                    	description = (String) attrs.get("description").get();
	                        al.add(contactNo);
	                          System.out.println("description  : " + description);
	                    } else {
	                        contactNo = "NA";

	                    }
	    	          
	    	            

	                    if (loginName != "NA" && depatment != "NA") {
	                        
	                    }

	                }

	            }
	            System.out.println("login success");
	            login_status = true;
	             System.out.println("Total results: " + totalResults);
	            ctx.close();

	        } catch (NamingException e) {
	        	System.out.println("login failed..");
	            System.err.println("Problem searching directory: " + e);
	            login_status = false;
	        }

	        return login_status;
	    }
	    
	    
	    
	    
	    
	    
//	    public boolean checkCredentilas(String username, String password, String domain_name, String url) {
//			
//			
//	    	//
//	    		boolean login_status = false;
//	    		System.out.println("username="+username+"password="+password+"domain="+domain_name);
//	    		  int existval = 0;
//	    	      String cmd_op = "";
//	    	      ProcessBuilder pb = new ProcessBuilder("C:\\TSSTemp\\LdapConsoleApp.exe", username, password, domain_name);
//	    	      pb.redirectErrorStream(true);
//	    	      try {
//	    	          Process p = pb.start();
//	    	          p.getOutputStream().close();
//	    	          InputStream is = p.getInputStream();
//	    	          BufferedReader br = new BufferedReader(new InputStreamReader(is));
//	    	          String line = null;
//	    	          while ((line = br.readLine()) != null) {
//	    	              if (line.toLowerCase().startsWith("authentication :")) {
//	    	                  String statusStr = line.substring(line.lastIndexOf(":") + 1).trim();
//	    	                  if (statusStr.equalsIgnoreCase("False")) {
//	    	                	  login_status = false;
//	    	                  } else if (statusStr.equalsIgnoreCase("true")) {
//	    	                	  login_status = true;
//	    	                  }
//	    	              }
//	    	          }
//	    	          System.out.println("data" + cmd_op.toLowerCase());
//	    	          existval = p.exitValue();
//
//	    	      } catch (Exception e2) {
//	    	    	  login_status = false;
//	    	          System.out.println("[ERROR] RESTART PROBLEM " + e2);
//	    	          e2.printStackTrace();
//
//	    	      }
//
//
////	    			Hashtable env = new Hashtable();
//	    	//
////	    			// String adminName = "CN=itenterprise,CN=Users,DC=mcs-sx,DC=Com"; // chang
////	    			// username
////	    			// String adminName = "vijaytest@test.com"; // chang username
////	    			// String adminName = "adtest@test.com"; // chang username
////	    			String adminName = domain_name + "\\" + username; // chang username
////	    			// String adminPassword = "temp@123"; // change password
////	    			String adminPassword = password;
////	    			String ldapURL = url;
////	    			// String ldapURL = "ldap://testdc"; // change url & enable port 389
////	    			env.put(Context.INITIAL_CONTEXT_FACTORY, "com.sun.jndi.ldap.LdapCtxFactory");
////	    			// set security credentials
////	    			env.put(Context.SECURITY_AUTHENTICATION, "simple");
////	    			env.put(Context.SECURITY_PRINCIPAL, adminName);
////	    			// env.put(Context.s, adminName);
////	    			env.put(Context.SECURITY_CREDENTIALS, adminPassword);
////	    			// specify use of ssl
////	    			// env.put(Context.SECURITY_PROTOCOL, "ssl");
//	    	//
////	    			// connect to my domain controller
////	    			env.put(Context.PROVIDER_URL, ldapURL);
////	    			try {
//	    	//
////	    				// Create the initial directory context
////	    				DirContext ctx = new InitialLdapContext(env, null);
//	    	//
////	    				// Create the search controls
////	    				SearchControls searchCtls = new SearchControls();
//	    	//
////	    				// Specify the attributes to return
////	    				String returnedAtts[] = { "samaccountname", "mail", "cn", "givenname", "sn", "givenName", "displayName",
////	    						"employeeid", "telephonenumber", "department" };
////	    				searchCtls.setReturningAttributes(returnedAtts);
//	    	//
////	    				// Specify the search scope
////	    				searchCtls.setSearchScope(SearchControls.SUBTREE_SCOPE);
//	    	//
////	    				// specify the LDAP search filter
////	    				String searchFilter = "(&(objectClass=user) )";
//	    	//
////	    				// Specify the Base for the search
////	    				// String searchBase = "CN=Users,DC=mcs-sx,DC=Com"; // if dc com change then
////	    				// change here
////	    				String searchBase = "DC=IDFCBANKTEST,DC=Com"; // if dc com change then change here
////	    				// String searchBase = "DC=test,DC=Com"; // if dc com change then change here
//	    	//
////	    				// initialize counter to total the results
////	    				int totalResults = 0;
//	    	//
////	    				// Search for objects using the filter
////	    				NamingEnumeration answer = ctx.search(searchBase, searchFilter, searchCtls);
////	    				al = new ArrayList();
////	    				// Loop through the search results
////	    				while (answer.hasMoreElements()) {
////	    					SearchResult sr = (SearchResult) answer.next();
//	    	//
////	    					totalResults++;
//	    	//
////	    					// System.out.println(">>>" + sr.getName());
////	    					// Print out some of the attributes, catch the exception if the attributes have
////	    					// no values
////	    					
////	    					Attributes attrs = sr.getAttributes();
////	    					if (attrs != null) {
//	    	//
////	    						if (attrs.get("displayName") != null) {
//	    	//
////	    							name = (String) attrs.get("displayName").get();
//	    	//
////	    							System.out.println("Full Name : " + name);
////	    						} else {
////	    							name = "NA";
//	    	//
////	    						}
//	    	//
////	    						if (attrs.get("givenName") != null) {
////	    							firstName = (String) attrs.get("givenName").get();
//	    	//
////	    							System.out.println("First Name  : " + firstName);
////	    						} else {
////	    							firstName = "NA";
////	    							al.add(firstName);
////	    						}
//	    	//
////	    						if (attrs.get("sn") != null) {
////	    							surName = (String) attrs.get("sn").get();
//	    	//
////	    							System.out.println("Surname  : " + surName);
////	    						} else {
////	    							surName = "NA";
////	    							al.add(surName);
////	    						}
//	    	//
////	    						if (attrs.get("samaccountname") != null) {
////	    							loginName = (String) attrs.get("samaccountname").get();
//	    	//
////	    							System.out.println(" User Login name  : " + loginName);
////	    						} else {
////	    							loginName = "NA";
//	    	//
////	    						}
//	    	//
////	    						if (attrs.get("employeeid") != null) {
////	    							employeId = (String) attrs.get("employeeid").get();
//	    	//
////	    							System.out.println(" employeeid  : " + employeId);
////	    						} else {
////	    							employeId = "NA";
//	    	//
////	    						}
//	    	//
////	    						if (attrs.get("department") != null) {
////	    							depatment = (String) attrs.get("department").get();
//	    	//
////	    							System.out.println(" department  : " + depatment);
////	    						} else {
////	    							depatment = "NA";
//	    	//
////	    						}
//	    	//
////	    						if (attrs.get("mail") != null) {
////	    							emailId = (String) attrs.get("mail").get();
////	    							al.add(emailId);
////	    							System.out.println(" Email  : " + emailId);
////	    						} else {
////	    							emailId = "NA";
//	    	//
////	    						}
//	    	//
////	    						if (attrs.get("telephonenumber") != null) {
////	    							contactNo = (String) attrs.get("telephonenumber").get();
////	    							al.add(contactNo);
////	    							System.out.println("telephonenumber  : " + contactNo);
////	    						} else {
////	    							contactNo = "NA";
//	    	//
////	    						}
//	    	//
////	    						if (loginName != "NA" && depatment != "NA") {
////	    							// ItAsset(employeId, firstName, surName, loginName, depatment);
////	    							// helpdesk(name, emailId, contactNo, loginName, depatment);
////	    						}
//	    	//
////	    					}
//	    	//
////	    				}
////	    				System.out.println("login success");
////	    				login_status = true;
////	    				System.out.println("Total results: " + totalResults);
////	    				ctx.close();
//	    	//
////	    			} catch (NamingException e) {
////	    				System.err.println("Problem searching directory: " + e.getMessage());
////	    				login_status = false;
////	    			}
//	    	//
////	    			return login_status;
////	    		}
//	    		return login_status;
//}
	
	
	
}

