const {visible,addTask}=require('./model')
const test=require('node:test'), assert=require('node:assert/strict')
const tasks=[{name:'Сдать отчёт',done:false},{name:'Изучить методичку',done:true}]
test('Поиск без регистра',()=>assert.equal(visible(tasks,'ОТЧЁТ','all').length,1))
test('Пробельный ввод',()=>{let a=[];assert.equal(addTask(a,'   ','Обычный'),false);assert.equal(a.length,0)})
test('Статус',()=>assert.deepEqual(visible(tasks,'','done'),[tasks[1]]))
test('Пересечение',()=>assert.equal(visible(tasks,'отчёт','done').length,0))
