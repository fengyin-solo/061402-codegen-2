<template>
  <div class="island-container">
    <div class="island-header">
      <h1>🏝️ 海岛生存</h1>
      <p>在荒岛上建立你的生存基地</p>
    </div>

    <div class="island-main">
      <div class="stats-panel">
        <div class="stat-card">
          <div class="stat-icon">🍖</div>
          <div class="stat-content">
            <div class="stat-number">{{ foodTotal }}</div>
            <div class="stat-label">食物</div>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon">💧</div>
          <div class="stat-content">
            <div class="stat-number">{{ waterTotal }}</div>
            <div class="stat-label">淡水</div>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon">🪵</div>
          <div class="stat-content">
            <div class="stat-number">{{ woodTotal }}</div>
            <div class="stat-label">木材</div>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon">🪨</div>
          <div class="stat-content">
            <div class="stat-number">{{ stoneTotal }}</div>
            <div class="stat-label">石头</div>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon">🎒</div>
          <div class="stat-content">
            <div class="stat-number">{{ inventoryStore.getTotalWeight }}/{{ inventoryStore.carryCapacity }}</div>
            <div class="stat-label">背包负重</div>
          </div>
        </div>
      </div>

      <div class="equipment-panel">
        <h3>⚔️ 装备栏</h3>
        <div class="equipment-grid">
          <div class="equip-slot" :class="{ active: inventoryStore.equipped.weapon }" @click="handleEquipSlotClick('weapon')">
            <div class="slot-label">武器</div>
            <div class="slot-content" v-if="inventoryStore.equipped.weapon">
              <span class="slot-icon">{{ inventoryStore.equipped.weapon.item.icon }}</span>
              <span class="slot-name">{{ inventoryStore.equipped.weapon.item.name }}</span>
              <el-progress
                class="durability-bar"
                :percentage="getDurabilityPercent(inventoryStore.equipped.weapon.item)"
                :color="getDurabilityColor(inventoryStore.equipped.weapon.item)"
                :show-text="false"
              />
            </div>
            <div class="slot-empty" v-else>空</div>
          </div>

          <div class="equip-slot" :class="{ active: inventoryStore.equipped.tool }" @click="handleEquipSlotClick('tool')">
            <div class="slot-label">工具</div>
            <div class="slot-content" v-if="inventoryStore.equipped.tool">
              <span class="slot-icon">{{ inventoryStore.equipped.tool.item.icon }}</span>
              <span class="slot-name">{{ inventoryStore.equipped.tool.item.name }}</span>
              <el-progress
                class="durability-bar"
                :percentage="getDurabilityPercent(inventoryStore.equipped.tool.item)"
                :color="getDurabilityColor(inventoryStore.equipped.tool.item)"
                :show-text="false"
              />
              <span class="efficiency-tag">效率 x{{ inventoryStore.getGatherEfficiency(inventoryStore.equipped.tool.item.toolType).toFixed(2) }}</span>
            </div>
            <div class="slot-empty" v-else>空</div>
          </div>

          <div class="equip-slot" :class="{ active: inventoryStore.equipped.armor }" @click="handleEquipSlotClick('armor')">
            <div class="slot-label">护甲</div>
            <div class="slot-content" v-if="inventoryStore.equipped.armor">
              <span class="slot-icon">{{ inventoryStore.equipped.armor.item.icon }}</span>
              <span class="slot-name">{{ inventoryStore.equipped.armor.item.name }}</span>
              <el-progress
                class="durability-bar"
                :percentage="getDurabilityPercent(inventoryStore.equipped.armor.item)"
                :color="getDurabilityColor(inventoryStore.equipped.armor.item)"
                :show-text="false"
              />
              <span class="bonus-tag" v-if="inventoryStore.equipped.armor.item.bonus?.defenseBonus">防御 +{{ Math.round(inventoryStore.equipped.armor.item.bonus.defenseBonus * 100) }}%</span>
            </div>
            <div class="slot-empty" v-else>空</div>
          </div>

          <div class="equip-slot" :class="{ active: inventoryStore.equipped.accessory }" @click="handleEquipSlotClick('accessory')">
            <div class="slot-label">饰品</div>
            <div class="slot-content" v-if="inventoryStore.equipped.accessory">
              <span class="slot-icon">{{ inventoryStore.equipped.accessory.item.icon }}</span>
              <span class="slot-name">{{ inventoryStore.equipped.accessory.item.name }}</span>
              <el-progress
                class="durability-bar"
                :percentage="getDurabilityPercent(inventoryStore.equipped.accessory.item)"
                :color="getDurabilityColor(inventoryStore.equipped.accessory.item)"
                :show-text="false"
              />
              <span class="bonus-tag" v-if="inventoryStore.equipped.accessory.item.bonus?.gatherBonus">采集 +{{ Math.round(inventoryStore.equipped.accessory.item.bonus.gatherBonus * 100) }}%</span>
            </div>
            <div class="slot-empty" v-else>空</div>
          </div>
        </div>
      </div>

      <div class="actions-panel">
        <h3>📋 可执行操作</h3>

        <div class="action-grid">
          <div class="action-card" @click="gatherFood">
            <div class="action-icon">🍓</div>
            <div class="action-title">采集食物</div>
            <div class="action-desc">在岛上寻找可食用的果实和动物</div>
            <div class="action-time">耗时: 30秒</div>
            <div class="action-efficiency" v-if="inventoryStore.getGatherEfficiency('huntingKnife') > 1">
              工具加成: x{{ inventoryStore.getGatherEfficiency('huntingKnife').toFixed(2) }}
            </div>
          </div>

          <div class="action-card" @click="collectWater">
            <div class="action-icon">💧</div>
            <div class="action-title">收集淡水</div>
            <div class="action-desc">收集雨水或净化海水</div>
            <div class="action-time">耗时: 1分钟</div>
          </div>

          <div class="action-card" @click="chopWood">
            <div class="action-icon">🪓</div>
            <div class="action-title">砍伐木材</div>
            <div class="action-desc">砍伐树木获取木材资源</div>
            <div class="action-time">耗时: 2分钟</div>
            <div class="action-req" v-if="!hasAxe">
              <el-tag type="warning" size="small">建议装备斧头</el-tag>
            </div>
            <div class="action-efficiency" v-else>
              工具加成: x{{ inventoryStore.getGatherEfficiency('axe').toFixed(2) }}
            </div>
          </div>

          <div class="action-card" @click="mineStone">
            <div class="action-icon">⛏️</div>
            <div class="action-title">挖掘石头</div>
            <div class="action-desc">在岛上挖掘石头资源</div>
            <div class="action-time">耗时: 3分钟</div>
            <div class="action-req" v-if="!hasPickaxe">
              <el-tag type="warning" size="small">建议装备镐子</el-tag>
            </div>
            <div class="action-efficiency" v-else>
              工具加成: x{{ inventoryStore.getGatherEfficiency('pickaxe').toFixed(2) }}
            </div>
          </div>

          <div class="action-card" @click="gatherFiber">
            <div class="action-icon">🌿</div>
            <div class="action-title">采集纤维</div>
            <div class="action-desc">收集植物纤维用于制作</div>
            <div class="action-time">耗时: 45秒</div>
          </div>

          <div class="action-card" @click="fish">
            <div class="action-icon">🎣</div>
            <div class="action-title">钓鱼</div>
            <div class="action-desc">在海边钓鱼获取食物</div>
            <div class="action-time">耗时: 1.5分钟</div>
            <div class="action-req" v-if="!hasFishingRod">
              <el-tag type="warning" size="small">需要钓鱼竿</el-tag>
            </div>
            <div class="action-efficiency" v-else>
              工具加成: x{{ inventoryStore.getGatherEfficiency('fishingRod').toFixed(2) }}
            </div>
          </div>

          <div class="action-card build-card" @click="buildShelter">
            <div class="action-icon">🏠</div>
            <div class="action-title">建造庇护所</div>
            <div class="action-desc">建造一个安全的住所</div>
            <div class="action-cost">需要: 50木材, 30石头, 10纤维</div>
            <div class="cost-check">
              <span :class="{ ok: inventoryStore.getItemCount('material_wood') >= 50 }">木材 {{ inventoryStore.getItemCount('material_wood') }}/50</span>
              <span :class="{ ok: inventoryStore.getItemCount('material_stone') >= 30 }">石头 {{ inventoryStore.getItemCount('material_stone') }}/30</span>
              <span :class="{ ok: inventoryStore.getItemCount('material_fiber') >= 10 }">纤维 {{ inventoryStore.getItemCount('material_fiber') }}/10</span>
            </div>
          </div>

          <div class="action-card build-card" @click="craftStoneAxe">
            <div class="action-icon">🪓</div>
            <div class="action-title">制作石斧</div>
            <div class="action-desc">效率更高的伐木工具</div>
            <div class="action-cost">需要: 20木材, 15石头, 5纤维</div>
            <div class="cost-check">
              <span :class="{ ok: inventoryStore.getItemCount('material_wood') >= 20 }">木材 {{ inventoryStore.getItemCount('material_wood') }}/20</span>
              <span :class="{ ok: inventoryStore.getItemCount('material_stone') >= 15 }">石头 {{ inventoryStore.getItemCount('material_stone') }}/15</span>
              <span :class="{ ok: inventoryStore.getItemCount('material_fiber') >= 5 }">纤维 {{ inventoryStore.getItemCount('material_fiber') }}/5</span>
            </div>
          </div>

          <div class="action-card build-card" @click="craftStonePickaxe">
            <div class="action-icon">⛏️</div>
            <div class="action-title">制作石镐</div>
            <div class="action-desc">效率更高的挖掘工具</div>
            <div class="action-cost">需要: 15木材, 20石头, 5纤维</div>
            <div class="cost-check">
              <span :class="{ ok: inventoryStore.getItemCount('material_wood') >= 15 }">木材 {{ inventoryStore.getItemCount('material_wood') }}/15</span>
              <span :class="{ ok: inventoryStore.getItemCount('material_stone') >= 20 }">石头 {{ inventoryStore.getItemCount('material_stone') }}/20</span>
              <span :class="{ ok: inventoryStore.getItemCount('material_fiber') >= 5 }">纤维 {{ inventoryStore.getItemCount('material_fiber') }}/5</span>
            </div>
          </div>

          <div class="action-card build-card" @click="craftLeatherArmor">
            <div class="action-icon">🦺</div>
            <div class="action-title">制作皮甲</div>
            <div class="action-desc">基础防具，减少探索伤害</div>
            <div class="action-cost">需要: 30纤维, 10木材, 5石头</div>
            <div class="cost-check">
              <span :class="{ ok: inventoryStore.getItemCount('material_fiber') >= 30 }">纤维 {{ inventoryStore.getItemCount('material_fiber') }}/30</span>
              <span :class="{ ok: inventoryStore.getItemCount('material_wood') >= 10 }">木材 {{ inventoryStore.getItemCount('material_wood') }}/10</span>
              <span :class="{ ok: inventoryStore.getItemCount('material_stone') >= 5 }">石头 {{ inventoryStore.getItemCount('material_stone') }}/5</span>
            </div>
          </div>
        </div>
      </div>

      <div class="map-panel">
        <h3>🗺️ 海岛地图</h3>
        <div class="map-container">
          <div class="map-grid">
            <div v-for="(cell, index) in mapGrid" :key="index"
                 :class="['map-cell', cell.type, { explored: cell.explored }]"
                 @click="exploreCell(index)">
              {{ cell.icon }}
              <div class="cell-overlay" v-if="cell.exploring">
                <i class="el-icon-loading"></i>
              </div>
            </div>
          </div>
          <div class="map-legend">
            <div class="legend-item">
              <span class="legend-icon">🌳</span>
              <span>森林</span>
            </div>
            <div class="legend-item">
              <span class="legend-icon">🏔️</span>
              <span>山地</span>
            </div>
            <div class="legend-item">
              <span class="legend-icon">🌊</span>
              <span>海洋</span>
            </div>
            <div class="legend-item">
              <span class="legend-icon">🏠</span>
              <span>营地</span>
            </div>
          </div>
          <div class="exploration-bonus" v-if="inventoryStore.getExplorationBonus > 0">
            <el-tag type="success">探索加成: +{{ Math.round(inventoryStore.getExplorationBonus * 100) }}%</el-tag>
            <el-tag type="warning" v-if="inventoryStore.getDefenseBonus > 0">防御加成: +{{ Math.round(inventoryStore.getDefenseBonus * 100) }}%</el-tag>
          </div>
        </div>
      </div>

      <div class="inventory-panel">
        <h3>🎒 背包</h3>

        <div class="category-tabs">
          <div
            v-for="cat in categories"
            :key="cat.key"
            :class="['category-tab', { active: activeCategory === cat.key }]"
            @click="activeCategory = cat.key"
          >
            {{ cat.icon }} {{ cat.label }}
            <span class="count-badge">{{ getCategoryCount(cat.key) }}</span>
          </div>
        </div>

        <div class="inventory-grid">
          <div
            v-for="invItem in filteredItems"
            :key="invItem.slotIndex"
            class="inventory-item"
            @click="selectItem(invItem)"
            :class="{ selected: selectedItem?.slotIndex === invItem.slotIndex }"
          >
            <div class="item-icon">{{ invItem.item.icon }}</div>
            <div class="item-name">{{ invItem.item.name }}</div>
            <div class="item-quantity" v-if="invItem.item.stackable">x{{ invItem.quantity }}</div>
            <div class="item-durability" v-if="invItem.item.category === 'tool' || invItem.item.category === 'equipment'">
              <el-progress
                :percentage="getDurabilityPercent(invItem.item)"
                :color="getDurabilityColor(invItem.item)"
                :show-text="false"
                :stroke-width="4"
              />
            </div>
          </div>

          <div v-for="i in emptySlots" :key="'empty-' + i" class="inventory-item empty">
            <div class="empty-slot-hint">空</div>
          </div>
        </div>

        <div class="item-actions" v-if="selectedItem">
          <span class="selected-info">
            已选中: {{ selectedItem.item.icon }} {{ selectedItem.item.name }}
            <span v-if="selectedItem.item.description"> - {{ selectedItem.item.description }}</span>
          </span>
          <el-button size="small" type="primary" @click="equipSelectedItem" v-if="canEquipSelected">
            装备
          </el-button>
          <el-button size="small" type="success" @click="repairSelectedItem" v-if="canRepairSelected">
            修复
          </el-button>
          <el-button size="small" type="danger" @click="discardSelectedItem">
            丢弃
          </el-button>
        </div>
      </div>

      <div class="message-log">
        <h3>📜 生存日志</h3>
        <div class="log-list">
          <div v-for="(msg, index) in combinedLog" :key="index" class="log-item">
            <span class="log-time">{{ msg.time }}</span>
            <span class="log-content">{{ msg.content }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import { useInventoryStore } from '../store';

const inventoryStore = useInventoryStore();

const activeCategory = ref('all');
const selectedItem = ref(null);
const isGameOver = ref(false);
let gameTimer = null;

const categories = [
  { key: 'all', label: '全部', icon: '📦' },
  { key: 'food', label: '食物', icon: '🍖' },
  { key: 'material', label: '材料', icon: '🪵' },
  { key: 'tool', label: '工具', icon: '🔧' },
  { key: 'equipment', label: '装备', icon: '⚔️' },
  { key: 'resource', label: '资源', icon: '💧' }
];

const mapGrid = ref([
  { type: 'forest', icon: '🌳', explored: true, exploring: false },
  { type: 'forest', icon: '🌳', explored: true, exploring: false },
  { type: 'mountain', icon: '🏔️', explored: false, exploring: false },
  { type: 'ocean', icon: '🌊', explored: false, exploring: false },
  { type: 'camp', icon: '🏠', explored: true, exploring: false },
  { type: 'forest', icon: '🌳', explored: false, exploring: false },
  { type: 'ocean', icon: '🌊', explored: false, exploring: false },
  { type: 'mountain', icon: '🏔️', explored: false, exploring: false },
  { type: 'forest', icon: '🌳', explored: false, exploring: false }
]);

const messageLog = ref([
  { time: '00:00', content: '你来到了一个荒岛，开始你的生存之旅吧！' }
]);

const foodTotal = computed(() => {
  return inventoryStore.getItemCount('food_berry') +
         inventoryStore.getItemCount('food_fish') * 3 +
         inventoryStore.getItemCount('food_meat') * 5 +
         inventoryStore.getItemCount('food_coconut') * 2;
});

const waterTotal = computed(() => inventoryStore.getItemCount('resource_water'));
const woodTotal = computed(() => inventoryStore.getItemCount('material_wood'));
const stoneTotal = computed(() => inventoryStore.getItemCount('material_stone'));

const hasAxe = computed(() => {
  const tool = inventoryStore.equipped.tool;
  return tool && tool.item.category === 'tool' && tool.item.toolType === 'axe';
});

const hasPickaxe = computed(() => {
  const tool = inventoryStore.equipped.tool;
  return tool && tool.item.category === 'tool' && tool.item.toolType === 'pickaxe';
});

const hasFishingRod = computed(() => {
  const tool = inventoryStore.equipped.tool;
  return tool && tool.item.category === 'tool' && tool.item.toolType === 'fishingRod';
});

const filteredItems = computed(() => {
  if (activeCategory.value === 'all') {
    return [...inventoryStore.items].sort((a, b) => a.slotIndex - b.slotIndex);
  }
  return inventoryStore.items
    .filter(i => i.item.category === activeCategory.value)
    .sort((a, b) => a.slotIndex - b.slotIndex);
});

const emptySlots = computed(() => {
  return Math.max(0, 12 - filteredItems.value.length);
});

const canEquipSelected = computed(() => {
  if (!selectedItem.value) return false;
  const cat = selectedItem.value.item.category;
  return cat === 'tool' || cat === 'equipment';
});

const canRepairSelected = computed(() => {
  if (!selectedItem.value) return false;
  const item = selectedItem.value.item;
  if (item.category !== 'tool' && item.category !== 'equipment') return false;
  return item.durability < item.maxDurability;
});

const combinedLog = computed(() => {
  const all = [
    ...messageLog.value.map(m => ({ ...m, source: 'system' })),
    ...inventoryStore.actionLog.map(m => ({ time: m.time, content: m.message, source: 'inventory' }))
  ];
  return all.slice(0, 20);
});

const getCategoryCount = (category) => {
  if (category === 'all') return inventoryStore.items.length;
  return inventoryStore.items.filter(i => i.item.category === category).length;
};

const getDurabilityPercent = (item) => {
  if (!item.durability || !item.maxDurability) return 100;
  return Math.round((item.durability / item.maxDurability) * 100);
};

const getDurabilityColor = (item) => {
  const percent = getDurabilityPercent(item);
  if (percent > 60) return '#67c23a';
  if (percent > 30) return '#e6a23c';
  return '#f56c6c';
};

const addMessage = (content) => {
  const now = new Date();
  const time = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
  messageLog.value.unshift({ time, content });
  if (messageLog.value.length > 20) {
    messageLog.value.pop();
  }
};

const checkGameActive = () => {
  if (isGameOver.value) {
    ElMessage.warning('游戏已结束，请重新开始！');
    return false;
  }
  return true;
};

const selectItem = (invItem) => {
  if (selectedItem.value?.slotIndex === invItem.slotIndex) {
    selectedItem.value = null;
  } else {
    selectedItem.value = invItem;
  }
};

const equipSelectedItem = () => {
  if (!selectedItem.value) return;
  inventoryStore.equipItem(selectedItem.value.slotIndex);
  selectedItem.value = null;
  ElMessage.success('装备成功');
};

const repairSelectedItem = () => {
  if (!selectedItem.value) return;
  if (inventoryStore.repairItem(selectedItem.value.slotIndex)) {
    ElMessage.success('修复成功');
  }
};

const discardSelectedItem = () => {
  if (!selectedItem.value) return;
  ElMessageBox.confirm(
    `确定要丢弃 ${selectedItem.value.item.name} 吗？`,
    '丢弃物品',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }
  ).then(() => {
    inventoryStore.discardItem(selectedItem.value.slotIndex, selectedItem.value.quantity);
    selectedItem.value = null;
    ElMessage.success('已丢弃');
  }).catch(() => {});
};

const handleEquipSlotClick = (slot) => {
  const equipped = inventoryStore.equipped[slot];
  if (equipped) {
    ElMessageBox.confirm(
      `确定要卸下 ${equipped.item.name} 吗？`,
      '卸下装备',
      {
        confirmButtonText: '卸下',
        cancelButtonText: '取消',
        type: 'info'
      }
    ).then(() => {
      inventoryStore.unequipItem(slot);
    }).catch(() => {});
  }
};

const gatherFood = () => {
  if (!checkGameActive()) return;
  addMessage('开始采集食物...');
  const efficiency = inventoryStore.getGatherEfficiency('huntingKnife');

  setTimeout(() => {
    const baseBerry = Math.floor(Math.random() * 8) + 5;
    const berryAmount = Math.floor(baseBerry * efficiency);
    inventoryStore.addItem('food_berry', berryAmount);

    if (Math.random() < 0.3) {
      const fiberAmount = Math.floor((Math.random() * 3 + 1) * efficiency);
      inventoryStore.addItem('material_fiber', fiberAmount);
    }

    inventoryStore.consumeToolDurability('huntingKnife', 1);
    addMessage(`采集食物完成！获得了野果 x${berryAmount}`);
    ElMessage.success('采集食物完成！');
  }, 3000);
};

const collectWater = () => {
  if (!checkGameActive()) return;
  addMessage('开始收集淡水...');

  setTimeout(() => {
    const amount = Math.floor(Math.random() * 5) + 8;
    inventoryStore.addItem('resource_water', amount);
    addMessage(`收集淡水完成！获得了淡水 x${amount}`);
    ElMessage.success('收集淡水完成！');
  }, 6000);
};

const chopWood = () => {
  if (!checkGameActive()) return;
  if (!hasAxe.value) {
    ElMessage.warning('未装备斧头，效率较低！建议装备斧头提高效率。');
  }
  addMessage('开始砍伐木材...');
  const efficiency = inventoryStore.getGatherEfficiency('axe');

  setTimeout(() => {
    const baseWood = Math.floor(Math.random() * 5) + 8;
    const woodAmount = Math.floor(baseWood * efficiency);
    inventoryStore.addItem('material_wood', woodAmount);

    if (Math.random() < 0.4) {
      const fiberAmount = Math.floor(Math.random() * 4 + 2);
      inventoryStore.addItem('material_fiber', fiberAmount);
    }

    if (hasAxe.value) {
      inventoryStore.consumeToolDurability('axe', 1);
    }

    addMessage(`砍伐木材完成！获得了木材 x${woodAmount}`);
    ElMessage.success('砍伐木材完成！');
  }, 12000);
};

const mineStone = () => {
  if (!checkGameActive()) return;
  if (!hasPickaxe.value) {
    ElMessage.warning('未装备镐子，效率较低！建议装备镐子提高效率。');
  }
  addMessage('开始挖掘石头...');
  const efficiency = inventoryStore.getGatherEfficiency('pickaxe');

  setTimeout(() => {
    const baseStone = Math.floor(Math.random() * 4) + 6;
    const stoneAmount = Math.floor(baseStone * efficiency);
    inventoryStore.addItem('material_stone', stoneAmount);

    if (Math.random() < 0.1) {
      inventoryStore.addItem('material_iron', 1);
      addMessage('发现了稀有铁矿！');
    }

    if (hasPickaxe.value) {
      inventoryStore.consumeToolDurability('pickaxe', 1);
    }

    addMessage(`挖掘石头完成！获得了石头 x${stoneAmount}`);
    ElMessage.success('挖掘石头完成！');
  }, 18000);
};

const gatherFiber = () => {
  if (!checkGameActive()) return;
  addMessage('开始采集纤维...');

  setTimeout(() => {
    const amount = Math.floor(Math.random() * 6) + 5;
    inventoryStore.addItem('material_fiber', amount);
    addMessage(`采集纤维完成！获得了纤维 x${amount}`);
    ElMessage.success('采集纤维完成！');
  }, 4500);
};

const fish = () => {
  if (!checkGameActive()) return;
  if (!hasFishingRod.value) {
    ElMessage.error('需要装备钓鱼竿才能钓鱼！');
    return;
  }
  addMessage('开始钓鱼...');
  const efficiency = inventoryStore.getGatherEfficiency('fishingRod');

  setTimeout(() => {
    const success = Math.random() < 0.7;
    if (success) {
      const fishAmount = Math.floor((Math.random() * 3 + 1) * efficiency);
      inventoryStore.addItem('food_fish', fishAmount);
      addMessage(`钓鱼成功！获得了鱼 x${fishAmount}`);
      ElMessage.success('钓鱼成功！');
    } else {
      addMessage('没有鱼上钩...');
      ElMessage.info('没有鱼上钩...');
    }

    inventoryStore.consumeToolDurability('fishingRod', 1);
    inventoryStore.consumeEquipmentDurability('weapon', 0);
  }, 9000);
};

const buildShelter = () => {
  if (!checkGameActive()) return;
  const requirements = [
    { itemId: 'material_wood', quantity: 50 },
    { itemId: 'material_stone', quantity: 30 },
    { itemId: 'material_fiber', quantity: 10 }
  ];

  if (!inventoryStore.hasItems(requirements)) {
    ElMessage.error('材料不足，无法建造庇护所！');
    return;
  }

  ElMessageBox.confirm(
    '确定要建造庇护所吗？将消耗大量材料。',
    '建造庇护所',
    {
      confirmButtonText: '建造',
      cancelButtonText: '取消',
      type: 'info'
    }
  ).then(() => {
    inventoryStore.removeItems(requirements);
    addMessage('开始建造庇护所...');

    setTimeout(() => {
      addMessage('庇护所建造完成！你现在有了一个安全的住所。');
      ElMessage.success('庇护所建造完成！');
    }, 30000);
  }).catch(() => {});
};

const craftStoneAxe = () => {
  if (!checkGameActive()) return;
  const requirements = [
    { itemId: 'material_wood', quantity: 20 },
    { itemId: 'material_stone', quantity: 15 },
    { itemId: 'material_fiber', quantity: 5 }
  ];

  if (!inventoryStore.hasItems(requirements)) {
    ElMessage.error('材料不足，无法制作石斧！');
    return;
  }

  inventoryStore.removeItems(requirements);
  addMessage('开始制作石斧...');

  setTimeout(() => {
    inventoryStore.addItem('tool_stone_axe', 1);
    addMessage('石斧制作完成！');
    ElMessage.success('石斧制作完成！');
  }, 12000);
};

const craftStonePickaxe = () => {
  if (!checkGameActive()) return;
  const requirements = [
    { itemId: 'material_wood', quantity: 15 },
    { itemId: 'material_stone', quantity: 20 },
    { itemId: 'material_fiber', quantity: 5 }
  ];

  if (!inventoryStore.hasItems(requirements)) {
    ElMessage.error('材料不足，无法制作石镐！');
    return;
  }

  inventoryStore.removeItems(requirements);
  addMessage('开始制作石镐...');

  setTimeout(() => {
    inventoryStore.addItem('tool_stone_pickaxe', 1);
    addMessage('石镐制作完成！');
    ElMessage.success('石镐制作完成！');
  }, 12000);
};

const craftLeatherArmor = () => {
  if (!checkGameActive()) return;
  const requirements = [
    { itemId: 'material_fiber', quantity: 30 },
    { itemId: 'material_wood', quantity: 10 },
    { itemId: 'material_stone', quantity: 5 }
  ];

  if (!inventoryStore.hasItems(requirements)) {
    ElMessage.error('材料不足，无法制作皮甲！');
    return;
  }

  inventoryStore.removeItems(requirements);
  addMessage('开始制作皮甲...');

  setTimeout(() => {
    inventoryStore.addItem('equip_leather_armor', 1);
    addMessage('皮甲制作完成！');
    ElMessage.success('皮甲制作完成！');
  }, 15000);
};

const exploreCell = (index) => {
  if (!checkGameActive()) return;
  const cell = mapGrid.value[index];
  if (cell.explored) {
    ElMessage.info('这个区域已经探索过了');
    return;
  }
  if (cell.exploring) {
    ElMessage.info('这个区域正在探索中');
    return;
  }

  if (inventoryStore.getTotalWeight < 5) {
    ElMessage.warning('背包太空了！至少携带一些物资再去探索吧。');
    return;
  }

  if (!inventoryStore.equipped.tool && !inventoryStore.equipped.weapon) {
    ElMessage.warning('探索建议装备工具或武器，空手探索风险更高！');
  }

  ElMessageBox.confirm(
    `确定要探索这个区域吗？可能会遇到危险或发现资源。当前探索加成: +${Math.round(inventoryStore.getExplorationBonus * 100)}%`,
    '探索未知区域',
    {
      confirmButtonText: '开始探索',
      cancelButtonText: '取消',
      type: 'warning'
    }
  ).then(() => {
    cell.exploring = true;
    addMessage(`开始探索${cell.icon}区域...`);

    setTimeout(() => {
      cell.explored = true;
      cell.exploring = false;

      const bonus = 1 + inventoryStore.getExplorationBonus;
      const defense = inventoryStore.getDefenseBonus;
      const random = Math.random();

      if (random < 0.3) {
        const foodGain = Math.floor((Math.floor(Math.random() * 20) + 10) * bonus);
        inventoryStore.addItem('food_berry', foodGain);
        if (Math.random() < 0.3) {
          inventoryStore.addItem('food_coconut', Math.floor(3 * bonus));
        }
        addMessage(`探索发现了食物！获得野果 x${foodGain}`);
        ElMessage.success(`探索发现了食物！获得野果 x${foodGain}`);
      } else if (random < 0.55) {
        const woodGain = Math.floor((Math.floor(Math.random() * 15) + 5) * bonus);
        inventoryStore.addItem('material_wood', woodGain);
        const fiberGain = Math.floor((Math.floor(Math.random() * 8) + 3) * bonus);
        inventoryStore.addItem('material_fiber', fiberGain);
        addMessage(`探索发现了资源！获得木材 x${woodGain}，纤维 x${fiberGain}`);
        ElMessage.success(`探索发现了资源！获得木材 x${woodGain}，纤维 x${fiberGain}`);
      } else if (random < 0.75) {
        const stoneGain = Math.floor((Math.floor(Math.random() * 10) + 5) * bonus);
        inventoryStore.addItem('material_stone', stoneGain);
        if (Math.random() < 0.2) {
          inventoryStore.addItem('material_iron', 1);
          addMessage('发现了稀有铁矿！');
        }
        addMessage(`探索发现了矿物！获得石头 x${stoneGain}`);
        ElMessage.success(`探索发现了矿物！获得石头 x${stoneGain}`);
      } else {
        const damage = Math.max(1, Math.floor(10 * (1 - defense)));
        const waterLoss = Math.max(1, Math.floor(10 * (1 - defense)));

        const foodItems = ['food_berry', 'food_fish', 'food_meat', 'food_coconut'];
        let foodRemoved = 0;
        for (const foodId of foodItems) {
          const count = inventoryStore.getItemCount(foodId);
          if (count > 0) {
            const toRemove = Math.min(count, damage - foodRemoved);
            if (toRemove > 0) {
              inventoryStore.removeItem(foodId, toRemove);
              foodRemoved += toRemove;
            }
          }
          if (foodRemoved >= damage) break;
        }

        const waterCount = inventoryStore.getItemCount('resource_water');
        const waterToRemove = Math.min(waterCount, waterLoss);
        if (waterToRemove > 0) {
          inventoryStore.removeItem('resource_water', waterToRemove);
        }

        if (inventoryStore.equipped.armor) {
          inventoryStore.consumeEquipmentDurability('armor', 2);
        }

        addMessage(`探索遇到了危险！损失了 ${foodRemoved} 食物和 ${waterToRemove} 水`);
        ElMessage.warning(`探索遇到了危险！损失了 ${foodRemoved} 食物和 ${waterToRemove} 水`);
      }
    }, 5000);
  }).catch(() => {
    addMessage('取消了探索');
  });
};

const consumeResources = () => {
  if (isGameOver.value) return;

  let foodConsumed = 0;
  let waterConsumed = 0;

  const priorityFoods = ['food_berry', 'food_coconut', 'food_fish', 'food_meat'];
  for (const foodId of priorityFoods) {
    const count = inventoryStore.getItemCount(foodId);
    if (count > 0 && foodConsumed < 5) {
      const need = 5 - foodConsumed;
      const remove = Math.min(count, need);
      inventoryStore.removeItem(foodId, remove);
      foodConsumed += remove;
    }
  }

  const waterCount = inventoryStore.getItemCount('resource_water');
  if (waterCount > 0) {
    const remove = Math.min(waterCount, 5);
    inventoryStore.removeItem('resource_water', remove);
    waterConsumed += remove;
  }

  addMessage(`消耗了 ${foodConsumed} 食物和 ${waterConsumed} 水`);

  if (foodConsumed < 5 || waterConsumed < 5) {
    handleGameOver();
  }
};

const handleGameOver = () => {
  if (isGameOver.value) return;

  isGameOver.value = true;
  if (gameTimer) {
    clearInterval(gameTimer);
    gameTimer = null;
  }

  addMessage('💀 游戏结束：食物或水已耗尽！');

  ElMessageBox.alert(
    '你的食物或水耗尽了，游戏结束！',
    '游戏结束',
    {
      confirmButtonText: '重新开始',
      type: 'error',
      closeOnClickModal: false,
      closeOnPressEscape: false,
      showClose: false
    }
  ).then(() => {
    restartGame();
  }).catch(() => {
    restartGame();
  });
};

const restartGame = () => {
  isGameOver.value = false;

  inventoryStore.resetInventory();

  messageLog.value = [
    { time: '00:00', content: '你来到了一个荒岛，开始你的生存之旅吧！' }
  ];

  mapGrid.value = [
    { type: 'forest', icon: '🌳', explored: true, exploring: false },
    { type: 'forest', icon: '🌳', explored: true, exploring: false },
    { type: 'mountain', icon: '🏔️', explored: false, exploring: false },
    { type: 'ocean', icon: '🌊', explored: false, exploring: false },
    { type: 'camp', icon: '🏠', explored: true, exploring: false },
    { type: 'forest', icon: '🌳', explored: false, exploring: false },
    { type: 'ocean', icon: '🌊', explored: false, exploring: false },
    { type: 'mountain', icon: '🏔️', explored: false, exploring: false },
    { type: 'forest', icon: '🌳', explored: false, exploring: false }
  ];

  selectedItem.value = null;
  activeCategory.value = 'all';

  addMessage('欢迎来到海岛生存游戏！');
  addMessage('提示：装备工具可以大幅提高采集效率，注意工具耐久哦！');

  startGameTimer();
};

const startGameTimer = () => {
  if (gameTimer) {
    clearInterval(gameTimer);
    gameTimer = null;
  }
  gameTimer = setInterval(consumeResources, 60000);
};

onMounted(() => {
  addMessage('欢迎来到海岛生存游戏！');
  addMessage('提示：装备工具可以大幅提高采集效率，注意工具耐久哦！');
  startGameTimer();
});

onUnmounted(() => {
  if (gameTimer) {
    clearInterval(gameTimer);
    gameTimer = null;
  }
});
</script>

<style scoped>
.island-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
}

.island-header {
  text-align: center;
  color: white;
  margin-bottom: 30px;
}

.island-header h1 {
  font-size: 48px;
  margin: 0 0 10px 0;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
}

.island-header p {
  font-size: 18px;
  margin: 0;
  opacity: 0.9;
}

.island-main {
  max-width: 1400px;
  margin: 0 auto;
}

.stats-panel {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 15px;
  margin-bottom: 20px;
}

.stat-card {
  background: white;
  border-radius: 12px;
  padding: 15px 20px;
  display: flex;
  align-items: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.stat-icon {
  font-size: 40px;
  margin-right: 15px;
}

.stat-content {
  flex: 1;
}

.stat-number {
  font-size: 26px;
  font-weight: bold;
  color: #333;
  margin-bottom: 4px;
}

.stat-label {
  font-size: 13px;
  color: #666;
}

.equipment-panel {
  background: white;
  border-radius: 12px;
  padding: 20px 30px;
  margin-bottom: 20px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.equipment-panel h3 {
  margin: 0 0 15px 0;
  font-size: 20px;
  color: #333;
}

.equipment-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 15px;
}

.equip-slot {
  background: #f8f9fa;
  border-radius: 10px;
  padding: 12px;
  border: 2px dashed #ddd;
  cursor: pointer;
  transition: all 0.3s ease;
  min-height: 100px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.equip-slot.active {
  border: 2px solid #67c23a;
  background: #f0f9eb;
}

.equip-slot:hover {
  border-color: #409eff;
}

.slot-label {
  font-size: 12px;
  color: #999;
  margin-bottom: 6px;
  font-weight: bold;
}

.slot-content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
}

.slot-icon {
  font-size: 28px;
}

.slot-name {
  font-size: 14px;
  font-weight: bold;
  color: #333;
}

.durability-bar {
  width: 100%;
  margin: 4px 0;
}

.efficiency-tag,
.bonus-tag {
  font-size: 11px;
  padding: 2px 6px;
  border-radius: 4px;
  background: #ecf5ff;
  color: #409eff;
}

.slot-empty {
  text-align: center;
  color: #bbb;
  font-size: 14px;
  padding: 15px 0;
}

.actions-panel {
  background: white;
  border-radius: 12px;
  padding: 20px 30px;
  margin-bottom: 20px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.actions-panel h3 {
  margin: 0 0 15px 0;
  font-size: 20px;
  color: #333;
}

.action-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 15px;
}

.action-card {
  background: #f8f9fa;
  border-radius: 10px;
  padding: 15px;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 2px solid transparent;
}

.action-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 14px rgba(0, 0, 0, 0.1);
  border-color: #667eea;
}

.action-card.build-card {
  background: #fdf6ec;
}

.action-card.build-card:hover {
  border-color: #e6a23c;
}

.action-icon {
  font-size: 36px;
  margin-bottom: 8px;
}

.action-title {
  font-size: 16px;
  font-weight: bold;
  color: #333;
  margin-bottom: 6px;
}

.action-desc {
  font-size: 12px;
  color: #666;
  margin-bottom: 6px;
  line-height: 1.4;
}

.action-time,
.action-cost {
  font-size: 11px;
  color: #999;
}

.action-efficiency {
  font-size: 11px;
  color: #67c23a;
  margin-top: 4px;
  font-weight: bold;
}

.action-req {
  margin-top: 4px;
}

.cost-check {
  margin-top: 6px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.cost-check span {
  font-size: 11px;
  color: #f56c6c;
}

.cost-check span.ok {
  color: #67c23a;
}

.map-panel {
  background: white;
  border-radius: 12px;
  padding: 20px 30px;
  margin-bottom: 20px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.map-panel h3 {
  margin: 0 0 15px 0;
  font-size: 20px;
  color: #333;
}

.map-container {
  text-align: center;
}

.map-grid {
  display: grid;
  grid-template-columns: repeat(3, 90px);
  gap: 10px;
  justify-content: center;
  margin-bottom: 20px;
}

.map-cell {
  width: 90px;
  height: 90px;
  background: #f0f0f0;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 36px;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 2px solid #ddd;
  position: relative;
}

.map-cell:hover {
  transform: scale(1.05);
  border-color: #667eea;
}

.map-cell.explored {
  background: #e8f4fa;
  border-color: #409eff;
}

.cell-overlay {
  position: absolute;
  inset: 0;
  background: rgba(255, 255, 255, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  font-size: 20px;
  color: #409eff;
}

.map-legend {
  display: flex;
  justify-content: center;
  gap: 25px;
  flex-wrap: wrap;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: #666;
}

.legend-icon {
  font-size: 22px;
}

.exploration-bonus {
  margin-top: 15px;
  display: flex;
  justify-content: center;
  gap: 10px;
}

.inventory-panel {
  background: white;
  border-radius: 12px;
  padding: 20px 30px;
  margin-bottom: 20px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.inventory-panel h3 {
  margin: 0 0 15px 0;
  font-size: 20px;
  color: #333;
}

.category-tabs {
  display: flex;
  gap: 8px;
  margin-bottom: 15px;
  flex-wrap: wrap;
}

.category-tab {
  padding: 6px 14px;
  border-radius: 20px;
  background: #f0f0f0;
  cursor: pointer;
  font-size: 13px;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 5px;
}

.category-tab:hover {
  background: #e0e0e0;
}

.category-tab.active {
  background: #409eff;
  color: white;
}

.count-badge {
  background: rgba(0, 0, 0, 0.15);
  padding: 1px 7px;
  border-radius: 10px;
  font-size: 11px;
}

.category-tab.active .count-badge {
  background: rgba(255, 255, 255, 0.3);
}

.inventory-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(90px, 1fr));
  gap: 10px;
  margin-bottom: 15px;
}

.inventory-item {
  background: #f8f9fa;
  border-radius: 8px;
  padding: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
  border: 2px solid transparent;
  text-align: center;
  min-height: 95px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
}

.inventory-item:hover {
  border-color: #409eff;
  background: #ecf5ff;
}

.inventory-item.selected {
  border-color: #409eff;
  background: #ecf5ff;
  box-shadow: 0 0 0 2px rgba(64, 158, 255, 0.3);
}

.inventory-item.empty {
  background: #fafafa;
  border: 2px dashed #e0e0e0;
  cursor: default;
}

.inventory-item.empty:hover {
  border-color: #e0e0e0;
  background: #fafafa;
}

.empty-slot-hint {
  color: #ccc;
  font-size: 12px;
}

.item-icon {
  font-size: 30px;
  margin-bottom: 3px;
}

.item-name {
  font-size: 11px;
  color: #333;
  word-break: break-all;
  line-height: 1.2;
}

.item-quantity {
  position: absolute;
  top: 4px;
  right: 6px;
  background: #409eff;
  color: white;
  font-size: 10px;
  padding: 1px 5px;
  border-radius: 8px;
  font-weight: bold;
}

.item-durability {
  width: 100%;
  margin-top: 4px;
}

.item-actions {
  background: #f8f9fa;
  border-radius: 8px;
  padding: 12px 15px;
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.selected-info {
  flex: 1;
  font-size: 13px;
  color: #666;
  min-width: 200px;
}

.message-log {
  background: white;
  border-radius: 12px;
  padding: 20px 30px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.message-log h3 {
  margin: 0 0 15px 0;
  font-size: 20px;
  color: #333;
}

.log-list {
  max-height: 250px;
  overflow-y: auto;
  border: 1px solid #eee;
  border-radius: 8px;
  padding: 8px;
}

.log-item {
  display: flex;
  margin-bottom: 6px;
  padding: 6px 8px;
  background: #f8f9fa;
  border-radius: 4px;
  font-size: 13px;
}

.log-time {
  font-weight: bold;
  color: #409eff;
  margin-right: 10px;
  min-width: 55px;
  flex-shrink: 0;
}

.log-content {
  flex: 1;
  color: #666;
  word-break: break-all;
}

@media (max-width: 768px) {
  .island-header h1 {
    font-size: 32px;
  }

  .stats-panel {
    grid-template-columns: repeat(2, 1fr);
  }

  .action-grid {
    grid-template-columns: 1fr;
  }

  .map-grid {
    grid-template-columns: repeat(3, 70px);
  }

  .map-cell {
    width: 70px;
    height: 70px;
    font-size: 28px;
  }
}
</style>
