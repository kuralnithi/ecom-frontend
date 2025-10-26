export const RegisterAPI = '/api/user/register'
export const LoginAPI = '/api/user/login'
export const TokenVerifyAPI = '/api/verifytoken/'
export const ResetPasswordAPI = '/api/resetpasswordpage'
export const OAuthAPI = '/api/oauth'


export const Products_GETAPI = '/api/products'
export const Product_GETAPI = (itemId) => `/api/product/${itemId}`
export const Products_ADDUPDATEAPI = '/api/addupdateproduct/'
export const Products_DELETEAPI = (itemId)=> `/api/deleteproduct/${itemId}`

export const Cart_ADDUPDATE =  `api/cart/add-or-update/`
export const Cart_GET = `api/cart/`
export const Cart_DELETEAPI =(ProductId)=> `api/cart/clear/${ProductId}/`


export const Razor_Create_Order_API = '/api/payorder/'
export const Razor_Verify_API = '/api/payvalid/'
