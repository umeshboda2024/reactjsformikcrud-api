import React, { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";

const Formikcrud = () => {
  const [ini, Setini] = useState({
    Name: "",
    Surname: "",
  });
  const [list, setlist] = useState([]);
  const [edit, setedit] = useState(null);
 
  const f = useFormik({
    enableReinitialize: true,
    initialValues: ini,
    validationSchema: Yup.object({
      Name: Yup.string().required("Enter Your name"),
      Surname : Yup.string().required("Enter Surname")
    }),

    onSubmit: (values) => {
      console.log(values);
      if (edit != null) {
        let copy = [...list];
        copy[edit] = values;
        setlist(copy);
        setedit(null);
      } else {
        setlist([...list, values]);
      }
      f.handleReset();
    },
  });
  const Deletedata = (index) => {
    let copydata = [...list];
    copydata.splice(index, 1);
    setlist(copydata);
  };
  const Editdata = (i, index) => {
    Setini(i);
    setedit(index);
  };

  return (
    <div>
      <form action="" onSubmit={f.handleSubmit}>
        <input
          type="text"
          name="Name"
          id=""
          value={f.values.Name}
          onChange={f.handleChange}
        />
        {f.touched.Name && f.errors.Name ? <p>{f.errors.Name}</p> : ""}

        <br />
        <br />
        <input
          type="text"
          name="Surname"
          id=""
          value={f.values.Surname}
          onChange={f.handleChange}
        />
        {
            f.touched.Surname && f.errors.Surname ? <p style={{color:"red"}}>{f.errors.Surname}</p>:""
        }
        <br />
        <br />
        <button type="submit">Sumbit</button>
      </form>

      <table border={1}>
        <tr>
          <td>Name</td>
          <td>Surname</td>
          <td>Edit</td>
          <td>Delete</td>
        </tr>
        {list.map((i, index) => (
          <tr key={index}>
            <td>{i.Name}</td>
            <td>{i.Surname}</td>
            <td>
              <button onClick={() => Editdata(i, index)}>Edit</button>
            </td>
            <td>
              <button onClick={() => Deletedata(index)}>Delete</button>
            </td>
          </tr>
        ))}
      </table>
    </div>
  );
};

export default Formikcrud;
