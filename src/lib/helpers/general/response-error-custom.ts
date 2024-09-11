export class ResponseErrorCustom extends Error {
  status: boolean;
  response: Response;
  data: object | null;
  message: string;

  constructor(message: string, res: Response, data: object | null) {
    super();
    this.status = false;
    this.message = message;
    this.response = res;
    this.data = data || null;
  }
}
