import {SCENES} from '../data/scenes';
import {Act0Hook} from '../acts/act0/Act0Hook';
import {Act1Frame} from '../acts/act1/scenes/Act1Secret';
import {DailyFrame} from '../acts/act2/scenes/Act2Daily';
import {RevealFrame} from '../acts/act3/scenes/Act3Reveal';
import {SnowFrame} from '../acts/act4/Act4Snow';

const casts={
  'act-0-hook':Act0Hook,'act-1-secret':Act1Frame,'act-2-daily':DailyFrame,
  'act-3-reveal':RevealFrame,'act-4-snow':SnowFrame,
} as const;
export function Stage({frame}:{frame:number}){
  const scene=SCENES.find(s=>frame>=s.startFrame && frame<s.endFrame);
  if(!scene)return null;
  const Cast=casts[scene.id];
  return <div data-act={scene.id} style={{width:'100%',height:'100%'}}>
    <Cast key={scene.id} frame={frame-scene.startFrame}/>
  </div>;
}
