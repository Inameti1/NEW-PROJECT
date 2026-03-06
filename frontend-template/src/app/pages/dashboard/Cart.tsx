import { Box, Heading, Text, Image, Button, HStack, VStack, Flex, Input, IconButton } from "@chakra-ui/react";
import useCartStore from "@stores/cart.store";
import { LuBell, LuMinus, LuPlus } from "react-icons/lu";
import { useEffect } from "react";
import { Trash } from "lucide-react"

export default function Cart() {
    const { items, removeItem, incrementQuantity, decrementQuantity } = useCartStore();

    
    useEffect(() => {
        console.log('🔄 Items updated in component:', items.map(i => ({ quantity: i.quantity })));
    }, [items]);

    
    const getItemQuantity = (item: any) => {
        if (typeof item.quantity === 'number') return item.quantity;
        if (typeof item.quantity === 'string') return parseInt(item.quantity) || 1;
        return 1;
    };

    
    const handleIncrement = (index: number) => {
        incrementQuantity(index);
    };


    const handleDecrement = (index: number) => {
        decrementQuantity(index);
    };

    const calculateSubtotal = () => {
        return items.reduce((sum: number, item: any) => {
            let price = 0;
            if (typeof item.price === 'string') {
                const numericString = item.price.replace(/[^0-9.-]+/g, '');
                price = parseFloat(numericString) || 0;
            } else if (typeof item.price === 'number') {
                price = item.price;
            }
            const quantity = getItemQuantity(item);
            return sum + (price * quantity);
        }, 0);
    };

    const subtotal = calculateSubtotal();

    const handleRemoveItem = (index: number) => {
        removeItem(index);
    };

    if (items.length === 0) {
        return (
            <Box bg="white" p={6}>
                <VStack display="flex" align="flex-start" w="full" mt="10">
                    <Heading color="blackAlpha.900" fontSize="3xl" fontWeight="bold">
                        Cart
                    </Heading>

                    <Box bg="#E7EBEE" p="4" borderRadius="md" display="inline-block" w="full" mt="10">
                        <HStack gap="4" color="blackAlpha.700">
                            <LuBell />
                            <Text color="blackAlpha.700" fontSize="sm">
                                Your cart is currently empty.
                            </Text>
                        </HStack>
                    </Box>

                    <Button
                        bg="#E7EBEE"
                        size="md"
                        _hover={{ color: "white", bg: "#5243d8" }}
                        mt="10"
                    >
                        Return to Shop
                    </Button>
                </VStack>
            </Box>
        );
    }

    return (
        <Box bg="white" p={6}>
            <VStack display="flex" align="flex-start" w="full" mt="10" gap={6}>
                <Heading color="blackAlpha.900" fontSize="3xl" fontWeight="bold">
                    Cart
                </Heading>

                <Flex direction={{ base: "column", lg: "row" }} gap={8} w="full">
                    <Box flex="2" mt="10">
                        <VStack align="stretch" gap={4}>
                            <Flex 
                                direction="row" 
                                px={4} 
                                py={2} 
                                bg="gray.50" 
                                borderRadius="md"
                                display={{ base: "none", md: "flex" }}
                            >
                                <Box flex="2">
                                    <Text color="blackAlpha.900">Product</Text>
                                </Box>
                                <Box flex="1" textAlign="center">
                                    <Text color="blackAlpha.900">Quantity</Text>
                                </Box>
                                <Box flex="1" textAlign="right">
                                    <Text color="blackAlpha.900">Subtotal</Text>
                                </Box>
                                <Box w="40px"></Box> 
                            </Flex>

                            {items.map((item: any, idx: number) => {
                                let price = 0;
                                if (typeof item.price === 'string') {
                                    const numericString = item.price.replace(/[^0-9.-]+/g, '');
                                    price = parseFloat(numericString) || 0;
                                } else if (typeof item.price === 'number') {
                                    price = item.price;
                                }
                                
                                const quantity = getItemQuantity(item);
                                const itemDisplayTotal = price * quantity;

                                return (
                                    <Box
                                        key={idx}
                                        borderRadius="lg"
                                        p={4}
                                        bg="white"
                                    >
                                        <Flex direction={{ base: "column", md: "row" }} gap={4} align="center">
                                            <Flex flex="2" direction="row" gap={4} align="center">
                                                <Box
                                                    w="80px"
                                                    h="80px"
                                                    bg="gray.100"
                                                    borderRadius="md"
                                                    display="flex"
                                                    alignItems="center"
                                                    justifyContent="center"
                                                    overflow="hidden"
                                                    flexShrink={0}
                                                >
                                                    {item.image ? (
                                                        <Image
                                                            src={item.image}
                                                            alt={item.name}
                                                            boxSize="80px"
                                                            objectFit="contain"
                                                        />
                                                    ) : (
                                                        <Text fontSize="sm" color="blackAlpha.700">
                                                            {item.name}
                                                        </Text>
                                                    )}
                                                </Box>
                                                <VStack align="start" gap={1}>
                                                    <Text color="blackAlpha.700" fontWeight="medium">{item.name}</Text>
                                                    <Text color="blackAlpha.700" fontSize="sm">
                                                        ${price.toFixed(2)}
                                                    </Text>
                                                </VStack>
                                            </Flex>

                                            <Box flex="1" textAlign="center">
                                                <VStack gap={1}>
                                                    <Text fontSize="sm" color="blackAlpha.600" display={{ base: "block", md: "none" }}>
                                                        Quantity:
                                                    </Text>
                                                    <HStack gap="2" justify="center">
                                                        <IconButton 
                                                            size="sm" 
                                                            aria-label="Decrease quantity"
                                                            onClick={() => handleDecrement(idx)}
                                                            disabled={quantity <= 1}
                                                        >
                                                            <LuMinus />
                                                        </IconButton>
                                                        <Text 
                                                            textAlign="center" 
                                                            fontSize="sm" 
                                                            minW="3ch"
                                                            fontWeight="medium"
                                                            color="blackAlpha.700"
                                                        >
                                                            {quantity}
                                                        </Text>
                                                        <IconButton 
                                                            size="sm" 
                                                            aria-label="Increase quantity"
                                                            onClick={() => handleIncrement(idx)}
                                                        >
                                                            <LuPlus />
                                                        </IconButton>
                                                    </HStack>
                                                </VStack>
                                            </Box>

                                            <Box flex="1" textAlign="right">
                                                <VStack gap={1} align="flex-end">
                                                    <Text fontSize="sm" color="blackAlpha.600" display={{ base: "block", md: "none" }}>
                                                        Subtotal:
                                                    </Text>
                                                    <Text fontSize="sm" color="blackAlpha.700">
                                                        ${itemDisplayTotal.toFixed(2)}
                                                    </Text>
                                                </VStack>
                                            </Box>

                                            <Box w="40px" textAlign="right">
                                                <IconButton
                                                    aria-label="Remove item"
                                                    size="xs"
                                                    variant="surface"
                                                    colorPalette="red"
                                                    onClick={() => handleRemoveItem(idx)}
                                                >
                                                    <Trash size={18} />
                                                </IconButton>
                                            </Box>
                                        </Flex>
                                    </Box>
                                );
                            })}

                            <HStack mt={2} gap={2}>
                                <Input
                                    size="md"
                                    placeholder="Coupon code"
                                    w="200px"
                                    borderColor="blackAlpha.200"
                                />
                                <Button size="md" _hover={{ bg:"#28388f", color:"white"}}>
                                    Apply coupon
                                </Button>
                            </HStack>
                        </VStack>
                    </Box>

                    <Box flex="1">
                        <Box
                            borderWidth="1px"
                            borderRadius="lg"
                            p={6}
                            bg="white"
                            position="sticky"
                            top={4}
                            borderColor="blackAlpha.200"
                        >
                            <Heading color="blackAlpha.900" fontWeight="bold" size="md" mb={4}>
                                Cart totals
                            </Heading>

                            <VStack align="stretch" gap={3}>
                                <Flex justify="space-between">
                                    <Text color="blackAlpha.700">Subtotal</Text>
                                    <Text fontSize="sm" color="blackAlpha.700">
                                        ${subtotal.toFixed(2)}
                                    </Text>
                                </Flex>

                                <Flex justify="space-between">
                                    <Text color="blackAlpha.700">Total</Text>
                                    <Text fontSize="sm" color="blackAlpha.700">
                                        ${subtotal.toFixed(2)}
                                    </Text>
                                </Flex>
                                
                                <VStack gap={2} mt={4}>
                                    <Button size="lg" w="full" _hover={{ bg:"#28388f", color:"white"}}>
                                        Proceed to checkout
                                    </Button>
                                </VStack>
                            </VStack>
                        </Box>
                    </Box>
                </Flex>
            </VStack>
        </Box>
    );
}