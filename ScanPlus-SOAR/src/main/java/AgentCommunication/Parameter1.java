package AgentCommunication;

import java.io.BufferedReader;
import java.io.FileReader;
import java.net.InetAddress;

/*
 * To change this template, choose Tools | Templates and open the template in
 * the editor.
 */
/**
 *
 * @author Velox
 */
public class Parameter1 {

    public void paramLoad() {
        readFromConfigFile();
       
    }

    public void readFromConfigFile() {

        String ALERT_INDEX = "";
        FileReader file = null;
        String line = null;

        BufferedReader buffer = null;

        String ES_IPADDRESS = "";
        int ES_PORT = 0;
        String ES_USERNAME = "";
        String ES_PASSWORD = "";
        String LOGGER_IPADDRESS = "";
        String LOGGER_PORT = "";
        String LOGGER_PORT_TO_Client="";
        String loggerport = "";
        String loggerscope="";
        String SCOPE_INDEX = "";
        String FILE_PATH = "";
        
        String DB_IPADDRESS = "";
        String DB_PASSWORD = "";
        String DB_USERNAME = "";
        String DB_PORT = "";
        String DB_SCHEMA = "";
        int SERVER_PORT = 0;
        String DB_TYPE = "";
        int CLIENT_PORT = 0;
        try {

            String path = "config.txt";
            file = new FileReader(path);
            buffer = new BufferedReader(file);

            while ((line = buffer.readLine()) != null) {
               int indexOfEquals = line.indexOf("=");
               if (indexOfEquals != -1) { 
                String lineSubStr = line.substring(0, indexOfEquals).trim();
               
                //System.out.println("lineSubStr:"+lineSubStr);
                if (lineSubStr.trim().toLowerCase().contentEquals("es_ipaddress")) {
                    // System.out.println("inside lineSubStr:"+lineSubStr);    
                    ES_IPADDRESS = line.substring(line.lastIndexOf("=") + 1);
                    AppData1.ES_IPADDRESS = ES_IPADDRESS.trim();
                }
                if (lineSubStr.trim().toLowerCase().contentEquals("es_port")) {
                    ES_PORT = Integer.parseInt(line.substring(line.lastIndexOf("=") + 1));
                    AppData1.ES_PORT = ES_PORT;
                }
                if (lineSubStr.trim().toLowerCase().contentEquals("es_username")) {
                    ES_USERNAME = line.substring(line.lastIndexOf("=") + 1);
                    AppData1.ES_USERNAME = ES_USERNAME.trim();
                }
                if (lineSubStr.trim().toLowerCase().contentEquals("es_password")) {
                    ES_PASSWORD = line.substring(line.lastIndexOf("=") + 1);
                    AppData1.ES_PASSWORD = ES_PASSWORD.trim();
                }
                if (lineSubStr.trim().toLowerCase().contentEquals("alert_index")) {
                    ALERT_INDEX = line.substring(line.lastIndexOf("=") + 1);
                    AppData1.ALERT_INDEX = ALERT_INDEX.trim();
                }
                if (lineSubStr.trim().toLowerCase().contentEquals("logger_ipaddress")) {
                    LOGGER_IPADDRESS = line.substring(line.lastIndexOf("=") + 1);
                    AppData1.LOGGER_IPADDRESS = LOGGER_IPADDRESS.trim();
                }
                if (lineSubStr.trim().toLowerCase().contentEquals("logger_port")) {
                    LOGGER_PORT = line.substring(line.lastIndexOf("=") + 1);
                    AppData1.LOGGER_PORT = LOGGER_PORT.trim();
                }
             
                if (lineSubStr.trim().toLowerCase().contentEquals("logger_port_to_client")) {
                    LOGGER_PORT_TO_Client = line.substring(line.lastIndexOf("=") + 1);
                    AppData1.LOGGER_PORT_TO_Client = LOGGER_PORT_TO_Client.trim();
                }
                if (lineSubStr.trim().toLowerCase().contentEquals("alert_port")) {
                    loggerport = line.substring(line.lastIndexOf("=") + 1);
                    AppData1.ALERT_PORT = loggerport.trim();
                }
                if (lineSubStr.trim().toLowerCase().contentEquals("branch")) {
                    loggerport = line.substring(line.lastIndexOf("=") + 1);
                    AppData1.BRANCH = loggerport.trim();
                }
                if (lineSubStr.trim().toLowerCase().contentEquals("scope_index")) {
                    loggerscope= line.substring(line.lastIndexOf("=") + 1);
                    AppData1.SCOPE_INDEX = loggerscope.trim();
                }
                
                
                 
                 
               
                
               
                
                } else {
                
            }
           
              
            }
            
              System.out.println("SCOPE_INDEX:"+AppData1.SCOPE_INDEX);
             
            
              
        } catch (Exception e) {
            e.printStackTrace();
        }

    }

  
}