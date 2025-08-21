const homelist=(req,res)=>{
    res.render('index',{title:'Vuthoori Reetu 23EG107E64'});
}
const locationInfo=(req,res)=>{
    res.render('index',{title:'LocationInfo'});
};
const addReview=(req,res)=>{
    res.render('index',{title:'Addreview'});
};
module.exports={
    homelist,
    locationInfo,
    addReview,
}