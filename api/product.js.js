export default async function handler(req, res){

  try{

    const response = await fetch(

      process.env.SHEETDB_PRODUCT_API

    );

    const data = await response.json();

    res.status(200).json(data);

  }catch(error){

    res.status(500).json({

      success:false,
      message:'Gagal mengambil produk'

    });

  }

}