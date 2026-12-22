import api from "@/lib/axios";
// start services
export const addservices = async(servicesdata) => {
    const { data } = await api.post("/project/chooseoption/addservices", servicesdata);
    return data;
};
export const showservices = async(showdata) => {
    const { data } = await api.get("/project/chooseoption/showservices", showdata);
    return data;
};
export const editservices = async({ id, ...servicesdata }) => {
    const { data } = await api.put(`/project/chooseoption/editservices/${id}`, servicesdata);
    return data;
};
export const deleteservices = async(id) => {
    const { data } = await api.delete(`/project/chooseoption/deleteservices/${id}`, id);
    return data;
};
// start categorey
export const addcategorey = async(categorey) => {
    const { data } = await api.post("/project/chooseoption/addcategorey", categorey);
    return data;
};
export const showcategorey = async(categorey) => {
    const { data } = await api.get("/project/chooseoption/showcategorey", categorey);
    return data;
};
export const editcategorey = async({ id, ...categoreydata }) => {
    const { data } = await api.put(`/project/chooseoption/editcategorey/${id}`, categoreydata);
    return data;
};
export const deletecategorey = async(id) => {
    const { data } = await api.delete(`/project/chooseoption/deletecategorey/${id}`, id);
    return data;
};
// start product
export const addproduct = async(product) => {
    const { data } = await api.post("/project/chooseoption/addproduct", product);
    return data;
};
export const showproduct = async(product) => {
    const { data } = await api.get("/project/chooseoption/showproduct", product);
    return data;
};
export const editproduct = async({ id, ...productdata }) => {
    const { data } = await api.put(`/project/chooseoption/editproduct/${id}`, productdata);
    return data;
};
export const deleteproduct = async(id) => {
    const { data } = await api.delete(`/project/chooseoption/deleteproduct/${id}`, id);
    return data;
};
// start branch
export const addbranch = async(branch) => {
    const { data } = await api.post("/project/chooseoption/addbarnch", branch);
    return data;
};
export const showbranch = async(branch) => {
    const { data } = await api.get("/project/chooseoption/showbarnch", branch);
    return data;
};
export const editbranch = async({ id, ...branchdata }) => {
    const { data } = await api.put(`/project/chooseoption/editbranch/${id}`, branchdata);
    return data;
};
export const deletebranch = async(id) => {
    const { data } = await api.delete(`/project/chooseoption/deletebranch/${id}`, id);
    return data;
};
// start subscripe
export const addsubscripe = async({ userid, email }) => {
    const { data: res } = await api.post(`/project/chooseoption/addsubscripe/${userid}`, { email });
    return res;
};
export const showsubscripe = async() => {
    const { data } = await api.get("/project/chooseoption/showsubscripe");
    return data;
};
export const deletesubscripe = async(id) => {
    const { data } = await api.delete(`/project/chooseoption/deletesubscripe/${id}`);
    return data;
};
// start orderitem
export const addorderitem = async(body) => {
    const { data: res } = await api.post(`/project/chooseoption/addorderitem/`, body);
    return res;
};
export const showorderitem = async() => {
    const { data } = await api.get("/project/chooseoption/showsorderitem");
    return data;
};
export const deleteorderitem = async(id) => {
    const { data } = await api.delete(`/project/chooseoption/deleteorderitrem/${id}`);
    return data;
};
// start order
export const addorder = async(order) => {
    const { data } = await api.post("/project/chooseoption/addorder", order);
    return data;
};

export const showorder = async() => {
    const { data } = await api.get("/project/chooseoption/showsorder");
    return data;
};

export const deleteorder = async(id) => {
    const { data } = await api.delete(`/project/chooseoption/deleteorder/${id}`);
    return data;
};