module.exports=code=>code
.replace(/months:opt\.from===ctx\.filter\.from&&opt\.to===ctx\.filter\.to\?ctx\.filter\.months:null,/g,'')
.replace("const priorRange=window.PFMonthSelection?.prior(f,C.previousRange(from,to,ctx.today,'realizado'))||C.previousRange(from,to,ctx.today,'realizado')","const priorRange=C.previousRange(from,to,ctx.today,'realizado')")
.replace("||!(window.PFMonthSelection?.contains(s.f,entered)??true)",'')
.replace("+(window.PFMonthSelection?.note(f)||'')",'')
.replace("+'</p></header>'+'<p><strong>Fonte:</strong> '","+'</p></header><p><strong>Fonte:</strong> '");
