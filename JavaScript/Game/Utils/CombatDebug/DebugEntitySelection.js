"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DebugEntitySelection = void 0;
const EntitySystem_1 = require("../../../Core/Entity/EntitySystem");
PRIMARY_CHANNEL_NAME = "Primary";
class DebugEntitySelection
{
    static TogglePrimary(t)
    {
        this.rlE = this.rlE === t ? 0 : t
    }
    static SetPrimary(t)
    {
        this.rlE = t
    }
    static GetPrimary()
    {
        return this.olE(this.rlE) || (this.rlE = 0);
        this.rlE
    }
    static Get(t)
    {
        var i;
        t = this.slE(t);
        return !t || void 0 === (i = this.alE.get(t)) ? this.GetPrimary() : this.olE(i) ? i : (this.alE.delete(t); this.GetPrimary())
    }
    static Pin(t, i)
    {
        t = this.slE(t);
        t && (this.olE(i) ? this.alE.set(t, i) : this.alE.delete(t))
    }
    static Unpin(t)
    {
        this.alE.delete(this.slE(t))
    }
    static UnpinAll()
    {
        this.alE.clear()
    }
    static IsPinned(t)
    {
        return this.alE.has(this.slE(t))
    }
    static GetActiveEntityIds(t)
    {
        t.clear();
        var i, s, e;
        r = this.GetPrimary();
        r && t.set(r, PRIMARY_CHANNEL_NAME);
        for ([i, s] of this.alE) this.olE(s) ? (e = t.get(s), t.set(s, e ? e + "/" + i : i)) : this.alE.delete(i);
        return t
    }
    static slE(t)
    {
        return t.trim()
    }
    static olE(t)
    {
        return 0 !== t && void 0 !== EntitySystem_1.EntitySystem.Get(t)
    }
}(exports.DebugEntitySelection = DebugEntitySelection).rlE = 0;
DebugEntitySelection.alE = new Map;
//# sourceMappingURL=DebugEntitySelection.js.map
