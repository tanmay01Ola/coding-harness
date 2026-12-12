import type{ ResponsesRequestToolFunction } from "@openrouter/sdk/models"
export const tool : ResponsesRequestToolFunction[] =[{
    type :  "function",
    name : "executeCommand",
    parameters : {
        type : 'object',
        properties : {
            command : {
                type : 'string',
                description : "the command which is to be executed"
            }
        }
        ,required : ['command']
    }
}]


export const executeCommand  =async  (command : string)=>{
    try {
        console.log("executeCOMMAND RAN " + command)
    const result =  Bun.spawn({
        cmd : ["bash","-c",command],
        stderr : "pipe",
        stdout :"pipe"
        })
        const output = await result.stdout.text();
        const err = await result.stdout.text();
        const exitcode =await result.exited;
        if(exitcode ===0){
                    return {
            output : output,
            error : ""
        }
    }
        else {
            return {
                output : "",
                error : err
            }
        }
    } catch(err){
        return {
            output : '',
          error :   err instanceof Error ? err : String(err),
          exitcode : null 
        }
    }
}
