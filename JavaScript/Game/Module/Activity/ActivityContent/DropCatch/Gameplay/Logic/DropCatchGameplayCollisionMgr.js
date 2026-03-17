"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DropCatchGameplayCollisionMgr = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log"),
    DropCatchGameplayBaseMgr_1 = require("./DropCatchGameplayBaseMgr");
class DropCatchGameplayCollisionMgr extends DropCatchGameplayBaseMgr_1.DropCatchGameplayBaseMgr {
    constructor() {
        super(...arguments), this.tWg = [], this.iWg = new Set
    }
    Init() {
        this.tWg.length = 0, this.iWg.clear()
    }
    OnTick(s) {
        this.rWg()
    }
    rWg() {
        var s = this.Context.GetGameplayRoleMgr().GetRole();
        if (s) {
            var t = s.GetBowlBounds(),
                o = s.GetRoleBounds();
            this.tWg.length = 0;
            for (const i of this.iWg) {
                var e = this.Context.GetGameplayDropItemMgr().GetDropItem(i);
                e && (e = e.GetItemBounds(), this.uye(t, e) || this.uye(o, e)) && this.tWg.push(i)
            }
            for (const r of this.tWg) this.Context.GetGameplayDropItemMgr().GetDropItem(r)?.OnCollision(s)
        } else Log_1.Log.CheckError() && Log_1.Log.Error("DropCatch", 87, "Role is null")
    }
    uye(s, t) {
        return s.Left <= t.Right && s.Right >= t.Left && s.Bottom <= t.Top && s.Top >= t.Bottom
    }
    AddCheckCollisionDropItemInstanceId(s) {
        this.iWg.add(s)
    }
    RemoveCheckCollisionDropItemInstanceId(s) {
        this.iWg.delete(s)
    }
}
exports.DropCatchGameplayCollisionMgr = DropCatchGameplayCollisionMgr;
//# sourceMappingURL=DropCatchGameplayCollisionMgr.js.map