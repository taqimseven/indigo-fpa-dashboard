import {ImageResponse} from "next/og";
export const size={width:64,height:64};export const contentType="image/png";
export default function Icon(){return new ImageResponse(<div style={{display:"flex",alignItems:"center",justifyContent:"center",background:"#6d46ed",borderRadius:16,width:"100%",height:"100%",color:"white",fontSize:36,fontWeight:800}}>I</div>,size)}
