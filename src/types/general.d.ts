export type ResponseType<T> = {
  status: boolean;
  message: string;
  data: T;
};

export type SearchParamsType = {
  [key: string]: string | undefined;
};

export type ErrorResponseType = {
  code: number;
  message: string;
  errors?: {
    field: string;
    location: string;
    messages: string[];
  }[];
};
