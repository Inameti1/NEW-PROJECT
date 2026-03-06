import { Avatar, Box, Breadcrumb, Button, Circle, CloseButton, Container, Dialog, Flex, Heading, HStack, Icon, IconButton, Image, Portal, SimpleGrid, Stack, Text, VStack } from "@chakra-ui/react";
import NavBar from "./Nav";
import { Link } from "react-router";
import { LiaSlashSolid } from "react-icons/lia";
import CountUp from "react-countup";
import { FaPlay } from "react-icons/fa";
import { LuArrowRightFromLine } from "react-icons/lu";
import Subscribe from "./Subscribe";
import Footer from "./Footer";

function AboutUs() {
    const features = [
    {
      name: "Amber Murphy",
      title: "Founder and Directo",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing."
    },
    {
      name: "Aaron Foster",
      title: "Marketing and Patnerships",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing."
    },
    {
      name: "Beatrice Carpenter",
      title: "Finance and Legal",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing."
    },
    {
      name: "Terry Banks",
      title: "Support and Care",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing."
    }
  ]
    return(
        <>
        <NavBar />

         <Box bgColor="#111518" p={6} borderRadius="md" color="white" h="350px">
                        <VStack pt="6" pb="2">
                            <Breadcrumb.Root>
                                <Breadcrumb.List>
                                    <Breadcrumb.Item>
                                        <Breadcrumb.Link asChild>
                                            <Link to="/">
                                                <Text _hover={{ color: "whiteAlpha.900" }}>HOME</Text>
                                            </Link>
                                        </Breadcrumb.Link>
                                    </Breadcrumb.Item>
                                    <Breadcrumb.Separator>
                                        <LiaSlashSolid />
                                    </Breadcrumb.Separator>
                                    <Breadcrumb.Item>
                                        <Breadcrumb.CurrentLink>
                                            <Text color="whiteAlpha.900">ABOUT US</Text>
                                        </Breadcrumb.CurrentLink>
                                    </Breadcrumb.Item>
                                </Breadcrumb.List>
                            </Breadcrumb.Root>
                        </VStack>
                        <VStack mb="8">
                            <Heading fontSize="6xl" fontWeight="bolder" mt="2" mb="10" color="whiteAlpha.900">
                                About Us
                            </Heading>
                        </VStack>
                    </Box>
                     
                     <Box bg="white" minH="100vh" position="relative">

    <Box 
        width={{ base: "100%", md: "90%", lg: "1200px" }}
        maxW="1200px"
        mx="auto"
        position="relative" 
        top="-150px"
        borderRadius="xl"
        bg="transparent"
        p={{ base: "4", md: "6", lg: "8" }}
    >

        <Image 
            src="src/app/images/about-us-team-768x354.webp" 
            alt="About Us" 
            borderRadius="xl" 
            width="100%" 
            height="auto" 
            objectFit="contain"
        />
         <Flex h="200px" >
            
              {features.map((feature, index) => (
                <Box 
                  key={index}
                  flex="1" 
                  borderBottomRadius="xl"
                  bgColor="#E7EBEE" 
                  overflow="hidden" 
                  cursor="pointer" 
                  as="button"
                  p="6"
                  textAlign="left"
                  _hover={{ 
                    bgColor: "#4a53cf",
                    "& .feature-name, & .feature-title, & .feature-description, & .feature-separator": {
                      color: "white",
                      borderColor: "white"
                    }
                  }}
                  transition="all 0.3s"
                >
                  <VStack align="flex-start">
                    <Heading 
                      className="feature-name"
                      fontSize="xl" 
                      fontWeight="bold" 
                      color="blackAlpha.900"
                      transition="color 0.3s"
                    >
                      {feature.name}
                    </Heading>
                    
                    <Heading 
                      className="feature-title"
                      fontSize="md" 
                      color="blackAlpha.900"
                      transition="color 0.3s"
                    >
                      {feature.title}
                    </Heading>
    
                    <Text 
                      className="feature-description"
                      fontSize="sm" 
                      color="blackAlpha.600"
                      transition="color 0.3s"
                    >
                      {feature.description}
                    </Text>
                  </VStack>
                </Box>
              ))}
            </Flex>
    </Box>
    
</Box>



            
            <Box maxW="1500px" bg="white">
                <Box justifyContent="center" alignItems="center" display="flex" flexDirection="column" p={6} gap={6}>
                
                    <Heading  fontSize="5xl" fontWeight="bold" color="black" mb="6" w="70%" textAlign="center" lineHeight="1.5">
                        Quisque Scelerisque Nisi Sodales Duis Nonrisus Vel Imperdiet
                    </Heading>
                   
                    
                    <HStack gap="16" mb="8">
                        <VStack align="start" gap="0">
                            <Heading  fontSize="5xl" fontWeight="bolder" color="#4b328f">
                               <CountUp 
                               end={3000}
                               duration={10} 
                               />
                            </Heading>
                            <Text fontSize="sm" mt="6" fontWeight="medium" color="gray.600" letterSpacing="wider">
                                GADGETS SOLD
                            </Text>
                        </VStack>
                        <VStack align="start" gap="0">
                            <Heading fontSize="5xl" fontWeight="bolder" color="#6851aa">
                                <CountUp
                                end={2500}
                                duration={10}
                                />
                            </Heading>
                            <Text fontSize="sm" mt="6" fontWeight="medium" color="gray.600" letterSpacing="wider">
                                HAPPY CLIENTS
                            </Text>
                        </VStack>
                        <VStack align="start" gap="0">
                            <Heading fontSize="5xl" fontWeight="bolder" color="#6851aa">
                                <CountUp
                                end={100}
                                suffix="%"
                                duration={10}
                                />
                            </Heading>
                            <Text fontSize="sm" mt="6" fontWeight="medium" color="gray.600" letterSpacing="wider">
                                SATISFACTION RATE
                            </Text>
                        </VStack>
                    </HStack>

                    
                    <Text fontSize="md" color="gray.600" maxW="900px" lineHeight="tall" mb="6">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                        Felis donec et odio pellentesque diam volutpat. Ullamcorper malesuada proin libero nunc consequat interdum varius.
                    </Text>

                <HStack>    
                    <Button 
                        bg="white" 
                        color="black.Alpha.900" 
                        size="md" 
                        px="8"
                        py="6"
                        fontSize="md"
                        borderRadius="md"
                        _hover={{ bg: "#6851aa", color: "white" }}
                        mb="8"
                    >
                        Apply Now
                    </Button>

                
                     <Button 
                        bg="white" 
                        color="black.Alpha.900" 
                        size="md" 
                        px="8"
                        py="6"
                        fontSize="md"
                        borderRadius="md"
                        _hover={{ bg: "#6851aa", color: "white" }}
                        mb="8"
                    >
                        Contact Us
                    </Button>
                    </HStack>
                </Box>
            </Box>


<Box 
    position="relative"
    width="100%"
    height="500px"
    overflow="hidden"
    bg="rgba(17, 21, 24, 0.5)"
>
    
    <Image
        src="src/app/images/about-page-video-background-768x293.webp"
        alt="About Us Team"
        width="100%"
        height="100%"
        objectFit="cover"
    />
    
    
    <Box
        position="absolute"
        top="0"
        left="0"
        right="0"
        bottom="0"
        bg="blackAlpha.400"
    />
    
    
    <Box
        position="absolute"
        top="50%"
        left="50%"
        transform="translate(-50%, -50%)"
        zIndex="2"
    >
         <Dialog.Root>
      <Dialog.Trigger asChild>
        <Link  to="https://youtu.be/n9YqRPv-ulM">
            <Circle
                as="span"
                display="flex"
                alignItems="center"
                justifyContent="center"
                width="80px"
                height="80px"
                borderRadius="full"
                bg="blue.700"
                color="white"
                fontSize="32px"
                cursor="pointer"
                transition="all 0.3s"
                _hover={{
                    bg: "white",
                    color: "blue.700",
                    transform: "scale(1.1)"
                }}
                boxShadow="0 4px 20px rgba(0,0,0,0.3)"
            >
                <Icon as={FaPlay} />
            </Circle>
        </Link>
      </Dialog.Trigger>
      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.Header>
              <Dialog.Title></Dialog.Title>
            </Dialog.Header>
            <Dialog.Body>
              <Link  to="https://youtu.be/n9YqRPv-ulM"> </Link>
            </Dialog.Body>
            <Dialog.Footer>
              <Dialog.ActionTrigger >
              </Dialog.ActionTrigger>
            </Dialog.Footer>
            <Dialog.CloseTrigger asChild>
              <CloseButton size="sm" />
            </Dialog.CloseTrigger>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
        
    </Box>
</Box>

<Box bg="#111518" h="250px" display="flex" alignItems="center">
  <HStack justify="space-around" gap="2" w="100%">
    <Image 
      src="src/app/images/brand-1.webp"
      alt="Brand 1"
      boxSize="80px"
      objectFit="contain"
    />
    <Image 
      src="src/app/images/brand-2.webp"
      alt="Brand 2"
      boxSize="80px"
      objectFit="contain"
    />
    <Image 
      src="src/app/images/brand-3.webp"
      alt="Brand 3"
      boxSize="80px"
      objectFit="contain"
    />
    <Image 
      src="src/app/images/brand-4.webp"
      alt="Brand 4"
      boxSize="80px"
      objectFit="contain"
    />
    <Image 
      src="src/app/images/brand-5.webp"
      alt="Brand 5"
      boxSize="80px"
      objectFit="contain"
    />
    <Image 
      src="src/app/images/brand-6.webp"
      alt="Brand 6"
      boxSize="80px"
      objectFit="contain"
    />
  </HStack>
</Box>


    <Box bg="#E7EBEE" minH="100vh" display="flex" alignItems="center" p={6}>
       <Container maxW="1200px">
        <Stack alignItems="center" mb="10" mt="10" p="4">
         <Heading size="3xl" color="blackAlpha.900" fontWeight="bold">Testimonials</Heading>
         </Stack>
         <SimpleGrid columns={{ base: 1, md: 2, lg: 2 }} gap={6}>
            
           <Box display="flex" gap={8} bg="white" borderRadius="2xl" p={6} h="300px">
                                    
  <Avatar.Root size="2xl">
    <Avatar.Fallback name="Frank McDonald" />
    <Avatar.Image 
      src="src/app/images/testimonial-user-1-100x100.webp" 
      objectFit="cover"
      borderRadius="full"
    />
  </Avatar.Root>

  
  <Box flex={1}>
    <Text color="blackAlpha.700" lineHeight="tall" mb={4} fontSize="sm">
      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Dui vivamus arcu felis bibendum ut tristique egestas.
    </Text>
    
    
    <VStack align="flex-start" gap={1} pt="6">
      <Text fontSize="xl" fontWeight="bold" color="blackAlpha.900">Frank McDonald</Text>
      <Text color="blackAlpha.700" fontSize="sm">IT Specialist</Text>
    </VStack>
  </Box>
</Box>

  <Box display="flex" gap={8} bg="white" borderRadius="2xl" p={6} h="300px">
  <Avatar.Root size="2xl">
    <Avatar.Fallback name="Kelly Miller" />
    <Avatar.Image 
      src="src/app/images/testimonial-user-2-100x100.webp" 
      objectFit="cover"
      borderRadius="full"
    />
  </Avatar.Root>

  
  <Box flex={1}>
    <Text color="blackAlpha.700" lineHeight="tall" mb={4} fontSize="sm">
     Feugiat pretium nibh ipsum consequat nisl vel pretium. Volutpat commodo sed egestas egestas fringilla phasellus faucibus scelerisque eleifend massa tincidunt nunc pulvinar sapien et ligula.
    </Text>
    
    
    <VStack align="flex-start" gap={1} pt="6">
      <Text fontSize="xl" fontWeight="bold" color="blackAlpha.900">Kelly Miller</Text>
      <Text color="blackAlpha.700" fontSize="sm">Manager</Text>
    </VStack>
  </Box>
</Box>

<Box display="flex" gap={8} bg="white" borderRadius="2xl" p={6} h="300px">
  <Avatar.Root size="2xl">
    <Avatar.Fallback name="Melissa Patterson" />
    <Avatar.Image 
      src="src/app/images/testimonial-user-3-100x100.webp" 
      objectFit="cover"
      borderRadius="full"
    />
  </Avatar.Root>

  
  <Box flex={1}>
    <Text color="blackAlpha.700" lineHeight="tall" mb={4} fontSize="sm">
      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Dui vivamus arcu felis bibendum ut tristique egestas.
    </Text>
    
    
    <VStack align="flex-start" gap={1} pt="6">
      <Text fontSize="xl" fontWeight="bold" color="blackAlpha.900">Melissa Patterson</Text>
      <Text color="blackAlpha.700" fontSize="sm">Designer</Text>
    </VStack>
  </Box>
</Box>

<Box display="flex" gap={8} bg="white" borderRadius="2xl" p={6} h="300px">
  <Avatar.Root size="2xl">
    <Avatar.Fallback name="Gregory Tulson" />
    <Avatar.Image 
      src="src/app/images/testimonial-user-4-100x100.webp" 
      objectFit="cover"
      borderRadius="full"
    />
  </Avatar.Root>

  
  <Box flex={1}>
    <Text color="blackAlpha.700" lineHeight="tall" mb={4} fontSize="sm">
      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Dui vivamus arcu felis bibendum ut tristique egestas.
    </Text>
    
    
    <VStack align="flex-start" gap={1} pt="6">
      <Text fontSize="xl" fontWeight="bold" color="blackAlpha.900">Gregory Tulson</Text>
      <Text color="blackAlpha.700" fontSize="sm">Film Maker</Text>
    </VStack>
  </Box>
</Box>
</SimpleGrid>  
 <Box alignItems="center" justifyContent="center" display="flex" pt="10" pb="6">
    <Button
     bg="#f5f5f5"
     color="blackAlpha.900"
     size="lg"
     fontWeight="md"
     py={6}
     borderRadius="lg">
        <Link
        to="product"> See All Reviews</Link>
     </Button>

 </Box>
      </Container>
    </Box>

    <Subscribe />
    <Footer />
  
        </>
    )
}

export default AboutUs