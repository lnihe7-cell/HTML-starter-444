# 🎓 University Explorer - Expansion Guide

## Current Universities (30+)
The system currently includes:
- **Ivy League:** Harvard, Yale, Princeton, Columbia, Cornell, Brown, Dartmouth, UPenn
- **Elite Private:** Stanford, MIT, Caltech, UChicago, Northwestern, Duke, Rice, WashU, Vanderbilt, Notre Dame, Georgetown
- **Top Public:** UC Berkeley, UCLA, UMich, UVA, UCSD, UCSB, UCI

## How to Add More Universities

To expand to 220+ universities, simply add more objects to the `universities` array in `universities-data.js`:

```javascript
{
    id: 'school-id',                    // Unique identifier
    name: 'University Name',
    location: 'City, State',
    tier: 'ivy',                        // Options: ivy, elite, prestigious, competitive
    rank: 1,                            // National ranking
    unlockCost: 0,                      // Points needed to unlock (0 = free)
    knownFor: 'Brief description',
    acceptanceRate: 5.0,                // Percentage
    avgSAT: 1500,
    avgGPA: 3.95,
    studentBody: 20000,
    colors: ['#HEX1', '#HEX2'],        // School colors
    buildings: ['Building 1', 'Building 2', ...],
    strongPrograms: ['Program 1', 'Program 2', ...],
    website: 'https://...',
    admissionsURL: 'https://...'
}
```

## Suggested Additional Universities

### More Ivy Plus (50-75 points)
- Johns Hopkins
- Carnegie Mellon
- Emory
- Tufts
- Boston College

### Top Liberal Arts (40-50 points)
- Williams
- Amherst
- Swarthmore
- Pomona
- Wellesley

### More Top Publics (20-40 points)
- UT Austin
- UW Seattle
- UNC Chapel Hill
- Georgia Tech
- UIUC

### Rising Research Universities (15-30 points)
- Northeastern
- BU
- Tulane
- Case Western
- RPI

This modular system makes it easy to scale to 220+ schools!
