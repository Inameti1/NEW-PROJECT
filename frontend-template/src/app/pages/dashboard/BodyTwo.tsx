import { Box, Container, Flex, Heading, Text, VStack, Separator } from "@chakra-ui/react"

const BodyTwo = () => {
  const features = [
    {
      number: "#1",
      title: "Hacus Habitasse",
      description: "Neque egestas odio nisi congue quisque."
    },
    {
      number: "#2",
      title: "Natoque Penatibus",
      description: "Ultrices tincidunt arcu non sodales vestibulum."
    },
    {
      number: "#3",
      title: "Tincidunt Ornare",
      description: "Dignissim diam quis enim lobortis scelerisque."
    },
    {
      number: "#4",
      title: "Aliquam Sagittis",
      description: "Venenatis cras sed felis eget aliquet commodo."
    }
  ]

  return (
    <Box bg="white" minH="auto" p={0}>
      <Container maxW="1400px" py={2}>
        
        <Flex gap={4} h="180px">
        
          {features.map((feature, index) => (
            <Box 
              key={index}
              flex="1" 
              bgColor="#E7EBEE" 
              borderRadius="3xl" 
              overflow="hidden" 
              cursor="pointer" 
              as="button"
              p={6}
              textAlign="left"
              _hover={{ 
                bgColor: "#64388d",
                "& .feature-number, & .feature-title, & .feature-description, & .feature-separator": {
                  color: "white",
                  borderColor: "white"
                }
              }}
              transition="all 0.3s"
              onClick={() => console.log(`Clicked ${feature.title}`)}
            >
              <VStack align="flex-start" gap={2}>
                <Text 
                  className="feature-number"
                  fontSize="sm" 
                  fontWeight="bold" 
                  color="blackAlpha.500"
                  transition="color 0.3s"
                  fontFamily="'Poppins', sans-serif"
                >
                  {feature.number}
                </Text>
                
                <Heading 
                  className="feature-title"
                  fontSize="xl" 
                  color="black"
                  transition="color 0.3s"
                  fontFamily="'Poppins', sans-serif"
                >
                  {feature.title}
                </Heading>

                 <Separator 
                  className="feature-separator"
                  width="25px" 
                  borderWidth="1px" 
                  borderColor="blackAlpha.400"
                  borderRadius="full"
                  transition="borderColor 0.3s"
                />

                <Text 
                  className="feature-description"
                  fontSize="sm" 
                  color="blackAlpha.600"
                  transition="color 0.3s"
                  fontFamily="'Poppins', sans-serif"
                >
                  {feature.description}
                </Text>
              </VStack>
            </Box>
          ))}
        </Flex>
      </Container>
    </Box>
  )
}

export default BodyTwo