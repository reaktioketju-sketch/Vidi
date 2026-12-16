import React from 'react';
import {registerRoot, Composition, AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring} from 'remotion';
import {CampaignVideo, Campaign} from './campaign';
type Props={headline:string; subtitle:string; accent:string};
const Promo:React.FC<Props>=({headline,subtitle,accent})=>{
 const frame=useCurrentFrame(); const {fps}=useVideoConfig();
 const enter=spring({frame,fps,config:{damping:18}});
 const opacity=interpolate(frame,[0,15,430,449],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
 return <AbsoluteFill style={{background:'#101820',color:'white',fontFamily:'Arial',justifyContent:'center',alignItems:'center',padding:'8%',textAlign:'center',opacity}}>
 <div style={{width:100,height:8,background:accent,marginBottom:36,transform:'scaleX('+enter+')'}}/>
 <div style={{fontSize:88,fontWeight:800,transform:'translateY('+((1-enter)*70)+'px)'}}>{headline}</div>
 <div style={{fontSize:42,marginTop:30}}>{subtitle}</div>
 </AbsoluteFill>;
};
const defaults={headline:'VIDI Motion Studio',subtitle:'Motion graphics test',accent:'#ffb547'};
const campaignDefaults:Campaign={template:'food',brand:{name:'DEMO KITCHEN',background:'#181510',accent:'#ffcf69',text:'#fff7ed'},headline:'Burger Friday',detail:'Fresh from the grill',cta:'See the menu',media:{kind:'image',path:'demo/food.svg'},duration:6,fit:'contain'};
const formats:[number,number,string][]=[[1080,1080,'CampaignSquare'],[1080,1920,'CampaignVertical'],[1920,1080,'CampaignWide']];
const Root=()=> <>{[[1080,1080,'Promo'],[1080,1920,'PromoVertical'],[1920,1080,'PromoWide']].map(([w,h,id])=><Composition key={String(id)} id={String(id)} component={Promo} width={Number(w)} height={Number(h)} fps={30} durationInFrames={450} defaultProps={defaults}/>)}{formats.map(([width,height,id])=><Composition key={id} id={id} component={CampaignVideo} width={width} height={height} fps={30} durationInFrames={180} defaultProps={campaignDefaults} calculateMetadata={({props})=>({durationInFrames:props.duration*30})}/>)}</>;
registerRoot(Root);
