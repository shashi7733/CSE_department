import React, { useState } from 'react';
import {
  MapPin, Phone, Mail, Clock, Users, Building2,Cpu,Trophy,Lightbulb,
  BookOpen, Bus, Wifi, Coffee, GraduationCap, ExternalLink, X, Award, FileText, Briefcase, Globe
} from 'lucide-react';

export default function CampusBranch() {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedProf, setSelectedProf] = useState(null);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [selectedProgram, setSelectedProgram] = useState('btech');   // default B.Tech
  const [selectedYear,    setSelectedYear]    = useState('all');     // 'all' or specific year key

  // Enhanced Facilities
  const facilities = [
    { Icon: Building2, name: 'Algorithms Lab', count: 'Advanced Tools', desc: 'State-of-the-art lab for algorithm design, analysis, and competitive programming with high-performance workstations.' },
    { Icon: BookOpen, name: 'Software Engineering Lab', count: 'Project-Based', desc: 'Dedicated space for agile development, version control (Git), and collaborative coding with industry tools like Jira.' },
    { Icon: Wifi, name: 'High-Performance Computing', count: 'GPU Clusters', desc: 'Access to NVIDIA GPU clusters for ML simulations, parallel processing, and big data analytics.' },
    { Icon: GraduationCap, name: 'VLSI Design Lab', count: 'CAD Tools', desc: 'Professional tools for chip design, FPGA prototyping, and embedded systems simulation.' },
    { Icon: Bus, name: 'Cybersecurity Lab', count: 'Secure Networks', desc: 'Hands-on ethical hacking, penetration testing, and blockchain simulation in isolated environments.' },
    { Icon: Coffee, name: 'Data Science Center', count: '50,000+ Books', desc: 'Analytics hub with Python/R suites, cloud integration (AWS/Azure), and real-world datasets.' },
    { Icon: Wifi, name: 'AI & IoT Labs', count: 'Research Hubs', desc: 'Smart sensors, Raspberry Pi kits, and TensorFlow for AI/IoT projects and prototypes.' },
    { Icon: GraduationCap, name: 'Innovation Incubator', count: 'Startup Support', desc: 'Mentorship space for hackathons, patents, and entrepreneurship with funding access.' },
  ];

  // Gallery
  const gallery = [
    'AI Workshop 2024', 'Hackathon Winners', 'Cybersecurity Lab',
    'IoT Prototype Demo', 'Data Analytics Session', 'VLSI Design Project',
    'ACM Chapter Event', 'Campus Research Fair', 'Faculty Seminar',
  ];
     // Forms List
  const formsList = [
    {
      title: 'B.Tech Admission Form ',
      desc: 'JEE Advanced qualified candidates',
      link: '/forms/btech-admission-2025.pdf'
    },
    {
      title: 'M.Tech Application Form',
      desc: 'GATE qualified / Sponsored',
      link: '/forms/mtech-application.pdf'
    },
    {
      title: 'PhD Admission Form',
      desc: 'Research proposal + interview',
      link: '/forms/phd-admission.pdf'
    },
    {
      title: 'Scholarship Application',
      desc: 'Merit-cum-means & institute aid',
      link: '/forms/scholarship-form.pdf'
    },
    {
      title: 'Hostel Allotment Form',
      desc: 'New students only',
      link: '/forms/hostel-allotment.pdf'
    },
    {
      title: 'No Dues Certificate',
      desc: 'For final year students',
      link: '/forms/no-dues.pdf'
    }
  ];

  // Student Programs
    // === PROGRAM DEFINITIONS (icons + colours) ===
  const programs = [
    { key: 'btech', name: 'B.Tech CSE',   icon: GraduationCap, color: 'blue'   },
    { key: 'ms',    name: 'MS Research', icon: FileText,      color: 'green'  },
    { key: 'mtech', name: 'M.Tech CSE',  icon: Briefcase,     color: 'purple' },
    { key: 'phd',   name: 'PhD CSE',     icon: Award,         color: 'orange' },
  ];

  // === YEARS PER PROGRAM ===
  const yearsByProgram = {
    btech: [
      { key: 'year1', label: 'Year 1' },
      { key: 'year2', label: 'Year 2' },
      { key: 'year3', label: 'Year 3' },
      { key: 'year4', label: 'Year 4' },
    ],
    ms: [
      { key: '2024', label: '2024 Batch' },
      { key: '2023', label: '2023 Batch' },
    ],
    mtech: [
      { key: '2024', label: '2024 Batch' },
      { key: '2023', label: '2023 Batch' },
    ],
    phd: [
      { key: '2024', label: '2024 Batch' },
      { key: '2023', label: '2023 Batch' },
      { key: '2022', label: '2022 Batch' },
      { key: '2021', label: '2021 Batch' },
      { key: '2020', label: '2020 Batch' },
      { key: '2019', label: '2019 Batch' },
    ],
  };  
  // 20 Current Students
  const students = [
    { name: 'Aarav Sharma', rollNo: '2023CSE001', program: 'B.Tech CSE, Year 2', img: '/students/aarav.jpg', bio: 'Passionate about AI and machine learning. Currently working on a project for image recognition using TensorFlow. ACM chapter member.', email: 'aarav.sharma@iiti.ac.in', interests: 'AI, Data Science, Web Development' },
    { name: 'Priya Patel', rollNo: '2023CSE002', program: 'B.Tech CSE, Year 2', img: '/students/priya.jpg', bio: 'Interested in cybersecurity and ethical hacking. Participated in CTF competitions and contributed to open-source security tools.', email: 'priya.patel@iiti.ac.in', interests: 'Cybersecurity, Blockchain, Networking' },
    { name: 'Rahul Kumar', rollNo: '2023CSE015', program: 'B.Tech CSE, Year 1', img: '/students/rahul.jpg', bio: 'Exploring algorithms and competitive programming. Ranked in CodeChef contests and building a personal portfolio app.', email: 'rahul.kumar@iiti.ac.in', interests: 'Algorithms, Competitive Programming, App Development' },
    { name: 'Ananya Gupta', rollNo: '2023CSE028', program: 'B.Tech CSE, Year 1', img: '/students/ananya.jpg', bio: 'Focusing on software engineering and full-stack development. Developed a web app for campus event management.', email: 'ananya.gupta@iiti.ac.in', interests: 'Software Engineering, Full-Stack, UI/UX' },
    { name: 'Vikram Singh', rollNo: '2022CSE045', program: 'B.Tech CSE, Year 3', img: '/students/vikram.jpg', bio: 'Research intern in IoT lab. Built a smart home prototype using Raspberry Pi and MQTT protocol.', email: 'vikram.singh@iiti.ac.in', interests: 'IoT, Embedded Systems, Hardware' },
    { name: 'Sneha Reddy', rollNo: '2022CSE067', program: 'B.Tech CSE, Year 3', img: '/students/sneha.jpg', bio: 'Hackathon winner (2024 IIT Tech Fest). Specializing in NLP for Indian languages.', email: 'sneha.reddy@iiti.ac.in', interests: 'NLP, Generative AI, Hackathons' },
    { name: 'Karan Mehta', rollNo: '2022CSE089', program: 'B.Tech CSE, Year 3', img: '/students/karan.jpg', bio: 'Contributing to Google Summer of Code. Focus on cloud computing and AWS deployments.', email: 'karan.mehta@iiti.ac.in', interests: 'Cloud Computing, DevOps, Open Source' },
    { name: 'Divya Joshi', rollNo: '2021CSE112', program: 'B.Tech CSE, Year 4', img: '/students/divya.jpg', bio: 'Final-year project on blockchain for supply chain. Interned at Infosys Indore.', email: 'divya.joshi@iiti.ac.in', interests: 'Blockchain, Supply Chain Tech, Internships' },
    { name: 'Arjun Malhotra', rollNo: '2021CSE134', program: 'B.Tech CSE, Year 4', img: '/students/arjun.jpg', bio: 'Placed at Microsoft (2025 batch). Research in computer vision for autonomous systems.', email: 'arjun.malhotra@iiti.ac.in', interests: 'Computer Vision, Autonomous Systems, Placements' },
    { name: 'Meera Nair', rollNo: '2021CSE156', program: 'B.Tech CSE, Year 4', img: '/students/meera.jpg', bio: 'Leading ACM Women in Computing chapter. Developed an app for mental health tracking.', email: 'meera.nair@iiti.ac.in', interests: 'App Development, Women in Tech, Health Tech' },
    { name: 'Rohan Desai', rollNo: 'MS2024CSE01', program: 'MS Research, 2024', img: '/students/rohan.jpg', bio: 'Thesis on graph neural networks for social network analysis. GATE rank holder.', email: 'rohan.desai@iiti.ac.in', interests: 'Graph ML, Research, Publications' },
    { name: 'Nisha Kapoor', rollNo: 'MS2024CSE02', program: 'MS Research, 2024', img: '/students/nisha.jpg', bio: 'Focusing on sustainable computing and green AI algorithms.', email: 'nisha.kapoor@iiti.ac.in', interests: 'Sustainable AI, Energy-Efficient Computing' },
    { name: 'Amit Roy', rollNo: 'MS2023CSE03', program: 'MS Research, 2023', img: '/students/amit.jpg', bio: 'Project on federated learning for privacy-preserving ML.', email: 'amit.roy@iiti.ac.in', interests: 'Federated Learning, Privacy, ML Ethics' },
    { name: 'Pooja Singh', rollNo: 'MTech2024CSE01', program: 'M.Tech CSE, 2024', img: '/students/pooja.jpg', bio: 'GATE-qualified; specializing in VLSI and chip design tools.', email: 'pooja.singh@iiti.ac.in', interests: 'VLSI, Hardware Design, CAD Tools' },
    { name: 'Siddharth Bose', rollNo: 'MTech2024CSE02', program: 'M.Tech CSE, 2024', img: '/students/siddharth.jpg', bio: 'Thesis on 5G network optimization and SDN.', email: 'siddharth.bose@iiti.ac.in', interests: '5G/6G, SDN, Network Optimization' },
    { name: 'Lakshmi Venkatesh', rollNo: 'MTech2023CSE03', program: 'M.Tech CSE, 2023', img: '/students/lakshmi.jpg', bio: 'Working on quantum computing simulations with Qiskit.', email: 'lakshmi.venkatesh@iiti.ac.in', interests: 'Quantum Computing, Simulations' },
    { name: 'Dr. (Candidate) Vikrant Joshi', rollNo: 'PhD2022CSE01', program: 'PhD CSE, 2022', img: '/students/vikrant.jpg', bio: 'Under Prof. Abhishek Srivastava; research in IoT security with ML.', email: 'vikrant.joshi@iiti.ac.in', interests: 'IoT Security, ML in Constrained Environments' },
    { name: 'Dr. (Candidate) Neha Agarwal', rollNo: 'PhD2021CSE02', program: 'PhD CSE, 2021', img: '/students/neha.jpg', bio: 'Thesis on explainable AI for healthcare diagnostics.', email: 'neha.agarwal@iiti.ac.in', interests: 'Explainable AI, Healthcare AI' },
    { name: 'Dr. (Candidate) Rajesh Kumar', rollNo: 'PhD2020CSE03', program: 'PhD CSE, 2020', img: '/students/rajesh.jpg', bio: 'Research in distributed systems for edge computing.', email: 'rajesh.kumar@iiti.ac.in', interests: 'Distributed Systems, Edge Computing' },
    { name: 'Dr. (Candidate) Sonia Mehra', rollNo: 'PhD2019CSE04', program: 'PhD CSE, 2019', img: '/students/sonia.jpg', bio: 'Focusing on NLP for low-resource Indian languages.', email: 'sonia.mehra@iiti.ac.in', interests: 'NLP, Low-Resource Languages' },
  ];
// === STUDENTS GROUPED BY PROGRAM + YEAR ===
  const studentsByProgramAndYear = {
    btech: {
      year1: students.filter(s => s.program.includes('Year 1')),
      year2: students.filter(s => s.program.includes('Year 2')),
      year3: students.filter(s => s.program.includes('Year 3')),
      year4: students.filter(s => s.program.includes('Year 4')),
    },
    ms: {
      '2024': students.filter(s => s.program.includes('MS Research, 2024')),
      '2023': students.filter(s => s.program.includes('MS Research, 2023')),
    },
    mtech: {
      '2024': students.filter(s => s.program.includes('M.Tech CSE, 2024')),
      '2023': students.filter(s => s.program.includes('M.Tech CSE, 2023')),
    },
    phd: {
      '2024': students.filter(s => s.program.includes('PhD CSE, 2024')),
      '2023': students.filter(s => s.program.includes('PhD CSE, 2023')),
      '2022': students.filter(s => s.program.includes('PhD CSE, 2022')),
      '2021': students.filter(s => s.program.includes('PhD CSE, 2021')),
      '2020': students.filter(s => s.program.includes('PhD CSE, 2020')),
      '2019': students.filter(s => s.program.includes('PhD CSE, 2019')),
    },
  };

  // 22 Faculty Profiles
  const faculty = [
    {
      name: 'Prof. Abhishek Srivastava',
      designation: 'Professor, CSE | Dean, Faculty Affairs',
      bio: 'Expert in service-oriented systems, web-services, and IoT with ML adaptations for constrained environments.',
      img: '/faculty/abhishek.jpg',
      email: 'asrivastava@iiti.ac.in',
      scholar: 'https://scholar.google.com/citations?user=abhishek_srivastava',
      education: [{ degree: 'Ph.D. (Computing Science)', institution: 'University of Alberta, Canada' }],
      experience: [
        { role: 'Professor, CSE', institution: 'IIT Indore', duration: '2022 – Present' },
        { role: 'Associate Professor, CSE', institution: 'IIT Indore', duration: '2017 – 2022' },
      ],
      admin: [
        { role: 'Dean, Faculty Affairs', institution: 'IIT Indore', duration: '2022 – Present' },
        { role: 'Dean, Student Affairs', institution: 'IIT Indore', duration: '2015 – 2018' },
      ],
      awards: [
        { name: 'Teaching Excellence Award', year: '2017-18' },
        { name: 'Teaching Excellence Award', year: '2018-19' },
      ],
      projects: [
        { title: 'Ensuring Data Security in IoT through ML', funding: 'IITI DRISHTI CPS', role: 'PI', duration: '2022-2023' },
      ],
      currentStudents: { phd: 3, ms: 1 },
      graduatedStudents: { phd: 6, ms: 6 },
      publications: [
        { title: 'A Hybrid Approach for Localisation...', journal: 'ACM T-SEN', year: 2025 },
      ],
      teaching: [
        { code: 'CS 103', name: 'Computer Programming' },
      ],
    },
    {
      name: 'Dr. Ranveer Singh',
      designation: 'Associate Professor & HOD',
      bio: 'Leads research in Machine Learning, Computer Vision, and Deep Learning applications.',
      img: '/faculty/ranveer.jpg',
      email: 'ranveer@iiti.ac.in',
      scholar: 'https://scholar.google.com/citations?user=ranveer_singh',
      education: [{ degree: 'Ph.D. CS', institution: 'IIT Delhi' }],
      experience: [{ role: 'Associate Professor', institution: 'IIT Indore', duration: '2018 – Present' }],
      awards: [{ name: 'Best Paper Award', year: '2022' }],
      projects: [{ title: 'AI for Healthcare', funding: 'DST', role: 'PI' }],
      currentStudents: { phd: 4 },
      graduatedStudents: { phd: 2 },
      publications: [{ title: 'Deep Learning Models...', journal: 'IEEE TPAMI', year: 2023 }],
      teaching: [{ code: 'CS 301', name: 'ML Fundamentals' }],
    },
     {
      name: 'Dr. Ayan Mondal',
      designation: 'Associate Professor &DUGC',
      bio: 'Internet of Things (IoT) Networks, Softwarized Networks, Edge Computing, Edge Intelligence, Edge-Cloud.',
      img: '/faculty/ayan.jpg',
      email: 'ayanm@iiti.ac.in',
      scholar: 'https://scholar.google.com/citations?user=ayan_mondal',
      education: [{ degree: 'Ph.D. CS', institution: 'IIT Kharagpur' }],
      experience: [{ role: 'Associate Professor', institution: 'IIT Indore', duration: '2018 – Present' }],
      awards: [{ name: 'Semantic Web Award', year: '2021' }],
      projects: [{ title: 'Knowledge Graph Construction', funding: 'DST', role: 'PI' }],
      currentStudents: { phd: 3 },
      graduatedStudents: { phd: 1 },
      publications: [{ title: 'Semantic Data Fusion...', journal: 'WWW Journal', year: 2023 }],
      teaching: [{ code: 'CS 308', name: 'Semantic Web' }],
    },
    {
      name: 'Prof. Anirban Sengupta',
      designation: 'Professor',
      bio: 'IEEE Fellow specializing in Hardware Security, VLSI, and IP Protection.',
      img: '/faculty/anirban.jpg',
      email: 'asengupta@iiti.ac.in',
      scholar: 'https://scholar.google.com/citations?user=anirban_sengupta',
      education: [{ degree: 'Ph.D. ECE', institution: 'McMaster University' }],
      experience: [{ role: 'Professor', institution: 'IIT Indore', duration: '2015 – Present' }],
      awards: [{ name: 'IEEE Fellow', year: '2020' }],
      projects: [{ title: 'Secure VLSI Design', funding: 'MeitY', role: 'PI' }],
      currentStudents: { phd: 5 },
      graduatedStudents: { phd: 3 },
      publications: [{ title: 'Hardware Security Primitives...', journal: 'IEEE TVLSI', year: 2024 }],
      teaching: [{ code: 'CS 401', name: 'VLSI Design' }],
    },
    {
      name: 'Prof. Surya Prakash',
      designation: 'Professor',
      bio: 'Expert in Biometrics, Image Processing, and Pattern Recognition.',
      img: '/faculty/surya.jpg',
      email: 'surya@iiti.ac.in',
      scholar: 'https://scholar.google.com/citations?user=surya_prakash',
      education: [{ degree: 'Ph.D. CS', institution: 'IIT Kanpur' }],
      experience: [{ role: 'Professor', institution: 'IIT Indore', duration: '2014 – Present' }],
      awards: [{ name: 'Shanti Swarup Bhatnagar', year: '2019' }],
      projects: [{ title: 'Iris Recognition System', funding: 'DRDO', role: 'PI' }],
      currentStudents: { phd: 6 },
      graduatedStudents: { phd: 4 },
      publications: [{ title: 'Biometric Authentication...', journal: 'IEEE TPAMI', year: 2023 }],
      teaching: [{ code: 'CS 302', name: 'Computer Vision' }],
    },
    {
      name: 'Dr. Soumi Chattopadhyay',
      designation: 'Assistant Professor',
      bio: 'Focuses on Data Science, Social Networks, and Graph Algorithms.',
      img: '/faculty/soumi.jpg',
      email: 'soumi@iiti.ac.in',
      scholar: 'https://scholar.google.com/citations?user=soumi_chattopadhyay',
      education: [{ degree: 'Ph.D. CS', institution: 'IIT Kharagpur' }],
      experience: [{ role: 'Assistant Professor', institution: 'IIT Indore', duration: '2020 – Present' }],
      awards: [{ name: 'Young Faculty Award', year: '2022' }],
      projects: [{ title: 'Graph Analytics for Social Media', funding: 'SERB', role: 'PI' }],
      currentStudents: { phd: 2 },
      graduatedStudents: { phd: 1 },
      publications: [{ title: 'Community Detection...', journal: 'ACM TKDD', year: 2024 }],
      teaching: [{ code: 'CS 204', name: 'Data Mining' }],
    },
    {
      name: 'Dr. Aniruddha Singh Kushwaha',
      designation: 'Assistant Professor',
      bio: 'Specializes in Cybersecurity, Blockchain, and IoT Security.',
      img: '/faculty/aniruddha.jpg',
      email: 'aniruddha@iiti.ac.in',
      scholar: 'https://scholar.google.com/citations?user=aniruddha_kushwaha',
      education: [{ degree: 'Ph.D. CS', institution: 'IIT Bombay' }],
      experience: [{ role: 'Assistant Professor', institution: 'IIT Indore', duration: '2019 – Present' }],
      awards: [{ name: 'Best Researcher', year: '2021' }],
      projects: [{ title: 'Blockchain for Supply Chain', funding: 'MeitY', role: 'PI' }],
      currentStudents: { phd: 3 },
      graduatedStudents: { phd: 0 },
      publications: [{ title: 'Secure IoT Protocols...', journal: 'IEEE TIFS', year: 2023 }],
      teaching: [{ code: 'CS 303', name: 'Cybersecurity' }],
    },
    {
      name: 'Dr. Santosh Kumar Vipparthi',
      designation: 'Associate Professor',
      bio: 'Research in Computer Vision, Deep Learning, and Video Analytics.',
      img: '/faculty/santosh.jpg',
      email: 'skvipparthi@iiti.ac.in',
      scholar: 'https://scholar.google.com/citations?user=santosh_vipparthi',
      education: [{ degree: 'Ph.D. ECE', institution: 'IIT Guwahati' }],
      experience: [{ role: 'Associate Professor', institution: 'IIT Indore', duration: '2017 – Present' }],
      awards: [{ name: 'IEEE Recognition', year: '2020' }],
      projects: [{ title: 'Video Surveillance AI', funding: 'DST', role: 'PI' }],
      currentStudents: { phd: 4 },
      graduatedStudents: { phd: 2 },
      publications: [{ title: 'Deep Video Analytics...', journal: 'IEEE TPAMI', year: 2024 }],
      teaching: [{ code: 'CS 304', name: 'Image Processing' }],
    },
    {
      name: 'Dr. Kapil Ahuja',
      designation: 'Associate Professor',
      bio: 'Works on Numerical Linear Algebra, Optimization, and HPC.',
      img: '/faculty/kapil.jpg',
      email: 'kapil@iiti.ac.in',
      scholar: 'https://scholar.google.com/citations?user=kapil_ahuja',
      education: [{ degree: 'Ph.D. Mathematics', institution: 'IIT Delhi' }],
      experience: [{ role: 'Associate Professor', institution: 'IIT Indore', duration: '2016 – Present' }],
      awards: [{ name: 'INSA Young Scientist', year: '2018' }],
      projects: [{ title: 'HPC for Scientific Computing', funding: 'SERB', role: 'PI' }],
      currentStudents: { phd: 3 },
      graduatedStudents: { phd: 1 },
      publications: [{ title: 'Optimization Algorithms...', journal: 'SIAM Journal', year: 2023 }],
      teaching: [{ code: 'CS 305', name: 'Numerical Methods' }],
    },
    {
      name: 'Dr. Aruna Tiwari',
      designation: 'Associate Professor',
      bio: 'Expert in Neural Networks, Evolutionary Algorithms, and ML.',
      img: '/faculty/aruna.jpg',
      email: 'aruna@iiti.ac.in',
      scholar: 'https://scholar.google.com/citations?user=aruna_tiwari',
      education: [{ degree: 'Ph.D. CS', institution: 'IIT Indore' }],
      experience: [{ role: 'Associate Professor', institution: 'IIT Indore', duration: '2015 – Present' }],
      awards: [{ name: 'Teaching Excellence', year: '2019' }],
      projects: [{ title: 'Evolutionary ML for Optimization', funding: 'UGC', role: 'PI' }],
      currentStudents: { phd: 2 },
      graduatedStudents: { phd: 2 },
      publications: [{ title: 'Neural Network Architectures...', journal: 'Neural Networks', year: 2022 }],
      teaching: [{ code: 'CS 306', name: 'Neural Networks' }],
    },
    {
      name: 'Dr. Somnath Dey',
      designation: 'Assistant Professor',
      bio: 'Focuses on NLP, Information Retrieval, and Indian Language Computing.',
      img: '/faculty/somnath.jpg',
      email: 'somnath@iiti.ac.in',
      scholar: 'https://scholar.google.com/citations?user=somnath_dey',
      education: [{ degree: 'Ph.D. CS', institution: 'IIT Kharagpur' }],
      experience: [{ role: 'Assistant Professor', institution: 'IIT Indore', duration: '2021 – Present' }],
      awards: [{ name: 'Best Paper', year: '2023' }],
      projects: [{ title: 'NLP for Low-Resource Languages', funding: 'MeitY', role: 'PI' }],
      currentStudents: { phd: 1 },
      graduatedStudents: { phd: 0 },
      publications: [{ title: 'Hindi NLP Models...', journal: 'ACL Anthology', year: 2024 }],
      teaching: [{ code: 'CS 307', name: 'Natural Language Processing' }],
    },
   
    {
      name: 'Dr. Moongu Jeon',
      designation: 'Associate Professor',
      bio: 'Specializes in Robotics, HCI, and Human-Robot Interaction.',
      img: '/faculty/moongu.jpg',
      email: 'moongu@iiti.ac.in',
      scholar: 'https://scholar.google.com/citations?user=moongu_jeon',
      education: [{ degree: 'Ph.D. CS', institution: 'GIST Korea' }],
      experience: [{ role: 'Associate Professor', institution: 'IIT Indore', duration: '2016 – Present' }],
      awards: [{ name: 'Best Robot Demo', year: '2019' }],
      projects: [{ title: 'Collaborative Robots', funding: 'DST', role: 'PI' }],
      currentStudents: { phd: 4 },
      graduatedStudents: { phd: 2 },
      publications: [{ title: 'HCI in Robotics...', journal: 'IEEE TRO', year: 2024 }],
      teaching: [{ code: 'CS 309', name: 'Human-Computer Interaction' }],
    },
    {
      name: 'Dr. Vineet Goyal',
      designation: 'Assistant Professor',
      bio: 'Works on Optimization, Algorithms, and Machine Learning Theory.',
      img: '/faculty/vineet.jpg',
      email: 'vineet@iiti.ac.in',
      scholar: 'https://scholar.google.com/citations?user=vineet_goyal',
      education: [{ degree: 'Ph.D. CS', institution: 'Columbia University' }],
      experience: [{ role: 'Assistant Professor', institution: 'IIT Indore', duration: '2020 – Present' }],
      awards: [{ name: 'INFORMS Award', year: '2022' }],
      projects: [{ title: 'Stochastic Optimization', funding: 'SERB', role: 'PI' }],
      currentStudents: { phd: 2 },
      graduatedStudents: { phd: 0 },
      publications: [{ title: 'Robust Optimization...', journal: 'Operations Research', year: 2023 }],
      teaching: [{ code: 'CS 310', name: 'Optimization Techniques' }],
    },
    {
      name: 'Dr. Narendra Shekokar',
      designation: 'Assistant Professor',
      bio: 'Expert in Cloud Computing, IoT, and Distributed Systems.',
      img: '/faculty/narendra.jpg',
      email: 'narendra@iiti.ac.in',
      scholar: 'https://scholar.google.com/citations?user=narendra_shekokar',
      education: [{ degree: 'Ph.D. CS', institution: 'SRTM University' }],
      experience: [{ role: 'Assistant Professor', institution: 'IIT Indore', duration: '2019 – Present' }],
      awards: [{ name: 'Cloud Innovator', year: '2021' }],
      projects: [{ title: 'Edge Computing for IoT', funding: 'MeitY', role: 'PI' }],
      currentStudents: { phd: 3 },
      graduatedStudents: { phd: 1 },
      publications: [{ title: 'Cloud-IoT Integration...', journal: 'IEEE TCC', year: 2024 }],
      teaching: [{ code: 'CS 311', name: 'Cloud Computing' }],
    },
    {
      name: 'Dr. Gaurav Raina',
      designation: 'Associate Professor',
      bio: 'Research in Wireless Networks, 5G/6G, and Network Security.',
      img: '/faculty/gaurav.jpg',
      email: 'gaurav@iiti.ac.in',
      scholar: 'https://scholar.google.com/citations?user=gaurav_raina',
      education: [{ degree: 'Ph.D. ECE', institution: 'IIT Delhi' }],
      experience: [{ role: 'Associate Professor', institution: 'IIT Indore', duration: '2017 – Present' }],
      awards: [{ name: 'IEEE ComSoc Award', year: '2020' }],
      projects: [{ title: '6G Network Architecture', funding: 'DoT', role: 'PI' }],
      currentStudents: { phd: 4 },
      graduatedStudents: { phd: 2 },
      publications: [{ title: '5G Security Protocols...', journal: 'IEEE TWC', year: 2023 }],
      teaching: [{ code: 'CS 312', name: 'Wireless Networks' }],
    },
    {
      name: 'Dr. Prakash S.',
      designation: 'Associate Professor',
      bio: 'Focuses on Biometrics and Pattern Recognition.',
      img: '/faculty/prakashs.jpg',
      email: 'prakashs@iiti.ac.in',
      scholar: 'https://scholar.google.com/citations?user=prakash_s',
      education: [{ degree: 'Ph.D. CS', institution: 'IIT Kanpur' }],
      experience: [{ role: 'Associate Professor', institution: 'IIT Indore', duration: '2015 – Present' }],
      awards: [{ name: 'Biometrics Award', year: '2018' }],
      projects: [{ title: 'Advanced Biometrics', funding: 'DRDO', role: 'PI' }],
      currentStudents: { phd: 3 },
      graduatedStudents: { phd: 1 },
      publications: [{ title: 'Pattern Recognition...', journal: 'IEEE TPAMI', year: 2022 }],
      teaching: [{ code: 'CS 313', name: 'Pattern Recognition' }],
    },
    {
      name: 'Dr. Ashwini R.',
      designation: 'Assistant Professor',
      bio: 'Specializes in Machine Learning and Data Analytics.',
      img: '/faculty/ashwini.jpg',
      email: 'ashwini@iiti.ac.in',
      scholar: 'https://scholar.google.com/citations?user=ashwini_r',
      education: [{ degree: 'Ph.D. CS', institution: 'IISc Bangalore' }],
      experience: [{ role: 'Assistant Professor', institution: 'IIT Indore', duration: '2022 – Present' }],
      awards: [{ name: 'ML Excellence', year: '2024' }],
      projects: [{ title: 'Predictive Analytics', funding: 'SERB', role: 'PI' }],
      currentStudents: { phd: 1 },
      graduatedStudents: { phd: 0 },
      publications: [{ title: 'ML for Big Data...', journal: 'ACM TKDD', year: 2024 }],
      teaching: [{ code: 'CS 314', name: 'Machine Learning' }],
    },
    {
      name: 'Dr. Satyaki Sikdar',
      designation: 'Assistant Professor',
      bio: 'Research in Algorithms and Theoretical CS.',
      img: '/faculty/satyaki.jpg',
      email: 'satyaki@iiti.ac.in',
      scholar: 'https://scholar.google.com/citations?user=satyaki_sikdar',
      education: [{ degree: 'Ph.D. CS', institution: 'MPI Saarland' }],
      experience: [{ role: 'Assistant Professor', institution: 'IIT Indore', duration: '2021 – Present' }],
      awards: [{ name: 'Best Algorithm Paper', year: '2023' }],
      projects: [{ title: 'Graph Algorithms', funding: 'DST', role: 'PI' }],
      currentStudents: { phd: 2 },
      graduatedStudents: { phd: 0 },
      publications: [{ title: 'Efficient Graph Processing...', journal: 'STOC', year: 2024 }],
      teaching: [{ code: 'CS 315', name: 'Algorithms' }],
    },
    {
      name: 'Dr. Hemant K. Kaushik',
      designation: 'Assistant Professor',
      bio: 'Expert in Embedded Systems and Cyber-Physical Systems.',
      img: '/faculty/hemant.jpg',
      email: 'hemant@iiti.ac.in',
      scholar: 'https://scholar.google.com/citations?user=hemant_kaushik',
      education: [{ degree: 'Ph.D. ECE', institution: 'IIT Madras' }],
      experience: [{ role: 'Assistant Professor', institution: 'IIT Indore', duration: '2020 – Present' }],
      awards: [{ name: 'CPS Innovation', year: '2022' }],
      projects: [{ title: 'Smart CPS Design', funding: 'MeitY', role: 'PI' }],
      currentStudents: { phd: 3 },
      graduatedStudents: { phd: 1 },
      publications: [{ title: 'Embedded Security...', journal: 'IEEE TCPS', year: 2023 }],
      teaching: [{ code: 'CS 316', name: 'Embedded Systems' }],
    },
    {
      name: 'Dr. Manjusha Pandey',
      designation: 'Assistant Professor',
      bio: 'Focuses on Big Data and Generative AI.',
      img: '/faculty/manjusha.jpg',
      email: 'manjusha@iiti.ac.in',
      scholar: 'https://scholar.google.com/citations?user=manjusha_pandey',
      education: [{ degree: 'Ph.D. CS', institution: 'IIT BHU' }],
      experience: [{ role: 'Assistant Professor', institution: 'IIT Indore', duration: '2019 – Present' }],
      awards: [{ name: 'AI Award', year: '2021' }],
      projects: [{ title: 'Generative Models for Data', funding: 'DST', role: 'PI' }],
      currentStudents: { phd: 2 },
      graduatedStudents: { phd: 0 },
      publications: [{ title: 'Big Data AI...', journal: 'IEEE BigData', year: 2024 }],
      teaching: [{ code: 'CS 317', name: 'Big Data Analytics' }],
    },
    {
      name: 'Dr. Rajiv Misra',
      designation: 'Associate Professor',
      bio: 'Research in Distributed Systems and Cloud Computing.',
      img: '/faculty/rajiv.jpg',
      email: 'rajiv@iiti.ac.in',
      scholar: 'https://scholar.google.com/citations?user=rajiv_misra',
      education: [{ degree: 'Ph.D. CS', institution: 'IIT Patna' }],
      experience: [{ role: 'Associate Professor', institution: 'IIT Indore', duration: '2016 – Present' }],
      awards: [{ name: 'Cloud Excellence', year: '2019' }],
      projects: [{ title: 'Distributed Cloud', funding: 'SERB', role: 'PI' }],
      currentStudents: { phd: 4 },
      graduatedStudents: { phd: 2 },
      publications: [{ title: 'Cloud Resource Allocation...', journal: 'IEEE TCC', year: 2023 }],
      teaching: [{ code: 'CS 318', name: 'Distributed Systems' }],
    },
    {
      name: 'Prof. Narendra S. Chaudhari',
      designation: 'Professor',
      bio: 'Expert in Algorithms, AI, and Soft Computing; Former Director, VNIT Nagpur.',
      img: '/faculty/narendra.jpg',
      email: 'nsc@iiti.ac.in',
      scholar: 'https://scholar.google.com/citations?user=narendra_chaudhari',
      education: [{ degree: 'Ph.D. CS', institution: 'NUS Singapore' }],
      experience: [{ role: 'Professor', institution: 'IIT Indore', duration: '2013 – Present' }],
      awards: [{ name: 'Distinguished Alumnus', year: '2017' }],
      projects: [{ title: 'AI for Soft Computing', funding: 'UGC', role: 'PI' }],
      currentStudents: { phd: 5 },
      graduatedStudents: { phd: 3 },
      publications: [{ title: 'Soft Computing Techniques...', journal: 'IEEE TFS', year: 2022 }],
      teaching: [{ code: 'CS 319', name: 'Soft Computing' }],
    },
  ];

  
  return (
    <div className="campus-page">
      {/* Header */}
      <header className="campus-header">
        <div className="header-inner">
          <div className="logo flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo(0, 0)}>
  <img 
    src="/logo.png" 
    alt="IIT Indore Logo" 
    className="header-logo"
  />
  <div>
    <h1 className="text-xl font-bold text-gray-900 leading-tight">IIT Indore</h1>
    <p className="text-sm text-gray-600 font-medium">CSE Department</p>
  </div>
</div>
          <nav className="nav">
            <a href="#">Home</a>
            <a href="#">About</a>
            <a href="#">program</a>
            <a href="#" className="active">CSE Branch</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
     <section className="hero">
  <div className="hero-overlay"></div>
  <div className="hero-content">
    <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
      Welcome to IIT Indore CSE
    </h2>
    <p className="text-lg md:text-xl text-blue-50 mt-2">
      Excellence in Computer Science & Engineering Education and Research
    </p>
    <div className="hero-meta mt-4">
      <span><MapPin className="icon-sm" /> Khandwa Road, Simrol, Indore, MP 453552</span>
      <span><Clock className="icon-sm" /> Est. 2009</span>
    </div>
  </div>
</section>

      {/* Tabs */}
      <div className="tabs">
        <div className="campus-container">
          {['overview', 'facilities', 'faculty', 'students','forms', 'gallery', 'contact'].map(tab => (
            <button
              key={tab}
              className={activeTab === tab ? 'tab active' : 'tab'}
              onClick={() => setActiveTab(tab)}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <main className="campus-container content">
      {/* Overview */}
        {activeTab === 'overview' && (
          <>
            <section className="section">
              <h3>About IIT Indore CSE</h3>
              <div className="grid-2">
                <div>
                  <p className="text">
                    Established in 2009, the Department of Computer Science and Engineering (CSE) at IIT Indore is a leading center for innovation in computing technologies. 
                    We offer cutting-edge programs in a vibrant 500-acre campus, fostering research in AI, Cybersecurity, IoT, and more.
                  </p>
                  <p className="text">
                    Our B.Tech program (4 years, ~100 seats via JEE Advanced) emphasizes hands-on projects from year 2. We also offer MS Research, M.Tech, and PhD programs. 
                    With strong industry ties (TCS, Infosys in Indore IT hub), we prepare students for global challenges. Recent achievements: 96% placement rate (avg. 32 LPA), 50+ research papers in 2024, collaborations with Microsoft Research.
                  </p>
                </div>
                <div className="placeholder-img"></div>
              </div>
            </section>

            <section className="section">
              <h3>Key Statistics</h3>
              <div className="stats-grid">
                {facilities.slice(0, 6).map(({ Icon, name, count }, i) => (
                  <div key={i} className="stat-card">
                    <Icon className="icon-blue" />
                    <div className="stat-count">{count}</div>
                    <div className="stat-name">{name}</div>
                  </div>
                ))}
              </div>
              
            </section>
                        {/* === ADMISSIONS SECTION === */}
            <section className="section mt-12">
              <h3>Admissions</h3>
              <p className="text mb-6">
                Join one of India’s top CSE programs. Admissions are merit-based through national exams.
              </p>

              <div className="grid-2 gap-6">
                <div className="admission-card p-5 border rounded-xl bg-blue-50">
                  <h4 className="font-bold text-lg mb-2 flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-blue-600" /> B.Tech CSE
                  </h4>
                  <p><strong>Intake:</strong> 100 seats</p>
                  <p><strong>Eligibility:</strong> JEE Advanced (All India Rank)</p>
                  <p><strong>Cutoff (2024):</strong> CRL 1–1200</p>
                  <a href="https://josaa.nic.in/" className="text-blue-600 font-medium mt-3 inline-block">Apply via JoSAA →</a>
                </div>

                <div className="admission-card p-5 border rounded-xl bg-green-50">
                  <h4 className="font-bold text-lg mb-2 flex items-center gap-2">
                    <FileText className="w-5 h-5 text-green-600" /> MS by Research
                  </h4>
                  <p><strong>Intake:</strong> 20 seats</p>
                  <p><strong>Eligibility:</strong> GATE or Written Test + Interview</p>
                  <p><strong>Stipend:</strong> ₹12,400/month</p>
                  <a href="https://gate2026.iitg.ac.in/" className="text-green-600 font-medium mt-3 inline-block">Apply Now →</a>
                </div>

                <div className="admission-card p-5 border rounded-xl bg-purple-50">
                  <h4 className="font-bold text-lg mb-2 flex items-center gap-2">
                    <Briefcase className="w-5 h-5 text-purple-600" /> M.Tech CSE
                  </h4>
                  <p><strong>Intake:</strong> 25 seats</p>
                  <p><strong>Eligibility:</strong> GATE (CS)</p>
                  <p><strong>Assistantship:</strong> ₹12,400/month</p>
                  <a href="https://gate2026.iitg.ac.in/" className="text-purple-600 font-medium mt-3 inline-block">Apply via CCMT →</a>
                </div>

                <div className="admission-card p-5 border rounded-xl bg-orange-50">
                  <h4 className="font-bold text-lg mb-2 flex items-center gap-2">
                    <Award className="w-5 h-5 text-orange-600" /> PhD CSE
                  </h4>
                  <p><strong>Intake:</strong> 15 seats/year</p>
                  <p><strong>Eligibility:</strong> GATE / NET + Interview</p>
                  <p><strong>Fellowship:</strong> ₹31,000–₹35,000/month</p>
                  <a href="#" className="text-orange-600 font-medium mt-3 inline-block">PhD Portal →</a>
                </div>
              </div>

              <div className="mt-6 p-4 bg-gray-100 rounded-lg text-center">
                <p className="font-medium">Application Deadlines: <strong>B.Tech:</strong> June | <strong>PG/PhD:</strong> Apr–May</p>
              </div>
            </section>

            {/* === RESEARCH SECTION === */}
            <section className="section mt-12">
              <h3>Research & Innovation</h3>
              <p className="text mb-6">
                Our faculty and students lead cutting-edge research in AI, Cybersecurity, IoT, and more. 50+ publications in 2024.
              </p>

              <div className="grid-3 gap-6">
                <div className="research-card p-5 border rounded-xl bg-gradient-to-br from-indigo-50 to-blue-50">
                  <div className="flex items-center gap-3 mb-3">
                    <Globe className="w-6 h-6 text-indigo-600" />
                    <h4 className="font-bold text-lg">AI & Machine Learning</h4>
                  </div>
                  <p>Computer Vision, NLP, Generative AI, Healthcare AI</p>
                  <p className="text-sm text-gray-600 mt-2">Labs: CV, NLP, Data Science Center</p>
                </div>

                <div className="research-card p-5 border rounded-xl bg-gradient-to-br from-red-50 to-pink-50">
                  <div className="flex items-center gap-3 mb-3">
                    <Wifi className="w-6 h-6 text-red-600" />
                    <h4 className="font-bold text-lg">Cybersecurity & IoT</h4>
                  </div>
                  <p>Blockchain, Ethical Hacking, Secure IoT, 5G Security</p>
                  <p className="text-sm text-gray-600 mt-2">Labs: Cyber Lab, IoT Center</p>
                </div>

                <div className="research-card p-5 border rounded-xl bg-gradient-to-br from-teal-50 to-cyan-50">
                  <div className="flex items-center gap-3 mb-3">
                    <Cpu className="w-6 h-6 text-teal-600" />
                    <h4 className="font-bold text-lg">VLSI & HPC</h4>
                  </div>
                  <p>Chip Design, FPGA, GPU Clusters, Quantum Simulation</p>
                  <p className="text-sm text-gray-600 mt-2">Labs: VLSI, HPC Cluster</p>
                </div>
              </div>

              <div className="mt-8 grid-2 gap-6">
                <div className="p-5 bg-yellow-50 rounded-xl border">
                  <h4 className="font-bold flex items-center gap-2 mb-2">
                    <Trophy className="w-5 h-5 text-yellow-600" /> Achievements
                  </h4>
                  <ul className="list-disc pl-5 space-y-1 text-sm">
                    <li>2 Shanti Swarup Bhatnagar awardees</li>
                    <li>10+ IEEE Fellows & ACM Distinguished Members</li>
                    <li>₹50+ Cr in research funding (2020–2025)</li>
                    <li>15 patents filed, 5 granted</li>
                  </ul>
                </div>

                <div className="p-5 bg-emerald-50 rounded-xl border">
                  <h4 className="font-bold flex items-center gap-2 mb-2">
                    <Lightbulb className="w-5 h-5 text-emerald-600" /> Innovation Hub
                  </h4>
                  <p className="text-sm">Incubator supports 20+ student startups. Annual Hackathon with ₹5L prize pool.</p>
                  <a href="#" className="text-emerald-600 font-medium text-sm mt-2 inline-block">Join Incubator →</a>
                </div>
              </div>
            </section>
          </>
        )}
        {/* Facilities */}
        {activeTab === 'facilities' && (
          <section className="section">
            <h3>CSE Facilities</h3>
            <div className="grid-3">
              {facilities.map(({ Icon, name, count, desc }, i) => (
                <div key={i} className="facility-card">
                  <div className="facility-head">
                    <Icon className="icon-blue" />
                    <h4>{name}</h4>
                  </div>
                  <p className="facility-count">{count}</p>
                  <p className="facility-desc">{desc}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Faculty */}
        {activeTab === 'faculty' && (
          <section className="section">
            <h3>Our Distinguished Faculty</h3>
            <p className="text mb-6">22 world-class professors driving innovation in CSE. Click any profile for full details.</p>
            <div className="grid-3">
              {faculty.map((prof, i) => (
                <div key={i} className="faculty-card cursor-pointer" onClick={() => setSelectedProf(prof)}>
                  <div className="faculty-img">
                    {prof.img ? (
                      <img src={prof.img} alt={prof.name} className="prof-img" />
                    ) : (
                      <div className="img-placeholder">
                        {prof.name.split(' ').map(n => n[0]).join('')}
                      </div>
                    )}
                  </div>
                  <div className="faculty-info">
                    <h4>{prof.name}</h4>
                    <p className="designation">{prof.designation}</p>
                    <p className="bio">{prof.bio.substring(0, 120)}...</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

               {/* STUDENTS – PROGRAM + YEAR FILTER */}
        {activeTab === 'students' && (
          <section className="section">
            <h3>Current Students</h3>
            <p className="text mb-6">
              Filter by program and year. Total:{' '}
              {Object.values(studentsByProgramAndYear)
                .flatMap(p => Object.values(p).flat())
                .length}{' '}
              students.
            </p>

            {/* PROGRAM FILTER */}
            <div className="program-filter-container">
  {programs.map(prog => {
    const Icon = prog.icon;
    const total = Object.values(studentsByProgramAndYear[prog.key] || {}).flat().length;

    return (
      <button
        key={prog.key}
        onClick={() => {
          setSelectedProgram(prog.key);
          setSelectedYear('all');
        }}
        className={`program-btn ${selectedProgram === prog.key ? 'active' : ''}`}
      >
        <Icon className="w-5 h-5" />
        <span>{prog.name}</span>
        <span className="program-count">({total})</span>
      </button>
    );
  })}
</div>
            {/* YEAR FILTER */}
           {selectedProgram && yearsByProgram[selectedProgram] && (
  <div className="year-filter-container">
    <button
      onClick={() => setSelectedYear('all')}
      className={`year-btn ${selectedYear === 'all' ? 'active' : ''}`}
    >
      All Years
    </button>

    {yearsByProgram[selectedProgram].map(year => {
      const count = studentsByProgramAndYear[selectedProgram]?.[year.key]?.length || 0;
      return (
        <button
          key={year.key}
          onClick={() => setSelectedYear(year.key)}
          className={`year-btn ${selectedYear === year.key ? 'active' : ''}`}
        >
          {year.label}
          <span className="year-count">({count})</span>
        </button>
      );
    })}
  </div>

            )}

            {/* STUDENT GRID */}
            <div className="grid-4">
              {(() => {
                const list =
                  selectedYear === 'all'
                    ? Object.values(studentsByProgramAndYear[selectedProgram] || {})
                        .flat()
                    : studentsByProgramAndYear[selectedProgram]?.[selectedYear] || [];

                return list.map((student, i) => (
                  <div
                    key={i}
                    className="student-card cursor-pointer"
                    onClick={() => setSelectedStudent(student)}
                  >
                    <div className="student-img">
                      {student.img ? (
                        <img src={student.img} alt={student.name} className="student-photo" />
                      ) : (
                        <div className="img-placeholder">
                          {student.name
                            .split(' ')
                            .map(n => n[0])
                            .join('')}
                        </div>
                      )}
                    </div>
                    <div className="student-info">
                      <h4>{student.name}</h4>
                      <p className="roll-no">Roll: {student.rollNo}</p>
                      <p className="program">{student.program}</p>
                    </div>
                  </div>
                ));
              })()}
            </div>

            {/* EMPTY STATE */}
            {(() => {
              const list =
                selectedYear === 'all'
                  ? Object.values(studentsByProgramAndYear[selectedProgram] || {})
                      .flat()
                  : studentsByProgramAndYear[selectedProgram]?.[selectedYear] || [];
              return list.length === 0 && (
                <p className="text-center text-gray-500 mt-8">
                  No students in this selection.
                </p>
              );
            })()}

            {/* PROGRAMS & PLACEMENTS (kept from original) */}
            <div className="mt-8">
              <h4 className="mb-4">Programs Offered</h4>
              <div className="space-y-4">
                {programs.map((prog, i) => (
                  <div key={i} className="facility-card p-4">
                    <h5>{prog.name}</h5>
                    <p>
                      <strong>Duration:</strong>{' '}
                      {prog.key === 'btech'
                        ? '4 Years'
                        : prog.key === 'ms' || prog.key === 'mtech'
                        ? '2 Years'
                        : '3-5 Years'}{' '}
                      | <strong>Intake:</strong>{' '}
                      {prog.key === 'btech'
                        ? '100 Seats'
                        : prog.key === 'ms'
                        ? '20 Seats'
                        : prog.key === 'mtech'
                        ? '25 Seats'
                        : '15 Seats'}
                    </p>
                    <p>
                      <strong>Eligibility:</strong>{' '}
                      {prog.key === 'btech'
                        ? 'JEE Advanced'
                        : prog.key === 'ms'
                        ? 'GATE/Interview'
                        : prog.key === 'mtech'
                        ? 'GATE'
                        : 'GATE/NET'}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <h4 className="mb-2">Placements & Opportunities</h4>
                <p className="text">
                  96% placement rate | Avg. Package: 32 LPA | Top Recruiters:
                  Microsoft, Google, Amazon
                </p>
              </div>

              <div className="mt-4 p-4 bg-green-50 rounded-lg">
                <h4 className="mb-2">Clubs & Events</h4>
                <p className="text">
                  ACM Student Chapter, CodeChef Club, Annual Hackathon, Tech Fest
                </p>
              </div>
            </div>
          </section>
        )}

        {/* Gallery */}
        {activeTab === 'gallery' && (
          <section className="section">
            <h3>CSE Gallery</h3>
            <div className="gallery-grid">
              {gallery.map((txt, i) => (
                <div key={i} className="gallery-item">
                  <div className="gallery-placeholder">{txt}</div>
                </div>
              ))}
            </div>
          </section>
        )}
                {/* Forms – NEW */}
        {activeTab === 'forms' && (
          <section className="section">
            <h3>Downloadable Forms</h3>
            <p className="text mb-6">
              Access admission, scholarship, and administrative forms in PDF format.
            </p>

            <div className="grid-2 gap-6">
              {formsList.map((form, i) => (
                <a
                  key={i}
                  href={form.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="form-card p-5 border rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 hover:shadow-lg transition-all duration-200 flex items-center gap-4"
                >
                  <div className="form-icon">
                    <FileText className="w-8 h-8 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-lg text-gray-800">{form.title}</h4>
                    <p className="text-sm text-gray-600">{form.desc}</p>
                  </div>
                  <div className="form-download">
                    <ExternalLink className="w-5 h-5 text-blue-600" />
                  </div>
                </a>
              ))}
            </div>

            <div className="mt-8 p-5 bg-amber-50 border border-amber-200 rounded-xl">
              <p className="text-sm font-medium text-amber-800">
                <strong>Note:</strong> All forms are in PDF format. Use Adobe Reader or any PDF viewer to fill and print.
              </p>
            </div>
          </section>
        )}
        {/* Contact */}
        {activeTab === 'contact' && (
          <section className="section">
            <h3>Get in Touch</h3>
            <div className="grid-2">
              <div className="contact-info">
                <div className="contact-row">
                  <MapPin className="icon-blue" />
                  <div>
                    <strong>Address</strong><br />
                    Khandwa Road, Simrol<br />Indore, Madhya Pradesh 453552
                  </div>
                </div>
                <div className="contact-row">
                  <Phone className="icon-blue" />
                  <div>
                    <strong>Phone</strong><br />
                    +91-731-6603224
                  </div>
                </div>
                <div className="contact-row">
                  <Mail className="icon-blue" />
                  <div>
                    <strong>Email</strong><br />
                    hodcse@iiti.ac.in
                  </div>
                </div>
                <div className="contact-row">
                  <Clock className="icon-blue" />
                  <div>
                    <strong>Office Hours</strong><br />
                    Mon - Fri: 9:00 AM - 5:00 PM<br />
                    Sat: 9:00 AM - 1:00 PM
                  </div>
                </div>
              </div>
              <div className="placeholder-img"></div>
            </div>
          </section>
        )}
      </main>

      {/* Faculty Modal */}
      {selectedProf && (
        <div className="modal-overlay" onClick={() => setSelectedProf(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedProf(null)}>
              <X className="icon" />
            </button>
            <div className="modal-header">
              <img src={selectedProf.img} alt={selectedProf.name} className="modal-img" />
              <div>
                <h2>{selectedProf.name}</h2>
                <p className="modal-designation">{selectedProf.designation}</p>
                <div className="modal-contact">
                  <a href={`mailto:${selectedProf.email}`} className="link"><Mail className="icon-sm" /> {selectedProf.email}</a>
                  <a href={selectedProf.scholar} target="_blank" rel="noopener noreferrer" className="link"><ExternalLink className="icon-sm" /> Google Scholar</a>
                </div>
              </div>
            </div>
            <div className="modal-body">
              <Section title="Research Focus" icon={<Globe />}>
                <p>{selectedProf.bio}</p>
              </Section>
              <Section title="Education" icon={<GraduationCap />}>
                {selectedProf.education.map((edu, i) => (
                  <div key={i} className="list-item">
                    <strong>{edu.degree}</strong> — {edu.institution}
                  </div>
                ))}
              </Section>
              <Section title="Experience" icon={<Briefcase />}>
                {selectedProf.experience.map((exp, i) => (
                  <div key={i} className="list-item">
                    <strong>{exp.role}</strong> — {exp.institution}, {exp.duration}
                  </div>
                ))}
              </Section>
              <Section title="Awards" icon={<Award />}>
                {selectedProf.awards.map((award, i) => (
                  <div key={i} className="list-item">
                    <strong>{award.name}</strong> ({award.year})
                  </div>
                ))}
              </Section>
              <Section title="Projects" icon={<Briefcase />}>
                {selectedProf.projects.map((proj, i) => (
                  <div key={i} className="list-item">
                    <strong>{proj.title}</strong> — {proj.funding}, {proj.role}
                  </div>
                ))}
              </Section>
              <Section title="Students" icon={<Users />}>
                <p>Current PhD: {selectedProf.currentStudents.phd} | Graduated PhD: {selectedProf.graduatedStudents.phd}</p>
              </Section>
              <Section title="Publications" icon={<FileText />}>
                {selectedProf.publications.map((pub, i) => (
                  <div key={i} className="list-item text-sm">
                    <strong>{pub.title}</strong> — <em>{pub.journal}, {pub.year}</em>
                  </div>
                ))}
              </Section>
              <Section title="Teaching" icon={<GraduationCap />}>
                {selectedProf.teaching.map((teach, i) => (
                  <div key={i} className="list-item">
                    <strong>{teach.code}</strong>: {teach.name}
                  </div>
                ))}
              </Section>
            </div>
          </div>
        </div>
      )}

      {/* Student Modal */}
      {selectedStudent && (
        <div className="modal-overlay" onClick={() => setSelectedStudent(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedStudent(null)}>
              <X className="icon" />
            </button>
            <div className="modal-header">
              <img src={selectedStudent.img || '/students/default.jpg'} alt={selectedStudent.name} className="modal-img" />
              <div>
                <h2>{selectedStudent.name}</h2>
                <p className="modal-designation">Roll No: {selectedStudent.rollNo} | {selectedStudent.program}</p>
                <div className="modal-contact">
                  <a href={`mailto:${selectedStudent.email}`} className="link"><Mail className="icon-sm" /> {selectedStudent.email}</a>
                </div>
              </div>
            </div>
            <div className="modal-body">
              <Section title="About" icon={<Users />}>
                <p>{selectedStudent.bio}</p>
              </Section>
              <Section title="Interests" icon={<Globe />}>
                <p>{selectedStudent.interests}</p>
              </Section>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="campus-footer">
        <div className="footer-inner">
          <p><strong>IIT Indore CSE Department</strong></p>
          <p>© 2025 Indian Institute of Technology Indore. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

function Section({ title, icon, children }) {
  return (
    <div className="modal-section">
      <h3>{icon} {title}</h3>
      <div className="modal-section-content">
        {children}
      </div>
    </div>
  );
}