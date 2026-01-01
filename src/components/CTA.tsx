import React, { useState } from 'react';
import { Box, Heading, Text, Button, VStack, HStack, Avatar, Flex, Icon } from '@chakra-ui/react';
import { RiRocketLine, RiSparklingLine, RiStarFill, RiArrowLeftLine } from 'react-icons/ri';

const reviews = [
  {
    name: 'Sarah Johnson',
    role: 'Product Manager',
    avatar: 'https://i.pravatar.cc/150?img=1',
    rating: 5,
    text: 'This template saved us weeks of development time. The code quality is exceptional and the design is beautiful out of the box.',
  },
  {
    name: 'Michael Chen',
    role: 'Startup Founder',
    avatar: 'https://i.pravatar.cc/150?img=12',
    rating: 5,
    text: 'Best landing page template I\'ve used. The built-in features like contact forms and newsletter subscription are exactly what we needed.',
  },
  {
    name: 'Emily Rodriguez',
    role: 'Marketing Director',
    avatar: 'https://i.pravatar.cc/150?img=5',
    rating: 5,
    text: 'Incredible attention to detail. The responsive design works flawlessly across all devices and the animations are smooth and professional.',
  },
  {
    name: 'David Kim',
    role: 'Lead Developer',
    avatar: 'https://i.pravatar.cc/150?img=13',
    rating: 5,
    text: 'Clean, well-structured code with TypeScript support. Easy to customize and extend. Highly recommend for any project.',
  },
];

const CTA: React.FC = () => {
  const [showReviews, setShowReviews] = useState(false);

  return (
    <Box 
      minH="100vh" 
      display="flex" 
      alignItems="center" 
      py={{ base: 12, md: 16 }} 
      bgGradient="linear(135deg, #667eea 0%, #764ba2 25%, #f093fb 50%, #4facfe 100%)" 
      color="white" 
      position="relative" 
      overflow="hidden"
    >
      {/* Decorative background elements */}
      <Box position="absolute" top={-100} right={-100} w="400px" h="400px" bg="rgba(255,255,255,0.08)" borderRadius="full" />
      <Box position="absolute" bottom={-50} left={-150} w="300px" h="300px" bg="rgba(255,255,255,0.12)" borderRadius="full" />
      
      <Box w="100%" position="relative" zIndex={1} overflow="hidden">
        <Box 
          display="flex"
          transition="transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)"
          transform={showReviews ? 'translateX(-50%)' : 'translateX(0)'}
          w="200%"
        >
          {/* CTA Section */}
          <Box w="50%" px={{ base: 4, md: 6, lg: 8 }} flexShrink={0} display="flex" alignItems="center" minH="100vh">
            <VStack spacing={8} maxW="3xl" mx="auto" textAlign="center" w="100%">
              <VStack spacing={4}>
                <Box fontSize="5xl" color="white">
                  <RiRocketLine />
                </Box>
                <Heading as="h2" size="2xl" fontSize={{ base: '2xl', md: '3xl', lg: '4xl' }} fontWeight="extrabold" lineHeight="1.2" color="white">
                  Launch Your Project Today
                </Heading>
                <Text fontSize={{ base: 'md', md: 'lg' }} color="white" opacity={1} maxW="2xl" lineHeight="1.8">
                  Get started with our modern, production-ready template. No configuration needed. Everything is pre-configured and ready for customization.
                </Text>
              </VStack>

              <HStack spacing={{ base: 4, md: 6 }} justify="center" flexWrap="wrap">
                <Button 
                  as="a" 
                  href="#pricing" 
                  bg="white" 
                  color="#5568d3" 
                  fontWeight="bold"
                  size={{ base: 'md', md: 'lg' }}
                  px={8}
                  _hover={{
                    transform: 'scale(1.05)',
                    boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
                    bg: 'gray.100',
                    color: '#4556c0'
                  }}
                  _focus={{ outline: 'none' }}
                  transition="all 0.3s"
                >
                  Get Started Now
                </Button>
                <Button 
                  onClick={() => setShowReviews(true)}
                  variant="outline" 
                  borderColor="white" 
                  borderWidth="2px"
                  color="white"
                  fontWeight="bold"
                  size={{ base: 'md', md: 'lg' }}
                  px={8}
                  bg="rgba(0,0,0,0.3)"
                  backdropFilter="blur(10px)"
                  _hover={{
                    bg: 'white',
                    color: '#5568d3',
                    transform: 'scale(1.05)',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
                  }}
                  _focus={{ outline: 'none' }}
                  transition="all 0.3s"
                >
                  See Reviews
                </Button>
              </HStack>

              <Box pt={4} borderTop="1px" borderColor="rgba(255,255,255,0.3)" w="100%">
                <HStack justify="center" spacing={2} fontSize="sm" opacity={0.8}>
                  <RiSparklingLine />
                  <Text>Free to start • No credit card required • Deploy in minutes</Text>
                </HStack>
              </Box>
            </VStack>
          </Box>

          {/* Reviews Section */}
          <Box w="50%" px={{ base: 4, md: 6, lg: 8 }} flexShrink={0} display="flex" alignItems="center" minH="100vh">
            <VStack spacing={8} maxW="4xl" mx="auto" w="100%">
              <VStack spacing={4} textAlign="center">
                <Heading as="h2" size="2xl" fontSize={{ base: '2xl', md: '3xl', lg: '4xl' }} fontWeight="extrabold" lineHeight="1.2" color="white">
                  Trusted by Developers
                </Heading>
                <Text fontSize={{ base: 'md', md: 'lg' }} color="white" opacity={1} maxW="2xl" lineHeight="1.8">
                  See what our customers have to say about their experience
                </Text>
              </VStack>

              <Box w="100%" display="grid" gridTemplateColumns={{ base: '1fr', md: 'repeat(2, 1fr)' }} gap={6}>
                {reviews.map((review, index) => (
                  <Box 
                    key={index}
                    bg="rgba(255,255,255,0.15)"
                    backdropFilter="blur(10px)"
                    borderRadius="xl"
                    p={6}
                    border="1px solid"
                    borderColor="rgba(255,255,255,0.2)"
                    _hover={{
                      transform: 'translateY(-4px)',
                      boxShadow: '0 20px 40px rgba(0,0,0,0.2)'
                    }}
                    transition="all 0.3s"
                  >
                    <VStack align="start" spacing={4}>
                      <Flex align="center" gap={3}>
                        <Avatar src={review.avatar} name={review.name} size="md" />
                        <Box>
                          <Text fontWeight="bold" fontSize="md">{review.name}</Text>
                          <Text fontSize="sm" opacity={0.9}>{review.role}</Text>
                        </Box>
                      </Flex>
                      
                      <HStack spacing={1}>
                        {[...Array(review.rating)].map((_, i) => (
                          <Icon key={i} as={RiStarFill} color="yellow.300" boxSize={5} />
                        ))}
                      </HStack>

                      <Text fontSize="sm" lineHeight="1.7" opacity={0.95}>
                        "{review.text}"
                      </Text>
                    </VStack>
                  </Box>
                ))}
              </Box>

              <Button 
                onClick={() => setShowReviews(false)}
                leftIcon={<RiArrowLeftLine />}
                variant="outline" 
                borderColor="white" 
                borderWidth="2px"
                color="white"
                fontWeight="bold"
                size="lg"
                px={8}
                bg="rgba(0,0,0,0.3)"
                backdropFilter="blur(10px)"
                _hover={{
                  bg: 'white',
                  color: '#5568d3',
                  transform: 'scale(1.05)',
                }}
                _focus={{ outline: 'none' }}
                transition="all 0.3s"
              >
                Back to CTA
              </Button>
            </VStack>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default CTA;

