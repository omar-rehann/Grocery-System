import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { addservices, deleteservices, editservices, showservices } from "../services/project";
import { addcategorey, deletecategorey, editcategorey, showcategorey } from "../services/project";
import { addbranch, deletebranch, editbranch, showbranch } from "../services/project";
import { addproduct, deleteproduct, editproduct, showproduct } from "../services/project";

import {
    addsubscripe,
    showsubscripe,
    deletesubscripe
} from "../services/project";
import { addorderitem, showorderitem, deleteorderitem } from "../services/project";
import { addorder, showorder, deleteorder } from "../services/project";


// start services
export const useAddservices = () => {
    return useMutation({
        mutationFn: addservices,
    });
};
export const useShowservices = () => {
    return useQuery({
        queryKey: ["services"],
        queryFn: showservices,
    });
};

export const useEditservices = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: editservices,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["services"] }),
    });
};

export const useDeleteservices = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: deleteservices,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["services"] }),
    });
};

// start categorey
export const useAddcategorey = () => {
    return useMutation({
        mutationFn: addcategorey,
    });
};
export const useShowcategorey = () => {
    return useQuery({
        queryKey: ["categorey"],
        queryFn: showcategorey,
    });
};

export const useEditcategorey = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: editcategorey,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["categorey"] }),
    });
};

export const useDeletecategorey = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: deletecategorey,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["categorey"] }),
    });
};
// start product
export const useAddproduct = () => {
    return useMutation({
        mutationFn: addproduct,
    });
};
export const useShowproduct = () => {
    return useQuery({
        queryKey: ["product"],
        queryFn: showproduct,
    });
};

export const useEditproduct = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: editproduct,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["product"] }),
    });
};

export const useDeleteproduct = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: deleteproduct,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["product"] }),
    });
};
// start branch
export const useAddbranch = () => {
    return useMutation({
        mutationFn: addbranch,
    });
};
export const useShowbranch = () => {
    return useQuery({
        queryKey: ["branch"],
        queryFn: showbranch,
    });
};

export const useEditbranch = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: editbranch,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["branch"] }),
    });
};

export const useDeletebranch = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: deletebranch,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["branch"] }),
    });
};
// start subscripe
export const useAddsubscripe = () => {
    return useMutation({
        mutationFn: addsubscripe,
    });
};
export const useShowsubscripe = () => {
    return useQuery({
        queryKey: ["subscripe"],
        queryFn: showsubscripe,
    });
};



export const useDeletesubscripe = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: deletesubscripe,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["subscripe"] }),
    });
};
// start order item
export const useAddorderitem = () => {
    return useMutation({
        mutationFn: addorderitem,
    });
};
export const useShoworderitem = () => {
    return useQuery({
        queryKey: ["orderditem"],
        queryFn: showorderitem,
    });
};



export const useDeleteorderitem = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: deleteorderitem,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["orderditem"] }),
    });
};
//start order
// start order 
export const useAddorder = () => {
    return useMutation({
        mutationFn: addorder,
    });
};
export const useShoworder = () => {
    return useQuery({
        queryKey: ["orders"],
        queryFn: showorder,
    });
};



export const useDeleteorder = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: deleteorder,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["orders"] }),
    });
};