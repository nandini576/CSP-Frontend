import React from 'react'

function Issues() {
  return (
    <div>
     <div className='complaints-description'>
       Gurajanapalli village faces several water-related challenges due to irregular rainfall, limited groundwater recharge, and poor drainage systems. 
       Residents often struggle with water scarcity during the dry season.Villagers can report their water-related problems using the form below.
     </div>
     <div className='complaints-description second '>
      Villages not only struggle with water shortages but also with other issues like damaged roads, irregular electricity supply, 
       health concerns, and waste management. If you are facing any such difficulties, please report them below
     </div>
     <h2 className='form-title'>Form To report</h2>
     <form action="" className='form'>
      <div>
        <label>Name:</label>
         <input type='text' name='name' placeholder='Your name........'/>
      </div>
       <div>
         <label>Contact:</label>
         <input type='number' placeholder='Phone Number......'/>
       </div>
      <div>
        <label>Problem Type:</label>
       <input type='text' placeholder='Drainage/Flooding,Water Scarcity,Others....'/>
      </div>
       <div>
        <label>Description:</label>
       <textarea cols={4} rows={4}></textarea>
       </div>
       <button>Report</button>
       
     </form>
    </div>
  )
}

export default Issues
