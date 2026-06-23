// ─── COLLEGE DATA ───
const COLLEGES = [
  { id:1,  name:"Indian Institute of Technology, Bombay",    short:"IIT Bombay",      location:"Mumbai",               state:"Mumbai",     stream:"Engineering", rank:1,  rating:4.9, fees:250000,  placementPct:95,  avgPackage:22, topRecruiter:"Google, Microsoft",       type:"Government", established:1958, courses:["B.Tech","M.Tech","PhD","MBA"],         nirf:1 },
  { id:2,  name:"Indian Institute of Technology, Delhi",     short:"IIT Delhi",       location:"Delhi",                state:"Delhi",      stream:"Engineering", rank:2,  rating:4.8, fees:230000,  placementPct:94,  avgPackage:21, topRecruiter:"Amazon, Goldman Sachs",    type:"Government", established:1961, courses:["B.Tech","M.Tech","PhD"],              nirf:2 },
  { id:3,  name:"Indian Institute of Technology, Madras",    short:"IIT Madras",      location:"Chennai",              state:"Chennai",    stream:"Engineering", rank:3,  rating:4.8, fees:220000,  placementPct:93,  avgPackage:20, topRecruiter:"Intel, Qualcomm",          type:"Government", established:1959, courses:["B.Tech","M.Tech","MBA","PhD"],         nirf:3 },
  { id:4,  name:"All India Institute of Medical Sciences",   short:"AIIMS Delhi",     location:"Delhi",                state:"Delhi",      stream:"Medical",     rank:4,  rating:4.9, fees:100000,  placementPct:99,  avgPackage:12, topRecruiter:"Apollo, Fortis",           type:"Government", established:1956, courses:["MBBS","MD","MS","PhD"],               nirf:1 },
  { id:5,  name:"Indian Institute of Management, Ahmedabad", short:"IIM Ahmedabad",  location:"Ahmedabad",            state:"Ahmedabad",  stream:"Management",  rank:5,  rating:4.9, fees:2400000, placementPct:100, avgPackage:35, topRecruiter:"McKinsey, BCG, Bain",      type:"Government", established:1961, courses:["MBA","PGDM","PhD"],                   nirf:1 },
  { id:6,  name:"National Law School of India University",   short:"NLSIU Bangalore", location:"Bangalore",            state:"Bangalore",  stream:"Law",         rank:6,  rating:4.7, fees:370000,  placementPct:92,  avgPackage:18, topRecruiter:"Cyril Amarchand, AZB",     type:"Government", established:1987, courses:["BA LLB","LLM","PhD"],                 nirf:1 },
  { id:7,  name:"Indian Institute of Technology, Kanpur",    short:"IIT Kanpur",      location:"Kanpur",               state:"Kanpur",     stream:"Engineering", rank:7,  rating:4.7, fees:230000,  placementPct:91,  avgPackage:19, topRecruiter:"Adobe, Samsung",           type:"Government", established:1959, courses:["B.Tech","M.Tech","PhD"],              nirf:4 },
  { id:8,  name:"Jawaharlal Nehru University",               short:"JNU Delhi",       location:"Delhi",                state:"Delhi",      stream:"Arts",        rank:8,  rating:4.6, fees:15000,   placementPct:78,  avgPackage:8,  topRecruiter:"UPSC, NGOs",               type:"Government", established:1969, courses:["BA","MA","MPhil","PhD"],              nirf:2 },
  { id:9,  name:"Indian Institute of Management, Bangalore", short:"IIM Bangalore",  location:"Bangalore",            state:"Bangalore",  stream:"Management",  rank:9,  rating:4.8, fees:2300000, placementPct:100, avgPackage:33, topRecruiter:"Consulting firms, Banks",  type:"Government", established:1973, courses:["MBA","PGDM","PhD"],                   nirf:2 },
  { id:10, name:"BITS Pilani",                               short:"BITS Pilani",     location:"Pilani, Rajasthan",    state:"Pilani",     stream:"Engineering", rank:10, rating:4.6, fees:520000,  placementPct:88,  avgPackage:16, topRecruiter:"Flipkart, Ola",            type:"Private",    established:1964, courses:["B.Tech","M.Tech","MBA","PhD"],         nirf:16 },
  { id:11, name:"Manipal Academy of Higher Education",       short:"Manipal University",location:"Manipal, Karnataka", state:"Bangalore",  stream:"Medical",     rank:11, rating:4.2, fees:850000,  placementPct:82,  avgPackage:8,  topRecruiter:"Hospitals, MNCs",          type:"Private",    established:1953, courses:["MBBS","BDS","B.Tech","MBA"],          nirf:6 },
  { id:12, name:"Vellore Institute of Technology",           short:"VIT Vellore",     location:"Vellore, Tamil Nadu",  state:"Chennai",    stream:"Engineering", rank:12, rating:4.1, fees:195000,  placementPct:80,  avgPackage:7,  topRecruiter:"TCS, Infosys, Wipro",      type:"Private",    established:1984, courses:["B.Tech","M.Tech","MBA","PhD"],         nirf:8 },
  { id:13, name:"XLRI – Xavier School of Management",        short:"XLRI Jamshedpur", location:"Jamshedpur",           state:"Jamshedpur", stream:"Management",  rank:13, rating:4.6, fees:2000000, placementPct:99,  avgPackage:30, topRecruiter:"P&G, HUL, HSBC",          type:"Private",    established:1949, courses:["PGDM-HR","PGDM-Business"],            nirf:9 },
  { id:14, name:"Delhi University — St. Stephen's College",  short:"St. Stephen's",   location:"Delhi",                state:"Delhi",      stream:"Arts",        rank:14, rating:4.4, fees:25000,   placementPct:72,  avgPackage:6,  topRecruiter:"Media, Civil Services",    type:"Government", established:1881, courses:["BA","BSc","MA"],                      nirf:5 },
  { id:15, name:"SRM Institute of Science and Technology",   short:"SRM University",  location:"Chennai",              state:"Chennai",    stream:"Engineering", rank:15, rating:3.9, fees:220000,  placementPct:75,  avgPackage:6,  topRecruiter:"Cognizant, HCL",           type:"Private",    established:1985, courses:["B.Tech","M.Tech","MBA"],              nirf:20 },
  { id:16, name:"Amity University",                          short:"Amity Noida",     location:"Noida, UP",            state:"Delhi",      stream:"Management",  rank:16, rating:3.7, fees:400000,  placementPct:70,  avgPackage:5,  topRecruiter:"Various MNCs",             type:"Private",    established:2005, courses:["BBA","MBA","B.Tech","LLB"],           nirf:35 },
  { id:17, name:"National Institute of Technology, Trichy",  short:"NIT Trichy",      location:"Tiruchirappalli, TN",  state:"Chennai",    stream:"Engineering", rank:17, rating:4.4, fees:180000,  placementPct:87,  avgPackage:14, topRecruiter:"L&T, Tata Steel",          type:"Government", established:1964, courses:["B.Tech","M.Tech","PhD"],              nirf:9 },
  { id:18, name:"Indian Institute of Technology, Kharagpur", short:"IIT Kharagpur",   location:"Kharagpur, West Bengal",state:"Kolkata",   stream:"Engineering", rank:18, rating:4.7, fees:240000,  placementPct:92,  avgPackage:20, topRecruiter:"Goldman Sachs, JP Morgan", type:"Government", established:1951, courses:["B.Tech","M.Tech","MBA","PhD"],         nirf:5 },
  { id:19, name:"Hyderabad Central University",              short:"HCU Hyderabad",   location:"Hyderabad",            state:"Hyderabad",  stream:"Arts",        rank:19, rating:4.2, fees:20000,   placementPct:65,  avgPackage:5,  topRecruiter:"Research orgs, Government",type:"Government", established:1974, courses:["MA","MSc","MPhil","PhD"],             nirf:12 },
  { id:20, name:"Symbiosis International University",        short:"Symbiosis Pune",  location:"Pune",                 state:"Pune",       stream:"Management",  rank:20, rating:4.0, fees:750000,  placementPct:82,  avgPackage:9,  topRecruiter:"Deloitte, Accenture",      type:"Private",    established:2002, courses:["MBA","BBA","LLB","BA"],               nirf:28 },
];

// ─── PREDICTOR DATA ───
const PREDICTOR_DATA = {
  "JEE Main": [
    { id:10, threshold:50000  }, { id:12, threshold:100000 }, { id:17, threshold:40000  },
    { id:15, threshold:150000 }, { id:16, threshold:250000 }, { id:7,  threshold:5000   },
    { id:2,  threshold:1000   }, { id:3,  threshold:1200   }, { id:18, threshold:8000   },
  ],
  "JEE Advanced": [
    { id:1,  threshold:500  }, { id:2,  threshold:600  }, { id:3,  threshold:700  },
    { id:7,  threshold:1500 }, { id:18, threshold:2000 },
  ],
  "NEET": [
    { id:4,  threshold:50    }, { id:11, threshold:10000 }, { id:15, threshold:30000 },
  ],
  "CAT": [
    { id:5,  threshold:99 }, { id:9,  threshold:98 }, { id:13, threshold:95 },
    { id:20, threshold:80 }, { id:16, threshold:60 },
  ],
  "CLAT": [
    { id:6, threshold:500 },
  ],
  "GATE": [
    { id:1,  threshold:100 }, { id:2,  threshold:150 },
    { id:3,  threshold:120 }, { id:17, threshold:300 },
  ],
};
