import React, { useState } from 'react';
import { Box, Menu, MenuButton, MenuList, MenuItem, Button, IconButton } from '@chakra-ui/react';
import { RiRocketLine } from 'react-icons/ri';

interface NavigationProps {
  onNavigate: (elementId: string) => void;
}

const Navigation: React.FC<NavigationProps> = ({ onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavClick = (elementId: string) => {
    onNavigate(elementId);
    setIsMobileMenuOpen(false);
  };

  return (
    <Box as="nav" bg="white" boxShadow="sm" position="sticky" top={0} zIndex={10}>
      <Box
        px={{ base: 4, md: 6, lg: 8 }}
        py={4}
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        w="100%"
      >
        <Box
          fontSize={{ base: 'lg', md: 'xl' }}
          fontWeight="bold"
          display="flex"
          alignItems="center"
          cursor="pointer"
          transition="all 0.3s"
          _hover={{
            transform: 'scale(1.05)',
          }}
          onClick={() => onNavigate('features')}
          data-testid="logo"
        >
          <Box 
            as={RiRocketLine} 
            fontSize={{ base: '2xl', md: '3xl' }} 
            mr={2}
            color="teal.600"
          />
          <Box
            bgGradient="linear(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)"
            bgClip="text"
            letterSpacing="tight"
          >
            LandingTemplate
          </Box>
        </Box>
        
        {/* Desktop Menu */}
        <Box display={{ base: 'none', md: 'flex' }} gap={2} alignItems="center">
          <Button 
            variant="ghost"
            onClick={() => handleNavClick('features')} 
            border="none"
            borderBottom="2px solid"
            borderColor="transparent"
            borderRadius="0"
            px={3}
            py={2}
            _hover={{ color: '#5568d3', borderColor: '#5568d3' }} 
            _focus={{ boxShadow: 'none', outline: 'none', border: 'none', borderBottom: '2px solid', borderColor: '#5568d3' }} 
            _active={{ border: 'none', borderBottom: '2px solid' }}
            data-testid="nav-features"
          >
            Features
          </Button>
          <Button 
            variant="ghost"
            onClick={() => handleNavClick('how')} 
            border="none"
            borderBottom="2px solid"
            borderColor="transparent"
            borderRadius="0"
            px={3}
            py={2}
            _hover={{ color: '#5568d3', borderColor: '#5568d3' }} 
            _focus={{ boxShadow: 'none', outline: 'none', border: 'none', borderBottom: '2px solid', borderColor: '#5568d3' }} 
            _active={{ border: 'none', borderBottom: '2px solid' }}
            data-testid="nav-how"
          >
            How It Works
          </Button>
          <Button 
            variant="ghost"
            onClick={() => handleNavClick('pricing')} 
            border="none"
            borderBottom="2px solid"
            borderColor="transparent"
            borderRadius="0"
            px={3}
            py={2}
            _hover={{ color: '#5568d3', borderColor: '#5568d3' }} 
            _focus={{ boxShadow: 'none', outline: 'none', border: 'none', borderBottom: '2px solid', borderColor: '#5568d3' }} 
            _active={{ border: 'none', borderBottom: '2px solid' }}
            data-testid="nav-pricing"
          >
            Pricing
          </Button>
          <Button 
            variant="ghost"
            onClick={() => handleNavClick('faq')} 
            border="none"
            borderBottom="2px solid"
            borderColor="transparent"
            borderRadius="0"
            px={3}
            py={2}
            _hover={{ color: '#5568d3', borderColor: '#5568d3' }} 
            _focus={{ boxShadow: 'none', outline: 'none', border: 'none', borderBottom: '2px solid', borderColor: '#5568d3' }} 
            _active={{ border: 'none', borderBottom: '2px solid' }}
            data-testid="nav-faq"
          >
            FAQ
          </Button>
          <Button 
            variant="ghost"
            onClick={() => handleNavClick('contact')} 
            border="none"
            borderBottom="2px solid"
            borderColor="transparent"
            borderRadius="0"
            px={3}
            py={2}
            _hover={{ color: '#5568d3', borderColor: '#5568d3' }} 
            _focus={{ boxShadow: 'none', outline: 'none', border: 'none', borderBottom: '2px solid', borderColor: '#5568d3' }} 
            _active={{ border: 'none', borderBottom: '2px solid' }}
            data-testid="nav-contact"
          >
            Contact
          </Button>
          
          {/* Dropdown Menu */}
          <Menu isOpen={isOpen} onClose={() => setIsOpen(false)}>
            <Box
              onMouseEnter={() => setIsOpen(true)}
              onMouseLeave={() => setIsOpen(false)}
            >
            <MenuButton 
              as={Button} 
              variant="ghost"
              size="sm"
              color="#5568d3"
              border="none"
              borderBottom="2px solid"
              borderColor="transparent"
              borderRadius="0"
              px={3}
              py={2}
              fontWeight="normal"
              display="flex"
              alignItems="center"
              onClick={() => setIsOpen(!isOpen)}
              _hover={{ bg: 'purple.50', borderColor: '#5568d3' }}
              _focus={{ outline: 'none', boxShadow: 'none', border: 'none', borderBottom: '2px solid', borderColor: '#5568d3' }}
              _active={{ border: 'none', borderBottom: '2px solid' }}
              data-testid="more-menu-button"
            >
              More ▼
            </MenuButton>
            <MenuList 
              border="none"
              boxShadow="lg"
              borderRadius="md"
              overflow="hidden"
            >
              <MenuItem 
                as="a" 
                href="#" 
                py={3}
                _hover={{ bg: 'purple.50' }}
              >
                <Box>
                  <Box fontWeight="semibold">Documentation</Box>
                  <Box fontSize="xs" color="gray.500">Get started with our guides</Box>
                </Box>
              </MenuItem>
              <MenuItem 
                as="a" 
                href="#" 
                py={3}
                _hover={{ bg: 'purple.50' }}
              >
                <Box>
                  <Box fontWeight="semibold">Blog</Box>
                  <Box fontSize="xs" color="gray.500">Latest tips and updates</Box>
                </Box>
              </MenuItem>
              <MenuItem 
                as="a" 
                href="#" 
                py={3}
                _hover={{ bg: 'purple.50' }}
              >
                <Box>
                  <Box fontWeight="semibold">Community</Box>
                  <Box fontSize="xs" color="gray.500">Join our growing community</Box>
                </Box>
              </MenuItem>
              <MenuItem 
                as="a" 
                href="#" 
                py={3}
                _hover={{ bg: 'purple.50' }}
              >
                <Box>
                  <Box fontWeight="semibold">API Reference</Box>
                  <Box fontSize="xs" color="gray.500">Developer documentation</Box>
                </Box>
              </MenuItem>
            </MenuList>
            </Box>
          </Menu>
        </Box>

        {/* Mobile Hamburger Menu */}
        <Box display={{ base: 'block', md: 'none' }}>
          <Menu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)}>
            <MenuButton 
              as={IconButton}
              icon={<Box fontSize="xl">{isMobileMenuOpen ? '✕' : '☰'}</Box>}
              variant="ghost"
              color="teal.600"
              _hover={{ bg: 'teal.50' }}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              data-testid="mobile-menu-button"
              aria-label="Toggle menu"
            />
            <MenuList 
              borderColor="teal.200"
              boxShadow="lg"
              minW="200px"
              sx={{
                '& [role="menuitem"]': {
                  _focus: {
                    bg: 'teal.50',
                  },
                },
              }}
            >
              <MenuItem 
                as="button" 
                py={3}
                _hover={{ bg: 'teal.50' }}
                onClick={() => handleNavClick('features')}
                data-testid="mobile-nav-features"
              >
                Features
              </MenuItem>
              <MenuItem 
                as="button" 
                py={3}
                _hover={{ bg: 'teal.50' }}
                onClick={() => handleNavClick('how')}
                data-testid="mobile-nav-how"
              >
                How It Works
              </MenuItem>
              <MenuItem 
                as="button" 
                py={3}
                _hover={{ bg: 'teal.50' }}
                onClick={() => handleNavClick('pricing')}
                data-testid="mobile-nav-pricing"
              >
                Pricing
              </MenuItem>
              <MenuItem 
                as="button" 
                py={3}
                _hover={{ bg: 'teal.50' }}
                onClick={() => handleNavClick('faq')}
                data-testid="mobile-nav-faq"
              >
                FAQ
              </MenuItem>
              <MenuItem 
                as="a" 
                href="#"
                py={3}
                _hover={{ bg: 'teal.50' }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Documentation
              </MenuItem>
              <MenuItem 
                as="a" 
                href="#"
                py={3}
                _hover={{ bg: 'teal.50' }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Blog
              </MenuItem>
            </MenuList>
          </Menu>
        </Box>
      </Box>
    </Box>
  );
};

export default Navigation;
