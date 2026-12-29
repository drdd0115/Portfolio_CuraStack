import { isAxiosError } from "axios";

export const HTTP_STATUS = {
    NOT_FOUND: 404,
} as const;

type HttpStatus = (typeof HTTP_STATUS)[keyof typeof HTTP_STATUS];

/**
 * Axiosのエラーが、指定されたHTTPステータスに該当するか判定する。
 */
export function isHttpStatusError(error: unknown, expectedStatus: HttpStatus): boolean {
    return (
        isAxiosError(error) && error.response?.status === expectedStatus
    );
}
