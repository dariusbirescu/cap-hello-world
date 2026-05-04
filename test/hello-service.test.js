const cds = require('@sap/cds');
const project = __dirname + '/..';
const { GET, POST } = cds.test(project);

describe('HelloService', () => {

    describe('hello()', () => {
        it('should return "Hello, World!" when no name is provided', async () => {
            const { data } = await GET("/odata/v4/hello/hello(name='')");
            expect(data.value).toBe('Hello, World!');
        });

        it('should return greeting with provided name', async () => {
            const { data } = await GET("/odata/v4/hello/hello(name='SAP')");
            expect(data.value).toBe('Hello, SAP!');
        });
    });

    describe('helloMoon()', () => {
        it('should return "hello moon" when no timestamp is provided', async () => {
            const { data } = await POST('/odata/v4/hello/helloMoon', {});
            expect(data.value).toBe('hello moon');
        });

        it('should return "hello moon" with timestamp appended', async () => {
            const ts = '2026-05-04T10:00:00Z';
            const { data } = await POST('/odata/v4/hello/helloMoon', { timestamp: ts });
            expect(data.value).toBe(`hello moon ${ts}`);
        });
    });

    describe('weather()', () => {
        it('should return weather for a valid location', async () => {
            const { data } = await POST('/odata/v4/hello/weather', { location: 'Berlin' });
            expect(data.value).toContain('Weather in');
            expect(data.value).toContain('°C');
        }, 10000);

        it('should reject when no location is provided', async () => {
            try {
                await POST('/odata/v4/hello/weather', { location: '' });
                fail('Expected an error');
            } catch (e) {
                expect(e.response.status).toBe(400);
            }
        });

        it('should reject for an unknown location', async () => {
            try {
                await POST('/odata/v4/hello/weather', { location: 'Xyzzyplugh99999' });
                fail('Expected an error');
            } catch (e) {
                expect(e.response.status).toBe(404);
            }
        }, 10000);
    });

    describe('quote()', () => {
        it('should return a non-empty string', async () => {
            const { data } = await GET('/odata/v4/hello/quote()');
            expect(typeof data.value).toBe('string');
            expect(data.value.length).toBeGreaterThan(0);
        });

        it('should contain a quote with attribution', async () => {
            const { data } = await GET('/odata/v4/hello/quote()');
            expect(data.value).toContain('—');
        });
    });
});
