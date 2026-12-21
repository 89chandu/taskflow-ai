import { 
    CheckCircle,
    Clock,
    ListTodo,
    AlertCircle,
    Sparkles } from "lucide-react"

import StatCard from "../components/StatCard" 
import TaskCard from "../components/TaskCard" 
import dummyTasks from "../data/dumyTasks"  

function Dashboard() {

    return (
        <div className="dashboard">

            <div className="stat-grid">

                <StatCard 
                title = "Total Task"
                value = "24"
                subtitle = "All your tasks"
                icon={<ListTodo />}
                color="#fee9ea"
                />

                <StatCard 
                title = "Completed"
                value = "24"
                subtitle = "All your tasks"
                icon={<ListTodo />}
                color="#0e700e"
                />

                <StatCard 
                title = "Pending"
                value = "24"
                subtitle = "All your tasks"
                icon={<ListTodo />}
                color="#f4f870"
                />

                <StatCard 
                title = "Overdue"
                value = "24"
                subtitle = "All your tasks"
                icon={<ListTodo />}
                color="#c9262e"
                />
                
            </div>

        </div>
    )

}

export default Dashboard