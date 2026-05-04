package velox.co.in.siem.dao;

import java.util.List;

import velox.co.in.siem.model.RunbookModel;

public interface RunbookDAO {
    void save(RunbookModel runbook);
    List<RunbookModel> getAll();
    RunbookModel getById(Long id);
    void update(RunbookModel runbook);
    void delete(Long id);
}
