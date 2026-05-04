package velox.co.in.siem.service;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.util.ArrayList;
import java.util.Iterator;
import java.util.List;
import java.util.Vector;

import javax.servlet.http.HttpServletRequest;
import javax.xml.parsers.DocumentBuilderFactory;

import org.apache.commons.io.FileUtils;
import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.xssf.usermodel.XSSFCell;
import org.apache.poi.xssf.usermodel.XSSFRow;
import org.apache.poi.xssf.usermodel.XSSFSheet;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import velox.co.in.siem.dao.UploadEnggDataDao;
import velox.co.in.siem.model.add_device;
@Service("UploadDataService")
@Transactional
public class UploadEnggDataServiceImpl implements UploadDataService{
	@Autowired
	UploadEnggDataDao upload_data;
	
	@Override
	public String setUsersParameter(HttpServletRequest request) {
		// TODO Auto-generated method stub
		return upload_data.setUsersParameter(request);
	}

	@Override
	public String getEnggData(String rootPath, String myFileFileName, MultipartFile file) {
		// TODO Auto-generated method stub
		return upload_data.getUsersParameter(rootPath,myFileFileName,file);
	}

}
