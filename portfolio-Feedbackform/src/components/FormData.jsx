
import { useState } from "react";

function FeedbackForm() {
  const [formData, setFormData] = useState({ name: "", email: "", feedback: "" });

  const handleChange = (ev) => {
  const { name, value } = ev.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };
     return (
          <div style={{ textAlign: "center", marginTop: "20px", backgroundcolor: "#6a8d62", }}>

            <form>
                <label>
                     Name:
                       <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                       />
                </label> <br /><br />

      
              <label>
                  Email:
                   <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                    />
              </label>  <br /><br />

             <label>
                   Feedback:
                 <textarea
                    name="feedback"
                    value={formData.feedback}
                    onChange={handleChange}
                    rows="4"
                    cols="40"
                 />
              </label>
            </form>
          </div>
  );
};

export default FeedbackForm;