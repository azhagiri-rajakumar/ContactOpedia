function AddContact() {
  function handleAddContactForm(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const contactData = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      newsletter: formData.get("newsletter") === "on",
      contactMethod: formData.get("contactMethod"),
      interests: formData.getAll("interests"),
    };
    console.log(contactData);
  }

  return (
    <div className="border col-12 text-white p-2">
      <form onSubmit={handleAddContactForm}>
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
          <div className="col-12 p-1">
            <label>
              <input type="checkbox" name="newsletter" /> Subscribe to
              newsletter
            </label>
          </div>
          <div className="col-12 p-1">
            Contact Method:
            <div>
              <label>
                <input
                  type="radio"
                  name="contactMethod"
                  value="email"
                  defaultChecked
                />{" "}
                Email
              </label>{" "}
              <label>
                <input
                  type="radio"
                  name="contactMethod"
                  value="phone"
                  defaultChecked
                />{" "}
                Phone
              </label>{" "}
              <label>
                <input
                  type="radio"
                  name="contactMethod"
                  value="none"
                  defaultChecked
                />{" "}
                None
              </label>{" "}
            </div>
          </div>
          <div className="col-12 p-1">
            Interests (Select any):
            <div>
              <label>
                <input type="checkbox" name="interests" value="sports" />
                {""}
                Sports
              </label>
              {""}
              <label>
                <input type="checkbox" name="interests" value="music" />
                {""}
                Music
              </label>
              {""}
              <label>
                <input type="checkbox" name="interests" value="movies" />
                {""}
                Movie
              </label>
              {""}
              <label>
                <input type="checkbox" name="interests" value="travel" />
                {""}
                Travel
              </label>
              {""}
            </div>
          </div>
          <div className="col-12 text-center text-success">Success Message</div>
          <div className="col-12 text-center text-danger">Error Message</div>
          <div className="col-12">
            <button
              type="submit"
              className="btn btn-primary btn-sm form-control"
            >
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
