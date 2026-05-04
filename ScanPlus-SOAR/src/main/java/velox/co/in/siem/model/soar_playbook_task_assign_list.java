package velox.co.in.siem.model;

import java.io.Serializable;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "soar_playbook_task_assign_list")
public class soar_playbook_task_assign_list implements Serializable {

	/**
	 * 
	 */
	private static final long serialVersionUID = 1L;

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "SR_NO")
	private int sr_no;

	@Column(name = "Problem_Name")
	private String Problem_name;

	@Column(name = "Task_name")
	private String Task_name;

	@Column(name = "Task_Detail")
	private String Task_Detail;

	@Column(name = "Time")
	private String Time;

	@Column(name = "Assigned_by")
	private String Assigned_by;

	@Column(name = "Assigned_to")
	private String Assigned_to;

	@Column(name = "Assigned_to_Time")
	private String Assigned_to_Time;

	@Column(name = "status")
	private String Status;

	@Column(name = "case_name_data")
	private String case_name_data;

	public String getCase_name_data() {
		return case_name_data;
	}

	public void setCase_name_data(String case_name_data) {
		this.case_name_data = case_name_data;
	}

	public String getStatus() {
		return Status;
	}

	public void setStatus(String status) {
		Status = status;
	}

	public int getSr_no() {
		return sr_no;
	}

	public void setSr_no(int sr_no) {
		this.sr_no = sr_no;
	}

	public String getProblem_name() {
		return Problem_name;
	}

	public void setProblem_name(String problem_name) {
		Problem_name = problem_name;
	}

	public String getTask_name() {
		return Task_name;
	}

	public void setTask_name(String task_name) {
		Task_name = task_name;
	}

	public String getTask_Detail() {
		return Task_Detail;
	}

	public void setTask_Detail(String task_Detail) {
		Task_Detail = task_Detail;
	}

	public String getTime() {
		return Time;
	}

	public void setTime(String time) {
		Time = time;
	}

	public String getAssigned_by() {
		return Assigned_by;
	}

	public void setAssigned_by(String assigned_by) {
		Assigned_by = assigned_by;
	}

	public String getAssigned_to() {
		return Assigned_to;
	}

	public void setAssigned_to(String assigned_to) {
		Assigned_to = assigned_to;
	}

	public String getAssigned_to_Time() {
		return Assigned_to_Time;
	}

	public void setAssigned_to_Time(String assigned_to_Time) {
		Assigned_to_Time = assigned_to_Time;
	}

	@Override
	public String toString() {
		return "siem_playbook_task_assign_list [sr_no=" + sr_no + ", Problem_name=" + Problem_name + ", Task_name="
				+ Task_name + ", Task_Detail=" + Task_Detail + ", Time=" + Time + ", Assigned_by=" + Assigned_by
				+ ", Assigned_to=" + Assigned_to + ", Assigned_to_Time=" + Assigned_to_Time + ", Status=" + Status
				+ ", case_name_data=" + case_name_data + "]";
	}

}
