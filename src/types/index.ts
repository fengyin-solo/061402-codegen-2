// 全局类型定义

export type ItemCategory = 'food' | 'material' | 'tool' | 'equipment' | 'resource';

export type EquipSlot = 'weapon' | 'tool' | 'armor' | 'accessory';

export interface BaseItem {
  id: string;
  name: string;
  icon: string;
  category: ItemCategory;
  description: string;
  stackable: boolean;
  maxStack: number;
}

export interface ToolItem extends BaseItem {
  category: 'tool';
  durability: number;
  maxDurability: number;
  efficiency: number;
  toolType: 'axe' | 'pickaxe' | 'fishingRod' | 'huntingKnife';
}

export interface EquipmentItem extends BaseItem {
  category: 'equipment';
  equipSlot: EquipSlot;
  durability: number;
  maxDurability: number;
  bonus: {
    gatherBonus?: number;
    defenseBonus?: number;
    explorationBonus?: number;
  };
}

export interface InventoryItem {
  item: BaseItem | ToolItem | EquipmentItem;
  quantity: number;
  slotIndex: number;
}

export interface EquippedItems {
  weapon: InventoryItem | null;
  tool: InventoryItem | null;
  armor: InventoryItem | null;
  accessory: InventoryItem | null;
}

export interface InventoryState {
  items: InventoryItem[];
  equipped: EquippedItems;
  maxSlots: number;
  carryCapacity: number;
  currentWeight: number;
}

export interface BuildRequirement {
  itemId: string;
  quantity: number;
  equipped?: boolean;
}

export interface User {
  id: number;
  username: string;
  email: string;
  role: 'admin' | 'editor' | 'viewer';
  status: 'active' | 'inactive' | 'pending';
  createdAt: string;
  updatedAt: string;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  category: string;
  status: 'active' | 'inactive';
  createdAt: string;
  updatedAt: string;
}

export interface Order {
  id: number;
  userId: number;
  orderNumber: string;
  totalAmount: number;
  status: 'pending' | 'paid' | 'shipped' | 'delivered' | 'cancelled';
  items: OrderItem[];
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  id: number;
  productId: number;
  quantity: number;
  price: number;
  productName: string;
}

export interface PaginationParams {
  page: number;
  pageSize: number;
  keyword?: string;
  status?: string;
}

export interface PaginationResult<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface ApiResponse<T = any> {
  code: number;
  message: string;
  data: T;
}

export interface DashboardStats {
  totalUsers: number;
  totalProducts: number;
  totalOrders: number;
  totalRevenue: number;
  recentOrders: Order[];
  topProducts: Product[];
}