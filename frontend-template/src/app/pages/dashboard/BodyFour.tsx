import { Box, Container, Flex, Heading, Text, Button, VStack, Image, SimpleGrid, Spinner } from "@chakra-ui/react"
import { Link as RouterLink, useNavigate } from "react-router-dom"
import useCartStore from "@stores/cart.store"
import type { Product } from "@type/product.type"
import { useState } from "react"

const BodyFour = () => {
  const navigate = useNavigate()
  const addItem = useCartStore((state) => state.addItem)
  const items = useCartStore((state) => state.items)
  
  
  const [loadingStates, setLoadingStates] = useState<Record<string, boolean>>({})
  
  
  const isInCart = (productId: string) => {
    return items.some(item => item.id === productId)
  }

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
      id: "airtag-1", 
      name: "AirTag",
      price: "$29.00",
      category: "GADGETS",
      image: "src/app/images/product-10-500x415.webp",
      productLink: "/airtag",
      categoryLink: "/category/gadgets"
    },
    {
      id: "apple-watch-1", 
      name: "Apple Watch Series 6",
      price: "$399.00",
      category: "GADGETS",
      image: "src/app/images/product-1-1-500x415.webp",
      productLink: "/apple",
      categoryLink: "/category/gadgets"
    },
    {
      id: "htc-vive-1", 
      name: "HTC Vive Pro 2",
      price: "$699.00",
      category: "GADGETS",
      image: "src/app/images/product-6-500x415.webp",
      productLink: "/",
      categoryLink: "/category/gadgets"
    },
    {
      id: "razer-blackshark-1", 
      name: "Razer Blackshark",
      price: "$159.00",
      category: "GADGETS",
      image: "src/app/images/product-5-500x415.webp",
      productLink: "/",
      categoryLink: "/category/gadgets"
    },
    {
      id: "samsung-s21-1", 
      name: "Samsung Galaxy S21",
      price: "$799.00",
      category: "GADGETS",
      image: "src/app/images/product-2-1-500x415.webp",
      productLink: "/",
      categoryLink: "/category/gadgets"
    }
  ]

  const handleAddToCart = (product: Product) => {
    
    if (isInCart(product.id)) {
      navigate('/cart')
      return
    }
    
    
    setLoadingStates(prev => ({ ...prev, [product.id]: true }))
    
    
    setTimeout(() => {
      addItem(product)
      setLoadingStates(prev => ({ ...prev, [product.id]: false }))
    }, 500) 
  }

  return (
    <Box bg="white" minH="100vh" display="flex" alignItems="center" p={6}>
      <Container maxW="1200px">
      
        <Flex justify="space-between" align="center" mb={8}>
          <VStack align="flex-start" gap={1}>
            <Heading fontSize="4xl" fontWeight="bold" color="black">
              Featured Products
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
          {products.map((product) => {
            const isLoading = loadingStates[product.id]
            const inCart = isInCart(product.id)
            
            return (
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
                      color: "white"
                    }}
                    transition="all 0.2s"
                    onClick={() => handleAddToCart(product)}
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <Spinner size="sm" color="blackAlpha.700" />
                    ) : inCart ? (
                      "View Cart"
                    ) : (
                      "Add to cart"
                    )}
                  </Button>
                </VStack>
              </Box>
            )
          })}
        </SimpleGrid>
      </Container>
    </Box>
  )
}

export default BodyFour