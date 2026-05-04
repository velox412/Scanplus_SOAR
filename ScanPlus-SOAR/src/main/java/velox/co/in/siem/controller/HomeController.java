package velox.co.in.siem.controller;

import java.io.PrintWriter;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;

import org.json.simple.JSONArray;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.ModelMap;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;

import velox.co.in.siem.service.AdminService;
import velox.co.in.siem.service.HomeService;

@Controller
@RequestMapping("/home")
public class HomeController {
	@Autowired
	HomeService service;
	@RequestMapping(value = { "/SideUserScope" }, method = RequestMethod.POST)
	public void SideUserScope(ModelMap model,HttpServletRequest req,HttpServletResponse res,HttpSession session)
	{
		//System.out.println("Side Bar User Scope");
		JSONArray array=new JSONArray();
		PrintWriter out=null;
		String username=null;
		StringBuilder sb=null;
		try {
			username=session.getAttribute("username").toString();
			out=res.getWriter();
			
			String contextPath = req.getContextPath();
			
			sb=service.SideUserScopeList(username,contextPath,req);
			//System.out.println("response of side bar in controller="+sb);
			out.print(sb);
		} catch (Exception e) {
			System.err.println("Exception in viewSendingStatus Controller="+e);
		}
		finally {
			out.close();	
		}		
	
	}
	
	
	@RequestMapping(value = { "/HeaderUserScope" }, method = RequestMethod.POST)
	public void HeaderUserScope(ModelMap model,HttpServletRequest req,HttpServletResponse res,HttpSession session)
	{
		//System.out.println("Header  User Scope");
		JSONArray array=new JSONArray();
		PrintWriter out=null;
		String username=null;
		StringBuilder sb=null;
		try {
			username=session.getAttribute("username").toString();
			out=res.getWriter();			
			
			String contextPath = req.getContextPath();

			
			sb=service.HeaderUserScopeList(username,contextPath,req);
			//System.out.println("response of header in controller="+sb);
			out.print(sb);
		} catch (Exception e) {
			System.err.println("Exception in viewSendingStatus Controller="+e);
		}
		finally {
			out.close();	
		}		
	
	}
	@RequestMapping(value = { "/SidebarSession" }, method = RequestMethod.POST)
	public void SidebarSession(ModelMap model,HttpServletRequest req,HttpServletResponse res,HttpSession session)
	{
		//System.out.println("TSSHomeController Controller SidebarSession Method");
		
		String username=null;
		String sidebarValue = null;
		PrintWriter out = null;
		try {
			out=res.getWriter();
			username=session.getAttribute("username").toString();
			sidebarValue = req.getParameter("value");
			//System.out.println("valuessss:"+sidebarValue);
			session.setAttribute("highlight", sidebarValue);
			out.print("SUCCESS");
		} catch (Exception e) {
			System.err.println("Exception in TSSHomeController Controller SidebarSession method="+e);
		} finally {
			if (out != null) {
				out.close();
			}
		}
		
	
	}
}
