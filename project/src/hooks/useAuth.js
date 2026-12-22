import { useMutation, useQuery } from "@tanstack/react-query";
import { registerUser } from "../services/authService";
import { loginUser } from "../services/authService";
import {
    Showuser
} from "../services/authService";
export const useRegister = () => {
    return useMutation({
        mutationFn: registerUser,
    });
};
export const useLogin = () => {
    return useMutation({
        mutationFn: loginUser,
    });
};
export const useUser = () =>
    useQuery({ queryKey: ["users"], queryFn: Showuser });