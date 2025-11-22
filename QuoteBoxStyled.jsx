import React from "react";
import styled from "styled-components";

const Box = styled.div`
  background-color: lightpink;
padding: 18px;
margin: 18px auto;
border-radius: 13px;
`;

const Text = styled.p`
 font-size: 5rem;
color: darkblue;
`;

const Author = styled.p`
  font-size: 3rem;
color:black;
`;

function QuoteBoxStyled() {
  return (
    <Box>
      <Text>
        "The only limit to our realization of tomorrow is our doubts of today."
      </Text>
      <Author>- Franklin D. Roosevelt</Author>
    </Box>
  );
}

export default QuoteBoxStyled;
