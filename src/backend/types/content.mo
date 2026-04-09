import Storage "mo:caffeineai-object-storage/Storage";
import Common "common";

module {
  public type ContentType = { #poetry; #dua; #song };

  public type Content = {
    id : Common.ContentId;
    title : Text;
    author : Text;
    contentType : ContentType;
    fullText : Text;
    coverImageBlob : ?Storage.ExternalBlob;
    uploadedAt : Common.Timestamp;
    var likeCount : Nat;
    var downloadCount : Nat;
  };

  public type ContentPublic = {
    id : Common.ContentId;
    title : Text;
    author : Text;
    contentType : ContentType;
    fullText : Text;
    coverImageBlob : ?Storage.ExternalBlob;
    uploadedAt : Common.Timestamp;
    likeCount : Nat;
    downloadCount : Nat;
  };

  public type CreateContentInput = {
    title : Text;
    author : Text;
    contentType : ContentType;
    fullText : Text;
    coverImageBlob : ?Storage.ExternalBlob;
  };
};
