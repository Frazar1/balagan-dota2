/* Патч RECIPES и ITEM_SLUGS для data.js. Подключить сразу после исходного data.js. */
(function () {
  "use strict";
  const data = window.DOTA_DATA;
  if (!data || !data.RECIPES || !data.ITEM_SLUGS) {
    throw new Error("Сначала подключите исходный data.js");
  }

  /* Полная замена: только 26 реликвий и 7 промежуточных предметов «Балагана безумия». */
  data.RECIPES = {
    "Ballista": ["Enchanted Quiver", "Dragon Lance", "Рецепт 1800 золота"],
    "Devil's Will": ["Dagon 5", "Рецепт 1100 золота"],
    "Elven Tunic": ["Pelt of the Old Wolf", "Hyperstone", "Talisman of Evasion", "Рецепт 500 золота"],
    "Force Boots": ["Boots of Speed", "Force Staff", "Aether Lens"],
    "Giant's Ring": ["Ring of Health", "Reaver", "Ogre Axe", "Рецепт 1200 золота"],
    "Havoc Hammer": ["Reaver", "Chasm Stone", "Mithril Hammer"],
    "Khanda": ["Phylactery", "Crystalys"],
    "Minotaur Horn": ["Sange", "Vanguard", "Wind Lace"],
    "Paladin Sword": ["Sange", "Vampire Fangs", "Рецепт 1000 золота"],
    "Penta-Edged Sword": ["Broom Handle", "Broadsword", "Sacred Relic", "Рецепт 1500 золота"],
    "Prince's Knife": ["Falcon Blade", "Mage Slayer", "Рецепт 750 золота"],
    "Spell Prism": ["Quickening Charm", "Ultimate Orb", "Рецепт 600 золота"],
    "Telescope": ["Keen Optic", "Aether Lens", "Ultimate Orb"],
    "Timeless Relic": ["Fairy's Trinket", "Mystic Staff", "Рецепт 1000 золота"],
    "Trickster Cloak": ["Solar Crest", "Glimmer Cape", "Рецепт 1200 золота"],
    "Vambrace": ["Bracer", "Bracer", "Рецепт 990 золота"],
    "Book of the Dead": ["Necronomicon 3", "Рецепт 1250 золота"],
    "Slippers of the Abyss": ["Phase Boots", "Mask of Madness", "Talisman of Evasion", "Рецепт 1150 золота"],
    "Treads of Ermacor": ["Power Treads", "Vambrace", "Рецепт 2000 золота"],
    "Wand of the Brine": ["Mystic Staff", "Kaya", "Рецепт 600 золота"],
    "Watcher's Gaze": ["Desolator", "Helm of Iron Will", "Рецепт 1500 золота"],
    "Trident": ["Kaya", "Sange", "Yasha", "Рецепт 1000 золота"],
    "Apex": ["Vambrace", "Reaver / Mystic Staff / Eaglesong", "Рецепт 3000 золота"],
    "Arcanist's Armor": ["Consecrated Wraps", "Pipe of Insight", "Buckler", "Рецепт 1500 золота"],
    "Vindicator's Axe": ["Mask of Madness", "Demon Edge", "Yasha", "Рецепт 250 золота"],
    "Vermillion Robe": ["Radiance", "Crimson Guard", "Рецепт 1000 золота"],
    "Broom Handle": ["Ring of Protection", "Quelling Blade", "Рецепт 325 золота"],
    "Enchanted Quiver": ["Broadsword", "Staff of Wizardry", "Рецепт 700 золота"],
    "Fairy's Trinket": ["Fluffy Hat", "Mantle of Intelligence", "Рецепт 460 золота"],
    "Keen Optic": ["Sage's Mask", "Mantle of Intelligence", "Рецепт 200 золота"],
    "Pelt of the Old Wolf": ["Wind Lace", "Ring of Protection", "Talisman of Evasion"],
    "Quickening Charm": ["Perseverance", "Рецепт 600 золота"],
    "Vampire Fangs": ["Morbid Mask", "Voodoo Mask", "Рецепт 300 золота"]
  };

  const additions = {
    "Sabatons of Mordiggian": "berserkers-sabatons",
    "Khanda": "khanda",
    "Vermillion Robe": "vermillion-robe",
    "Arcanist's Armor": "arcanists-armor",
    "Devil's Will": "devils-will",
    "Slippers of the Abyss": "slippers-of-the-abyss",
    "Vambrace": "vambrace",
    "Treads of Ermacor": "treads-of-ermacor",
    "Book of the Dead": "book-of-the-dead",
    "Ballista": "ballista",
    "Timeless Relic": "timeless-relic",
    "Force Boots": "force-boots",
    "Prince's Knife": "princes-knife",
    "Spell Prism": "spell-prism",
    "Paladin Sword": "paladin-sword",
    "Trident": "trident",
    "Watcher's Gaze": "watchers-gaze",
    "Apex": "apex",
    "Penta-Edged Sword": "penta-edged-sword",
    "Havoc Hammer": "havoc-hammer",
    "Elven Tunic": "elven-tunic",
    "Giant's Ring": "giants-ring",
    "Minotaur Horn": "minotaur-horn",
    "Wand of the Brine": "wand-of-the-brine",
    "Trickster Cloak": "trickster-cloak",
    "Telescope": "telescope",
    "Vindicator's Axe": "vindicators-axe",
    "Pavise": "pavise",
    "Solar Crest": "solar-crest",
    "Dagon 5": "dagon-5",
    "Necronomicon 3": "necronomicon-3",
    "Enchanted Quiver": "enchanted-quiver",
    "Fairy's Trinket": "fairys-trinket",
    "Keen Optic": "keen-optic",
    "Pelt of the Old Wolf": "pelt-of-the-old-wolf",
    "Quickening Charm": "quickening-charm",
    "Chasm Stone": "chasm-stone",
    "Broadsword": "broadsword",
    "Quelling Blade": "quelling-blade",
    "Voodoo Mask": "voodoo-mask"
  };
  Object.assign(data.ITEM_SLUGS, additions);
})();
