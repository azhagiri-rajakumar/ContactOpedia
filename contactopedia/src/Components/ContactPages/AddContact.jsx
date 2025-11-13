import { useState } from "react";

function AddContact() {
  const [messages, setMessages] = useState({
    errorMessage: "",
    successMessage: "",
  });

  function handleAddContactForm(e) {
    const formData = new FormData(e.target);
    const contactData = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
    };
  }

  return (
    <div className="border col-12 text-white p-2">
      <form action={handleAddContactForm}>
        <div className="row p-2">
          <div className="col-12 text-white-50 text-center h5">
            Add a new Contact
          </div>
          <div className="col-12 col-md-4 p-1">
            <input
              className="form-control form-control-sm"
              placeholder="Name..."
              name="name"
            />
          </div>
          <div className="col-12 col-md-4 p-1">
            <input
              className="form-control form-control-sm"
              placeholder="Email..."
              name="email"
            />
          </div>
          <div className="col-12 col-md-4 p-1">
            <input
              className="form-control form-control-sm"
              placeholder="Phone..."
              name="phone"
            />
          </div>

          {messages.successMessage && (
            <div className="col-12 text-center text-success">
              Success Message
            </div>
          )}
          {messages.errorMessage && (
            <div className="col-12 text-center text-danger">Error Message</div>
          )}
          <div className="col-12">
            <button className="btn btn-primary btn-sm form-control">
              Create
            </button>
          </div>
          <div className="col-12">
            {/* <button className="btn btn-primary btn-sm form-control">
              Cancel
            </button> */}
          </div>
        </div>
      </form>
    </div>
  );
}

export default AddContact;
