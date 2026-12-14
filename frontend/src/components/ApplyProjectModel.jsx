import { X } from "lucide-react"
import styles from "./ApplyProjectModel.module.css"
function ApplyProjectModel({setIsModelOpen}){
    function handleModelClose(){
        setIsModelOpen(false);
    }
    return (
        <div className={styles.overlay}>
        <form action="">
            <div className={styles.formHeader}>
                <h1> Apply for Project</h1>
                <X onClick={ handleModelClose}  className={styles.crossButton}/>
            </div>
            <div className={styles.modelBody}>
                <div className={styles.modelRow}>
                    <label htmlFor="bidAmount"> Bid Amount</label>
                    <input type="number" id="bidAmount" name="bidAmount" placeholder="E.g. 50000" />
                </div>
                 <div className={styles.modelRow}>
                    <label htmlFor="completeDays"> completeDays</label>
                    <input type="number" id="completeDays" name="completeDays" placeholder="E.g 5" />
                </div>
                <div className={styles.modelRow}>
                    <label htmlFor="proposalText"> Proposal Text</label>
                    <input type="number" id="proposalText" name="proposalText" placeholder="Enter why you are most sutaible for this project" />
                </div>
            </div>
            <button className={styles.saveProject} type="submit">
                Apply
            </button>
        </form>
    </div>
    )



  
}
export default ApplyProjectModel;
