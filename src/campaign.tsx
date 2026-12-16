import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, Audio, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {camera, reveal, progress} from './motion';

export type Brand={name:string; background:string; accent:string; text:string; logo?:string};
export type Campaign={template:'food'|'commerce'|'sports'; brand:Brand; headline:string; detail:string; cta:string; media:{kind:'image'|'video'; path:string}; duration:6|15|30; fit:'contain'|'cover'; audio?:string; captions?:{start:number;end:number;text:string}[]};

export const CampaignVideo:React.FC<Campaign>=(p)=>{
 const f=useCurrentFrame(), {width,height,fps,durationInFrames:total}=useVideoConfig();
 const wide=width>height, tall=height>width, base=Math.min(width,height), pad=base*.07;
 const {brand:b}=p;
 const ctaStart=Math.round(total*.65);
 const imageArea={position:'relative' as const,overflow:'hidden',width:wide?'48%':'100%',height:wide?'100%':tall?'52%':'47%',borderRadius:base*.035,background:b.background};
 const mediaStyle:React.CSSProperties={width:'100%',height:'100%',objectFit:p.fit,...camera(f,total)};
 const cap=p.captions?.find(c=>f/fps>=c.start&&f/fps<c.end);
 return <AbsoluteFill style={{background:b.background,color:b.text,fontFamily:'Arial, sans-serif',padding:pad,overflow:'hidden'}}>
   <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',height:base*.09,flexShrink:0}}>
     {b.logo?<Img src={staticFile(b.logo)} style={{maxWidth:base*.30,maxHeight:base*.075,objectFit:'contain'}}/>:<div style={{fontWeight:800,fontSize:base*.033,letterSpacing:2}}>{b.name}</div>}
     <div style={{width:base*.1,height:base*.012,background:b.accent,transform:'scaleX('+progress(f,0,20)+')'}}/>
   </div>
   <div style={{display:'flex',flexDirection:wide?'row':'column',flex:1,minHeight:0,alignItems:'center',justifyContent:'space-between',gap:base*.035,paddingTop:base*.025}}>
     <div style={imageArea}>
       {p.media.kind==='video'?<OffthreadVideo src={staticFile(p.media.path)} muted style={mediaStyle}/>:<Img src={staticFile(p.media.path)} style={mediaStyle}/>}
       {p.template==='sports'&&<div style={{position:'absolute',top:0,left:0,width:'100%',height:base*.012,background:b.accent}}/>}
     </div>
     <div style={{width:wide?'48%':'100%',display:'flex',flexDirection:'column',justifyContent:'center',gap:base*.025,flex:wide?undefined:1,minHeight:0}}>
       <div style={{fontSize:base*(p.template==='sports'?.080:.092),lineHeight:1.04,fontWeight:900,overflowWrap:'anywhere',...reveal(f,6)}}>{p.headline}</div>
       <div style={{fontSize:base*.040,lineHeight:1.16,...reveal(f,18)}}>{p.detail}</div>
       <div style={{display:'flex',alignItems:'center',alignSelf:'flex-start',background:b.accent,color:b.background,fontSize:base*.037,fontWeight:800,padding:base*.025,borderRadius:base*.01,...reveal(f,Math.max(28,ctaStart-18))}}>{p.cta}</div>
     </div>
   </div>
   {cap&&<div style={{position:'absolute',bottom:pad/3,left:pad,right:pad,textAlign:'center',fontSize:base*.03,background:'#000',color:'#fff'}}>{cap.text}</div>}
   {p.audio&&<Audio src={staticFile(p.audio)} volume={.85}/>}
 </AbsoluteFill>;
};
