export default async function handler(req, res){

  if(req.method !== 'POST'){

    return res.status(405).json({

      success:false,
      message:'Method tidak diizinkan'

    });

  }

  try{

    const body = req.body;

    const response = await fetch(

      process.env.SHEETDB_ORDER_API,

      {

        method:'POST',

        headers:{
          'Content-Type':'application/json'
        },

        body:JSON.stringify({

          data:[body]

        })

      }

    );

    const data = await response.json();

    res.status(200).json({

      success:true,
      data

    });

  }catch(error){

    res.status(500).json({

      success:false,
      message:'Checkout gagal'

    });

  }

}