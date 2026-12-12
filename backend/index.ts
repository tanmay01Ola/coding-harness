import {client} from "./helper/client"
import type { InputsUnion1 } from "@openrouter/sdk/models";
import {tool , executeCommand} from "./helper/tool"
const input : InputsUnion1[] =[
    {
            role : "system",
            content : "You are a coding assistant. Your name is JAAT "        
    },
    {
        role : "user",
        content : "Make a new file named hello.ts and log hello in it"
    }
] 

while(1){
const response =await client.responses.send({
    responsesRequest : {
        model : "nvidia/nemotron-3-ultra-550b-a55b:free",
        input : input,
        tools : tool,
        stream : false
    }
})

input.push(...response.output)
const functionCalls = response.output.filter(p=> p.type === "function_call")
if(functionCalls.length === 0){
    const output = response.output.find(p => p.type === "message")?.content.find(p => p.type === "output_text")?.text
    input.push({
        role : "assistant",
        content : output
    })
    break
}
for(const functionCall of functionCalls){
   const payload = JSON.parse(functionCall.arguments)
    const command = payload.command;
     const output = await executeCommand(command);
     input.push({
        type : "function_call_output",
        callId : functionCall.callId,
       output : output.output,
     })
}
}