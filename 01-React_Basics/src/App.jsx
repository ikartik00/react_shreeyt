import React from 'react'
import Card from './components/card'

const App = () => {

  const jobOpenings = [
    {
      brandLogo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
      companyName: "Google",
      datePosted: "5 days ago",
      post: "Frontend Developer",
      tag: "Full Time",
      tag2: "Junior Level",
      payPerHour: 45,
      location: "Ghaziabad, India"
    },
    {
      brandLogo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
      companyName: "Amazon",
      datePosted: "2 weeks ago",
      post: "Backend Engineer",
      tag: "Full Time",
      tag2: "Mid Level",
      payPerHour: 55,
      location: "Canada, India"
    },
    {
      brandLogo: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg",
      companyName: "Apple",
      datePosted: "1 week ago",
      post: "iOS Developer",
      tag: "Full Time",
      tag2: "Senior Level",
      payPerHour: 70,
      location: "Guna, India"
    },
    {
      brandLogo: "https://upload.wikimedia.org/wikipedia/commons/a/ab/Meta-Logo.png",
      companyName: "Meta",
      datePosted: "3 days ago",
      post: "React Developer",
      tag: "Full Time",
      tag2: "Mid Level",
      payPerHour: 60,
      location: "Ashoknagar, India"
    },
    {
      brandLogo: "https://upload.wikimedia.org/wikipedia/commons/7/75/Netflix_icon.svg",
      companyName: "Netflix",
      datePosted: "10 days ago",
      post: "UI Engineer",
      tag: "Full Time",
      tag2: "Senior Level",
      payPerHour: 80,
      location: "Esagarh, India"
    },
    {
      brandLogo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
      companyName: "Google",
      datePosted: "3 weeks ago",
      post: "Data Analyst",
      tag: "Part Time",
      tag2: "Junior Level",
      payPerHour: 40,
      location: "majhida, India"
    },
    {
      brandLogo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
      companyName: "Amazon",
      datePosted: "1 month ago",
      post: "Cloud Support Engineer",
      tag: "Full Time",
      tag2: "Junior Level",
      payPerHour: 42,
      location: "chennai, India"
    },
    {
      brandLogo: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg",
      companyName: "Apple",
      datePosted: "2 months ago",
      post: "Hardware Test Engineer",
      tag: "Full Time",
      tag2: "Mid Level",
      payPerHour: 58,
      location: "banglore, India"
    },
    {
      brandLogo: "https://upload.wikimedia.org/wikipedia/commons/a/ab/Meta-Logo.png",
      companyName: "Meta",
      datePosted: "10 weeks ago",
      post: "Machine Learning Engineer",
      tag: "Full Time",
      tag2: "Senior Level",
      payPerHour: 85,
      location: "delhi, India"
    },
    {
      brandLogo: "https://upload.wikimedia.org/wikipedia/commons/7/75/Netflix_icon.svg",
      companyName: "Netflix",
      datePosted: "6 days ago",
      post: "Content Platform Engineer",
      tag: "Full Time",
      tag2: "Mid Level",
      payPerHour: 75,
      location: "Mumbai, India"
    }
  ];

  return (
    <div className='cards'>
      {jobOpenings.map(function (elem, idx) {
        return <div key={idx}>
          <Card logo={elem.brandLogo} company={elem.companyName} date={elem.datePosted} post={elem.post} tag1={elem.tag} tag2={elem.tag2} pay={elem.payPerHour} location={elem.location} />
        </div>
      })}
    </div>
  )
}

export default App
