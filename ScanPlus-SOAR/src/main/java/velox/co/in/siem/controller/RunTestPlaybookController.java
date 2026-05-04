package velox.co.in.siem.controller;

import java.io.BufferedReader;

import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.List;


import javax.servlet.http.HttpServletResponse;


import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;

import velox.co.in.siem.model.PlaybookStep;
import velox.co.in.siem.model.ResponseRunTest;



@Controller
@RequestMapping("/PlaybookTest")
public class RunTestPlaybookController {
	
	
	@RequestMapping(value = "/runPlaybook", method = RequestMethod.POST)
    @ResponseBody
    public ResponseRunTest runPlaybook(@RequestParam("user") String user,
                                        @RequestParam("playbookName") String playbookName,
                                        HttpServletResponse response) {
        System.out.println("inside method");

        ResponseRunTest responseObj = new ResponseRunTest();
        responseObj.setPlaybookName(playbookName);
        List<PlaybookStep> steps = new ArrayList<>();

        // Step 1: Check if the user exists in Active Directory
        String userCheckResult = checkUserInActiveDirectory(user);
        steps.add(new PlaybookStep("Check User in Active Directory", userCheckResult, "Check if User is Blocked"));

        // Step 2: Check if the user is blocked
        if ("User exists".equals(userCheckResult)) {
            String blockCheckResult = checkIfUserIsBlocked(user);
            steps.add(new PlaybookStep("Check if User is Blocked", blockCheckResult, "Block User in Active Directory"));

            // Step 3: Block the user if not blocked
            if ("User is not blocked".equals(blockCheckResult)) {
                String blockResult = blockUserInActiveDirectory(user);
                steps.add(new PlaybookStep("Block User in Active Directory", blockResult, null));
            } else {
                steps.add(new PlaybookStep("Block User in Active Directory", "User is already blocked", null));
            }
        } else {
            steps.add(new PlaybookStep("Check if User is Blocked", userCheckResult, null));
        }

        responseObj.setSteps(steps);
        return responseObj;
    }

    // Method to check if the user exists in Active Directory
    private String checkUserInActiveDirectory(String user) {
        try {
            ProcessBuilder processBuilder = new ProcessBuilder("net", "user", user);
            processBuilder.redirectErrorStream(true);
            Process process = processBuilder.start();
            String output = readProcessOutput(process);
            return output.contains("Account active") ? "User exists" : "User does not exist";
        } catch (Exception e) {
            e.printStackTrace();
            return "Error checking user";
        }
    }

    // Method to check if the user is blocked
    private String checkIfUserIsBlocked(String user) {
        // This is a mock. In a real scenario, you'd check if the user is blocked.
        return "User is not blocked"; // Or return "User is already blocked"
    }

    // Method to block the user in Active Directory
    private String blockUserInActiveDirectory(String user) {
        try {
            ProcessBuilder processBuilder = new ProcessBuilder("net", "user", user, "/active:no");
            processBuilder.redirectErrorStream(true);
            Process process = processBuilder.start();
            String output = readProcessOutput(process);
            return output.contains("The command completed successfully.") ? "User successfully blocked" : "Failed to block user";
        } catch (Exception e) {
            e.printStackTrace();
            return "Error blocking user";
        }
    }

    // Helper method to read process output
    private String readProcessOutput(Process process) throws Exception {
        StringBuilder output = new StringBuilder();
        try (BufferedReader brfReader = new BufferedReader(new InputStreamReader(process.getInputStream()))) {
            String line;
            while ((line = brfReader.readLine()) != null) {
                output.append(line).append("\n");
            }
        }
        return output.toString();
    }

}
