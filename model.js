function visible(items, query, filter) {
 return items.filter(t => t.name.includes(query) && (filter==='all'|| t.done===(filter==='done')))
}
function addTask(items, name, priority) {
 if(!name) return false
 items.push({name,priority,done:false})
 return true
}
if(typeof module!=='undefined') module.exports={visible,addTask}
