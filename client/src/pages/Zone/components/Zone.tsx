import { BookingZoneSelector } from "@/widgets/bookingZoneSelector"
import styled from "styled-components"
import { Button } from "antd";
import { useNavigate } from "react-router-dom";

const Wrapper = styled.div`
    position:relative;
`;

const AntButton = styled(Button)`
    position:absolute;
  
    right:20px;
`;

export const Zone = () => {

    const navigate = useNavigate()
    
    const handlePageLogin = () => {
        navigate('/login')
    }
    return (
        <Wrapper>
            <AntButton onClick={handlePageLogin}>Войти</AntButton>
        <BookingZoneSelector />
      </Wrapper>
    );
}