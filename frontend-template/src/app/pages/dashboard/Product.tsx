import { Box, Breadcrumb, Button, Container, createListCollection, Flex, Heading, Image, Portal, Select, SimpleGrid, Text, VStack, Spinner } from "@chakra-ui/react"
import { LiaSlashSolid } from "react-icons/lia"
import NavBar from "./Nav"
import Footer from "./Footer"
import { Link, useNavigate } from "react-router"
import useCartStore from "@stores/cart.store"
import type { Product as ProductType } from "@type/product.type"
import { useState } from "react"

function Product() {
  const navigate = useNavigate()
  const addItem = useCartStore((state) => state.addItem)
  const items = useCartStore((state) => state.items)
  
  
  const [loadingStates, setLoadingStates] = useState<Record<string, boolean>>({})
  
  
  const isInCart = (productId: string) => {
    return items.some(item => item.id === productId)
  }

  const products: ProductType[] = [
    {
      id: "airpods-pro-1",
      name: "AirPods Pro",
      price: "$249.00",
      category: "GADGETS",
      image: "src/app/images/product-7-500x415.webp",
      productLink: "/",
      categoryLink: "/category/gadgets"
    },
    {
      id: "airtag-1",
      name: "AirTag",
      price: "$29.00",
      category: "GADGETS",
      image: "src/app/images/product-10-500x415.webp",
      productLink: "/",
      categoryLink: "/category/gadgets"
    },
    {
      id: "apple-watch-1",
      name: "Apple Watch Series 6",
      price: "$399.00",
      category: "GADGETS",
      image: "src/app/images/product-1-1-500x415.webp",
      productLink: "/",
      categoryLink: "/category/gadgets"
    },
    {
      id: "htc-vive-1",
      name: "HTC Vive Pro 2",
      price: "$699.00",
      category: "GADGETS, GAMING",
      image: "src/app/images/product-6-500x415.webp",
      productLink: "/",
      categoryLink: "/category/gadgets"
    },
    {
      id: "razer-blackshark-1",
      name: "Razer Blackshark",
      price: "$159.00",
      category: "GADGETS, GAMING",
      image: "src/app/images/product-5-500x415.webp",
      productLink: "/",
      categoryLink: "/category/gadgets"
    },
    {
      id: "samsung-s21-1",
      name: "Samsung Galaxy S21",
      price: "$799.00",
      category: "SMARTPHONES",
      image: "src/app/images/product-2-1-500x415.webp",
      productLink: "/",
      categoryLink: "/category/gadgets"
    },
    {
      id: "valve-index-1",
      name: "Valve Index Knuckles",
      price: "$419.00",
      category: "GAMING",
      image: "src/app/images/product-8-500x415.webp",
      productLink: "/",
      categoryLink: "/category/gaming"
    },
    {
      id: "xbox-elite-1",
      name: "XBOX Elite Controller",
      price: "$179.00",
      category: "GAMING",
      image: "src/app/images/product-3-500x415.webp",
      productLink: "/",
      categoryLink: "/category/gadgets"
    },
    {
      id: "xbox-series-x-1",
      name: "XBOX Series X",
      price: "$499.00",
      category: "GAMING",
      image: "src/app/images/product-4-500x415.webp",
      productLink: "/",
      categoryLink: "/category/gadgets"
    },
  ]

  const frameworks = createListCollection({
    items: [
      { name: "Default Sorting", value: "default" },
      { name: "Sort by Popularity", value: "popularity" },
      { name: "Sort by average rating", value: "rating" },
      { name: "Sort by latest", value: "latest" },
      { name: "Sort by price: low to high", value: "price-low-to-high" },
      { name: "Sort by price: high to low", value: "price-high-to-low" }
    ]
  })

  const handleAddToCart = (product: ProductType) => {
    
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
    <>
      <NavBar />
      <Box bgColor="#111518" p={6} borderRadius="md" color="white">
        <VStack pt="6" pb="4">
          <Breadcrumb.Root>
            <Breadcrumb.List>
              <Breadcrumb.Item>
                <Breadcrumb.Link asChild>
                  <Link to="/"><Text _hover={{ color: "whiteAlpha.900"}}>HOME</Text></Link>
                </Breadcrumb.Link>
              </Breadcrumb.Item>
              <Breadcrumb.Separator>
                <LiaSlashSolid />
              </Breadcrumb.Separator>
              <Breadcrumb.Item>
                <Breadcrumb.CurrentLink><Text color="whiteAlpha.900">PRODUCTS</Text></Breadcrumb.CurrentLink>
              </Breadcrumb.Item>
            </Breadcrumb.List>
          </Breadcrumb.Root>
        </VStack>
        <VStack mb="8" mt="4">
          <Heading fontSize="6xl" fontWeight="bolder" mt="8" mb="10" color="whiteAlpha.900">Products</Heading>
        </VStack>
      </Box>

      <Box bg="white" display="flex" alignItems="center" p="6">
        <Container maxW="1500px">
          <Flex justify="space-between" align="center" mb={8}>
            <Text fontSize="xs" color="blackAlpha.600">
              SHOWING ALL 9 RESULTS
            </Text>
            
            <Select.Root collection={frameworks} size="sm" width="200px">
              <Select.HiddenSelect />
              <Select.Label></Select.Label>
              <Select.Control>
                <Select.Trigger>
                  <Select.ValueText placeholder={frameworks.items[0]?.name} />
                </Select.Trigger>
                <Select.IndicatorGroup>
                  <Select.Indicator />
                </Select.IndicatorGroup>
              </Select.Control>
              <Portal>
                <Select.Positioner>
                  <Select.Content fontWeight="normal" bg="white" color="blackAlpha.900" borderColor="#f5f5f5" borderWidth="sm" borderRadius="md" width="200px">
                    {frameworks.items.map((framework) => (
                      <Select.Item item={framework} key={framework.value}>
                        {framework.name}
                        <Select.ItemIndicator />
                      </Select.Item>
                    ))}
                  </Select.Content>
                </Select.Positioner>
              </Portal>
            </Select.Root>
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
                  <Link to={product.productLink}>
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
                  </Link>
                  
                  <VStack p={6} align="flex-start" gap={3}>
                    <Link to={product.productLink} style={{ textDecoration: "none" }}>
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
                    </Link>
                    
                    <Text fontSize="md" fontWeight="bold" color="blackAlpha.700">
                      {product.price}
                    </Text>
                    
                    <Link to={product.categoryLink!} style={{ textDecoration: "none" }}>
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
                    </Link>
                  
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

      <Footer />
    </>
  )
}

export default Product