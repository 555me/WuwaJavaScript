"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.DropCatchGameplayCollisionMgr = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log");
DropCatchGameplayBaseMgr_1 = require("./DropCatchGameplayBaseMgr");
class DropCatchGameplayCollisionMgr extends DropCatchGameplayBaseMgr_1.DropCatchGameplayBaseMgr
{

    constructor()
    {

        super(...arguments);
        this.VWg = [];
        this.HWg = new Set
    }
    Init()
    {

        this.VWg.length = 0;
        this.HWg.clear()
    }
    OnTick(s)
    {

        this.jWg()
    }
    jWg()
    {

        var s = this.Context.GetGameplayRoleMgr().GetRole();
        if (s)
        {

            var t = s.GetBowlBounds();
            o = s.GetRoleBounds();
            this.VWg.length = 0;
            for (const i of this.HWg)
            {

                var e = this.Context.GetGameplayDropItemMgr().GetDropItem(i);
                e && (e = e.GetItemBounds(); this.uye(t, e) || this.uye(o, e)) && this.VWg.push(i)
            }
            for (const r of this.VWg) this.Context.GetGameplayDropItemMgr().GetDropItem(r)?.OnCollision(s)
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("DropCatch", 87, "Role is null")
    }
    uye(s, t)
    {

        return s.Left <= t.Right && s.Right >= t.Left && s.Bottom <= t.Top && s.Top >= t.Bottom
    }
    AddCheckCollisionDropItemInstanceId(s)
    {

        this.HWg.add(s)
    }
    RemoveCheckCollisionDropItemInstanceId(s)
    {

        this.HWg.delete(s)
    }
}
exports.DropCatchGameplayCollisionMgr = DropCatchGameplayCollisionMgr;
//# sourceMappingURL=DropCatchGameplayCollisionMgr.js.map
