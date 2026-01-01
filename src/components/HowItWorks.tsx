import React from 'react';
import { Box, Heading, Text, HStack, VStack, Circle } from '@chakra-ui/react';
import { RiDownloadCloudLine, RiPaintBrushLine, RiRocketLine } from 'react-icons/ri';
import type { IconType } from 'react-icons';

type Step = {
  title: string;
  desc: string;
  icon: IconType;
};

const steps: Step[] = [
  { 
    title: 'Clone & Install', 
    desc: 'Get started in seconds. Clone the repository, install dependencies, and you\'re ready to build.',
    icon: RiDownloadCloudLine
  },
  { 
    title: 'Customize Your Brand', 
    desc: 'Update styles, colors, text, and images to perfectly match your brand identity.',
    icon: RiPaintBrushLine
  },
  { 
    title: 'Deploy Everywhere', 
    desc: 'Ship to production with Vercel, Netlify, or any hosting provider you prefer.',
    icon: RiRocketLine
  },
];

const HowItWorks: React.FC = () => {
  return (
    <Box id="how" minH="100vh" display="flex" alignItems="center" py={{ base: 8, md: 16 }} mt={{ base: 16, md: 20 }} bg="gray.50">
      <Box w="100%" px={{ base: 4, md: 6, lg: 8 }}>
        <Heading as="h2" size="lg" textAlign="center" mb={4} fontSize={{ base: '2xl', md: '3xl' }} fontWeight="bold">
          How It Works
        </Heading>
        <Text textAlign="center" color="gray.600" mb={12} fontSize={{ base: 'sm', md: 'md' }} maxW="2xl" mx="auto">
          Get your project up and running in three simple steps
        </Text>
        <VStack spacing={8} align="stretch" maxW="3xl" mx="auto">
          {steps.map((s, i) => (
            <HStack 
              key={s.title} 
              align="flex-start" 
              spacing={6}
              p={6}
              bg="white"
              borderRadius="xl"
              boxShadow="sm"
              transition="all 0.3s"
              _hover={{
                boxShadow: 'md',
                transform: 'translateX(4px)'
              }}
            >
              <Circle 
                size="60px" 
                bgGradient="linear(135deg, #667eea 0%, #764ba2 100%)"
                color="white" 
                fontWeight="bold"
                fontSize="2xl"
                display="flex"
                alignItems="center"
                justifyContent="center"
                flexShrink={0}
              >
                {i + 1}
              </Circle>
              <Box flex={1}>
                <HStack spacing={3} mb={2} align="center">
                  <Box fontSize="2xl" color="#5568d3">
                    <s.icon />
                  </Box>
                  <Heading as="h3" size="md" fontSize="lg" fontWeight="bold">
                    {s.title}
                  </Heading>
                </HStack>
                <Text fontSize="sm" color="gray.600" lineHeight="1.6">
                  {s.desc}
                </Text>
              </Box>
            </HStack>
          ))}
        </VStack>
      </Box>
    </Box>
  );
};

export default HowItWorks;
