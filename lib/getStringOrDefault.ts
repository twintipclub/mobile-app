export interface GetStringOrDefaultOptions<
  TValue = string,
  TReturn = TValue | string,
> {
  value?: TValue;
  defaultValue?: string;
  formatValue?: (value: TValue) => TReturn;
}

export const getStringOrDefault = <TValue = string, TReturn = TValue | string>({
  value,
  defaultValue = "N/A",
  formatValue = (value: TValue): TReturn => value,
}: GetStringOrDefaultOptions<TValue, TReturn>): TReturn => {
  return value ? formatValue(value) : defaultValue;
};
