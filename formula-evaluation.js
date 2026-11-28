// 共用逐期核驗：每條運算支線獨立統計，不繼承母公式成績。
(function(root){'use strict';
function evaluate(samples,outputs,max){
 const evidence=samples.map(sample=>{const candidates=[...new Set(outputs(sample))].filter(n=>Number.isInteger(n)&&n>=1&&n<=max);return {...sample,outputs:candidates,hit:sample.opened.some(n=>candidates.includes(n))};});
 const hits=evidence.filter(e=>e.hit).length,recent=evidence.slice(-3);
 return {samples:evidence.length,hits,misses:evidence.length-hits,rate:evidence.length?hits/evidence.length:null,recentHits:recent.filter(e=>e.hit).length,recentSamples:recent.length,eligible:evidence.length>=3&&hits>=3,evidence};
}
root.FormulaEvaluation={evaluate};
})(globalThis);

