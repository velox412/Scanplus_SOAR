package velox.co.in.siem.model;

import javax.persistence.*;

@Entity
@Table(name = "threat_apis")
public class ThreatApi {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private String name;

    private String url;

    @Column(name = "auth_key")
    private String authKey;

 
    @Column(name = "api_type")
    private String apiType;

    @Column(name = "last_fetched_at")
    private String lastFetchedAt;

  

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getUrl() {
        return url;
    }

    public void setUrl(String url) {
        this.url = url;
    }

    public String getAuthKey() {
        return authKey;
    }

    public void setAuthKey(String authKey) {
        this.authKey = authKey;
    }

    public String getApiType() {
        return apiType;
    }

    public void setApiType(String apiType) {
        this.apiType = apiType;
    }

    public String getLastFetchedAt() {
        return lastFetchedAt;
    }

    public void setLastFetchedAt(String lastFetchedAt) {
        this.lastFetchedAt = lastFetchedAt;
    }
}
