import {useState} from "react";
import axios from "axios";

function AddQuestion(){

    const [formData, setFormData] = useState({
        question : "",
        category : "",
        answer : "",
        explaination : "",
        confidence : 0
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) =>{
        setFormData({
            ...formData,
            [e.target.name] : e.target.value
        });
    };
    
    const handleSubmit = async(e)=>{
        console.log("Form Submitted", formData);
        e.preventDefault(); 
        setLoading(true);

        try{
            await axios.post("http://localhost:5000/questions", formData);
            alert("Added Successfully");

            setFormData({
                question : "",
                category : "",
                answer : "",
                explaination: "",
                confidence : 0
            });

        }catch(error){
            console.log(error);
            alert("Error in adding question", error);
        }

        setLoading(false);
    };


     return (
    <div>
      <h2>Add Question</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="question"
          placeholder="Enter Question"
          value={formData.question}
          onChange={handleChange}
        />

        <input
          type="text"
          name="category"
          placeholder="Enter Category"
          value={formData.category}
          onChange={handleChange}
        />

        <textarea
          name="answer"
          placeholder="Enter Answer"
          value={formData.answer}
          onChange={handleChange}
        />

        <textarea
          name="explaination"
          placeholder="Enter Explaination"
          value={formData.explaination}
          onChange={handleChange}
        />

        <input
          type="number"
          name="confidence"
          value={formData.confidence}
          onChange={handleChange}
        />

        <button type="submit" disabled={loading}>
          {loading ? "Adding..." : "Add Question"}
        </button>
      </form>
    </div>
  );
}


export default AddQuestion;