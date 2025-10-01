const cvRouter = require('./cv');


function route(app){
    app.use('/cv', cvRouter);
}

module.exports = route;
