package velox.co.in.siem.dao;

import java.util.List;

import velox.co.in.siem.model.User;

public interface UserDao {
	User findById(int id);
    
    User findBySSO(String sso);
     
    void save(User user);
     
    void deleteBySSO(String sso);
     
    List<User> findAllUsers();
}
