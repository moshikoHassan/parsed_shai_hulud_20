// Module Helper Functions - deobfuscated from file_1.js
// These functions provide a custom module system similar to CommonJS/ES modules

/**
 * Object.create - Creates a new object with specified prototype
 */
const objectCreate = Object.create;

/**
 * Object.getPrototypeOf - Gets the prototype of an object
 */
const getPrototypeOf = Object.getPrototypeOf;

/**
 * Object.defineProperty - Defines a new property on an object
 */
const defineProperty = Object.defineProperty;

/**
 * Object.getOwnPropertyNames - Gets all own property names of an object
 */
const getOwnPropertyNames = Object.getOwnPropertyNames;

/**
 * Object.prototype.hasOwnProperty - Checks if object has own property
 */
const hasOwnProperty = Object.prototype.hasOwnProperty;

/**
 * Creates a module wrapper that proxies properties from source to target
 * This is used to create ES module-like exports from CommonJS-style modules
 * 
 * @param {Object} source - Source object to wrap
 * @param {boolean} forceDefault - Force creation of default export
 * @param {Object} target - Target object (optional, created if not provided)
 * @returns {Object} Wrapped module object
 */
function createModuleWrapper(source, forceDefault, target) {
  // Create target object with same prototype as source
  target = source != null ? objectCreate(getPrototypeOf(source)) : {};
  
  // Create default export if needed
  const wrapped = forceDefault || !source || !source.__esModule 
    ? defineProperty(target, "default", {
        value: source,
        enumerable: true
      })
    : target;
  
  // Copy all properties from source to target as getters
  for (const propName of getOwnPropertyNames(source)) {
    if (!hasOwnProperty.call(wrapped, propName)) {
      defineProperty(wrapped, propName, {
        get: () => source[propName],
        enumerable: true
      });
    }
  }
  
  return wrapped;
}

/**
 * Creates a module factory function (similar to CommonJS module pattern)
 * This function creates a lazy-loaded module with exports
 * 
 * @param {Function} factory - Factory function that receives (module, exports)
 * @returns {Function} Module getter function that returns exports
 */
function createModule(factory) {
  return () => {
    let module = null;
    if (!module) {
      module = {
        exports: {}
      };
      factory(module.exports, module);
    }
    return module.exports;
  };
}

/**
 * Defines getter properties on an object
 * Creates getter/setter pairs for properties
 * 
 * @param {Object} target - Target object
 * @param {Object} getters - Object mapping property names to getter functions
 */
function defineGetters(target, getters) {
  for (const propName in getters) {
    defineProperty(target, propName, {
      get: getters[propName],
      enumerable: true,
      configurable: true,
      set: (value) => {
        getters[propName] = () => value;
      }
    });
  }
}

/**
 * Lazy initialization function
 * Executes initializer only once and caches the result
 * 
 * @param {Function} initializer - Function to initialize (called only once)
 * @param {any} cached - Cached value (optional)
 * @returns {Function} Getter function that returns cached value
 */
function lazyInit(initializer, cached) {
  return () => {
    if (initializer && (cached = initializer(initializer = null)), cached);
    return cached;
  };
}

/**
 * Module require function (uses import.meta.require)
 */
const requireModule = import.meta.require;

// Export all helper functions
export {
  objectCreate,
  getPrototypeOf,
  defineProperty,
  getOwnPropertyNames,
  hasOwnProperty,
  createModuleWrapper,
  createModule,
  defineGetters,
  lazyInit,
  requireModule
};

// Also export with original names for compatibility
export {
  objectCreate as rL0,
  getPrototypeOf as sL0,
  defineProperty as KI,
  getOwnPropertyNames as eL0,
  hasOwnProperty as OM0,
  createModuleWrapper as a,
  createModule as y,
  defineGetters as e1,
  lazyInit as _0,
  requireModule as e
};

