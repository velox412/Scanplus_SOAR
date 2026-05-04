package ATM;

public class Elastic {

	public static int NUMBER_OF_SHARDS  = 1;
	public static int NUMBER_OF_REPLICAS= 0;
	
	public static String CLUSTER_NAME 		= "SecureIT-SIEM";
	
	public static String INDEX_NAME 		= "device_all_logs";
	public static String INDEX_TYPE 		= "device_all_logs";
	
	public static String IP  = "192.168.0.180";
	public static int PORT= 9300;
}
