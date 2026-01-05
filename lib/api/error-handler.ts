import { AxiosError } from "axios";

import { ApiError, ApiErrorCode } from "./types";

export class ApiException extends Error {
  public readonly status: number;
  public readonly code: ApiErrorCode;
  public readonly errors?: Record<string, string[]>;

  constructor(error: ApiError) {
    super(error.message);
    this.name = "ApiException";
    this.status = error.status;
    this.code = (error.code as ApiErrorCode) || ApiErrorCode.UNKNOWN;
    this.errors = error.errors;
  }
}

export function handleApiError(error: unknown): never {
  if (error instanceof AxiosError) {
    const status = error.response?.status || 0;
    const message = error.response?.data?.message || error.message;
    const errors = error.response?.data?.errors;

    let code: ApiErrorCode;

    if (!error.response) {
      code = ApiErrorCode.NETWORK_ERROR;
    } else if (error.code === "ECONNABORTED") {
      code = ApiErrorCode.TIMEOUT;
    } else {
      switch (status) {
        case 401:
          code = ApiErrorCode.UNAUTHORIZED;
          break;
        case 403:
          code = ApiErrorCode.FORBIDDEN;
          break;
        case 404:
          code = ApiErrorCode.NOT_FOUND;
          break;
        case 422:
          code = ApiErrorCode.VALIDATION_ERROR;
          break;
        case 500:
        case 502:
        case 503:
        case 504:
          code = ApiErrorCode.SERVER_ERROR;
          break;
        default:
          code = ApiErrorCode.UNKNOWN;
      }
    }

    throw new ApiException({ message, status, code, errors });
  }

  if (error instanceof Error) {
    throw new ApiException({
      message: error.message,
      status: 0,
      code: ApiErrorCode.UNKNOWN,
    });
  }

  throw new ApiException({
    message: "An unexpected error occurred",
    status: 0,
    code: ApiErrorCode.UNKNOWN,
  });
}
