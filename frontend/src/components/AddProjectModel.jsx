import { useState } from "react";
import styles from "./AddProjectModel.module.css"
import { X } from "lucide-react";
import api from "../api/api"
const categories = [
  
  "Web Development",
  "UI/UX Design",
  "Mobile Development",
  "Content Writing",
];

function AddProjectModel({setIsModelOpen}){
    const [ project, setProject] = useState({
        title: "",
        description: "",
        budget: "",
        category: "",
        requiredSkills: "",
        deadline: "",
    })
     function handleChange(e) {
        const { name, value} = e.target;
        setProject({...project,[name]: value});
     }
     function handleAddSkills(skill){
        setProject({
            ...project,
            requiredSkills: [...project.requiredSkills,skill],
        })
     }
     function removeSkills(index){
        setProject({
            ...project,
            requiredSkills: project.requiredSkills.filter((_,curr)=> curr!= index),
        })
     }
     function handleModelClose(){
        setIsModelOpen(false);
     }

     async function handleSubmit(e) {
        try{
        e.preventDefault();
        const response = await api.post("/projects",project);
        if(response.data?.success){
            alert("project Added successfully");
        }
    }

        catch(err){
            console.log(err);
            alert("some Error Occured")
        }
        
     }
    return <div className={styles.overlay} onClick={handleModelClose}>
        <form action="" onClick={(e)=> e.stopPropagation() }
            onSubmit={handleSubmit}>
            <div className={styles.formHeader}>
                <h1> Add Project</h1>
                <X  onClick={handleModelClose}
                    className={ styles.crossButton}
                    />

            </div>
            <div className= {styles.modelBody}>
                <div className={`${styles.modelRow} ${styles.rowspan2}`}>
                    <label htmlFor="title"> Title</label>
                    <input type="text"  placeholder="E.g An E-Commerce Website" id="title"
                    name="title"
                    value={project.title}
                    onChange={handleChange}/>
                </div>

            
           
            <div className={`${styles.modelRow} ${styles.rowspan2}`}>
                <label htmlFor="description"> Description</label>
                <textarea  id="description" placeholder="Enter details about your project..."
                name ="description"
                value={project.description}
                onChange={handleChange}
                >

                </textarea>
                </div>
                <div className={styles.modelRow}>
                <label htmlFor="budget"> Budget</label>
                <input type="number" placeholder="E.g ₹10000" id="budget"
                name="budget"
                value={project.budget}
                onChange={handleChange} />
                </div>
                <div className={styles.modelRow}>
                <label htmlFor="category"> Category</label>
                <select name="category"
                value={project.category}
                onChange={handleChange} id="category">
                    <option value="" hidden> select category</option>
                    {categories.map((category)=>(

                        <option key= {category}> {category}</option>
                    ))}
                </select>
                </div>
                
                <div className= {`${styles.modelRow} ${styles.rowspan2}`}>
                <label htmlFor="requiredskills">Required Skills</label>
                <input type="text" id="requiredskills" />
                </div>
                <div className= {`${styles.modelRow} ${styles.rowspan2}`}>
                <label htmlFor="deadline" > Deadline</label>
                <input type="date" id="deadline"
                name="deadline"
                value={project.deadline}
                onChange={handleChange} />
                </div>
            </div>
            <button className={styles.saveProject}type="submit">
                Save Project
            </button>
        </form>
    </div>
}

export default AddProjectModel;