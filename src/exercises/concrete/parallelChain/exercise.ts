type Context = {
  firstStep: (data: string) => Promise<string>;
  secondStep: (data: string) => Promise<string>;
  thirdStep: (data: string) => Promise<string>;
};

export default ({ firstStep, secondStep, thirdStep }: Context) =>
  async (list: Array<string>) => {
  let result: Promise<string>[] = []
    for(let i =0; i< list.length; i ++){
    const chain = firstStep(list[i]).then(data=> secondStep(data)).then(data=>thirdStep(data));
      result.push(chain)
    }

  return Promise.all(result);
  };
