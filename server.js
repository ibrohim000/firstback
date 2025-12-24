

// // function totalSum(arr) {
// //     return arr.reduce((total, car) => total + car.price, 0);
// // }

// // app.get('/cars', (req, res) => {
// //     res.send(`Jami narxi: ${totalSum(cars)}`);
// // });

// // app.get('/cars/year', (req, res) => {
// //     let filtered = cars.filter(car => car.year > 2012);
// //     res.send(filtered);
// // });





// const express = require('express');
// const app = express();

// app.use(express.json()); 
// app.use(express.urlencoded({ extended: true }));

// let PORT = 3000;

// app.listen(PORT, () => { 
//     console.log(`ishladi ${PORT}`);
// });

// let cars = [
//     { model: 'Lacetti', price: 15000 },
//     { model: 'Nexia', price: 12000 },
//     { model: 'Malibu', price: 25000 },
//     { model: 'Gentra', price: 17000 },
// ];

// app.post('/cars', (req, res) => {
//     let car = req.body;

//     if (!car.model) {
//         return res.json({ 
//             status: 'error', 
//             message: "Model yozilmadi!" 
//         });
//     }

//     if (!car.price) {
//         return res.json({ 
//             status: 'error', 
//             message: "Price yozilmadi!" 
//         });
//     }

//     cars.push(car);

//     res.json({
//         status: 'success',
//         message: 'Mashina qo‘shildi',
//         data: cars
//     });
// });







// const express = require('express')

// const app = express()
// app.use(express.json())

// // =======================
// // FAKE DATABASE (ARRAY)
// // =======================
// let users = [
//     { id: 1, name: 'Behruz', age: 20 },
//     { id: 2, name: 'Ali', age: 22 },
// ]

// // =======================
// // GET — hammasini olish
// // =======================
// app.get('/users', (req, res) => {
//     res.json(users)
// })

// // =======================
// // GET — bitta user
// // =======================
// app.get('/users/:id', (req, res) => {
//     const id = Number(req.params.id)
//     const user = users.find(u => u.id === id)

//     if (!user) return res.status(404).json({ msg: 'User not found' })

//     res.json(user)
// })

// // =======================
// // POST — yangi user
// // =======================
// app.post('/users', (req, res) => {
//     const { name, age } = req.body

//     const newUser = {
//         id: Date.now(),
//         name,
//         age,
//     }

//     users.push(newUser)
//     res.status(201).json(newUser)
// })

// // =======================
// // PUT — to‘liq update
// // =======================
// app.put('/users/:id', (req, res) => {
//     const id = Number(req.params.id)
//     const index = users.findIndex(u => u.id === id)

//     if (index === -1)
//         return res.status(404).json({ msg: 'User not found' })

//     const { name, age } = req.body

//     users[index] = {
//         id,
//         name,
//         age,
//     }

//     res.json(users[index])
// })

// // =======================
// // PATCH — qisman update
// // =======================
// app.patch('/users/:id', (req, res) => {
//     const id = Number(req.params.id)
//     const user = users.find(u => u.id === id)

//     if (!user) return res.status(404).json({ msg: 'User not found' })

//     user.name = req.body.name ?? user.name
//     user.age = req.body.age ?? user.age

//     res.json(user)
// })

// // =======================
// // DELETE — o‘chirish
// // =======================
// app.delete('/users/:id', (req, res) => {
//     const id = Number(req.params.id)
//     users = users.filter(u => u.id !== id)

//     res.json({ msg: 'User deleted' })
// })

// // =======================
// const PORT = 5000
// app.listen(PORT, () => {
//     console.log(`🚀 Server running on http://localhost:${PORT}`)
// })











const express = require('express')
const connectDB = require('./db')
const User = require('./userModel')

const app = express()
app.use(express.json())

connectDB()

// GET - hammasi
app.get('/users', async (req, res) => {
    const users = await User.find()
    res.json(users)
})

// GET - bitta user
app.get('/users/:id', async (req, res) => {
    const user = await User.findById(req.params.id)
    if (!user) return res.status(404).json({ msg: "User not found" })
    res.json(user)
})

// POST - yangi user
app.post('/users', async (req, res) => {
    const { name, age } = req.body
    const newUser = await User.create({ name, age })
    res.status(201).json(newUser)
})

// PUT - to‘liq update
app.put('/users/:id', async (req, res) => {
    const user = await User.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    )
    if (!user) return res.status(404).json({ msg: "User not found" })
    res.json(user)
})

// PATCH - qisman update
app.patch('/users/:id', async (req, res) => {
    const user = await User.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    )
    if (!user) return res.status(404).json({ msg: "User not found" })
    res.json(user)
})

// DELETE
app.delete('/users/:id', async (req, res) => {
    await User.findByIdAndDelete(req.params.id)
    res.json({ msg: "User deleted" })
})

const PORT = 5000
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`))
