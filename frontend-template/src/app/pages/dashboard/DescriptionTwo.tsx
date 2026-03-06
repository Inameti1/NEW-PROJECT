import { Box, Button, Checkbox, Field, Heading, HStack, Input, RatingGroup, Tabs, Text, VStack } from "@chakra-ui/react";

export default function DescriptionTwo(){
    return(
        <Box bg="white" p={8}>
  <Tabs.Root defaultValue="description" variant="line">
    <Tabs.List 
      justifyContent="center" 
      borderBottom="1px solid" 
      borderColor="white"
      gap={8}
    >
      <Tabs.Trigger 
        value="description"
        px={4}
        py={2}
        fontSize="sm"
        fontWeight="medium"
        color="blackAlpha.700"
        _hover={{ 
          color: "blue.700", 
          borderBottomColor: "blue.700" 
        }}
        _selected={{ 
          color: "blue.700", 
          borderBottom: "2px solid", 
          borderBottomColor: "blue.700",
          fontWeight: "normal"
        }}
      >
        DESCRIPTION
      </Tabs.Trigger>
      
      <Tabs.Trigger 
        value="reviews"
        px={4}
        py={2}
        fontSize="sm"
        fontWeight="normal"
        color="blackAlpha.700"
        _hover={{ 
          color: "blue.700", 
          borderBottomColor: "blue.700" 
        }}
        _selected={{ 
          color: "blue.700", 
          borderBottom: "2px solid", 
          borderBottomColor: "blue.700",
          fontWeight: "normal"
        }}
      >
        REVIEWS
      </Tabs.Trigger>
    </Tabs.List>
    
    <Tabs.Content value="description" p={6}>
      <VStack>
        <Text color="blackAlpha.700" fontSize="sm" lineHeight="taller">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Felis donec et odio pellentesque diam volutpat. Ullamcorper malesuada proin libero nunc consequat interdum varius. Consequat mauris nunc congue nisi vitae suscipit tellus. Feugiat pretium nibh ipsum consequat nisl vel pretium.
        </Text>
        <Text color="blackAlpha.700" fontSize="sm" lineHeight="taller" pt="4">
            Volutpat commodo sed egestas egestas fringilla phasellus faucibus scelerisque eleifend. Massa tincidunt nunc pulvinar sapien et ligula ullamcorper. Id eu nisl nunc mi ipsum faucibus vitae aliquet. Magna sit amet purus gravida quis blandit turpis cursus in. Sagittis eu volutpat odio facilisis. Fermentum leo vel orci porta non pulvinar neque laoreet suspendisse. Sapien faucibus et molestie ac feugiat.
        </Text>
        <Text color="blackAlpha.700" fontSize="sm" lineHeight="tall" pt="4">
            Quis risus sed vulputate odio ut. Scelerisque fermentum dui faucibus in ornare quam viverra. Aliquet sagittis id consectetur purus ut faucibus. Vitae tempus quam pellentesque nec nam aliquam sem.
        </Text>
      </VStack>
    </Tabs.Content>
    
    <Tabs.Content value="reviews" p={6}>
      <HStack w="full" align="flex-start">
        <Box flex="1">
            <Heading fontSize="xl" color="blackAlpha.900" fontWeight="bold">Reviews</Heading>
            <Text color="blackAlpha.700" fontSize="xs" pt="6">There are no reviews yet.</Text>
        </Box>
        <Box flex="1">
            <Heading color="blackAlpha.900" fontSize="md" fontWeight="bold"> Be the first to review "Apple Watch Series 6".</Heading>
            <Field.Root required>
            <Field.Label color="blackAlpha.700" fontSize="xs" pt="4">Your email address will not be published. Required fields are marked<Field.RequiredIndicator /></Field.Label>
            </Field.Root>
           <HStack align="center" pt={4} gap={2} w="full" justifyContent="flex-start">
             <Field.Root required display="inline-flex" width="auto">
    <Field.Label color="blackAlpha.700" fontSize="xs" fontWeight="semibold" whiteSpace="nowrap">
      YOUR RATING<Field.RequiredIndicator />
    </Field.Label>
    </Field.Root>
    <RatingGroup.Root 
      count={5} 
      defaultValue={0} 
      size="sm" 
      colorPalette="orange"
      flex="1"
    >
      <RatingGroup.HiddenInput />
      <RatingGroup.Control display="flex" gap={1} />
    </RatingGroup.Root>
  </HStack>

   <HStack pt="6" w="full">
            <Field.Root required>
      <Field.Label color="blackAlpha.700">
        Name <Field.RequiredIndicator />
      </Field.Label>
      <Input size="lg" borderColor="#E7EBEE" />
    </Field.Root>

     <Field.Root required>
      <Field.Label color="blackAlpha.700">
        Email <Field.RequiredIndicator />
      </Field.Label>
      <Input size="lg" borderColor="#E7EBEE" />
    </Field.Root>
        </HStack>
        <VStack pt="4">
     <Field.Root required>
      <Field.Label color="blackAlpha.700">
        Your review <Field.RequiredIndicator />
      </Field.Label>
      <Input size="lg" borderColor="#E7EBEE" h="180px" />
    </Field.Root> 
    <Box alignContent="flex-start" w="full">
     <Checkbox.Root variant="solid" colorPalette="#4345ad" size="xs" >
      <Checkbox.HiddenInput />
      <Checkbox.Control />
      <Checkbox.Label color="blackAlpha.700">Save my name, email, and website in this browser for the next time I comment.</Checkbox.Label>
    </Checkbox.Root> 
    </Box> 
    <Box pt="4" alignContent="flex-start" w="full">
    <Button size="lg" borderRadius="md" bg="#E7EBEE" _hover={{ bg:"#4345ad", color:"whiteAlpha.900"}}>
     Submit
    </Button>
    </Box>
        </VStack>
        </Box>
      </HStack>
    </Tabs.Content>
  </Tabs.Root>
</Box>
    )
}