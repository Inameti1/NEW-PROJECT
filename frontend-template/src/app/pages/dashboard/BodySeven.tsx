import { Box, Container, Flex, Heading, Text, Button, VStack, Image, SimpleGrid } from "@chakra-ui/react"
import { Link as RouterLink } from "react-router-dom"
import useCartStore from "@stores/cart.store"
import type { Product } from "@type/product.type"

const BodySeven = () => {
  const addItem = useCartStore((state) => state.addItem)
  
  const products: Product[] = [
     {
       id: "1", 
       title: "Amet Commodo Nulla Facilisi Vehicula Ipsum",
       category: "USEFUL",
       description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do…",
       image: "src/app/images/article-image-5-500x415.webp",
       productLink: "/",
       categoryLink: "/category/gadgets"
     },
     {
       id: "2", 
       title: "Urnaneque Viverra Justo Ultrices Sapieneget",
       category: "GADGETS",
       description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do…",
       image: "src/app/images/article-image-4-500x415.webp",
       productLink: "/",
       categoryLink: "/category/gadgets"
     },
     {
       id: "3", 
       title: "Tristique Magna Amet Purus Gravida Quisblandit",
       category: "EXPIRIENCE",
       description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do…",
       image: "src/app/images/article-image-6-500x415.webp",
       productLink: "/",
       categoryLink: "/category/gadgets"
     }
   ]
 
  return (
    <Box bg="white" minH="100vh" display="flex" alignItems="center" p={6} fontFamily="'Inter', sans-serif">
      <Container maxW="1200px">
        
        <Flex justify="space-between" align="center" mb={8}>
          <VStack align="flex-start" gap={1}>
            <Heading fontSize="4xl" fontWeight="bold" color="black">
              Latest News
            </Heading>
            <Text fontSize="md" color="blackAlpha.600">
              Feugiat pretium nibh ipsum consequat commodo.
            </Text>
          </VStack>
          
          <RouterLink to="/">
            <Button 
              size="lg"
              borderColor="#f5f5f5" 
              fontWeight="bold"
              color="blackAlpha.700"
              _hover={{ 
                bg: "#5243d8", 
                color: "white",
              }}
              transition="all 0.2s"
            >
              View All
            </Button>
          </RouterLink>
        </Flex>

        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap={6}>
          {products.map((product) => (
            <Box 
              key={product.id} 
              bg="white" 
              borderRadius="2xl" 
              overflow="hidden"
              boxShadow="0 5px 20px rgba(0,0,0,0.05)"
              transition="all 0.3s ease"
              _hover={{
                boxShadow: "0 15px 30px rgba(0,0,0,0.1)",
                transform: "translateY(-5px)",
                "& .product-image": {
                  transform: "scale(1.1)", 
                }
              }}
            >
              
              <RouterLink to={product.productLink}>
                <Box 
                  h="350px" 
                  bg="#f5f5f5" 
                  position="relative"
                  overflow="hidden"
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                  cursor="pointer"
                >
                  <Image 
                    className="product-image"
                    src={product.image}
                    alt={product.title}
                    maxW="100%"
                    maxH="100%"
                    w="auto"
                    h="auto"
                    objectFit="contain"
                    transition="transform 0.5s ease"
                    transform="scale(1)" 
                  />
                </Box>
              </RouterLink>
              
              
              <VStack p={6} align="flex-start" gap={3}>
            
                <RouterLink to={product.productLink} style={{ textDecoration: "none" }}>
                  <Text fontSize="xs" fontWeight="md" color="blackAlpha.700" pb="6" _hover={{ color: "blue"}}>
                    {product.category}
                  </Text> 
                  
                  <Heading 
                    fontSize="xl" 
                    fontWeight="bold" 
                    color="blackAlpha.900"
                    _hover={{ color: "blue" }}
                    transition="color 0.2s"
                    cursor="pointer"
                  >
                    {product.title}
                  </Heading>
                </RouterLink>
                
                
                <Text 
                  color="blackAlpha.600" 
                  fontSize="md"
                  fontWeight="light"
                  cursor="pointer"
                >
                  {product.description}
                </Text>

    
                <Button 
                  bg="#f5f5f5"
                  color="blackAlpha.800"
                  size="md"
                  fontWeight="bold"
                  py={6}
                  borderRadius="lg"
                  _hover={{ 
                    bg: "#5243d8", 
                    transform: "scale(1.02)",
                    color: "white",
                  }}
                  transition="all 0.2s"
                  onClick={() => addItem({
                      id: product.id, 
                      name: product.title,
                      image: product.image,
                      productLink: product.productLink,
                      category: product.category,
                      categoryLink: product.categoryLink,
                    })}
                >
                  Read More
                </Button>
              </VStack>
            </Box>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  )
}

export default BodySeven