const router= require('express').Router();
const StuC=require('../controller/allcontrols');
const RegC= require('../controller/regcontrols')


function handleMidware(req,res,next) {
    if (req.session.isAuth) {
        next()
    } else {
        res.redirect('/Login')
    }
}


router.get('/stuform', handleMidware,StuC.homepage);
router.post('/savestu', handleMidware, StuC.studetails);
router.get('/datatable',handleMidware,StuC.datatablepage)

router.get('/delete/:id', handleMidware,StuC.removedetail);
router.get('/edit/:id', handleMidware,StuC.editdetails)
router.post('/finaleditform/:id' , handleMidware, StuC.updatedetail)
// router.get('/addbook/:id',StuC.addbooks)
// router.post('/adddetail/:id',StuC.updatebook)


router.get('/' , RegC.registerpage);
router.post('/regformsubmit' , RegC.registeruser);
router.get('/Login' , RegC.loginpage);
router.post('/loginformsubmit',RegC.loginfinal)

router.get('/Logout',async(req,res)=>{
    await req.session.destroy()
    res.redirect('/Login')
})

module.exports=router;