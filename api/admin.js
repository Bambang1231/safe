export default async function handler(req, res){

  const ADMIN_PASSWORD =
  process.env.ADMIN_PASSWORD;

  const password =
  req.headers['x-admin-password'];

  // =========================
  // PASSWORD CHECK
  // =========================

  if(password !== ADMIN_PASSWORD){

    return res.status(401).json({

      success:false,
      message:'Password admin salah'

    });

  }

  // =========================
  // ADD PRODUCT
  // =========================

  if(req.method === 'POST'){

    try{

      const response = await fetch(

        process.env.SHEETDB_PRODUCT_API,

        {

          method:'POST',

          headers:{
            'Content-Type':'application/json'
          },

          body:JSON.stringify({

            data:[req.body]

          })

        }

      );

      const data = await response.json();

      return res.status(200).json({

        success:true,
        data

      });

    }catch(error){

      return res.status(500).json({

        success:false,
        message:'Gagal tambah produk'

      });

    }

  }

  // =========================
  // DELETE PRODUCT
  // =========================

  if(req.method === 'DELETE'){

    try{

      const { id } = req.query;

      const response = await fetch(

        `${process.env.SHEETDB_PRODUCT_API}/id/${id}`,

        {

          method:'DELETE'

        }

      );

      const data = await response.json();

      return res.status(200).json({

        success:true,
        data

      });

    }catch(error){

      return res.status(500).json({

        success:false,
        message:'Gagal hapus produk'

      });

    }

  }

  // =========================
  // UPDATE PRODUCT
  // =========================

  if(req.method === 'PUT'){

    try{

      const { id } = req.query;

      const response = await fetch(

        `${process.env.SHEETDB_PRODUCT_API}/id/${id}`,

        {

          method:'PATCH',

          headers:{
            'Content-Type':'application/json'
          },

          body:JSON.stringify({

            data:req.body

          })

        }

      );

      const data = await response.json();

      return res.status(200).json({

        success:true,
        data

      });

    }catch(error){

      return res.status(500).json({

        success:false,
        message:'Gagal update produk'

      });

    }

  }

  // =========================
  // METHOD INVALID
  // =========================

  return res.status(405).json({

    success:false,
    message:'Method tidak valid'

  });

}