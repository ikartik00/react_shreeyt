import React from 'react'
import { Bookmark } from 'lucide-react'

const card = (props) => {
    return (
        <div className='card'>
            <div className="upper">
                <div className="top">
                    <div className="image">
                        <img src={props.logo} alt="" />
                    </div>
                    <button>Save <Bookmark size={18} /></button>
                </div>
                <div className="center">
                    <h3>{props.company} <span>{props.date}</span></h3>
                    <h2>{props.post}</h2>
                    <div className='inner'>
                        <p>{props.tag1}</p>
                        <p>{props.tag2}</p>
                    </div>
                </div>
            </div>
            <div className="bottom">
                <div className='secondinner'>
                    <h3>${props.pay}/hr</h3>
                    <p>{props.location}</p>
                </div>
                <button>Apply Now</button>
            </div>
        </div>
    )
}

export default card
