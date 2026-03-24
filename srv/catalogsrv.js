const cds= require('@sap/cds');
const {Books}=cds.entities;

module.exports=srv => {
    const db=cds.db;
    //Read:S    // srv.on('CREATE','BookSet',async(req,resp)=>{
    //     results=[];
    //     results=await db.run([
    //         INSERT.into(Books).entries(req.data)
    //     ])
    //     .then((resolve,reject)=>{
    //         if(resolve)
    //             return req.data;
    //         else
    //             return req.error(400,'server busy');
    //     })
    //     .catch(err=>{
    //         return req.error(500,'Faled to insert data');
    //     })
    //     return results;
    // })ELECT
    //CREATE:INSERT
    //UPDATE:UPDATE
    //DELETE:DELETE
    // srv.on('READ','BookSet',async(req,resp)=>{
    //     results=[];
    //     results=await db.run([
    //         SELECT.from(Books).where({ID:req.data.ID})
    //     ])
    //     return results;
    // });


        srv.before('CREATE','BookSet',async(req,resp)=>{
        results=[];
        results=await db.run([
            INSERT.into(Books).entries(req.data)
        ])
        .then((resolve,reject)=>{
            if(resolve)
                return req.data;
            else
                return req.error(400,'server busy');
        })
        .catch(err=>{
            return req.error(500,'Faled to insert data');
        })
        return results;
    })
}