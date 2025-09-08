
type Context = {
  postData: (data: string) => Promise<string>;
};

export default ({ postData }: Context) =>
  async (list: Array<string>) => {
    const result: string[] = [];
  for(let i = 0; i < list.length; i++){
      try {
        const res = await postData(list[i])
        result.push(res)
      } catch(e){
        result.push(String(e))
      }
    }
    return result;
  };
