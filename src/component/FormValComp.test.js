import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import axios from 'axios';
import FormValComp from './FormValComp';

// Mock axios
jest.mock('axios');
const mockedAxios = axios;

// Mock window.alert
global.alert = jest.fn();

describe('FormValComp', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders form validation component', () => {
    render(<FormValComp />);
    
    expect(screen.getByText('Form Validation')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('enter first name')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('enter last name')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('password')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Submit' })).toBeInTheDocument();
  });

  test('updates input values when typing', () => {
    render(<FormValComp />);
    
    const fnameInput = screen.getByPlaceholderText('enter first name');
    const lnameInput = screen.getByPlaceholderText('enter last name');
    const passwordInput = screen.getByPlaceholderText('password');

    fireEvent.change(fnameInput, { target: { value: 'John' } });
    fireEvent.change(lnameInput, { target: { value: 'Doe' } });
    fireEvent.change(passwordInput, { target: { value: 'password123!' } });

    expect(fnameInput.value).toBe('John');
    expect(lnameInput.value).toBe('Doe');
    expect(passwordInput.value).toBe('password123!');
  });

  test('shows alert when required fields are empty', () => {
    render(<FormValComp />);
    
    const submitButton = screen.getByRole('button', { name: 'Submit' });
    fireEvent.click(submitButton);

    expect(global.alert).toHaveBeenCalledWith('Filling all the input field');
  });

  test('shows alert when first name is invalid', () => {
    render(<FormValComp />);
    
    const fnameInput = screen.getByPlaceholderText('enter first name');
    const lnameInput = screen.getByPlaceholderText('enter last name');
    const passwordInput = screen.getByPlaceholderText('password');
    const submitButton = screen.getByRole('button', { name: 'Submit' });

    fireEvent.change(fnameInput, { target: { value: 'A' } }); // Too short
    fireEvent.change(lnameInput, { target: { value: 'Doe' } });
    fireEvent.change(passwordInput, { target: { value: 'password123!' } });
    fireEvent.click(submitButton);

    expect(global.alert).toHaveBeenCalledWith('First name should contains only character min2 and max 15');
  });

  test('shows alert when last name is invalid', () => {
    render(<FormValComp />);
    
    const fnameInput = screen.getByPlaceholderText('enter first name');
    const lnameInput = screen.getByPlaceholderText('enter last name');
    const passwordInput = screen.getByPlaceholderText('password');
    const submitButton = screen.getByRole('button', { name: 'Submit' });

    fireEvent.change(fnameInput, { target: { value: 'John' } });
    fireEvent.change(lnameInput, { target: { value: 'D' } }); // Too short
    fireEvent.change(passwordInput, { target: { value: 'password123!' } });
    fireEvent.click(submitButton);

    expect(global.alert).toHaveBeenCalledWith('last name should contains only character min2 and max 15');
  });

  test('shows alert when password is invalid', () => {
    render(<FormValComp />);
    
    const fnameInput = screen.getByPlaceholderText('enter first name');
    const lnameInput = screen.getByPlaceholderText('enter last name');
    const passwordInput = screen.getByPlaceholderText('password');
    const submitButton = screen.getByRole('button', { name: 'Submit' });

    fireEvent.change(fnameInput, { target: { value: 'John' } });
    fireEvent.change(lnameInput, { target: { value: 'Doe' } });
    fireEvent.change(passwordInput, { target: { value: '123' } }); // Too short
    fireEvent.click(submitButton);

    expect(global.alert).toHaveBeenCalledWith('password should contain 8 characters and assigned letters,numbers,symbols only');
  });

  test('shows alert when first name contains numbers', () => {
    render(<FormValComp />);
    
    const fnameInput = screen.getByPlaceholderText('enter first name');
    const lnameInput = screen.getByPlaceholderText('enter last name');
    const passwordInput = screen.getByPlaceholderText('password');
    const submitButton = screen.getByRole('button', { name: 'Submit' });

    fireEvent.change(fnameInput, { target: { value: 'John123' } }); // Contains numbers
    fireEvent.change(lnameInput, { target: { value: 'Doe' } });
    fireEvent.change(passwordInput, { target: { value: 'password123!' } });
    fireEvent.click(submitButton);

    expect(global.alert).toHaveBeenCalledWith('First name should contains only character min2 and max 15');
  });

  test('successfully submits form with valid data', async () => {
    const mockResponse = { data: { id: '123', fname: 'John', lname: 'Doe' } };
    mockedAxios.post.mockResolvedValueOnce(mockResponse);

    render(<FormValComp />);
    
    const fnameInput = screen.getByPlaceholderText('enter first name');
    const lnameInput = screen.getByPlaceholderText('enter last name');
    const passwordInput = screen.getByPlaceholderText('password');
    const submitButton = screen.getByRole('button', { name: 'Submit' });

    fireEvent.change(fnameInput, { target: { value: 'John' } });
    fireEvent.change(lnameInput, { target: { value: 'Doe' } });
    fireEvent.change(passwordInput, { target: { value: 'Pass123!' } });
    fireEvent.click(submitButton);

    // Check if button shows loading state
    expect(screen.getByRole('button', { name: 'Saving...' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Saving...' })).toBeDisabled();

    await waitFor(() => {
      expect(mockedAxios.post).toHaveBeenCalledWith('http://localhost:8888/users', expect.objectContaining({
        fname: 'John',
        lname: 'Doe',
        uid: 'john.doe@gmail.com',
        upassword: 'Pass123!',
        id: expect.any(String)
      }));
    });

    await waitFor(() => {
      expect(global.alert).toHaveBeenCalledWith('User registered successfully!');
    });

    // Check if form is reset
    await waitFor(() => {
      expect(fnameInput.value).toBe('');
      expect(lnameInput.value).toBe('');
      expect(passwordInput.value).toBe('');
    });

    // Check if button returns to normal state
    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Submit' })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Submit' })).not.toBeDisabled();
    });
  });

  test('handles API error during form submission', async () => {
    const mockError = new Error('Network Error');
    mockedAxios.post.mockRejectedValueOnce(mockError);

    render(<FormValComp />);
    
    const fnameInput = screen.getByPlaceholderText('enter first name');
    const lnameInput = screen.getByPlaceholderText('enter last name');
    const passwordInput = screen.getByPlaceholderText('password');
    const submitButton = screen.getByRole('button', { name: 'Submit' });

    fireEvent.change(fnameInput, { target: { value: 'John' } });
    fireEvent.change(lnameInput, { target: { value: 'Doe' } });
    fireEvent.change(passwordInput, { target: { value: 'Pass123!' } });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(global.alert).toHaveBeenCalledWith('Error saving user. Please try again.');
    });

    // Check if button returns to normal state after error
    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Submit' })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Submit' })).not.toBeDisabled();
    });
  });

  test('validates password with exactly 8 characters', () => {
    render(<FormValComp />);
    
    const fnameInput = screen.getByPlaceholderText('enter first name');
    const lnameInput = screen.getByPlaceholderText('enter last name');
    const passwordInput = screen.getByPlaceholderText('password');
    const submitButton = screen.getByRole('button', { name: 'Submit' });

    fireEvent.change(fnameInput, { target: { value: 'John' } });
    fireEvent.change(lnameInput, { target: { value: 'Doe' } });
    fireEvent.change(passwordInput, { target: { value: 'Pass123' } }); // Exactly 8 characters
    fireEvent.click(submitButton);

    // Should pass validation and try to submit
    expect(mockedAxios.post).toHaveBeenCalled();
  });

  test('generates correct email format', async () => {
    const mockResponse = { data: { id: '123' } };
    mockedAxios.post.mockResolvedValueOnce(mockResponse);

    render(<FormValComp />);
    
    const fnameInput = screen.getByPlaceholderText('enter first name');
    const lnameInput = screen.getByPlaceholderText('enter last name');
    const passwordInput = screen.getByPlaceholderText('password');
    const submitButton = screen.getByRole('button', { name: 'Submit' });

    fireEvent.change(fnameInput, { target: { value: 'Alice' } });
    fireEvent.change(lnameInput, { target: { value: 'Smith' } });
    fireEvent.change(passwordInput, { target: { value: 'Pass123!' } });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(mockedAxios.post).toHaveBeenCalledWith('http://localhost:8888/users', expect.objectContaining({
        uid: 'alice.smith@gmail.com'
      }));
    });
  });
});