import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Iter "mo:core/Iter";
import ContentTypes "../types/content";
import Common "../types/common";

module {
  public type State = {
    contents : Map.Map<Common.ContentId, ContentTypes.Content>;
    nextId : List.List<Nat>;
  };

  public func toPublic(c : ContentTypes.Content) : ContentTypes.ContentPublic {
    {
      id = c.id;
      title = c.title;
      author = c.author;
      contentType = c.contentType;
      fullText = c.fullText;
      coverImageBlob = c.coverImageBlob;
      uploadedAt = c.uploadedAt;
      likeCount = c.likeCount;
      downloadCount = c.downloadCount;
    };
  };

  public func listAll(state : State) : [ContentTypes.ContentPublic] {
    state.contents.entries().map<(Common.ContentId, ContentTypes.Content), ContentTypes.ContentPublic>(
      func((_, c)) { toPublic(c) },
    ).toArray();
  };

  public func getById(
    state : State,
    id : Common.ContentId,
  ) : ?ContentTypes.ContentPublic {
    switch (state.contents.get(id)) {
      case (?c) { ?toPublic(c) };
      case null { null };
    };
  };

  public func create(
    state : State,
    input : ContentTypes.CreateContentInput,
  ) : ContentTypes.ContentPublic {
    let id = state.nextId.at(0);
    state.nextId.put(0, id + 1);
    let content : ContentTypes.Content = {
      id;
      title = input.title;
      author = input.author;
      contentType = input.contentType;
      fullText = input.fullText;
      coverImageBlob = input.coverImageBlob;
      uploadedAt = Time.now();
      var likeCount = 0;
      var downloadCount = 0;
    };
    state.contents.add(id, content);
    toPublic(content);
  };

  public func deleteContent(
    state : State,
    id : Common.ContentId,
  ) : () {
    state.contents.remove(id);
  };

  public func update(
    state : State,
    id : Common.ContentId,
    input : ContentTypes.CreateContentInput,
  ) : ?ContentTypes.ContentPublic {
    switch (state.contents.get(id)) {
      case (?existing) {
        let updated : ContentTypes.Content = {
          id = existing.id;
          uploadedAt = existing.uploadedAt;
          var likeCount = existing.likeCount;
          var downloadCount = existing.downloadCount;
          title = input.title;
          author = input.author;
          contentType = input.contentType;
          fullText = input.fullText;
          coverImageBlob = input.coverImageBlob;
        };
        state.contents.add(id, updated);
        ?toPublic(updated);
      };
      case null { null };
    };
  };

  public func incrementLike(
    state : State,
    id : Common.ContentId,
  ) : () {
    switch (state.contents.get(id)) {
      case (?c) { c.likeCount += 1 };
      case null {};
    };
  };

  public func decrementLike(
    state : State,
    id : Common.ContentId,
  ) : () {
    switch (state.contents.get(id)) {
      case (?c) {
        if (c.likeCount > 0) { c.likeCount -= 1 };
      };
      case null {};
    };
  };

  public func incrementDownload(
    state : State,
    id : Common.ContentId,
  ) : () {
    switch (state.contents.get(id)) {
      case (?c) { c.downloadCount += 1 };
      case null {};
    };
  };
};
