import type { ReactNode, CSSProperties } from "react";
export function ScaledFigure({width,height,children}:{width:number;height:number;children:ReactNode}) {
 return <div className="xreal-figure" style={{width:"100%",maxWidth:width,aspectRatio:`${width}/${height}`,position:"relative",overflow:"hidden",alignSelf:"center",containerType:"inline-size"}}><div className="xreal-figure-canvas" style={{width,height,position:"absolute",left:0,top:0,transform:`scale(calc(100cqw / ${width}px))`,transformOrigin:"top left"} as CSSProperties}>{children}</div></div>;
}
