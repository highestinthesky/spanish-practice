(function (root) {
  'use strict';
  const D = (root.Drill = root.Drill || {});

  // Descubre 3, Lección 3: the textbook's vocabulary page, word for word. "spanish | english | note";
  // the note is the stem change or preposition printed beside the word.

  D.flash.add({
    lesson: 'D3.3',
    title: 'La vida diaria',
    groups: [
      { id: 'casa', name: 'en casa', example: 'barrer · to sweep', text: `
        el balcón | balcony
        la escalera | staircase
        el hogar | home; fireplace
        la limpieza | cleaning
        los muebles | furniture
        los quehaceres | chores
        apagar | to turn off
        barrer | to sweep
        calentar | to warm up | e:ie
        cocinar | to cook
        encender | to turn on | e:ie
        freír | to fry | e:i
        hervir | to boil | e:ie
        lavar | to wash
        limpiar | to clean
        pasar la aspiradora | to vacuum
        poner/quitar la mesa | to set/clear the table
        quitar el polvo | to dust
        tocar el timbre | to ring the doorbell
      ` },
      { id: 'compras', name: 'de compras', example: 'la ganga · bargain', text: `
        el centro comercial | mall
        el dinero en efectivo | cash
        la ganga | bargain
        el probador | dressing room
        el reembolso | refund
        el supermercado | supermarket
        la tarjeta de crédito/débito | credit/debit card
        devolver | to return (items) | o:ue
        hacer mandados | to run errands
        ir de compras | to go shopping
        probarse | to try on | o:ue
        seleccionar | to select; to pick out
        auténtico/a | real; genuine
        barato/a | inexpensive
        caro/a | expensive
      ` },
      { id: 'expresiones', name: 'expresiones', example: 'a menudo · often', text: `
        a menudo | frequently; often
        a propósito | on purpose
        a tiempo | on time
        a veces | sometimes
        apenas | hardly; scarcely
        así | like this; so
        bastante | quite; enough
        casi | almost
        casi nunca | rarely
        de repente | suddenly
        de vez en cuando | now and then; once in a while
        en aquel entonces | at that time
        en el acto | immediately; on the spot
        enseguida | right away
        por casualidad | by chance
      ` },
      { id: 'vida', name: 'la vida diaria', example: 'soler · to be in the habit of', text: `
        la agenda | datebook
        la costumbre | custom; habit
        el horario | schedule
        la rutina | routine
        la soledad | solitude; loneliness
        acostumbrarse | to get used to | + a
        arreglarse | to get ready
        averiguar | to find out
        probar | to try | o:ue · + a
        soler | to be in the habit of | o:ue
        atrasado/a | late
        cotidiano/a | everyday
        diario/a | daily
        inesperado/a | unexpected
      ` },
    ],
  });
})(typeof window !== 'undefined' ? window : globalThis);
