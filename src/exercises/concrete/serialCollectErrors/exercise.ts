type Context = {
  postData: (data: string) => Promise<string>;
};

export default ({ postData }: Context) =>
  async (list: Array<string>) => {
    const successes:string[] = [];
    const errors:string[] = [];

    for(let i = 0; i < list.length; i++){
      try {
        const res = await postData(list[i])
        successes.push(res)
      }catch (e) {
        errors.push(String(e))
      }

    }

    return {successes, errors}

  };
