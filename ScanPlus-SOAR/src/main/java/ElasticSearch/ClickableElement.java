package ElasticSearch;

import com.fasterxml.jackson.annotation.JsonProperty;

public class ClickableElement {
	@JsonProperty("onclick")
    private String onclick;
    private String name;
    private int y;

    // Getters and setters
    public String getOnclick() {
        return onclick;
    }

    public void setOnclick(String onclick) {
        this.onclick = onclick;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public int getY() {
        return y;
    }

    public void setY(int y) {
        this.y = y;
    }

    @Override
    public String toString() {
        return "ClickableElement{" +
                "onclick='" + onclick + '\'' +
                ", name='" + name + '\'' +
                ", y=" + y +
                '}';
    }
}
