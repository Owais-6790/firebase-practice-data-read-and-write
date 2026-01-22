import React, { useEffect, useState } from "react";
import { DataSnapshot, get, getDatabase, ref, set } from "firebase/database";
import firebase from "../DB/firebase";

const db = getDatabase(firebase);

const usersRef = ref(db, "user");

const Profile = () => {
  const [data, setdata] = useState();
  console.log(data);

  const putdata = () => {
    set(ref(db, "user/info"), {
      Name: "Owais",
      age: 19,
      img: "https://avatars.githubusercontent.com/u/217888515?v=4",
      email: "owaisrehman6790@gmail.com",
    });
  };

  const getData = () => {
    get(usersRef)
      .then((snapshot) => {
        if (snapshot.exists()) {
          const data = snapshot.val();
          setdata(data);
        }
      })
      .catch((error) => {
        console.error(error.message);
      });
  };

  return (
    <>
      <h1>PROFILE</h1>
      <button onClick={putdata}>PUT DATA</button>
      <button onClick={getData}>GET DATA</button>
      <br />
      <img src={data?.info?.img} alt="loading" />
      <h1>Name :{data?.info?.Name || "LOADING"}</h1>
      <h1>Age :{data?.info?.age || "LOADING"}</h1>
      <h1>Email :{data?.info?.email || "LOADING"}</h1>
    </>
  );
};

export default Profile;
