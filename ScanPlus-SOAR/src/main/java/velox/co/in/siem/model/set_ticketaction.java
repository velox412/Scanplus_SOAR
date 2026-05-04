package velox.co.in.siem.model;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "set_ticketaction")
public class set_ticketaction {
	private static final long serialVersionUID = 1L;
    @Id
	private int SR_NO;
	
	@Column(name = "TicketAction")
	private String TicketAction;

	public int getSR_NO() {
		return SR_NO;
	}

	public void setSR_NO(int sR_NO) {
		SR_NO = sR_NO;
	}

	public String getTicketAction() {
		return TicketAction;
	}

	public void setTicketAction(String ticketAction) {
		TicketAction = ticketAction;
	}

	@Override
	public String toString() {
		return "set_ticketaction [SR_NO=" + SR_NO + ", TicketAction=" + TicketAction + "]";
	}

	
}
