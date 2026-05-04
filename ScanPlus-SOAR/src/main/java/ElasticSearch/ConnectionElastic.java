package ElasticSearch;

import ATM.AppData;

public class ConnectionElastic {
//219
//	public static String INDEX_NAME = "winlogbeat-logdata2"; 
//	public static String INDEX_NAME1 = "filebeat-datalog12";
//	public static String INDEX_NAME2 = "filebeat-mysqllogdata1";
//	public static String INDEX_NAME3 = "filebeat-apachelogdata1";
//	public static String INDEX_NAME4 = "filebeat-mssqlogdata1";
	
	
	public static String INDEX_NAME = "winlogbeat-logdata2"; 
	public static String INDEX_NAME1 = "filebeat-datalog12";
	public static String INDEX_NAME2 = "filebeat-mysqllogdata1";
	public static String INDEX_NAME3 = "filebeat-apachelogdata1";
	public static String INDEX_NAME4 = "filebeat-mssqlogdata1";

	
	public static String getConnection() {

		String ELASTIC_SEARCH_IP = AppData.ELASTICSEARCHIP;
		int ELASTIC_SEARCH_PORT = AppData.ELASTICSEARCHPORT;
		String REQUEST_TYPE = "http";
		String username=AppData.ELASTICSEARCHUSERNAME;
		String passowrd=AppData.ELASTICSEARCHPASSWORD;

		return ELASTIC_SEARCH_IP + "~" + ELASTIC_SEARCH_PORT + "~" + REQUEST_TYPE+ "~" + username+ "~" + passowrd;
	}
}
