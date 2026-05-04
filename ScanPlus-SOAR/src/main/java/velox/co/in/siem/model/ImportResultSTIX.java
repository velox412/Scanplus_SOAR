package velox.co.in.siem.model;

public class ImportResultSTIX {

    private int inserted;
    private int updated;

    public void incInserted() { inserted++; }
    public void incUpdated()  { updated++; }

    public int getInserted() { return inserted; }
    public int getUpdated()  { return updated; }
}

