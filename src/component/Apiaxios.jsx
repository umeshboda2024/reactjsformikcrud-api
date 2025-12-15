import React, { useState } from 'react'
import axios from 'axios'

const Apiaxios = () => {
    const [list, setlist]=useState([])
    axios.get('https://jsonplaceholder.typicode.com/comments')
    .then((res)=> {
        setlist(res.data)
    })
    .catch((error) =>{
        console.log(error)
    })
  return (
    <div>

        <table border={1}>
            <tr>
                <td>postId </td>
                <td>id </td>
                <td>Name </td>
                <td>email </td>
                <td>body </td>
            </tr>

            {
                list.map((item) =>{
                    return(
                        <tr>
                            <td>{item.postId}</td>
                            <td>{item.id}</td>
                            <td>{item.name}</td>
                            <td>{item.email}</td>
                            <td>{item.body}</td>
                        </tr>
                    )
                })
            }
        </table>
    </div>
  )
}

export default Apiaxios