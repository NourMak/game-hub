import { Heading , Text } from '@chakra-ui/react'
import { Box } from '@chakra-ui/react'
import React from 'react'
import { isRouteErrorResponse, useRouteError } from 'react-router-dom'
import NavBar from '../components/NavBar'

const ErrorPage = () => {
    const error = useRouteError() ;
  return (
    <>
      <NavBar />
      <Box padding={5}>
      <Heading>Oops</Heading>
      <Text>{isRouteErrorResponse(error) ? 
      "The page you are looking for does not exist." : "An unexpected error occurred."}
      </Text>
      </Box>
    </>
  )
}

export default ErrorPage
