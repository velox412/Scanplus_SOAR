package AgentCommunication;

import java.io.DataInputStream;
import java.io.DataOutputStream;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.net.Socket;
import java.util.ArrayList;

import ATM.AppData;

public class ParamAgentCommunication {

//public static void main(String[] args) {
//	ParamAgentCommunication ParamAgentCommunication=new ParamAgentCommunication();
//	ParamAgentCommunication.setRequest("hello");
//	
//}
	
	public String setRequest(String request, String ip) {
		//System.out.println("Request For ATS :: " + request + " to " + ip);
		Socket s = null;
		String status = "";
		DataInputStream dis = null;
		
		try {
			
			 //System.out.println("AppData.SOAR_SERVER_IP::"+AppData.SOAR_SERVER_IP+"  AppData.SOAR_SERVER_PORT:: "+AppData.SOAR_SERVER_PORT);
			
			//System.out.println("AppData.SOAR_SERVER_PORT:: " + AppData.SOAR_SERVER_PORT);
			s = new Socket(ip, AppData.SOAR_SERVER_PORT);
			System.out.println("after socket");
			DataOutputStream dout = new DataOutputStream(s.getOutputStream());
			dout.writeUTF(request);
			dout.flush();
			System.out.println("Send Administrator policy sucess....");
			Thread.sleep(10 * 1000);
			dis = new DataInputStream(s.getInputStream());
			status = (String) dis.readUTF();

		} catch (Exception e) {
			status = "clientfail";
			System.out.println("[ERROR] Sending ATS Request :: " + e);
			e.printStackTrace();
		}
		return status;
	}

}
