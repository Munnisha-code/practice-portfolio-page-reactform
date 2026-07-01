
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
          <div  className = "container">

            <form className = "feedbackform">
                <label>
                     Name:
                       <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                       />
                </label> <br/><br />

      
              <label>
                  Email:
                   <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                    />
              </label>  <br/><br />

             <label>
                   Feedback:
                 <textarea
                    name="feedback"
                    value={formData.feedback}
                    onChange={handleChange}
                    rows="4"
                    cols="40"
                 />
              </label> <br/><br/>

            <button type ="submit"> Submit Form </button>

            </form>
          </div>
  );
};

export default FeedbackForm;