function createBriefPolicy(){
  // The Rust module performs exact cover (unit costs) and evaluates each claim.
  // Fact labels below are annotations of the example's quotations, not text mining.
  if(typeof WebAssembly!=='object')return null
  let kernel
  try{
    const base64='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'
    const bytes=Uint8Array.from(atob(base64),c=>c.charCodeAt(0))
    kernel=new WebAssembly.Instance(new WebAssembly.Module(bytes)).exports
  }catch{return null}
  // The three fixtures annotate different sets of known facts. No free-text inference.
  const saidB=1,offlineB=2,offlineA=4,orderUpdated=8,linkedB=16,noLog=32
  const review=(idx,link,payoff,stale,route=0)=>{
    const supplement=[offlineB,linkedB|noLog,0][route]
    const candidate=[offlineA|offlineB,saidB|supplement,orderUpdated]
    const facts=[saidB,supplement]
    const need=candidate[idx]
    const masks=[facts[0],link?facts[1]:0]
    // A confirmed connection contradicts this negative claim. Retrieve that counterexample before asking for more evidence.
    if(!stale&&!link&&idx===0&&(supplement&linkedB))return {code:1,sources:[]}
    const proof=kernel.proof(need,masks[0]|(masks[1]<<8),0x0101,2)
    const code=kernel.decide(need,masks[0]|masks[1],facts[0]|facts[1],idx===0?candidate[1]:0,
                             7,stale?8:7,payoff,1,1)
    const sources=['E1','E2'].filter((_,i)=>(proof&(1<<i))!==0)
    if(code===5 && !proof)throw Error('Cannot commit an unsupported claim')
    return {code,sources}
  }
  review.explore=(cost,answer,budget=1)=>({net:kernel.ask_net(cost),route:kernel.story_route(cost,budget,answer)})
  review.skill=(wins,losses,errors,scope,fact)=>({p:kernel.sign_tail(wins,losses),result:kernel.skill_gate(wins,losses,errors,scope,fact)})
  review.cursor=(base,done,count)=>kernel.advance_cursor(base,done,count)
  return review
}
