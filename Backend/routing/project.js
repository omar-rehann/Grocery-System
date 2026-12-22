import express from "express"
import { addcategorey, editCategory, showcategorey, deletecategorey } from "../controller/categorey.js"
import { addServices, editServices, deleteServices, showServices } from "../controller/services.js";
import { addSubscribe, showsubscripe, deleteSubscribe } from "../controller/subscripe.js";
import { addbranch, editbarnch, deletebranch, showbranch } from "../controller/branch.js";
import { addproduct, editproduct, showproduct, deleteproduct } from "../controller/product.js";
import { addorderitem, showorderitem, deleorderitem } from "../controller/orderitem.js";
import { addorder, showorder, deleorder } from "../controller/order.js";

import upload from "../multer/upload.js";
const project = express.Router();
//  start categorey
project.post("/addcategorey/", upload.single("image"), addcategorey);
project.get("/showcategorey/", showcategorey);
project.put("/editcategorey/:id", upload.single("image"), editCategory);
project.delete("/deletecategorey/:id", deletecategorey);
//  start services
project.post("/addservices/", addServices);
project.get("/showservices/", showServices);
project.put("/editservices/:id", editServices);
project.delete("/deleteservices/:id", deleteServices);
//  start branch
project.post("/addbarnch/", upload.single("image"), addbranch);
project.get("/showbarnch/", showbranch);
project.put("/editbranch/:id", upload.single("image"), editbarnch);
project.delete("/deletebranch/:id", deletebranch);
//  start product
project.post("/addproduct/", upload.single("image"), addproduct);
project.get("/showproduct/", showproduct);
project.put("/editproduct/:id", upload.single("image"), editproduct);
project.delete("/deleteproduct/:id", deleteproduct);
// start subscripe
project.post("/addsubscripe/:id", addSubscribe);
project.get("/showsubscripe/", showsubscripe);
project.delete("/deletesubscripe/:id", deleteSubscribe);
// start add order item
project.post("/addorderitem/", addorderitem);
project.get("/showsorderitem/", showorderitem);
project.delete("/deleteorderitrem/:id", deleorderitem);
// start invocies
project.post("/addorder/", addorder);
project.get("/showsorder/", showorder);
project.delete("/deleteorder/:id", deleorder);

export default project