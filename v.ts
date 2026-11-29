let fails=0;
export const describe=(n:string,f:()=>void)=>{f(); console.log(fails?`FAIL ${fails}`:"ALL OK");};
export const it=(n:string,f:()=>void)=>{try{f();console.log("ok",n)}catch(e:any){fails++;console.log("FAIL",n,e.message)}};
const eq=(a:any,b:any)=>JSON.stringify(a)===JSON.stringify(b);
export const expect=(a:any)=>({toBe:(b:any)=>{if(a!==b)throw new Error(`${a} !== ${b}`)},toEqual:(b:any)=>{if(!eq(a,b))throw new Error(`${JSON.stringify(a)} != ${JSON.stringify(b)}`)},toBeNull:()=>{if(a!==null)throw new Error(`${a} not null`)},toMatch:(r:RegExp)=>{if(!r.test(a))throw new Error(`${a} !~ ${r}`)},toThrow:()=>{let t=false;try{a()}catch{t=true}if(!t)throw new Error('no throw')},toBeLessThan:(b:number)=>{if(!(a<b))throw new Error(a+' !< '+b)},toMatchObject:(o:any)=>{for(const k in o)if(a[k]!==o[k])throw new Error(`${JSON.stringify(a)} lacks ${k}`)}});
