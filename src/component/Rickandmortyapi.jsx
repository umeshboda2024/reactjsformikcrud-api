import axios from "axios";
import React, { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";

const Rickandmortyapi = () => {
  const [characters, setCharacters] = useState([]);
  const [locations, setLocations] = useState([]);
  const [episodes, setEpisodes] = useState([]);
  const [list, setlist] = useState([]);
  useEffect(() => {
    loadData();
  }, []);
  const loadData = () => {
    Promise.all([
      axios.get("https://rickandmortyapi.com/api/character"),
      axios.get("https://rickandmortyapi.com/api/location"),
      axios.get("https://rickandmortyapi.com/api/episode"),
    ])
      .then(([charRes, locRes, epiRes]) => {
        // console.log(epiRes)
        const chars = charRes.data.results;
        const locs = locRes.data.results;
        const epis = epiRes.data.results;

        setCharacters(chars);
        setLocations(locs);
        setEpisodes(epis);
        const finaldata = [
          ...chars.map((item) => ({
            category: "characters",
            url: "https://rickandmortyapi.com/api/character",
            id: item.id,
            name: item.name,
            status: item.status,
            image: item.image,
            status: item.status,
            species: item.species,
            Lastknownlocation: item.location.name,
            origin: item.origin.name,
            // Firstseenin:item.Firstseenin.name
          })),
          ...locs.map((item) => ({
            category: "characters",
            url: "https://rickandmortyapi.com/api/character",
            id: item.id,
            name: item.name,
            air_date: item.air_date,
            episode: item.episode,
            characters: item.characters,
            created: item.created,

            // residents:item.residents
          })),
          ...epis.map((item) => ({
            category: "characters",
            url: "https://rickandmortyapi.com/api/character",
            id: item.id,
            name: item.name,
            air_date: item.air_date,
            episode: item.episode,
            characters: item.characters,
            firstSeen: epiRes.data.name,
          })),
        ];
        setlist(finaldata);
      })
      .catch((error) => {
        console.log("Error loading data:", error);
      });

      
  };

  return (
    <div>
      {/* <table border={1}>
        <tr>
            <td>category</td>
            <td>url</td>
            <td>id</td>
            <td>name</td>
            <td>air_date</td>
            <td>episode</td>
            <td>characters</td>
        </tr>

        {
            list.map((item)=>{
                return(
                    <tr>
                        <td>{item.category}</td>
                        <td>{item.url}</td>
                        <td>{item.id}</td>
                        <td>{item.name}</td>
                        <td>{item.air_date}</td>
                        <td>{item.episode}</td>
                        <td>{item.characters}</td>
                    </tr>
                )
            })
        }
      </table> */}
      <Box sx={{ p: 3, backgroundColor: "rgb(39, 43, 51)" }}>
        <Typography variant="h4" sx={{ mb: 3 }}>
          The Rick and Morty API
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: 4,
            padding: 2,
          }}
        >
          {list.slice(0,6).map((item) => {
            return (
              // {limit}
              <Card
                key={item.id} 
                sx={{
                  width: "100%",
                  height: 280,
                  display: "flex",
                  flexDirection: "row",
                  overflow: "hidden",
                  borderRadius: 3,
                  backgroundColor: "#1e1f22",
                  boxShadow: 4,
                }}
              >
                <CardMedia
                  component="img"
                  // height="260"

                  // width="50%"
                  image={item.image}
                  alt={item.name}
                  sx={{
                    // display: "flex",
                    // flex: "wrap",
                    // flexDirection: "",

                    // borderRadius: 2,
                    // boxShadow: 3,
                    width: "60%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
                <CardContent
                  sx={{
                    width: "55%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    gap: 1,
                    color: "white",
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{ fontWeight: "bold", color: "white" }}
                  >
                    {item.name}
                  </Typography>
                  <Typography sx={{ color: "white" }}>
                    {" "}
                    {item.status}- {item.species}
                  </Typography>
                  {/* <Typography>unknown: {item.unknown}</Typography> */}
                  {/* <Typography>  {item.species}</Typography> */}
                  <Typography sx={{ color: "rgba(196, 192, 192, 0.6)" }}>
                    Lastknownlocation: <br />{" "}
                    <Typography sx={{ color: "rgba(253, 250, 250, 0.99)" }}>
                      {" "}
                      {item.Lastknownlocation}{" "}
                    </Typography>
                  </Typography>
                  <Typography sx={{ color: "rgba(196, 192, 192, 0.6)" }}>
                    First seen in: <br />{" "}
                    <Typography sx={{ color: "rgba(253, 250, 250, 0.99)" }}>
                      {item.origin}
                    </Typography>
                  </Typography>
                </CardContent>
              </Card>
            );
          })}
        </Box>
      </Box>
    </div>
  );
};

export default Rickandmortyapi;
