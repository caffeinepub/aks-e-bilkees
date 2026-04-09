import Common "common";

module {
  public type HistoryEntry = {
    contentId : Common.ContentId;
    viewedAt : Common.Timestamp;
  };

  public type DownloadEntry = {
    contentId : Common.ContentId;
    downloadedAt : Common.Timestamp;
  };
};
