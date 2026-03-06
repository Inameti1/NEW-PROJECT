import { Box, Breadcrumb, Button, Container, Heading, Image, SimpleGrid, Text, VStack } from "@chakra-ui/react"
import { LiaSlashSolid } from "react-icons/lia"
import { Link } from "react-router"
import NavBar from "./Nav"
import Footer from "./Footer"
import useCartStore from "@stores/cart.store"
import type { Product } from "@type/product.type"

function Blog(){
    const addItem = useCartStore((state) => state.addItem)
    const product: Product[] = [
     {
       title: "Amet Commodo Nulla Facilisi Vehicula Ipsum",
       category: "USEFUL",
       description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do…",
       image: "src/app/images/article-image-5-500x415.webp",
       productLink: "/",
      categoryLink: "/category/gadgets"
     },
     {
       title:"Urnaneque Viverra Justo Ultrices Sapieneget",
       category: "GADGETS",
       description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do…",
       image: "src/app/images/article-image-4-500x415.webp",
       productLink: "/",
      categoryLink: "/category/gadgets"
     },
     {
       title: "Tristique Magna Amet Purus Gravida Quisblandit",
       category: "EXPIRIENCE",
       description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do…",
       image: "src/app/images/article-image-6-500x415.webp",
       productLink: "/",
      categoryLink: "/category/gadgets"
     },
      {
       title: "Massa Ultricies Hendrerit Dolor Magna",
       category: "USEFUL",
       description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do…",
       image: "src/app/images/article-image-3-500x415.webp",
       productLink: "/",
      categoryLink: "/category/gadgets"
     },
      {
       title: "Consequat Mauris Nunc Congue Suscipit",
       category: "EXPIRIENCE",
       description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do…",
       image: "src/app/images/article-image-2-500x415.webp",
       productLink: "/",
      categoryLink: "/category/gadgets"
     },
      {
       title: "Fermentum Faucibus Ornare Quam Viverra",
       category: "GADGETS",
       description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do…",
       image: "src/app/images/article-image-1-500x415.webp",
       productLink: "/",
      categoryLink: "/category/gadgets"
     }
   ]
    return(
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
                                  <Breadcrumb.CurrentLink><Text color="whiteAlpha.900">BLOG</Text></Breadcrumb.CurrentLink>
                              </Breadcrumb.Item>
                          </Breadcrumb.List>
                      </Breadcrumb.Root>
                      </VStack>
                      <VStack mb="8" mt="4">
                          <Heading fontSize="6xl" fontWeight="bolder" mt="8" mb="10" color="whiteAlpha.900">Blog</Heading>
                      </VStack>
                      </Box>

                      <Box bg="white" minH="100vh" display="flex" alignItems="center" p={6}>
                            <Container maxW="1200px">
                      
                              <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap={6}>
                                {product.map((product, index) => (
                                  <Box 
                                    key={index}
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
                                    
                                    <Link to={product.productLink}>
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
                                    </Link>
                                    
                                    
                                    <VStack p={6} align="flex-start" gap={3}>
                                  
                                      <Link to={product.productLink} style={{ textDecoration: "none" }}>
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
                                      </Link>
                                      
                                      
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
                          <Footer />
      
      </>
    )
}


export default Blog