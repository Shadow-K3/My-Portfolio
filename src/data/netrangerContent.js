export const capabilityGroups = [
  {
    id: 'web',
    title: 'Web application security',
    icon: 'globe',
    items: ['Burp Suite', 'OWASP Top 10', 'SQL injection analysis', 'Web security testing'],
  },
  {
    id: 'network',
    title: 'Network security',
    icon: 'network',
    items: ['Nmap', 'Wireshark', 'Network enumeration', 'Network analysis'],
  },
  {
    id: 'offensive',
    title: 'Offensive security',
    icon: 'crosshair',
    items: ['Kali Linux', 'Metasploit', 'Penetration testing', 'Vulnerability assessment'],
  },
  {
    id: 'programming',
    title: 'Programming & cryptography',
    icon: 'code',
    items: ['Python', 'PHP', 'JavaScript', 'AES', 'RSA'],
  },
  {
    id: 'labs',
    title: 'Virtualization & labs',
    icon: 'box',
    items: ['VMware', 'VirtualBox', 'Linux environments', 'Virtual security labs'],
  },
  {
    id: 'research',
    title: 'Security research',
    icon: 'search',
    items: ['OSINT', 'Digital forensics', 'Vulnerability analysis', 'CTF challenges'],
  },
]

export const investigationFilters = [
  { id: 'all', label: 'All files' },
  { id: 'web', label: 'Web security' },
  { id: 'network', label: 'Network security' },
  { id: 'crypto', label: 'Cryptography' },
  { id: 'labs', label: 'Security labs' },
  { id: 'forensics', label: 'Digital forensics' },
  { id: 'research', label: 'Research' },
]

export const investigationProjects = [
  {
    id: 'metasploitable',
    category: 'labs',
    technologies: ['Kali Linux', 'Nmap', 'Metasploit', 'SSH'],
    images: [
      { src: new URL('../assets/images/1.png', import.meta.url).href, caption: '01' },
      { src: new URL('../assets/images/2.png', import.meta.url).href, caption: '02' },
      { src: new URL('../assets/images/3.png', import.meta.url).href, caption: '03' },
      { src: new URL('../assets/images/4.png', import.meta.url).href, caption: '04' },
    ],
  },
  {
    id: 'lids',
    category: 'network',
    technologies: ['Python', 'Linux', 'Intrusion detection'],
    images: [
      { src: new URL('../assets/images/lids1.png', import.meta.url).href, caption: '01' },
      { src: new URL('../assets/images/lids2.png', import.meta.url).href, caption: '02' },
    ],
  },
  {
    id: 'earth-vm',
    category: 'labs',
    technologies: ['Kali Linux', 'Linux', 'Penetration testing'],
    images: [
      { src: new URL('../assets/images/earth.png', import.meta.url).href, caption: '01' },
    ],
  },
  {
    id: 'aes-demo',
    category: 'crypto',
    technologies: ['PHP', 'AES', 'Cryptography'],
    images: [
      { src: new URL('../assets/images/aes_encryption.png', import.meta.url).href, caption: '01' },
    ],
  },
  {
    id: 'rsa-demo',
    category: 'crypto',
    technologies: ['PHP', 'RSA', 'Cryptography'],
    images: [
      { src: new URL('../assets/images/rsa_encryption.png', import.meta.url).href, caption: '01' },
    ],
  },
  {
    id: 'ransomware-demo',
    category: 'labs',
    technologies: ['Kali Linux', 'Python', 'Security lab'],
    images: [
      { src: new URL('../assets/images/ransom1.png', import.meta.url).href, caption: '01' },
      { src: new URL('../assets/images/ransom2.png', import.meta.url).href, caption: '02' },
      { src: new URL('../assets/images/ransom3.png', import.meta.url).href, caption: '03' },
      { src: new URL('../assets/images/ransom4.png', import.meta.url).href, caption: '04' },
      { src: new URL('../assets/images/ransom5.png', import.meta.url).href, caption: '05' },
    ],
  },
]

export const competitions = [
  { id: 'soc-ctf', name: 'SOC CTF', placement: '2nd place' },
  { id: 'king-of-code', name: 'King of Code', placement: '2nd place' },
]

export const journeyEntries = [
  {
    id: 'computer-maintenance',
    period: '2020–2021',
    title: 'Computer Maintenance',
    organization: 'CFOPREMH-NDE',
    status: 'Completed',
  },
  {
    id: 'bts',
    period: '2021–2024',
    title: 'BTS in Network and Security',
    organization: 'IUG',
    status: 'Completed',
  },
  {
    id: 'bachelor',
    period: '2026–2027',
    title: "Bachelor's Degree in Network and Security",
    organization: 'IUG / ISTA',
    status: 'In progress',
  },
  {
    id: 'training',
    period: 'Professional training',
    title: 'Cybersecurity & Ethical Hacking',
    organization: 'GetSmarter Professional Institute of Technology',
    status: 'Training',
  },
]

export const contactLinks = [
  {
    id: 'email',
    label: 'Email',
    value: 'tchoumiberol816@gmail.com',
    href: 'mailto:tchoumiberol816@gmail.com',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'Tchoumi Berol',
    href: 'https://www.linkedin.com/in/tchoumi-berol-b830823b7',
  },
  {
    id: 'github',
    label: 'GitHub',
    value: 'Shadow-K3',
    href: 'https://github.com/Shadow-K3',
  },
]
