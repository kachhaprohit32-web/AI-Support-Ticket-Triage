const { analyzeTicket } = require('../src/services/analyzer');

describe('Ticket Analyzer', () => {
    it('should classify a basic billing ticket correctly', () => {
        const result = analyzeTicket('I need a refund for my invoice.');
        expect(result.category).toBe('Billing');
        expect(result.priority).toBe('P3'); // No urgency signals
        expect(result.signals.length).toBe(0);
        expect(result.confidenceScore).toBe(20);
    });

    it('should categorize technical issues with high urgency', () => {
        const result = analyzeTicket('The app is broken and keeps crashing. Need help ASAP, this is urgent!');
        expect(result.category).toBe('Technical');
        expect(result.priority).toBe('P1'); // 2 urgency signals ('asap', 'urgent')
        expect(result.signals).toContain('asap');
        expect(result.signals).toContain('urgent');
        expect(result.confidenceScore).toBeGreaterThan(20);
    });

    it('should apply the custom twist rule for security', () => {
        const result = analyzeTicket('I think my account was hacked.');
        expect(result.category).toBe('Account');
        expect(result.priority).toBe('P0');
        expect(result.signals).toContain('Security Risk');
        expect(result.confidenceScore).toBe(100);
    });

    it('should apply the custom twist rule for breach', () => {
        const result = analyzeTicket('There was a data breach on your platform.');
        expect(result.category).toBe('Account');
        expect(result.priority).toBe('P0');
        expect(result.signals).toContain('Security Risk');
        expect(result.confidenceScore).toBe(100);
    });

    it('should categorize as Other when no matching keywords exist', () => {
        const result = analyzeTicket('Hello, how are you today?');
        expect(result.category).toBe('Other');
        expect(result.priority).toBe('P3');
        expect(result.confidenceScore).toBe(10);
    });

    it('should cap confidence at 100 max', () => {
        const result = analyzeTicket('invoice charge refund receipt payment card subscription check bill billing payment urgent asap down immediately emergency critical blocker');
        expect(result.confidenceScore).toBeLessThanOrEqual(100);
    });
});
