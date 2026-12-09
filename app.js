(() => {
"use strict";
const routes = [
"home","jobs","internships","hackathons","companies",
"about","contact","login","register","apply",
"jobseeker-dashboard","company-dashboard","admin-dashboard",
"marketing","finance","design"
];
const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const safeRead = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
const save = (key, value) => localStorage.setItem(key, JSON.stringify(value));
const esc = (v="") => String(v).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const defaultJobs = [{"title":"Frontend Developer","company":"Google","location":"Bangalore","type":"Full Time","salary":"₹8-12 LPA","category":"Technology","description":"We are looking for a motivated Frontend Developer to join Google. Work on real projects, collaborate with a professional team and build practical skills."},{"title":"Backend Developer","company":"Microsoft","location":"Hyderabad","type":"Full Time","salary":"₹10-15 LPA","category":"Technology","description":"We are looking for a motivated Backend Developer to join Microsoft. Work on real projects, collaborate with a professional team and build practical skills."},{"title":"Web Development Intern","company":"Tech Solutions","location":"Remote","type":"Internship","salary":"₹15K/month","category":"Technology","description":"We are looking for a motivated Web Development Intern to join Tech Solutions. Work on real projects, collaborate with a professional team and build practical skills."},{"title":"UI/UX Designer","company":"Adobe","location":"Delhi","type":"Full Time","salary":"₹6-10 LPA","category":"Design","description":"We are looking for a motivated UI/UX Designer to join Adobe. Work on real projects, collaborate with a professional team and build practical skills."},{"title":"Data Analyst","company":"Deloitte","location":"Mumbai","type":"Full Time","salary":"₹7-11 LPA","category":"Technology","description":"We are looking for a motivated Data Analyst to join Deloitte. Work on real projects, collaborate with a professional team and build practical skills."},{"title":"Python Developer","company":"Wipro","location":"Pune","type":"Full Time","salary":"₹6-10 LPA","category":"Technology","description":"We are looking for a motivated Python Developer to join Wipro. Work on real projects, collaborate with a professional team and build practical skills."},{"title":"Cloud Engineer","company":"Amazon","location":"Bangalore","type":"Full Time","salary":"₹9-16 LPA","category":"Technology","description":"We are looking for a motivated Cloud Engineer to join Amazon. Work on real projects, collaborate with a professional team and build practical skills."},{"title":"Software Engineer","company":"IBM","location":"Hyderabad","type":"Full Time","salary":"₹8-14 LPA","category":"Technology","description":"We are looking for a motivated Software Engineer to join IBM. Work on real projects, collaborate with a professional team and build practical skills."},{"title":"Java Developer","company":"TCS","location":"Noida","type":"Full Time","salary":"₹5-9 LPA","category":"Technology","description":"We are looking for a motivated Java Developer to join TCS. Work on real projects, collaborate with a professional team and build practical skills."},{"title":"Product Analyst","company":"Flipkart","location":"Bangalore","type":"Full Time","salary":"₹7-12 LPA","category":"Technology","description":"We are looking for a motivated Product Analyst to join Flipkart. Work on real projects, collaborate with a professional team and build practical skills."},{"title":"Cybersecurity Analyst","company":"Accenture","location":"Gurugram","type":"Full Time","salary":"₹7-13 LPA","category":"Technology","description":"We are looking for a motivated Cybersecurity Analyst to join Accenture. Work on real projects, collaborate with a professional team and build practical skills."},{"title":"Mobile App Developer","company":"Razorpay","location":"Bangalore","type":"Full Time","salary":"₹8-14 LPA","category":"Technology","description":"We are looking for a motivated Mobile App Developer to join Razorpay. Work on real projects, collaborate with a professional team and build practical skills."},{"title":"QA Engineer","company":"Zoho","location":"Chennai","type":"Full Time","salary":"₹5-9 LPA","category":"Technology","description":"We are looking for a motivated QA Engineer to join Zoho. Work on real projects, collaborate with a professional team and build practical skills."},{"title":"Data Scientist","company":"Swiggy","location":"Bangalore","type":"Full Time","salary":"₹10-18 LPA","category":"Technology","description":"We are looking for a motivated Data Scientist to join Swiggy. Work on real projects, collaborate with a professional team and build practical skills."},{"title":"Network Engineer","company":"Tech Mahindra","location":"Noida","type":"Full Time","salary":"₹5-8 LPA","category":"Technology","description":"We are looking for a motivated Network Engineer to join Tech Mahindra. Work on real projects, collaborate with a professional team and build practical skills."},{"title":"Digital Marketing Executive","company":"Google","location":"Bangalore","type":"Full Time","salary":"₹4-7 LPA","category":"Marketing","description":"Google is hiring a Digital Marketing Executive. Join the team and work on practical projects while developing professional skills."},{"title":"SEO Specialist","company":"Microsoft","location":"Hyderabad","type":"Full Time","salary":"₹5-9 LPA","category":"Marketing","description":"Microsoft is hiring a SEO Specialist. Join the team and work on practical projects while developing professional skills."},{"title":"Content Marketing Executive","company":"Amazon","location":"Delhi","type":"Internship","salary":"₹6-10 LPA","category":"Marketing","description":"Amazon is hiring a Content Marketing Executive. Join the team and work on practical projects while developing professional skills."},{"title":"Social Media Manager","company":"TCS","location":"Mumbai","type":"Full Time","salary":"₹7-12 LPA","category":"Marketing","description":"TCS is hiring a Social Media Manager. Join the team and work on practical projects while developing professional skills."},{"title":"Performance Marketing Analyst","company":"Infosys","location":"Pune","type":"Full Time","salary":"₹8-14 LPA","category":"Marketing","description":"Infosys is hiring a Performance Marketing Analyst. Join the team and work on practical projects while developing professional skills."},{"title":"Brand Manager","company":"Wipro","location":"Noida","type":"Full Time","salary":"₹10-16 LPA","category":"Marketing","description":"Wipro is hiring a Brand Manager. Join the team and work on practical projects while developing professional skills."},{"title":"Marketing Analyst","company":"Accenture","location":"Gurugram","type":"Full Time","salary":"₹4-7 LPA","category":"Marketing","description":"Accenture is hiring a Marketing Analyst. Join the team and work on practical projects while developing professional skills."},{"title":"Growth Marketing Associate","company":"Deloitte","location":"Chennai","type":"Full Time","salary":"₹5-9 LPA","category":"Marketing","description":"Deloitte is hiring a Growth Marketing Associate. Join the team and work on practical projects while developing professional skills."},{"title":"Email Marketing Specialist","company":"IBM","location":"Remote","type":"Full Time","salary":"₹6-10 LPA","category":"Marketing","description":"IBM is hiring a Email Marketing Specialist. Join the team and work on practical projects while developing professional skills."},{"title":"Content Strategist","company":"Adobe","location":"Kolkata","type":"Full Time","salary":"₹7-12 LPA","category":"Marketing","description":"Adobe is hiring a Content Strategist. Join the team and work on practical projects while developing professional skills."},{"title":"Marketing Intern","company":"Flipkart","location":"Bangalore","type":"Full Time","salary":"₹8-14 LPA","category":"Marketing","description":"Flipkart is hiring a Marketing Intern. Join the team and work on practical projects while developing professional skills."},{"title":"Product Marketing Associate","company":"Razorpay","location":"Hyderabad","type":"Full Time","salary":"₹10-16 LPA","category":"Marketing","description":"Razorpay is hiring a Product Marketing Associate. Join the team and work on practical projects while developing professional skills."},{"title":"Influencer Marketing Executive","company":"Zoho","location":"Delhi","type":"Full Time","salary":"₹4-7 LPA","category":"Marketing","description":"Zoho is hiring a Influencer Marketing Executive. Join the team and work on practical projects while developing professional skills."},{"title":"PR Executive","company":"Swiggy","location":"Mumbai","type":"Full Time","salary":"₹5-9 LPA","category":"Marketing","description":"Swiggy is hiring a PR Executive. Join the team and work on practical projects while developing professional skills."},{"title":"Market Research Analyst","company":"Tech Mahindra","location":"Pune","type":"Full Time","salary":"₹6-10 LPA","category":"Marketing","description":"Tech Mahindra is hiring a Market Research Analyst. Join the team and work on practical projects while developing professional skills."},{"title":"CRM Marketing Specialist","company":"Google","location":"Noida","type":"Full Time","salary":"₹7-12 LPA","category":"Marketing","description":"Google is hiring a CRM Marketing Specialist. Join the team and work on practical projects while developing professional skills."},{"title":"Campaign Manager","company":"Microsoft","location":"Gurugram","type":"Full Time","salary":"₹8-14 LPA","category":"Marketing","description":"Microsoft is hiring a Campaign Manager. Join the team and work on practical projects while developing professional skills."},{"title":"Community Manager","company":"Amazon","location":"Chennai","type":"Full Time","salary":"₹10-16 LPA","category":"Marketing","description":"Amazon is hiring a Community Manager. Join the team and work on practical projects while developing professional skills."},{"title":"Copywriter","company":"TCS","location":"Remote","type":"Full Time","salary":"₹4-7 LPA","category":"Marketing","description":"TCS is hiring a Copywriter. Join the team and work on practical projects while developing professional skills."},{"title":"Advertising Executive","company":"Infosys","location":"Kolkata","type":"Full Time","salary":"₹5-9 LPA","category":"Marketing","description":"Infosys is hiring a Advertising Executive. Join the team and work on practical projects while developing professional skills."},{"title":"Business Development Executive","company":"Wipro","location":"Bangalore","type":"Full Time","salary":"₹6-10 LPA","category":"Marketing","description":"Wipro is hiring a Business Development Executive. Join the team and work on practical projects while developing professional skills."},{"title":"Growth Analyst","company":"Accenture","location":"Hyderabad","type":"Full Time","salary":"₹7-12 LPA","category":"Marketing","description":"Accenture is hiring a Growth Analyst. Join the team and work on practical projects while developing professional skills."},{"title":"Marketing Operations Specialist","company":"Deloitte","location":"Delhi","type":"Full Time","salary":"₹8-14 LPA","category":"Marketing","description":"Deloitte is hiring a Marketing Operations Specialist. Join the team and work on practical projects while developing professional skills."},{"title":"SEM Specialist","company":"IBM","location":"Mumbai","type":"Full Time","salary":"₹10-16 LPA","category":"Marketing","description":"IBM is hiring a SEM Specialist. Join the team and work on practical projects while developing professional skills."},{"title":"Affiliate Marketing Executive","company":"Adobe","location":"Pune","type":"Full Time","salary":"₹4-7 LPA","category":"Marketing","description":"Adobe is hiring a Affiliate Marketing Executive. Join the team and work on practical projects while developing professional skills."},{"title":"Brand Strategist","company":"Flipkart","location":"Noida","type":"Full Time","salary":"₹5-9 LPA","category":"Marketing","description":"Flipkart is hiring a Brand Strategist. Join the team and work on practical projects while developing professional skills."},{"title":"Demand Generation Specialist","company":"Razorpay","location":"Gurugram","type":"Full Time","salary":"₹6-10 LPA","category":"Marketing","description":"Razorpay is hiring a Demand Generation Specialist. Join the team and work on practical projects while developing professional skills."},{"title":"Marketing Coordinator","company":"Zoho","location":"Chennai","type":"Full Time","salary":"₹7-12 LPA","category":"Marketing","description":"Zoho is hiring a Marketing Coordinator. Join the team and work on practical projects while developing professional skills."},{"title":"Digital Campaign Manager","company":"Swiggy","location":"Remote","type":"Full Time","salary":"₹8-14 LPA","category":"Marketing","description":"Swiggy is hiring a Digital Campaign Manager. Join the team and work on practical projects while developing professional skills."},{"title":"E-commerce Marketing Executive","company":"Tech Mahindra","location":"Kolkata","type":"Internship","salary":"₹10-16 LPA","category":"Marketing","description":"Tech Mahindra is hiring a E-commerce Marketing Executive. Join the team and work on practical projects while developing professional skills."},{"title":"Financial Analyst","company":"Google","location":"Bangalore","type":"Full Time","salary":"₹4-7 LPA","category":"Finance","description":"Google is hiring a Financial Analyst. Join the team and work on practical projects while developing professional skills."},{"title":"Investment Analyst","company":"Microsoft","location":"Hyderabad","type":"Full Time","salary":"₹5-9 LPA","category":"Finance","description":"Microsoft is hiring a Investment Analyst. Join the team and work on practical projects while developing professional skills."},{"title":"Credit Analyst","company":"Amazon","location":"Delhi","type":"Internship","salary":"₹6-10 LPA","category":"Finance","description":"Amazon is hiring a Credit Analyst. Join the team and work on practical projects while developing professional skills."},{"title":"Risk Analyst","company":"TCS","location":"Mumbai","type":"Full Time","salary":"₹7-12 LPA","category":"Finance","description":"TCS is hiring a Risk Analyst. Join the team and work on practical projects while developing professional skills."},{"title":"Tax Associate","company":"Infosys","location":"Pune","type":"Full Time","salary":"₹8-14 LPA","category":"Finance","description":"Infosys is hiring a Tax Associate. Join the team and work on practical projects while developing professional skills."},{"title":"Audit Associate","company":"Wipro","location":"Noida","type":"Full Time","salary":"₹10-16 LPA","category":"Finance","description":"Wipro is hiring a Audit Associate. Join the team and work on practical projects while developing professional skills."},{"title":"Equity Research Analyst","company":"Accenture","location":"Gurugram","type":"Full Time","salary":"₹4-7 LPA","category":"Finance","description":"Accenture is hiring a Equity Research Analyst. Join the team and work on practical projects while developing professional skills."},{"title":"Business Analyst","company":"Deloitte","location":"Chennai","type":"Full Time","salary":"₹5-9 LPA","category":"Finance","description":"Deloitte is hiring a Business Analyst. Join the team and work on practical projects while developing professional skills."},{"title":"Finance Executive","company":"IBM","location":"Remote","type":"Full Time","salary":"₹6-10 LPA","category":"Finance","description":"IBM is hiring a Finance Executive. Join the team and work on practical projects while developing professional skills."},{"title":"Accounts Executive","company":"Adobe","location":"Kolkata","type":"Full Time","salary":"₹7-12 LPA","category":"Finance","description":"Adobe is hiring a Accounts Executive. Join the team and work on practical projects while developing professional skills."},{"title":"Financial Planner","company":"Flipkart","location":"Bangalore","type":"Full Time","salary":"₹8-14 LPA","category":"Finance","description":"Flipkart is hiring a Financial Planner. Join the team and work on practical projects while developing professional skills."},{"title":"Treasury Analyst","company":"Razorpay","location":"Hyderabad","type":"Full Time","salary":"₹10-16 LPA","category":"Finance","description":"Razorpay is hiring a Treasury Analyst. Join the team and work on practical projects while developing professional skills."},{"title":"Portfolio Analyst","company":"Zoho","location":"Delhi","type":"Full Time","salary":"₹4-7 LPA","category":"Finance","description":"Zoho is hiring a Portfolio Analyst. Join the team and work on practical projects while developing professional skills."},{"title":"Banking Associate","company":"Swiggy","location":"Mumbai","type":"Full Time","salary":"₹5-9 LPA","category":"Finance","description":"Swiggy is hiring a Banking Associate. Join the team and work on practical projects while developing professional skills."},{"title":"Loan Officer","company":"Tech Mahindra","location":"Pune","type":"Full Time","salary":"₹6-10 LPA","category":"Finance","description":"Tech Mahindra is hiring a Loan Officer. Join the team and work on practical projects while developing professional skills."},{"title":"Compliance Analyst","company":"Google","location":"Noida","type":"Full Time","salary":"₹7-12 LPA","category":"Finance","description":"Google is hiring a Compliance Analyst. Join the team and work on practical projects while developing professional skills."},{"title":"Corporate Finance Analyst","company":"Microsoft","location":"Gurugram","type":"Full Time","salary":"₹8-14 LPA","category":"Finance","description":"Microsoft is hiring a Corporate Finance Analyst. Join the team and work on practical projects while developing professional skills."},{"title":"Revenue Analyst","company":"Amazon","location":"Chennai","type":"Full Time","salary":"₹10-16 LPA","category":"Finance","description":"Amazon is hiring a Revenue Analyst. Join the team and work on practical projects while developing professional skills."},{"title":"FP&A Analyst","company":"TCS","location":"Remote","type":"Full Time","salary":"₹4-7 LPA","category":"Finance","description":"TCS is hiring a FP&A Analyst. Join the team and work on practical projects while developing professional skills."},{"title":"Cost Accountant","company":"Infosys","location":"Kolkata","type":"Full Time","salary":"₹5-9 LPA","category":"Finance","description":"Infosys is hiring a Cost Accountant. Join the team and work on practical projects while developing professional skills."},{"title":"Accounts Payable Specialist","company":"Wipro","location":"Bangalore","type":"Full Time","salary":"₹6-10 LPA","category":"Finance","description":"Wipro is hiring a Accounts Payable Specialist. Join the team and work on practical projects while developing professional skills."},{"title":"Accounts Receivable Specialist","company":"Accenture","location":"Hyderabad","type":"Full Time","salary":"₹7-12 LPA","category":"Finance","description":"Accenture is hiring a Accounts Receivable Specialist. Join the team and work on practical projects while developing professional skills."},{"title":"Payroll Analyst","company":"Deloitte","location":"Delhi","type":"Full Time","salary":"₹8-14 LPA","category":"Finance","description":"Deloitte is hiring a Payroll Analyst. Join the team and work on practical projects while developing professional skills."},{"title":"Wealth Management Associate","company":"IBM","location":"Mumbai","type":"Full Time","salary":"₹10-16 LPA","category":"Finance","description":"IBM is hiring a Wealth Management Associate. Join the team and work on practical projects while developing professional skills."},{"title":"Insurance Analyst","company":"Adobe","location":"Pune","type":"Full Time","salary":"₹4-7 LPA","category":"Finance","description":"Adobe is hiring a Insurance Analyst. Join the team and work on practical projects while developing professional skills."},{"title":"Fintech Product Analyst","company":"Flipkart","location":"Noida","type":"Full Time","salary":"₹5-9 LPA","category":"Finance","description":"Flipkart is hiring a Fintech Product Analyst. Join the team and work on practical projects while developing professional skills."},{"title":"Financial Data Analyst","company":"Razorpay","location":"Gurugram","type":"Full Time","salary":"₹6-10 LPA","category":"Finance","description":"Razorpay is hiring a Financial Data Analyst. Join the team and work on practical projects while developing professional skills."},{"title":"Credit Risk Associate","company":"Zoho","location":"Chennai","type":"Full Time","salary":"₹7-12 LPA","category":"Finance","description":"Zoho is hiring a Credit Risk Associate. Join the team and work on practical projects while developing professional skills."},{"title":"Internal Auditor","company":"Swiggy","location":"Remote","type":"Full Time","salary":"₹8-14 LPA","category":"Finance","description":"Swiggy is hiring a Internal Auditor. Join the team and work on practical projects while developing professional skills."},{"title":"Finance Intern","company":"Tech Mahindra","location":"Kolkata","type":"Internship","salary":"₹10-16 LPA","category":"Finance","description":"Tech Mahindra is hiring a Finance Intern. Join the team and work on practical projects while developing professional skills."},{"title":"UI/UX Designer","company":"Google","location":"Bangalore","type":"Full Time","salary":"₹4-7 LPA","category":"Design","description":"Google is hiring a UI/UX Designer. Join the team and work on practical projects while developing professional skills."},{"title":"Product Designer","company":"Microsoft","location":"Hyderabad","type":"Full Time","salary":"₹5-9 LPA","category":"Design","description":"Microsoft is hiring a Product Designer. Join the team and work on practical projects while developing professional skills."},{"title":"Graphic Designer","company":"Amazon","location":"Delhi","type":"Internship","salary":"₹6-10 LPA","category":"Design","description":"Amazon is hiring a Graphic Designer. Join the team and work on practical projects while developing professional skills."},{"title":"Visual Designer","company":"TCS","location":"Mumbai","type":"Full Time","salary":"₹7-12 LPA","category":"Design","description":"TCS is hiring a Visual Designer. Join the team and work on practical projects while developing professional skills."},{"title":"Web Designer","company":"Infosys","location":"Pune","type":"Full Time","salary":"₹8-14 LPA","category":"Design","description":"Infosys is hiring a Web Designer. Join the team and work on practical projects while developing professional skills."},{"title":"UX Researcher","company":"Wipro","location":"Noida","type":"Full Time","salary":"₹10-16 LPA","category":"Design","description":"Wipro is hiring a UX Researcher. Join the team and work on practical projects while developing professional skills."},{"title":"Interaction Designer","company":"Accenture","location":"Gurugram","type":"Full Time","salary":"₹4-7 LPA","category":"Design","description":"Accenture is hiring a Interaction Designer. Join the team and work on practical projects while developing professional skills."},{"title":"Brand Designer","company":"Deloitte","location":"Chennai","type":"Full Time","salary":"₹5-9 LPA","category":"Design","description":"Deloitte is hiring a Brand Designer. Join the team and work on practical projects while developing professional skills."},{"title":"Motion Designer","company":"IBM","location":"Remote","type":"Full Time","salary":"₹6-10 LPA","category":"Design","description":"IBM is hiring a Motion Designer. Join the team and work on practical projects while developing professional skills."},{"title":"3D Designer","company":"Adobe","location":"Kolkata","type":"Full Time","salary":"₹7-12 LPA","category":"Design","description":"Adobe is hiring a 3D Designer. Join the team and work on practical projects while developing professional skills."},{"title":"Illustrator","company":"Flipkart","location":"Bangalore","type":"Full Time","salary":"₹8-14 LPA","category":"Design","description":"Flipkart is hiring a Illustrator. Join the team and work on practical projects while developing professional skills."},{"title":"Creative Designer","company":"Razorpay","location":"Hyderabad","type":"Full Time","salary":"₹10-16 LPA","category":"Design","description":"Razorpay is hiring a Creative Designer. Join the team and work on practical projects while developing professional skills."},{"title":"Design Intern","company":"Zoho","location":"Delhi","type":"Full Time","salary":"₹4-7 LPA","category":"Design","description":"Zoho is hiring a Design Intern. Join the team and work on practical projects while developing professional skills."},{"title":"Design Systems Designer","company":"Swiggy","location":"Mumbai","type":"Full Time","salary":"₹5-9 LPA","category":"Design","description":"Swiggy is hiring a Design Systems Designer. Join the team and work on practical projects while developing professional skills."},{"title":"Mobile UI Designer","company":"Tech Mahindra","location":"Pune","type":"Full Time","salary":"₹6-10 LPA","category":"Design","description":"Tech Mahindra is hiring a Mobile UI Designer. Join the team and work on practical projects while developing professional skills."},{"title":"Visual UI Designer","company":"Google","location":"Noida","type":"Full Time","salary":"₹7-12 LPA","category":"Design","description":"Google is hiring a Visual UI Designer. Join the team and work on practical projects while developing professional skills."},{"title":"Communication Designer","company":"Microsoft","location":"Gurugram","type":"Full Time","salary":"₹8-14 LPA","category":"Design","description":"Microsoft is hiring a Communication Designer. Join the team and work on practical projects while developing professional skills."},{"title":"Packaging Designer","company":"Amazon","location":"Chennai","type":"Full Time","salary":"₹10-16 LPA","category":"Design","description":"Amazon is hiring a Packaging Designer. Join the team and work on practical projects while developing professional skills."},{"title":"Presentation Designer","company":"TCS","location":"Remote","type":"Full Time","salary":"₹4-7 LPA","category":"Design","description":"TCS is hiring a Presentation Designer. Join the team and work on practical projects while developing professional skills."},{"title":"Figma Designer","company":"Infosys","location":"Kolkata","type":"Full Time","salary":"₹5-9 LPA","category":"Design","description":"Infosys is hiring a Figma Designer. Join the team and work on practical projects while developing professional skills."},{"title":"UX Writer","company":"Wipro","location":"Bangalore","type":"Full Time","salary":"₹6-10 LPA","category":"Design","description":"Wipro is hiring a UX Writer. Join the team and work on practical projects while developing professional skills."},{"title":"Service Designer","company":"Accenture","location":"Hyderabad","type":"Full Time","salary":"₹7-12 LPA","category":"Design","description":"Accenture is hiring a Service Designer. Join the team and work on practical projects while developing professional skills."},{"title":"Experience Designer","company":"Deloitte","location":"Delhi","type":"Full Time","salary":"₹8-14 LPA","category":"Design","description":"Deloitte is hiring a Experience Designer. Join the team and work on practical projects while developing professional skills."},{"title":"Art Director","company":"IBM","location":"Mumbai","type":"Full Time","salary":"₹10-16 LPA","category":"Design","description":"IBM is hiring a Art Director. Join the team and work on practical projects while developing professional skills."},{"title":"Design Lead","company":"Adobe","location":"Pune","type":"Full Time","salary":"₹4-7 LPA","category":"Design","description":"Adobe is hiring a Design Lead. Join the team and work on practical projects while developing professional skills."},{"title":"Creative Director","company":"Flipkart","location":"Noida","type":"Full Time","salary":"₹5-9 LPA","category":"Design","description":"Flipkart is hiring a Creative Director. Join the team and work on practical projects while developing professional skills."},{"title":"Game UI Designer","company":"Razorpay","location":"Gurugram","type":"Full Time","salary":"₹6-10 LPA","category":"Design","description":"Razorpay is hiring a Game UI Designer. Join the team and work on practical projects while developing professional skills."},{"title":"Design Researcher","company":"Zoho","location":"Chennai","type":"Full Time","salary":"₹7-12 LPA","category":"Design","description":"Zoho is hiring a Design Researcher. Join the team and work on practical projects while developing professional skills."},{"title":"Junior Product Designer","company":"Swiggy","location":"Remote","type":"Full Time","salary":"₹8-14 LPA","category":"Design","description":"Swiggy is hiring a Junior Product Designer. Join the team and work on practical projects while developing professional skills."},{"title":"Content Designer","company":"Tech Mahindra","location":"Kolkata","type":"Internship","salary":"₹10-16 LPA","category":"Design","description":"Tech Mahindra is hiring a Content Designer. Join the team and work on practical projects while developing professional skills."}];
let jobs = safeRead("jobconnectJobs", defaultJobs);
if (!Array.isArray(jobs) || jobs.length===0) jobs = defaultJobs.slice();
let currentUser = safeRead("jobconnectCurrentUser", null);
let selectedJobIndex = null;
// ===== INTERNSHIP DATA =====

let internships = safeRead("jobconnectInternships", [
 {
  id: 1,
  title: "Frontend Developer Intern",
  company: "TechNova",
  location: "Remote",
  mode: "Remote",
  duration: "3 Months",
  stipend: "₹10,000/month",
  skills: "HTML, CSS, JavaScript",
  deadline: "31 Jan 2027",
  description: "Work on real-world frontend development projects."
 },
 {
  id: 2,
  title: "Python Developer Intern",
  company: "CodeWorks",
  location: "Bengaluru",
  mode: "On-site",
  duration: "6 Months",
  stipend: "₹15,000/month",
  skills: "Python, SQL, Git",
  deadline: "15 Jan 2027",
  description: "Develop Python applications and APIs."
 },
 {
  id: 3,
  title: "UI/UX Design Intern",
  company: "Pixel Studio",
  location: "Hybrid",
  mode: "Hybrid",
  duration: "2 Months",
  stipend: "Unpaid",
  skills: "Figma, UI Design",
  deadline: "20 Jan 2027",
  description: "Design user-friendly interfaces."
 }
]);

// ===== HACKATHON DATA =====

let hackathons = safeRead("jobconnectHackathons", [
 {
  id: 1,
  title: "National Innovation Hackathon",
  organizer: "Innovation Council",
  mode: "Online",
  location: "Online",
  teamSize: "2-4 Members",
  prize: "₹1,00,000",
  theme: "AI & Technology",
  date: "20-22 Feb 2027",
  deadline: "31 Jan 2027",
  description: "Build innovative solutions for real-world problems."
 },
 {
  id: 2,
  title: "Code For Campus",
  organizer: "Campus Tech Community",
  mode: "Offline",
  location: "New Delhi",
  teamSize: "2-5 Members",
  prize: "₹50,000",
  theme: "Education Technology",
  date: "14-15 Mar 2027",
  deadline: "20 Feb 2027",
  description: "Create useful solutions for students."
 },
 {
  id: 3,
  title: "GreenTech Challenge",
  organizer: "Future Earth Labs",
  mode: "Hybrid",
  location: "Pune",
  teamSize: "1-4 Members",
  prize: "₹75,000",
  theme: "Environment",
  date: "5-6 Apr 2027",
  deadline: "15 Mar 2027",
  description: "Develop sustainable technology solutions."
 }
]);

if (!localStorage.getItem("jobconnectInternships")) {
    save("jobconnectInternships", internships);
}

if (!localStorage.getItem("jobconnectHackathons")) {
    save("jobconnectHackathons", hackathons);
}
function persistJobs(){ save("jobconnectJobs", jobs); }
function page(route){
 if(!routes.includes(route)) route="home";
 $$(".route-page").forEach(p=>p.hidden = p.dataset.route!==route);
 document.title = ({home:"JobConnect - Find Your Dream Job",jobs:"Jobs - JobConnect",companies:"Companies - JobConnect",login:"Login - JobConnect",register:"Register - JobConnect",apply:"Apply for Job - JobConnect"}[route] || `${route.replaceAll("-"," ")} - JobConnect`);
 if(route==="jobs") renderJobs();
 if(route==="internships") renderInternships();

if(route==="hackathons") renderHackathons();
 if(["marketing","finance","design"].includes(route)) renderCategory(route);
 if(route==="apply") renderApply();
 if(route.endsWith("dashboard")) renderDashboard(route);
 if(route==="login"||route==="register") updateAuthRoleFields(route);
 window.scrollTo({top:0,behavior:"instant"});
}
function navigate(route){ location.hash = route; page(route); }
function currentRoute(){ const r=location.hash.replace(/^#/,""); return routes.includes(r)?r:"home"; }
function rewriteNavigation(){
 $$("a[href]").forEach(a=>{
  const href=a.getAttribute("href")||"";
  const map={"index.html":"#home","index(3).html":"#home","jobs.html":"#jobs","companies.html":"#companies","about.html":"#about","contact.html":"#contact","login.html":"#login","register.html":"#register","apply.html":"#apply","jobseeker-dashboard.html":"#jobseeker-dashboard","company-dashboard.html":"#company-dashboard","admin-dashboard.html":"#admin-dashboard","marketing.html":"#marketing","finance.html":"#finance","design.html":"#design","technology.html":"#jobs"};
  if(map[href]) a.setAttribute("href",map[href]);
  if(href.startsWith("apply.html?")) a.setAttribute("href","#apply");
 });
}
function ensureMessage(form, text, success=true){
 let box=form.querySelector(".js-message");
 if(!box){box=document.createElement("div");box.className="js-message message";form.prepend(box);}
 box.textContent=text; box.style.background=success?"#e8f8ee":"#fff0f0";box.style.color=success?"#166534":"#991b1b";
}
function roleFrom(form,name){return $( `input[name="${name}"]:checked`,form)?.value || "jobseeker";}
function updateAuthRoleFields(route){
 const form = $(route==="login"?"#loginForm":"#registerForm");
 if(!form) return;
 const role = roleFrom(form, route==="login"?"loginRole":"registerRole");
 const company = $("#companyName",form);
 if(company) company.closest("label")?.classList.toggle("hidden", role!=="company");
}
function jobCard(job,index){
 return `<article class="job-card" data-job-index="${index}"><div class="application-job-header"><div class="company-logo">${esc((job.company||"J").slice(0,1).toUpperCase())}</div><div><h2>${esc(job.title)}</h2><p class="company">${esc(job.company||"Company")}</p></div></div><p>${esc(job.description||"Explore this opportunity and apply today.")}</p><div class="job-info"><span>📍 ${esc(job.location||"Not specified")}</span><span>💼 ${esc(job.type||"Full-time")}</span><span>💰 ${esc(job.salary||"Competitive")}</span></div><button class="job-apply" type="button" data-apply="${index}">Apply Now</button></article>`;
}
function addGeneratedJobs(route, targetSelector, filterFn){
 const section=$("#page-"+route); if(!section)return;
 let target=$(targetSelector,section);
 if(!target){target=document.createElement("div");target.className="job-grid";section.append(target);}
 target.innerHTML=jobs.map((j,i)=>({j,i})).filter(({j,i})=>!filterFn||filterFn(j,i)).map(({j,i})=>jobCard(j,i)).join("") || '<p class="empty-state">No jobs found. Try a different search.</p>';
}
function renderJobs(){
 const section=$("#page-jobs"); if(!section)return;
 // Remove original static cards after their content has been copied into the jobs data.
 $$(".job-list-card",section).forEach(card=>card.remove());
 let target=$(".js-live-jobs",section);
 if(!target){target=document.createElement("div");target.className="job-grid js-live-jobs";const parent=$(".container, .page-container, .content",section)||section;parent.append(target);}
 const search = $("#jobSearch",section)?.value?.toLowerCase()||"";
 const location = $("#locationSearch",section)?.value?.toLowerCase()||"";
 const category = $("#categoryFilter",section)?.value||"";
 const applied=safeRead("jobconnectAppliedJobs",[]);
 target.innerHTML=jobs.map((j,i)=>({j,i})).filter(({j,i})=>(!search||`${j.title} ${j.company} ${j.description}`.toLowerCase().includes(search))&&(!location||(j.location||"").toLowerCase().includes(location))&&(!category||j.category===category)&&!(currentUser && applied.some(a=>a.jobTitle===j.title&&a.company===j.company&&a.email===currentUser.email))).map(({j,i})=>jobCard(j,i)).join("")||'<div class="empty-state"><h3>No jobs match your search</h3><p>Try another keyword or clear the filters.</p></div>';
}

// ===== OPPORTUNITY CARD =====

function opportunityCard(item, type) {

 const isInternship = type === "internship";

 const savedKey = isInternship
  ? "jobconnectSavedInternships"
  : "jobconnectSavedHackathons";

 const saved = safeRead(savedKey, []);

 const isSaved = saved.some(x => x.id === item.id);

 return `
 <article class="opportunity-card">

  <span class="opportunity-label">
   ${isInternship ? "INTERNSHIP" : "HACKATHON"}
  </span>

  <h2>${esc(item.title)}</h2>

  <p class="opportunity-org">
   ${esc(isInternship ? item.company : item.organizer)}
  </p>

  <p>${esc(item.description)}</p>

  <div class="job-info">

   ${
    isInternship
    ? `
      <span>📍 ${esc(item.location)}</span>
      <span>⏳ ${esc(item.duration)}</span>
      <span>💰 ${esc(item.stipend)}</span>
      <span>📅 ${esc(item.deadline)}</span>
    `
    : `
      <span>🌐 ${esc(item.mode)}</span>
      <span>👥 ${esc(item.teamSize)}</span>
      <span>🏆 ${esc(item.prize)}</span>
      <span>📅 ${esc(item.date)}</span>
      <span>⏳ ${esc(item.deadline)}</span>
    `
   }

  </div>

  <p>
   <strong>
    ${isInternship ? "Skills:" : "Theme:"}
   </strong>

   ${esc(isInternship ? item.skills : item.theme)}
  </p>

  <div class="job-card-actions">

   <button
    class="primary-btn"
    type="button"
    data-opportunity-action="${type}"
    data-id="${item.id}">

    ${isInternship ? "Apply Now" : "Register Interest"}

   </button>

   <button
    type="button"
    class="save-job-btn ${isSaved ? "is-saved" : ""}"
    data-opportunity-save="${type}"
    data-id="${item.id}">

    ${isSaved ? "♥ Saved" : "♡ Save"}

   </button>

  </div>

 </article>`;
}


// ===== INTERNSHIP PAGE =====

function renderInternships() {

 const section = $("#page-internships");
 if (!section) return;

 const search = $("#internshipSearch", section)?.value.toLowerCase() || "";

 const mode = $("#internshipTypeFilter", section)?.value || "";

 const filtered = internships.filter(item => {

  const text = Object.values(item).join(" ").toLowerCase();

  return text.includes(search) &&
   (!mode || item.mode === mode);

 });

 $(".js-internship-list", section).innerHTML =
  filtered.map(item => opportunityCard(item, "internship")).join("") ||
  `<div class="empty-state">No internships found.</div>`;
}


// ===== HACKATHON PAGE =====

function renderHackathons() {

 const section = $("#page-hackathons");
 if (!section) return;

 const search = $("#hackathonSearch", section)?.value.toLowerCase() || "";

 const mode = $("#hackathonModeFilter", section)?.value || "";

 const filtered = hackathons.filter(item => {

  const text = Object.values(item).join(" ").toLowerCase();

  return text.includes(search) &&
   (!mode || item.mode === mode);

 });

 $(".js-hackathon-list", section).innerHTML =
  filtered.map(item => opportunityCard(item, "hackathon")).join("") ||
  `<div class="empty-state">No hackathons found.</div>`;
}

function renderCategory(route){
 const section=$("#page-"+route); if(!section)return;
 const category=route[0].toUpperCase()+route.slice(1);
 const catJobs=jobs.map((j,i)=>({j,i})).filter(({j})=>(j.category||"").toLowerCase()===category.toLowerCase());
 $$(".category-job",section).forEach(card=>card.remove());
 let target=$(".js-live-category-jobs",section);
 if(!target){target=document.createElement("div");target.className="job-grid js-live-category-jobs";const parent=$(".container, .page-container, .content",section)||section;parent.append(target);}
 const applied=safeRead("jobconnectAppliedJobs",[]);
 target.innerHTML=catJobs.filter(({j})=>!(currentUser && applied.some(a=>a.jobTitle===j.title&&a.company===j.company&&a.email===currentUser.email))).map(({j,i})=>jobCard(j,i)).join("") || '<div class="empty-state"><h3>No open roles right now</h3><p>Check back later or browse all jobs.</p><a class="primary-btn" href="#jobs">Browse all jobs</a></div>';
}
function renderApply(){
 const section=$("#page-apply"); if(!section)return;
 const params=new URLSearchParams(location.hash.split("?")[1]||location.search);
 let idx=params.get("job");
 if(idx===null) idx=selectedJobIndex;
 const job=Number.isInteger(Number(idx))&&idx!==null?jobs[Number(idx)]:null;
 const title=$("#applyTitle",section), company=$("#applyCompany",section), details=$("#jobDetailsBox",section);
 if(title) title.textContent=job?.title||"Select a job";
 if(company) company.textContent=job?.company||"JobConnect";
 if(details) details.innerHTML=job?`<div class="application-job-header"><div class="company-logo">${esc((job.company||"J")[0])}</div><div><h2>${esc(job.title)}</h2><p>${esc(job.company)}</p></div></div><p>${esc(job.description||"Apply for this opportunity.")}</p><div class="job-info"><span>📍 ${esc(job.location||"Not specified")}</span><span>💼 ${esc(job.type||"Full-time")}</span><span>💰 ${esc(job.salary||"Competitive")}</span></div>`:'<p>Select a job from the Jobs page and press Apply Now.</p>';
 const form=$("#applicationForm",section);
 if(form){form.dataset.jobIndex=job?jobs.indexOf(job):"";if(currentUser){if($("#appName",form)&&!$("#appName",form).value)$("#appName",form).value=currentUser.name||"";if($("#appEmail",form)&&!$("#appEmail",form).value)$("#appEmail",form).value=currentUser.email||"";}}
}
function renderDashboard(route){
 const section=$("#page-"+route);if(!section)return;
 const role=route==="admin-dashboard"?"admin":route==="company-dashboard"?"company":"jobseeker";
 if(!currentUser){const old=$(".js-login-notice",section);if(!old){const note=document.createElement("div");note.className="notice js-login-notice";note.innerHTML='Please <a href="#login">log in</a> to see your personalized dashboard.';section.prepend(note);}return;}
 const note=$(".js-login-notice",section);if(note)note.remove();
 if(role==="company" && !["company","admin"].includes(currentUser.role)){navigate("jobseeker-dashboard");return;}
 if(role==="admin" && currentUser.role!=="admin"){navigate("jobseeker-dashboard");return;}
 const apps=safeRead("jobconnectAppliedJobs",[]).filter(a=>a.email===currentUser.email);
 const myJobs=jobs.filter(j=>j.postedBy===currentUser.email);
 const container=$(".dashboard-container, .container, .content",section)||section;
 let generated=$(".js-dashboard-data",container);if(!generated){generated=document.createElement("div");generated.className="js-dashboard-data";container.append(generated);}
 if(role==="jobseeker") generated.innerHTML=`<div class="stats-grid"><div class="stat-card"><strong>${apps.length}</strong>Applied Jobs</div><div class="stat-card"><strong>${jobs.length}</strong>Available Jobs</div></div><h2>My Applications</h2>${apps.length?apps.map(a=>`<article class="content-card"><h3>${esc(a.jobTitle)}</h3><p>${esc(a.company)} · ${esc(a.status||"Submitted")}</p></article>`).join(""):'<p>You have not applied for any jobs yet. <a href="#jobs">Find jobs</a>.</p>'}`;
 else generated.innerHTML=`<div class="stats-grid"><div class="stat-card"><strong>${myJobs.length}</strong>Jobs Posted</div><div class="stat-card"><strong>${internships.filter(x=>x.postedBy===currentUser.email).length}</strong>Internships Posted</div><div class="stat-card"><strong>${hackathons.filter(x=>x.postedBy===currentUser.email).length}</strong>Hackathons Posted</div><div class="stat-card"><strong>${apps.length}</strong>Applications in your account</div></div><p>Your published opportunities are listed below. You can remove a post you own.</p>`;
 if(role==="company" || role==="admin") renderCompanyPosts(section);
 if(role==="jobseeker") renderSeekerTools(container);
}
function profileStorageKey(){return `jobconnectProfile_${(currentUser?.email||"guest").toLowerCase()}`;}
function renderSeekerTools(container){
 let tools=$(".js-seeker-tools",container);
 if(!tools){tools=document.createElement("div");tools.className="js-seeker-tools";container.append(tools);}
 const profile=safeRead(profileStorageKey(),{});
 const saved=savedJobList();
 tools.innerHTML=`<section class="dashboard-card seeker-panel" id="profilePanel" hidden>
  <div class="card-heading"><div><h2>My Profile</h2><p>Update your details to keep your profile complete.</p></div><button type="button" class="secondary-btn" data-close-panel>Close</button></div>
  <form id="seekerProfileForm" class="job-form">
   <div class="form-row"><div class="form-group"><label for="profileName">Full Name</label><input id="profileName" name="name" value="${esc(profile.name||currentUser.name||"")}" required></div><div class="form-group"><label for="profileEmail">Email</label><input id="profileEmail" value="${esc(currentUser.email||"")}" readonly></div></div>
   <div class="form-row"><div class="form-group"><label for="profilePhone">Phone Number</label><input id="profilePhone" name="phone" type="tel" value="${esc(profile.phone||"")}" placeholder="Enter phone number"></div><div class="form-group"><label for="profileLocation">Location</label><input id="profileLocation" name="location" value="${esc(profile.location||"")}" placeholder="City, State"></div></div>
   <div class="form-row"><div class="form-group"><label for="profileEducation">Education</label><input id="profileEducation" name="education" value="${esc(profile.education||"")}" placeholder="e.g. B.Tech CSE"></div><div class="form-group"><label for="profileExperience">Experience</label><select id="profileExperience" name="experience"><option value="Fresher" ${profile.experience==="Fresher"?"selected":""}>Fresher</option><option value="0-1 Years" ${profile.experience==="0-1 Years"?"selected":""}>0-1 Years</option><option value="1-3 Years" ${profile.experience==="1-3 Years"?"selected":""}>1-3 Years</option><option value="3+ Years" ${profile.experience==="3+ Years"?"selected":""}>3+ Years</option></select></div></div>
   <div class="form-group"><label for="profileSkills">Skills</label><textarea id="profileSkills" name="skills" rows="3" placeholder="C++, HTML, CSS, JavaScript">${esc(profile.skills||"")}</textarea></div>
   <div class="form-group"><label for="profileAbout">About Me</label><textarea id="profileAbout" name="about" rows="3" placeholder="Write a short introduction">${esc(profile.about||"")}</textarea></div>
   <button type="submit" class="primary-btn">Save Profile</button><p class="js-profile-message" aria-live="polite"></p>
  </form></section>
  <section class="dashboard-card seeker-panel" id="savedJobsPanel" hidden>
   <div class="card-heading"><div><h2>Saved Jobs</h2><p>Your bookmarked opportunities are listed here.</p></div><button type="button" class="secondary-btn" data-close-panel>Close</button></div>
   <div class="saved-jobs-list">${saved.length?saved.map((job)=>{const index=jobs.findIndex(j=>j.title===job.title&&j.company===job.company);return `<article class="content-card saved-job-item"><div><h3>${esc(job.title)}</h3><p>${esc(job.company)} · ${esc(job.location||"Location not specified")}</p><p>${esc(job.type||"")} · ${esc(job.salary||"")}</p></div><div class="quick-actions">${index>=0?`<button type="button" class="primary-btn" data-saved-apply="${index}">Apply Now</button>`:""}<button type="button" class="secondary-btn" data-remove-saved="${esc(job.title)}" data-company="${esc(job.company)}">Remove</button></div></article>`;}).join(""):'<div class="empty-state"><h3>No saved jobs yet</h3><p>Open the Jobs page and select “Save Job” on any opportunity.</p><a class="primary-btn" href="#jobs">Browse Jobs</a></div>'}</div>
  </section>`;
}

function bindApplyButtons(){
 document.addEventListener("click",e=>{
  const btn=e.target.closest("[data-apply]");
  if(btn){selectedJobIndex=Number(btn.dataset.apply);location.hash="apply";page("apply");}
 });
}
function renderCompanyPosts(section){
 const target=$("#companyJobs",section); if(!target || !currentUser)return;
 const own=(items,type)=>items.map((item,index)=>({item,index,type})).filter(x=>x.item.postedBy===currentUser.email);
 const all=[...own(jobs,"job"),...own(internships,"internship"),...own(hackathons,"hackathon")];
 target.innerHTML=all.length?all.map(({item,type})=>`<article class="posted-opportunity"><div><span class="badge">${type[0].toUpperCase()+type.slice(1)}</span><h3>${esc(item.title)}</h3><p>${esc(item.company||item.organizer||currentUser.name)} · ${esc(item.location||"Location not specified")}</p><p>${esc(item.description||"").slice(0,180)}</p></div><div class="quick-actions"><button type="button" class="secondary-btn danger" data-delete-post="${type}" data-post-id="${esc(item.id)}">Delete</button></div></article>`).join(""):'<div class="empty-state"><h3>No posts yet</h3><p>Use the forms above to publish your first opportunity.</p></div>';
}
function refreshOpportunityLists(){
 save("jobconnectInternships",internships);save("jobconnectHackathons",hackathons);persistJobs();
 renderJobs();renderInternships();renderHackathons();
 const companyPage=$("#page-company-dashboard");if(companyPage)renderCompanyPosts(companyPage);
}
function formValue(form,id){return $("#"+id,form)?.value.trim()||"";}

function bindForms(){
 document.addEventListener("change",e=>{if(e.target.name==="loginRole"||e.target.name==="registerRole")updateAuthRoleFields(currentRoute());});
 document.addEventListener("input",e=>{if(["jobSearch","locationSearch","categoryFilter"].includes(e.target.id))renderJobs();});
 document.addEventListener("submit",e=>{
  const form=e.target;if(!(form instanceof HTMLFormElement))return;
  if(form.id==="loginForm"){
   e.preventDefault();const email=$("#email",form)?.value.trim();const password=$('input[type="password"]',form)?.value;const role=roleFrom(form,"loginRole");
   const users=safeRead("jobconnectUsers",[]);const found=users.find(u=>u.email.toLowerCase()===String(email).toLowerCase()&&u.password===password&&u.role===role);
   if(found){currentUser={name:found.firstName?`${found.firstName} ${found.lastName||""}`.trim():found.companyName||found.email,email:found.email,role:found.role};save("jobconnectCurrentUser",currentUser);ensureMessage(form,"Login successful. Opening your dashboard…");setTimeout(()=>navigate(role==="admin"?"admin-dashboard":role==="company"?"company-dashboard":"jobseeker-dashboard"),450);}
   else ensureMessage(form,"Invalid email, password, or account type. Please register first or check your details.",false);
  }else if(form.id==="registerForm"){
   e.preventDefault();let role=roleFrom(form,"registerRole");if(role==="admin")role="jobseeker";const firstName=$("#firstName",form)?.value.trim()||"";const lastName=$("#lastName",form)?.value.trim()||"";const email=$("#registerEmail",form)?.value.trim()||"";const password=$("#registerPassword",form)?.value||"";const confirm=$("#confirmPassword",form)?.value||"";const companyName=$("#companyName",form)?.value.trim()||"";
   if(password.length<6){ensureMessage(form,"Password must be at least 6 characters.",false);return;}if(password!==confirm){ensureMessage(form,"Passwords do not match.",false);return;}if(role==="company"&&!companyName){ensureMessage(form,"Enter your company name.",false);return;}
   const users=safeRead("jobconnectUsers",[]);if(users.some(u=>u.email.toLowerCase()===email.toLowerCase())){ensureMessage(form,"An account with this email already exists. Please log in.",false);return;}
   users.push({role,firstName,lastName,email,password,companyName});save("jobconnectUsers",users);currentUser={name:role==="company"?companyName:`${firstName} ${lastName}`.trim(),email,role};save("jobconnectCurrentUser",currentUser);ensureMessage(form,"Account created successfully. Opening your dashboard.");setTimeout(()=>navigate(role==="company"?"company-dashboard":role==="admin"?"admin-dashboard":"jobseeker-dashboard"),600);
  }else if(form.id==="applicationForm"){
   e.preventDefault();const idx=form.dataset.jobIndex;const job=idx!==""&&idx!==undefined?jobs[Number(idx)]:null;if(!job){ensureMessage(form,"Please choose a job from the Jobs page first.",false);return;}
   const application={jobTitle:job.title,company:job.company,email:$("#appEmail",form)?.value.trim()||currentUser?.email||"",name:$("#appName",form)?.value.trim()||"",phone:$("#appPhone",form)?.value.trim()||"",education:$("#appEducation",form)?.value.trim()||"",skills:$("#appSkills",form)?.value.trim()||"",experience:$("#appExperience",form)?.value||"",status:"Submitted",date:new Date().toISOString()};
   if(!application.name||!application.email){ensureMessage(form,"Please enter your name and email.",false);return;}
   const apps=safeRead("jobconnectAppliedJobs",[]);if(apps.some(a=>a.jobTitle===application.jobTitle&&a.company===application.company&&a.email===application.email)){ensureMessage(form,"You have already applied for this job.",false);return;}
   apps.push(application);save("jobconnectAppliedJobs",apps);const success=$("#successBox",$("#page-apply"));ensureMessage(form,"Application submitted successfully! Your application is saved in this browser.");form.reset();renderApply();
  }else if(form.id==="postJobForm"){
   e.preventDefault();if(!currentUser||!["company","admin"].includes(currentUser.role)){ensureMessage(form,"Please log in with a company account to post opportunities.",false);return;}
   const title=$("#jobTitle",form)?.value.trim(),locationValue=$("#jobLocation",form)?.value.trim(),type=$("#jobType",form)?.value||"Full Time",salary=$("#jobSalary",form)?.value.trim(),description=$("#jobDescription",form)?.value.trim();if(!title||!locationValue||!description){ensureMessage(form,"Please complete the job title, location, and description.",false);return;}
   jobs.unshift({id:Date.now(),title,company:currentUser.name||"Your Company",location:locationValue,type,salary:salary||"Competitive",description,category:"Other",postedBy:currentUser.email});persistJobs();form.reset();ensureMessage(form,"Job posted successfully. It is now available in the Jobs list.");renderJobs();renderDashboard(currentRoute());
  }else if(form.id==="postInternshipForm"){
   e.preventDefault();if(!currentUser||!["company","admin"].includes(currentUser.role)){ensureMessage(form,"Please log in with a company account to post opportunities.",false);return;}
   const title=formValue(form,"internshipTitlePost"),locationValue=formValue(form,"internshipLocationPost"),mode=formValue(form,"internshipModePost"),duration=formValue(form,"internshipDurationPost"),stipend=formValue(form,"internshipStipendPost"),skills=formValue(form,"internshipSkillsPost"),deadline=formValue(form,"internshipDeadlinePost"),description=formValue(form,"internshipDescriptionPost");
   if(!title||!locationValue||!mode||!duration||!deadline||!description){ensureMessage(form,"Please fill all required internship fields.",false);return;}
   internships.unshift({id:Date.now(),title,company:currentUser.name||"Your Company",location:locationValue,mode,duration,stipend:stipend||"Not specified",skills,deadline,description,postedBy:currentUser.email});refreshOpportunityLists();form.reset();ensureMessage(form,"Internship published successfully!");renderDashboard(currentRoute());
  }else if(form.id==="postHackathonForm"){
   e.preventDefault();if(!currentUser||!["company","admin"].includes(currentUser.role)){ensureMessage(form,"Please log in with a company account to post opportunities.",false);return;}
   const title=formValue(form,"hackathonTitlePost"),organizer=formValue(form,"hackathonOrganizerPost"),mode=formValue(form,"hackathonModePost"),locationValue=formValue(form,"hackathonLocationPost"),teamSize=formValue(form,"hackathonTeamPost"),prize=formValue(form,"hackathonPrizePost"),theme=formValue(form,"hackathonThemePost"),date=formValue(form,"hackathonDatePost"),deadline=formValue(form,"hackathonDeadlinePost"),description=formValue(form,"hackathonDescriptionPost");
   if(!title||!organizer||!mode||!locationValue||!theme||!date||!deadline||!description){ensureMessage(form,"Please fill all required hackathon fields.",false);return;}
   hackathons.unshift({id:Date.now(),title,organizer,company:organizer,mode,location:locationValue,teamSize:teamSize||"Not specified",prize:prize||"Not specified",theme,date,deadline,description,postedBy:currentUser.email});refreshOpportunityLists();form.reset();ensureMessage(form,"Hackathon published successfully!");renderDashboard(currentRoute());
  }
 });
}
function bindOtherActions(){
 document.addEventListener("click",e=>{
  const panelButton=e.target.closest("[data-post-panel]");
  if(panelButton){const type=panelButton.dataset.postPanel;const jobPanel=$("#postJobPanel");if(jobPanel)jobPanel.style.display=type==="job"?"block":"none";$$('[data-post-form]').forEach(f=>f.hidden=f.dataset.postForm!==type);const selected=$("[data-post-form=\""+type+"\"]");if(selected)selected.scrollIntoView({behavior:"smooth",block:"center"});return;}
  const deleteButton=e.target.closest("[data-delete-post]");
  if(deleteButton){if(!currentUser||!confirm("Delete this post? This cannot be undone."))return;const type=deleteButton.dataset.deletePost,id=Number(deleteButton.dataset.postId);if(type==="job")jobs=jobs.filter(x=>!(Number(x.id)===id&&x.postedBy===currentUser.email));if(type==="internship")internships=internships.filter(x=>!(Number(x.id)===id&&x.postedBy===currentUser.email));if(type==="hackathon")hackathons=hackathons.filter(x=>!(Number(x.id)===id&&x.postedBy===currentUser.email));refreshOpportunityLists();renderDashboard(currentRoute());return;}
  const a=e.target.closest('a[href="#"]');if(a){const text=a.textContent.trim().toLowerCase();if(text.includes("post a job")){e.preventDefault();navigate("login");}else if(text.includes("apply")){e.preventDefault();navigate("jobs");}}
  if(e.target.closest("#showPostJob")){const panel=$("#postJobPanel");if(panel){panel.style.display="block";panel.scrollIntoView({behavior:"smooth",block:"center"});}$$('[data-post-form]').forEach(f=>f.hidden=true);return;}
  if(e.target.closest("#closePostJob")){const panel=$("#postJobPanel");if(panel)panel.style.display="none";return;}
  const logout=e.target.closest("[data-logout]");if(logout){currentUser=null;localStorage.removeItem("jobconnectCurrentUser");navigate("home");}
 });
}

// Added interactive features: saved jobs, expanded filters, and persistent theme.
function savedJobList(){return safeRead("jobconnectSavedJobs",[]);}
function jobIsSaved(job){return savedJobList().some(x=>x.title===job.title&&x.company===job.company);}
function flipSavedJob(job){
 const list=savedJobList(), exists=list.some(x=>x.title===job.title&&x.company===job.company);
 save("jobconnectSavedJobs",exists?list.filter(x=>!(x.title===job.title&&x.company===job.company)):[...list,job]);
}
const originalJobCard = jobCard;
jobCard = function(job,index){
 const card=originalJobCard(job,index);
 return card.replace('</article>',`<button type="button" class="save-job-btn ${jobIsSaved(job)?'is-saved':''}" data-save="${index}" aria-pressed="${jobIsSaved(job)}">${jobIsSaved(job)?'♥ Saved':'♡ Save Job'}</button></article>`);
};
const originalRenderJobs = renderJobs;
renderJobs = function(){
 const section=$("#page-jobs"); if(!section)return;
 $$(".job-list-card",section).forEach(card=>card.remove());
 let target=$(".js-live-jobs",section);
 if(!target){target=document.createElement("div");target.className="job-grid js-live-jobs";( $(".container",section)||section).append(target);}
 const search=$("#jobSearch",section)?.value.toLowerCase()||"", locationValue=$("#locationSearch",section)?.value.toLowerCase()||"", category=$("#categoryFilter",section)?.value||"", type=$("#jobTypeFilter",section)?.value||"", sort=$("#jobSort",section)?.value||"recommended", savedOnly=$("#savedOnly",section)?.checked||false;
 const applied=safeRead("jobconnectAppliedJobs",[]);
 const list=jobs.map((j,i)=>({j,i})).filter(({j})=>(!search||`${j.title} ${j.company} ${j.description}`.toLowerCase().includes(search))&&(!locationValue||(j.location||"").toLowerCase().includes(locationValue))&&(!category||j.category===category)&&(!type||j.type===type)&&(!savedOnly||jobIsSaved(j))&&!(currentUser&&applied.some(a=>a.jobTitle===j.title&&a.company===j.company&&a.email===currentUser.email)));
 if(sort==="title")list.sort((a,b)=>a.j.title.localeCompare(b.j.title));
 if(sort==="company")list.sort((a,b)=>a.j.company.localeCompare(b.j.company));
 target.innerHTML=list.map(({j,i})=>jobCard(j,i)).join("")||'<div class="empty-state"><h3>No matching jobs</h3><p>Adjust filters or save jobs from the listings.</p></div>';
};

function init(){
 rewriteNavigation();bindApplyButtons();bindForms();bindOtherActions();

// ===== OPPORTUNITY INTERACTIONS =====

document.addEventListener("input", e => {

 if(e.target.id === "internshipSearch")
  renderInternships();

 if(e.target.id === "hackathonSearch")
  renderHackathons();
if (e.target.id === "internshipTypeFilter") {
    renderInternships();
}

if (e.target.id === "hackathonModeFilter") {
    renderHackathons();
}
});

document.addEventListener("change", e => {

 if(e.target.id === "internshipTypeFilter")
  renderInternships();

 if(e.target.id === "hackathonModeFilter")
  renderHackathons();

});

document.addEventListener("click", e => {

 // SAVE INTERNSHIP / HACKATHON

 const saveBtn = e.target.closest("[data-opportunity-save]");

 if(saveBtn) {

  const type = saveBtn.dataset.opportunitySave;

  const isInternship = type === "internship";

  const key = isInternship
   ? "jobconnectSavedInternships"
   : "jobconnectSavedHackathons";

  const source = isInternship ? internships : hackathons;

  const item = source.find(x => x.id == saveBtn.dataset.id);

  if(!item) return;

  const list = safeRead(key, []);

  const exists = list.some(x => x.id === item.id);

  save(key, exists
   ? list.filter(x => x.id !== item.id)
   : [...list, item]
  );

  isInternship ? renderInternships() : renderHackathons();

  return;
 }

 // APPLY / REGISTER INTEREST

 const action = e.target.closest("[data-opportunity-action]");

 if(action) {

  if(!currentUser) {
   alert("Please login first.");
   navigate("login");
   return;
  }

  if(currentUser.role !== "jobseeker") {
   alert("Please login as Job Seeker.");
   return;
  }

  const type = action.dataset.opportunityAction;

  const isInternship = type === "internship";

  const source = isInternship ? internships : hackathons;

  const item = source.find(x => x.id == action.dataset.id);

  if(!item) return;

  const key = isInternship
   ? "jobconnectInternshipApplications"
   : "jobconnectHackathonRegistrations";

  const list = safeRead(key, []);

  const exists = list.some(x =>
   x.id === item.id &&
   x.email === currentUser.email
  );

  if(exists) {
   alert("You have already submitted this request.");
   return;
  }

  list.push({
   id: item.id,
   title: item.title,
   email: currentUser.email,
   date: new Date().toISOString()
  });

  save(key, list);

  alert(isInternship
   ? "Internship application saved successfully!"
   : "Hackathon interest registered successfully!"
  );

 }

});

 document.addEventListener("click",e=>{
  const action=e.target.closest("[data-dashboard-action]");
  if(action){const profile=$("#profilePanel"),saved=$("#savedJobsPanel");if(profile)profile.hidden=action.dataset.dashboardAction!=="profile";if(saved)saved.hidden=action.dataset.dashboardAction!=="saved";if(!profile||!saved){renderDashboard("jobseeker-dashboard");const p=$("#profilePanel"),s=$("#savedJobsPanel");if(p)p.hidden=action.dataset.dashboardAction!=="profile";if(s)s.hidden=action.dataset.dashboardAction!=="saved";}return;}
  if(e.target.closest("[data-close-panel]")){const panel=e.target.closest(".seeker-panel");if(panel)panel.hidden=true;return;}
  const remove=e.target.closest("[data-remove-saved]");if(remove){const title=remove.dataset.removeSaved,company=remove.dataset.company;save("jobconnectSavedJobs",savedJobList().filter(j=>!(j.title===title&&j.company===company)));renderSeekerTools($("#page-jobseeker-dashboard .dashboard-container"));const savedPanel=$("#savedJobsPanel");if(savedPanel)savedPanel.hidden=false;return;}
  const apply=e.target.closest("[data-saved-apply]");if(apply){selectedJobIndex=Number(apply.dataset.savedApply);navigate("apply");return;}
 });
 document.addEventListener("submit",e=>{if(e.target.id!=="seekerProfileForm")return;e.preventDefault();const form=e.target;const data={name:$("#profileName",form).value.trim(),phone:$("#profilePhone",form).value.trim(),location:$("#profileLocation",form).value.trim(),education:$("#profileEducation",form).value.trim(),experience:$("#profileExperience",form).value,skills:$("#profileSkills",form).value.trim(),about:$("#profileAbout",form).value.trim()};if(!data.name){$(".js-profile-message",form).textContent="Please enter your name.";return;}save(profileStorageKey(),data);currentUser.name=data.name;save("jobconnectCurrentUser",currentUser);const users=safeRead("jobconnectUsers",[]);const user=users.find(u=>u.email.toLowerCase()===currentUser.email.toLowerCase());if(user){user.firstName=data.name;user.lastName="";save("jobconnectUsers",users);}const nameEl=$("#seekerName");if(nameEl)nameEl.textContent=data.name;$(".js-profile-message",form).textContent="Profile saved successfully!";});
 // Provide search controls on the jobs page when the original page does not contain them.
 const jobsSection=$("#page-jobs");
 if(jobsSection&&!$("#jobSearch",jobsSection)){
  const search=document.createElement("div");search.className="search-box";search.innerHTML='<input id="jobSearch" placeholder="Search job title or company" aria-label="Search jobs"><input id="locationSearch" placeholder="Location" aria-label="Location"><select id="categoryFilter" aria-label="Category"><option value="">All categories</option><option>Technology</option><option>Finance</option><option>Design</option><option>Marketing</option></select>';
  const heading=$("h1,h2",jobsSection);heading?.parentElement?.insertAdjacentElement("afterend",search)||jobsSection.prepend(search);
 }
 
 if(jobsSection){
  const filters=$(".search-box",jobsSection);
  if(filters&&!$("#jobTypeFilter",jobsSection)){
   filters.insertAdjacentHTML("beforeend",'<select id="jobTypeFilter" aria-label="Job type"><option value="">All job types</option><option>Full Time</option><option>Part Time</option><option>Internship</option><option>Remote</option></select><select id="jobSort" aria-label="Sort jobs"><option value="recommended">Recommended</option><option value="title">Title A-Z</option><option value="company">Company A-Z</option></select><label class="saved-filter"><input id="savedOnly" type="checkbox"> Saved only</label><button type="button" id="clearJobFilters" class="secondary-btn">Clear filters</button>');
  }
 }
 document.addEventListener("input",e=>{if(["jobSearch","locationSearch","categoryFilter","jobTypeFilter","jobSort","savedOnly"].includes(e.target.id))renderJobs();});
 document.addEventListener("click",e=>{
  const saveButton=e.target.closest("[data-save]");
  if(saveButton){const job=jobs[Number(saveButton.dataset.save)];if(job){flipSavedJob(job);renderJobs();}return;}
  if(e.target.closest("#clearJobFilters")){["jobSearch","locationSearch","categoryFilter","jobTypeFilter","jobSort"].forEach(id=>{const el=$("#"+id);if(el)el.value="";});const saved=$("#savedOnly");if(saved)saved.checked=false;renderJobs();}
 });
 const themeButton=document.createElement("button");themeButton.type="button";themeButton.id="themeToggle";themeButton.className="theme-toggle";document.body.append(themeButton);
 const setTheme=()=>{const dark=localStorage.getItem("jobconnectTheme")==="dark";document.documentElement.classList.toggle("dark-theme",dark);themeButton.textContent=dark?"☀ Light":"🌙 Dark";};
 setTheme();themeButton.addEventListener("click",()=>{localStorage.setItem("jobconnectTheme",document.documentElement.classList.contains("dark-theme")?"light":"dark");setTheme();});
 window.addEventListener("hashchange",()=>{rewriteNavigation();page(currentRoute());});
 // Reliable auth-page navigation: handle Create Account/Login links before other listeners.
 document.addEventListener("click", e => {
  const authLink = e.target.closest('a[href="#register"], a[href="#login"]');
  if (!authLink) return;
  e.preventDefault();
  e.stopImmediatePropagation();
  const route = authLink.getAttribute("href").slice(1);
  if (location.hash !== `#${route}`) history.pushState(null, "", `#${route}`);
  page(route);
 });
 // General in-app hash navigation.
 document.addEventListener("click",e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const route=a.getAttribute("href").slice(1).split("?")[0];if(routes.includes(route)){e.preventDefault();if(a.getAttribute("href").includes("?")){const q=a.getAttribute("href").split("?")[1];history.replaceState(null,"",`#${route}?${q}`);}else if(location.hash!==`#${route}`)location.hash=route;page(route);}});
 page(currentRoute());
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
