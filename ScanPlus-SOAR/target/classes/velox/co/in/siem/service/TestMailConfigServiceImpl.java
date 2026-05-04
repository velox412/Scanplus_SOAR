package velox.co.in.siem.service;

import java.util.List;
import java.util.Properties;

import javax.mail.BodyPart;
import javax.mail.Message;
import javax.mail.Multipart;
import javax.mail.PasswordAuthentication;
import javax.mail.Session;
import javax.mail.Transport;
import javax.mail.internet.InternetAddress;
import javax.mail.internet.MimeBodyPart;
import javax.mail.internet.MimeMessage;
import javax.mail.internet.MimeMultipart;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service("testmailservice")
@Transactional
public class TestMailConfigServiceImpl implements  TestMailConfigService {

	@Override
	public String sendtestparamService(String hostname, String authentication, String port, String mailid,
			final String Senderid, final String pass, String usermail) {
		String value="";
		  try {
			  System.out.println("Senderiddddddd"+authentication);
	          System.out.println("Senderiddddddd"+Senderid);
	          System.out.println("password"+pass);
	          System.out.println("mailiddddd"+mailid);
	          System.out.println("usermaillll"+usermail);
	            Properties props = new Properties();
	            props.put("mail.smtp.auth", "true");
	            props.put("mail.transport.protocol", "smtp");
	            props.put("mail.smtp.ssl.trust", "*");

	            props.put("mail.smtp.host", hostname);
	            props.put("mail.smtp.port", "" + port);

	            // Get the Session object.
	            Session session = Session.getInstance(props,
	                    new javax.mail.Authenticator() {

	                        protected PasswordAuthentication getPasswordAuthentication() {
	                            return new PasswordAuthentication(Senderid, pass);
	                        }
	                    });

	            /*
	             * Properties props = null; props = new Properties();
	             * props.put("mail.smtp.auth", "true"); props.put("mail.smtp.ssl.trust",
	             * "*"); host="mail.velox.co.in"; props.put("mail.smtp.host", host);
	             * props.put("mail.smtp.port", "25");
	             *
	             *
	             *
	             * Session session = Session.getDefaultInstance(properties, new
	             * javax.mail.Authenticator() {
	             *
	             * @Override protected PasswordAuthentication
	             * getPasswordAuthentication() { return new
	             * PasswordAuthentication(autho, password); } });
	             */
	            MimeMessage message = new MimeMessage(session);

	            message.setFrom(new InternetAddress(mailid));
	            message.setRecipients(Message.RecipientType.TO,
	                    InternetAddress.parse(usermail));
	            message.setSubject("test");

	        //ccto=ccto.replaceAll("," , '"'+","+'"');
	            // Set cc: header field of the header.
	            // Create the message part
	            BodyPart messageBodyPart = new MimeBodyPart();

	            // Now set the actual message
	            messageBodyPart.setContent("test",
	                    "text/html");

	            // Create a multipar message
	            Multipart multipart = new MimeMultipart();

	            // Set text message part
	            multipart.addBodyPart(messageBodyPart);

	            // Part two is attachment
	            // Send the complete message parts
	            message.setContent(multipart);

	            // Send message
	            try {
	            	
	                Transport.send(message);

	                System.out.println("[INFO] Mail Sent");
	               // out.print("success");
	                value="success";
	            } catch (Exception owner1) {
	            	owner1.printStackTrace();
	//out.print("fail");
	            	value="fail";
	                System.out.println("[ERROR] mail owner esc  : " + owner1);
	            }
	        } catch (Exception e) {
	            e.printStackTrace();
	        }
		
		
		return value;
	}

}
