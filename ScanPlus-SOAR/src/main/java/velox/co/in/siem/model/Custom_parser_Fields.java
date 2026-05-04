package velox.co.in.siem.model;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "Custom_parser_Fields")
public class Custom_parser_Fields {
	


	private static final long serialVersionUID = -6994620378281147497L;
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "SR_NO")
	private int SR_NO;

	@Column(name = "Name")
	private String Name;
	
	@Column(name = "Rule_assign_type")
	private String Rule_assign_type;
	
	@Column(name = "Regular_Expression")
	private String Regular_Expression;
	
	@Column(name = "Parser_key")
	private String Parser_key;
	
	@Column(name = "Parser_value")
	private String Parser_value;
	
	@Column(name = "Parser_fields")
	private String Parser_fields;

	public int getSR_NO() {
		return SR_NO;
	}

	public void setSR_NO(int sR_NO) {
		SR_NO = sR_NO;
	}

	public String getName() {
		return Name;
	}

	public void setName(String name) {
		Name = name;
	}

	public String getRule_assign_type() {
		return Rule_assign_type;
	}

	public void setRule_assign_type(String rule_assign_type) {
		Rule_assign_type = rule_assign_type;
	}

	public String getRegular_Expression() {
		return Regular_Expression;
	}

	public void setRegular_Expression(String regular_Expression) {
		Regular_Expression = regular_Expression;
	}

	public String getParser_key() {
		return Parser_key;
	}

	public void setParser_key(String parser_key) {
		Parser_key = parser_key;
	}

	public String getParser_value() {
		return Parser_value;
	}

	public void setParser_value(String parser_value) {
		Parser_value = parser_value;
	}

	public String getParser_fields() {
		return Parser_fields;
	}

	public void setParser_fields(String parser_fields) {
		Parser_fields = parser_fields;
	}

	public static long getSerialversionuid() {
		return serialVersionUID;
	}

	@Override
	public String toString() {
		return "Custom_parser_Fields [SR_NO=" + SR_NO + ", Name=" + Name + ", Rule_assign_type=" + Rule_assign_type
				+ ", Regular_Expression=" + Regular_Expression + ", Parser_key=" + Parser_key + ", Parser_value="
				+ Parser_value + ", Parser_fields=" + Parser_fields + "]";
	}
	
	

}
