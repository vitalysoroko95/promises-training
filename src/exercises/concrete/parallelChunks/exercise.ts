
type Context = {
  postData: (data: string) => Promise<string>;
};

export default ({ postData }: Context) =>
  async (list: Array<string>) => {
    const maxChunkSize = 5;
    const result: Array<string> = [];
    for(let i = 0; i < list.length; i+=maxChunkSize){
     
     const res = await Promise.allSettled(list.slice(i, i+maxChunkSize).map((listItem)=>postData(listItem)))  
      result.push(...res.map(res => res.status === 'fulfilled' ? res.value : res.reason))
    }
 

    console.log('res', result)

    return result;
  };
