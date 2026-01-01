import React from 'react';
import { 
  Box, 
  Heading, 
  Text, 
  Accordion,
  AccordionItem,
  AccordionButton,
  AccordionPanel,
  AccordionIcon,
  Grid,
  Image,
} from '@chakra-ui/react';

const faqs = [
  { q: 'Is this template free?', a: 'Yes — a basic starter template is included. You can use it for any project at no cost.' },
  { q: 'Which technologies are used?', a: 'Vite, React, TypeScript and Tailwind CSS. A modern, performant stack for building fast web apps.' },
  { q: 'Can I customize the styles?', a: 'Absolutely — Tailwind CSS and Chakra UI make customization easy. Change colors, fonts, and layouts with minimal effort.' },
];

const FAQ: React.FC = () => {
  return (
    <Box id="faq" minH="100vh" display="flex" alignItems="center" pt={{ base: 32, md: 40 }} pb={{ base: 8, md: 16 }} scrollMarginTop="80px" bg="white">
      <Box w="100%" px={{ base: 4, md: 6, lg: 8 }}>
        <Heading as="h2" size="lg" textAlign="center" mb={4} fontSize={{ base: '2xl', md: '3xl' }} fontWeight="bold">
          Frequently Asked Questions
        </Heading>
        <Text textAlign="center" color="gray.600" mb={12} fontSize={{ base: 'sm', md: 'md' }}>
          Find answers to common questions about the template
        </Text>
        
        <Grid 
          templateColumns={{ base: '1fr', lg: '1fr 1fr' }} 
          gap={8} 
          maxW="6xl" 
          mx="auto"
          alignItems="start"
        >
          {/* FAQ Accordion */}
          <Accordion allowToggle>
            {faqs.map((f) => (
              <AccordionItem 
                key={f.q}
                borderWidth={1}
                borderRadius="lg"
                mb={3}
                borderColor="gray.200"
                _hover={{
                  borderColor: 'teal.300',
                  boxShadow: 'md'
                }}
              >
                <h3>
                  <AccordionButton
                    p={6}
                    fontWeight="semibold"
                    fontSize={{ base: 'sm', md: 'md' }}
                    _hover={{
                      bg: 'gray.50'
                    }}
                    _focus={{ outline: 'none' }}
                  >
                    <Box flex="1" textAlign="left">
                      {f.q}
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>
                </h3>
                <AccordionPanel pb={6} px={6} bg="gray.50" borderTop="1px" borderColor="gray.200">
                  <Text fontSize={{ base: 'sm', md: 'md' }} color="gray.700" lineHeight="1.6">
                    {f.a}
                  </Text>
                </AccordionPanel>
              </AccordionItem>
            ))}
          </Accordion>

          {/* Image Section */}
          <Box 
            display={{ base: 'none', lg: 'block' }}
            position="sticky"
            top="100px"
          >
            <Image
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=800&auto=format&fit=crop"
              alt="Frequently Asked Questions"
              borderRadius="xl"
              objectFit="cover"
              w="100%"
              h="auto"
              boxShadow="2xl"
              border="1px"
              borderColor="gray.200"
            />
            <Box 
              mt={6} 
              p={6} 
              bg="teal.50" 
              borderRadius="lg"
              border="1px"
              borderColor="teal.100"
            >
              <Heading as="h4" size="md" mb={3} color="teal.800">
                Still have questions?
              </Heading>
              <Text color="gray.700" fontSize="sm" mb={4}>
                Can't find the answer you're looking for? Our support team is here to help.
              </Text>
              <Text 
                as="a" 
                href="#contact"
                color="teal.600" 
                fontWeight="bold"
                fontSize="sm"
                _hover={{ textDecoration: 'underline' }}
              >
                Contact Support →
              </Text>
            </Box>
          </Box>
        </Grid>
      </Box>
    </Box>
  );
};

export default FAQ;
