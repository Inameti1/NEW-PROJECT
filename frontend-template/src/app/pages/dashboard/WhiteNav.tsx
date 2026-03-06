import { Link } from 'react-router-dom'
import { 
  Box, HStack, Button, Flex, Icon, Image,
  VStack, Text, Input, Checkbox,
  Dialog,
  Portal,
  CloseButton,
  Circle,
  Badge
} from '@chakra-ui/react'
import useCartStore from '@stores/cart.store'
import { LuBackpack, LuSearch, LuUser } from 'react-icons/lu'
import { useState } from 'react'
import { PasswordInput } from '@components/ui/password-input'

const logo_IMGG = "src/app/images/logo-dark.svg"

export default function WhiteNav() {
  const [open, setOpen] = useState(false)
  const [checked, setChecked] = useState(false) 
  const cartCount = useCartStore((s) => s.items.length)
  const homeLink=[{name:"Home", path:"/"}]
  const navLinks =[
    {name:"Products", path:"/product"},
    {name:"About Us", path:"/about"},
    {name:"Blog", path:"/blog"},
    {name:"Contact Us", path:"/contact"}
  ]

  return (
    <>
      <Box as="header" bgColor="white" borderBottomWidth={1} borderColor="white" px={6} py={3} pt={5} fontFamily="'Poppins', sans-serif">
        <HStack justify="space-between">
          <Flex justify="left" align="center">
            <Image src={logo_IMGG} alt="Logo" h={{ base: "60px", md: "80px", lg: "70px" }}
              w="auto"
              objectFit="contain"
              maxW="120px" 
            />
          </Flex>

          <Flex justify="center">
            <HStack ml={6}>
              {homeLink.map((item) => (
                <Button bgColor="white" color="blackAlpha.700" fontWeight="md" fontSize="sm" _hover={{ color:"blue.700"}} key={item.name}>
                  <Link to={item.path}>
                  {item.name}
                  </Link>
                </Button>
              ))}
              {navLinks.map((item) => (
                <Button bgColor="white" color="blackAlpha.700" fontWeight="md" fontSize="sm" _hover={{ color: "blue.700"}} key={item.name}>
                  <Link to={item.path}>
                    {item.name} 
                  </Link>
                </Button>
              ))}
            </HStack>
          </Flex>

           <HStack gap="4">


<Dialog.Root size="full" motionPreset="slide-in-bottom">
  <Dialog.Trigger asChild>
    
      <Icon size="sm" color="blackAlpha.700" _hover={{ color: "blue.700" }}><LuSearch /></Icon>

  </Dialog.Trigger>
  <Portal>
    <Dialog.Backdrop bg="rgba(37, 38, 43, 0.85)" />
    <Dialog.Positioner>
      <Dialog.Content bg="transparent" p="0" width="100%" height="100vh" display="flex" alignItems="center" justifyContent="center">
        <Box width="200%" maxW="600px" mx="auto" textAlign="center" position="relative">
          <Box position="relative" width="100%">
            <Input 
              id="search-input"
              placeholder="Search" 
              variant="flushed" 
              size="2xl"
              color="white"
              fontSize="4xl"
              fontWeight="light"
              bg="transparent"
              _placeholder={{ color: "rgba(255, 255, 255, 0.5)", fontSize: "4xl", fontWeight: "light", opacity: 1 }}
              borderBottom="1px solid"
              borderBottomColor="#153394"
              px="4"
              py="6"
              pr="60px"
              _focus={{ borderBottomColor: "#153394", outline: "none" }}
              autoFocus
              onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
                if (e.key === 'Enter') {
                  
                  console.log('Search submitted:', e.currentTarget.value);
                }
              }}
            />
            <Circle
              as="button"
              position="absolute"
              bg="#153394"
              right="10px"
              top="50%"
              transform="translateY(-50%)"
              size="10"
              border="none"
              cursor="pointer"
              p={2}
              onClick={() => {
                
                const input = document.getElementById('search-input') as HTMLInputElement;
                if (input) {
                  console.log('Search submitted:', input.value);
                }
              }}
            >
              <Icon 
                as={LuSearch} 
                color="whiteAlpha.600" 
                boxSize="6"
                _hover={{ color: "whiteAlpha.900" }}
              />
            </Circle>
          </Box>
        </Box>
        <Dialog.CloseTrigger asChild>
          <Box position="absolute" top="20px" right="20px">
            <CloseButton 
              size="lg" 
              color="whiteAlpha.600" 
              bg="rgba(37, 38, 43, 0.85)"
              borderRadius="full"
              p={1}
              _hover={{ color: "whiteAlpha.900", bg: "rgba(37, 38, 43, 0.85)" }} 
            />
          </Box>
        </Dialog.CloseTrigger>
      </Dialog.Content>
    </Dialog.Positioner>
  </Portal>
</Dialog.Root>
    
            
    
    <Dialog.Root placement="center" lazyMount open={open} onOpenChange={(e) => setOpen(e.open)}>
      <Dialog.Trigger asChild>
        
       <Icon size="md" color="blackAlpha.700" _hover={{ color: "blue.700" }}><LuUser /></Icon>
    
      </Dialog.Trigger>
      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content bg="whiteAlpha.900" borderRadius="md" p={4} width="100%" maxWidth="450px">
            <Dialog.Header>
            </Dialog.Header>
            <Dialog.Body>
               <VStack gap={4} align="stretch">
               <Box>
                <Text fontSize="xs" color="blackAlpha.800" mb={1}>Username or Email Address</Text>
                <Input 
                  type="text"
                  size="xl"
                  bg="whiteAlpha.900"
                  fontSize="sm"
                  color="blackAlpha.800"
                  borderColor="blackAlpha.600"
                  css={{ "--focus-color": "#3a0eb4" }}
                />
              </Box>
              <Box>
                <Text fontSize="xs" color="blackAlpha.800" mb={1}>Password</Text>
                <PasswordInput 
                  type="password"
                  size="xl"
                  fontSize="sm"
                  color="blackAlpha.800"
                  bg="whiteAlpha.900"
                  borderColor="blackAlpha.600"
                  css={{ "--focus-color": "#3a0eb4" }}
                />
              </Box>
              <HStack flex="1" justify="space-between" >
               <Checkbox.Root borderColor="blackAlpha.600" size="sm" checked={checked}
      onCheckedChange={(e) => setChecked(!!e.checked)}>
              <Checkbox.HiddenInput />
              <Checkbox.Control />
              <Checkbox.Label color="blackAlpha.800" fontSize="xs">Remember Me</Checkbox.Label>
              </Checkbox.Root>
  
              
              <Text color="blackAlpha.800" fontSize="xs" cursor="pointer" _hover={{ textDecoration: "blue" }}>
                Forgot Password?
              </Text>
             </HStack>
          
              <Button  
                mt={2}
                _hover={{ bg: "#3a0eb4", color: "white" }}
              >
                Log In
              </Button>
              </VStack>
            </Dialog.Body>
             <Dialog.CloseTrigger asChild>
                 <Box position="absolute" top="20px" right="20px">
          <CloseButton 
           size="lg" 
              color="whiteAlpha.600" 
              bg="rgba(37, 38, 43, 0.85)"
              borderRadius="full"
              p={1}
              _hover={{ color: "whiteAlpha.900", bg: "rgba(37, 38, 43, 0.85)" }} 
            /> 
            </Box>
          </Dialog.CloseTrigger>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
    <Link to="/cart" style={{ position: 'relative' }}>
<Icon size="md" color="blackAlpha.700" _hover={{ color: "blue.700" }}><LuBackpack /></Icon>
{cartCount > 0 && (
  <Badge
    position="absolute"
    top="-2px"
    right="-2px"
    borderRadius="full"
    bg="red.500"
    color="white"
    fontSize="xs"
    transform="scale(0.8)"  
    transformOrigin="top right"
    px={1}
>
    {cartCount}
</Badge>
)}
</Link>
            </HStack>
        </HStack>
      </Box>
    </>
  )
}
