import ProductsBoxModels from "./models/ProductsBox.model.js";
import BoxInventoryModule from "./models/BoxInventory.model.js";
import ProductModel from "./models/Product.model.js";

const product_1 = new ProductModel('milk', 20);
const ProductBox_1 = new ProductsBoxModels('milk box', 6, 12);
const BoxInventory_1 = new BoxInventoryModule('Inventory One');

console.log(product_1.infos,ProductBox_1.infos,BoxInventory_1.infos);
