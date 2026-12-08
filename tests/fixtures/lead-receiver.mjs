import {createServer} from "node:http";
const values=new Map();
const set=(key,value,seconds)=>values.set(key,{value,expires:Date.now()+seconds*1000});
function get(key){
  const item=values.get(key);
  if (item && item.expires > Date.now()) return item.value;
  values.delete(key);
  return null;
}
createServer(async(request,response)=>{
  if (request.url === "/health") {response.end("ok");return;}
  response.setHeader("content-type","application/json");
  let body="";
  for await (const chunk of request) body+=chunk;
  const data=JSON.parse(body);
  if (request.url === "/leads"){
    if (request.headers.authorization !== "Bearer sandbox-receiver-token" || !request.headers["idempotency-key"]) {response.writeHead(401);response.end("{}");return;}
    response.writeHead(data.email.startsWith("reject") ? 503 : 201);
    response.end("{}");return;
  }
  if (request.headers.authorization !== "Bearer sandbox-redis-token") {response.writeHead(401);response.end("{}");return;}
  const [command,first,second,third,fourth,fifth]=data;
  let result;
  if (command === "GET") result=get(first);
  else if (command === "SET"){if (get(first) === null){set(first,second,fifth);result="OK";}else result=null;}
  else if (command === "EVAL" && first.includes("INCR")){
    result=Number(get(third))+1;
    set(third,result,Number(fourth));
  } else if (command === "EVAL" && get(third) === fourth){
    if (fifth === "accepted") set(third,"accepted",86400);
    else values.delete(third);
    result=1;
  } else result=0;
  response.end(JSON.stringify({result}));
}).listen(Number(process.env.TEST_FIXTURE_PORT ?? 3011),"127.0.0.1");

