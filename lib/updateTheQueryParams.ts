
export const createQueryStringBase =
  (originalSearchParams?: string) =>
  (
    searchParams: {
      name: string;
      value?: string | null;
    }[],
  ) => {
    const params = new URLSearchParams(originalSearchParams || "");

    searchParams.forEach(({ name, value }) => {
      if (value) {
        params.set(name, value);
      } else {
        params.delete(name);
      }
    });

    return params.toString();
  };

export const createQueryString = (
  params: Record<string, string | null | undefined>,
) => {
  const searchParams = Object.entries(params)
    .filter(([, value]) => Boolean(value))
    .map(([name, value]) => ({
      name,
      value: value as string,
    }));

  return createQueryStringBase()(searchParams);
};
