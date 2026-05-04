package velox.co.in.siem.util;

import java.io.BufferedReader;
import java.io.File;
import java.io.InputStreamReader;
import java.net.InetAddress;
import java.util.*;
import org.json.JSONArray;

public class SystemHealthMonitor {

    // -------------------------
    // OS INFORMATION
    // -------------------------
    public static class OSInfo {
        public String name;
        public String version;
        public String arch;
    }

    public static OSInfo getOSInfo() {
        OSInfo info = new OSInfo();
        info.name = System.getProperty("os.name");
        info.version = System.getProperty("os.version");
        info.arch = System.getProperty("os.arch");

        try {
            Process p = Runtime.getRuntime().exec("wmic os get Caption,Version,OSArchitecture /value");
            BufferedReader br = new BufferedReader(new InputStreamReader(p.getInputStream()));

            String line;
            while ((line = br.readLine()) != null) {
                if (line.startsWith("Caption=")) info.name = line.substring(8).trim();
                if (line.startsWith("Version=")) info.version = line.substring(8).trim();
                if (line.startsWith("OSArchitecture=")) info.arch = line.substring(15).trim();
            }
        } catch (Exception ignored) {}

        return info;
    }

    // -------------------------
    // DISK INFORMATION
    // -------------------------
    public static class DiskInfo {
        public long freeGB;
        public long totalGB;
        public double usedPercent;
    }

    public static Map<String, DiskInfo> getDiskInfo() {
        Map<String, DiskInfo> map = new LinkedHashMap<>();

        for (File root : File.listRoots()) {
            long total = root.getTotalSpace();
            if (total == 0) continue;

            long free = root.getFreeSpace();

            DiskInfo d = new DiskInfo();
            d.totalGB = total / (1024L * 1024L * 1024L);
            d.freeGB = free / (1024L * 1024L * 1024L);
            d.usedPercent = 100.0 - ((free * 100.0) / total);

            map.put(root.getAbsolutePath(), d);
        }
        return map;
    }

    // -------------------------
    // FIREWALL INFORMATION
    // -------------------------
    public static class FirewallStatus {
        public String domain = "Unknown";
        public String privateFw = "Unknown";
        public String publicFw = "Unknown";
        public String overall = "Unknown";
        public String serviceStatus = "Unknown";
    }

    public static FirewallStatus getFirewallStatus() {
        FirewallStatus fw = new FirewallStatus();

        try {
            // -------------------------
            // Fetch profile states (Domain / Private / Public)
            // -------------------------
            Process p = Runtime.getRuntime().exec("netsh advfirewall show allprofiles");
            BufferedReader br = new BufferedReader(new InputStreamReader(p.getInputStream()));

            String line, profile = "";

            while ((line = br.readLine()) != null) {
                line = line.trim().toLowerCase();

                if (line.contains("domain profile")) profile = "domain";
                if (line.contains("private profile")) profile = "private";
                if (line.contains("public profile")) profile = "public";

                if (line.startsWith("state")) {
                    boolean enabled = line.contains("on");

                    switch (profile) {
                        case "domain":
                            fw.domain = enabled ? "ENABLED" : "DISABLED";
                            break;
                        case "private":
                            fw.privateFw = enabled ? "ENABLED" : "DISABLED";
                            break;
                        case "public":
                            fw.publicFw = enabled ? "ENABLED" : "DISABLED";
                            break;
                    }
                }
            }

            // -------------------------
            // Determine overall firewall
            // -------------------------
            fw.overall =
                    (fw.domain.equals("ENABLED") ||
                     fw.privateFw.equals("ENABLED") ||
                     fw.publicFw.equals("ENABLED"))
                    ? "ENABLED" : "DISABLED";

            // -------------------------
            // Fetch Windows Firewall Service Status (MpsSvc)
            // -------------------------
            try {
                String cmd = "powershell -command \"(Get-Service MpsSvc).Status\"";
                Process p2 = Runtime.getRuntime().exec(cmd);
                BufferedReader br2 = new BufferedReader(new InputStreamReader(p2.getInputStream()));
                String out = br2.readLine();

                fw.serviceStatus =
                        (out != null && out.trim().equalsIgnoreCase("Running"))
                        ? "Running"
                        : "Stopped";

            } catch (Exception ex) {
                fw.serviceStatus = "Unknown";
            }

        } catch (Exception e) {
            // error ignored
        }

        return fw;
    }

    // -------------------------
    // DEFENDER INFORMATION
    // -------------------------
    public static class DefenderStatus {
        public String realTime = "Unknown";
    }

    public static DefenderStatus getDefenderStatus() {
        DefenderStatus ds = new DefenderStatus();
        try {
            String cmd = "powershell -command \"(Get-MpComputerStatus).RealTimeProtectionEnabled\"";
            Process p = Runtime.getRuntime().exec(cmd);
            BufferedReader br = new BufferedReader(new InputStreamReader(p.getInputStream()));
            String out = br.readLine();
            ds.realTime = ("True".equalsIgnoreCase(out)) ? "ENABLED" : "DISABLED";
        } catch (Exception e) {}
        return ds;
    }

    // -------------------------
    // INTERNET STATUS
    // -------------------------
    public static class InternetStatus {
        public String status;
        public String latencyMs;
    }

    public static InternetStatus checkInternetConnection() {
        InternetStatus st = new InternetStatus();

        try {
            Process p = Runtime.getRuntime().exec("ping -n 1 8.8.8.8");
            BufferedReader br = new BufferedReader(new InputStreamReader(p.getInputStream()));

            String line;
            boolean ok = false;
            String latency = "N/A";

            while ((line = br.readLine()) != null) {
                if (line.contains("TTL=")) ok = true;
                if (line.contains("Average")) latency = line.substring(line.lastIndexOf("=") + 1).trim();
            }

            st.status = ok ? "CONNECTED" : "DISCONNECTED";
            st.latencyMs = latency;

        } catch (Exception e) {
            st.status = "DISCONNECTED";
            st.latencyMs = "N/A";
        }

        return st;
    }

    // -------------------------
    // CPU / RAM / UPTIME
    // -------------------------
    public static double getOverallCpu() {
        try {
            Process p = Runtime.getRuntime().exec("wmic cpu get loadpercentage");
            BufferedReader br = new BufferedReader(new InputStreamReader(p.getInputStream()));
            String line;
            while ((line = br.readLine()) != null)
                if (line.trim().matches("\\d+"))
                    return Double.parseDouble(line.trim());
        } catch (Exception ignored) {}
        return 0;
    }

    public static double getUsedMemoryPercent() {
        try {
            Process p = Runtime.getRuntime().exec(
                "wmic OS get FreePhysicalMemory,TotalVisibleMemorySize /VALUE");
            BufferedReader br = new BufferedReader(new InputStreamReader(p.getInputStream()));
            String line;
            long free = 0, total = 0;

            while ((line = br.readLine()) != null) {
                if (line.startsWith("FreePhysicalMemory="))
                    free = Long.parseLong(line.split("=")[1]);
                if (line.startsWith("TotalVisibleMemorySize="))
                    total = Long.parseLong(line.split("=")[1]);
            }

            return ((total - free) * 100.0) / total;

        } catch (Exception ignored) {}
        return 0;
    }

    public static String getSystemUptimeFixed() {
        try {
            Process p = Runtime.getRuntime().exec("wmic os get lastbootuptime");
            BufferedReader br = new BufferedReader(new InputStreamReader(p.getInputStream()));

            String line, raw = "";
            while ((line = br.readLine()) != null)
                if (line.matches("\\d{14}.*"))
                    raw = line.trim();

            if (raw.length() < 14) return "Unknown";

            int Y = Integer.parseInt(raw.substring(0, 4));
            int M = Integer.parseInt(raw.substring(4, 6)) - 1;
            int D = Integer.parseInt(raw.substring(6, 8));
            int h = Integer.parseInt(raw.substring(8, 10));
            int m = Integer.parseInt(raw.substring(10, 12));
            int s = Integer.parseInt(raw.substring(12, 14));

            Calendar boot = Calendar.getInstance();
            boot.set(Y, M, D, h, m, s);

            long diff = System.currentTimeMillis() - boot.getTimeInMillis();
            long hrs = diff / (1000 * 60 * 60);
            long mins = (diff / (1000 * 60)) % 60;

            return hrs + " hours " + mins + " mins";

        } catch (Exception e) {
            return "Unknown";
        }
    }

    // -------------------------
    // WARNINGS
    // -------------------------
    public static JSONArray collectWarnings(
            double cpu, double ram,
            Map<String, DiskInfo> disks,
            InternetStatus net) {

        JSONArray arr = new JSONArray();

        if ("DISCONNECTED".equals(net.status))
            arr.put("Internet: Disconnected");

        if (cpu >= 90)
            arr.put("CPU: Critical");

        if (ram >= 85)
            arr.put("Memory: Critical");

        for (String drive : disks.keySet()) {
            DiskInfo d = disks.get(drive);
            if (d.usedPercent >= 85) {
                String label = drive.replace("\\", "").replace(":", "");
                arr.put("Disk " + label + ": Critical");
            }
        }

        return arr;
    }

    public static String convertDiskToText(Map<String, DiskInfo> map) {
        StringBuilder sb = new StringBuilder();
        for (String drive : map.keySet()) {
            DiskInfo d = map.get(drive);
            sb.append(drive)
              .append(" Total=").append(d.totalGB).append("GB")
              .append(" Free=").append(d.freeGB).append("GB")
              .append(" Used=").append(Math.round(d.usedPercent)).append("%; ");
        }
        return sb.toString();
    }

    public static String getLocalIp() throws Exception {
        return InetAddress.getLocalHost().getHostAddress();
    }
}
