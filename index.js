import express from 'express'
const app = express()
const port = 3000
const users = [{ id:'1' , nombre:'luis' , apellido:'sosa' , foto:'foto1.jpg'},
    { id:'2' , nombre:'brisa' , apellido:'caceres' , foto:'foto2.jpg'},
    { id:'3' , nombre:'juan' , apellido:'cruz' , foto:'foto3.jpg'}
]
 const __dirname = import.meta.dirname


app.get('/',(req,res) => {
res.send('api rest ful con datos desde un array')
})

app.get('/users',(req,res) => {
res.json(users)
})

app.get('/users/:id', (req,res) => {
    const user= users.find(u => u.id == req.params.id)
    user ? res.json (user) : res.status (404).send('user no existe')
})


app.get('/images/users/:id',(req,res)=>{
    console.log(__dirname)
  const user = users.find(U => U.id == req.params.id)
  if(user)return
 res.sendFile(__dirname + '/image/foto' + req.params.id+'.jpg')
  res.status(404).send('user no existe')
})

app.listen(port, console.log(`servidor http://localhost:${port}`))

