import { defineStore } from 'pinia';

const ITEM_DATABASE = {
  food_berry: {
    id: 'food_berry',
    name: '野果',
    icon: '🫐',
    category: 'food',
    description: '新鲜的野果，可以补充食物',
    stackable: true,
    maxStack: 99
  },
  food_fish: {
    id: 'food_fish',
    name: '鱼',
    icon: '🐟',
    category: 'food',
    description: '新鲜捕获的鱼',
    stackable: true,
    maxStack: 99
  },
  food_meat: {
    id: 'food_meat',
    name: '兽肉',
    icon: '🍖',
    category: 'food',
    description: '狩猎获得的兽肉',
    stackable: true,
    maxStack: 99
  },
  food_coconut: {
    id: 'food_coconut',
    name: '椰子',
    icon: '🥥',
    category: 'food',
    description: '椰子，同时补充食物和水',
    stackable: true,
    maxStack: 99
  },
  material_wood: {
    id: 'material_wood',
    name: '木材',
    icon: '🪵',
    category: 'material',
    description: '基础建造材料',
    stackable: true,
    maxStack: 999
  },
  material_stone: {
    id: 'material_stone',
    name: '石头',
    icon: '🪨',
    category: 'material',
    description: '坚固的建造材料',
    stackable: true,
    maxStack: 999
  },
  material_fiber: {
    id: 'material_fiber',
    name: '纤维',
    icon: '🌿',
    category: 'material',
    description: '植物纤维，用于制作工具和绳索',
    stackable: true,
    maxStack: 999
  },
  material_iron: {
    id: 'material_iron',
    name: '铁矿',
    icon: '⛏️',
    category: 'material',
    description: '珍贵的铁矿石',
    stackable: true,
    maxStack: 999
  },
  tool_wooden_axe: {
    id: 'tool_wooden_axe',
    name: '木斧',
    icon: '🪓',
    category: 'tool',
    description: '木制斧头，用于砍伐树木',
    stackable: false,
    maxStack: 1,
    durability: 30,
    maxDurability: 30,
    efficiency: 1.5,
    toolType: 'axe'
  },
  tool_stone_axe: {
    id: 'tool_stone_axe',
    name: '石斧',
    icon: '🪓',
    category: 'tool',
    description: '石制斧头，砍伐效率更高',
    stackable: false,
    maxStack: 1,
    durability: 60,
    maxDurability: 60,
    efficiency: 2.0,
    toolType: 'axe'
  },
  tool_wooden_pickaxe: {
    id: 'tool_wooden_pickaxe',
    name: '木镐',
    icon: '⛏️',
    category: 'tool',
    description: '木制镐子，用于挖掘',
    stackable: false,
    maxStack: 1,
    durability: 30,
    maxDurability: 30,
    efficiency: 1.5,
    toolType: 'pickaxe'
  },
  tool_stone_pickaxe: {
    id: 'tool_stone_pickaxe',
    name: '石镐',
    icon: '⛏️',
    category: 'tool',
    description: '石制镐子，挖掘效率更高',
    stackable: false,
    maxStack: 1,
    durability: 60,
    maxDurability: 60,
    efficiency: 2.0,
    toolType: 'pickaxe'
  },
  tool_fishing_rod: {
    id: 'tool_fishing_rod',
    name: '钓鱼竿',
    icon: '🎣',
    category: 'tool',
    description: '用于捕鱼',
    stackable: false,
    maxStack: 1,
    durability: 40,
    maxDurability: 40,
    efficiency: 1.8,
    toolType: 'fishingRod'
  },
  tool_hunting_knife: {
    id: 'tool_hunting_knife',
    name: '狩猎刀',
    icon: '🔪',
    category: 'tool',
    description: '用于狩猎和加工',
    stackable: false,
    maxStack: 1,
    durability: 50,
    maxDurability: 50,
    efficiency: 1.6,
    toolType: 'huntingKnife'
  },
  equip_leather_armor: {
    id: 'equip_leather_armor',
    name: '皮甲',
    icon: '🦺',
    category: 'equipment',
    description: '基础防具，减少探索时受到的伤害',
    stackable: false,
    maxStack: 1,
    equipSlot: 'armor',
    durability: 80,
    maxDurability: 80,
    bonus: {
      defenseBonus: 0.3,
      explorationBonus: 0.1
    }
  },
  equip_lucky_charm: {
    id: 'equip_lucky_charm',
    name: '幸运护符',
    icon: '🍀',
    category: 'equipment',
    description: '提高采集和探索收益',
    stackable: false,
    maxStack: 1,
    equipSlot: 'accessory',
    durability: 200,
    maxDurability: 200,
    bonus: {
      gatherBonus: 0.2,
      explorationBonus: 0.2
    }
  },
  equip_spear: {
    id: 'equip_spear',
    name: '长矛',
    icon: '🔱',
    category: 'equipment',
    description: '狩猎武器，提高狩猎成功率',
    stackable: false,
    maxStack: 1,
    equipSlot: 'weapon',
    durability: 60,
    maxDurability: 60,
    bonus: {
      gatherBonus: 0.15
    }
  },
  resource_water: {
    id: 'resource_water',
    name: '淡水',
    icon: '💧',
    category: 'resource',
    description: '纯净的淡水',
    stackable: true,
    maxStack: 999
  }
};

const getInitialInventory = () => [
  {
    item: { ...ITEM_DATABASE.food_berry },
    quantity: 20,
    slotIndex: 0
  },
  {
    item: { ...ITEM_DATABASE.resource_water },
    quantity: 10,
    slotIndex: 1
  },
  {
    item: { ...ITEM_DATABASE.material_wood },
    quantity: 30,
    slotIndex: 2
  },
  {
    item: { ...ITEM_DATABASE.material_stone },
    quantity: 20,
    slotIndex: 3
  },
  {
    item: { ...ITEM_DATABASE.material_fiber },
    quantity: 15,
    slotIndex: 4
  },
  {
    item: { ...ITEM_DATABASE.tool_wooden_axe },
    quantity: 1,
    slotIndex: 5
  }
];

export default defineStore('inventory', {
  state: () => ({
    items: getInitialInventory(),
    equipped: {
      weapon: null,
      tool: null,
      armor: null,
      accessory: null
    },
    maxSlots: 30,
    carryCapacity: 500,
    actionLog: []
  }),

  getters: {
    getItemDatabase: () => ITEM_DATABASE,

    getTotalWeight: (state) => {
      let weight = 0;
      state.items.forEach(invItem => {
        weight += invItem.quantity;
      });
      return weight;
    },

    getEquippedTool: (state) => {
      return state.equipped.tool;
    },

    getEquippedWeapon: (state) => {
      return state.equipped.weapon;
    },

    getEquippedArmor: (state) => {
      return state.equipped.armor;
    },

    getEquippedAccessory: (state) => {
      return state.equipped.accessory;
    },

    getItemsByCategory: (state) => (category) => {
      return state.items.filter(invItem => invItem.item.category === category);
    },

    getGatherEfficiency: (state) => (toolType) => {
      let efficiency = 1.0;

      const equippedTool = state.equipped.tool;
      if (equippedTool && equippedTool.item.category === 'tool') {
        const tool = equippedTool.item;
        if (tool.toolType === toolType) {
          const durabilityRatio = tool.durability / tool.maxDurability;
          efficiency = tool.efficiency * (0.5 + 0.5 * durabilityRatio);
        }
      }

      if (state.equipped.accessory?.item.bonus?.gatherBonus) {
        efficiency *= (1 + state.equipped.accessory.item.bonus.gatherBonus);
      }
      if (state.equipped.weapon?.item.bonus?.gatherBonus) {
        efficiency *= (1 + state.equipped.weapon.item.bonus.gatherBonus);
      }

      return efficiency;
    },

    getExplorationBonus: (state) => {
      let bonus = 0;
      if (state.equipped.armor?.item.bonus?.explorationBonus) {
        bonus += state.equipped.armor.item.bonus.explorationBonus;
      }
      if (state.equipped.accessory?.item.bonus?.explorationBonus) {
        bonus += state.equipped.accessory.item.bonus.explorationBonus;
      }
      return bonus;
    },

    getDefenseBonus: (state) => {
      return state.equipped.armor?.item.bonus?.defenseBonus || 0;
    },

    getItemCount: (state) => (itemId) => {
      const invItem = state.items.find(i => i.item.id === itemId);
      return invItem ? invItem.quantity : 0;
    },

    hasItems: (state) => (requirements) => {
      for (const req of requirements) {
        if (req.equipped) {
          const equipped = state.equipped[req.itemId];
          if (!equipped || equipped.quantity < req.quantity) {
            return false;
          }
        } else {
          const count = state.items.find(i => i.item.id === req.itemId)?.quantity || 0;
          if (count < req.quantity) {
            return false;
          }
        }
      }
      return true;
    },

    isCarrying: (state) => (itemId) => {
      return state.items.some(i => i.item.id === itemId && i.quantity > 0);
    }
  },

  actions: {
    addLog(message) {
      const now = new Date();
      const time = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
      this.actionLog.unshift({ time, message });
      if (this.actionLog.length > 50) {
        this.actionLog.pop();
      }
    },

    addItem(itemId, quantity = 1) {
      const itemData = ITEM_DATABASE[itemId];
      if (!itemData) {
        this.addLog(`物品 ${itemId} 不存在`);
        return false;
      }

      if (this.getTotalWeight + quantity > this.carryCapacity) {
        this.addLog('背包容量不足，无法携带更多物品');
        return false;
      }

      if (itemData.stackable) {
        const existingItem = this.items.find(i => i.item.id === itemId);
        if (existingItem) {
          const canAdd = Math.min(quantity, itemData.maxStack - existingItem.quantity);
          existingItem.quantity += canAdd;
          if (canAdd < quantity) {
            const remaining = quantity - canAdd;
            this.addItemToNewSlot(itemId, remaining);
          }
          this.addLog(`获得 ${itemData.icon} ${itemData.name} x${quantity}`);
          return true;
        }
      }

      return this.addItemToNewSlot(itemId, quantity);
    },

    addItemToNewSlot(itemId, quantity) {
      const itemData = { ...ITEM_DATABASE[itemId] };
      if (!itemData) return false;

      const usedSlots = this.items.map(i => i.slotIndex);
      let slotIndex = 0;
      while (usedSlots.includes(slotIndex)) {
        slotIndex++;
      }

      if (slotIndex >= this.maxSlots) {
        this.addLog('背包槽位已满');
        return false;
      }

      const stackQty = itemData.stackable ? Math.min(quantity, itemData.maxStack) : 1;

      if (itemData.category === 'tool' || itemData.category === 'equipment') {
        itemData.durability = itemData.maxDurability;
      }

      this.items.push({
        item: itemData,
        quantity: stackQty,
        slotIndex
      });

      this.addLog(`获得 ${itemData.icon} ${itemData.name} x${stackQty}`);

      if (quantity > stackQty && itemData.stackable) {
        return this.addItemToNewSlot(itemId, quantity - stackQty);
      }

      return true;
    },

    removeItem(itemId, quantity = 1) {
      const invItem = this.items.find(i => i.item.id === itemId);
      if (!invItem || invItem.quantity < quantity) {
        this.addLog(`物品不足：${ITEM_DATABASE[itemId]?.name || itemId}`);
        return false;
      }

      invItem.quantity -= quantity;
      if (invItem.quantity <= 0) {
        const index = this.items.indexOf(invItem);
        this.items.splice(index, 1);
      }

      this.addLog(`消耗 ${ITEM_DATABASE[itemId].icon} ${ITEM_DATABASE[itemId].name} x${quantity}`);
      return true;
    },

    removeItems(requirements) {
      for (const req of requirements) {
        if (!req.equipped && !this.removeItem(req.itemId, req.quantity)) {
          return false;
        }
      }
      return true;
    },

    equipItem(slotIndex) {
      const invItem = this.items.find(i => i.slotIndex === slotIndex);
      if (!invItem) return false;

      const item = invItem.item;
      let equipSlot = null;

      if (item.category === 'equipment') {
        equipSlot = item.equipSlot;
      } else if (item.category === 'tool') {
        equipSlot = 'tool';
      }

      if (!equipSlot) {
        this.addLog(`${item.name} 无法装备`);
        return false;
      }

      if (this.equipped[equipSlot]) {
        this.unequipItem(equipSlot);
      }

      this.equipped[equipSlot] = invItem;
      const itemIndex = this.items.indexOf(invItem);
      this.items.splice(itemIndex, 1);

      this.addLog(`装备了 ${item.icon} ${item.name}`);
      return true;
    },

    unequipItem(equipSlot) {
      const equipped = this.equipped[equipSlot];
      if (!equipped) return false;

      const usedSlots = this.items.map(i => i.slotIndex);
      let slotIndex = 0;
      while (usedSlots.includes(slotIndex)) {
        slotIndex++;
      }

      if (slotIndex >= this.maxSlots) {
        this.addLog('背包槽位已满，无法卸下装备');
        return false;
      }

      equipped.slotIndex = slotIndex;
      this.items.push(equipped);
      this.equipped[equipSlot] = null;

      this.addLog(`卸下了 ${equipped.item.icon} ${equipped.item.name}`);
      return true;
    },

    consumeToolDurability(toolType, amount = 1) {
      const equipped = this.equipped.tool;
      if (!equipped || equipped.item.category !== 'tool') return;

      const tool = equipped.item;
      if (tool.toolType !== toolType) return;

      tool.durability -= amount;
      if (tool.durability <= 0) {
        this.addLog(`${tool.icon} ${tool.name} 已损坏`);
        this.equipped.tool = null;
      }
    },

    consumeEquipmentDurability(slot, amount = 1) {
      const equipped = this.equipped[slot];
      if (!equipped || equipped.item.category !== 'equipment') return;

      equipped.item.durability -= amount;
      if (equipped.item.durability <= 0) {
        this.addLog(`${equipped.item.icon} ${equipped.item.name} 已损坏`);
        this.equipped[slot] = null;
      }
    },

    repairItem(slotIndex) {
      const invItem = this.items.find(i => i.slotIndex === slotIndex);
      if (!invItem) return false;

      const item = invItem.item;
      if (item.category !== 'tool' && item.category !== 'equipment') {
        this.addLog('该物品无法修复');
        return false;
      }

      const fiberNeeded = Math.ceil((item.maxDurability - item.durability) / 10);
      const stoneNeeded = Math.ceil((item.maxDurability - item.durability) / 20);

      if (this.getItemCount('material_fiber') < fiberNeeded ||
          this.getItemCount('material_stone') < stoneNeeded) {
        this.addLog(`修复需要 ${fiberNeeded} 纤维 和 ${stoneNeeded} 石头`);
        return false;
      }

      this.removeItem('material_fiber', fiberNeeded);
      this.removeItem('material_stone', stoneNeeded);
      item.durability = item.maxDurability;
      this.addLog(`修复了 ${item.icon} ${item.name}`);
      return true;
    },

    discardItem(slotIndex, quantity = 1) {
      const invItem = this.items.find(i => i.slotIndex === slotIndex);
      if (!invItem) return false;

      const discardQty = Math.min(quantity, invItem.quantity);
      invItem.quantity -= discardQty;

      if (invItem.quantity <= 0) {
        const index = this.items.indexOf(invItem);
        this.items.splice(index, 1);
      }

      this.addLog(`丢弃了 ${invItem.item.icon} ${invItem.item.name} x${discardQty}`);
      return true;
    },

    resetInventory() {
      this.items = getInitialInventory();
      this.equipped = {
        weapon: null,
        tool: null,
        armor: null,
        accessory: null
      };
      this.actionLog = [];
    }
  }
});
