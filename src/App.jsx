import React from 'react'
import { Bookmark } from 'lucide-react';
import Card from './components/Card';
function App() {
const jobs = [
  {
    companyLogo: "https://png.pngtree.com/png-clipart/20230916/original/pngtree-google-internet-icon-vector-png-image_12256707.png",
    companyName: "Google",
    jobRole: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Senior Role",
    pay: "$58/h",
    location: "Bengaluru, India"
  },
  {
    companyLogo: "https://pngate.com/wp-content/uploads/2025/03/microsoft-icon-2025-square-colorful-windows-1.png",
    companyName: "Microsoft",
    jobRole: "React Developer",
    tag1: "Full Time",
    tag2: "Junior Role",
    pay: "$42/h",
    location: "Hyderabad, India"
  },
  {
    companyLogo: "https://tse2.mm.bing.net/th/id/OIP.Xm4703UEndJZdhX_oFL-8AHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    companyName: "Amazon",
    jobRole: "UI Engineer",
    tag1: "Full Time",
    tag2: "Senior Role",
    pay: "$55/h",
    location: "Mumbai, India"
  },
  {
    companyLogo: "https://static.vecteezy.com/system/resources/previews/018/930/693/original/spotify-app-logo-spotify-icon-transparent-free-png.png",
    companyName: "Spotify",
    jobRole: "Web Developer",
    tag1: "Part Time",
    tag2: "Junior Role",
    pay: "$28/h",
    location: "Pune, India"
  },
  {
    companyLogo: "https://static.vecteezy.com/system/resources/previews/048/116/354/non_2x/netflix-logo-icon-free-png.png",
    companyName: "Netflix",
    jobRole: "Frontend Engineer",
    tag1: "Full Time",
    tag2: "Senior Role",
    pay: "$60/h",
    location: "Delhi, India"
  },
  {
    companyLogo: "https://static.vecteezy.com/system/resources/previews/046/437/264/original/adobe-acrobat-icon-free-png.png",
    companyName: "Adobe",
    jobRole: "JavaScript Developer",
    tag1: "Full Time",
    tag2: "Junior Role",
    pay: "$39/h",
    location: "Chennai, India"
  },
  {
    companyLogo: "https://tse4.mm.bing.net/th/id/OIP.-jatp4uc8RH9cDV7Ou75oAHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    companyName: "Notion",
    jobRole: "Frontend Intern",
    tag1: "Part Time",
    tag2: "Junior Role",
    pay: "$22/h",
    location: "Remote, India"
  },
  {
    companyLogo: "https://community.withairbnb.com/html/assets/airbnblogo.png",
    companyName: "Airbnb",
    jobRole: "Product UI Developer",
    tag1: "Full Time",
    tag2: "Senior Role",
    pay: "$54/h",
    location: "Bengaluru, India"
  },
  {
    companyLogo: "https://tse2.mm.bing.net/th/id/OIP.MF_02vnXGJFA-bAAA5icrQHaIc?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    companyName: "Shopify",
    jobRole: "React Engineer",
    tag1: "Full Time",
    tag2: "Junior Role",
    pay: "$46/h",
    location: "Jaipur, India"
  },
  {
    companyName: "Zoom",
    jobRole: "Frontend Designer",
    tag1: "Part Time",
    tag2: "Senior Role",
    pay: "$31/h",
    location: "Kolkata, India"
  }
];
  return (
    <div className="parent">
      {jobs.map((elem)=>{
        return <Card logo = {elem.companyLogo} name = {elem.companyName} role = {elem.jobRole} tag1 = {elem.tag1} tag2 = {elem.tag2} pay = {elem.pay} location = {elem.location} />
      })}
    </div>
  )
}

export default App
