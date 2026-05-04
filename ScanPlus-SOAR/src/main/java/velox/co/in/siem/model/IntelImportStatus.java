package velox.co.in.siem.model;

import javax.persistence.*;
import java.sql.Timestamp;

@Entity
@Table(
    name = "intel_feed_imports",
    uniqueConstraints = {
        @UniqueConstraint(
            name = "uq_file_source",
            columnNames = {"file_name", "source"}
        )
    }
)
public class IntelImportStatus {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private Integer id;

    @Column(name = "file_name", nullable = false, length = 255)
    private String fileName;

    @Column(name = "source", nullable = false, length = 50)
    private String source;

    @Column(name = "format", nullable = false, length = 10)
    private String format;

    @Column(name = "total_records")
    private Integer totalRecords = 0;

    @Column(name = "inserted_records")
    private Integer insertedRecords = 0;

    @Column(name = "skipped_records")
    private Integer skippedRecords = 0;

    @Column(
        name = "imported_at",
        insertable = false,
        updatable = false
    )
    private Timestamp importedAt;

    // ===============================
    // CONSTRUCTORS
    // ===============================

    public IntelImportStatus() {
    }

    // ===============================
    // GETTERS & SETTERS
    // ===============================

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getFileName() {
        return fileName;
    }

    public void setFileName(String fileName) {
        this.fileName = fileName;
    }

    public String getSource() {
        return source;
    }

    public void setSource(String source) {
        this.source = source;
    }

    public String getFormat() {
        return format;
    }

    public void setFormat(String format) {
        this.format = format;
    }

    public Integer getTotalRecords() {
        return totalRecords;
    }

    public void setTotalRecords(Integer totalRecords) {
        this.totalRecords = totalRecords;
    }

    public Integer getInsertedRecords() {
        return insertedRecords;
    }

    public void setInsertedRecords(Integer insertedRecords) {
        this.insertedRecords = insertedRecords;
    }

    public Integer getSkippedRecords() {
        return skippedRecords;
    }

    public void setSkippedRecords(Integer skippedRecords) {
        this.skippedRecords = skippedRecords;
    }

    public Timestamp getImportedAt() {
        return importedAt;
    }

    public void setImportedAt(Timestamp importedAt) {
        this.importedAt = importedAt;
    }
}
