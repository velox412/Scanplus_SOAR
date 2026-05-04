package velox.co.in.siem.service;

import javax.servlet.http.HttpServletRequest;

import org.springframework.web.multipart.MultipartFile;

public interface UploadDataService {
	public String getEnggData(String rootPath,String myFileFileName,MultipartFile file);
	
	public String setUsersParameter(HttpServletRequest request);
}
