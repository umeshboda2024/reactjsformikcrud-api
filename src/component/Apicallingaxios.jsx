import React, { useState } from 'react'
import axios from 'axios'

const Apicallingaxios = () => {
     const [list ,setlist] =useState([])
    axios.get('https://jsonplaceholder.typicode.com/posts')
    .then((res) =>{
      setlist(res.data)
    })
    .catch((error) =>{
       console.log(error)
    }
    )
  return (
    <div>
       <table border={1}>
        <tr>
            <td>id</td>
            <td>title</td>
        </tr>

        {
            list.map((item) =>{
                return(
                <tr>
                    <td>{item.id}</td>
                    <td>{item.title}</td>
                </tr>
                )
                
            })
        }
       </table>
    </div>
  )
}

export default Apicallingaxios
