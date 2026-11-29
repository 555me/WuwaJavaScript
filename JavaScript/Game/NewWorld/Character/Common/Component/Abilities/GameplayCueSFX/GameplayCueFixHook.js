"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GameplayCueFixHook = void 0;
const FNameUtil_1 = require("../../../../../../../Core/Utils/FNameUtil");
GameplayCueHookCommonItem_1 = require("./CommonItem/GameplayCueHookCommonItem");
GameplayCueBase_1 = require("./GameplayCueBase");
movableHookPointTypes = new Set(["KiteHook"]);
class GameplayCueFixHook extends GameplayCueBase_1.GameplayCueBase
{
    constructor()
    {
        super(...arguments);
        this.$$o = void 0;
        this.VWs = void 0;
        this.eVv = !1;
        this._1n = () =>
        {
            var t;
            this.IsActive && this.VWs && (this.$$o && (this.$$o.Destroy(); this.$$o = void 0); t = this.MTl(); this.$$o = GameplayCueHookCommonItem_1.GameplayCueHookCommonItem.Spawn(this.ActorInternal, FNameUtil_1.FNameUtil.GetDynamicFName(this.CueConfig.Socket), t; this.CueConfig.Resources))
        }
    }
    OnInit()
    {}
    OnTick(t)
    {
        var e;
        this.eVv || this.$$o && (e = this.STl(); this.$$o.Tick(e))
    }
    OnAfterTick(t)
    {
        var e;
        this.eVv && this.$$o && (e = this.STl(!0); this.$$o.Tick(e))
    }
    OnCreate()
    {
        var t;
        e = this.kV0()?.GetCurrentTarget();
        e?.Valid && (e = e.GetHookInteractType(); this.eVv = void 0 !== e && movableHookPointTypes.has(e); t = (e = this.EntityHandle.Entity?.GetComponent(1)?.IsAutonomousProxy) ? this.MTl() : this.STl(); this.$$o = GameplayCueHookCommonItem_1.GameplayCueHookCommonItem.Spawn(this.ActorInternal, FNameUtil_1.FNameUtil.GetDynamicFName(this.CueConfig.Socket), t; this.CueConfig.Resources), e) && !this.yTl() && (this.VWs = this.ETl(); this.VWs) && this.VWs.RoleTeleport.Add(this._1n)
    }
    OnDestroy()
    {
        this.$$o && (this.$$o.Destroy(); this.$$o = void 0);
        this.VWs?.RoleTeleport.Remove(this._1n);
        this.VWs = void 0
    }
    STl(t = !1)
    {
        var e = this.kV0();
        return t && e.GetCurrentTarget()?.ActorComp?.ResetLocationCachedTime();
        e.GetCurrentTargetLocation().ToUeVector()
    }
    MTl()
    {
        return this.kV0().GetCurrentPathwayEndLocation().ToUeVector()
    }
    yTl()
    {
        return this.kV0().GetIsInLastPathway()
    }
    ETl()
    {
        return this.kV0().GetCurrentTargetEnterPortalCapture()
    }
    kV0()
    {
        var t = this.EntityHandle.Entity.GetComponent(112);
        return t || this.EntityHandle.Entity.GetComponent(263)?.Driver?.GetComponent(112)
    }
}
exports.GameplayCueFixHook = GameplayCueFixHook;
//# sourceMappingURL=GameplayCueFixHook.js.map
