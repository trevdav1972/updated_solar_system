import { Box } from "@react-three/drei";
import { RigidBody, CuboidCollider } from "@react-three/rapier";

export const Ground = () => (
  <>
    <RigidBody type="fixed">
      <CuboidCollider position={[0, -10, 0]} args={[20, 0.5, 20]} />
    </RigidBody>
    <Box position={[0, -10, 0]} args={[40, 0.5, 40]}>
      <meshStandardMaterial attach="material" color="green" />
    </Box>
  </>
);
