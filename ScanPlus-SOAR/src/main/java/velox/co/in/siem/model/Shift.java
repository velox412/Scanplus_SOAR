package velox.co.in.siem.model;



import javax.persistence.*;
import java.util.Date;
import java.util.Objects;

@Entity
@Table(name = "shifts")
public class Shift {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private int id;

	@Column(name = "employee_name")
	private String employeeName;

	@Column(name = "shift_date")
	@Temporal(TemporalType.DATE)
	private Date shiftDate;

	@Column(name = "shift_type")
	private String shiftType;

	@Column(name = "shift_time")
	private String shiftTime;

	@Column(name = "shift_end_time")
	private String shiftEndTime;

	@Column(name = "shift_start_time")
	private String shiftStartTime;

	// Getters and Setters
	public int getId() {
		return id;
	}

	public void setId(int id) {
		this.id = id;
	}

	public String getEmployeeName() {
		return employeeName;
	}

	public void setEmployeeName(String employeeName) {
		this.employeeName = employeeName;
	}

	public Date getShiftDate() {
		return shiftDate;
	}

	public void setShiftDate(Date shiftDate) {
		this.shiftDate = shiftDate;
	}

	public String getShiftType() {
		return shiftType;
	}

	public void setShiftType(String shiftType) {
		this.shiftType = shiftType;
	}

	public String getShiftTime() {
		return shiftTime;
	}

	public void setShiftTime(String shiftTime) {
		this.shiftTime = shiftTime;
	}

	public String getShiftEndTime() {
		return shiftEndTime;
	}

	public void setShiftEndTime(String shiftEndTime) {
		this.shiftEndTime = shiftEndTime;
	}

	public String getShiftStartTime() {
		return shiftStartTime;
	}

	public void setShiftStartTime(String shiftStartTime) {
		this.shiftStartTime = shiftStartTime;
	}

	@Override
	public boolean equals(Object o) {
		if (this == o)
			return true;
		if (o == null || getClass() != o.getClass())
			return false;
		Shift shift = (Shift) o;
		return Objects.equals(employeeName, shift.employeeName);
	}

	@Override
	public int hashCode() {
		return Objects.hash(employeeName);
	}

}

