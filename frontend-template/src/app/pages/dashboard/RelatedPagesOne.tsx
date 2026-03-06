import { Box, Container, Flex, Heading, Text, Button, VStack, Image, SimpleGrid } from "@chakra-ui/react"
import { Link as RouterLink } from "react-router-dom"
import useCartStore from "@stores/cart.store"
import type { Product } from "@type/product.type"

const RelatedProductsOne = () => {
  const addItem = useCartStore((state) => state.addItem)
  const products: Product[] = [
    {
      id: "airpods-pro-1", 
      name: "AirPods Pro",
      price: "$249.00",
      category: "GADGETS",
      image: "src/app/images/product-7-500x415.webp",
      productLink: "/airpod",
      categoryLink: "/category/gadgets"
    },
    {
      id: "apple-watch-6-2", 
      name: "Apple Watch Series 6",
      price: "$399.00",
      category: "GADGETS",
      image: "src/app/images/product-1-1-500x415.webp",
      productLink: "/",
      categoryLink: "/category/gadgets"
    },
    {
      id: "htc-vive-pro-3", 
      name: "HTC Vive Pro 2",
      price: "$699.00",
      category: "GADGETS",
      image: "src/app/images/product-6-500x415.webp",
      productLink: "/",
      categoryLink: "/category/gadgets"
    },
    {
      id: "razer-blackshark-4", 
      name: "Razer Blackshark",
      price: "$159.00",
      category: "GADGETS",
      image: "src/app/images/product-5-500x415.webp",
      productLink: "/",
      categoryLink: "/category/gadgets"
    },
  ]

  return (
    <Box bg="white" minH="100vh" display="flex" alignItems="center" p={6} fontFamily="'Inter', sans-serif">
      <Container maxW="1200px">
      
        <Flex justify="space-between" align="center" mb={8}>
          <VStack align="flex-start" gap={1}>
            <Heading fontSize="xl" fontWeight="bold" color="black">
              Related products
            </Heading>
          </VStack>
        </Flex>

        <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} gap={6}>
          {products.map((product) => ( 
            <Box 
              key={product.id} 
              bg="white" 
              borderRadius="2xl" 
              overflow="hidden"
              boxShadow="0 5px 20px rgba(0,0,0,0.05)"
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
                  p={6}
                  cursor="pointer"
                >
                  <Image 
                    src={product.image}
                    alt={product.name}
                    maxW="100%"
                    maxH="100%"
                    w="auto"
                    h="auto"
                    objectFit="contain"
                    transition="transform 0.3s"
                    _hover={{ transform: "scale(1.05)" }}
                  />
                </Box>
              </RouterLink>
              
          
              <VStack p={6} align="flex-start" gap={3}>
          
                <RouterLink to={product.productLink} style={{ textDecoration: "none" }}>
                  <Heading 
                    fontSize="md" 
                    fontWeight="bold" 
                    color="blackAlpha.900"
                    _hover={{ color: "blue" }}
                    transition="color 0.2s"
                    cursor="pointer"
                  >
                    {product.name}
                  </Heading>
                </RouterLink>
                
                <Text fontSize="md" fontWeight="bold" color="blackAlpha.700">
                  {product.price}
                </Text>
                
      
                <RouterLink to={product.categoryLink!} style={{ textDecoration: "none" }}>
                  <Text 
                    color="blackAlpha.700" 
                    fontSize="xs"
                    fontWeight="bolder"
                    _hover={{ color: "blue" }}
                    transition="color 0.2s"
                    cursor="pointer"
                  >
                    {product.category}
                  </Text>
                </RouterLink>

              
                <Button 
                  bg="#f5f5f5"
                  color="blackAlpha.700"
                  size="lg"
                  fontWeight="bold"
                  py={6}
                  borderRadius="lg"
                  _hover={{ 
                    bg: "#5243d8", 
                    transform: "scale(1.02)",
                  }}
                  transition="all 0.2s"
                  onClick={() => addItem(product)} 
                >
                  Add to cart
                </Button>
              </VStack>
            </Box>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  )
}

export default RelatedProductsOne