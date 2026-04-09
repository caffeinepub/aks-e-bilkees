import Map "mo:core/Map";
import List "mo:core/List";
import Set "mo:core/Set";
import Time "mo:core/Time";
import Iter "mo:core/Iter";
import EngagementTypes "../types/engagement";
import Common "../types/common";

module {
  public type LikesState = Map.Map<Common.UserId, Set.Set<Common.ContentId>>;
  public type HistoryState = Map.Map<Common.UserId, List.List<EngagementTypes.HistoryEntry>>;
  public type DownloadsState = Map.Map<Common.UserId, List.List<EngagementTypes.DownloadEntry>>;

  // Returns true if newly liked (was not already liked)
  public func likeContent(
    likes : LikesState,
    userId : Common.UserId,
    contentId : Common.ContentId,
  ) : Bool {
    let userLikes = switch (likes.get(userId)) {
      case (?s) { s };
      case null {
        let s = Set.empty<Common.ContentId>();
        likes.add(userId, s);
        s;
      };
    };
    if (userLikes.contains(contentId)) {
      false;
    } else {
      userLikes.add(contentId);
      true;
    };
  };

  // Returns true if newly unliked (was liked before)
  public func unlikeContent(
    likes : LikesState,
    userId : Common.UserId,
    contentId : Common.ContentId,
  ) : Bool {
    switch (likes.get(userId)) {
      case (?userLikes) {
        if (userLikes.contains(contentId)) {
          userLikes.remove(contentId);
          true;
        } else {
          false;
        };
      };
      case null { false };
    };
  };

  public func isLiked(
    likes : LikesState,
    userId : Common.UserId,
    contentId : Common.ContentId,
  ) : Bool {
    switch (likes.get(userId)) {
      case (?userLikes) { userLikes.contains(contentId) };
      case null { false };
    };
  };

  public func getLikedContentIds(
    likes : LikesState,
    userId : Common.UserId,
  ) : [Common.ContentId] {
    switch (likes.get(userId)) {
      case (?userLikes) { userLikes.toArray() };
      case null { [] };
    };
  };

  public func recordView(
    history : HistoryState,
    userId : Common.UserId,
    contentId : Common.ContentId,
  ) : () {
    let userHistory = switch (history.get(userId)) {
      case (?h) { h };
      case null {
        let h = List.empty<EngagementTypes.HistoryEntry>();
        history.add(userId, h);
        h;
      };
    };
    userHistory.add({ contentId; viewedAt = Time.now() });
  };

  public func getHistory(
    history : HistoryState,
    userId : Common.UserId,
  ) : [EngagementTypes.HistoryEntry] {
    switch (history.get(userId)) {
      case (?userHistory) { userHistory.toArray() };
      case null { [] };
    };
  };

  public func recordDownload(
    downloads : DownloadsState,
    userId : Common.UserId,
    contentId : Common.ContentId,
  ) : () {
    let userDownloads = switch (downloads.get(userId)) {
      case (?d) { d };
      case null {
        let d = List.empty<EngagementTypes.DownloadEntry>();
        downloads.add(userId, d);
        d;
      };
    };
    userDownloads.add({ contentId; downloadedAt = Time.now() });
  };

  public func getDownloads(
    downloads : DownloadsState,
    userId : Common.UserId,
  ) : [EngagementTypes.DownloadEntry] {
    switch (downloads.get(userId)) {
      case (?userDownloads) { userDownloads.toArray() };
      case null { [] };
    };
  };
};
