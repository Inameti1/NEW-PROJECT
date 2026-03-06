import { Box, Container, VStack, Text, Button, HStack, Image, Breadcrumb, NumberInput, IconButton } from '@chakra-ui/react'
import { LuMinus, LuPlus } from 'react-icons/lu'
import { Link } from 'react-router'

export default function AirtagPage() {
  return (
    <Box bg="white" minH="100vh">
      <Container maxW="6xl" py={12}>
         <Breadcrumb.Root size="md" pb="10" pt="6">
      <Breadcrumb.List>
        <Breadcrumb.Item>
          <Breadcrumb.Link href="/" color="blue.700">HOME</Breadcrumb.Link>
        </Breadcrumb.Item>
        <Breadcrumb.Separator>/</Breadcrumb.Separator>
        <Breadcrumb.Item>
          <Breadcrumb.Link href="#" color="blue.700">GADGETS</Breadcrumb.Link>
        </Breadcrumb.Item>
        <Breadcrumb.Separator>/</Breadcrumb.Separator>
        <Breadcrumb.Item>
          <Breadcrumb.CurrentLink color="blackAlpha.700">AIRPODS PRO</Breadcrumb.CurrentLink>
        </Breadcrumb.Item>
      </Breadcrumb.List>
    </Breadcrumb.Root>
        <HStack gap={12} align="flex-start">
        
          <Box flex={1}>
            <Box 
              bg="gray.100" 
              w="100%" 
              h="700px" 
              borderRadius="xl"
              display="flex"
              alignItems="center"
              justifyContent="center"
            >
              <Image 
              src="src/app/images/product-10-500x415.webp" 
              />
            </Box>
          </Box>


          <VStack flex={1} gap={6} align="flex-start">
            
            <VStack align="flex-start" gap={2}>
              <Text fontSize="3xl" fontWeight="bold" color="blackAlpha.900">Airtag</Text>
              <Text fontSize="xl" fontWeight="semibold" color="blackAlpha.700">$29.00</Text>
            </VStack>

            
            <VStack align="flex-start" gap={6}>
              <Text color="blackAlpha.700" lineHeight="tall" fontSize="sm">
              Eget egestas purus viverra accumsan in nisl. Dignissim diam quis enim lobortis scelerisque fermentum dui. Sed adipiscing diam donec adipiscing tristique. Aliquet enim tortor at auctor urna nunc id cursus metus. Amet commodo nulla facilisi nullam vehicula ipsum a arcu cursus. Id cursus metus aliquam eleifend mi in nulla posuere.
              </Text>

              <Text color="blackAlpha.700" lineHeight="tall" fontSize="sm">
                Pellentesque nec nam aliquam sem et tortor. Varius sit amet mattis vulputate enim nulla. Ipsum dolor sit amet consectetur.
              </Text>

              <Text color="blackAlpha.700" lineHeight="tall" fontSize="sm">
                Lobortis scelerisque fermentum dui faucibus in ornare quam viverra orci. Proin sagittis nisl rhoncus mattis. Imperdiet sed euismod nisi porta lorem mollis aliquam ut porttitor. Amet aliquam id diam maecenas ultricies mi eget.
              </Text>
            </VStack>

            
           <Box pt={4} w="full">
  <HStack gap={4} w="full">

    <NumberInput.Root 
      defaultValue="1" 
      color="blackAlpha.700" 
      unstyled 
      spinOnPress={false} 
      min={1}
    >
      <HStack gap="2">
        <NumberInput.DecrementTrigger asChild>
          <IconButton bg="white" size="sm" color="blackAlpha.700">
            <LuMinus />
          </IconButton>
        </NumberInput.DecrementTrigger>
        <NumberInput.ValueText textAlign="center" fontSize="lg" minW="3ch" />
        <NumberInput.IncrementTrigger asChild>
          <IconButton bg="white" size="sm" color="blackAlpha.700">
            <LuPlus />
          </IconButton>
        </NumberInput.IncrementTrigger>
      </HStack>
    </NumberInput.Root>
    
    
    <Button 
      bg="#E7EBEE" 
      color="blackAlpha.900" 
      size="lg" 
      px={12} 
      py={7}
      borderRadius="md"
      flex={1}  
      _hover={{ bg: "#5243d8", color:"white" }}
    >
      Add to Cart
    </Button>
  </HStack>
</Box>

<Box>
    <HStack>
    <Text color="blackAlpha.700" fontSize="sm" fontWeight="bold" >CATEGORY:</Text>
    <Link to="#"><Text color="blackAlpha.600" fontSize="sm" fontWeight="md" _hover={{ color:"blue.700" }} >GADGETS</Text></Link>
    </HStack>
</Box>
          </VStack>
        </HStack>
      </Container>
    </Box>
  )
}