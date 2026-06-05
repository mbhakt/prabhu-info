import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type SubmitResult = {
    __kind__: "ok";
    ok: EnquiryId;
} | {
    __kind__: "err";
    err: string;
};
export type EnquiryId = bigint;
export interface backendInterface {
    getEnquiryCount(): Promise<bigint>;
    submitEnquiry(name: string, phone: string, email: string, company: string, service: string, message: string): Promise<SubmitResult>;
}
