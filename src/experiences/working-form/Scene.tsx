import { useEffect, useMemo, useRef, useState } from 'react';
import type { RefObject } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { PerspectiveCamera } from '@react-three/drei';
import { Group, MeshStandardMaterial } from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { createStackAtlas } from './stackAtlas';
import type { StackAtlas } from './stackAtlas';
import { stack } from '../../data/stack';
import type { FormInput } from './WorkingForm';
import { advanceField, createField, fieldMotion } from './fieldPhysics';
import { tagShape } from './tagCollisions';

interface SceneProps { input: RefObject<FormInput>; active: boolean; bindInvalidate: (fn: (()=>void)|null)=>void; onReady:()=>void; onFailure:()=>void; }

function InterfaceField({input,bindInvalidate,onReady,onFailure}:Omit<SceneProps,'active'>) {
 const groups=useRef<(Group|null)[]>([]);
 const first=useRef(true);
 const [atlas,setAtlas]=useState<StackAtlas|null>(null);
 useEffect(()=>{let disposed=false;let owned:StackAtlas|undefined;void createStackAtlas().then(result=>{if(disposed){result.dispose();return;}owned=result;setAtlas(result);}).catch(()=>{if(!disposed)onFailure();});return()=>{disposed=true;owned?.dispose();};},[]);
 const {invalidate,gl,viewport}=useThree();
 const geometry=useMemo(()=>new RoundedBoxGeometry(1,1,1,2,0.09),[]);
 const materials=useMemo(()=>({blue:new MeshStandardMaterial({color:'#2756ed',roughness:0.83,metalness:0}),white:new MeshStandardMaterial({color:'#e2e6ed',roughness:0.85,metalness:0}),black:new MeshStandardMaterial({color:'#343b4a',roughness:0.9,metalness:0})}),[]);
 const field=useMemo(createField,[]);
 const {tiles}=field;
 useEffect(()=>{bindInvalidate(invalidate);const canvas=gl.domElement;const lost=(event:Event)=>{event.preventDefault();onFailure();};canvas.addEventListener('webglcontextlost',lost);return()=>{bindInvalidate(null);canvas.removeEventListener('webglcontextlost',lost);};},[bindInvalidate,invalidate,gl,onFailure]);
 useEffect(()=>()=>{geometry.dispose();Object.values(materials).forEach(material=>material.dispose());},[geometry,materials]);
 useFrame((_state,delta)=>{
  advanceField(field,delta,{
   x:input.current.x*viewport.width/2,
   y:-input.current.y*viewport.height/2,
   hover:input.current.hover,
   depthShift:input.current.progress*1.3,
  });
  field.bodies.forEach((body,i)=>{const group=groups.current[i];if(!group)return;
   group.position.set(body.position.x,body.position.y,body.position.z-input.current.progress*1.3);
   group.rotation.set(body.rotation.x,body.rotation.y,body.rotation.z);
  });
  if(first.current && atlas){first.current=false;onReady();}
  // Continuous only while visible; simulation time freezes when the renderer stops.
  invalidate();
 });
 return <group>{tiles.map((tile,i)=>{
  const base=i%5<2?materials.white:i%5===2?materials.black:materials.blue;
  return <group key={i} ref={node=>{groups.current[i]=node;}} scale={tile.scale}>
   <mesh geometry={geometry} material={base} scale={[tagShape.width,tagShape.height,tagShape.depth]}/>
   {atlas && <mesh geometry={atlas.geometries[(base===materials.white?0:stack.length)+(i%stack.length)]} material={atlas.material} position={[0,0,tagShape.faceZ]} />}
  </group>;
 })}</group>;
}
export default function Scene(props:SceneProps){return <div className="form-canvas" aria-hidden="true"><Canvas frameloop={props.active?'demand':'never'} dpr={[1,1.5]} gl={{alpha:true,antialias:true,powerPreference:'low-power'}} fallback={null}><PerspectiveCamera makeDefault position={[0,0,fieldMotion.cameraZ]} fov={39}/><ambientLight intensity={0.8}/><hemisphereLight args={['#ffffff','#1a2238',1.3]}/><directionalLight position={[-4,6,7]} intensity={2}/><InterfaceField input={props.input} bindInvalidate={props.bindInvalidate} onReady={props.onReady} onFailure={props.onFailure}/></Canvas></div>;}
