# Google Sheets Integration Setup Guide

This guide will help you set up Google Sheets integration for the Custom Itinerary Form.

## Step 1: Create a Google Spreadsheet

1. Go to [Google Sheets](https://docs.google.com/spreadsheets/)
2. Create a new spreadsheet
3. Rename the first sheet to "Responses"
4. Add the following headers in row 1:
   - A1: `name`
   - B1: `phone`
   - C1: `destination`
   - D1: `people`
   - E1: `budget`
   - F1: `timestamp`
   - G1: `source`

## Step 2: Set Up Google Apps Script

1. In your spreadsheet, click **Extensions** > **Apps Script**
2. Delete the default code and replace it with:

```javascript
function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Responses');
    var data = JSON.parse(e.postData.contents);
    
    // Create a new row with the form data
    var newRow = [
      data.name || '',
      data.phone || '',
      data.destination || '',
      data.people || '',
      data.budget || '',
      data.timestamp || new Date().toISOString(),
      data.source || 'Custom Itinerary Form'
    ];
    
    sheet.appendRow(newRow);
    
    return ContentService.createTextOutput(JSON.stringify({ 
      'result': 'success',
      'message': 'Data saved successfully'
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    console.error('Error:', error);
    return ContentService.createTextOutput(JSON.stringify({ 
      'result': 'error', 
      'error': error.toString() 
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

// Optional: Test function to verify setup
function testFunction() {
  var testData = {
    name: 'Test User',
    phone: '1234567890',
    destination: 'Delhi',
    people: '2',
    budget: '₹1,00,000',
    timestamp: new Date().toISOString(),
    source: 'Test'
  };
  
  var result = doPost({ postData: { contents: JSON.stringify(testData) } });
  console.log(result.getContent());
}
```

3. Save the script (Ctrl+S) and give it a name like "Form Handler"

## Step 3: Deploy as Web App

1. Click **Deploy** > **New deployment**
2. Click the gear icon ⚙️ and select **Web app**
3. Fill in the details:
   - **Description**: "Custom Itinerary Form Handler"
   - **Execute as**: "Me"
   - **Who has access**: "Anyone"
4. Click **Deploy**
5. **IMPORTANT**: Copy the Web App URL that appears after deployment

## Step 4: Update Your React App

1. Open `src/App.jsx`
2. Find this line:
   ```javascript
   const GOOGLE_SCRIPT_URL = 'YOUR_GOOGLE_SCRIPT_URL_HERE';
   ```
3. Replace `YOUR_GOOGLE_SCRIPT_URL_HERE` with your actual Google Apps Script URL

## Step 5: Test the Integration

1. Start your React app: `npm run dev`
2. Open the form and fill it out
3. Submit the form
4. Check your Google Sheet - you should see the data appear in a new row

## Troubleshooting

### Common Issues:

1. **CORS Error**: Make sure you set `mode: 'no-cors'` in the fetch request (already included)

2. **Permission Error**: 
   - Make sure you've authorized the script when prompted
   - Check that "Who has access" is set to "Anyone"

3. **Data Not Appearing**:
   - Check the browser console for errors
   - Verify the Google Apps Script URL is correct
   - Make sure the sheet name is exactly "Responses"

4. **Script Not Working**:
   - Test the script using the `testFunction()` in Apps Script
   - Check the Apps Script logs for errors

### Testing the Script:

1. In Apps Script, select `testFunction` from the function dropdown
2. Click the "Run" button
3. Check the execution log for any errors
4. Verify data appears in your Google Sheet

## Data Structure

The form will send data in this format:
```json
{
  "name": "John Doe",
  "phone": "1234567890",
  "destination": "Delhi",
  "people": "2",
  "budget": "₹1,00,000",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "source": "Custom Itinerary Form"
}
```

## Security Notes

- The current setup allows anyone to submit data
- For production, consider adding basic validation or authentication
- The Google Apps Script URL should be kept private in production
- Consider using environment variables for the script URL

## Next Steps

Once working, you can:
- Add email notifications when new submissions arrive
- Set up automatic responses to customers
- Create data validation rules
- Add data analysis and reporting features
