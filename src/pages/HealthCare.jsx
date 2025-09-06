import React from 'react'

function HealthCare() {
    const hospitals = [
    {
        name: "Trinity Hospitals",
        type: "Hospital",
        contact: "08869 294 435",
        timings: "9:00 AM - 9:00 PM",
        address: "Pavara, Pithapuram Road, Kakinada",
        website: "trinityhospitals.co.in"
    },
    {
        name: "Coromandel Hospital",
        type: "Hospital",
        contact: "0884-2343333 / 0884-2343337",
        timings: "Mon–Sat: 9:00 AM – 1:00 PM (Morning), 2:00 PM – 6:00 PM (Evening)",
        address: "Adjacent to Coromandel Guest House, Beach Road, Kakinada – 533005",
        website: "coromandelhospital.org"
    },
    {
        name: "Medway Hospitals",
        type: "Hospital",
        contact: "93457 15399",
        timings: "24 Hours",
        address: "Near Kakinada Railway Station",
        website: "medwayhospitals.com"
    },
    {
        name: "Lifeline Hospital",
        type: "Hospital",
        contact: "0884-2356002 / 9133745777",
        timings: "24 Hours",
        address: "Vidya Nagar, Ramanayapeta, Nagamallithota Junction, Kakinada – 533003",
        website: "theteamhospitals.com"
    },
    {
        name: "Government General Hospital",
        type: "Hospital",
        contact: "-----",
        timings: "Mon–Sat: 9:00 AM – 4:00 PM",
        address: "G.G.H. Road, RR Road, East Godavari District",
        website: "lybrate.com"
    },
    {
        name: "Homeocare International Pvt Ltd",
        type: "Clinic",
        contact: "08128947260-",
        timings: "Open 24 Hrs",
        address: "Bhanugudi Junction, Kakinada",
        website: "justdial.com"
    },
    {
        name: "Suhana Piles Clinic",
        type: "Clinic",
        contact: "08734953045",
        timings: "12:00 AM – 11:45 PM",
        address: "Perraju Peta, Bhanugudi Junction, Kakinada",
        website: "justdial.com"
    },
    {
        name: "Dr. Haritha's Chest Clinic",
        type: "Clinic",
        contact: "08105177480",
        timings: "6:00 AM – 9:00 PM",
        address: "RTC Complex Road, Perraju Peta, Kakinada",
        website: "justdial.com"
    },
    {
        name: "Anwitha Women's Clinic",
        type: "Clinic",
        contact: "08460209245",
        timings: "Open 24 Hrs",
        address: "GPT Colony, Meher Nagar, Kakinada",
        website: "justdial.com"
    }
];

  return (
    <div>
        <h2 className='hstl-title' >Some NearBy Hospitals Information</h2>
        <div className='hospitals-info'>
             {hospitals.map((hospital)=>{
                return <div className='hospital'>
                    <div>
                         <span > Name:</span>
                         <span className='hospital-name'>{hospital.name}</span>
                    </div>
                    <div>
                         <span >Type:</span>
                         <span>{hospital.type}</span>
                    </div>
                    <div>
                         <span > Timings:</span>
                         <span>{hospital.timings}</span>
                    </div>
                    <div>
                         <span > Contact:</span>
                         <span >{hospital.contact}</span>
                    </div>
                    <div>
                        <span > Address: </span>
                        <span>{hospital.address}</span>
                    </div>
                <a href={hospital.website}>{hospital.website}</a>
                 </div>
             })}

        </div>
       
      
    </div>
  )
}

export default HealthCare
