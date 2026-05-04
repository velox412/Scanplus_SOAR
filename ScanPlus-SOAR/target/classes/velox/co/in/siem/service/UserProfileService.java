package velox.co.in.siem.service;

import java.util.List;

import velox.co.in.siem.model.UserProfile;

public interface UserProfileService {
	UserProfile findById(int id);
	 
    UserProfile findByType(String type);

	List<UserProfile> findAll();
     
  // List<UserProfile> findAll();
}
