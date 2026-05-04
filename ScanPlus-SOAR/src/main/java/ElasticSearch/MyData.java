package ElasticSearch;

import com.fasterxml.jackson.annotation.JsonProperty;

public class MyData {
	
	private String Name;
	private String Tags;
	private String Category;
	private String Severity;
    private String Description;
    
    @JsonProperty("@timestamp")
    private String timestamp;

    // Getter and Setter methods for message and timestamp
    public String getTimestamp() {
        return timestamp;
    }

    public void setTimestamp(String timestamp) {
        this.timestamp = timestamp;
    }

	public String getName() {
		return Name;
	}

	public void setName(String name) {
		Name = name;
	}

	public String getTags() {
		return Tags;
	}

	public void setTags(String tags) {
		Tags = tags;
	}

	public String getCategory() {
		return Category;
	}

	public void setCategory(String category) {
		Category = category;
	}

	public String getSeverity() {
		return Severity;
	}

	public void setSeverity(String severity) {
		Severity = severity;
	}

	public String getDescription() {
		return Description;
	}

	public void setDescription(String description) {
		Description = description;
	}

	@Override
	public String toString() {
		return "MyData [Name=" + Name + ", Tags=" + Tags + ", Category=" + Category + ", Severity=" + Severity
				+ ", Description=" + Description + ", timestamp=" + timestamp + "]";
	}
    
    
    
    
}
