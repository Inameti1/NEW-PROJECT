import { Box, Breadcrumb, Heading, Text, VStack, HStack, Container, Flex, Icon, Input, Button, Field, SimpleGrid, Image, Spinner } from "@chakra-ui/react"
import NavBar from "./Nav"
import { Link, useNavigate } from "react-router"
import { LiaSlashSolid } from "react-icons/lia"
import { LuMail, LuMapPin, LuPhone } from "react-icons/lu"
import Subscribe from "./Subscribe"
import Footer from "./Footer"
import useCartStore from "@stores/cart.store"
import type { Product } from "@type/product.type"
import { useState } from "react"

function ContactUs() {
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
                  <Text color="whiteAlpha.900">CONTACT US</Text>
                </Breadcrumb.CurrentLink>
              </Breadcrumb.Item>
            </Breadcrumb.List>
          </Breadcrumb.Root>
        </VStack>
        <VStack mb="8">
          <Heading fontSize="6xl" fontWeight="bolder" mt="2" mb="10" color="whiteAlpha.900">
            Contact Us
          </Heading>
        </VStack>
      </Box>
       
      <Box bg="white" minH="100vh" position="relative">
        <Container 
          maxW="1200px" 
          position="relative" 
          top="-80px"
          boxShadow="0 20px 40px rgba(0,0,0,0.15)"
          borderRadius="xl"
          bg="white"
          p="8"
        >
          <Flex 
            direction={{ base: "column", md: "row" }} 
            justify="space-between" 
            align="center"
            gap={{ base: 6, md: 4 }}
            flexWrap="wrap"
          >
            <HStack gap={3} mt="6" flex={{ base: "1 1 200px", md: "0 1 auto" }} minW={{ base: "200px", md: "auto" }}>
              <Icon color="#0f233d" fontSize="4xl"><LuMapPin /></Icon>
              <VStack align="flex-start">
                <Heading fontWeight="bold" fontSize="xl" color="blackAlpha.900">
                  Physical Address
                </Heading>
                <Text mt="4" fontSize="sm" color="blackAlpha.700">304 North Cardinal St.</Text>
                <Text mb="10" fontSize="sm" color="blackAlpha.700">Dorchester Center, MA 02124</Text>
              </VStack>
            </HStack>

            <HStack gap={3} mt="6" flex={{ base: "1 1 200px", md: "0 1 auto" }} minW={{ base: "200px", md: "auto" }}>
              <Icon color="#0f233d" fontSize="4xl"><LuPhone /></Icon>
              <VStack align="flex-start">
                <Heading fontWeight="bold" fontSize="xl" color="blackAlpha.900">
                  Phone Numbers
                </Heading>
                <Text mt="4" fontSize="sm" color="blackAlpha.700">1-555-123-4567</Text>
                <Text mb="10" fontSize="sm" color="blackAlpha.700">1-800-123-4567</Text>
              </VStack>
            </HStack>

            <HStack gap={3} mt="6" flex={{ base: "1 1 200px", md: "0 1 auto" }} minW={{ base: "200px", md: "auto" }}>
              <Icon color="#0f233d" fontSize="4xl"><LuMail /></Icon>
              <VStack align="flex-start">
                <Heading fontWeight="bold" fontSize="xl" color="blackAlpha.900">
                  Email Address
                </Heading>
                <Text mt="4" fontSize="sm" color="blackAlpha.700">info@company.com</Text>
                <Text mb="10" fontSize="sm" color="blackAlpha.700">contact@company.com</Text>
              </VStack>
            </HStack>
          </Flex>
        </Container>

        <Container maxW='container.xl'>
          <Flex 
            direction={{ base: "column", md: "row" }} 
            align="center" 
            justify="space-between" 
            gap={{ base: 8, md: 16 }}
          >
            <Flex 
              direction="column" 
              align="flex-start" 
              w={{ base: "100%", md: "50%" }}
              mt={{ base: -4, md: -6 }}
            >
              <Box 
                borderRadius="lg" 
                overflow="hidden"
                width="100%"
                height="600px"
              >
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15901.287894704357!2d6.91507797318597!3d4.885645321441164!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1069d07694c6e9df%3A0xdae693009c63a14c!2sAlakahia%20500102%2C%20Rivers!5e0!3m2!1sen!2sng!4v1771928525875!5m2!1sen!2sng" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </Box>
            </Flex>
            
            <Flex 
              w={{ base: "100%", md: "50%" }} 
              mt={{ base: -4, md: -6 }}
              align="flex-start"
              position="relative"
              left={{ base: "0", md: "-10px" }}
            >
              <Box width="100%" height="600px">
                <Heading fontSize="4xl" fontWeight="bold" color="blackAlpha.900" mb="6">
                  Send us a message
                </Heading>
                <Text fontSize="md" color="blackAlpha.700" mb="4">
                  Massa tincidunt nunc pulvinar sapien et ligula ullamcorper. Id eu nisl nunc mi ipsum faucibus vitae aliquet. Magna sit amet purus gravida quis blandit turpis cursus in.
                </Text>
                <VStack>
                  <Field.Root>
                    <Field.Label></Field.Label>
                    <HStack gap={4} w="100%">
                      <Input size="lg" borderColor="#E7EBEE" placeholder="First Name" />
                      <Input size="lg" borderColor="#E7EBEE" placeholder="Last Name" />
                    </HStack>
                  </Field.Root>
                
                  <Field.Root>
                    <Field.Label></Field.Label>   
                    <HStack gap={4} w="100%">
                      <Input size="lg" borderColor="#E7EBEE" placeholder="Your Email" />
                      <Input size="lg" borderColor="#E7EBEE" placeholder="Phone Number" />
                    </HStack>
                  </Field.Root>
              
                  <Field.Root>
                    <Field.Label></Field.Label>
                    <Input size="lg" borderColor="#E7EBEE" placeholder="Subject" />
                    <Input size="lg" borderColor="#E7EBEE" placeholder="Your Message" height="200px" />
                  </Field.Root>
              
                  <Button bg="#E7EBEE" color="blackAlpha.900" px="8" py="6" borderRadius="lg" fontWeight="bold" _hover={{ bg: "#163657", color: "whiteAlpha.900" }} transition="all 0.2s">
                    Send Message
                  </Button>
                </VStack>
              </Box>
            </Flex>
          </Flex>
        </Container>
      </Box>

      <Box bg="white" minH="100vh" display="flex" alignItems="center" p="6">
        <Container maxW="1200px" mt="10">
          <Flex justify="space-between" align="center" mb={8}>
            <VStack align="flex-start" gap={1}>
              <Heading fontSize="4xl" fontWeight="bold" color="black">
                Trending Now
              </Heading>
              <Text fontSize="md" color="blackAlpha.600">
                Feugiat pretium nibh ipsum consequat commodo.
              </Text>
            </VStack>
            
            <Link to="/">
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
            </Link>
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

      <Subscribe />
      <Footer />
    </>
  )
}

export default ContactUs