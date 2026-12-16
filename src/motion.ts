import {interpolate,Easing} from 'remotion';
export const progress=(frame:number,start:number,duration:number)=>interpolate(frame,[start,start+duration],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.out(Easing.cubic)});
export const reveal=(frame:number,start:number)=>({opacity:progress(frame,start,18),transform:'translateY('+((1-progress(frame,start,18))*48)+'px)'});
export const camera=(frame:number,total:number)=>({transform:'scale('+interpolate(frame,[0,total],[1,1.08],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})+')'});
