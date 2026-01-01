import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '../test-utils';
import Navigation from '../components/Navigation';

describe('Navigation', () => {
  it('renders the logo with correct text', () => {
    const mockOnNavigate = vi.fn();
    render(<Navigation onNavigate={mockOnNavigate} />);
    
    expect(screen.getByText('LandingTemplate')).toBeInTheDocument();
  });

  it('calls onNavigate when logo is clicked', () => {
    const mockOnNavigate = vi.fn();
    render(<Navigation onNavigate={mockOnNavigate} />);
    
    const logo = screen.getByTestId('logo');
    fireEvent.click(logo);
    
    expect(mockOnNavigate).toHaveBeenCalledWith('features');
  });

  describe('Desktop Menu', () => {
    it('renders all desktop navigation links', () => {
      const mockOnNavigate = vi.fn();
      render(<Navigation onNavigate={mockOnNavigate} />);
      
      expect(screen.getByTestId('nav-features')).toBeInTheDocument();
      expect(screen.getByTestId('nav-how')).toBeInTheDocument();
      expect(screen.getByTestId('nav-pricing')).toBeInTheDocument();
      expect(screen.getByTestId('nav-faq')).toBeInTheDocument();
    });

    it('calls onNavigate with correct id when Features link is clicked', () => {
      const mockOnNavigate = vi.fn();
      render(<Navigation onNavigate={mockOnNavigate} />);
      
      fireEvent.click(screen.getByTestId('nav-features'));
      
      expect(mockOnNavigate).toHaveBeenCalledWith('features');
    });

    it('calls onNavigate with correct id when How It Works link is clicked', () => {
      const mockOnNavigate = vi.fn();
      render(<Navigation onNavigate={mockOnNavigate} />);
      
      fireEvent.click(screen.getByTestId('nav-how'));
      
      expect(mockOnNavigate).toHaveBeenCalledWith('how');
    });

    it('calls onNavigate with correct id when Pricing link is clicked', () => {
      const mockOnNavigate = vi.fn();
      render(<Navigation onNavigate={mockOnNavigate} />);
      
      fireEvent.click(screen.getByTestId('nav-pricing'));
      
      expect(mockOnNavigate).toHaveBeenCalledWith('pricing');
    });

    it('calls onNavigate with correct id when FAQ link is clicked', () => {
      const mockOnNavigate = vi.fn();
      render(<Navigation onNavigate={mockOnNavigate} />);
      
      fireEvent.click(screen.getByTestId('nav-faq'));
      
      expect(mockOnNavigate).toHaveBeenCalledWith('faq');
    });
  });

  describe('More Dropdown Menu', () => {
    it('renders the More dropdown button', () => {
      const mockOnNavigate = vi.fn();
      render(<Navigation onNavigate={mockOnNavigate} />);
      
      expect(screen.getByTestId('more-menu-button')).toBeInTheDocument();
      expect(screen.getByTestId('more-menu-button')).toHaveTextContent('More ▼');
    });

    it('opens dropdown menu when More button is clicked', () => {
      const mockOnNavigate = vi.fn();
      render(<Navigation onNavigate={mockOnNavigate} />);
      
      const moreButton = screen.getByTestId('more-menu-button');
      fireEvent.click(moreButton);
      
      expect(screen.getAllByText('Documentation').length).toBeGreaterThan(0);
      expect(screen.getByText('Get started with our guides')).toBeInTheDocument();
      expect(screen.getAllByText('Blog').length).toBeGreaterThan(0);
      expect(screen.getByText('Latest tips and updates')).toBeInTheDocument();
      expect(screen.getByText('Community')).toBeInTheDocument();
      expect(screen.getByText('Join our growing community')).toBeInTheDocument();
      expect(screen.getByText('API Reference')).toBeInTheDocument();
      expect(screen.getByText('Developer documentation')).toBeInTheDocument();
    });

    it('closes dropdown when More button is clicked again', () => {
      const mockOnNavigate = vi.fn();
      render(<Navigation onNavigate={mockOnNavigate} />);
      
      const moreButton = screen.getByTestId('more-menu-button');
      
      // Open dropdown
      fireEvent.click(moreButton);
      expect(screen.getAllByText('Documentation').length).toBeGreaterThan(0);
      
      // Close dropdown
      fireEvent.click(moreButton);
      
      // Check that button is no longer in expanded state
      expect(moreButton).toHaveAttribute('aria-expanded', 'false');
    });
  });

  describe('Mobile Menu', () => {
    it('renders the mobile menu button', () => {
      const mockOnNavigate = vi.fn();
      render(<Navigation onNavigate={mockOnNavigate} />);
      
      expect(screen.getByTestId('mobile-menu-button')).toBeInTheDocument();
    });

    it('opens mobile menu when hamburger button is clicked', () => {
      const mockOnNavigate = vi.fn();
      render(<Navigation onNavigate={mockOnNavigate} />);
      
      const hamburgerButton = screen.getByTestId('mobile-menu-button');
      fireEvent.click(hamburgerButton);
      
      expect(screen.getByTestId('mobile-nav-features')).toBeInTheDocument();
      expect(screen.getByTestId('mobile-nav-how')).toBeInTheDocument();
      expect(screen.getByTestId('mobile-nav-pricing')).toBeInTheDocument();
      expect(screen.getByTestId('mobile-nav-faq')).toBeInTheDocument();
    });

    it('calls onNavigate and closes mobile menu when a nav item is clicked', () => {
      const mockOnNavigate = vi.fn();
      render(<Navigation onNavigate={mockOnNavigate} />);
      
      // Open mobile menu
      const hamburgerButton = screen.getByTestId('mobile-menu-button');
      fireEvent.click(hamburgerButton);
      
      // Click on a navigation item
      const mobileNavFeatures = screen.getByTestId('mobile-nav-features');
      fireEvent.click(mobileNavFeatures);
      
      // Check that onNavigate was called with correct parameter
      expect(mockOnNavigate).toHaveBeenCalledWith('features');
    });

    it('calls onNavigate with correct id when each mobile nav item is clicked', () => {
      const mockOnNavigate = vi.fn();
      render(<Navigation onNavigate={mockOnNavigate} />);
      
      const hamburgerButton = screen.getByTestId('mobile-menu-button');
      
      // Test Features
      fireEvent.click(hamburgerButton);
      fireEvent.click(screen.getByTestId('mobile-nav-features'));
      expect(mockOnNavigate).toHaveBeenCalledWith('features');
      
      // Test How It Works
      fireEvent.click(hamburgerButton);
      fireEvent.click(screen.getByTestId('mobile-nav-how'));
      expect(mockOnNavigate).toHaveBeenCalledWith('how');
      
      // Test Pricing
      fireEvent.click(hamburgerButton);
      fireEvent.click(screen.getByTestId('mobile-nav-pricing'));
      expect(mockOnNavigate).toHaveBeenCalledWith('pricing');
      
      // Test FAQ
      fireEvent.click(hamburgerButton);
      fireEvent.click(screen.getByTestId('mobile-nav-faq'));
      expect(mockOnNavigate).toHaveBeenCalledWith('faq');
    });

    it('toggles hamburger icon between ☰ and ✕', () => {
      const mockOnNavigate = vi.fn();
      render(<Navigation onNavigate={mockOnNavigate} />);
      
      const hamburgerButton = screen.getByTestId('mobile-menu-button');
      
      // Initial state should show hamburger icon
      expect(hamburgerButton).toHaveTextContent('☰');
      
      // Click to open menu
      fireEvent.click(hamburgerButton);
      
      // Should now show close icon
      expect(hamburgerButton).toHaveTextContent('✕');
      
      // Click to close menu
      fireEvent.click(hamburgerButton);
      
      // Should show hamburger again
      expect(hamburgerButton).toHaveTextContent('☰');
    });
  });

  describe('Accessibility', () => {
    it('has proper navigation role', () => {
      const mockOnNavigate = vi.fn();
      render(<Navigation onNavigate={mockOnNavigate} />);
      
      const nav = screen.getByRole('navigation');
      expect(nav).toBeInTheDocument();
    });

    it('mobile menu button has aria-label', () => {
      const mockOnNavigate = vi.fn();
      render(<Navigation onNavigate={mockOnNavigate} />);
      
      const mobileButton = screen.getByTestId('mobile-menu-button');
      expect(mobileButton).toHaveAttribute('aria-label', 'Toggle menu');
    });
  });

  describe('Styling', () => {
    it('applies sticky positioning to navigation', () => {
      const mockOnNavigate = vi.fn();
      const { container } = render(<Navigation onNavigate={mockOnNavigate} />);
      
      const nav = container.querySelector('nav');
      expect(nav).toHaveStyle({ position: 'sticky', top: '0' });
    });
  });
});
