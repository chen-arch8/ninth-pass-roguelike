import {create,act} from './state.js';
import {staged} from './shots.js';
import {render} from './render.js';
let params=new URLSearchParams(location.search),seed=params.get('seed')||'7';let state=params.has('shot')?staged(seed,params.get('shot')):create(seed);render(state);window.addEventListener('keydown',e=>{if(e.key.toLowerCase()==='r'){seed=String(Math.floor(Math.random()*999999)+1);state=create(seed)}else act(state,e.key);render(state);if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' '].includes(e.key))e.preventDefault()});
