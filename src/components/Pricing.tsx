import React from 'react';
import { Box, Heading, Text, SimpleGrid, Button, Stack, VStack } from '@chakra-ui/react';
import { RiSeedlingLine, RiRocketLine, RiBriefcaseLine } from 'react-icons/ri';
import type { IconType } from 'react-icons';

type Plan = {
  name: string;
  price: string;
  features: string[];
  icon: IconType;
};

const plans: Plan[] = [
  { name: 'Starter', price: '$0', features: ['Single project', 'Community support'], icon: RiSeedlingLine },
  { name: 'Pro', price: '$12/mo', features: ['Multiple projects', 'Email support', 'Custom domain'], icon: RiRocketLine },
  { name: 'Business', price: '$49/mo', features: ['Team seats', 'Priority support', 'SLA'], icon: RiBriefcaseLine },
];

const Pricing: React.FC = () => {
  return (
    <Box id="pricing" minH="100vh" display="flex" alignItems="center" py={{ base: 8, md: 16 }} bg="gray.50">
      <Box w="100%" px={{ base: 4, md: 6, lg: 8 }}>
        <Heading as="h2" size="lg" textAlign="center" mb={4} fontSize={{ base: '2xl', md: '3xl' }} fontWeight="bold">
          Simple, Transparent Pricing
        </Heading>
        <Text textAlign="center" color="gray.600" mb={12} fontSize={{ base: 'sm', md: 'md' }} maxW="2xl" mx="auto">
          Choose the perfect plan for your needs
        </Text>
        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={8}>
          {plans.map((p) => (
            <VStack 
              key={p.name} 
              p={8} 
              bg="white" 
              borderWidth={1} 
              borderRadius="xl" 
              boxShadow="sm"
              h="100%"
              justify="space-between"
              align="center"
              textAlign="center"
              transition="all 0.3s"
              _hover={{
                transform: 'translateY(-4px)',
                boxShadow: 'lg',
                borderColor: '#5568d3'
              }}
              borderColor="gray.200"
            >
              <Box>
                <Box fontSize="4xl" mb={4} color="#5568d3" display="flex" justifyContent="center">
                  <p.icon />
                </Box>
                <Heading as="h3" size="lg" mb={4} fontSize="2xl" fontWeight="bold">
                  {p.name}
                </Heading>
                <Text fontSize="4xl" fontWeight="extrabold" bgGradient="linear(135deg, #667eea 0%, #764ba2 100%)" bgClip="text" mb={6}>
                  {p.price}
                </Text>
                <Stack spacing={3} as="ul" listStyleType="none" align="center">
                  {p.features.map((f) => (
                    <Text as="li" key={f} fontSize="sm" color="gray.600">
                      ✓ {f}
                    </Text>
                  ))}
                </Stack>
              </Box>
              <Button 
                width="full" 
                bgGradient="linear(135deg, #667eea 0%, #764ba2 100%)" 
                color="white"
                size="lg" 
                fontWeight="semibold" 
                _hover={{
                  bgGradient: "linear(135deg, #764ba2 0%, #667eea 100%)",
                  transform: "scale(1.02)"
                }}
                _focus={{ outline: 'none' }}
              >
                Choose Plan
              </Button>
            </VStack>
          ))}
        </SimpleGrid>
      </Box>
    </Box>
  );
};

export default Pricing;
