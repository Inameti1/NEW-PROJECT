import { Box, Button, Container, Flex, Heading, HStack, VStack, Image, Text } from "@chakra-ui/react"
import { LuClock3, LuHandCoins, LuLock, LuTruck, LuYoutube } from "react-icons/lu"

const Header = () => {
  return (
    <Box position="relative" bgColor="#111518" fontFamily="'Poppins', sans-serif">
      
      <Box pt={{ base: 8, md: 10 }} pb={{ base: 10, md: 12 }}>
        <Container maxW='container.xl'>
          <Flex 
            direction={{ base: "column", md: "row" }} 
            align="center" 
            justify="space-between" 
            gap={{ base: 8, md: 16 }}
          >
          
            <Flex 
              direction="column" 
              align="flex-start" 
              w={{ base: "100%", md: "50%" }}
              mt={{ base: -4, md: -6 }}
            >
              <Text 
                fontSize={{ base: "md", md: "lg" }} 
                fontWeight="bold"
                letterSpacing="wide"
                color="gray.400"
                fontFamily="'Poppins', sans-serif"  
              >
                From $999
              </Text>
              
              <Heading 
                fontSize={{ base: "4xl", md: "5xl", lg: "6xl" }} 
                color="white" 
                lineHeight="1.2" 
                mt={2}
                fontWeight="bolder"
                fontFamily="'Poppins', sans-serif"
              >
                iPhone 12 Pro
              </Heading>
              
              <HStack gap={4} mt={6}>
                <Button
                  bg="white"
                  color="blackAlpha.800"
                  size="lg"
                  px={{ base: 8, md: 10 }}
                  py={6}
                  borderRadius="lg"
                  _hover={{ 
                    bg: "gray.200", 
                    transform: "scale(1.05)",
                    boxShadow: "2xl"
                  }}
                  fontWeight="bold"
                  transition="all 0.2s"
                >
                  Buy Now
                </Button>
                
                <Button
                  bg="#111518"
                  color="whiteAlpha.700"
                  size="lg"
                  px={{ base: 8, md: 10 }}
                  py={6}
                  borderRadius="lg"
                  _hover={{ 
                    bg: "#111518", 
                    transform: "scale(1.05)",
                    color: "white"
                  }}
                  fontWeight="bold"
                  transition="all 0.2s"
                >
                 <LuYoutube size="xl" /> Watch Video
                </Button>
              </HStack>
            </Flex>

          
            <Flex 
              w={{ base: "100%", md: "50%" }} 
              justify={{ base: "center", md: "flex-end" }}
              align="center"
              position="relative"
              mb="-80px" 
            >
              <Box
                maxW="500px"
                w="full"
                animation="float 6s ease-in-out infinite"
              >
                <Image
                  src="src/app/images/home-hero-image.jpg"
                  alt="iPhone 12 Pro"
                  w="100%"
                  h="auto"
                  objectFit="contain"
                  borderRadius="2xl"
                />
              </Box>
            </Flex>
          </Flex>
        </Container>
      </Box>

      
      <Box 
        position="relative"
        zIndex={10}
        mt="-120px" 
      >
        <Container maxW="container.xl">
          <Box
            borderRadius="xl"
            boxShadow="0 4px 20px rgba(0,0,0,0.08)"
            py={6}
            px={{ base: 4, md: 8 }}
            bg="rgba(o, 0, 0, 0.3)" 
            backdropFilter="blur(10px)" 
            border="1px rgba(255, 255, 255, 0.1)"
          >
            <Flex 
              direction={{ base: "column", md: "row" }} 
              justify="space-between" 
              align="center"
              gap={{ base: 6, md: 4 }}
              flexWrap="wrap"
            >
        
              <HStack gap={3} flex={{ base: "1 1 200px", md: "0 1 auto" }} minW={{ base: "200px", md: "auto" }}>
                <Text fontSize="6xl"><LuTruck /></Text>
                <VStack align="flex-start" gap={0}>
                  <Text fontWeight="bold" fontSize="lg" color="white">Free Shipping</Text>
                  <Text fontSize="xs" color="whiteAlpha.600">Free shipping on all US orders</Text>
                </VStack>
              </HStack>

            
              <HStack gap={3} flex={{ base: "1 1 200px", md: "0 1 auto" }} minW={{ base: "200px", md: "auto" }}>
                <Text fontSize="6xl"><LuHandCoins /></Text>
                <VStack align="flex-start" gap={0}>
                  <Text fontWeight="bold" fontSize="lg" color="white">100% Money Back</Text>
                  <Text fontSize="xs" color="whiteAlpha.600">You have 10 days to return</Text>
                </VStack>
              </HStack>

              
              <HStack gap={3} flex={{ base: "1 1 200px", md: "0 1 auto" }} minW={{ base: "200px", md: "auto" }}>
                <Text fontSize="6xl"><LuClock3 /></Text>
                <VStack align="flex-start" gap={0}>
                  <Text fontWeight="bold" fontSize="lg" color="white">Support 24/7</Text>
                  <Text fontSize="xs" color="whiteAlpha.600">Contact us 24 hours a day</Text>
                </VStack>
              </HStack>

            
              <HStack gap={3} flex={{ base: "1 1 200px", md: "0 1 auto" }} minW={{ base: "200px", md: "auto" }}>
                <Text fontSize="6xl"><LuLock /></Text>
                <VStack align="flex-start" gap={0}>
                  <Text fontWeight="bold" fontSize="lg" color="white">100% Payment Secure</Text>
                  <Text fontSize="xs" color="whiteAlpha.600">Your payment are safe with us</Text>
                </VStack>
              </HStack>
            </Flex>
          </Box>
        </Container>
      </Box>

    
      <Box pb={12} />
    </Box>
  )
}

export default Header