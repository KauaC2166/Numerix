document.addEventListener("DOMContentLoaded", () => {
   const TABULEIROS = {
    classico: {
        nome: "Clássico (13×13)",
        grade: [
            [null, null, null, null, null, null, "X",  null, null, null, null, null, null],
            [null, "X",  "X",  null, null, null, "X",  "X",  "X",  null, null, null, null],
            [null, null, null, null, null, null, null, null, "X",  null, null, null, null],
            [null, null, null, null, null, null, "X",  null, null, null, null, null, null],
            ["X",  null, null, null, null, null, "X",  null, null, null, null, "X",  null],
            ["X",  null, "X",  "X",  null, null, null, null, null, null, null, null, null],
            [null, null, null, null, "X",  "X",  null, "X",  "X",  null, null, null, null],
            [null, null, null, null, null, null, null, null, null, "X",  "X",  null, "X"],
            [null, "X",  null, null, null, null, "X",  null, null, null, null, null, "X"],
            [null, null, null, null, null, null, "X",  null, null, null, null, null, null],
            [null, null, null, null, "X",  null, null, null, null, null, null, null, null],
            [null, null, null, null, "X",  "X",  "X",  null, null, null, "X",  "X",  null],
            [null, null, null, null, null, null, "X",  null, null, null, null, null, null]
        ]
    },

    compacto: {
        nome: "Compacto (9×9)",
        grade: [
            [null, null, null, "X",  null, null, null, null, null],
            [null, null, null, "X",  null, null, "X",  null, null],
            [null, null, null, null, null, null, "X",  null, null],
            ["X",  "X",  null, null, "X",  null, null, null, null],
            [null, null, null, null, "X",  null, null, null, null],
            [null, null, null, null, "X",  null, null, "X",  "X"],
            [null, null, "X",  null, null, null, null, null, null],
            [null, null, "X",  null, null, "X",  null, null, null],
            [null, null, null, null, null, "X",  null, null, null]
        ]
    },

    ampulheta: {
        nome: "Ampulheta (11×11)",
        grade: [
            [null, null, null, null, null, "X",  null, null, null, null, null],
            [null, null, null, null, null, "X",  null, null, null, null, null],
            ["X",  null, null, null, null, null, null, null, null, null, "X"],
            ["X",  "X",  null, null, null, "X",  null, null, null, "X",  "X"],
            ["X",  "X",  null, null, null, "X",  null, null, null, "X",  "X"],
            ["X",  "X",  null, null, null, null, null, null, null, "X",  "X"],
            ["X",  "X",  null, null, null, "X",  null, null, null, "X",  "X"],
            ["X",  "X",  null, null, null, "X",  null, null, null, "X",  "X"],
            ["X",  null, null, null, null, null, null, null, null, null, "X"],
            [null, null, null, null, null, "X",  null, null, null, null, null],
            [null, null, null, null, null, "X",  null, null, null, null, null]
        ]
    },

    fortaleza: {
        nome: "Fortaleza (15×15)",
        grade: [
            [null, null, null, null, "X",  null, null, null, null, null, "X",  null, null, null, null],
            [null, null, null, null, "X",  null, null, null, null, null, "X",  null, null, null, null],
            [null, null, "X",  "X",  "X",  null, null, "X",  null, null, "X",  "X",  "X",  null, null],
            [null, null, "X",  null, null, null, null, "X",  null, null, null, null, "X",  null, null],
            [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null],
            ["X",  "X",  null, null, "X",  "X",  null, null, null, "X",  "X",  null, null, "X",  "X"],
            [null, null, null, null, "X",  "X",  null, null, null, "X",  "X",  null, null, null, null],
            [null, null, "X",  "X",  null, null, null, "X",  null, null, null, "X",  "X",  null, null],
            [null, null, null, null, "X",  "X",  null, null, null, "X",  "X",  null, null, null, null],
            ["X",  "X",  null, null, "X",  "X",  null, null, null, "X",  "X",  null, null, "X",  "X"],
            [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null],
            [null, null, "X",  null, null, null, null, "X",  null, null, null, null, "X",  null, null],
            [null, null, "X",  "X",  "X",  null, null, "X",  null, null, "X",  "X",  "X",  null, null],
            [null, null, null, null, "X",  null, null, null, null, null, "X",  null, null, null, null],
            [null, null, null, null, "X",  null, null, null, null, null, "X",  null, null, null, null]
        ]
    },

    grade4x4: {
        nome: "Mini Grade (4×4)",
        grade: [
            [null, null, null, null],
            [null, null, null, null],
            [null, null, null, null],
            [null, null, null, null]
        ]
    },

    cruz: {
        nome: "Cruz (7×7)",
        grade: [
            ["X",  "X",  null, null, null, "X",  "X"],
            ["X",  "X",  null, null, null, "X",  "X"],
            [null, null, null, null, null, null, null],
            [null, null, null, null, null, null, null],
            [null, null, null, null, null, null, null],
            ["X",  "X",  null, null, null, "X",  "X"],
            ["X",  "X",  null, null, null, "X",  "X"]
        ]
    },

    escada: {
        nome: "Escada (8×8)",
        grade: [
            [null, null, null, null, "X",  "X",  "X",  "X"],
            [null, null, null, null, "X",  "X",  "X",  "X"],
            ["X",  "X",  null, null, null, null, "X",  "X"],
            ["X",  "X",  null, null, null, null, "X",  "X"],
            ["X",  "X",  "X",  "X",  null, null, null, null],
            ["X",  "X",  "X",  "X",  null, null, null, null],
            [null, null, "X",  "X",  "X",  "X",  null, null],
            [null, null, "X",  "X",  "X",  "X",  null, null]
        ]
    },

    labirinto: {
        nome: "Labirinto (10×10)",
        grade: [
            [null, null, null, "X",  null, null, null, "X",  null, null],
            [null, null, null, "X",  null, null, null, "X",  null, null],
            ["X",  "X",  null, null, null, "X",  null, null, null, "X"],
            [null, null, null, "X",  null, "X",  "X",  null, null, null],
            [null, null, null, "X",  null, null, null, null, "X",  "X"],
            ["X",  "X",  null, null, null, null, "X",  null, null, null],
            [null, null, null, "X",  "X",  null, "X",  null, null, null],
            [null, null, "X",  null, null, null, null, null, "X",  "X"],
            [null, null, "X",  null, null, "X",  null, null, null, null],
            ["X",  "X",  null, null, null, "X",  null, null, null, null]
        ]
    },

    diamante: {
        nome: "Diamante Vazado (12×12)",
        grade: [
            ["X",  "X",  "X",  null, null, null, null, null, null, "X",  "X",  "X"],
            ["X",  "X",  null, null, null, null, null, null, null, null, "X",  "X"],
            ["X",  null, null, null, null, "X",  "X",  null, null, null, null, "X"],
            [null, null, null, null, "X",  "X",  "X",  "X",  null, null, null, null],
            [null, null, null, "X",  null, null, null, null, "X",  null, null, null],
            [null, null, "X",  "X",  null, null, null, null, "X",  "X",  null, null],
            [null, null, "X",  "X",  null, null, null, null, "X",  "X",  null, null],
            [null, null, null, "X",  null, null, null, null, "X",  null, null, null],
            [null, null, null, null, "X",  "X",  "X",  "X",  null, null, null, null],
            ["X",  null, null, null, null, "X",  "X",  null, null, null, null, "X"],
            ["X",  "X",  null, null, null, null, null, null, null, null, "X",  "X"],
            ["X",  "X",  "X",  null, null, null, null, null, null, "X",  "X",  "X"]
        ]
    },

    catedral: {
        nome: "Catedral (14×14)",
        grade: [
            [null, null, null, "X",  null, null, null, null, null, null, null, null, null, null],
            [null, null, null, "X",  null, null, null, null, null, null, "X",  null, null, null],
            [null, null, "X",  "X",  null, null, "X",  "X",  null, null, "X",  "X",  null, null],
            [null, "X",  null, null, null, null, "X",  "X",  null, null, null, null, "X",  "X"],
            [null, null, null, null, "X",  null, null, null, "X",  "X",  null, null, null, null],
            [null, null, null, null, "X",  "X",  null, null, "X",  null, null, null, null, null],
            [null, null, "X",  "X",  null, null, null, null, null, null, "X",  "X",  null, null],
            [null, null, "X",  "X",  null, null, null, null, null, null, "X",  "X",  null, null],
            [null, null, null, null, null, "X",  null, null, "X",  "X",  null, null, null, null],
            [null, null, null, null, "X",  "X",  null, null, null, "X",  null, null, null, null],
            ["X",  "X",  null, null, null, null, "X",  "X",  null, null, null, null, "X",  null],
            [null, null, "X",  "X",  null, null, "X",  "X",  null, null, "X",  "X",  null, null],
            [null, null, null, "X",  null, null, null, null, null, null, "X",  null, null, null],
            [null, null, null, null, null, null, null, null, null, null, "X",  null, null, null]
        ]
    },

    torre: {
        nome: "Torre (20×10)",
        grade: [
            [null, "X",  null, "X",  null, null, "X",  null, "X",  null],
            [null, null, null, null, null, null, null, null, null, null],
            [null, null, null, null, null, null, null, null, null, null],
            ["X",  null, null, null, null, null, null, null, null, "X"],
            ["X",  null, null, null, null, null, null, null, null, "X"],
            ["X",  "X",  null, "X",  null, null, "X",  null, "X",  "X"],
            ["X",  "X",  null, "X",  null, null, "X",  null, "X",  "X"],
            ["X",  "X",  null, "X",  null, null, "X",  null, "X",  "X"],
            ["X",  "X",  null, null, null, null, null, null, "X",  "X"],
            ["X",  "X",  null, null, null, null, null, null, "X",  "X"],
            ["X",  "X",  null, null, null, null, null, null, "X",  "X"],
            ["X",  "X",  null, "X",  null, null, "X",  null, "X",  "X"],
            ["X",  "X",  null, "X",  null, null, "X",  null, "X",  "X"],
            ["X",  "X",  null, "X",  null, null, "X",  null, "X",  "X"],
            ["X",  null, null, null, null, null, null, null, null, "X"],
            ["X",  null, null, null, null, null, null, null, null, "X"],
            [null, null, null, null, null, null, null, null, null, null],
            [null, "X",  null, null, null, null, null, null, "X",  null],
            [null, "X",  null, null, "X",  "X",  null, null, "X",  null],
            [null, null, null, null, "X",  "X",  null, null, null, null]
        ]
    },

    coracao: {
        nome: "Coração (7×7)",
        grade: [
            ["X",  null, null, "X",  null, null, "X"],
            [null, "X",  null, null, null, "X",  null],
            [null, "X",  "X",  null, "X",  "X",  null],
            [null, null, "X",  null, "X",  null, null],
            ["X",  null, null, null, null, null, "X"],
            ["X",  "X",  null, null, null, "X",  "X"],
            ["X",  "X",  "X",  null, "X",  "X",  "X"]
        ]
    },

    estrela: {
        nome: "Estrela (15×17)",
        grade: [
            ["X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  null, "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X"],
            ["X",  "X",  "X",  "X",  "X",  "X",  "X",  null, null, null, "X",  "X",  "X",  "X",  "X",  "X",  "X"],
            ["X",  "X",  "X",  "X",  "X",  "X",  "X",  null, null, null, "X",  "X",  "X",  "X",  "X",  "X",  "X"],
            ["X",  "X",  "X",  "X",  "X",  "X",  null, null, null, null, null, "X",  "X",  "X",  "X",  "X",  "X"],
            ["X",  "X",  "X",  "X",  "X",  "X",  null, null, null, null, null, "X",  "X",  "X",  "X",  "X",  "X"],
            ["X",  null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, "X"],
            [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null],
            ["X",  null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, "X"],
            ["X",  "X",  null, null, null, null, null, null, null, null, null, null, null, null, null, "X",  "X"],
            ["X",  "X",  "X",  "X",  null, null, null, null, null, null, null, null, null, "X",  "X",  "X",  "X"],
            ["X",  "X",  "X",  "X",  null, null, null, null, null, null, null, null, null, "X",  "X",  "X",  "X"],
            ["X",  "X",  "X",  null, null, null, null, null, null, null, null, null, null, null, "X",  "X",  "X"],
            ["X",  "X",  "X",  null, null, null, null, null, "X",  null, null, null, null, null, "X",  "X",  "X"],
            ["X",  "X",  null, null, null, null, null, "X",  "X",  "X",  null, null, null, null, null, "X",  "X"],
            ["X",  "X",  "X",  null, null, "X",  "X",  "X",  "X",  "X",  "X",  "X",  null, null, "X",  "X",  "X"]
        ]
    },

    espadas: {
        nome: "Espadas (11×11)",
        grade: [
            ["X",  "X",  "X",  "X",  "X",  null, "X",  "X",  "X",  "X",  "X"],
            ["X",  "X",  "X",  "X",  null, null, null, "X",  "X",  "X",  "X"],
            ["X",  "X",  "X",  null, null, null, null, null, "X",  "X",  "X"],
            ["X",  "X",  null, null, null, null, null, null, null, "X",  "X"],
            ["X",  null, null, null, null, null, null, null, null, null, "X"],
            [null, null, null, null, null, null, null, null, null, null, null],
            [null, null, null, null, null, null, null, null, null, null, null],
            ["X",  null, null, null, "X",  null, "X",  null, null, null, "X"],
            ["X",  "X",  "X",  "X",  "X",  null, "X",  "X",  "X",  "X",  "X"],
            ["X",  "X",  "X",  "X",  null, null, null, "X",  "X",  "X",  "X"],
            ["X",  "X",  "X",  null, null, "X",  null, null, "X",  "X",  "X"]
        ]
    },

    rammstein: {
        nome: "Rammstein (17×17)",
        grade: [
            ["X",  "X",  "X",  "X",  null, null, null, null, "X",  null, null, null, null, "X",  "X",  "X",  "X"],
            ["X",  "X",  "X",  "X",  null, "X",  "X",  "X",  "X",  "X",  "X",  "X",  null, "X",  "X",  "X",  "X"],
            ["X",  "X",  "X",  "X",  null, "X",  "X",  "X",  "X",  "X",  "X",  "X",  null, "X",  "X",  "X",  "X"],
            ["X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X"],
            [null, null, null, null, null, null, null, null, null, "X",  "X",  "X",  null, null, null, null, null],
            [null, "X",  "X",  "X",  "X",  "X",  "X",  "X",  null, "X",  "X",  "X",  "X",  "X",  "X",  "X",  null],
            [null, "X",  "X",  "X",  "X",  "X",  "X",  "X",  null, "X",  "X",  "X",  "X",  "X",  "X",  "X",  null],
            [null, "X",  "X",  "X",  "X",  "X",  "X",  "X",  null, "X",  "X",  "X",  "X",  "X",  "X",  "X",  null],
            ["X",  "X",  "X",  "X",  null, "X",  "X",  "X",  null, null, "X",  "X",  "X",  "X",  "X",  "X",  "X"],
            [null, "X",  "X",  "X",  null, null, "X",  "X",  "X",  null, "X",  "X",  "X",  "X",  "X",  "X",  null],
            [null, "X",  "X",  "X",  null, null, null, "X",  "X",  null, null, "X",  "X",  "X",  "X",  "X",  null],
            [null, "X",  "X",  "X",  null, "X",  null, null, "X",  "X",  null, "X",  "X",  "X",  "X",  "X",  null],
            [null, null, null, null, null, "X",  "X",  null, null, null, null, "X",  null, null, null, null, null],
            ["X",  "X",  "X",  "X",  null, "X",  "X",  "X",  "X",  "X",  "X",  "X",  null, "X",  "X",  "X",  "X"],
            ["X",  "X",  "X",  "X",  null, "X",  "X",  "X",  "X",  "X",  "X",  "X",  null, "X",  "X",  "X",  "X"],
            ["X",  "X",  "X",  "X",  null, "X",  "X",  "X",  "X",  "X",  "X",  "X",  null, "X",  "X",  "X",  "X"],
            ["X",  "X",  "X",  "X",  null, null, null, null, "X",  null, null, null, null, "X",  "X",  "X",  "X"],
        ]
    },

    flor: {
        nome: "Flor (14×9)",
        grade: [
            ["X",  "X",  "X",  "X",  null, null, null, "X",  "X"],
            ["X",  "X",  "X",  null, null, "X",  null, null, "X"],
            ["X",  "X",  "X",  null, "X",  "X",  "X",  null, "X"],
            ["X",  "X",  "X",  null, null, "X",  null, null, "X"],
            ["X",  "X",  "X",  "X",  null, null, null, "X",  "X"],
            [null, null, "X",  "X",  "X",  null, "X",  "X",  "X"],
            [null, "X",  null, "X",  null, null, "X",  "X",  "X"],
            ["X",  null, null, "X",  null, "X",  null, null, "X"],
            ["X",  "X",  "X",  null, null, "X",  null, "X",  null],
            ["X",  "X",  "X",  null, "X",  "X",  "X",  null, null],
            ["X",  "X",  "X",  null, "X",  "X",  "X",  "X",  "X"],
            ["X",  "X",  null, null, "X",  "X",  "X",  "X",  "X"],
            ["X",  "X",  ,     null, "X",  "X",  "X",  "X",  "X", "X"],
            ["X",  "X",  null, "X",  "X",  "X",  "X",  "X",  "X"]
        ]
    },

    sifrao: {
        nome: "Cifrão (9×11)",
        grade: [
            ["X",  "X",  "X",  "X",  null, "X",  "X",  "X",  "X"],
            ["X",  "X",  null, null, null, null, null, "X",  "X"],
            ["X",  "X",  null, "X",  null, "X",  "X",  "X",  "X"],
            ["X",  "X",  null, "X",  null, "X",  "X",  "X",  "X"],
            ["X",  "X",  null, null, null, null, null, "X",  "X"],
            ["X",  "X",  "X",  "X",  null, "X",  null, "X",  "X"],
            ["X",  "X",  "X",  "X",  null, "X",  null, "X",  "X"],
            ["X",  "X",  null, null, null, null, null, "X",  "X"],
            ["X",  "X",  "X",  "X",  null, "X",  "X",  "X",  "X"]
        ]
    },

    floco_neve: {
        nome: "Floco de Neve (15×15)",
        grade: [
            ["X",  "X",  "X",  "X",  "X",  "X",  "X",  null, "X",  "X",  "X",  "X",  "X",  "X",  "X",],
            ["X",  "X",  "X",  null, "X",  "X",  null, null, null, "X",  "X",  null, "X",  "X",  "X"],
            ["X",  "X",  "X",  null, "X",  "X",  null, "X",  null, "X",  "X",  null, "X",  "X",  "X"],
            ["X",  null, null, null, null, null, "X",  null, "X",  null, null, null, null, null, "X"],
            ["X",  "X",  "X",  null, "X",  "X",  "X",  null, "X",  "X",  "X",  null, "X",  "X",  "X"],
            ["X",  "X",  "X",  null, null, null, "X",  null, "X",  null, null, null, "X",  "X",  "X"],
            ["X",  null, null, "X",  "X",  null, null, null, null, null, "X",  "X",  null, null, "X"],
            [null, null, "X",  null, null, "X",  null, "X",  null, "X",  null, null, "X",  null, null],
            ["X",  null, null, "X",  "X",  null, null, null, null, null, "X",  "X",  null, null, "X"],
            ["X",  "X",  "X",  null, null, null, "X",  null, "X",  null, null, null, "X",  "X",  "X"],
            ["X",  "X",  "X",  null, "X",  "X",  "X",  null, "X",  "X",  "X",  null, "X",  "X",  "X"],
            ["X",  null, null, null, null, null, "X",  null, "X",  null, null, null, null, null, "X"],
            ["X",  "X",  "X",  null, "X",  "X",  null, "X",  null, "X",  "X",  null, "X",  "X",  "X"],
            ["X",  "X",  "X",  null, "X",  "X",  null, null, null, "X",  "X",  null, "X",  "X",  "X"],
            ["X",  "X",  "X",  "X",  "X",  "X",  "X",  null, "X",  "X",  "X",  "X",  "X",  "X",  "X"]
        ]
    },

    rosto: {
        nome: "Rosto (11×11)",
        grade: [
            ["X",  "X",  "X",  null, null, null, null, null, "X",  "X",  "X"],
            ["X",  "X",  null, null, null, null, null, null, null, "X",  "X"],
            ["X",  null, null, null, null, null, null, null, null, null, "X"],
            [null, null, null, "X",  null, null, null, "X",  null, null, null],
            [null, null, null, "X",  null, null, null, "X",  null, null, null],
            [null, null, null, null, null, null, null, null, null, null, null],
            [null, null, null, null, null, null, null, null, null, null, null],
            [null, null, null, null, null, null, null, null, null, null, null],
            ["X",  null, null, null, "X",  "X",  "X",  null, null, null, "X"],
            ["X",  "X",  null, null, null, null, null, null, null, "X",  "X"],
            ["X",  "X",  null, null, null, null, null, null, null, "X",  "X"],
            ["X",  "X",  "X",  null, null, null, null, null, "X",  "X",  "X"]
        ]
    },

    humano: {
        nome: "Humano (20×9)",
        grade: [
            ["X",  "X",  "X",  null, null, null, "X",  "X",  "X"],
            ["X",  "X",  null, null, null, null, null, "X",  "X"],
            ["X",  "X",  null, null, null, null, null, "X",  "X"],
            ["X",  "X",  null, null, null, null, null, "X",  "X"],
            ["X",  "X",  "X",  null, null, null, "X",  "X",  "X"],
            ["X",  null, null, null, null, null, null, null, "X"],
            [null, null, null, null, null, null, null, null, null],
            [null, null, null, null, null, null, null, null, null],
            [null, null, null, null, null, null, null, null, null],
            [null, null, null, null, null, null, null, null, null],
            [null, null, null, null, null, null, null, null, null],
            [null, null, null, null, null, null, null, null, null],
            [null, null, null, null, null, null, null, null, null],
            ["X",  "X",  null, null, null, null, null, "X",  "X"],
            ["X",  "X",  null, null, "X",  null, null, "X",  "X"],
            ["X",  "X",  null, null, "X",  null, null, "X",  "X"],
            ["X",  "X",  null, null, "X",  null, null, "X",  "X"],
            ["X",  "X",  null, null, "X",  null, null, "X",  "X"],
            ["X",  "X",  null, null, "X",  null, null, "X",  "X"],
            ["X",  "X",  null, null, "X",  null, null, "X",  "X"]
        ]
    },

    aviao: {
        nome: "Avião (20×15)",
        grade: [
            ["X",  "X",  "X",  "X",  "X",  "X",  "X",  null, "X",  "X",  "X",  "X",  "X",  "X",  "X"],
            ["X",  "X",  "X",  "X",  "X",  "X",  null, null, null, "X",  "X",  "X",  "X",  "X",  "X"],
            ["X",  "X",  "X",  "X",  "X",  "X",  null, null, null, "X",  "X",  "X",  "X",  "X",  "X"],
            ["X",  "X",  "X",  "X",  "X",  "X",  null, null, null, "X",  "X",  "X",  "X",  "X",  "X"],
            ["X",  "X",  "X",  "X",  "X",  "X",  null, null, null, "X",  "X",  "X",  "X",  "X",  "X"],
            ["X",  "X",  "X",  "X",  "X",  "X",  null, null, null, "X",  "X",  "X",  "X",  "X",  "X"],
            ["X",  "X",  "X",  "X",  "X",  null, null, null, null, null, "X",  "X",  "X",  "X",  "X"],
            ["X",  "X",  "X",  "X",  null, null, null, null, null, null, null, "X",  "X",  "X",  "X"],
            ["X",  "X",  "X",  null, null, null, null, null, null, null, null, null, "X",  "X",  "X"],
            ["X",  "X",  null, null, null, null, null, null, null, null, null, null, null, "X",  "X"],
            ["X",  null, null, null, null, null, null, null, null, null, null, null, null, null, "X"],
            [null, null, null, null, "X",  "X",  null, null, null, "X",  "X",  null, null, null, null],
            [null, null, "X",  "X",  "X",  "X",  null, null, null, "X",  "X",  "X",  "X",  null, null],
            ["X",  "X",  "X",  "X",  "X",  "X",  null, null, null, "X",  "X",  "X",  "X",  "X",  "X"],
            ["X",  "X",  "X",  "X",  "X",  "X",  null, null, null, "X",  "X",  "X",  "X",  "X",  "X"],
            ["X",  "X",  "X",  "X",  "X",  "X",  null, null, null, "X",  "X",  "X",  "X",  "X",  "X"],
            ["X",  "X",  "X",  "X",  "X",  "X",  null, null, null, "X",  "X",  "X",  "X",  "X",  "X"],
            ["X",  "X",  "X",  "X",  "X",  "X",  null, null, null, "X",  "X",  "X",  "X",  "X",  "X"],
            ["X",  "X",  "X",  "X",  "X",  "X",  null, null, null, "X",  "X",  "X",  "X",  "X",  "X"],
            ["X",  "X",  "X",  "X",  "X",  null, null, "X",  null, null, "X",  "X",  "X",  "X",  "X"],
        ]
    },

    judas_priest: {
        nome: "Judas Priest (11×7)",
        grade: [
            [null, "X",  "X",  null, "X",  "X",  null],
            [null, "X",  "X",  null, "X",  "X",  null],
            [null, null, null, null, null, null, null],
            ["X",  null, "X",  null, "X",  null, "X"],
            ["X",  "X",  null, null, null, "X",  "X"],
            ["X",  "X",  "X",  null, "X",  "X",  "X"],
            ["X",  "X",  "X",  null, "X",  "X",  "X"],
            ["X",  "X",  "X",  null, "X",  "X",  "X"],
            ["X",  "X",  "X",  null, "X",  "X",  "X"],
            ["X",  "X",  "X",  null, "X",  "X",  "X"],
            ["X",  "X",  "X",  null, "X",  "X",  "X"]
        ]
    },

    piramide: {
        nome: "Pirâmide (15×15)",
        grade: [
            ["X",  "X",  "X",  "X",  "X",  "X",  "X",  null, "X",  "X",  "X",  "X",  "X",  "X",  "X"],
            ["X",  "X",  "X",  "X",  "X",  "X",  null, null, null, "X",  "X",  "X",  "X",  "X",  "X"],
            ["X",  "X",  "X",  "X",  "X",  null, null, null, null, null, "X",  "X",  "X",  "X",  "X"],
            ["X",  "X",  "X",  "X",  null, null, null, null, null, null, null, "X",  "X",  "X",  "X"],
            ["X",  "X",  "X",  null, null, null, null, null, null, null, null, null, "X",  "X",  "X"],
            ["X",  "X",  null, null, null, null, null, null, null, null, null, null, null, "X",  "X"],
            ["X",  null, null, null, null, null, null, null, null, null, null, null, null, null, "X"],
            [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null]
        ]
    },

    quadrado_ao_quadrado: {
        nome: "Quadrado ao Quadrado (20x20)",
        grade: [
            [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null],
            [null, "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  null, "X",  null, "X",  null, "X",  null, "X",  null, "X",  null],
            [null, "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  null, null, null, null, null, null, null, null, null, null, null],
            [null, "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  null, "X",  "X",  "X",  "X",  "X",  "X",  null, "X",  "X",  null],
            [null, "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  null, "X",  "X",  "X",  "X",  "X",  "X",  null, "X",  "X",  null],
            [null, "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  null, "X",  "X",  "X",  "X",  "X",  "X",  null, null, null, null],
            [null, "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  null, "X",  "X",  "X",  "X",  "X",  "X",  null, "X",  "X",  null],
            [null, "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  null, "X",  "X",  "X",  "X",  "X",  "X",  null, "X",  "X",  null],
            [null, "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  null, "X",  "X",  "X",  "X",  "X",  "X",  null, null, null, null],
            [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, "X",  null],
            [null, "X",  "X",  "X",  null, "X",  null, "X",  null, "X",  null, "X",  "X",  "X",  "X",  null, "X",  null, null, null],
            [null, "X",  "X",  "X",  null, null, null, null, null, null, null, "X",  "X",  "X",  "X",  null, null, null, "X",  null],
            [null, "X",  "X",  "X",  null, "X",  "X",  null, "X",  "X",  null, "X",  "X",  "X",  "X",  null, "X",  null, null, null],
            [null, null, null, null, null, "X",  "X",  null, "X",  "X",  null, "X",  "X",  "X",  "X",  null, null, null, "X",  null],
            [null, "X",  null, "X",  null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null],
            [null, null, null, null, null, "X",  "X",  "X",  "X",  null, "X",  "X",  "X",  "X",  null, "X",  "X",  "X",  "X",  null],
            [null, "X",  "X",  "X",  null, "X",  "X",  "X",  "X",  null, "X",  "X",  "X",  "X",  null, "X",  "X",  "X",  "X",  null],
            [null, "X",  "X",  "X",  null, "X",  "X",  "X",  "X",  null, "X",  "X",  "X",  "X",  null, "X",  "X",  "X",  "X",  null],
            [null, "X",  "X",  "X",  null, "X",  "X",  "X",  "X",  null, "X",  "X",  "X",  "X",  null, "X",  "X",  "X",  "X",  null],
            [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null]
        ]
    },

    navalha: {
        nome: "Navalha (24×12)",
        grade: [
            ["X",  null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, "X"],
            ["X",  "X",  null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, "X",  "X"],
            [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null],
            [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null],
            [null, null, "X",  null, "X",  "X",  null, "X",  null, null, "X",  "X",  "X",  "X",  null, null, "X",  null, "X",  "X",  null, "X",  null, null],
            [null, null, "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  null, null],
            [null, null, "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  null, null],
            [null, null, "X",  null, "X",  "X",  null, "X",  null, null, "X",  "X",  "X",  "X",  null, null, "X",  null, "X",  "X",  null, "X",  null, null],
            [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null],
            [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null],
            ["X",  "X",  null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, "X",  "X"],
            ["X",  null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, "X"]
        ]
    },

    dinossauro: {
        nome: "Dinossauro (20x21)",
        grade: [
            ["X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  null, null, null, null, null, null, null, null, null, "X"],
            ["X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  null, null, "X",  null, null, null, null, null, null, null, null],
            ["X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  null, null, null, null, null, null, null, null, null, null, null],
            ["X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  null, null, null, null, null, null, null, null, null, null, null],
            ["X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  null, null, null, null, null, null, null, null, null, null, null],
            ["X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  null, null, null, null, null, null, null, null, null, null, null],
            ["X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  null, null, null, null, null, null, "X",  "X",  "X",  "X",  "X"],
            [null, "X",  "X",  "X",  "X",  "X",  "X",  "X",  null, null, null, null, null, null, null, null, null, null, "X",  "X"]
            [null, "X",  "X",  "X",  "X",  "X",  "X",  null, null, null, null, null, null, null, "X",  "X",  "X",  "X",  "X",  "X"],
            [null, null, "X",  "X",  "X",  "X",  null, null, null, null, null, null, null, null, "X",  "X",  "X",  "X",  "X",  "X"],
            [null, null, null, "X",  "X",  null, null, null, null, null, null, null, null, null, null, null, "X",  "X",  "X",  "X"],
            [null, null, null, null, null, null, null, null, null, null, null, null, null, null, "X",  null, "X",  "X",  "X",  "X"],
            [null, null, null, null, null, null, null, null, null, null, null, null, null, null, "X",  "X",  "X",  "X",  "X",  "X"],
            ["X",  null, null, null, null, null, null, null, null, null, null, null, null, null, "X",  "X",  "X",  "X",  "X",  "X"],
            ["X",  "X",  null, null, null, null, null, null, null, null, null, null, null, "X",  "X",  "X",  "X",  "X",  "X",  "X"],
            ["X",  "X",  "X",  null, null, null, null, null, null, null, null, null, "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X"],
            ["X",  "X",  "X",  "X",  null, null, null, null, null, null, null, "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X"],
            ["X",  "X",  "X",  "X",  "X",  null, null, null, "X",  null, null, "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X"],
            ["X",  "X",  "X",  "X",  "X",  null, null, "X",  "X",  "X",  null, "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X"],
            ["X",  "X",  "X",  "X",  "X",  null, "X",  "X",  "X",  "X",  null, "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X"],
            ["X",  "X",  "X",  "X",  "X",  null, null, "X",  "X",  "X",  null, null, "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X"]
        ]
    },

    three_of_a_perfect_pair: {
        nome: "Three Of A Perfect Pair (7x11)",
        grade: [
            [null, "X",  "X",  "X",  "X",  "X",  null],
            [null, "X",  "X",  "X",  "X",  "X",  null],
            ["X",  null, null, "X",  null, null, "X"],
            ["X",  "X",  null, null, null, "X",  "X"],
            ["X",  null, null, "X",  null, null, "X"],
            ["X",  null, "X",  "X",  "X",  null, "X"],
            ["X",  null, "X",  "X",  "X",  null, "X"],
            ["X",  null, "X",  "X",  "X",  null, "X"],
            ["X",  null, "X",  "X",  "X",  null, "X"],
            ["X",  null, "X",  "X",  "X",  null, "X"],
            ["X",  null, "X",  "X",  "X",  null, "X"]
        ]
    },

    mundo: {
        nome: "Mundo (15x15)",
        grade: [
            ["X",  "X",  "X",  "X",  null, null, null, null, null, null, null, "X",  "X",  "X",  "X"],
            ["X",  "X",  null, null, null, "X",  "X",  "X",  "X",  "X",  null, null, null, "X",  "X"],
            ["X",  null, null, null, null, "X",  "X",  "X",  "X",  "X",  "X",  null, null, null, "X"],
            ["X",  null, null, null, null, null, "X",  "X",  "X",  null, null, null, null, null, "X"],
            [null, null, null, null, null, null, "X",  "X",  "X",  null, "X",  null, null, null, null],
            [null, "X",  null, null, null, "X",  "X",  "X",  "X",  "X",  "X",  "X",  "X",  null, null],
            [null, "X",  "X",  null, "X",  "X",  "X",  "X",  "X",  "X",  null, null, null, null, null],
            [null, "X",  "X",  null, null, "X",  "X",  "X",  "X",  null, null, null, null, null, null],
            [null, "X",  "X",  "X",  null, null, null, "X",  "X",  null, null, null, null, null, null],
            [null, "X",  "X",  "X",  null, null, null, null, "X",  "X",  null, null, null, null, null],
            [null, null, "X",  "X",  "X",  null, null, null, "X",  "X",  "X",  null, null, null, null],
            ["X",  null, "X",  "X",  "X",  "X",  null, "X",  "X",  "X",  "X",  null, null, null, "X"],
            ["X",  null, null, "X",  "X",  "X",  null, "X",  "X",  "X",  "X",  "X",  null, null, "X"],
            ["X",  "X",  null, null, null, "X",  "X",  "X",  "X",  "X",  null, null, null, "X",  "X"],
            ["X",  "X",  "X",  "X",  null, null, null, null, null, null, null, "X",  "X",  "X",  "X"]
        ]
    }
};

    const tabuleiroEl = document.getElementById("tabuleiro");
    const viewportTabuleiro = document.getElementById("viewport-tabuleiro");
    const controlesTabuleiro = document.getElementById("controles-tabuleiro");
    const controlesFoco = document.getElementById("controles-foco");
    const jogoEl = document.getElementById("jogo");
    const gavetaTabuleiros = document.getElementById("gaveta-tabuleiros");
    const backdropGaveta = document.getElementById("backdrop-gaveta");
    const toggleGavetaBtn = document.getElementById("toggle-gaveta-btn");
    const fecharGavetaBtn = document.getElementById("fechar-gaveta-btn");
    const listaMiniaturasEl = document.getElementById("lista-miniaturas-tabuleiros");
    const labelTabuleiroAtual = document.getElementById("label-tabuleiro-atual");
    const setaSentido = document.getElementById("seta-sentido");
    const darkModeBtn = document.getElementById("dark-mode-btn");
    const modalVitoria = document.getElementById("modal-vitoria");
    const textoVitoria = document.getElementById("texto-vitoria");
    const btnJogarNovamente = document.getElementById("btn-jogar-novamente");
    const btnTabuleiroAleatorio = document.getElementById("sorteia-tabuleiro-btn");
    const indicadorDigitos = document.getElementById("indicador-digitos");
    const zoomInBtn = document.getElementById("zoom-in-btn");
    const zoomOutBtn = document.getElementById("zoom-out-btn");
    const zoomResetBtn = document.getElementById("zoom-reset-btn");

    let tabuleiroAtual = "classico";
    let tabuleiroOriginal = [];
    let tabuleiroJogo = [];
    let numeros = {};
    let listaCamposDireita = [];
    let listaCamposBaixo = [];
    let ultimoCampoFocado = null;

    let zoomTabuleiro = 1;
    let distanciaPinchInicial = null;
    let zoomPinchInicial = 1;

    const tecladoMobile = document.getElementById("teclado-mobile");
    const painelNumeros = document.getElementById("painel-numeros");
    const verTodosBtn = document.getElementById("ver-todos-btn");

    function abrirGaveta() {
        if (!gavetaTabuleiros) return;
        gavetaTabuleiros.classList.remove("fechada");
        gavetaTabuleiros.setAttribute("aria-hidden", "false");
        if (backdropGaveta) backdropGaveta.classList.remove("oculto");
        if (toggleGavetaBtn) toggleGavetaBtn.setAttribute("aria-expanded", "true");
    }

    function fecharGaveta() {
        if (!gavetaTabuleiros) return;
        gavetaTabuleiros.classList.add("fechada");
        gavetaTabuleiros.setAttribute("aria-hidden", "true");
        if (backdropGaveta) backdropGaveta.classList.add("oculto");
        if (toggleGavetaBtn) toggleGavetaBtn.setAttribute("aria-expanded", "false");
    }

    function contarCamposAbertos(grade) {
        return grade.reduce(
            (acc, linha) => acc + linha.filter(casa => casa !== "X").length,
            0
        );
    }

    function criarMiniaturaGrade(grade) {
        const linhas = grade.length;
        const colunas = grade[0].length;
        const tamanho = 84;

        const canvas = document.createElement("canvas");
        canvas.className = "miniatura-canvas";
        canvas.width = tamanho;
        canvas.height = tamanho;

        const ctx = canvas.getContext("2d");
        if (!ctx) return canvas;

        const escuro = document.body.classList.contains("dark-mode");
        const corSilhueta = escuro ? "#60a5fa" : "#2563eb";

        const escala = Math.min(tamanho / colunas, tamanho / linhas);
        const larguraTotal = colunas * escala;
        const alturaTotal = linhas * escala;
        const offsetX = (tamanho - larguraTotal) / 2;
        const offsetY = (tamanho - alturaTotal) / 2;

        ctx.clearRect(0, 0, tamanho, tamanho);
        ctx.fillStyle = corSilhueta;

        for (let i = 0; i < linhas; i++) {
            for (let j = 0; j < colunas; j++) {
                if (grade[i][j] !== "X") {
                    const x = Math.floor(offsetX + j * escala);
                    const y = Math.floor(offsetY + i * escala);
                    const w = Math.ceil(offsetX + (j + 1) * escala) - x;
                    const h = Math.ceil(offsetY + (i + 1) * escala) - y;
                    ctx.fillRect(x, y, w, h);
                }
            }
        }

        return canvas;
    }

    function atualizarSelecaoVisualGaveta() {
        const modelo = TABULEIROS[tabuleiroAtual] || TABULEIROS.classico;
        if (labelTabuleiroAtual) {
            labelTabuleiroAtual.textContent = modelo.nome;
        }

        if (!listaMiniaturasEl) return;
        listaMiniaturasEl.querySelectorAll(".card-tabuleiro").forEach((card) => {
            const ativa = card.dataset.chave === tabuleiroAtual;
            card.classList.toggle("ativo", ativa);
            card.setAttribute("aria-selected", String(ativa));
        });
    }

    function renderizarGavetaMiniaturas() {
        if (!listaMiniaturasEl) return;
        listaMiniaturasEl.innerHTML = "";

        Object.entries(TABULEIROS).forEach(([chave, modelo]) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "card-tabuleiro";
            btn.dataset.chave = chave;
            btn.setAttribute("role", "option");
            btn.setAttribute("aria-selected", String(chave === tabuleiroAtual));

            const mini = criarMiniaturaGrade(modelo.grade);
            const titulo = document.createElement("span");
            titulo.className = "miniatura-titulo";
            titulo.textContent = modelo.nome;

            const meta = document.createElement("span");
            meta.className = "miniatura-meta";
            meta.textContent = `${contarCamposAbertos(modelo.grade)} campos`;

            btn.appendChild(mini);
            btn.appendChild(titulo);
            btn.appendChild(meta);

            btn.addEventListener("click", () => {
                iniciarJogo(chave);
                fecharGaveta();
            });

            listaMiniaturasEl.appendChild(btn);
        });

        atualizarSelecaoVisualGaveta();
    }

    if (toggleGavetaBtn) {
        toggleGavetaBtn.addEventListener("click", () => {
            const estaFechada = gavetaTabuleiros && gavetaTabuleiros.classList.contains("fechada");
            if (estaFechada) {
                abrirGaveta();
            } else {
                fecharGaveta();
            }
        });
    }

    if (fecharGavetaBtn) {
        fecharGavetaBtn.addEventListener("click", fecharGaveta);
    }

    if (backdropGaveta) {
        backdropGaveta.addEventListener("click", fecharGaveta);
    }

    function centralizarElementosNoTabuleiro(elementos) {
        if (!viewportTabuleiro || !Array.isArray(elementos) || elementos.length === 0) return;
        if (window.innerWidth > 768) return;

        let primeiro = elementos[0];
        let ultimo = elementos[elementos.length - 1];
        const vRect = viewportTabuleiro.getBoundingClientRect();
        let r1 = primeiro.getBoundingClientRect();
        let r2 = ultimo.getBoundingClientRect();

        const naoCabe = r2.right - r1.left > vRect.width || r2.bottom - r1.top > vRect.height;
        if (naoCabe && elementos.includes(ultimoCampoFocado)) {
            r1 = r2 = ultimoCampoFocado.getBoundingClientRect();
        }

        const centroAlvoX = ((r1.left + r2.right) / 2) - vRect.left + viewportTabuleiro.scrollLeft;
        const centroAlvoY = ((r1.top + r2.bottom) / 2) - vRect.top + viewportTabuleiro.scrollTop;

        viewportTabuleiro.scrollTo({
            left: Math.max(0, centroAlvoX - viewportTabuleiro.clientWidth / 2),
            top: Math.max(0, centroAlvoY - viewportTabuleiro.clientHeight / 2),
            behavior: "smooth"
        });
    }

    function aplicarZoomTabuleiro(novoZoom, ancorarCampo = ultimoCampoFocado) {
        if (!tabuleiroEl) return;
        zoomTabuleiro = Math.max(ehMobile() ? 0.4 : 0.55, Math.min(2.2, Number(novoZoom.toFixed(2))));
        tabuleiroEl.style.setProperty("--zoom", String(zoomTabuleiro));
        if (zoomResetBtn) {
            zoomResetBtn.textContent = `${Math.round(zoomTabuleiro * 100)}%`;
        }
        if (ancorarCampo) {
            requestAnimationFrame(() => centralizarElementosNoTabuleiro([ancorarCampo]));
        }
    }

    if (zoomInBtn) {
        zoomInBtn.addEventListener("click", () => aplicarZoomTabuleiro(zoomTabuleiro + 0.2));
    }

    if (zoomOutBtn) {
        zoomOutBtn.addEventListener("click", () => aplicarZoomTabuleiro(zoomTabuleiro - 0.2));
    }

    if (zoomResetBtn) {
        zoomResetBtn.addEventListener("click", () => {
            if (ehMobile()) {
                ajustarZoom(true);
            } else {
                ajustarZoom();
            }
        });
    }

    if (viewportTabuleiro) {
        viewportTabuleiro.addEventListener("touchstart", (event) => {
            if (event.touches.length === 2) {
                const dx = event.touches[0].clientX - event.touches[1].clientX;
                const dy = event.touches[0].clientY - event.touches[1].clientY;
                distanciaPinchInicial = Math.hypot(dx, dy);
                zoomPinchInicial = zoomTabuleiro;
            }
        }, { passive: true });

        viewportTabuleiro.addEventListener("touchmove", (event) => {
            if (event.touches.length === 2 && distanciaPinchInicial) {
                event.preventDefault();
                const dx = event.touches[0].clientX - event.touches[1].clientX;
                const dy = event.touches[0].clientY - event.touches[1].clientY;
                const distAtual = Math.hypot(dx, dy);
                aplicarZoomTabuleiro(zoomPinchInicial * (distAtual / distanciaPinchInicial), ultimoCampoFocado);
            }
        }, { passive: false });

        viewportTabuleiro.addEventListener("touchend", () => {
            distanciaPinchInicial = null;
        });
    }

    function ehMobile() {
        return window.innerWidth <= 768;
    }

    // Calcula o zoom que faz o tabuleiro caber na área disponível.
    // Sem "inteiro", o celular mantém um tamanho mínimo de casa que ainda dá para tocar.
    function ajustarZoom(inteiro = false) {
        if (!viewportTabuleiro || !tabuleiroOriginal.length) return;

        const linhas = tabuleiroOriginal.length;
        const colunas = tabuleiroOriginal[0].length;
        const largura = viewportTabuleiro.clientWidth;
        const altura = viewportTabuleiro.clientHeight;
        const mobile = ehMobile();

        // No desktop o padding do tabuleiro acompanha o zoom; no celular é fixo
        const zoomLargura = mobile ? (largura - 20) / (colunas * 41 - 3) : largura / (colunas * 41 + 21);
        const zoomAltura = mobile ? (altura - 60) / (linhas * 41 - 3) : altura / (linhas * 41 + 21);
        const cabe = Math.floor(Math.min(zoomLargura, zoomAltura) * 100) / 100;

        const minimo = mobile ? (inteiro ? 0.4 : 0.62) : 0.55;
        aplicarZoomTabuleiro(Math.min(mobile ? 1.2 : 1.45, Math.max(minimo, cabe)));
    }

    function sincronizarBarraMobile() {
        if (!tecladoMobile || !painelNumeros || !setaSentido || !indicadorDigitos || !controlesFoco) {
            return;
        }

        const mobile = ehMobile();

        if (mobile && setaSentido.parentElement !== tecladoMobile) {
            tecladoMobile.append(setaSentido);
            painelNumeros.prepend(indicadorDigitos);
        } else if (!mobile && setaSentido.parentElement !== controlesFoco) {
            controlesFoco.append(setaSentido, indicadorDigitos);
            alternarListaCompleta(false);
        }

        // No celular o teclado do jogo substitui o teclado do sistema
        document.querySelectorAll(".campo").forEach((campo) => {
            campo.inputMode = mobile ? "none" : "numeric";
        });
    }

    function alternarListaCompleta(abrir) {
        if (!painelNumeros || !verTodosBtn) return;
        painelNumeros.classList.toggle("expandido", abrir);
        verTodosBtn.setAttribute("aria-expanded", String(abrir));
        verTodosBtn.textContent = abrir ? "Fechar" : "Todos";
    }

    // Marca o grupo de números com o tamanho da sequência selecionada
    function marcarGrupoAtivo(comprimento) {
        const lista = document.getElementById("numeros");
        if (!lista) return;
        lista.querySelectorAll("[data-comp]").forEach((el) => {
            const ativo = Number(el.dataset.comp) === comprimento;
            if (ativo && el.tagName === "UL" && !el.classList.contains("comp-ativo")) {
                el.scrollLeft = 0;
            }
            const mudou = ativo && !el.classList.contains("comp-ativo");
            el.classList.toggle("comp-ativo", ativo);

            if (mudou && el.tagName === "H3" && !ehMobile() && painelNumeros) {
                const topo = el.getBoundingClientRect().top - painelNumeros.getBoundingClientRect().top;
                painelNumeros.scrollBy({ top: topo - 60, behavior: "smooth" });
            }
        });
    }

    let larguraAnterior = window.innerWidth;

    window.addEventListener("resize", () => {
        sincronizarBarraMobile();
        // A barra do navegador muda só a altura; reajusta apenas se a largura mudar
        if (!ehMobile() || window.innerWidth !== larguraAnterior) {
            larguraAnterior = window.innerWidth;
            ajustarZoom();
        }
    });

    if (verTodosBtn) {
        verTodosBtn.addEventListener("click", () => {
            alternarListaCompleta(!painelNumeros.classList.contains("expandido"));
        });
    }

    if (tecladoMobile) {
        // Impede que o toque no teclado tire o foco da casa selecionada
        tecladoMobile.addEventListener("pointerdown", (event) => event.preventDefault());
        tecladoMobile.addEventListener("mousedown", (event) => event.preventDefault());

        tecladoMobile.addEventListener("click", (event) => {
            const botao = event.target.closest("button");
            const campo = ultimoCampoFocado;
            if (!botao || !campo) return;

            if (botao.dataset.digito !== undefined) {
                if (campo.disabled) return;
                campo.value = botao.dataset.digito;
                campo.dispatchEvent(new Event("input"));
            } else if (botao.id === "apagar-btn") {
                if (!campo.disabled && campo.value !== "") {
                    campo.value = "";
                    campo.dispatchEvent(new Event("input"));
                    campo.focus();
                } else {
                    campo.dispatchEvent(new KeyboardEvent("keydown", { key: "Backspace", cancelable: true }));
                }
            }
        });
    }

    function clonarGrade(grade) {
        return grade.map(linha => [...linha]);
    }

    function embaralharDigitos() {
        const digitos = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
        for (let i = digitos.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [digitos[i], digitos[j]] = [digitos[j], digitos[i]];
        }
        return digitos;
    }

    function extrairSegmentosGrade(grade) {
        const totalLinhas = grade.length;
        const totalColunas = grade[0].length;
        const segmentos = [];

        for (let i = 0; i < totalLinhas; i++) {
            let coords = [];
            let indices = [];
            for (let j = 0; j < totalColunas; j++) {
                if (grade[i][j] !== "X") {
                    coords.push([i, j]);
                    indices.push(j);
                } else {
                    if (coords.length > 1) {
                        segmentos.push({ sent: "linha", eixo: i, index: [...indices], coords: [...coords] });
                    }
                    coords = [];
                    indices = [];
                }
            }
            if (coords.length > 1) {
                segmentos.push({ sent: "linha", eixo: i, index: [...indices], coords: [...coords] });
            }
        }

        for (let coluna = 0; coluna < totalColunas; coluna++) {
            let coords = [];
            let indices = [];
            for (let linha = 0; linha < totalLinhas; linha++) {
                if (grade[linha][coluna] !== "X") {
                    coords.push([linha, coluna]);
                    indices.push(linha);
                } else {
                    if (coords.length > 1) {
                        segmentos.push({ sent: "coluna", eixo: coluna, index: [...indices], coords: [...coords] });
                    }
                    coords = [];
                    indices = [];
                }
            }
            if (coords.length > 1) {
                segmentos.push({ sent: "coluna", eixo: coluna, index: [...indices], coords: [...coords] });
            }
        }

        return segmentos;
    }

    function gerarDigitosSemRepeticao(grade) {
        const totalLinhas = grade.length;
        const totalColunas = grade[0].length;
        const celulasLivres = [];
        const gradeGerada = clonarGrade(grade);

        for (let i = 0; i < totalLinhas; i++) {
            for (let j = 0; j < totalColunas; j++) {
                if (grade[i][j] !== "X") {
                    celulasLivres.push([i, j]);
                }
            }
        }

        const segmentos = extrairSegmentosGrade(grade);
        const segmentosPorCelula = new Map();

        segmentos.forEach((seg, idxSeg) => {
            seg.coords.forEach(([l, c]) => {
                const chave = `${l}-${c}`;
                if (!segmentosPorCelula.has(chave)) {
                    segmentosPorCelula.set(chave, []);
                }
                segmentosPorCelula.get(chave).push(idxSeg);
            });
        });

        let iteracoes = 0;
        const maxIteracoes = 40000;

        function resolver(pos, usadosSet) {
            if (iteracoes++ > maxIteracoes) return false;
            if (pos === celulasLivres.length) return true;

            const [lin, col] = celulasLivres[pos];
            const candidatos = embaralharDigitos();

            for (const dig of candidatos) {
                gradeGerada[lin][col] = dig;

                const indicesSegs = segmentosPorCelula.get(`${lin}-${col}`) || [];
                let conflito = false;
                const novosValores = [];

                for (const idxSeg of indicesSegs) {
                    const seg = segmentos[idxSeg];
                    let completo = true;
                    let str = "";

                    for (const [l, c] of seg.coords) {
                        const v = gradeGerada[l][c];
                        if (v === null || v === undefined) {
                            completo = false;
                            break;
                        }
                        str += String(v);
                    }

                    if (completo) {
                        if (usadosSet.has(str) || novosValores.includes(str)) {
                            conflito = true;
                            break;
                        }
                        novosValores.push(str);
                    }
                }

                if (!conflito) {
                    novosValores.forEach(v => usadosSet.add(v));
                    if (resolver(pos + 1, usadosSet)) {
                        return true;
                    }
                    novosValores.forEach(v => usadosSet.delete(v));
                }

                gradeGerada[lin][col] = null;
            }

            return false;
        }

        const resolveu = resolver(0, new Set());

        if (!resolveu) {
            const usadosFallback = new Set();
            for (const [l, c] of celulasLivres) {
                if (gradeGerada[l][c] === null || gradeGerada[l][c] === undefined) {
                    gradeGerada[l][c] = Math.floor(Math.random() * 10);
                }
            }
            for (const seg of segmentos) {
                let str = seg.coords.map(([l, c]) => gradeGerada[l][c]).join("");
                if (usadosFallback.has(str)) {
                    const ultima = seg.coords[seg.coords.length - 1];
                    for (let d = 0; d <= 9; d++) {
                        gradeGerada[ultima[0]][ultima[1]] = d;
                        const teste = seg.coords.map(([l, c]) => gradeGerada[l][c]).join("");
                        if (!usadosFallback.has(teste)) {
                            str = teste;
                            break;
                        }
                    }
                }
                usadosFallback.add(str);
            }
        }

        return gradeGerada;
    }

    function definirSentido(novoSentido) {
        if (!setaSentido || setaSentido.value === novoSentido) return;

        if (novoSentido === "baixo") {
            setaSentido.value = "baixo";
            setaSentido.innerHTML = `<i class="fa-solid fa-down-long"></i>`;
        } else {
            setaSentido.value = "direita";
            setaSentido.innerHTML = `<i class="fa-solid fa-right-long"></i>`;
        }
    }

    function obterSequenciasDaCelula(linha, coluna) {
        const todasSeq = Object.values(numeros);
        let seqLinha = null;
        let seqColuna = null;

        for (const seq of todasSeq) {
            if (seq.sent === "linha" && seq.eixo === linha && seq.index.includes(coluna)) {
                seqLinha = seq;
            } else if (seq.sent === "coluna" && seq.eixo === coluna && seq.index.includes(linha)) {
                seqColuna = seq;
            }
        }

        return { seqLinha, seqColuna };
    }

    function obterElementosSequencia(seq) {
        if (!seq) return [];
        return seq.index.map((ind) => {
            if (seq.sent === "linha") {
                return document.getElementById(`c-${seq.eixo}-${ind}`);
            }
            return document.getElementById(`c-${ind}-${seq.eixo}`);
        }).filter(Boolean);
    }

    function atualizarDestaqueNumero(campoBase = ultimoCampoFocado) {
        document.querySelectorAll(".campo.campo-destacado").forEach((el) => {
            el.classList.remove("campo-destacado");
        });

        if (!campoBase || !campoBase.classList.contains("campo")) {
            if (indicadorDigitos) indicadorDigitos.textContent = "—";
            return;
        }

        const [linha, coluna] = campoBase.id.split("-").slice(1).map(Number);
        const { seqLinha, seqColuna } = obterSequenciasDaCelula(linha, coluna);

        if (seqLinha && !seqColuna) {
            definirSentido("direita");
        } else if (seqColuna && !seqLinha) {
            definirSentido("baixo");
        }

        const sentidoAtivo = setaSentido && setaSentido.value === "baixo" ? "coluna" : "linha";
        const seq = sentidoAtivo === "coluna"
            ? (seqColuna || seqLinha)
            : (seqLinha || seqColuna);

        const elementos = obterElementosSequencia(seq);
        elementos.forEach((el) => {
            el.classList.add("campo-destacado");
        });

        centralizarElementosNoTabuleiro(elementos);

        if (indicadorDigitos) {
            if (seq && Array.isArray(seq.index) && seq.index.length > 0) {
                const qtd = seq.index.length;
                const rotuloSentido = seq.sent === "coluna" ? "Col" : "Lin";
                indicadorDigitos.innerHTML = `${qtd}<br>díg.`;
                indicadorDigitos.title = `${qtd} dígitos (${rotuloSentido})`;
                marcarGrupoAtivo(qtd);
            } else {
                indicadorDigitos.textContent = "—";
                indicadorDigitos.title = "";
            }
        }
    }

    function sentidoFocus() {
        if (!setaSentido) return;
        if (setaSentido.value === "direita") {
            setaSentido.value = "baixo";
            setaSentido.innerHTML = `<i class="fa-solid fa-down-long"></i>`;
        } else {
            setaSentido.value = "direita";
            setaSentido.innerHTML = `<i class="fa-solid fa-right-long"></i>`;
        }
        atualizarDestaqueNumero();
    }

    if (setaSentido) {
        setaSentido.addEventListener("click", sentidoFocus);
    }

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && gavetaTabuleiros && !gavetaTabuleiros.classList.contains("fechada")) {
            fecharGaveta();
            return;
        }

        const espaco = event.code === "Space";
        if (!espaco && event.code !== "ShiftRight" && event.key.toLowerCase() !== "q") return;

        // Com a gaveta ou o modal abertos, Espaço continua acionando os botões
        const gavetaAberta = gavetaTabuleiros && !gavetaTabuleiros.classList.contains("fechada");
        const modalAberto = modalVitoria && !modalVitoria.classList.contains("oculto");
        if (gavetaAberta || modalAberto) return;

        if (espaco) event.preventDefault(); // evita rolar a página ou clicar no botão focado
        if (!event.repeat) sentidoFocus();
    });

    if (darkModeBtn) {
        darkModeBtn.addEventListener("click", () => {
            const estaEscuro = document.body.classList.toggle("dark-mode");
            darkModeBtn.setAttribute("aria-pressed", String(estaEscuro));
            renderizarGavetaMiniaturas();
        });
    }

    if (btnJogarNovamente) {
        btnJogarNovamente.addEventListener("click", () => {
            if (modalVitoria) modalVitoria.classList.add("oculto");
            iniciarJogo(tabuleiroAtual);
        });
    }

    function verificarVitoria() {
        const venceu = listaCamposDireita.length > 0 && listaCamposDireita.every(c => c.disabled);
        if (!venceu) return;

        const nomeTabuleiro = TABULEIROS[tabuleiroAtual]?.nome || "Numerix";

        if (textoVitoria) {
            textoVitoria.textContent = `Você completou o tabuleiro ${nomeTabuleiro} com sucesso!`;
        }
        if (modalVitoria) {
            modalVitoria.classList.remove("oculto");
        }
        if (btnJogarNovamente) {
            btnJogarNovamente.focus();
        }
    }

    function registrarNumero(strNum, sent, eixo, indices) {
        if (strNum.length > 1 && !numeros[strNum]) {
            numeros[strNum] = {
                comp: strNum.length,
                sent: sent,
                eixo: eixo,
                index: indices
            };
        }
    }

    function renderizarListasNumeros() {
        const listaOpcoes = document.getElementById("numeros");
        if (!listaOpcoes) return;

        listaOpcoes.innerHTML = "";

        const gruposPorComp = {};

        for (const [chave, valor] of Object.entries(numeros)) {
            const comp = valor.comp;
            if (!gruposPorComp[comp]) {
                gruposPorComp[comp] = [];
            }
            gruposPorComp[comp].push(chave);
        }

        const comprimentosOrdenados = Object.keys(gruposPorComp)
            .map(Number)
            .sort((a, b) => b - a);

        comprimentosOrdenados.forEach(comp => {
            const titulo = document.createElement("h3");
            titulo.textContent = `${comp} dígitos`;
            titulo.dataset.comp = comp;

            const ul = document.createElement("ul");
            ul.dataset.comp = comp;

            const numsOrdenados = gruposPorComp[comp].sort(
                (a, b) => Number(a) - Number(b)
            );

            numsOrdenados.forEach(num => {
                const li = document.createElement("li");
                li.textContent = `${num}`;
                li.id = `opc-num-${num}`;
                ul.appendChild(li);
            });

            listaOpcoes.appendChild(titulo);
            listaOpcoes.appendChild(ul);
        });
    }

    function focarNaDirecao(linhaAtual, colunaAtual, deltaLinha, deltaColuna) {
        const totalLinhas = tabuleiroOriginal.length;
        const totalColunas = tabuleiroOriginal[0].length;
        let lin = linhaAtual;
        let col = colunaAtual;
        const maxPassos = totalLinhas * totalColunas;

        for (let passo = 0; passo < maxPassos; passo++) {
            lin = (lin + deltaLinha + totalLinhas) % totalLinhas;
            col = (col + deltaColuna + totalColunas) % totalColunas;

            const alvo = document.getElementById(`c-${lin}-${col}`);
            if (alvo && alvo.classList.contains("campo") && !alvo.disabled) {
                alvo.focus();
                return;
            }
        }
    }

    function iniciarJogo(chaveTabuleiro) {
        if (modalVitoria) {
            modalVitoria.classList.add("oculto");
        }

        tabuleiroAtual = TABULEIROS[chaveTabuleiro] ? chaveTabuleiro : "classico";
        const modelo = TABULEIROS[tabuleiroAtual];
        atualizarSelecaoVisualGaveta();

        tabuleiroOriginal = gerarDigitosSemRepeticao(modelo.grade);
        tabuleiroJogo = clonarGrade(modelo.grade);
        numeros = {};
        ultimoCampoFocado = null;

        const totalLinhas = tabuleiroOriginal.length;
        const totalColunas = tabuleiroOriginal[0].length;

        tabuleiroEl.style.setProperty("--colunas", totalColunas);
        tabuleiroEl.innerHTML = "";

        for (let i = 0; i < totalLinhas; i++) {
            for (let j = 0; j < totalColunas; j++) {
                if (tabuleiroOriginal[i][j] === "X") {
                    const parede = document.createElement("div");
                    parede.className = "parede";
                    tabuleiroEl.appendChild(parede);
                } else {
                    const input = document.createElement("input");
                    input.type = "text";
                    input.inputMode = "numeric";
                    input.pattern = "[0-9]*";
                    input.autocomplete = "off";
                    input.maxLength = 1;
                    input.name = `c-${i}-${j}`;
                    input.id = `c-${i}-${j}`;
                    input.className = "campo";
                    // Tocar de novo na casa selecionada troca o sentido (celular)
                    let jaSelecionada = false;
                    input.addEventListener("pointerdown", () => {
                        jaSelecionada = document.activeElement === input;
                    });
                    input.addEventListener("click", () => {
                        if (jaSelecionada && ehMobile()) sentidoFocus();
                    });
                    tabuleiroEl.appendChild(input);
                }
            }
        }

        tabuleiroOriginal.forEach((linha, i) => {
            let strNum = "";
            let indices = [];

            linha.forEach((casa, j) => {
                if (casa !== "X") {
                    strNum += casa.toString();
                    indices.push(j);
                } else {
                    registrarNumero(strNum, "linha", i, indices);
                    strNum = "";
                    indices = [];
                }
            });

            registrarNumero(strNum, "linha", i, indices);
        });

        for (let coluna = 0; coluna < totalColunas; coluna++) {
            let strNum = "";
            let indices = [];

            for (let linha = 0; linha < totalLinhas; linha++) {
                const casa = tabuleiroOriginal[linha][coluna];

                if (casa !== "X") {
                    strNum += casa.toString();
                    indices.push(linha);
                } else {
                    registrarNumero(strNum, "coluna", coluna, indices);
                    strNum = "";
                    indices = [];
                }
            }

            registrarNumero(strNum, "coluna", coluna, indices);
        }

        renderizarListasNumeros();

        const chavesNum = Object.keys(numeros);
        const chaveNumSorteado = chavesNum[Math.floor(Math.random() * chavesNum.length)];
        const numSorteado = numeros[chaveNumSorteado];

        if (numSorteado) {
            for (let c = 0; c < numSorteado.index.length; c++) {
                const ind = numSorteado.index[c];

                if (numSorteado.sent === "linha") {
                    const el = document.getElementById(`c-${numSorteado.eixo}-${ind}`);
                    el.value = tabuleiroOriginal[numSorteado.eixo][ind];
                    el.disabled = true;
                    tabuleiroJogo[numSorteado.eixo][ind] = tabuleiroOriginal[numSorteado.eixo][ind];
                } else if (numSorteado.sent === "coluna") {
                    const el = document.getElementById(`c-${ind}-${numSorteado.eixo}`);
                    el.value = tabuleiroOriginal[ind][numSorteado.eixo];
                    el.disabled = true;
                    tabuleiroJogo[ind][numSorteado.eixo] = tabuleiroOriginal[ind][numSorteado.eixo];
                }
            }

            const opcInicial = document.getElementById(`opc-num-${chaveNumSorteado}`);
            if (opcInicial) {
                opcInicial.style.textDecorationLine = "line-through";
            }
        }

        listaCamposDireita = Array.from(document.querySelectorAll(".campo"));
        listaCamposBaixo = [...listaCamposDireita].sort((a, b) => {
            const [linhaA, colA] = a.id.split("-").slice(1).map(Number);
            const [linhaB, colB] = b.id.split("-").slice(1).map(Number);
            return colA - colB || linhaA - linhaB;
        });

        listaCamposDireita.forEach((campo) => {
            campo.addEventListener("focus", () => {
                ultimoCampoFocado = campo;
                atualizarDestaqueNumero(campo);
            });

            campo.addEventListener("input", () => {
                const digito = campo.value.replace(/[^0-9]/g, "").slice(-1);
                campo.value = digito;

                const [linhaCampo, colunaCampo] = campo.id.split("-").slice(1).map(Number);
                tabuleiroJogo[linhaCampo][colunaCampo] = digito === "" ? null : Number(digito);

                for (const [chave, valor] of Object.entries(numeros)) {
                    let numCorreto = true;
                    for (let c = 0; c < valor.index.length; c++) {
                        const ind = valor.index[c];

                        if (
                            (valor.sent === "linha" && tabuleiroJogo[valor.eixo][ind] != tabuleiroOriginal[valor.eixo][ind]) ||
                            (valor.sent === "coluna" && tabuleiroJogo[ind][valor.eixo] != tabuleiroOriginal[ind][valor.eixo])
                        ) {
                            numCorreto = false;
                            break;
                        }
                    }

                    if (numCorreto) {
                        for (let c = 0; c < valor.index.length; c++) {
                            const ind = valor.index[c];

                            if (valor.sent === "linha") {
                                document.getElementById(`c-${valor.eixo}-${ind}`).disabled = true;
                            } else if (valor.sent === "coluna") {
                                document.getElementById(`c-${ind}-${valor.eixo}`).disabled = true;
                            }
                        }

                        const itemOpcao = document.getElementById(`opc-num-${chave}`);
                        if (itemOpcao) {
                            itemOpcao.style.textDecorationLine = "line-through";
                        }
                    }
                }

                verificarVitoria();
                atualizarDestaqueNumero(campo);

                if (digito !== "") {
                    const listaAtiva = setaSentido && setaSentido.value === "baixo"
                        ? listaCamposBaixo
                        : listaCamposDireita;

                    const idxAtual = listaAtiva.indexOf(campo);

                    for (let passo = 1; passo <= listaAtiva.length; passo++) {
                        const proximoIndice = (idxAtual + passo) % listaAtiva.length;
                        const proximoCampo = listaAtiva[proximoIndice];

                        if (!proximoCampo.disabled) {
                            proximoCampo.focus();
                            break;
                        }
                    }
                }
            });

            campo.addEventListener("keydown", (event) => {
                if (event.key === "Backspace") {
                    if (campo.value !== "") return;
                    event.preventDefault();

                    const listaAtiva = setaSentido && setaSentido.value === "baixo"
                        ? listaCamposBaixo
                        : listaCamposDireita;

                    const idxAtual = listaAtiva.indexOf(campo);
                    if (idxAtual === -1 || listaAtiva.length === 0) return;

                    for (let passo = 1; passo <= listaAtiva.length; passo++) {
                        const indiceAnterior = (idxAtual - passo + listaAtiva.length) % listaAtiva.length;
                        const campoAnterior = listaAtiva[indiceAnterior];

                        if (!campoAnterior.disabled) {
                            campoAnterior.value = "";
                            campoAnterior.focus();

                            const [linhaAnt, colunaAnt] = campoAnterior.id.split("-").slice(1).map(Number);
                            tabuleiroJogo[linhaAnt][colunaAnt] = null;
                            break;
                        }
                    }
                    return;
                }

                const tecla = event.key.toLowerCase();
                let delta = null;

                if (event.key === "ArrowUp" || tecla === "w") {
                    delta = [-1, 0];
                } else if (event.key === "ArrowDown" || tecla === "s") {
                    delta = [1, 0];
                } else if (event.key === "ArrowLeft" || tecla === "a") {
                    delta = [0, -1];
                } else if (event.key === "ArrowRight" || tecla === "d") {
                    delta = [0, 1];
                }

                if (!delta) return;

                event.preventDefault();
                const [linhaCampo, colunaCampo] = campo.id.split("-").slice(1).map(Number);
                focarNaDirecao(linhaCampo, colunaCampo, delta[0], delta[1]);
            });
        });

        alternarListaCompleta(false);
        sincronizarBarraMobile();
        ajustarZoom();

        const primeiroLivre = listaCamposDireita.find(c => !c.disabled);
        if (primeiroLivre) {
            ultimoCampoFocado = primeiroLivre;
            primeiroLivre.focus();
            atualizarDestaqueNumero(primeiroLivre);
        }
    }

    if (btnTabuleiroAleatorio) {
        btnTabuleiroAleatorio.addEventListener("click", function () {
            const chavesTabuleiros = Object.keys(TABULEIROS);
            const opcoesDisponiveis = chavesTabuleiros.filter(chave => chave !== tabuleiroAtual);
            const listaSorteio = opcoesDisponiveis.length > 0 ? opcoesDisponiveis : chavesTabuleiros;
            const tabuleiroSorteado = listaSorteio[Math.floor(Math.random() * listaSorteio.length)];

            iniciarJogo(tabuleiroSorteado);
        });
    }

    renderizarGavetaMiniaturas();
    iniciarJogo(tabuleiroAtual);
});
