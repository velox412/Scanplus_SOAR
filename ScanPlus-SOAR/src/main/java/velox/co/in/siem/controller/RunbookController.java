package velox.co.in.siem.controller;


import org.json.JSONArray;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

import velox.co.in.siem.model.RunbookModel;
import velox.co.in.siem.service.RunbookService;

import java.util.Date;
import java.util.List;

@Controller
@RequestMapping("/runbook")
public class RunbookController {

    @Autowired
    private RunbookService runbookService;

    /** ---------- CREATE ---------- */
    @RequestMapping(value = "/saveRunbook", method = RequestMethod.POST)
    @ResponseBody
    public String saveRunbook(@RequestBody RunbookModel rb) {
        JSONObject resp = new JSONObject();
        try {
            rb.setCreatedDate(new Date());
            rb.setUpdatedDate(new Date());
            runbookService.save(rb);
            resp.put("success", true);
            resp.put("message", "Runbook saved successfully");
        } catch (Exception e) {
            resp.put("success", false);
            resp.put("message", e.getMessage());
        }
        return resp.toString();
    }

    /** ---------- READ ALL ---------- */
    @RequestMapping(value = "/getRunbooks", method = RequestMethod.GET)
    @ResponseBody
    public String getRunbooks() {
        JSONArray array = new JSONArray();
        try {
            List<RunbookModel> list = runbookService.getAll();
            for (RunbookModel r : list) {
                JSONObject jo = new JSONObject();
                jo.put("runbookId", r.getRunbookId());
                jo.put("runbookName", r.getRunbookName());
                jo.put("description", r.getDescription() != null ? r.getDescription() : "");
                jo.put("createdBy", r.getCreatedBy() != null ? r.getCreatedBy() : "");
                jo.put("createdDate", r.getCreatedDate() != null ? r.getCreatedDate().toString() : "");
                jo.put("updatedBy", r.getUpdatedBy() != null ? r.getUpdatedBy() : "");
                jo.put("updatedDate", r.getUpdatedDate() != null ? r.getUpdatedDate().toString() : "");
                jo.put("status", r.getStatus() != null ? r.getStatus() : "active");
                array.put(jo);
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
        return array.toString();
    }

    /** ---------- UPDATE ---------- */
    @RequestMapping(value = "/updateRunbook", method = RequestMethod.POST)
    @ResponseBody
    public String updateRunbook(@RequestBody RunbookModel rb) {
        JSONObject resp = new JSONObject();
        try {
            RunbookModel existing = runbookService.getById(rb.getRunbookId());
            if (existing == null) {
                resp.put("success", false);
                resp.put("message", "Runbook not found");
                return resp.toString();
            }
            existing.setRunbookName(rb.getRunbookName());
            existing.setDescription(rb.getDescription());
            existing.setStatus(rb.getStatus());
            existing.setUpdatedBy(rb.getUpdatedBy());
            existing.setUpdatedDate(new Date());
            runbookService.update(existing);

            resp.put("success", true);
            resp.put("message", "Runbook updated");
        } catch (Exception e) {
            resp.put("success", false);
            resp.put("message", e.getMessage());
        }
        return resp.toString();
    }

    /** ---------- DELETE ---------- */
    @RequestMapping(value = "/deleteRunbook", method = RequestMethod.POST)
    @ResponseBody
    public String deleteRunbook(@RequestParam("RUNBOOK_ID") Long id) {   // <-- match DB column
        JSONObject resp = new JSONObject();
        try {
            runbookService.delete(id);
            resp.put("success", true);
            resp.put("message", "Runbook deleted");
        } catch (Exception e) {
            resp.put("success", false);
            resp.put("message", e.getMessage());
        }
        return resp.toString();
    }
}
