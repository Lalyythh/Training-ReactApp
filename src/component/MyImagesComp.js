import React from "react";
//import Batman from "../shared/images/Batman.jpg"
//port Spiderman from "../shared/images/Spiderman.jpg"
//import Ironman from "../shared/images/Ironman.jpg"
import constData from "../shared/constant/constantfile";

const MyImagesComp = () => {
    const containerStyle = {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      gap: "20px", // Space between images
      flexWrap: "wrap", // Wrap images to the next line if needed
      marginTop: "20px",
    };
  
    const imageStyle = {
      width: "150px", // Set a fixed width for images
      height: "auto", // Maintain aspect ratio
      borderRadius: "10px", // Optional: Add rounded corners
      boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)", // Optional: Add shadow
    };
  
    return (
      <div style={containerStyle}>
        <img src={constData.Batman} alt="Batman" style={imageStyle} />
        <img src={constData.Spiderman} alt="Spiderman" style={imageStyle} />
        <img src={constData.Ironman} alt="Ironman" style={imageStyle} />
      </div>
    );
  };
  
export default MyImagesComp;