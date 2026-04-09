import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface DownloadEntry {
    contentId: ContentId;
    downloadedAt: Timestamp;
}
export type Timestamp = bigint;
export interface HistoryEntry {
    contentId: ContentId;
    viewedAt: Timestamp;
}
export type ContentId = bigint;
export interface CreateContentInput {
    title: string;
    coverImageBlob?: ExternalBlob;
    contentType: ContentType;
    fullText: string;
    author: string;
}
export interface FaqItem {
    id: FaqId;
    question: string;
    createdAt: Timestamp;
    answer: string;
}
export type UserId = Principal;
export interface ContentPublic {
    id: ContentId;
    title: string;
    coverImageBlob?: ExternalBlob;
    likeCount: bigint;
    contentType: ContentType;
    fullText: string;
    author: string;
    downloadCount: bigint;
    uploadedAt: Timestamp;
}
export interface CreateFaqInput {
    question: string;
    answer: string;
}
export type FaqId = bigint;
export interface UserProfile {
    name: string;
    profileImageBlob?: ExternalBlob;
}
export enum ContentType {
    dua = "dua",
    song = "song",
    poetry = "poetry"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    assignRole(user: UserId, role: UserRole): Promise<void>;
    createContent(input: CreateContentInput): Promise<ContentPublic>;
    createFaq(input: CreateFaqInput): Promise<FaqItem>;
    deleteContent(id: ContentId): Promise<void>;
    deleteFaq(id: FaqId): Promise<void>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getContent(id: ContentId): Promise<ContentPublic | null>;
    getDownloads(): Promise<Array<DownloadEntry>>;
    getFaq(id: FaqId): Promise<FaqItem | null>;
    getHistory(): Promise<Array<HistoryEntry>>;
    getLikedContentIds(): Promise<Array<ContentId>>;
    getUserProfile(userId: UserId): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    isContentLiked(id: ContentId): Promise<boolean>;
    likeContent(id: ContentId): Promise<void>;
    listContents(): Promise<Array<ContentPublic>>;
    listFaqs(): Promise<Array<FaqItem>>;
    recordDownload(id: ContentId): Promise<void>;
    recordView(id: ContentId): Promise<void>;
    saveCallerProfileImage(blob: ExternalBlob): Promise<void>;
    saveCallerUserProfile(name: string): Promise<void>;
    setCallerAsAdmin(pin: string): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    unlikeContent(id: ContentId): Promise<void>;
    updateContent(id: ContentId, input: CreateContentInput): Promise<{
        __kind__: "ok";
        ok: ContentPublic;
    } | {
        __kind__: "err";
        err: string;
    }>;
    updateFaq(id: FaqId, input: CreateFaqInput): Promise<FaqItem | null>;
}
