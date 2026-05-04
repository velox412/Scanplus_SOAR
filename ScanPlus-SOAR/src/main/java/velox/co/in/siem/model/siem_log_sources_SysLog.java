package velox.co.in.siem.model;

import java.io.Serializable;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "siem_log_sources_SysLog")
public class siem_log_sources_SysLog implements Serializable{
	
	private static final long serialVersionUID = -6994620378281147497L;

	@Id
		@GeneratedValue(strategy = GenerationType.IDENTITY)
		@Column(name = "SR_NO", updatable = false, nullable = false)
		private int SR_NO;

		@Column(name = "Name")
		private String Name;
		
		@Column(name = "Source_Ip")
		private String Source_Ip;
		
		@Column(name = "Port")
		private String Port;
		
		@Column(name = "Log_Type")
		private String Log_Type;
		
		@Column(name = "Sub_Type")
		private String Sub_Type;
		
		@Column(name = "Version")
		private String Version;
		
		@Column(name = "Date")
		private String Date;
		
		@Column(name = "Status")
		private String Status;

		public int getSR_NO() {
			return SR_NO;
		}

		public void setSR_NO(int sR_NO) {
			SR_NO = sR_NO;
		}

		public String getName() {
			return Name;
		}

		public void setName(String name) {
			Name = name;
		}

		public String getSource_Ip() {
			return Source_Ip;
		}

		public void setSource_Ip(String source_Ip) {
			Source_Ip = source_Ip;
		}

		public String getPort() {
			return Port;
		}

		public void setPort(String port) {
			Port = port;
		}

		public String getLog_Type() {
			return Log_Type;
		}

		public void setLog_Type(String log_Type) {
			Log_Type = log_Type;
		}

		public String getSub_Type() {
			return Sub_Type;
		}

		public void setSub_Type(String sub_Type) {
			Sub_Type = sub_Type;
		}

		public String getVersion() {
			return Version;
		}

		public void setVersion(String version) {
			Version = version;
		}

		public String getDate() {
			return Date;
		}

		public void setDate(String date) {
			Date = date;
		}

		public static long getSerialversionuid() {
			return serialVersionUID;
		}
		
		

		public String getStatus() {
			return Status;
		}

		public void setStatus(String status) {
			Status = status;
		}

		@Override
		public String toString() {
			return "siem_log_sources_SysLog [SR_NO=" + SR_NO + ", Name=" + Name + ", Source_Ip=" + Source_Ip + ", Port="
					+ Port + ", Log_Type=" + Log_Type + ", Sub_Type=" + Sub_Type + ", Version=" + Version + ", Date="
					+ Date + ", Status=" + Status + "]";
		}
		
		

}
