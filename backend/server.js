const express = require('express');

const app = express();

const PORT = 3000;

app.use(express.json());


let complaints = [];

let nextId = 1;


app.get('/api/complaints', function(request, response) {

    response.json(complaints);

});


app.get('/api/complaints/:id', function(request, response) {

    const complaint = complaints.find(function(item) {

        return item.id == Number(request.params.id);

    });


    if (!complaint) {

        return response.status(404).json({

            message: 'Complaint not found.'

        });

    }


    response.json(complaint);

});


app.post('/api/complaints', function(request, response) {

    const {name,room,category,description} = request.body;

    if (!name || !room || !category || !description) {

        return response.status(400).json({

            message: 'Complete every field.'

        });

    }

    const complaint = {

        id: nextId,
        name: name,
        roomnumber: room,
        category: category,
        description: description,
        status: 'PENDING'

    };

    complaints.push(complaint);

    nextId += 1;


    response.status(201).json({

        message: 'Complaint added successfully.',

        complaint

    });

});


app.put('/api/complaints/:id', function(request, response) {

    const complaint = complaints.find(function(item) {

        return item.id == Number(request.params.id);

    });


    if (!complaint) {

        return response.status(404).json({

            message: 'Complaint not found.'

        });

    }


    const {
        description,
        status
    } = request.body;


    if (description) {

        complaint.description = description;

    }

    if (status) {

        complaint.status = status;

    }

    response.json({

        message: 'Complaint updated successfully.',

        complaint

    });

});

app.delete('/api/complaints/:id', function(request, response) {

    const index = complaints.findIndex(function(item) {

        return item.id == Number(request.params.id);

    });


    if (index == -1) {

        return response.status(404).json({

            message: 'Complaint not found.'

        });

    }


    complaints.splice(index, 1);


    response.json({

        message: 'Complaint deleted successfully.'

    });

});


app.listen(PORT, function() {

    console.log(
        `PG Complaint API is running at http://localhost:${PORT}`
    );

});