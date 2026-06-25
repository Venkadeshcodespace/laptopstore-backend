// const http = require('http');

// const serverRequestHandler = (request, response) => {
//    console.log(request.url);
//    if(request.url = '/') return response.end('Home Page Requested');
//    else if (request.url === '/movies') return response.end('Movies Requested');
//    else return response.end('Page not found');
// };
// console.log('Creating Server...');
// const server = http.createServer (serverRequestHandler);
// console.log('Server created successfully...');

// server.listen(5007, () => console.log('Server is running on port 5007'));



const express = require('express');
const mongoose = require('mongoose');
const Product = require('./models/Product');

const app = express();


app.use(express.json());

app.get('/api/products',async (req, res) => {
    try{
        const products = await Product.find()
        return res.json({products});
    }catch(e){
        return res.status(500).json({message: 'Error finding products', error: e.message});
    }
})

app.post('/api/products',async (req, res) => {
    const product = new Product(req.body)
    try{
        await product.save()
    }catch(err){
        return res.status(500).json({message: 'Error creating product', error: err.message});
    }
    return res.json({message: 'Product created successfully', product});
    
})
 


const MONGO_URL = "mongodb://venkadeshr24it_db_user:CmYiFBaJq8r4ebpb@ac-idjhjc5-shard-00-00.facdawp.mongodb.net:27017,ac-idjhjc5-shard-00-01.facdawp.mongodb.net:27017,ac-idjhjc5-shard-00-02.facdawp.mongodb.net:27017/?ssl=true&replicaSet=atlas-11dnkq-shard-0&authSource=admin&appName=Cluster07";
mongoose.connect(MONGO_URL)
.then(() => console.log('MongoDB connected successfully'))
.catch((err) => console.log('Error in connecting to MongoDB:', err.message));

app.listen(3000, () => console.log('Server is running on port 3000'));



// mongodb://venkadeshr24it_db_user:CmYiFBaJq8r4ebpb@ac-idjhjc5-shard-00-00.facdawp.mongodb.net:27017,ac-idjhjc5-shard-00-01.facdawp.mongodb.net:27017,ac-idjhjc5-shard-00-02.facdawp.mongodb.net:27017/?ssl=true&replicaSet=atlas-11dnkq-shard-0&authSource=admin&appName=Cluster07

//mongodb+srv://<db_username>:CmYiFBaJq8r4ebpb@cluster07.facdawp.mongodb.net/?appName=Cluster07