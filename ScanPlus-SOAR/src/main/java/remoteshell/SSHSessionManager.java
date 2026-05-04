package remoteshell;

import com.jcraft.jsch.Session;
import java.util.concurrent.*;
import java.util.*;

public class SSHSessionManager {

    // Store session + metadata (timestamp)
    private static class SessionInfo {
        Session session;
        long lastActiveTime;

        SessionInfo(Session session) {
            this.session = session;
            this.lastActiveTime = System.currentTimeMillis();
        }

        void updateActivity() {
            this.lastActiveTime = System.currentTimeMillis();
        }
    }

    private static final ConcurrentHashMap<String, SessionInfo> sessionMap = new ConcurrentHashMap<>();

    // Timeout in milliseconds (5 minutes)
    private static final long SESSION_TIMEOUT = 5 * 60 * 1000;
    // Cleanup interval (every 1 minute)
    private static final long CLEANUP_INTERVAL = 60 * 1000;

    static {
        // Background cleanup thread
        Thread cleanupThread = new Thread(() -> {
            while (true) {
                try {
                    Thread.sleep(CLEANUP_INTERVAL);
                    cleanupExpiredSessions();
                } catch (InterruptedException e) {
                    Thread.currentThread().interrupt();
                    break;
                } catch (Exception e) {
                    e.printStackTrace();
                }
            }
        });
        cleanupThread.setDaemon(true);
        cleanupThread.start();
    }

    public static void addSession(String key, Session session) {
        sessionMap.put(key, new SessionInfo(session));
    }

    public static Session getSession(String key) {
        SessionInfo info = sessionMap.get(key);
        if (info != null && info.session.isConnected()) {
            info.updateActivity();
            return info.session;
        }
        return null;
    }

    public static void removeSession(String key) {
        SessionInfo info = sessionMap.remove(key);
        if (info != null && info.session.isConnected()) {
            info.session.disconnect();
            System.out.println("[SSH] Disconnected idle session: " + key);
        }
    }

    public static boolean isConnected(String key) {
        SessionInfo info = sessionMap.get(key);
        return info != null && info.session.isConnected();
    }

    private static void cleanupExpiredSessions() {
        long now = System.currentTimeMillis();
        List<String> expired = new ArrayList<>();

        for (Map.Entry<String, SessionInfo> entry : sessionMap.entrySet()) {
            if (now - entry.getValue().lastActiveTime > SESSION_TIMEOUT) {
                expired.add(entry.getKey());
            }
        }

        for (String key : expired) {
            removeSession(key);
        }

        if (!expired.isEmpty()) {
            System.out.println("[SSH] Cleaned up expired sessions: " + expired);
        }
    }
}

