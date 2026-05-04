package velox.co.in.siem.model;

import javax.persistence.*;

@Entity
@Table(name = "dashboards")
public class Dashboard {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "dashboard_name", nullable = false)
    private String dashboardName;

    @Column(name = "frontend_id", unique = true)
    private String frontendId;

    @Column(name = "chart_ids")
    private String chartIds;

    @Column(name = "created_at")
    private String createdAt;

    public Dashboard() {
    }

    public Dashboard(String dashboardName) {
        this.dashboardName = dashboardName;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getDashboardName() {
        return dashboardName;
    }

    public void setDashboardName(String dashboardName) {
        this.dashboardName = dashboardName;
    }

    public String getFrontendId() {
        return frontendId;
    }

    public void setFrontendId(String frontendId) {
        this.frontendId = frontendId;
    }

    public String getChartIds() {
        return chartIds;
    }

    public void setChartIds(String chartIds) {
        this.chartIds = chartIds;
    }

    public String getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(String createdAt) {
        this.createdAt = createdAt;
    }

    @Override
    public String toString() {
        return "Dashboard [id=" + id + ", dashboardName=" + dashboardName + ", frontendId=" + frontendId +
               ", chartIds=" + chartIds + ", createdAt=" + createdAt + "]";
    }
}