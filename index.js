const express = require('express');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 8000;
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');

const dotenv = require("dotenv")
dotenv.config()

// middleware
app.use(cors());
app.use(express.json());

// crowdfunding
// Uaod7TJ6BSyNwbRy

console.log(process.env.DB_USER, process.env.DB_PASS);



const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.fw34o.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    // await client.connect();
  
    
    // Add this route to your Express server to fetch donations by email

    const donatedCollection = client.db('campaignDB').collection('donations');

app.get('/donations', async (req, res) => {
  const { email } = req.query;
  
  if (!email) {
    return res.status(400).json({ message: 'Email is required' });
  }

  try {
    const donations = await donatedCollection.find({ userEmail: email }).toArray();
    res.status(200).json(donations); // Send donations data as response
  } catch (error) {
    console.error('Error fetching donations:', error);
    res.status(500).json({ message: 'Failed to fetch donations' });
  }
});



app.get('/campaigns/date',async(req, res) => {
  const date = new Date(); 

const formattedDate = date.toISOString().split("T")[0];

// console.log(formattedDate);

  const cursor = campaignsCollection.find({deadline:{$gte:formattedDate}});
  const result =await cursor.limit(6).toArray();
  res.send(result)
  // console.log(result);
})

    app.get('/campaigns', async(req, res) => {
      const cursor = campaignsCollection.find();
      const result =await cursor.toArray();
      res.send(result)
    })

    const campaignsCollection = client.db('campaignDB').collection('campaign');
    app.post('/campaigns', async (req, res) => {
      const newFormData = req.body;
      
      console.log(newFormData);
      const result = await campaignsCollection.insertOne(newFormData)
      res.send(result)
    })

    

    app.post('/donate', async (req, res) => {
      const donationData = req.body;
       
      console.log(donationData);
  
        const result = await donatedCollection.insertOne(donationData); 
        console.log(donationData);
    
        res.send(result)
    });
    
    app.get('/my-campaigns', async (req, res) => {
      const { email } = req.query; 
      console.log(email);
      
      if (!email) {
        return res.status(400).json({ message: 'Email is required' });
      } 
    
      try {
        // Assuming you have a collection for campaigns similar to your donations collection
        const campaigns = await campaignsCollection.find({ userEmail: email }).toArray();
    
    
        res.status(200).json(campaigns); 
      } catch (error) {
        console.error('Error fetching campaigns:', error);
        res.status(500).json({ message: 'Failed to fetch campaigns' });
      }
    });
    
    
    app.get('/my-donations', async (req, res) => {
      const { email } = req.query; 
      console.log(email);
      if (!email) {
        return res.status(400).json({ message: 'Email is required' }); 
      }
    
      try {
       
        const donations = await donatedCollection.find({ userEmail: email }).toArray();
        
        if (donations.length === 0) {
          return res.status(404).json({ message: 'No donations found for this user' }); 
        }
    
        res.status(200).json(donations); 
      } catch (error) {
        console.error('Error fetching donations:', error);
        res.status(500).json({ message: 'Failed to fetch donations' }); 
      }
    });
    

    app.get('/campaigns/:id', async (req, res) => {
  const { id } = req.params; 
  const campaign = await campaignsCollection.findOne({ _id: new ObjectId(id) });
  console.log(id);

  if (!campaign) {
    return res.status(404).send({ message: "Campaign not found!" });
  }

  res.send(campaign); 
});

app.delete('/campaigns/:id', async (req, res) => {
  const { id } = req.params;

  // Validate ID format
  if (!ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid campaign ID format!" });
  }

  try {
    const result = await campaignsCollection.deleteOne({ _id: new ObjectId(id) });

    if (result.deletedCount === 0) {
      return res.status(404).json({ message: "Campaign not found!" });
    }

    res.status(200).json({ message: "Campaign deleted successfully!" });
  } catch (error) {
    console.error("Error deleting campaign:", error);
    res.status(500).json({ message: "Failed to delete campaign!" });
  }
});









app.put("/campaigns/:id", async (req, res) => {
  const { id } = req.params;
  const updatedData = req.body;

  // Validate ID
  if (!ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid campaign ID format!" });
  }

  try {
    const result = await campaignsCollection.updateOne(
      { _id: new ObjectId(id) }, // Find campaign by its ObjectId
      { $set: updatedData } // Update the fields
    );

    if (result.matchedCount === 0) {
      return res.status(404).json({ message: "Campaign not found!" });
    }

    res.status(200).json({ message: "Campaign updated successfully!" });
  } catch (error) {
    console.error("Error updating campaign:", error);
    res.status(500).json({ message: "Failed to update campaign!" });
  }
});

    
    
    // Send a ping to confirm a successful connection
    // await client.db("admin").command({ ping: 1 });
    // console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);


app.get('/', (req, res) => {
    res.send('crowdfunding server is running ')
})

app.listen(port, () => {
    console.log(`crowdfunding server is running on port:${port}`)
})