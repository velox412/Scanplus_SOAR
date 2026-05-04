package velox.co.in.siem.model;



import javax.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "dynamic_charts")
public class DynamicChart {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "dashboard_id", nullable = false)
    private String dashboardId;

    @Column(name = "chart_name", nullable = false)
    private String chartName;

    @Column(name = "category", nullable = false)
    private String category;

    @Column(name = "chart_type", nullable = false)
    private String chartType;

    @Column(name = "field", nullable = false)
    private String field;

    @Column(name = "x_axis")
    private String xAxis;

    @Column(name = "y_axis")
    private String yAxis;

    @Column(name = "top_records", nullable = false)
    private String topRecords;

    @Column(name = "size", nullable = false)
    private Integer size;

    @Column(name = "created_at", nullable = false)
    private String createdAt;

    public DynamicChart() {
    }

    public DynamicChart(String dashboardId, String chartName, String category, String chartType, String field, String xAxis, String yAxis, String topRecords, Integer size, String createdAt) {
        this.dashboardId = dashboardId;
        this.chartName = chartName;
        this.category = category;
        this.chartType = chartType;
        this.field = field;
        this.xAxis = xAxis;
        this.yAxis = yAxis;
        this.topRecords = topRecords;
        this.size = size;
        this.createdAt = createdAt;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getDashboardId() {
        return dashboardId;
    }

    public void setDashboardId(String dashboardId) {
        this.dashboardId = dashboardId;
    }

    public String getChartName() {
        return chartName;
    }

    public void setChartName(String chartName) {
        this.chartName = chartName;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getChartType() {
        return chartType;
    }

    public void setChartType(String chartType) {
        this.chartType = chartType;
    }

    public String getField() {
        return field;
    }

    public void setField(String field) {
        this.field = field;
    }

    public String getXAxis() {
        return xAxis;
    }

    public void setXAxis(String xAxis) {
        this.xAxis = xAxis;
    }

    public String getYAxis() {
        return yAxis;
    }

    public void setYAxis(String yAxis) {
        this.yAxis = yAxis;
    }

    public String getTopRecords() {
        return topRecords;
    }

    public void setTopRecords(String topRecords) {
        this.topRecords = topRecords;
    }

    public Integer getSize() {
        return size;
    }

    public void setSize(Integer size) {
        this.size = size;
    }

    public String getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(String createdAt) {
        this.createdAt = createdAt;
    }

    @Override
    public String toString() {
        return "DynamicChart [id=" + id + ", dashboardId=" + dashboardId + ", chartName=" + chartName + ", category=" + category +
               ", chartType=" + chartType + ", field=" + field + ", xAxis=" + xAxis + ", yAxis=" + yAxis +
               ", topRecords=" + topRecords + ", size=" + size + ", createdAt=" + createdAt + "]";
    }
}