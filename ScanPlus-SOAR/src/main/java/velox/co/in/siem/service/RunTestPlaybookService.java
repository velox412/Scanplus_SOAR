package velox.co.in.siem.service;

import java.io.IOException;

public interface RunTestPlaybookService {
	
	String runPlaybook(String playbookName) throws IOException, InterruptedException;

}
