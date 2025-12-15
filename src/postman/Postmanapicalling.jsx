import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Formik,Form,Field } from 'formik'

const Postmanapicalling = () => {
    const [ini,setini]=useState({
      name:"",
      surname:""
    })
    const [list,setlist]=useState([])
    const [editid,setEditid] =useState(null)
   let token="W8sU70PjqFX6JfrS"
        useEffect(() => {
        mydata()
    }, [])
    function mydata(){
    axios.get('https://generateapi.techsnack.online/api/umesh',{
        headers:{
          Authorization:token
        }
    })
    .then((res)=>{
        // console.log(res.data.Data)
        setlist(res.data.Data)
    })
    .catch((error)=>{
     console.log("error data loading",error);
     
    })
   
    }
    const handleSubmit =(values,{resetForm}) =>{
      // console.log(values);
       const {_id , ...rest} = values
      if (editid !=null){
        axios.patch(`https://generateapi.techsnack.online/api/umesh/${editid}`,rest,{
          headers:{
            Authorization:token
          }
        })
        .then(()=>{
          console.log("data update success");
          mydata()
              setini({
                    name: '',
                    surname: ''
                })
        })
        .catch((error)=>{
          console.log(error);
          
        })
      }
      else{
  axios.post('https://generateapi.techsnack.online/api/umesh',values,{
         headers:{
          Authorization:token
         }
      })
      .then(()=> {
        console.log("data enter success")
        mydata()
      })
      .catch((error) => {
        console.log("error data loading",error);
        
      })
      }
      
      resetForm()
    }
    const deletedata =(deleteid) =>{
       axios.delete(`https://generateapi.techsnack.online/api/umesh/${deleteid}`,{
        headers:{
          Authorization:token
        }
       })
       .then(()=>{
        console.log("data delete successfully");
        mydata()
        
       })
       .catch((error) =>{
        console.log(error);
        
       })
    }
    const Editdata = (data) =>{
      setini(data)
      setEditid(data._id)
    }

  return (
    <div>
         <Formik
                enableReinitialize
                initialValues={ini}
                onSubmit={handleSubmit}
            >
                <Form>
                    <Field name="name"></Field> <br /><br />
                    <Field name="surname"></Field> <br /><br />
                    <button type="submit">Submit</button>
                </Form>
            </Formik>
       <table border={1}>
        <tr>
            <td>Name</td>
            <td>Surname</td>
            <td>Delete</td>
            <td>Edit</td>
        </tr>

        {
          list.map((item,index) =>(
            <tr key={index}>
                <td>{item.name}</td>
                <td>{item.surname}</td>
                <td>
                  <button onClick={() => deletedata(item._id)}>Delete</button>
                </td>
                <td>
                  <button onClick={() => Editdata(item)}>Edit</button>
                </td>
            </tr>
          ))
        }
       </table>
    </div>
  )
}

export default Postmanapicalling
