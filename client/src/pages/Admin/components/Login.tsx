import { AdminCredentials, AdminLoginForm } from "@/features/Auth/components/AdminLoginForm";
import styled from "styled-components"

const Wrapper = styled.div`
    display:flex;
    justify-content:center;
    align-items:center;
`;

export const Login = () => {
    return (
        <Wrapper>
            <AdminLoginForm onSubmit={function (values: AdminCredentials): void {
                throw new Error("Function not implemented.");
            } }/>
        </Wrapper>
    )
}