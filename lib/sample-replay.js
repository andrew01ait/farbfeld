export function replayController({length,render,schedule,clear,delay=1450,reduced=false}) {
  let index=length, active=false, visible=false, page=true, started=false, timer=null;
  const cancel=()=>{if(timer!==null)clear(timer);timer=null;};
  const paint=()=>render({index,active,animate:active&&visible&&page&&!reduced});
  const queue=()=>{
    cancel();
    if(active&&visible&&page) {
      timer=schedule(()=>{
        timer=null;
        index++;
        if(index>=length)active=false;
        paint();queue();
      },delay);
    }
  };
  const maybeStart=()=>{
    if(!started&&visible&&page&&!reduced){started=true;index=0;active=true;paint();}
    queue();
  };
  return {
    visibility(value){if(value!==visible){visible=value;maybeStart();}},
    pageVisible(value){if(value!==page){page=value;maybeStart();}},
    reduce(value){
      if(value===reduced)return;
      reduced=value;
      if(reduced){active=false;index=length;paint();}
      queue();
    },
    stop(){cancel();active=false;},
    toggle(){
      started=true;
      if(active){active=false;}else{if(index===length)index=0;active=true;}
      paint();queue();
    },
  };
}
