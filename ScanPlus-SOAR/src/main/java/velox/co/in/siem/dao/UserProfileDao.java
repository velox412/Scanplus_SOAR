package velox.co.in.siem.dao;

import java.util.List;

import velox.co.in.siem.model.UserProfile;

public interface UserProfileDao {
	List<UserProfile> findAll();
    
    UserProfile findByType(String type);
     
    UserProfile findById(int id);
}
