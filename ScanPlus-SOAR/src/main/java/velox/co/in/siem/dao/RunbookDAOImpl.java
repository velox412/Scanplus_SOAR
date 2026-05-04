package velox.co.in.siem.dao;

import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.Query;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

import velox.co.in.siem.model.RunbookModel;

import java.util.List;

@Repository
public class RunbookDAOImpl implements RunbookDAO {

    @Autowired
    private SessionFactory sessionFactory;

    private Session getSession() {
        return sessionFactory.getCurrentSession();
    }

    @Override
    public void save(RunbookModel runbook) {
        getSession().save(runbook);
    }

    @Override
    @SuppressWarnings("unchecked")
    public List<RunbookModel> getAll() {
        String hql = "FROM RunbookModel ORDER BY runbookId DESC";
        Query<RunbookModel> query = getSession().createQuery(hql, RunbookModel.class);
        return query.list();
    }

    @Override
    public RunbookModel getById(Long id) {
        return getSession().get(RunbookModel.class, id);
    }

    @Override
    public void update(RunbookModel runbook) {
        getSession().update(runbook);
    }

    @Override
    public void delete(Long id) {
        RunbookModel rb = getById(id);
        if (rb != null) {
            getSession().delete(rb);
        }
    }
}
