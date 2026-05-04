package velox.co.in.siem.service;

import java.util.List;

import velox.co.in.siem.model.RunbookModel;

public interface RunbookService {
    void save(RunbookModel runbook);
    List<RunbookModel> getAll();
    RunbookModel getById(Long id);
    void update(RunbookModel runbook);
    void delete(Long id);
}
