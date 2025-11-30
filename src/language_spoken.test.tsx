
// replace the real http-request module with a fake one (a mock).
jest.mock('./utils/http-request', () => ({
    __esModule: true,
    default: jest.fn(), 
}));

import {
  capitalize,
  getAlpha2Code,
  countryExtractor,
  countryListLookup,
  getResponse
} from './language_spoken';

import httpRequest from './utils/http-request';

it('should extract country names from an array of country objects', () => {
  const sampleCountries = {
    'FRA': { name: 'Argentina', capital: 'Buenos Aires' },
    'DEU': { name: 'Belize', capital: 'Belmopan' },
    'JPN': { name: 'Bolivia', capital: 'Sucre' }
  };

  const expectedValue = ['Argentina', 'Belize', 'Bolivia'];
  const actualValue = countryExtractor(sampleCountries);

  // Assertion 1: Assert that the whole array matches the expected array
  expect(actualValue).toEqual(expectedValue);

  // Assertion 2: Assertion to validate the first value
  expect(actualValue[0]).toBe('Argentina');

  // Assertion 4: New assertion to verify the array contains "Belize"
  expect(actualValue).toContain('Belize');

  // Assertion 5: Expects the statement actualValue[2] === "Bolivia" to be true
  expect(actualValue[2] === "Bolivia").toBe(true);

  // Assertion 6: Verifies actualValue[3] is NOT defined
  expect(actualValue[3]).toBeUndefined();
});


// Cast the mock function to a Mock type for type safety
const mockedHttpRequest = httpRequest as jest.Mock;

it('should retrieve and format the list of countries for a given language code', async () => {
    // 1. Arrange: The data the mocked API will return
    const mockApiData = {
        data: {
            // This is what countryExtractor expects: an object structure
            'ES': { name: 'Spain', capital: 'Madrid' },
            'MX': { name: 'Mexico', capital: 'Mexico City' },
            'AR': { name: 'Argentina', capital: 'Buenos Aires' }
        }
    };
    
    // The expected final output after countryExtractor runs
    const expectedCountries = ['Spain', 'Mexico', 'Argentina'];

    // Set the mock to resolve (succeed) with the mockApiData object
    mockedHttpRequest.mockResolvedValue(mockApiData); 

    const alpha2Code = 'es'; // Example input code

    // 2. Act: Call the function (must use AWAIT)
    const result = await countryListLookup(alpha2Code);

    // 3. Assert: Check the result
    // Verify that the HTTP function was called with the correct input code
    expect(mockedHttpRequest).toHaveBeenCalledWith(alpha2Code);
    
    // Verify the final result matches the expected formatted array
    expect(result).toEqual(expectedCountries);
});