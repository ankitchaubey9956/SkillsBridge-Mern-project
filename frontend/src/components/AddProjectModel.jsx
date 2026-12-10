import styles from "./AddProjectModel.module.css"
import { X } from "lucide-react";

function AddProjectModel(){
    return <div className={styles.overlay}>
        <form action="">
            <div className={styles.formHeader}>
                <h1> Add Project</h1>
                <X />

            </div>
            <div className= {styles.modelBody}>

            
           
            <div className={styles.modelRow}>
                <label htmlFor=""></label>
                <input type="text" />
                </div>
                <div className={styles.modelRow}>
                <label htmlFor=""></label>
                <input type="text" />
                </div>
                <div className={styles.modelRow}>
                <label htmlFor=""></label>
                <input type="text" />
                </div>
                <div className={styles.modelRow}>
                <label htmlFor=""></label>
                <input type="text" />
                </div>
                <div className={styles.modelRow}>
                <label htmlFor=""></label>
                <input type="text" />
                </div>
                <div className={styles.modelRow}>
                <label htmlFor=""></label>
                <input type="text" />
                </div>
            </div>
            <button className={styles.saveProject}type="submit">
                Save Project
            </button>
        </form>
    </div>
}

export default AddProjectModel;