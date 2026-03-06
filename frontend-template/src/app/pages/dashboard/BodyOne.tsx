import { Box, Container, Flex, Heading, Text, VStack, Image } from "@chakra-ui/react"

const BodyOne = () => {
  const categories = [
    {
      title: "Laptops",
      count: 245,
      image: "src/app/images/category-laptops.webp",
    },
    {
      title: "Drones",
      count: 28,
      image: "src/app/images/category-drones-2.webp",
    },
    {
      title: "Smartphones",
      count: 273,
      image: "src/app/images/category-phones.webp",
    },
    {
      title: "Gaming",
      count: 25,
      image: "src/app/images/category-gaming.webp",
    },
  ]

  return (
    <Box bg="#E7EBEE" minH="100vh" p={6} fontFamily="'Poppins', sans-serif">
      <Container maxW="1400px" h="100%">
        <Flex direction="row" gap={4} h="650px">
          
        
          <Box flex="1.5" h="100%" bgColor="white" position="relative" borderRadius="3xl" overflow="hidden" cursor="pointer" as="button"
            _hover={{ 
              transform: "scale(1.02)", 
              bgColor: "yellow.400",
              "& .category-title, & .category-count": {
                color: "white"
              }
            }}
            transition="all 0.3s"
            onClick={() => console.log("Clicked Laptops")}
          >
            <Flex direction="column" align="center" justify="center" h="100%" position="relative">
              <VStack position="absolute" top={0} left={0} p={6} align="flex-start">
                <Heading 
                  fontSize="xl" 
                  color="black" 
                  className="category-title"
                  transition="color 0.3s"
                  fontFamily="'Poppins', sans-serif"
                >
                  Laptops
                </Heading>
                <Text 
                  fontSize="md" 
                  fontWeight="bold" 
                  color="blackAlpha.500" 
                  lineHeight="0.9"
                  className="category-count"
                  transition="color 0.3s"
                  fontFamily="'Poppins', sans-serif"
                >
                  245
                </Text>
              </VStack>
              <Image 
                src={categories[0].image} 
                alt="Laptops" 
                w="70%" 
                h="70%" 
                objectFit="contain" 
              />
            </Flex>
          </Box>

        
          <Flex flex="1" direction="column" gap={4} h="100%">
          
            <Box flex="1" bgColor="white" position="relative" borderRadius="3xl" overflow="hidden" cursor="pointer" as="button"
              _hover={{ 
                transform: "scale(1.02)", 
                bgColor: "blue.700",
                "& .category-title, & .category-count": {
                  color: "white"
                }
              }}
              transition="all 0.3s"
              onClick={() => console.log("Clicked Drones")}
            >
              <Flex direction="column" align="center" justify="center" h="100%" position="relative">
                <VStack position="absolute" top={0} left={0} p={6} align="flex-start">
                  <Heading 
                    fontSize="xl" 
                    color="black" 
                    className="category-title"
                    transition="color 0.3s"
                    fontFamily="'Poppins', sans-serif"
                  >
                    Drones
                  </Heading>
                  <Text 
                    fontSize="md" 
                    fontWeight="bold" 
                    color="blackAlpha.500" 
                    lineHeight="0.9"
                    className="category-count"
                    transition="color 0.3s"
                    fontFamily="'Poppins', sans-serif"
                  >
                    28
                  </Text>
                </VStack>
                <Image src={categories[1].image} alt="Drones" w="70%" h="70%" objectFit="contain" />
              </Flex>
            </Box>

            
            <Flex gap={4} flex="1">
            
              <Box flex="1" bgColor="white" position="relative" borderRadius="3xl" overflow="hidden" cursor="pointer" as="button"
                _hover={{ 
                  transform: "scale(1.02)", 
                  bgColor: "green.600",
                  "& .category-title, & .category-count": {
                    color: "white"
                  }
                }}
                transition="all 0.3s"
                onClick={() => console.log("Clicked Smartphones")}
              >
          
                <VStack position="absolute" top={0} left={0} p={6} align="flex-start" zIndex={2}>
                  <Heading 
                    fontSize="xl" 
                    color="black" 
                    className="category-title"
                    transition="color 0.3s"
                    fontFamily="'Poppins', sans-serif"
                  >
                    Smartphones
                  </Heading>
                  <Text 
                    fontSize="md" 
                    fontWeight="bold" 
                    color="blackAlpha.500" 
                    lineHeight="0.9"
                    className="category-count"
                    transition="color 0.3s"
                    fontFamily="'Poppins', sans-serif"
                  >
                    273
                  </Text>
                </VStack>
                
          
                <Box position="absolute" bottom={0} left={0} right={0} display="flex" justifyContent="center">
                  <Image 
                    src={categories[2].image} 
                    alt="Smartphones" 
                    w="80%" 
                    h="auto" 
                    maxH="80%"
                    objectFit="contain" 
                    display="block"
                  />
                </Box>
              </Box>

          
              <Box flex="1" bgColor="white" position="relative" borderRadius="3xl" overflow="hidden" cursor="pointer" as="button"
                _hover={{ 
                  transform: "scale(1.02)", 
                  bgColor: "blackAlpha.600",
                  "& .category-title, & .category-count": {
                    color: "white"
                  }
                }}
                transition="all 0.3s"
                onClick={() => console.log("Clicked Gaming")}
              >
          
                <VStack position="absolute" top={0} left={0} p={6} align="flex-start" zIndex={2}>
                  <Heading 
                    fontSize="xl" 
                    color="black" 
                    className="category-title"
                    transition="color 0.3s"
                    fontFamily="'Poppins', sans-serif"
                  >
                    Gaming
                  </Heading>
                  <Text 
                    fontSize="md" 
                    fontWeight="bold" 
                    color="blackAlpha.500" 
                    lineHeight="0.9"
                    className="category-count"
                    transition="color 0.3s"
                    fontFamily="'Poppins', sans-serif"
                  >
                    25
                  </Text>
                </VStack>
                
            
                <Box position="absolute" bottom={0} left={0} right={0} display="flex" justifyContent="center">
                  <Image 
                    src={categories[3].image} 
                    alt="Gaming" 
                    w="80%" 
                    h="auto" 
                    maxH="80%"
                    objectFit="contain" 
                    display="block"
                  />
                </Box>
              </Box>
            </Flex>
          </Flex>
        </Flex>
      </Container>
    </Box>
  )
}

export default BodyOne