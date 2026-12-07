const { total } = require('../../src/panier');
describe('total()', () => {
    test('calcule le total du panier', () => {
        // Arrange
    const items = [
        { prix: 10, qte: 2 },
        { prix: 5, qte: 1 }
    ];

        // Act
    const resultat = total(items);

        // Assert
    expect(resultat).toBe(25);
 });
 test('retourne 0 pour un panier vide', () => {
    // Arrange
    const items = [];

    // Act
    const resultat = total(items);

    // Assert
    expect(resultat).toBe(0);
});
test('ignore une ligne dont la quantité est 0', () => {
    // Arrange
    const items = [
        { prix: 10, qte: 0 },
        { prix: 5, qte: 2 }
    ];

    // Act
    const resultat = total(items);

    // Assert
    expect(resultat).toBe(10);
});
test('refuse un prix négatif', () => {
    // Arrange
    const items = [{ prix: -5, qte: 1 }];

    // Act + Assert
    expect(() => total(items)).toThrow('Prix négatif');
});
});