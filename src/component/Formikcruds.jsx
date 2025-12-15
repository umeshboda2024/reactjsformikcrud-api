import { useFormik } from "formik";
import React from "react";
import { useState } from "react";

const Formikcruds = () => {
  const [ini, setini] = useState({
    Name: "",
    Surname: "",
  });
  const [list, setlist] = useState([]);
  const f = useFormik({
    initialValues: ini,
    onSubmit: (values) => {
      setlist([...list, values]);
      f.handleReset();
    },
  });
  return (
    <div>
      <form action="" onSubmit={f.handleSubmit}>
        <input
          type="text"
          name="Name"
          id=""
          value={f.values.Name}
          onChange={f.handleChange}
        />{" "}
        <br />
        <br />
        <input
          type="text"
          name="Surname"
          id=""
          value={f.values.Surname}
          onChange={f.handleChange}
        />{" "}
        <br />
        <br />
        <button type="submit">Submit</button>
      </form>
      <table border={1}>
        <tr>
          <td>Name</td>
          <td>Surname</td>
        </tr>

        {list.map((i, index) => {
          return (
            <tr>
              <td>{i.Name}</td>
              <td>{i.Surname}</td>
            </tr>
          );
        })}
      </table>
    </div>
  );
};

export default Formikcruds;
