import { Field,Form, Formik } from 'formik'
import React, { useState } from 'react'

const Formiktag = () => {
    const [ini , setini]= useState(
        {
            name:'',
            surname:''
        }
    )
    const [list,setlist] =useState([])
    const [Edit,SetEdit] =useState(null)
    const handleSubmit =(values,{resetForm}) =>{
        if(Edit !=null){
            let copydata=[...list]
            copydata[Edit]=values
            setlist(copydata)
            SetEdit(null)
        }
        else{
        setlist([...list,values])
 
        }
        resetForm()
    }
    const DeleteData =(index) =>{
        let copydata= [...list]
        copydata.splice(index,1)
        setlist(copydata)

    }
    const Editdata =(i,index)=> {
        setini(i)
        SetEdit(index)
    }
  return (
    <div>
      <Formik
         enableReinitialize
         initialValues={ini}
         onSubmit={handleSubmit}
      >
        <Form>
            <Field name ="name"></Field> <br /> <br />
            <Field name="surname"></Field> <br /><br />
            <button type="submit">Submit</button>
        </Form>
      </Formik>

      <table border={1}>
        <tr>
            <td>Name</td>
            <td>Surname</td>
            <td>Edit</td>
            <td>Delete</td>
        </tr>
        {
          list.map((i,index) =>{
            return(
               <tr>
                <td>{i.name}</td>
                <td>{i.surname}</td>
                <td>
                    <button onClick={() => Editdata(i,index)}>Edit</button>
                </td>
                <td>
                    <button onClick={() => DeleteData(index)}>Delete</button>
                </td>
            </tr>
            )
           
          }) 
        }
      </table>
    </div>
  )
}

export default Formiktag
