type Context = {
  getData: (data: string) => Promise<string>;
};

export default ({ getData }: Context) =>
  async (data: string) => {
    const errors = [];
    let retryCount = 3;

    for (let i = 0; i <= retryCount; i++) {
      try {
        return  await getData(data)
      } catch (e) {
      if (i === retryCount ) {
        errors.push(String(e))
        throw errors;
      } else {
        errors.push(String(e))
      }
    }
    }
  };
