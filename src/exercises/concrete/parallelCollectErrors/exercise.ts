import {result} from "lodash";

type Context = {
  postData: (data: string) => Promise<string>;
};

export default ({ postData }: Context) =>
  async (list: Array<string>) => {
  const chain: Array<Promise<string>> = [];
  const errors: Array<string> = [];
  const successes: Array<string> = [];

    for(let i = 0; i < list.length; i++) {
      chain.push(postData(list[i]))
    }

    const results = await Promise.allSettled(chain)

    results.forEach((result)=> {
      if(result.status === 'fulfilled'){

        successes.push(result.value)
    } if(result.status === 'rejected') {

      errors.push(String(result.reason))
    }})

    return {successes, errors}

  };
