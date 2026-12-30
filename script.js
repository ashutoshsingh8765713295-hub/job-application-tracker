const applicationForm=document.querySelector('#applicationForm');
const companyName=document.querySelector('#companyName');
const jobRole=document.querySelector('#jobRole');
const applicationStatus=document.querySelector('#applicationStatus');
const applicationDate=document.querySelector('#applicationDate');

const applicationList=document.querySelector('#applicationList');
    let applications= JSON.parse(localStorage.getItem("applications"))||[];

      const totalCnt=document.querySelector('#totalCount');
    const interviewCnt=document.querySelector('#interviewCount');
    const selectedCnt=document.querySelector('#selectedCount');
    const rejectedCnt=document.querySelector('#rejectedCount');

    const submitBtn = applicationForm.querySelector('button');

    let editingApplication=null;

applicationForm.addEventListener('submit',function(e){
    e.preventDefault();
    const company=companyName.value;
    const job=jobRole.value;
    const status=applicationStatus.value;
    const date=applicationDate.value;
   
    if (editingApplication !== null) {
    editingApplication.company = company;
    editingApplication.job = job;
    editingApplication.status = status;
    editingApplication.date = date;

    editingApplication = null;

} 
    else{
        const application={
        company: company,
        job: job,
        status:status,
        date:date
    }
     applications.push(application);
    };
   

    localStorage.setItem(
        "applications",
        JSON.stringify(applications)

    )
    renderApplications();
    updateStats();
    applicationForm.reset();   
    submitBtn.textContent = "Add Application";
})


        function updateStats(){
            totalCnt.textContent=applications.length;
        const interview=    applications.filter(function(app){
                return app.status==="interviewed"
            }).length
        const   select=  applications.filter(function(app){
                return app.status==="selected"
            }).length
        const   reject=  applications.filter(function(app){
                return app.status==="rejected"
            }).length
        interviewCnt.textContent=interview;
        selectedCnt.textContent=select;
        rejectedCnt.textContent=reject;            


        }
        
        function displayApplication(application) {

     const div=document.createElement('div');
    div.className="application-card"
    const heading= document.createElement('h3');
    const paragraph=document.createElement('p');
    const statusText=document.createElement('p');
    const dateText=document.createElement('p');
    const deleteBtn=document.createElement('button');
    const editBtm=document.createElement('button');


    editBtm.textContent="Edit";
    heading.textContent=application.company;
    paragraph.textContent=application.job;
    statusText.textContent="Status: "+application.status;
    dateText.textContent="Date: "+application.date;
    div.appendChild(heading);
    div.appendChild(paragraph);
    div.appendChild(statusText);
    div.appendChild(dateText);
    div.appendChild(deleteBtn);
    div.appendChild(editBtm);
    applicationList.appendChild(div);
    deleteBtn.textContent="Delete"
     deleteBtn.addEventListener('click', function(){
      applications=  applications.filter(function(app){
        return app!==application;
        })
        localStorage.setItem(
    "applications",
    JSON.stringify(applications)
);
        renderApplications();
         updateStats();
     })

     editBtm.addEventListener('click',function(){
    submitBtn.textContent = "Update Application";
    editingApplication=application
    companyName.value = application.company;
    jobRole.value = application.job;
    applicationStatus.value = application.status;
    applicationDate.value = application.date;

})
}



const searchJob=document.querySelector('#searchJob');
const filterStatus=document.querySelector('#filterStatus')

function renderApplications(){
    const searchvalue=searchJob.value.toLowerCase();
    const selectedStatus=filterStatus.value;

    const filteredApplications=applications.filter(function(app){
    const matchesSearch=app.company.toLowerCase().includes(searchvalue);
    const filterSearch=selectedStatus=== "allApplication" || 
                        selectedStatus===app.status;
        return  matchesSearch && filterSearch;

    })
    applicationList.innerHTML="";
    filteredApplications.forEach(function(application){
        displayApplication(application);
    })

}
    searchJob.addEventListener('input',renderApplications);
filterStatus.addEventListener('change',renderApplications);

renderApplications();
updateStats();

