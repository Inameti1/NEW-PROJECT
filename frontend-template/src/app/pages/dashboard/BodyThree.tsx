import { Box, Container, Flex, Heading, Text, Button, VStack, HStack, Image } from "@chakra-ui/react"
import { LuYoutube } from "react-icons/lu"

const BodyThree = () => {
  return (
    <Box bg="white" minH="100vh" display="flex" alignItems="center" p={6}>
      <Container maxW="1500px">
        <Flex 
          direction="row" 
          borderRadius="3xl" 
          overflow="hidden"
          h="400px"  
          boxShadow="0 10px 30px rgba(0,0,0,0.1)"
          bg="#3d21ad" 
          backgroundImage="linear-gradient(to right, #3a1f6a, #170736, #090114)"
          backgroundBlendMode="normal"
          position="relative"
        >
          
          <Flex flex="1" direction="column" justify="center" p={12} position="relative" zIndex={2}>
            <VStack align="flex-start" gap={4}>
              <Heading fontSize="5xl" fontWeight="bold" color="white" lineHeight="1.2">
                Oculus VR
              </Heading>
              
              <Text fontSize="lg" color="white" lineHeight="1.5">
                Ullamcorper malesuada proin libero nunc consequat interdum varius consequat mauris nunc congue nisi vitae.
              </Text>
              
              <HStack gap={4} pt={2}> 
                <Button 
                  bg="white"
                  color="black"
                  size="2xl"
                  px={{ base: 8, md: 10 }}
                  py={4}
                  borderRadius="lg"
                  _hover={{ 
                    bg: "#111518", 
                    transform: "scale(1.05)",
                    color: "white"
                  }}
                  fontWeight="medium"
                  transition="all 0.2s"
                >
                  View Offer
                </Button>
                
                <Button 
                  bg="transparent"
                  color="whiteAlpha.700"
                  size="lg"
                  px={{ base: 8, md: 10 }}
                  py={6}
                  borderRadius="lg"
                  border="none"
                  _hover={{ 
                    bg: "transparent",
                    color: "white",
                    transform: "scale(1.05)",
                    "& svg": {
                      color: "white",
                    }
                  }}
                  fontWeight="medium"
                  transition="all 0.2s"
                >
                  <LuYoutube size="xl" />
                  Watch Video
                </Button>
              </HStack>
            </VStack>
          </Flex>
          
          
          <Box 
            flex="1" 
            position="relative" 
            overflow="hidden"
            display="flex"
            alignItems="center"
            justifyContent="center"
            zIndex={2}
          >
            <Image 
              src="src/app/images/oculus-img.webp"
              alt="Oculus VR headset"
              w="auto"
              h="auto"
              maxW="70%"
              maxH="70%"
              objectFit="contain"
              filter="drop-shadow(0 10px 20px rgba(0,0,0,0.5))"
            />
          </Box>
        </Flex>
      </Container>
    </Box>
  )
}

export default BodyThree