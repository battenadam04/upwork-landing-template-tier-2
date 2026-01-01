import React from 'react';
import { Box, Heading, Text, SimpleGrid } from '@chakra-ui/react';
import { RiFlashlightLine, RiSmartphoneLine, RiPaletteLine } from 'react-icons/ri';
import type { IconType } from 'react-icons';

type Feature = {
  title: string;
  description: string;
  icon: IconType;
};

const FEATURES: Feature[] = [
  { 
    title: 'Lightning Fast', 
    description: 'Vite + TypeScript + Tailwind CSS — pre-configured and ready to go. Build with modern tooling.',
    icon: RiFlashlightLine
  },
  { 
    title: 'Fully Responsive', 
    description: 'Mobile-first design that looks stunning on all devices. Accessible components built in.',
    icon: RiSmartphoneLine
  },
  { 
    title: 'Highly Customizable', 
    description: 'Easy to extend with your own styles and logic. Change colors, fonts, and layouts effortlessly.',
    icon: RiPaletteLine
  },
];

const Features: React.FC = () => {
  return (
    <Box id="features" minH="100vh" display="flex" alignItems="center" py={{ base: 8, md: 16 }}>
      <Box w="100%" px={{ base: 4, md: 6, lg: 8 }}>
        <Heading as="h2" size="lg" textAlign="center" mb={4} fontSize={{ base: '2xl', md: '3xl' }} fontWeight="bold">
          Powerful Features
        </Heading>
        <Text textAlign="center" color="gray.600" mb={12} fontSize={{ base: 'sm', md: 'md' }} maxW="2xl" mx="auto">
          Everything you need to build and launch your next amazing project
        </Text>
        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={8}>
          {FEATURES.map((f) => (
            <Box 
              key={f.title} 
              p={8} 
              borderWidth={1} 
              borderRadius="xl" 
              boxShadow="md"
              bg="white"
              textAlign="center"
              transition="all 0.3s"
              _hover={{
                transform: 'translateY(-4px)',
                boxShadow: 'lg',
                borderColor: 'teal.200'
              }}
              borderColor="gray.200"
            >
              <Box fontSize="4xl" mb={4} color="#5568d3" display="flex" justifyContent="center">
                <f.icon />
              </Box>
              <Heading as="h3" size="md" mb={3} fontSize="xl" fontWeight="bold">
                {f.title}
              </Heading>
              <Text fontSize="sm" color="gray.600" lineHeight="1.6">
                {f.description}
              </Text>
            </Box>
          ))}
        </SimpleGrid>
      </Box>
    </Box>
  );
};

export default Features;
