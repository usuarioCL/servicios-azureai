class TextAnalyticsService {
    constructor() {
        // Configuración de Azure Text Analytics - Reemplazar con tus valores reales
        this.endpoint = 'TU_ENDPOINT_AQUÍ'; // Reemplaza con tu endpoint de Azure
        this.apiKey = 'TU_API_KEY_AQUÍ'; // Reemplaza con tu clave de Azure
        this.apiVersion = '2023-04-01';
    }

    // Configuración base para las peticiones
    getHeaders() {
        return {
            'Ocp-Apim-Subscription-Key': this.apiKey,
            'Content-Type': 'application/json'
        };
    }

    // Función auxiliar para hacer peticiones HTTP
    async makeRequest(url, data) {
        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: this.getHeaders(),
                body: JSON.stringify(data)
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error('Error en la petición:', error);
            throw error;
        }
    }

    // 1. EntityRecognitionExample - Reconocimiento de Entidades Nombradas
    async recognizeEntities(text) {
        const url = `${this.endpoint}text/analytics/v3.1/entities/recognition/general`;
        const data = {
            documents: [
                {
                    id: "1",
                    language: "en", // Mantengo "en" como en el ejemplo C#
                    text: text
                }
            ]
        };

        try {
            const result = await this.makeRequest(url, data);
            
            if (result.documents && result.documents[0]) {
                const entities = result.documents[0].entities || [];
                console.log("Named Entities:");
                entities.forEach(entity => {
                    console.log(`\tText: ${entity.text}\tCategory: ${entity.category}\tSub-Category: ${entity.subcategory || ''}`);
                    console.log(`\t\tScore: ${entity.confidenceScore.toFixed(2)}\tLength: ${entity.length}\tOffset: ${entity.offset}\n`);
                });
                
                return {
                    success: true,
                    entities: entities.map(entity => ({
                        text: entity.text,
                        category: entity.category,
                        subCategory: entity.subcategory || '',
                        confidenceScore: entity.confidenceScore,
                        length: entity.length,
                        offset: entity.offset
                    }))
                };
            }
            return { success: false, entities: [] };
        } catch (error) {
            console.error('Error in EntityRecognitionExample:', error);
            return { error: error.message };
        }
    }

    // 2. RecognizePIIExample - Reconocimiento de Información Personal
    async recognizePII(document) {
        const url = `${this.endpoint}text/analytics/v3.1/entities/recognition/pii`;
        const data = {
            documents: [
                {
                    id: "1",
                    language: "en",
                    text: document
                }
            ]
        };

        try {
            const result = await this.makeRequest(url, data);
            
            if (result.documents && result.documents[0]) {
                const doc = result.documents[0];
                const entities = doc.entities || [];
                
                console.log(`Redacted Text: ${doc.redactedText}`);
                if (entities.length > 0) {
                    console.log(`Recognized ${entities.length} PII entit${entities.length > 1 ? 'ies' : 'y'}:`);
                    entities.forEach(entity => {
                        console.log(`Text: ${entity.text}, Category: ${entity.category}, SubCategory: ${entity.subcategory || ''}, Confidence score: ${entity.confidenceScore}`);
                    });
                } else {
                    console.log("No entities were found.");
                }

                return {
                    success: true,
                    redactedText: doc.redactedText || '',
                    entities: entities.map(entity => ({
                        text: entity.text,
                        category: entity.category,
                        subCategory: entity.subcategory || '',
                        confidenceScore: entity.confidenceScore
                    })),
                    count: entities.length
                };
            }
            return { success: false, redactedText: '', entities: [], count: 0 };
        } catch (error) {
            console.error('Error in RecognizePIIExample:', error);
            return { error: error.message };
        }
    }

    // 3. EntityLinkingExample - Vinculación de Entidades
    async recognizeLinkedEntities(text) {
        const url = `${this.endpoint}text/analytics/v3.1/entities/linking`;
        const data = {
            documents: [
                {
                    id: "1",
                    language: "en",
                    text: text
                }
            ]
        };

        try {
            const result = await this.makeRequest(url, data);
            
            if (result.documents && result.documents[0]) {
                const entities = result.documents[0].entities || [];
                
                console.log("Linked Entities:");
                entities.forEach(entity => {
                    console.log(`\tName: ${entity.name}\tID: ${entity.dataSourceEntityId || ''}\tURL: ${entity.url || ''}\tData Source: ${entity.dataSource || ''}`);
                    console.log("\tMatches:");
                    if (entity.matches) {
                        entity.matches.forEach(match => {
                            console.log(`\t\tText: ${match.text}`);
                            console.log(`\t\tScore: ${match.confidenceScore.toFixed(2)}`);
                            console.log(`\t\tLength: ${match.length}`);
                            console.log(`\t\tOffset: ${match.offset}\n`);
                        });
                    }
                });

                return {
                    success: true,
                    entities: entities.map(entity => ({
                        name: entity.name,
                        dataSourceEntityId: entity.dataSourceEntityId || '',
                        url: entity.url || '',
                        dataSource: entity.dataSource || '',
                        matches: (entity.matches || []).map(match => ({
                            text: match.text,
                            confidenceScore: match.confidenceScore,
                            length: match.length,
                            offset: match.offset
                        }))
                    }))
                };
            }
            return { success: false, entities: [] };
        } catch (error) {
            console.error('Error in EntityLinkingExample:', error);
            return { error: error.message };
        }
    }

    // 4. KeyPhraseExtractionExample - Extracción de Frases Clave  
    async extractKeyPhrases(text) {
        const url = `${this.endpoint}text/analytics/v3.1/keyPhrases`;
        const data = {
            documents: [
                {
                    id: "1",
                    language: "en",
                    text: text
                }
            ]
        };

        try {
            const result = await this.makeRequest(url, data);
            
            if (result.documents && result.documents[0]) {
                const keyPhrases = result.documents[0].keyPhrases || [];
                
                console.log("Key phrases:");
                keyPhrases.forEach(keyphrase => {
                    console.log(`\t${keyphrase}`);
                });

                return {
                    success: true,
                    keyPhrases: keyPhrases
                };
            }
            return { success: false, keyPhrases: [] };
        } catch (error) {
            console.error('Error in KeyPhraseExtractionExample:', error);
            return { error: error.message };
        }
    }
}

// Funciones de ejemplo equivalentes al Main() de C#
async function entityRecognitionExample() {
    const client = new TextAnalyticsService();
    return await client.recognizeEntities("I had a wonderful trip to Seattle last week.");
}

async function recognizePIIExample() {
    const client = new TextAnalyticsService();
    const document = "A developer with SSN 859-98-0987 whose phone number is 800-102-1100 is building tools with our APIs.";
    return await client.recognizePII(document);
}

async function entityLinkingExample() {
    const client = new TextAnalyticsService();
    const text = "Microsoft was founded by Bill Gates and Paul Allen on April 4, 1975 " +
                "to develop and sell BASIC interpreters for the Altair 8800. " +
                "During his career at Microsoft, Gates held the positions of chairman " +
                "chief executive officer, president and chief software architect " +
                "while also being the largest individual shareholder until May 2014.";
    return await client.recognizeLinkedEntities(text);
}

async function keyPhraseExtractionExample() {
    const client = new TextAnalyticsService();
    return await client.extractKeyPhrases("My cat might need to see a veterinarian.");
}

// Función principal equivalente al Main() de C#
async function main() {
    console.log("🚀 Starting Azure Text Analytics Examples...\n");
    
    try {
        // Ejecutar los 4 ejemplos como en el código C#
        await entityRecognitionExample();
        await entityLinkingExample(); 
        await recognizePIIExample();
        await keyPhraseExtractionExample();
        
        console.log("Press any key to exit."); // Equivalente al Console.ReadKey()
    } catch (error) {
        console.error("Error running examples:", error);
    }
}

// Exportar para uso en otros módulos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        TextAnalyticsService,
        entityRecognitionExample,
        recognizePIIExample, 
        entityLinkingExample,
        keyPhraseExtractionExample,
        main
    };
}