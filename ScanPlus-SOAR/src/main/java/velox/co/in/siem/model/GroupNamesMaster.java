package velox.co.in.siem.model;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "GroupNamesMaster")

public class GroupNamesMaster {
	private static final long serialVersionUID = -6994620378281147497L;
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "SR_NO")
	private int SR_NO;
	
	@Column(name = "Group_Names")
	private String Group_Names;
	
	@Column(name = "MemberstobeAdded")
	private String MemberstobeAdded;
	
	@Column(name = "Category")
	private String Category;

	public int getSR_NO() {
		return SR_NO;
	}

	public void setSR_NO(int sR_NO) {
		SR_NO = sR_NO;
	}

	public String getGroup_Names() {
		return Group_Names;
	}

	public void setGroup_Names(String group_Names) {
		Group_Names = group_Names;
	}
	
	
	public String getMemberstobeAdded() {
		return MemberstobeAdded;
	}

	public void setMemberstobeAdded(String memberstobeAdded) {
		MemberstobeAdded = memberstobeAdded;
	}
	

	public String getCategory() {
		return Category;
	}

	public void setCategory(String category) {
		Category = category;
	}

	public static long getSerialversionuid() {
		return serialVersionUID;
	}

	@Override
	public String toString() {
		return "GroupNamesMaster [SR_NO=" + SR_NO + ", Group_Names=" + Group_Names + ", MemberstobeAdded="
				+ MemberstobeAdded + ", Category=" + Category + ", getSR_NO()=" + getSR_NO() + ", getGroup_Names()="
				+ getGroup_Names() + ", getMemberstobeAdded()=" + getMemberstobeAdded() + ", getCategory()="
				+ getCategory() + ", getClass()=" + getClass() + ", hashCode()=" + hashCode() + ", toString()="
				+ super.toString() + "]";
	}


}
