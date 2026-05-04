package velox.co.in.siem.controller;

import org.springframework.web.bind.annotation.*;
import com.jcraft.jsch.*;

import remoteshell.SSHSessionManager; // Assuming this is the correct package; adjust if needed

import java.io.*;
import java.util.Properties;

@RestController
@RequestMapping("/ssh")
public class RemoteShellController {

    @RequestMapping(value = { "/getRemoteShell" }, method = RequestMethod.POST)
    public String getRemoteShell(
            @RequestParam String ip,
            @RequestParam String username,
            @RequestParam String password) {

        String sessionKey = ip + "_" + username;

        // Check if already connected
        if (SSHSessionManager.isConnected(sessionKey)) {
            return "SUCCESS (already connected)";
        }

        try {
            JSch jsch = new JSch();
            Session session = jsch.getSession(username, ip, 22);
            session.setPassword(password);
            
            Properties config = new Properties();
            config.put("StrictHostKeyChecking", "no");
            session.setConfig(config);
            
            // Optional: Support public key auth (uncomment and configure if needed)
            // String privateKeyPath = System.getenv("SSH_PRIVATE_KEY_PATH");
            // if (privateKeyPath != null) {
            //     jsch.addIdentity(privateKeyPath);
            // }
            
            System.out.println("[SSH] Attempting connection to " + ip + " as " + username);
            session.connect(5000);

            if (session.isConnected()) {
                SSHSessionManager.addSession(sessionKey, session);
                System.out.println("[SSH] Connected to " + ip);
                return "SUCCESS";
            } else {
                return "ERROR: Connection established but not active";
            }

        } catch (JSchException e) {
            if (e.getMessage().contains("Auth fail")) {
                return "ERROR: Authentication failed. Check username/password or server config.";
            }
            e.printStackTrace();
            return "ERROR: " + e.getMessage();
        } catch (Exception e) {
            e.printStackTrace();
            return "ERROR: " + e.getMessage();
        }
    }

    @RequestMapping(value = { "/executeCommand" }, method = RequestMethod.POST)
    public String executeCommand(
            @RequestParam String ip,
            @RequestParam String username,
            @RequestParam String command) {

        String sessionKey = ip + "_" + username;
        Session session = SSHSessionManager.getSession(sessionKey);

        if (session == null || !session.isConnected()) {
            return "ERROR: No active session. Please reconnect.";
        }

        StringBuilder output = new StringBuilder();
        try {
            ChannelExec channel = (ChannelExec) session.openChannel("exec");
            channel.setCommand(command);
            channel.setInputStream(null);
            channel.setErrStream(System.err);

            InputStream in = channel.getInputStream();
            channel.connect();

            BufferedReader reader = new BufferedReader(new InputStreamReader(in));
            String line;
            while ((line = reader.readLine()) != null) {
                output.append(line).append("\n");
            }

            try {
                Thread.sleep(100); // Brief wait to ensure all output is read
            } catch (InterruptedException ie) {
                Thread.currentThread().interrupt();
            }

            channel.disconnect();
            return "SUCCESS\n" + output.toString().trim();

        } catch (Exception e) {
            e.printStackTrace();
            return "ERROR: " + e.getMessage();
        }
    }

    @RequestMapping(value = { "/closeSession" }, method = RequestMethod.POST)
    public String closeSession(
            @RequestParam String ip,
            @RequestParam String username) {
        String sessionKey = ip + "_" + username;
        SSHSessionManager.removeSession(sessionKey);
        return "Session closed for " + username + "@" + ip;
    }
}