export const project = {
  slug:'user-access-review',
  title:'User access review: evaluating privileged access',
  summary:'An illustrative review of access inventory completeness, authorization and termination exceptions using a fictional organization.',
  rows:[
    {account:'A-101',status:'Active',role:'Read only',approval:'Documented',result:'No exception in example'},
    {account:'A-102',status:'Terminated',role:'Administrator',approval:'Revocation overdue',result:'Investigate'},
    {account:'A-103',status:'Active',role:'Administrator',approval:'Documented',result:'No exception in example'},
    {account:'A-104',status:'Contract expired',role:'Write',approval:'No extension recorded',result:'Investigate'}
  ]
}
