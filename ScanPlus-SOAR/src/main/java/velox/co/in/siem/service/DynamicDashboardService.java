package velox.co.in.siem.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Query;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import velox.co.in.siem.model.Dashboard;
import velox.co.in.siem.model.DynamicChart;

import java.util.ArrayList;
import java.util.List;

@Service
public class DynamicDashboardService {

    @Autowired
    private SessionFactory sessionFactory;

    @Transactional
    public String saveDashboard(Dashboard dashboard) {
        Session session = sessionFactory.getCurrentSession();
        try {
            // Validate input
            if (dashboard.getFrontendId() == null || dashboard.getFrontendId().isEmpty()) {
                return "Frontend ID is required";
            }
            if (dashboard.getDashboardName() == null || dashboard.getDashboardName().isEmpty()) {
                return "Dashboard name is required";
            }

            // Check if dashboard with frontendId exists
            Dashboard existingDashboard = (Dashboard) session
                    .createQuery("from Dashboard where frontendId = :frontendId")
                    .setParameter("frontendId", dashboard.getFrontendId())
                    .uniqueResult();

            if (existingDashboard != null) {
                // Update existing dashboard
                existingDashboard.setDashboardName(dashboard.getDashboardName());
                existingDashboard.setCreatedAt(dashboard.getCreatedAt());
                existingDashboard.setChartIds(dashboard.getChartIds() != null ? dashboard.getChartIds() : "[]");
                session.update(existingDashboard);
            } else {
                // Save new dashboard
                dashboard.setChartIds("[]");
                session.save(dashboard);
            }
            return "success";
        } catch (Exception e) {
            e.printStackTrace();
            return "Failed to save dashboard: " + e.getMessage();
        }
    }

    @SuppressWarnings("unchecked")
    @Transactional(readOnly = true)
    public List<Dashboard> getAllDashboards() {
        Session session = sessionFactory.getCurrentSession();
        try {
            Query query = session.createQuery("from Dashboard order by dashboardName");
            return (List<Dashboard>) query.list();
        } catch (Exception e) {
            throw new RuntimeException("Failed to retrieve dashboards", e);
        }
    }

    @SuppressWarnings("unchecked")
    @Transactional(readOnly = true)
    public List<DynamicChart> getChartsForDashboard(String frontendId) {
        Session session = sessionFactory.getCurrentSession();
        try {
            Query query = session.createQuery("from DynamicChart where dashboardId = :dashboardId");
            query.setParameter("dashboardId", frontendId);
            return (List<DynamicChart>) query.list();
        } catch (Exception e) {
            throw new RuntimeException("Failed to retrieve charts for dashboard: " + frontendId, e);
        }
    }

    @Transactional
    public String deleteDashboard(String frontendId) {
        Session session = sessionFactory.getCurrentSession();
        try {
            Dashboard dashboard = (Dashboard) session
                    .createQuery("from Dashboard where frontendId = :frontendId")
                    .setParameter("frontendId", frontendId)
                    .uniqueResult();
            if (dashboard != null) {
                // Delete associated charts
                session.createQuery("delete from DynamicChart where dashboardId = :dashboardId")
                        .setParameter("dashboardId", frontendId)
                        .executeUpdate();
                // Delete dashboard
                session.delete(dashboard);
                return "success";
            } else {
                return "Dashboard not found: " + frontendId;
            }
        } catch (Exception e) {
            e.printStackTrace();
            return "Failed to delete dashboard: " + e.getMessage();
        }
    }

    @Transactional
    public String deleteDashboardMetric(String frontendId, String metricId) {
        Session session = sessionFactory.getCurrentSession();
        try {
            Dashboard dashboard = (Dashboard) session
                    .createQuery("from Dashboard where frontendId = :frontendId")
                    .setParameter("frontendId", frontendId)
                    .uniqueResult();
            if (dashboard == null) {
                return "Dashboard not found: " + frontendId;
            }

            // Delete the chart
            DynamicChart chart = (DynamicChart) session
                    .createQuery("from DynamicChart where id = :chartId and dashboardId = :dashboardId")
                    .setParameter("chartId", Long.parseLong(metricId.replace("metric-", "")))
                    .setParameter("dashboardId", frontendId)
                    .uniqueResult();
            if (chart == null) {
                return "Metric not found: " + metricId;
            }

            session.delete(chart);

            // Update chart_ids
            ObjectMapper mapper = new ObjectMapper();
            List<Long> chartIds = dashboard.getChartIds() != null && !dashboard.getChartIds().isEmpty()
                    ? mapper.readValue(dashboard.getChartIds(), new TypeReference<List<Long>>(){})
                    : new ArrayList<>();
            chartIds.remove(Long.parseLong(metricId.replace("metric-", "")));
            dashboard.setChartIds(mapper.writeValueAsString(chartIds));
            session.update(dashboard);

            return "success";
        } catch (Exception e) {
            e.printStackTrace();
            return "Failed to delete metric: " + e.getMessage();
        }
    }

    @Transactional
    public String saveChart1(DynamicChart chart) {
        Session session = sessionFactory.getCurrentSession();
        try {
            // Validate input
            if (chart.getDashboardId() == null || chart.getDashboardId().isEmpty()) {
                return "Dashboard ID is required";
            }
            if (chart.getChartName() == null || chart.getChartName().isEmpty()) {
                return "Chart name is required";
            }
            if (chart.getCategory() == null || chart.getCategory().isEmpty()) {
                return "Category is required";
            }
            if (chart.getChartType() == null || chart.getChartType().isEmpty()) {
                return "Chart type is required";
            }
            if (chart.getField() == null || chart.getField().isEmpty()) {
                return "Field is required";
            }
            if (chart.getTopRecords() == null || chart.getTopRecords().isEmpty()) {
                return "Top records is required";
            }
            if (chart.getSize() == null) {
                return "Chart size is required";
            }

            // Check for duplicate chart name
            Long existingChartCount = (Long) session
                    .createQuery("select count(*) from DynamicChart where dashboardId = :dashboardId and chartName = :chartName")
                    .setParameter("dashboardId", chart.getDashboardId())
                    .setParameter("chartName", chart.getChartName())
                    .uniqueResult();
            if (existingChartCount > 0) {
                return "Chart name already exists in this dashboard";
            }

            // Verify dashboard exists
            Dashboard dashboard = (Dashboard) session
                    .createQuery("from Dashboard where frontendId = :frontendId")
                    .setParameter("frontendId", chart.getDashboardId())
                    .uniqueResult();
            if (dashboard == null) {
                return "Dashboard not found";
            }

            // Save the chart (ID will be generated by the database)
            session.persist(chart);
            session.flush(); // Ensure the ID is generated
            Long chartId = chart.getId();
            if (chartId == null) {
                return "Failed to generate chart ID";
            }

            // Update dashboard's chart_ids
            ObjectMapper mapper = new ObjectMapper();
            List<Long> chartIds = dashboard.getChartIds() != null && !dashboard.getChartIds().isEmpty()
                    ? mapper.readValue(dashboard.getChartIds(), new TypeReference<List<Long>>(){})
                    : new ArrayList<>();
            chartIds.add(chartId);
            dashboard.setChartIds(mapper.writeValueAsString(chartIds));
            session.update(dashboard);

            return "success:" + chartId;
        } catch (Exception e) {
            e.printStackTrace();
            return "Failed to save chart: " + e.getMessage();
        }
    }
}
