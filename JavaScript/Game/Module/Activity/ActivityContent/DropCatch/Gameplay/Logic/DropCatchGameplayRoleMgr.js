"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.DropCatchGameplayRoleMgr = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log");
DropCatchGameplayBaseMgr_1 = require("./DropCatchGameplayBaseMgr");
DropCatchGameplayRole_1 = require("./DropCatchGameplayRole");
class DropCatchGameplayRoleMgr extends DropCatchGameplayBaseMgr_1.DropCatchGameplayBaseMgr
{

    constructor()
    {

        super(...arguments);
        this.BB_ = void 0
    }
    Init()
    {

        var e = this.Context.GetProxy().GetGameplayConfig();
        e ? (this.BB_ || (this.BB_ = new DropCatchGameplayRole_1.DropCatchGameplayRole); this.BB_.Init(
        {

            RoleId: e.RoleId,
            Context: this.Context
        })) : Log_1.Log.CheckError() && Log_1.Log.Error("DropCatch", 87, "GameplayConfig is null")
    }
    OnReadyTick(e)
    {

        this.BB_?.OnReadyTick?.(e)
    }
    OnTick(e)
    {

        this.BB_?.OnTick(e)
    }
    GetRole()
    {

        return this.BB_
    }
    Destroy()
    {

        this.BB_ = void 0
    }
}
exports.DropCatchGameplayRoleMgr = DropCatchGameplayRoleMgr;
//# sourceMappingURL=DropCatchGameplayRoleMgr.js.map
