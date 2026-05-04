package velox.co.in.siem.controller;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.PrintWriter;
import java.text.SimpleDateFormat;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;

import org.apache.poi.ss.usermodel.*;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.json.JSONArray;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Controller;
import org.springframework.ui.ModelMap;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.servlet.ModelAndView;

import ElasticSearch.*;
import velox.co.in.siem.service.AlertRuleService;
import velox.co.in.siem.service.GeographicalService;

@Controller
@RequestMapping("/geographicaldashboard")
public class GeographicalController {

    @Autowired
    private GeographicalService geographservice;

    // Critical Fix: Use @Qualifier and make optional until service is fixed
    @Autowired(required = false)
    @Qualifier("alertRuleService")  // Must match @Service("alertRuleService")
    private AlertRuleService alertRuleService;

    // ====================== HOME ======================
    @RequestMapping(value = { "/geographicaldashboardhome" })
    public ModelAndView adminhome() {
        return new ModelAndView("AllRawEvent");
    }

    // ====================== GET TYPE ======================
    @RequestMapping(value = { "/getType" }, method = RequestMethod.POST)
    public void getType(HttpServletResponse response) {
        PrintWriter out = null;
        try {
            out = response.getWriter();
            JSONArray result = geographservice.getType();
            out.print(result);
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            if (out != null) out.close();
        }
    }

    // ====================== INSERT RELATIONAL RULES (Uses AlertRuleService) ======================
    @RequestMapping(value = { "/insertRelationalRules" }, method = RequestMethod.POST)
    public void insertRelationalRules(HttpServletRequest request, HttpServletResponse response) {
        PrintWriter out = null;
        try {
            out = response.getWriter();
            String rulename = request.getParameter("alertrules");

            String result;

            if (alertRuleService != null) {
                result = alertRuleService.saveAlert(rulename);
                System.out.println("saveAlert result: " + result);
            } else {
                System.err.println("AlertRuleService is NULL! Bean not found in context.");
                result = "{\"error\": \"AlertRuleService not configured\"}";
            }

            out.print(result);

        } catch (Exception e) {
            e.printStackTrace();
            if (out != null) {
                out.print("{\"error\": \"Server error\"}");
            }
        } finally {
            if (out != null) out.close();
        }
    }

    // ====================== LIST QUERY ======================
    @RequestMapping(value = { "/listquery" }, method = RequestMethod.POST)
    public void listquery(HttpServletRequest request, HttpServletResponse response) {
        PrintWriter out = null;
        try {
            String query = request.getParameter("query");
            String fromDate = request.getParameter("FromDate");
            String toDate = request.getParameter("ToDate");

            out = response.getWriter();
            QueryDashboard_DaoImpl dc = new QueryDashboard_DaoImpl();
            JSONArray result = dc.searchquerybuilderDAO(query, fromDate, toDate);
            out.print(result);
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            if (out != null) out.close();
        }
    }

    // ====================== EXCEL EXPORT ======================
    @RequestMapping(value = { "/resultqueryexport" }, method = RequestMethod.GET)
    public void downloadExcel(HttpServletRequest request, HttpServletResponse response) {
        try {
            String query = request.getParameter("query");
            String fromDate = request.getParameter("FromDate");
            String toDate = request.getParameter("ToDate");

            byte[] excelBytes = generateExcel(query, fromDate, toDate);
            String formattedDate = LocalDateTime.now().format(DateTimeFormatter.ofPattern("dd-MM-yyyy"));

            response.setContentType("application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
            response.setHeader("Content-Disposition", "attachment; filename=FilteredReport_" + formattedDate + ".xlsx");
            response.getOutputStream().write(excelBytes);
            response.getOutputStream().flush();
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    private byte[] generateExcel(String query, String fromDate, String toDate) throws IOException {
        AllEventCollector1 dc = new AllEventCollector1();
        JSONArray events = dc.searchquerybuilderDAO(query, fromDate, toDate);

        Workbook workbook = new XSSFWorkbook();
        populateSheet(workbook.createSheet("Filtered Events"), events);

        ByteArrayOutputStream out = new ByteArrayOutputStream();
        workbook.write(out);
        workbook.close();
        return out.toByteArray();
    }

    private void populateSheet(Sheet sheet, JSONArray jsonArray) {
        if (jsonArray == null || jsonArray.length() == 0) return;

        Row headerRow = sheet.createRow(0);
        JSONObject first = jsonArray.getJSONObject(0);
        JSONArray columns = first.getJSONArray("columns");

        for (int i = 0; i < columns.length(); i++) {
            Cell cell = headerRow.createCell(i);
            cell.setCellValue(columns.getString(i));
        }

        int rowIndex = 1;
        for (int i = 0; i < jsonArray.length(); i++) {
            JSONObject obj = jsonArray.getJSONObject(i);
            JSONArray rows = obj.getJSONArray("rows");
            for (int j = 0; j < rows.length(); j++) {
                JSONArray rowData = rows.getJSONArray(j);
                Row row = sheet.createRow(rowIndex++);
                for (int k = 0; k < rowData.length(); k++) {
                    row.createCell(k).setCellValue(rowData.getString(k));
                }
            }
        }
    }

    // ====================== OTHER ENDPOINTS (Unchanged & Cleaned) ======================

    @RequestMapping(value = { "/getAllEventListingparticularidalert1" }, method = RequestMethod.POST)
    public void getAllEventListingparticularidalert1(HttpServletRequest request, HttpServletResponse res) {
        try {
            String id = request.getParameter("id");
            AllEventCollector1 dc = new AllEventCollector1();
            String logSource = dc.viewAllEventListing4particulaidalert1(id);
            PrintWriter out = res.getWriter();
            out.print(logSource);
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    @RequestMapping(value = { "/getAllEventListingdistinctrule" }, method = RequestMethod.POST)
    public void getAllEventListingdistinctrule(HttpServletRequest request, HttpServletResponse res) {
        try {
            AllEventCollector1 dc = new AllEventCollector1();
            JSONArray logSource = dc.viewAllEventListingdistinctrule();
            PrintWriter out = res.getWriter();
            out.print(logSource);
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    @RequestMapping(value = { "/insertQuerieswithTag" }, method = RequestMethod.POST)
    public void insertQuerieswithTag(HttpServletRequest request, HttpServletResponse response) {
        PrintWriter out = null;
        try {
            String query = request.getParameter("query");
            String fromDate = request.getParameter("FromDate");
            String toDate = request.getParameter("ToDate");
            String title = request.getParameter("Title");
            String desc = request.getParameter("Description");
            String tags = request.getParameter("Tag");
            String label = request.getParameter("label");

            out = response.getWriter();
            AllEventCollector1 ac = new AllEventCollector1();
            String result = ac.insertQuerywithTag(query, fromDate, toDate, title, desc, tags, label);
            out.print(result);
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            if (out != null) out.close();
        }
    }
    
    @RequestMapping(value = { "/queriesbytagname" }, method = RequestMethod.POST)
	public JSONArray queriesbytagname(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		System.out.print(" inside controllersearch by query ");

		PrintWriter out2 = null;

//		 command2 = null;
		try {
			String tag = request.getParameter("tag");
//			String FromDate = request.getParameter("FromDate");
//			String ToDate = request.getParameter("ToDate");
			// System.out.print("timerange: "+timerange);
			// System.out.print("in mid");
			out2 = response.getWriter();
			// command2 = geographservice.searchservice(query);
			System.out.println("tag name" + tag);
			AllEventCollector1 dc = new AllEventCollector1();
//			command2 = dc.queriesListByTagName(tag);//backup
			JSONArray command2 = dc.queriesListByTags(tag);
			System.out.println("response String" + command2);

			out2.print(command2);

		} catch (Exception e) {
			// System.out.println("Exception in AddDCommandController CommandthreateSuccess
			// method: " + e);
			e.printStackTrace();
		} finally {
			out2.close();
		}
		// }

		return null;

	}
    
    
    @RequestMapping(value = { "/eventactions" }, method = RequestMethod.POST)
    public void eventactions(HttpServletRequest request, HttpServletResponse res) {
        try {
            String type = request.getParameter("type");
            AlertCollector dc = new AlertCollector();
            JSONArray result = dc.queriesListByTagName(type);
            PrintWriter out = res.getWriter();
            out.print(result.toString());
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    // ... Keep all other methods exactly as-is (they are fine)

    @RequestMapping(value = { "/getSubType" }, method = RequestMethod.POST)
    public void getSubType(HttpServletRequest request, HttpServletResponse response) {
        PrintWriter out = null;
        try {
            String type = request.getParameter("type");
            out = response.getWriter();
            JSONArray result = geographservice.getSubType(type);
            out.print(result);
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            if (out != null) out.close();
        }
    }

    @RequestMapping(value = { "/EventPieCharttag" }, method = RequestMethod.POST)
	public void EventPieCharttag(ModelMap model, HttpServletRequest request, HttpServletResponse res) {

		try {

			AlertCollector dc = new AlertCollector();
			// System.out.println("in try block 1st :::");
//			String timerange = request.getParameter("time");
//			String status = request.getParameter("status");
//			System.out.println("timerange EventPieChart :::" + timerange);
			JSONArray filteredRecords = dc.getListofalertsstatus();
			// System.out.println("after filteredRecords 1st:::");

			PrintWriter out = null;
			out = res.getWriter();
			out.print(filteredRecords.toString());
		} catch (Exception e) {
			e.printStackTrace();
		}

	}
    // Add other methods similarly if needed...
    
    @RequestMapping(value = { "/updateQuerieswithTag" }, method = RequestMethod.POST)
	public JSONArray updateDatawithtag(ModelMap model, HttpServletRequest request, HttpServletResponse response,
			HttpSession session) {

		System.out.print(" inside controllersearch by query ");

		PrintWriter out2 = null;

//		JSONArray command2 = null;
		try {
			String query = request.getParameter("query");
			String FromDate = request.getParameter("FromDate");
			String ToDate = request.getParameter("ToDate");
			String Title = request.getParameter("Title");
			String Description = request.getParameter("Description");
			String Tags = request.getParameter("Tag");

			String id = request.getParameter("documentid");
//			String FromDate = request.getParameter("FromDate");
//			String ToDate = request.getParameter("ToDate");
			// System.out.print("timerange: "+timerange);
			// System.out.print("in mid");
			out2 = response.getWriter();

			// command2 = geographservice.searchservice(query);
			AllEventCollector1 ac = new AllEventCollector1();

//			String query = request.getParameter("query");

			// System.out.print("timerange: "+timerange);
			// System.out.print("in mid");
			out2 = response.getWriter();
			// command2 = geographservice.searchservice(query);
//			AllEventCollector1 dc = new AllEventCollector1();
			// Back up final
//			String insertQuery = ac.insertQuerybk(query,FromDate,ToDate);
			String insertQuery = ac.updateQuerywithTag(query, FromDate, ToDate, Title, Description, Tags, id);
//			System.out.println("response array" + command2);
			System.out.println("update queryy::::" + insertQuery);

			out2.print(insertQuery);

//		
//				System.out.println("inside success");
//				dc.insertQuery(query);
//			}

//			JSONObject object = command2.getJSONObject(0);
//			System.out.println("json object:::" + object);
//
//			if (object.toString().equalsIgnoreCase("bad")) {
//				System.out.println("inside bad request");
//			} else {
//				System.out.println("inside success");
//				ac.insertQuery(query);
//			}

		} catch (Exception e) {
			e.printStackTrace();
			// System.out.println("Exception in AddDCommandController CommandthreateSuccess
			// method: " + e);
		} finally {
			out2.close();
		}
		// }

		return null;

	}
}