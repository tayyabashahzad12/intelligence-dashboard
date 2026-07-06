const Tool = require('./models/Tool');

const toolsData = [
  { name: "Nmap", category: "Security", description: "Network discovery and security auditing", link: "https://nmap.org", tags: ["scanning"], icon: "🔍" },
  { name: "Wireshark", category: "Network Monitoring", description: "Packet analysis", link: "https://wireshark.org", tags: ["packet"], icon: "🦈" },
  { name: "Metasploit", category: "Security", description: "Penetration testing framework", link: "https://metasploit.com", tags: ["exploit"], icon: "💀" },
  { name: "Burp Suite", category: "Security", description: "Web vulnerability scanner", link: "https://portswigger.net/burp", tags: ["web"], icon: "🎯" },
  { name: "Nagios", category: "Network Monitoring", description: "Infrastructure monitoring", link: "https://nagios.org", tags: ["monitoring"], icon: "📊" },
  { name: "Zabbix", category: "Network Monitoring", description: "Enterprise monitoring", link: "https://zabbix.com", tags: ["monitoring"], icon: "📈" },
  { name: "Prometheus", category: "Network Monitoring", description: "Monitoring toolkit", link: "https://prometheus.io", tags: ["metrics"], icon: "🔥" },
  { name: "Grafana", category: "Network Monitoring", description: "Visualization platform", link: "https://grafana.com", tags: ["dashboards"], icon: "📉" },
  { name: "Kibana", category: "Network Monitoring", description: "Data visualization", link: "https://elastic.co/kibana", tags: ["logs"], icon: "📊" },
  { name: "Splunk", category: "Network Monitoring", description: "Machine data analysis", link: "https://splunk.com", tags: ["logs"], icon: "🔍" },
  { name: "Datadog", category: "Cloud Infrastructure", description: "Cloud monitoring", link: "https://datadog.com", tags: ["cloud"], icon: "🐕" },
  { name: "New Relic", category: "Performance", description: "APM platform", link: "https://newrelic.com", tags: ["apm"], icon: "📊" },
  { name: "Dynatrace", category: "Performance", description: "Software intelligence", link: "https://dynatrace.com", tags: ["ai"], icon: "🔍" },
  { name: "AppDynamics", category: "Performance", description: "APM management", link: "https://appdynamics.com", tags: ["apm"], icon: "📈" },
  { name: "SolarWinds", category: "Network Monitoring", description: "Network performance monitor", link: "https://solarwinds.com", tags: ["network"], icon: "☀️" },
  { name: "PRTG", category: "Network Monitoring", description: "All-in-one monitoring", link: "https://paessler.com", tags: ["sensors"], icon: "📡" },
  { name: "Cacti", category: "Network Monitoring", description: "Graphing solution", link: "https://cacti.net", tags: ["graphs"], icon: "🌵" },
  { name: "Observium", category: "Network Monitoring", description: "Auto-discovering", link: "https://observium.org", tags: ["snmp"], icon: "👁️" },
  { name: "LibreNMS", category: "Network Monitoring", description: "Community monitoring", link: "https://librenms.org", tags: ["snmp"], icon: "📡" },
  { name: "OpenNMS", category: "Network Monitoring", description: "Enterprise management", link: "https://opennms.com", tags: ["enterprise"], icon: "🌐" },
  { name: "pfSense", category: "Firewall", description: "Open source firewall", link: "https://pfsense.org", tags: ["firewall"], icon: "🛡️" },
  { name: "OPNsense", category: "Firewall", description: "Firewall platform", link: "https://opnsense.org", tags: ["security"], icon: "🔒" },
  { name: "Snort", category: "Security", description: "IDS/IPS system", link: "https://snort.org", tags: ["ids"], icon: "👃" },
  { name: "Suricata", category: "Security", description: "High performance IDS", link: "https://suricata.io", tags: ["ids"], icon: "🐆" },
  { name: "Zeek", category: "Security", description: "Network security monitor", link: "https://zeek.org", tags: ["monitoring"], icon: "🔍" },
  { name: "OpenVAS", category: "Security", description: "Vulnerability scanner", link: "https://openvas.org", tags: ["vulnerability"], icon: "🔎" },
  { name: "Nikto", category: "Security", description: "Web server scanner", link: "https://github.com/sullo/nikto", tags: ["web"], icon: "🌐" },
  { name: "SQLmap", category: "Security", description: "SQL injection tool", link: "https://sqlmap.org", tags: ["sql"], icon: "🗄️" },
  { name: "John the Ripper", category: "Security", description: "Password cracking", link: "https://openwall.com/john", tags: ["password"], icon: "🔓" },
  { name: "Hashcat", category: "Security", description: "Password recovery", link: "https://hashcat.net", tags: ["gpu"], icon: "⚡" },
  { name: "Aircrack-ng", category: "Security", description: "WiFi auditing", link: "https://aircrack-ng.org", tags: ["wifi"], icon: "📡" },
  { name: "Kismet", category: "Security", description: "Wireless detector", link: "https://kismetwireless.net", tags: ["wifi"], icon: "📶" },
  { name: "BetterCAP", category: "Security", description: "MITM framework", link: "https://bettercap.org", tags: ["mitm"], icon: "🎯" },
  { name: "Ettercap", category: "Security", description: "Network sniffing", link: "https://ettercap.github.io", tags: ["sniffing"], icon: "👂" },
  { name: "TCPdump", category: "Network Monitoring", description: "Packet analyzer", link: "https://tcpdump.org", tags: ["cli"], icon: "📦" },
  { name: "Netcat", category: "Network Monitoring", description: "Network swiss army knife", link: "https://nc110.sourceforge.io", tags: ["cli"], icon: "🔧" },
  { name: "Curl", category: "API Testing", description: "HTTP client", link: "https://curl.se", tags: ["http"], icon: "🌐" },
  { name: "Postman", category: "API Testing", description: "API development", link: "https://postman.com", tags: ["api"], icon: "📮" },
  { name: "Insomnia", category: "API Testing", description: "API client", link: "https://insomnia.rest", tags: ["graphql"], icon: "😴" },
  { name: "HAProxy", category: "Load Balancing", description: "TCP/HTTP balancer", link: "https://haproxy.org", tags: ["loadbalancer"], icon: "⚖️" },
  { name: "Nginx", category: "Load Balancing", description: "Web server & balancer", link: "https://nginx.com", tags: ["proxy"], icon: "🟢" },
  { name: "Traefik", category: "Load Balancing", description: "Modern reverse proxy", link: "https://traefik.io", tags: ["docker"], icon: "🔀" },
  { name: "Consul", category: "Cloud Infrastructure", description: "Service mesh", link: "https://consul.io", tags: ["discovery"], icon: "🔍" },
  { name: "Kubernetes", category: "Cloud Infrastructure", description: "Container orchestration", link: "https://kubernetes.io", tags: ["containers"], icon: "⎈" },
  { name: "Docker", category: "Cloud Infrastructure", description: "Container platform", link: "https://docker.com", tags: ["devops"], icon: "🐳" },
  { name: "Terraform", category: "Cloud Infrastructure", description: "Infrastructure as Code", link: "https://terraform.io", tags: ["iac"], icon: "🏗️" },
  { name: "Ansible", category: "Cloud Infrastructure", description: "Automation", link: "https://ansible.com", tags: ["devops"], icon: "🔧" },
  { name: "Puppet", category: "Cloud Infrastructure", description: "Configuration management", link: "https://puppet.com", tags: ["management"], icon: "🎭" },
  { name: "Chef", category: "Cloud Infrastructure", description: "Infrastructure automation", link: "https://chef.io", tags: ["devops"], icon: "👨‍🍳" },
  { name: "Jenkins", category: "Cloud Infrastructure", description: "CI/CD server", link: "https://jenkins.io", tags: ["ci/cd"], icon: "👨‍🔧" },
  { name: "GitLab CI", category: "Cloud Infrastructure", description: "Integrated CI/CD", link: "https://gitlab.com", tags: ["git"], icon: "🦊" },
  { name: "GitHub Actions", category: "Cloud Infrastructure", description: "Automation workflows", link: "https://github.com/features/actions", tags: ["github"], icon: "🐙" },
  { name: "OpenStack", category: "Cloud Infrastructure", description: "Cloud computing", link: "https://openstack.org", tags: ["iaas"], icon: "☁️" },
  { name: "VMware vSphere", category: "Cloud Infrastructure", description: "Virtualization", link: "https://vmware.com", tags: ["virtualization"], icon: "🖥️" }
];

const seedTools = async () => {
  try {
    const count = await Tool.countDocuments();
    if (count === 0) {
      await Tool.insertMany(toolsData);
      console.log(`✅ Seeded ${toolsData.length} tools.`);
    } else {
      console.log(`📦 Database already has ${count} tools.`);
    }
  } catch (error) {
    console.error('Error seeding:', error);
  }
};

module.exports = { seedTools };