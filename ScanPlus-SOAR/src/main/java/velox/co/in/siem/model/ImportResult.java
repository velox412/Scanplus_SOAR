package velox.co.in.siem.model;

public enum ImportResult {
    SUCCESS,     // new file + new data
    DUPLICATE,   // same file + no new data
    PARTIAL      // same file + missing data inserted
}