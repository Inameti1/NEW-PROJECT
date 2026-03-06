import { Box, Container, Flex, Heading, Input, Button } from "@chakra-ui/react"

const Subscribe = () => {
  return (
    <Box 
      bg="#15161a" 
      minH="400px" 
      display="flex" 
      alignItems="center" 
      justifyContent="center"
    >
      <Container maxW="800px">
        <Flex 
          direction="column"
          align="center" 
          justify="center"
          textAlign="center"
          gap={8}
        >
          
          <Heading 
            color="white" 
            fontSize={{ base: "2xl", md: "3xl", lg: "4xl" }}
            fontWeight="bold"
            pb="4"
          >
            Don't Miss Our News
          </Heading>

        
          <Flex 
            gap={4}
            align="center"
            justify="center"
            width="100%"
            maxW="600px"
            direction={{ base: "column", sm: "row" }}
          >
            <Input 
              placeholder="Your Email Address *" 
              bg="#000000"
              border="1px solid"
              borderColor="#0f0f0f" 
              borderRadius="md"
              height="56px"
              fontSize="sm"
              fontWeight="bold"
              px={6}
              flex="1"
              color="white"
              _placeholder={{
                color: "gray.600"
              }}
              _hover={{
                borderColor: "#0f0f0f", 
              }}
              _focus={{
                bg: "#222329", 
                borderColor: "#121313", 
                boxShadow: "none",
                outline: "none"
              }}
              _active={{
                bg: "#121313" 
              }}
            />
            <Button 
              bg="#3537b4"
              color="white"
              px={8}
              height="56px"
              fontSize="md"
              fontWeight="md"
              borderRadius="md"
              whiteSpace="nowrap"
              minWidth="140px"
              _hover={{
                bg: "#1c26af",
              }}
              transition="all 0.2s"
            >
              SUBSCRIBE
            </Button>
          </Flex>
        </Flex>
      </Container>
    </Box>
  )
}

export default Subscribe