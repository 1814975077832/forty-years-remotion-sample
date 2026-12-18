import {useEffect,useState} from 'react';
import {AbsoluteFill,Audio,Sequence,cancelRender,continueRender,delayRender,useCurrentFrame} from 'remotion';
import {asset,preloadFilm} from './assets';
import {Stage} from './components/Stage';
import {SNOW,TOTAL_FRAMES,tracksFor,type SoundCue} from './data/scenes';

export type FilmProps={finaleOnly?:boolean};
function SoundClip({cue}:{cue:SoundCue}){
  const local=useCurrentFrame();
  const remaining=cue.endFrame-cue.frame-local;
  const gain=cue.gain*(cue.fadeOut?Math.max(0,Math.min(1,remaining/cue.fadeOut)):1);
  return <Audio src={asset(cue.file)} trimBefore={cue.sourceFrame} volume={gain} useWebAudioApi={cue.gain>1}/>;
}
export function Film({finaleOnly=false}:FilmProps){
  const localFrame=useCurrentFrame(),start=finaleOnly?SNOW.startFrame:0;
  const [handle]=useState(()=>delayRender('Opening the paper stage'));
  useEffect(()=>{
    let live=true;
    preloadFilm().then(()=>{if(live)continueRender(handle);}).catch(cancelRender);
    return ()=>{live=false;};
  },[handle]);
  return <AbsoluteFill style={{background:'#121216'}}>
    <Stage frame={localFrame+start}/>
    {tracksFor(start,TOTAL_FRAMES).map(t=><Sequence key={t.file+'@'+t.frame} from={t.frame} durationInFrames={t.endFrame-t.frame} layout="none">
      <SoundClip cue={t}/>
    </Sequence>)}
  </AbsoluteFill>;
}
