import { Box, Container, Flex, Heading, Text, VStack, Link, HStack, Icon, Image, Circle } from "@chakra-ui/react"
import { FaCcVisa, FaCcAmex, FaCcMastercard } from "react-icons/fa"
import { LuFacebook, LuInstagram, LuLinkedin, LuTwitter } from "react-icons/lu"

const Footer = () => {
  return (
    <Box bg="#0A0C0E" color="white" py={16}>
      <Container maxW="1500px">
    
        <Flex 
          direction={{ base: "column", lg: "row" }} 
          gap={12} 
          mb={12}
          wrap="wrap"
          align="flex-start" 
        >
          
          
          <Box flex="1" minW="250px" pb="8" >
            
            <Flex direction="column" align="flex-start">
              <Image 
                src="src/app/images/logo-light.svg" 
                alt="Gadgets Logo" 
                h="100px"
                w="150px"
                objectFit="contain"
              />
              <Text color="gray.400" fontSize="sm" fontWeight="md" lineHeight="1.8" maxW="350px" mt={1}> 
                Cras gravida bibendum dolor eu varius morbi fermentum velit eget vehicula lorem sodales donec quis volutpat orci.
              </Text>
              
              <HStack gap={4} mt={4}>
              
                <Circle bg="white" size="40px">
                  <Link href="#" _hover={{ color: "blue.400" }}>
                    <LuFacebook color="#0A0C0E" />
                  </Link>
                </Circle>
                <Circle bg="white" size="40px">
                  <Link href="#" _hover={{ color: "blue.400" }}>
                    <LuTwitter color="#0A0C0E" />
                  </Link>
                </Circle>
                <Circle bg="white" size="40px">
                  <Link href="#" _hover={{ color: "blue.400" }}>
                    <LuLinkedin color="#0A0C0E" />
                  </Link>
                </Circle>
                <Circle bg="white" size="40px">
                  <Link href="#" _hover={{ color: "blue.400" }}>
                    <LuInstagram color="#0A0C0E" />
                  </Link>
                </Circle>
              </HStack>
            </Flex>
          </Box>

          
          <Box flex="1" minW="180px">
            <Heading as="h3" fontSize="md" fontWeight="bold" mb={4} color="white" letterSpacing="wider">
              USEFUL LINKS
            </Heading>
            <VStack align="flex-start" gap={2}>
              <Link href="#" color="gray.400" fontSize="sm" _hover={{ color: "blue.900" }}>About Us</Link>
              <Link href="#" color="gray.400" fontSize="sm" _hover={{ color: "blue.900" }}>Contact Us</Link>
              <Link href="#" color="gray.400" fontSize="sm" _hover={{ color: "blue.900" }}>Products</Link>
              <Link href="#" color="gray.400" fontSize="sm" _hover={{ color: "blue.900" }}>Login</Link>
              <Link href="#" color="gray.400" fontSize="sm" _hover={{ color: "blue.900" }}>Sign Up</Link>
            </VStack>
          </Box>

          
          <Box flex="1" minW="180px">
            <Heading as="h3" fontSize="md" fontWeight="bold" mb={4} color="white" letterSpacing="wider">
              CUSTOM AREA
            </Heading>
            <VStack align="flex-start" gap={2}>
              <Link href="#" color="gray.400" fontSize="sm" _hover={{ color: "blue.900" }}>My Account</Link>
              <Link href="#" color="gray.400" fontSize="sm" _hover={{ color: "blue.900" }}>Tracking List</Link>
              <Link href="#" color="gray.400" fontSize="sm" _hover={{ color: "blue.900" }}>Privacy Policy</Link>
              <Link href="#" color="gray.400" fontSize="sm" _hover={{ color: "blue.900" }}>Orders</Link>
              <Link href="#" color="gray.400" fontSize="sm" _hover={{ color: "blue.900" }}>My Cart</Link>
            </VStack>
          </Box>

          
          <Box flex="1" minW="250px">
            <Heading as="h3" fontSize="md" fontWeight="bold" mb={4} color="white" letterSpacing="wider">
              MORE INFORMATION
            </Heading>
            <Text color="gray.400" fontSize="sm" lineHeight="1.8" mb={4}>
              Aliquam faucibus, odio nec commodo aliquam, neque felis placerat dui, a porta ante lectus
            </Text>
            
            
            <HStack gap={6} mb={4}>
              <Icon as={FaCcVisa} boxSize={8} color="gray.400" />
              <Icon as={FaCcAmex} boxSize={8} color="gray.400" />
              <Icon as={FaCcMastercard} boxSize={8} color="gray.400" />
            </HStack>
          </Box>
        </Flex>

        
        <Flex 
          justify="flex-start"
          fontSize="xs"
          pt="8"
          pb="4"
        >
          <Text color="gray.400" fontSize="sm" fontWeight="semi-bold">Copyright © 2026 - WordPress Theme by CreateThemes</Text>
        </Flex>
      </Container>
    </Box>
  )
}

export default Footer