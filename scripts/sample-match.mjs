import {writeFileSync} from 'node:fs';
import {BOARD, STARS, LABELS, createGame, rollGame, findMove, applyMove} from '../public/game/engine.js';

// Editorial replay: three complete turns of a real two-player Classic match.
export function sampleMatch(){
  const names=['Anna','Ben'];
  const recipe=[
    [[1,2,3,2,3,1],['y','b']],
    [[0,2,4,3,1,2],['g','o']],
    [[4,2,1,2,4,1],['b','y']],
  ];
  let game=createGame(names,'local',[],{boardId:'classic'});
  const moves=[];
  for(const [dice,colors] of recipe){
    let die=0;
    game=rollGame(game,()=>dice[die++]);
    const round=game.round;
    for(const [i,pid] of [game.active,1-game.active].entries()){
      const move=findMove(game,pid,{color:colors[i]});
      if(!move)throw Error('The rules no longer permit the sample move.');
      moves.push({round,pid,color:move.color,label:LABELS[move.color],cells:move.cells});
      game=applyMove(game,pid,move);
    }
  }
  return {names,board:BOARD,stars:STARS,moves};
}
if(process.argv.includes('--write'))writeFileSync(new URL('../lib/sample-match.json',import.meta.url),JSON.stringify(sampleMatch(),null,2)+'\n');
