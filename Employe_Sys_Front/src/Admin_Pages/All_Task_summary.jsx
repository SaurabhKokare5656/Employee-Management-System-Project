import {useEffect,useState} from "react";
import axios from "axios";

function All_Task_summary(){

const[data,setData]=useState({
total:0,
pending:0,
progress:0,
completed:0,
tasks:[]
});

useEffect(()=>{

axios.get(
"http://localhost:8080/allTaskSummary",
{
headers:{
Authorization:"Bearer "+localStorage.getItem("token")
}
}
)
.then(res=>{

setData(res.data);

})
.catch(err=>console.log(err));

},[]);

return(

<div className="container mt-4">

<h2 className="mb-4">All Task Summary</h2>

<div className="row">

<div className="col-md-3">
<div className="card bg-primary text-white text-center">
<div className="card-body">
<h5>Total Tasks</h5>
<h2>{data.total}</h2>
</div>
</div>
</div>

<div className="col-md-3">
<div className="card bg-warning text-dark text-center">
<div className="card-body">
<h5>Pending</h5>
<h2>{data.pending}</h2>
</div>
</div>
</div>

<div className="col-md-3">
<div className="card bg-info text-white text-center">
<div className="card-body">
<h5>In Progress</h5>
<h2>{data.progress}</h2>
</div>
</div>
</div>

<div className="col-md-3">
<div className="card bg-success text-white text-center">
<div className="card-body">
<h5>Completed</h5>
<h2>{data.completed}</h2>
</div>
</div>
</div>

</div>

<table className="table table-bordered table-striped mt-5">

<thead className="table-dark">

<tr>

<th>ID</th>
<th>Employee</th>
<th>Task</th>
<th>Priority</th>
<th>Status</th>
<th>Date</th>

</tr>

</thead>

<tbody>

{

data.tasks.map(task=>(

<tr key={task.id}>

<td>{task.id}</td>
<td>{task.name}</td>
<td>{task.title}</td>
<td>{task.priority}</td>
<td>{task.status}</td>
<td>{task.assigned_date}</td>

</tr>

))

}

</tbody>

</table>

</div>

)

}

export default All_Task_summary;