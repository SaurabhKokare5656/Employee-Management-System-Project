import {useEffect,useState} from "react";
import axios from "axios";

function Admin_Home(){

const[data,setData]=useState({

employees:0,
tasks:0,
pending:0,
progress:0,
completed:0,
recent:[]

});

useEffect(()=>{

axios.get(
"http://localhost:8080/adminDashboard",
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

<h2 className="mb-4">Admin Dashboard</h2>

<div className="row">

<div className="col-md-3">

<div className="card bg-primary text-white shadow">

<div className="card-body text-center">

<h5>Total Employees</h5>

<h1>{data.employees}</h1>

</div>

</div>

</div>

<div className="col-md-3">

<div className="card bg-dark text-white shadow">

<div className="card-body text-center">

<h5>Total Tasks</h5>

<h1>{data.tasks}</h1>

</div>

</div>

</div>

<div className="col-md-3">

<div className="card bg-warning shadow">

<div className="card-body text-center">

<h5>Pending</h5>

<h1>{data.pending}</h1>

</div>

</div>

</div>

<div className="col-md-3">

<div className="card bg-success text-white shadow">

<div className="card-body text-center">

<h5>Completed</h5>

<h1>{data.completed}</h1>

</div>

</div>

</div>

</div>

<div className="row mt-4">

<div className="col-md-12">

<div className="card shadow">

<div className="card-header">

<h4>Recent Tasks</h4>

</div>

<div className="card-body">

<table className="table table-bordered">

<thead className="table-dark">

<tr>

<th>ID</th>
<th>Employee</th>
<th>Task</th>
<th>Priority</th>
<th>Status</th>

</tr>

</thead>

<tbody>

{

data.recent.map((t)=>(

<tr key={t.id}>

<td>{t.id}</td>
<td>{t.name}</td>
<td>{t.title}</td>
<td>{t.priority}</td>
<td>{t.status}</td>

</tr>

))

}

</tbody>

</table>

</div>

</div>

</div>

</div>

</div>

)

}

export default Admin_Home;