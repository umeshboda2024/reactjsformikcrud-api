import axios from 'axios'
import { Field, Formik ,Form} from 'formik'
import React, { useState } from 'react'
import { useEffect } from 'react'

const Formikapi = () => {
   
    const [list,setlist] =useState([])
    const [ini ,setini] = useState({
        name:"",
        surname:""
    })
     let token="W8sU70PjqFX6JfrS"

     useEffect(()=>{
        Mydata();
     } , [])
    function Mydata(){
        axios.get('https://generateapi.techsnack.online/api/umesh',{
            headers:{
                Authorization:token
            }
        })
          .then((res)=>{
        //   console.log(res.data.Data);
        setlist(res.data.Data)
    })
    .catch((error) =>{
        console.log("error loading ",error);
        
    })
        }
  
    const Handelsumbit =(values) =>{
        // console.log(values);
        
       axios.post('https://generateapi.techsnack.online/api/umesh',values,{
        headers:{
            Authorization:token
        }
       })
       .then(() =>{
        console.log("Enter Data Success");
        Mydata();
        
       })
       .catch((error) =>{
         console.log("enter error loading" , error);
         
       })
    }
          
  return (
    <div>
        <Formik 
         enableReinitialize
         initialValues={ini}
         onSubmit={Handelsumbit}
        >
            <Form>
                <Field name="name"></Field>  <br /><br />
                <Field name="surname"></Field> <br /><br />
                <button type="submit">Sumbit</button>
            </Form>
        </Formik>
      <table border={5}>
        <tr>
            <td>Name</td>
            <td>Surname</td>
        </tr>
  
   {
    list.map((item,index) =>(
        <tr>
            <td>{item.name}</td>
            <td>{item.surname}</td>
        </tr>
    ))
   }

      </table>
    </div>
  )
}

export default Formikapi
