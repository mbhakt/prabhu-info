import Debug "mo:core/Debug";
import Types "../types/enquiries";

module {
  public type Enquiry = Types.Enquiry;
  public type EnquiryId = Types.EnquiryId;
  public type SubmitResult = Types.SubmitResult;

  /// Validate and create a new Enquiry record.
  public func create(
    id : EnquiryId,
    name : Text,
    phone : Text,
    email : Text,
    company : Text,
    serviceRequired : Text,
    message : Text,
    timestamp : Int,
  ) : SubmitResult {
    ignore (id, name, phone, email, company, serviceRequired, message, timestamp);
    Debug.todo();
  };

  /// Return the total number of stored enquiries.
  public func count(enquiries : [Enquiry]) : Nat {
    ignore enquiries;
    Debug.todo();
  };
};
