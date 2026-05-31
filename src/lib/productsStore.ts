/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  collection, 
  getDocs, 
  doc, 
  setDoc, 
  deleteDoc,
  serverTimestamp
} from "firebase/firestore";
import { db, isFirebaseReady, handleFirestoreError, OperationType } from "./firebase";
import { Product } from "../types";
import { DEFAULT_PRODUCTS } from "../data/catalogDefaults";

const LOCAL_STORAGE_KEY = "ghar_ki_delight_catalog";

/**
 * Normalizes Firestore timestamps into standard dates/strings.
 */
function parseProductDoc(id: string, data: any): Product {
  return {
    id,
    nameEn: data.nameEn || "",
    nameHi: data.nameHi || "",
    price: Number(data.price) || 0,
    category: data.category || "stationery",
    imageUrl: data.imageUrl || "",
    description: data.description || "",
    createdAt: data.createdAt ? (data.createdAt.seconds ? new Date(data.createdAt.seconds * 1000).toISOString() : data.createdAt) : undefined,
  };
}

/**
 * Loads products from Firestore or local localStorage fallback.
 */
export async function fetchProducts(): Promise<Product[]> {
  if (isFirebaseReady && db) {
    const productsPath = "products";
    try {
      const querySnapshot = await getDocs(collection(db, productsPath));
      
      // If the online collection is totally empty, seed it with DEFAULT_PRODUCTS
      if (querySnapshot.empty) {
        console.log("Firestore catalog is empty. Seeding with default products...");
        for (const item of DEFAULT_PRODUCTS) {
          const productRef = doc(db, productsPath, item.id);
          await setDoc(productRef, {
            nameEn: item.nameEn,
            nameHi: item.nameHi,
            price: item.price,
            category: item.category,
            imageUrl: item.imageUrl,
            description: item.description,
            createdAt: serverTimestamp()
          });
        }
        // Fetch again after seeding
        const freshSnapshot = await getDocs(collection(db, productsPath));
        return freshSnapshot.docs.map(doc => parseProductDoc(doc.id, doc.data()));
      }

      return querySnapshot.docs.map(doc => parseProductDoc(doc.id, doc.data()));
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, productsPath);
    }
  } else {
    // Falls back to LocalStorage
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!saved) {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(DEFAULT_PRODUCTS));
      return DEFAULT_PRODUCTS;
    }
    try {
      return JSON.parse(saved);
    } catch {
      return DEFAULT_PRODUCTS;
    }
  }
}

/**
 * Saves or updates a product inside the active store layer.
 */
export async function saveProduct(product: Product): Promise<Product> {
  const pId = product.id || `prod_${Date.now()}`;
  const preparedProduct: Product = {
    ...product,
    id: pId,
    createdAt: product.createdAt || new Date().toISOString()
  };

  if (isFirebaseReady && db) {
    const docPath = `products/${pId}`;
    try {
      const productRef = doc(db, "products", pId);
      await setDoc(productRef, {
        nameEn: preparedProduct.nameEn,
        nameHi: preparedProduct.nameHi,
        price: preparedProduct.price,
        category: preparedProduct.category,
        imageUrl: preparedProduct.imageUrl || "",
        description: preparedProduct.description || "",
        createdAt: serverTimestamp()
      });
      return preparedProduct;
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, docPath);
    }
  } else {
    // Save to local storage
    const currentList = await fetchProducts();
    const index = currentList.findIndex(p => p.id === pId);
    if (index >= 0) {
      currentList[index] = preparedProduct;
    } else {
      currentList.push(preparedProduct);
    }
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(currentList));
    return preparedProduct;
  }
}

/**
 * Deletes a product by ID.
 */
export async function removeProduct(productId: string): Promise<void> {
  if (isFirebaseReady && db) {
    const docPath = `products/${productId}`;
    try {
      await deleteDoc(doc(db, "products", productId));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, docPath);
    }
  } else {
    // Delete from local storage
    const currentList = await fetchProducts();
    const filtered = currentList.filter(p => p.id !== productId);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(filtered));
  }
}

/**
 * Resets the catalog store back to factory defaults.
 */
export async function resetCatalogStore(): Promise<Product[]> {
  if (isFirebaseReady && db) {
    try {
      // Fetch currently existing ones to delete them first (simplistic deletion)
      const querySnapshot = await getDocs(collection(db, "products"));
      for (const d of querySnapshot.docs) {
        await deleteDoc(doc(db, "products", d.id));
      }
      
      // Seed again
      for (const item of DEFAULT_PRODUCTS) {
        await setDoc(doc(db, "products", item.id), {
          nameEn: item.nameEn,
          nameHi: item.nameHi,
          price: item.price,
          category: item.category,
          imageUrl: item.imageUrl,
          description: item.description,
          createdAt: serverTimestamp()
        });
      }
      return DEFAULT_PRODUCTS;
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, "products");
    }
  } else {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(DEFAULT_PRODUCTS));
    return DEFAULT_PRODUCTS;
  }
}
