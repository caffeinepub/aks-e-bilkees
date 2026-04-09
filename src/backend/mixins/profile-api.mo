import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import Storage "mo:caffeineai-object-storage/Storage";
import ProfileTypes "../types/profile";
import ProfileLib "../lib/profile";
import Common "../types/common";

mixin (
  accessControlState : AccessControl.AccessControlState,
  userProfiles : ProfileLib.State,
) {
  public query ({ caller }) func getCallerUserProfile() : async ?ProfileTypes.UserProfile {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    ProfileLib.getProfile(userProfiles, caller);
  };

  public shared ({ caller }) func saveCallerUserProfile(name : Text) : async () {
    // Auto-assign #user role on first login if caller has no role yet
    if (not AccessControl.hasPermission(accessControlState, caller, #user) and not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      accessControlState.userRoles.add(caller, #user);
    };
    if (not AccessControl.hasPermission(accessControlState, caller, #user) and not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized");
    };
    ProfileLib.saveProfile(userProfiles, caller, name);
  };

  public shared ({ caller }) func saveCallerProfileImage(blob : Storage.ExternalBlob) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    ProfileLib.saveProfileImage(userProfiles, caller, blob);
  };

  public query ({ caller }) func getUserProfile(userId : Common.UserId) : async ?ProfileTypes.UserProfile {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    ProfileLib.getProfile(userProfiles, userId);
  };

  public shared ({ caller }) func assignRole(user : Common.UserId, role : AccessControl.UserRole) : async () {
    AccessControl.assignRole(accessControlState, caller, user, role);
  };

  // Elevate caller to admin role by providing the admin PIN.
  // Works even if caller already has a #user role (e.g. after saveCallerUserProfile).
  // Multiple devices / principals can become admin by knowing the PIN.
  public shared ({ caller }) func setCallerAsAdmin(pin : Text) : async { #ok : (); #err : Text } {
    if (pin != "09186114") {
      return #err("Invalid PIN");
    };
    if (caller.isAnonymous()) {
      return #err("Anonymous callers cannot become admin");
    };
    // Overwrite any existing role with #admin and mark adminAssigned
    accessControlState.userRoles.add(caller, #admin);
    accessControlState.adminAssigned := true;
    #ok(());
  };
};
