import React, { useState } from 'react';
import { Box, Flex, Text, Link, VStack, HStack, Heading, Divider, Input, Button, useToast, Icon } from '@chakra-ui/react';
import { RiTwitterXFill, RiGithubFill, RiDiscordFill, RiLinkedinBoxFill } from 'react-icons/ri';

const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const toast = useToast();

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailRegex.test(email)) {
      toast({
        title: 'Invalid Email',
        description: 'Please enter a valid email address.',
        status: 'error',
        duration: 3000,
        isClosable: true,
        position: 'top',
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('http://localhost:3001/api/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      if (!response.ok) {
        throw new Error('Failed to subscribe');
      }

      toast({
        title: 'Success!',
        description: 'You have been subscribed to our newsletter.',
        status: 'success',
        duration: 5000,
        isClosable: true,
        position: 'top',
      });

      setEmail('');
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to subscribe. Please try again later.',
        status: 'error',
        duration: 5000,
        isClosable: true,
        position: 'top',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Box as="footer" bg="gray.900" color="gray.300">
      {/* Main Footer Content */}
      <Box w="100%" px={{ base: 4, md: 6, lg: 8 }} py={{ base: 12, md: 16 }}>
        <Box maxW="7xl" mx="auto">
          {/* Newsletter Section */}
          <Box mb={12} p={{ base: 6, md: 8 }} bgGradient="linear(to-r, purple.900, indigo.900)" borderRadius="lg">
            <VStack spacing={4} align="start">
              <Heading as="h3" size="md" color="white">
                Stay Updated
              </Heading>
              <Text color="gray.200" fontSize="sm">
                Get the latest templates, updates, and exclusive offers delivered to your inbox.
              </Text>
              <HStack as="form" onSubmit={handleSubscribe} spacing={2} w={{ base: '100%', md: 'auto' }} flexWrap="wrap">
                <Input 
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email" 
                  bg="white" 
                  color="gray.900"
                  borderRadius="md"
                  w={{ base: '100%', md: '250px' }}
                  _placeholder={{ color: 'gray.500' }}
                  required
                />
                <Button 
                  type="submit"
                  bg="teal.700" 
                  color="white" 
                  fontWeight="bold"
                  _hover={{ bg: 'teal.800' }}
                  _focus={{ outline: 'none' }}
                  w={{ base: '100%', md: 'auto' }}
                  isLoading={isSubmitting}
                  loadingText="Subscribing..."
                >
                  Subscribe
                </Button>
              </HStack>
            </VStack>
          </Box>

          {/* Footer Links Grid */}
          <Box mb={12}>
            <Box display="grid" gridTemplateColumns={{ base: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' }} gap={8}>
              {/* Product */}
              <VStack align="start" spacing={4}>
                <Heading as="h4" size="sm" color="white" textTransform="uppercase" letterSpacing="wide">
                  Product
                </Heading>
                <VStack align="start" spacing={2}>
                  <Link href="#features" _hover={{ color: 'teal.400', textDecoration: 'none' }} fontSize="sm">
                    Features
                  </Link>
                  <Link href="#pricing" _hover={{ color: 'teal.400', textDecoration: 'none' }} fontSize="sm">
                    Pricing
                  </Link>
                  <Link href="#" _hover={{ color: 'teal.400', textDecoration: 'none' }} fontSize="sm">
                    Download
                  </Link>
                  <Link href="#" _hover={{ color: 'teal.400', textDecoration: 'none' }} fontSize="sm">
                    Changelog
                  </Link>
                </VStack>
              </VStack>

              {/* Resources */}
              <VStack align="start" spacing={4}>
                <Heading as="h4" size="sm" color="white" textTransform="uppercase" letterSpacing="wide">
                  Resources
                </Heading>
                <VStack align="start" spacing={2}>
                  <Link href="#" _hover={{ color: 'teal.400', textDecoration: 'none' }} fontSize="sm">
                    Documentation
                  </Link>
                  <Link href="#" _hover={{ color: 'teal.400', textDecoration: 'none' }} fontSize="sm">
                    Tutorials
                  </Link>
                  <Link href="#" _hover={{ color: 'teal.400', textDecoration: 'none' }} fontSize="sm">
                    Blog
                  </Link>
                  <Link href="#" _hover={{ color: 'teal.400', textDecoration: 'none' }} fontSize="sm">
                    API Docs
                  </Link>
                </VStack>
              </VStack>

              {/* Company */}
              <VStack align="start" spacing={4}>
                <Heading as="h4" size="sm" color="white" textTransform="uppercase" letterSpacing="wide">
                  Company
                </Heading>
                <VStack align="start" spacing={2}>
                  <Link href="#" _hover={{ color: 'teal.400', textDecoration: 'none' }} fontSize="sm">
                    About Us
                  </Link>
                  <Link href="#" _hover={{ color: 'teal.400', textDecoration: 'none' }} fontSize="sm">
                    Careers
                  </Link>
                  <Link href="#" _hover={{ color: 'teal.400', textDecoration: 'none' }} fontSize="sm">
                    Press
                  </Link>
                  <Link href="#" _hover={{ color: 'teal.400', textDecoration: 'none' }} fontSize="sm">
                    Contact
                  </Link>
                </VStack>
              </VStack>

              {/* Support */}
              <VStack align="start" spacing={4}>
                <Heading as="h4" size="sm" color="white" textTransform="uppercase" letterSpacing="wide">
                  Support
                </Heading>
                <VStack align="start" spacing={2}>
                  <Link href="#" _hover={{ color: 'teal.400', textDecoration: 'none' }} fontSize="sm">
                    Help Center
                  </Link>
                  <Link href="#" _hover={{ color: 'teal.400', textDecoration: 'none' }} fontSize="sm">
                    Community
                  </Link>
                  <Link href="#" _hover={{ color: 'teal.400', textDecoration: 'none' }} fontSize="sm">
                    Email Support
                  </Link>
                  <Link href="#" _hover={{ color: 'teal.400', textDecoration: 'none' }} fontSize="sm">
                    Status
                  </Link>
                </VStack>
              </VStack>
            </Box>
          </Box>

          <Divider borderColor="gray.700" my={8} />

          {/* Bottom Section */}
          <Flex direction={{ base: 'column', md: 'row' }} justify="space-between" align={{ base: 'start', md: 'center' }} gap={6}>
            <VStack align="start" spacing={2}>
              <Text fontSize="sm" fontWeight="semibold" color="white">
                © {new Date().getFullYear()} Your Company. All rights reserved.
              </Text>
              <HStack spacing={4} fontSize="xs">
                <Link href="#" _hover={{ color: 'teal.400' }}>
                  Privacy Policy
                </Link>
                <Link href="#" _hover={{ color: 'teal.400' }}>
                  Terms of Service
                </Link>
                <Link href="#" _hover={{ color: 'teal.400' }}>
                  Cookie Policy
                </Link>
              </HStack>
            </VStack>

            {/* Social Links */}
            <HStack spacing={6}>
              <Link href="#" _hover={{ color: 'teal.400' }} aria-label="Twitter">
                <Icon as={RiTwitterXFill} boxSize={6} />
              </Link>
              <Link href="#" _hover={{ color: 'teal.400' }} aria-label="GitHub">
                <Icon as={RiGithubFill} boxSize={6} />
              </Link>
              <Link href="#" _hover={{ color: 'teal.400' }} aria-label="Discord">
                <Icon as={RiDiscordFill} boxSize={6} />
              </Link>
              <Link href="#" _hover={{ color: 'teal.400' }} aria-label="LinkedIn">
                <Icon as={RiLinkedinBoxFill} boxSize={6} />
              </Link>
            </HStack>
          </Flex>
        </Box>
      </Box>
    </Box>
  );
};

export default Footer;
