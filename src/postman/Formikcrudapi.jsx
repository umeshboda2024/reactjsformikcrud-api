import axios from "axios";
import { Formik, Form, Field } from "formik";
import React, { useEffect, useState } from "react";

const Formikcrudapi = () => {
  const [list, setlist] = useState([]);
  const [editid, setEditid] = useState(null);
  const [ini, setini] = useState({
    name: "",
    surname: "",
  });
  let token = "W8sU70PjqFX6JfrS";
  useEffect(() => {
    MyData();
  }, []);
  function MyData() {
    axios
      .get("https://generateapi.techsnack.online/api/umesh", {
        headers: {
          Authorization: token,
        },
      })
      .then((res) => {
        // console.log(res.data.Data);
        setlist(res.data.Data);
      })
      .catch((error) => {
        console.log(error);
      });
  }
  const Handelsumbit = (values, { resetForm }) => {
    const { _id, ...rest } = values;
    if (editid != null) {
      axios
        .patch(
          `https://generateapi.techsnack.online/api/umesh/${editid}`,
          rest,
          {
            headers: {
              Authorization: token,
            },
          }
        )
        .then(() => {
          console.log("enter edit succeess");
          MyData();
          setini({
            name: "",
            surname: "",
          });
        })
        .catch((error) => {
          console.log("error loading", error);
        });
    } else {
      axios
        .post("https://generateapi.techsnack.online/api/umesh", values, {
          headers: {
            Authorization: token,
          },
        })
        .then(() => {
          console.log("enter data success");
          MyData();
        })
        .catch((error) => {
          console.log("errro loading", error);
        });
    }

    resetForm();
  };
  const Deletedata = (delete_id) => {
    axios
      .delete(` https://generateapi.techsnack.online/api/umesh/${delete_id}`, {
        headers: {
          Authorization: token,
        },
      })
      .then(() => {
        console.log("enter delete success");
        MyData();
      })
      .catch((error) => {
        console.log("error loading", error);
      });
  };
  const Editdata = (data) => {
    setini(data);
    setEditid(data._id);
    setEditid(data._id);
    setEditid(data._id);
  };
  return (
    <div>
      <Formik enableReinitialize initialValues={ini} onSubmit={Handelsumbit}>
        <Form>
          <Field name="name"></Field> <br />
          <br />
          <Field name="surname"></Field> <br />
          <br />
          <button type="submit">Submit</button>
        </Form>
      </Formik>
      <table border={11}>
        <tr>
          <td>Name</td>
          <td>Surname</td>
          <td>Delete</td>
          <td>Edit</td>
        </tr>

        {list.map((item, index) => (
          <tr>
            <td>{item.name}</td>
            <td>{item.surname}</td>
            <td>
              <button onClick={() => Deletedata(item._id)}>Delete</button>
            </td>
            <td>
              <button onClick={() => Editdata(item)}>Edit</button>
            </td>
          </tr>
        ))}
      </table>
    </div>
  );
};

export default Formikcrudapi;
