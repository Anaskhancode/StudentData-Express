const Sreg = require('../models/Sreg');


exports.registerpage = (req, res) => {
    res.render('regform.ejs');
}

exports.registeruser = async (req, res) => {
    // console.log(req.body);
    
    const { username, email, pass } = req.body;
    const reco = new Sreg({
        username: username,
        email: email,
        password: pass
    });
    reco.save();
    res.redirect('/Login');
}

exports.loginpage = (req,res)=>{
    res.render('loginform.ejs')
}

exports.loginfinal = async(req,res)=>{
    const{username , email, pass}=req.body

    const record = await Sreg.findOne({email:email});
    if (record!==null && record.password===pass) {
        req.session.isAuth=true
        req.session.showLoginAlert = true; 
        req.session.username=record.username;
        res.redirect('/datatable')
    } else {
        res.redirect('/Login')
    }
}