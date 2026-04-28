"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DropCatchGameplayCollisionMgr = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log"),
    DropCatchGameplayBaseMgr_1 = require("./DropCatchGameplayBaseMgr");
class DropCatchGameplayCollisionMgr extends DropCatchGameplayBaseMgr_1.DropCatchGameplayBaseMgr {
    constructor() {
        super(...arguments), this.FWg = [], this.NWg = new Set
    }
    Init() {
        this.FWg.length = 0, this.NWg.clear()
    }
    OnTick(s) {
        this.VWg()
    }
    VWg() {
        var s = this.Context.GetGameplayRoleMgr().GetRole();
        if (s) {
            var t = s.GetBowlBounds(),
                o = s.GetRoleBounds();
            this.FWg.length = 0;
            for (const i of this.NWg) {
                var e = this.Context.GetGameplayDropItemMgr().GetDropItem(i);
                e && (e = e.GetItemBounds(), this.uye(t, e) || this.uye(o, e)) && this.FWg.push(i)
            }
            for (const r of this.FWg) this.Context.GetGameplayDropItemMgr().GetDropItem(r)?.OnCollision(s)
        } else Log_1.Log.CheckError() && Log_1.Log.Error("DropCatch", 87, "Role is null")
    }
    uye(s, t) {
        return s.Left <= t.Right && s.Right >= t.Left && s.Bottom <= t.Top && s.Top >= t.Bottom
    }
    AddCheckCollisionDropItemInstanceId(s) {
        this.NWg.add(s)
    }
    RemoveCheckCollisionDropItemInstanceId(s) {
        this.NWg.delete(s)
    }
}
exports.DropCatchGameplayCollisionMgr = DropCatchGameplayCollisionMgr;
//# sourceMappingURL=DropCatchGameplayCollisionMgr.js.map