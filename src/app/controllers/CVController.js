class CVController{
    // [GET] /
    index(req, res){
        res.render('home');
    }
}

module.exports = new CVController; // Xuat ra 1 doi tuong