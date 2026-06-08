import React from 'react'
import { Bookmark } from 'lucide-react';
function Card(props) {
  return (
    <div className="card">
        <div className="top">
          <img src={props.logo} alt="logo"/>
          <button>Save <Bookmark size={12}/></button>
        </div>
        <div className="center">
          <h3>{props.name}<p>5 days ago </p></h3>
          <h1>{props.role}</h1>
          <div>
            <p>{props.tag1}</p>
            <p>{props.tag2}</p>
          </div>
        </div>
        <div className="bottom">
          <div className="salary">
            <h1>{props.pay}</h1>
            <p>{props.location}</p>
          </div>
          <div>
            <button>Apply now</button>
          </div>
        </div>
      </div>
  )
}

export default Card
