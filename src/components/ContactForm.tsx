import React, { useState } from 'react';
import {
  Box,
  Heading,
  Text,
  VStack,
  Input,
  Textarea,
  Button,
  FormControl,
  FormLabel,
  FormErrorMessage,
  useToast,
  Container,
} from '@chakra-ui/react';

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const toast = useToast();

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Send email using local backend API
      const response = await fetch('http://localhost:3001/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Failed to send message');
      }

      toast({
        title: 'Message sent!',
        description: "Thank you for contacting us. We'll get back to you soon.",
        status: 'success',
        duration: 5000,
        isClosable: true,
        position: 'top',
      });

      // Reset form
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to send message. Please try again later.',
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
    <Box id="contact" minH="100vh" display="flex" alignItems="center" pt={{ base: 32, md: 40 }} pb={{ base: 12, md: 20 }} scrollMarginTop="80px" bg="gray.50">
      <Container maxW="4xl">
        <VStack spacing={8} align="stretch">
          <Box textAlign="center">
            <Heading
              as="h2"
              size="xl"
              mb={4}
              fontSize={{ base: '2xl', md: '4xl' }}
              fontWeight="bold"
              bgGradient="linear(to-r, teal.600, purple.600)"
              bgClip="text"
            >
              Get In Touch
            </Heading>
            <Text color="gray.600" fontSize={{ base: 'md', md: 'lg' }} maxW="2xl" mx="auto">
              Have a question or want to work together? We'd love to hear from you.
              Fill out the form below and we'll get back to you as soon as possible.
            </Text>
          </Box>

          <Box
            as="form"
            onSubmit={handleSubmit}
            bg="white"
            p={{ base: 6, md: 10 }}
            borderRadius="xl"
            boxShadow="xl"
            border="1px"
            borderColor="gray.200"
          >
            <VStack spacing={6}>
              <FormControl isInvalid={!!errors.name}>
                <FormLabel fontSize="sm" fontWeight="semibold" color="gray.700">
                  Name
                </FormLabel>
                <Input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  size="lg"
                  focusBorderColor="teal.500"
                  _hover={{ borderColor: 'gray.400' }}
                />
                <FormErrorMessage>{errors.name}</FormErrorMessage>
              </FormControl>

              <FormControl isInvalid={!!errors.email}>
                <FormLabel fontSize="sm" fontWeight="semibold" color="gray.700">
                  Email
                </FormLabel>
                <Input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your.email@example.com"
                  size="lg"
                  focusBorderColor="teal.500"
                  _hover={{ borderColor: 'gray.400' }}
                />
                <FormErrorMessage>{errors.email}</FormErrorMessage>
              </FormControl>

              <FormControl isInvalid={!!errors.subject}>
                <FormLabel fontSize="sm" fontWeight="semibold" color="gray.700">
                  Subject
                </FormLabel>
                <Input
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What is this about?"
                  size="lg"
                  focusBorderColor="teal.500"
                  _hover={{ borderColor: 'gray.400' }}
                />
                <FormErrorMessage>{errors.subject}</FormErrorMessage>
              </FormControl>

              <FormControl isInvalid={!!errors.message}>
                <FormLabel fontSize="sm" fontWeight="semibold" color="gray.700">
                  Message
                </FormLabel>
                <Textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us more about your inquiry..."
                  rows={6}
                  size="lg"
                  focusBorderColor="teal.500"
                  _hover={{ borderColor: 'gray.400' }}
                  resize="vertical"
                />
                <FormErrorMessage>{errors.message}</FormErrorMessage>
              </FormControl>

              <Button
                type="submit"
                size="lg"
                width="full"
                bgGradient="linear(to-r, teal.500, purple.600)"
                color="white"
                fontWeight="bold"
                fontSize="md"
                _hover={{
                  bgGradient: 'linear(to-r, teal.600, purple.700)',
                  transform: 'translateY(-2px)',
                  boxShadow: 'lg',
                }}
                _active={{
                  transform: 'translateY(0)',
                }}
                transition="all 0.2s"
                isLoading={isSubmitting}
                loadingText="Sending..."
              >
                Send Message
              </Button>
            </VStack>
          </Box>

          <Box textAlign="center" color="gray.500" fontSize="sm">
            <Text>
              By submitting this form, you agree to our privacy policy and terms of service.
            </Text>
          </Box>
        </VStack>
      </Container>
    </Box>
  );
};

export default ContactForm;
