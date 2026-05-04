package AgentCommunication;

import java.io.Serializable;
import java.util.*;
import org.json.JSONArray;



/**
 *
 * @author hp
 */
public class EventDao implements Serializable {

	public EventDao() {
		
	}

	private String paramStatus;
	private static final long serialVersionUID = 1L;
	private String destinationDirectory;
	private String sourceDirectory;
	private String filename;
	private long fileSize;
	private byte[] fileData;
	private String status;
	private String fileserver_ip;
	private String PORT;
	private String filename_PORT;
	private String multicast_ip;
	private String udp_client_port;
	private int packet_no;
	private ArrayList iplist;
	private String printscreen_block_param; 
  

	public String getPrintscreen_block_param() {
		return printscreen_block_param;
	}

	public void setPrintscreen_block_param(String printscreen_block_param) {
		this.printscreen_block_param = printscreen_block_param;
	}
	
	private String resend_status;
	private String ttl;
	private String branch_name;
	private String file_id;
	private String otp;
	private HashMap<String, String> userData;
	private String file_copy_param;
	private String username;
	private String password;
	private String mobile_no;
	private String activity;
	private String devicename;
	private String device_ip;
	private ArrayList userList;
	private String timebase_id;
	private String increaseTime;
	// Patch management
	private ArrayList patchList;
	private String hotfixid;
	private int packet_size;
	private long file_size;
	private byte[] sizefile;
	private String multicast_id;
	private int packet_count;
	private String file_status;
	private String var_excute;
	private String var_restart;
	private String client_ip;
	private String var_usb;
	private String var_mtp;
	private String write_mode;
	private String execute_mode;
	private String autorun_status;
	private TreeMap registryEntry;
	private String appname;
	private String apppath;
	private ArrayList appnameList;
	HashMap<String, String> servicemap;
	private ArrayList home_mode;
	private ArrayList path;
	private String FromDate;
	private String ToDate;
	private ArrayList poolfileList;
	private ArrayList fileList;
	private ArrayList folderList;
	private String folderPath;
	private String folderPathStatus;
	private String poolfilePath;
	private String sendStatus;
	private String copyPath;
	HashMap<String, String> policyMap;
	private String setPath;
	private String folderevent;
	private String pullFileEventType;
	private String pullFileDestFolder;
	private String auditUserType;
	private String atmUserPassword;
	private String atmUserName;

}
