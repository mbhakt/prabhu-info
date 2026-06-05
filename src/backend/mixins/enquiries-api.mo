import Debug "mo:core/Debug";
import Types "../types/enquiries";

mixin (enquiries : { var items : [Types.Enquiry]; var nextId : Nat }) {
  /// Submit a new contact form enquiry with input validation.
  public shared func submitEnquiry(
    name : Text,
    phone : Text,
    email : Text,
    company : Text,
    service : Text,
    message : Text,
  ) : async Types.SubmitResult {
    ignore (name, phone, email, company, service, message);
    Debug.todo();
  };

  /// Return total number of submitted enquiries (public read for stats display).
  public query func getEnquiryCount() : async Nat {
    Debug.todo();
  };
};
