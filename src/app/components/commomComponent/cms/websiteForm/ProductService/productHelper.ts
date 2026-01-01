
export const getUpdatedSequence = (id:number,TargetId:number,startIndex:number,endIndex:number,data:any)=>{
  var updatedSequence=[];
  if(startIndex<endIndex){
      for(let i=0;i<data.length;i++){
        if(data[i].id == id){
          updatedSequence.push({...data[i],sequence:endIndex})
        }
        else if(i > startIndex && i < endIndex || data[i].id == TargetId){
          updatedSequence.push({...data[i],sequence:data[i].sequence-1})  
        }
        else{
          updatedSequence.push({...data[i]})  
        }

      } 
    }
    else{
      for(let i=0;i<data.length;i++){
        if(data[i].id == id){
          updatedSequence.push({...data[i],sequence:endIndex})
        }
        else if(i > endIndex && i< startIndex || data[i].id == TargetId){
          updatedSequence.push({...data[i],sequence:data[i].sequence+1})  
        }
        else{
          updatedSequence.push({...data[i]})  
        }
      } 
    }

    return updatedSequence;
}