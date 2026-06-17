"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.UniqueLockingHandler = void 0;
class UniqueLockingHandler
{

    constructor()
    {

        this.D6C = new Set
    }
    Lock(s)
    {

        this.D6C.has(s) || this.D6C.add(s)
    }
    Unlock(s)
    {

        this.D6C.has(s) && this.D6C.delete(s)
    }
    IsLocked()
    {

        return 0 < this.D6C.size
    }
    IsUnlocked()
    {

        return this.D6C.size <= 0
    }
    HasLock(s)
    {

        return this.D6C.has(s)
    }
    Clear()
    {

        this.D6C.clear()
    }
}
exports.UniqueLockingHandler = UniqueLockingHandler;
//# sourceMappingURL=UniqueLockingHandler.js.map
