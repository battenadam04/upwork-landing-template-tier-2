import React from 'react';
import { Box, Heading, Text, Button, Stack } from '@chakra-ui/react';
import { RiRocketLine, RiArrowRightLine } from 'react-icons/ri';

const Hero: React.FC = () => {
  return (
    <Box minH="100vh" display="flex" alignItems="center" bgGradient="linear(135deg, #667eea 0%, #764ba2 25%, #f093fb 50%, #4facfe 100%)" color="white">
      <Box w="100%" px={{ base: 4, md: 6, lg: 8 }} textAlign="center">
        <Stack spacing={4} align="center">
          <Heading as="h1" size="2xl" fontWeight="extrabold">
            Build faster with our template
          </Heading>
          <Text fontSize={{ base: 'md', md: 'lg' }} opacity={0.9} maxW="2xl">
            A lightweight, responsive landing template built with Vite, React, Tailwind and Chakra UI —
            perfect for launching your next project.
          </Text>
          <Stack direction={{ base: 'column', md: 'row' }} spacing={4} mt={6} align="center">
            <Button as="a" href="#pricing" bg="white" color="teal.600" fontWeight="semibold" _focus={{ outline: 'none' }} display="flex" alignItems="center" gap={2}>
              <RiRocketLine />
              Get started
            </Button>
            <Button as="a" href="#features" variant="outline" borderColor="white" color="white" _focus={{ outline: 'none' }} display="flex" alignItems="center" gap={2}>
              Learn more
              <RiArrowRightLine />
            </Button>
          </Stack>
        </Stack>
      </Box>
    </Box>
  );
};

export default Hero;
