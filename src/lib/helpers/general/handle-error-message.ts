import { ResponseType } from "@/types/general";
export const handleErrorMessage = (response: ResponseType<unknown>) => {
  console.log(response);
  if (!response || (response.code && response.code !== 200)) {
    const errors = response.errors
      ?.map((error) => `• ${error.messages.join(", ")}`)
      .join("\n");

    return errors ?? response?.message ?? "Action Failed: Unknown Error";
  }

  return false;
};
