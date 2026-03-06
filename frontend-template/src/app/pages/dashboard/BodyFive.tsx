import { Box, Container, Flex, Heading, Text, Button, VStack, Image } from "@chakra-ui/react"

const BodyFive = () => {
  return (
    <Box minH="100vh" display="flex" alignItems="center" p={0} bg="#E7EBEE">
      <Container maxW="100%" p={0}>
        <Flex 
          bg="" 
          borderRadius="0" 
          overflow="hidden"
          boxShadow="none"
          direction={{ base: "column", md: "row" }}
          position="relative"
          h="100vh"
          w="100%"
        >
        
          <Box flex="1.5" position="relative" bg="#111518" display="flex" alignItems="center" justifyContent="center" pl={40}>
          
            <Image 
              src="src/app/images/home-page-cta-ipad.webp"
              alt="iPad Pro"
              maxW="95%"
              maxH="85%"
              w="auto"
              h="auto"
              objectFit="contain"
              transform="scale(1.3)"
              my="auto"
              py={8}
            />
            
            
            <VStack
              position="absolute"
              top="55%"
              left="calc(50% + 80px)"
              transform="translate(-50%, -50%)"
              align="flex-start"
              justify="center"
              gap={4}
              zIndex={2}
              textAlign="left"
              bg="rgba(100, 99, 99, 0.5)"
              p={8}
              borderRadius="xl"
              backdropFilter="blur(10px)"
              boxShadow="0 10px 30px rgba(10, 10, 10, 0.3)"
              maxW="380px"
              w="85%"
            >
              <Heading 
                fontSize="md" 
                fontWeight="bold" 
                color="white"
                lineHeight="1.3"
              >
                Super Powerful Chip
              </Heading>
              <Text 
                fontSize="sm" 
                color="whiteAlpha.900"
              >
                Pellentesque pulvinar habitant morbi tristique maecenas.
              </Text>
            </VStack>
          </Box>

    
          <Flex flex="0.7" direction="column" justify="center" pl={16} pr={20} py={16} bg="#111518">
            <VStack align="flex-start" gap={6} maxW="500px" ml="auto" mr={0}>
            
              <Text fontSize="xl" fontWeight="bold" color="whiteAlpha.800">
                From $1099
              </Text>

              
              <Heading fontSize="6xl" fontWeight="bolder" color="whiteAlpha.900">
                iPad Pro
              </Heading>

            
              <VStack align="flex-start" gap={3} mt={4}>
                <Text fontSize="lg" color="whiteAlpha.900">Libero nunc consequat interdum</Text>
                <Text fontSize="lg" color="whiteAlpha.900">Varius sit amet mattis vulputate</Text>
                <Text fontSize="lg" color="whiteAlpha.900">Ultricies meget mauris pharetra</Text>
              </VStack>

            
              <Button 
                bg="white"
                color="blackAlpha.800"
                size="md"
                px={8}
                py={6}
                borderRadius="md"
                fontSize="sm"
                fontWeight="medium"
                mt={6}
                onClick={() => console.log("Buy Now clicked")}
              >
                Buy Now
              </Button>
            </VStack>
          </Flex>
        </Flex>
      </Container>
    </Box>
  )
}

export default BodyFive