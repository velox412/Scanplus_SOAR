package velox.co.in.siem.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;  // ADD THIS

import velox.co.in.siem.dao.RunbookDAO;
import velox.co.in.siem.model.RunbookModel;
import velox.co.in.siem.service.RunbookService;

import java.util.List;

@Service
@Transactional   // THIS IS THE MISSING PIECE
public class RunbookServiceImpl implements RunbookService {

    @Autowired
    private RunbookDAO runbookDAO;

    @Override
    public void save(RunbookModel runbook) {
        runbookDAO.save(runbook);
    }

    @Override
    public List<RunbookModel> getAll() {
        return runbookDAO.getAll();
    }

    @Override
    public RunbookModel getById(Long id) {
        return runbookDAO.getById(id);
    }

    @Override
    public void update(RunbookModel runbook) {
        runbookDAO.update(runbook);
    }

    @Override
    public void delete(Long id) {
        runbookDAO.delete(id);
    }
}