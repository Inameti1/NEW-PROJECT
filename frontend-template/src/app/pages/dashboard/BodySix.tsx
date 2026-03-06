import { Box, Container, Flex, Heading, Text, Button, VStack, Icon, Circle } from "@chakra-ui/react"
import { LuCircleEllipsis, LuGhost, LuStar } from "react-icons/lu"

const SpecialOffers = () => {
  const offers = [
    {
      title: "Special Offers",
      description: "Lorem ipsum consectetur adipiscing eiusmod tempor incididunt labore dolore magna aliqua.",
      icon: LuStar,
      color: "white",
      bgColor: "black"
    },
    {
      title: "Amazing Events",
      description: "Massa tincidunt nunc pulvinar sapien et ligula ullamcorper blandit turpis cursus commodo sed egestas egestas.",
      icon: LuGhost,
      color: "white",
      bgColor: "black"
    },
    {
      title: "Human Reviews",
      description: "Ullamcorper malesuada proin libero nunc consequat interdum varius consequat mauris nunc congue nisi vitae.",
      icon: LuCircleEllipsis,
      color: "white",
      bgColor: "black"
    }
  ]

  return (
    <Box bg="white" minH="100vh" display="flex" alignItems="center" p={6}>
      <Container maxW="1200px">
        <Flex gap={6} direction={{ base: "column", md: "row" }}>
          {offers.map((offer, index) => (
            <Box
              key={index}
              flex="1"
              bg="white"
              borderRadius="3xl"
              borderColor="blackAlpha.900"
              p={8}
              transition="all 0.3s ease"
              cursor="pointer"
              _hover={{
                "& .offer-icon": {
                  bg: "blue.700", 
                  color: "white",
                },
                "& .arrow-icon": {
                  transform: "translateX(5px)",
                }
              }}
            >
              <VStack align="flex-start" gap={5}>
            
                <Circle
                  className="offer-icon"
                  bg={offer.bgColor}
                  p={4}
                  color={offer.color}
                  transition="all 0.4s"
                  display="inline-flex"
                >
                  <Icon as={offer.icon} boxSize={8} />
                </Circle>

              
                <Heading fontSize="2xl" fontWeight="bold" color="blackAlpha.900">
                  {offer.title}
                </Heading>

          
                <Text fontSize="md" color="blackAlpha.800" lineHeight="1.6">
                  {offer.description}
                </Text>

          
                <Button
                  className="learn-more"
                  bg="#E7EBEE"
                  color="blackAlpha.800"
                  size="md"
                  px={8}
                  py={6}
                  borderRadius="sm"
                  fontWeight="medium"
                  transition="all 0.3s"
                   _hover={{
                    bg: "blue.700",
                    color: "white",
                    textDecoration: "none",
                  }}
                >
                  Learn More
                </Button>
              </VStack>
            </Box>
          ))}
        </Flex>
      </Container>
    </Box>
  )
}

export default SpecialOffers