const SIZES=[1,10,20,50,100,200,500,1000,2000,3000,4000,5000,6000,8000,10000];
function worst(a){if(a.length<=1)return a;const L=[],R=[],n=a.length;a.forEach((x,i)=>((n-1-i)%2?L:R).push(x));return worst(L).concat(worst(R))}
function makeData(vals,n,c){const a=Array.from({length:n},(_,i)=>vals[i%vals.length]);let seed=42;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
if(c==='acak'){for(let i=n-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
a.sort((x,y)=>x-y);if(c==='hampir'&&n>1)for(let t=0;t<Math.floor(n*.05);t++){const i=Math.floor(rnd()*(n-1));[a[i],a[i+1]]=[a[i+1],a[i]]}return c==='buruk'?worst(a):a}
const asc=(x,y)=>x-y;
function measure(f,a){let reps=0,t=performance.now(),e;do{f(a,'v');reps++;e=performance.now()-t}while(e<10);return e/reps}
function run(vals,n,c){const a=makeData(vals,n,c).map(v=>({v})),F=[mergeSortRekursif,mergeSortIteratif],T=[[],[]];
F.forEach(f=>measure(f,a));for(let p=0;p<9;p++)for(const j of p%2?[1,0]:[0,1])T[j].push(measure(F[j],a));
const [tr,ti]=T.map(t=>t.sort(asc)[4]),C=F.map(f=>{jumlahPerbandingan=0;f(a,'v');return jumlahPerbandingan});return{n,tr,ti,cr:C[0],ci:C[1]}}
