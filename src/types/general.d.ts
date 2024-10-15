export type ResponseType<T> = {
  status: boolean;
  message: string;
  data: T;
};

export type SearchParamsType = {
  [key: string]: string | undefined;
};
