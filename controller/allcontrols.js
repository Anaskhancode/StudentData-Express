const Stu= require('../models/stu')

exports.homepage = (req,res)=>{
    res.render('stuform.ejs')
}


exports.studetails = (req,res)=>{
    const {stuName, stuBook,stuEmail,stuDate}=req.body
    const record=new Stu({
        stuName:stuName,
        stuBook:stuBook,
        stuEmail:stuEmail,
        stuDate:stuDate
    }

    )
    record.save().then(()=>{

        res.redirect('/datatable')
    }).catch((err)=>{
        console.log(err);
        
    });
    
}

exports.datatablepage= async (req,res)=>{ //async await is used becouse we are doing more than one operation on the database one is finding the records and other is rendering the page
    const records= await Stu.find();
    const showLoginAlert = req.session.showLoginAlert;
    req.session.showLoginAlert = false;
    res.render('studatatable.ejs',{records:records,username:req.session.username,showLoginAlert});
}




exports.removedetail = async(req,res)=>{
    // console.log(req.params.id);
    const id= req.params.id
    await Stu.findByIdAndDelete(id)
    res.redirect('/datatable')

}


exports.editdetails= async(req,res)=>{
    const id= req.params.id
    const rec= await Stu.findById(id)
    res.render('updatestuform.ejs', {rec});
}

exports.updatedetail = async(req,res)=>{
    const id= req.params.id
    const {stuName,stuBook,stuEmail,stuDate}=req.body;
    await Stu.findByIdAndUpdate(id,{
        stuName:stuName,
        stuBook:stuBook,
        stuEmail:stuEmail,
        stuDate:stuDate
    })
    res.redirect('/datatable')
}

exports.addbooks = async(req,res)=>{
    const id = req.params.id
    const add = await Stu.findById(id)
    // console.log(add);
    
    res.render('addbooksform.ejs' , {add})
}

// exports.updatebook = (req,res)=>
// {


    
// }













