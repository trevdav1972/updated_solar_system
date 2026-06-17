import React, { useState } from "react";
import { Ground } from "../objects/Ground";
import CameraControls from "../camera/CameraControls";
import { Stars } from "@react-three/drei";

const LanguageScene = () => {
  return (
    <>
      <CameraControls />
      <Stars radius={200} depth={50} count={5000} factor={4} saturation={0} fade speed={1} /> // adds starts to the scene can delete if you want deri has other things like this you can use under staging
      <Ground />
    </>
  );
};

export default LanguageScene;
