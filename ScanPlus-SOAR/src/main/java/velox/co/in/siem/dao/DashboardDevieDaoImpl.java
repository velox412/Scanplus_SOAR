package velox.co.in.siem.dao;

import java.util.ArrayList;
import java.util.List;

import javax.servlet.http.HttpSession;

import org.hibernate.Criteria;
import org.hibernate.Query;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.ProjectionList;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.json.JSONArray;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import velox.co.in.siem.model.add_device;
import velox.co.in.siem.model.siem_events_todays_stats;


@Repository("dashboarddevice_dao")
@Transactional
public class DashboardDevieDaoImpl extends AbstractDao<Integer, add_device> implements DashboardDevieDao {


	@Autowired
	SessionFactory sessionFactory;


	public JSONArray  getDevice1(HttpSession session){
		
		List totalRowCount = null ;
		JSONArray array=new JSONArray ();
			       // //System.out.println("Inside the getthreaViewer ...!!!");
			      
					try {
						String branch=session.getAttribute("parameter").toString();
						branch=branch.replaceAll(",", "','");
					
					
						Query query=getSession().createSQLQuery("select device_ip from add_device where location IN ('"+branch+"')");
						ArrayList ip5=  (ArrayList) query.list();
						//System.out.println("ip list!!!!"+ip5);
						////System.out.println("Before Projection List ");
						Session s=getSession();
						
					//	//System.out.println("s ="+s);
						Criteria crit = getSession().createCriteria(add_device.class);
						ProjectionList proList = Projections.projectionList();
						
						  proList.add(Projections.count("device_ip"));
						crit.add(Restrictions.in("device_ip", ip5));
						 
						  crit.setProjection(proList);
						  
							 totalRowCount = crit.list();
						array.put(totalRowCount);
						
						
					} catch (Exception e) {
						e.printStackTrace();
						// TODO: handle exception
					}
					//array1.put(array);
					////System.out.println("jsonarray"+ totalRowCount);
//					return array;
					return array;
					
	}


	



	
}
