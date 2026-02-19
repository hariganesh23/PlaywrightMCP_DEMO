// testData/csvToJsonUtil.js
import * as fs from 'fs';
import * as path from 'path';

/**
 * Converts CSV file to JSON array
 * @param {string} csvFilePath - Path to the CSV file (relative to project root)
 * @param {string} delimiter - CSV delimiter (default: ',')
 * @returns {Array} Array of objects representing CSV data
 */
export function csvToJson(csvFilePath, delimiter = ',') {
    try {
        // Read CSV file
        const csvContent = fs.readFileSync(csvFilePath, 'utf-8');

        // Split into lines and filter empty lines
        const lines = csvContent.split('\n').filter(line => line.trim() !== '');

        if (lines.length === 0) {
            throw new Error('CSV file is empty');
        }

        // Extract headers (first line)
        const headers = lines[0].split(delimiter).map(header => header.trim());

        // Process data rows
        const jsonData = [];
        for (let i = 1; i < lines.length; i++) {
            const values = lines[i].split(delimiter).map(value => value.trim());

            // Skip rows with insufficient columns
            if (values.length !== headers.length) {
                continue;
            }

            // Create object for each row
            const rowObject = {};
            headers.forEach((header, index) => {
                rowObject[header] = values[index];
            });

            jsonData.push(rowObject);
        }

        return jsonData;

    } catch (error) {
        console.error(`Error converting CSV to JSON: ${error.message}`);
        throw error;
    }
}

/**
 * Get specific test data by userId
 * @param {Array} jsonData - JSON array from csvToJson function
 * @param {string} userId - The userId to find
 * @returns {Object|null} User object or null if not found
 */
export function getTestDataByUserId(jsonData, userId) {
    return jsonData.find(user => user.userId === userId) || null;
}

/**
 * Get all test data with specific criteria
 * @param {Array} jsonData - JSON array from csvToJson function
 * @param {Function} filterFn - Filter function
 * @returns {Array} Filtered array of objects
 */
export function filterTestData(jsonData, filterFn) {
    return jsonData.filter(filterFn);
}

/**
 * Load CSV data and return JSON (convenience function)
 * @param {string} csvFileName - CSV filename in testData directory
 * @returns {Array} JSON array of test data
 */
export function loadTestData(csvFileName = 'testData.csv') {
    const csvPath = path.join(process.cwd(), 'testData', csvFileName);
    return csvToJson(csvPath);
}