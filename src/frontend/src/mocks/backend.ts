import type { backendInterface, ContentPublic, UserProfile, FaqItem, HistoryEntry, DownloadEntry, ContentId } from "../backend";
import { ContentType, UserRole } from "../backend";

const sampleContents: ContentPublic[] = [
  {
    id: BigInt(1),
    title: "The Nightingale's Song",
    fullText: "Pray the nightingale's song,\nWhen the night across strong,\nIn gardens of divine light,\nThe soul sings through the night.",
    author: "Bilkees",
    contentType: ContentType.poetry,
    likeCount: BigInt(42),
    downloadCount: BigInt(15),
    uploadedAt: BigInt(Date.now()) * BigInt(1_000_000),
  },
  {
    id: BigInt(2),
    title: "Divine Reflection",
    fullText: "Embrace a sincere divine reflection,\nAnd hear the divine direction,\nIn every breath a prayer,\nIn every moment, God's care.",
    author: "Bilkees",
    contentType: ContentType.poetry,
    likeCount: BigInt(38),
    downloadCount: BigInt(12),
    uploadedAt: BigInt(Date.now()) * BigInt(1_000_000),
  },
  {
    id: BigInt(3),
    title: "Whispers of the Soul",
    fullText: "Whispers dance of your soul,\nHear the whispers of the whole,\nIn silence find the truth,\nIn faith reclaim your youth.",
    author: "Bilkees",
    contentType: ContentType.dua,
    likeCount: BigInt(56),
    downloadCount: BigInt(20),
    uploadedAt: BigInt(Date.now()) * BigInt(1_000_000),
  },
  {
    id: BigInt(4),
    title: "A Prayer for Peace",
    fullText: "May our hearts find peace,\nPen for grace, a prayer for peace,\nIn your mercy shelter us,\nIn your love embrace us.",
    author: "Bilkees",
    contentType: ContentType.dua,
    likeCount: BigInt(71),
    downloadCount: BigInt(33),
    uploadedAt: BigInt(Date.now()) * BigInt(1_000_000),
  },
  {
    id: BigInt(5),
    title: "Beloved's Gaze",
    fullText: "Beloved's gaze is the last of him,\nAnd decades the relative of time,\nIn love's eternal ocean,\nSoul finds its devotion.",
    author: "Bilkees",
    contentType: ContentType.song,
    likeCount: BigInt(29),
    downloadCount: BigInt(8),
    uploadedAt: BigInt(Date.now()) * BigInt(1_000_000),
  },
  {
    id: BigInt(6),
    title: "The Garden of Remembrance",
    fullText: "The garden of Remembrance,\nNow slight the gardens all abandoned,\nIn every flower His name,\nIn every leaf His fame.",
    author: "Bilkees",
    contentType: ContentType.poetry,
    likeCount: BigInt(44),
    downloadCount: BigInt(18),
    uploadedAt: BigInt(Date.now()) * BigInt(1_000_000),
  },
];

const mockProfile: UserProfile = {
  name: "Bilkees",
};

const mockFaqs: FaqItem[] = [
  {
    id: BigInt(1),
    question: "What is Aks-e-Bilkees?",
    answer: "Aks-e-Bilkees is a premium spiritual poetry and dua app offering a curated collection of spiritual content.",
    createdAt: BigInt(Date.now()) * BigInt(1_000_000),
  },
  {
    id: BigInt(2),
    question: "How do I download content?",
    answer: "Tap the download icon on any content card to save it for offline reading.",
    createdAt: BigInt(Date.now()) * BigInt(1_000_000),
  },
];

export const mockBackend: backendInterface = {
  _immutableObjectStorageBlobsAreLive: async (hashes) => hashes.map(() => true),
  _immutableObjectStorageBlobsToDelete: async () => [],
  _immutableObjectStorageConfirmBlobDeletion: async () => undefined,
  _immutableObjectStorageCreateCertificate: async () => ({ method: "mock", blob_hash: "" }),
  _immutableObjectStorageRefillCashier: async () => ({}),
  _immutableObjectStorageUpdateGatewayPrincipals: async () => undefined,
  _initializeAccessControl: async () => undefined,
  assignCallerUserRole: async () => undefined,
  assignRole: async () => undefined,
  createContent: async (input) => ({
    id: BigInt(7),
    title: input.title,
    fullText: input.fullText,
    author: input.author,
    contentType: input.contentType,
    likeCount: BigInt(0),
    downloadCount: BigInt(0),
    uploadedAt: BigInt(Date.now()) * BigInt(1_000_000),
  }),
  createFaq: async (input) => ({
    id: BigInt(3),
    question: input.question,
    answer: input.answer,
    createdAt: BigInt(Date.now()) * BigInt(1_000_000),
  }),
  deleteContent: async () => undefined,
  deleteFaq: async () => undefined,
  getCallerUserProfile: async () => mockProfile,
  getCallerUserRole: async () => UserRole.user,
  getContent: async (id) => sampleContents.find((c) => c.id === id) ?? null,
  getDownloads: async (): Promise<Array<DownloadEntry>> => [
    { contentId: BigInt(1), downloadedAt: BigInt(Date.now()) * BigInt(1_000_000) },
    { contentId: BigInt(3), downloadedAt: BigInt(Date.now()) * BigInt(1_000_000) },
  ],
  getFaq: async (id) => mockFaqs.find((f) => f.id === id) ?? null,
  getHistory: async (): Promise<Array<HistoryEntry>> => [
    { contentId: BigInt(1), viewedAt: BigInt(Date.now()) * BigInt(1_000_000) },
    { contentId: BigInt(2), viewedAt: BigInt(Date.now()) * BigInt(1_000_000) },
    { contentId: BigInt(4), viewedAt: BigInt(Date.now()) * BigInt(1_000_000) },
  ],
  getLikedContentIds: async (): Promise<Array<ContentId>> => [BigInt(2), BigInt(5)],
  getUserProfile: async () => mockProfile,
  isCallerAdmin: async () => false,
  isContentLiked: async () => false,
  likeContent: async () => undefined,
  listContents: async () => sampleContents,
  listFaqs: async () => mockFaqs,
  recordDownload: async () => undefined,
  recordView: async () => undefined,
  saveCallerProfileImage: async () => undefined,
  saveCallerUserProfile: async () => undefined,
  unlikeContent: async () => undefined,
  updateFaq: async (id, input) => ({
    id,
    question: input.question,
    answer: input.answer,
    createdAt: BigInt(Date.now()) * BigInt(1_000_000),
  }),
  setCallerAsAdmin: async (pin) => {
    if (pin === "09186114") return { __kind__: "ok" as const, ok: null };
    return { __kind__: "err" as const, err: "Invalid PIN" };
  },
  updateContent: async (id, input) => {
    const existing = sampleContents.find((c) => c.id === id);
    if (!existing) return { __kind__: "err" as const, err: "Content not found" };
    return {
      __kind__: "ok" as const,
      ok: {
        id,
        title: input.title,
        fullText: input.fullText,
        author: input.author,
        contentType: input.contentType,
        likeCount: existing.likeCount,
        downloadCount: existing.downloadCount,
        uploadedAt: existing.uploadedAt,
      },
    };
  },
};
