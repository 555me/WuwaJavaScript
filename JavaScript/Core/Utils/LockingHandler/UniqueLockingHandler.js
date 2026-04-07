"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.UniqueLockingHandler = void 0;
class UniqueLockingHandler {
    constructor() {
        this.e3C = new Set
    }
    Lock(s) {
        this.e3C.has(s) || this.e3C.add(s)
    }
    Unlock(s) {
        this.e3C.has(s) && this.e3C.delete(s)
    }
    IsLocked() {
        return 0 < this.e3C.size
    }
    IsUnlocked() {
        return this.e3C.size <= 0
    }
    HasLock(s) {
        return this.e3C.has(s)
    }
    Clear() {
        this.e3C.clear()
    }
}
exports.UniqueLockingHandler = UniqueLockingHandler;
//# sourceMappingURL=UniqueLockingHandler.js.map