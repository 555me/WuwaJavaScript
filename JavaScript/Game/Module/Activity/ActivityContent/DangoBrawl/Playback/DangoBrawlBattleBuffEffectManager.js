"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlBattleBuffEffectManager = void 0;
const Log_1 = require("../../../../../../Core/Common/Log");
EffectContext_1 = require("../../../../../Effect/EffectContext/EffectContext");
EffectSystem_1 = require("../../../../../Effect/EffectSystem");
GlobalData_1 = require("../../../../../GlobalData");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../Manager/ModelManager");
DangoBrawlActorComponent_1 = require("../Entity/Component/DangoBrawlActorComponent");
class BuffEffectHandle
{
    constructor()
    {
        this.ConfigId = 0;
        this.Handles = new Set
    }
}
class DangoBrawlBattleBuffEffectManager
{
    constructor()
    {
        this.JWu = new Map
    }
    Init()
    {}
    PlayEffectByDelta(e)
    {
        1 === e.Op ? this.hDS(e) : 3 === e.Op && this.lDS(e.BuffUId)
    }
    ClearAllEffects()
    {
        for (const e of [...this.JWu.keys()]) this.lDS(e)
    }
    Destroy()
    {
        this.ClearAllEffects()
    }
    hDS(e)
    {
        var t;
        f = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetBuffConfigById(e.BuffConfigId);
        f?.EffectDA && (this.lDS(e.BuffUId), (t = this._DS(e.TargetFighterUId)) ? (f = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, void 0, f.EffectDA, DangoBrawlBattleBuffEffectManager.uDS, new EffectContext_1.EffectContext)) <= 0 || (EffectSystem_1.EffectSystem.AttachToEffectSkeletalMesh(f, t, void 0, 0), (t = new BuffEffectHandle).ConfigId = e.BuffConfigId, t.Handles.add(f); this.JWu.set(e.BuffUId, t)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 78, "[BuffEffectManager] SpawnBuffEffect 目标 Actor 未就绪, 跳过挂接", ["TargetFighterUId", e.TargetFighterUId], ["BuffUId", e.BuffUId], ["BuffConfigId", e.BuffConfigId]))
    }
    lDS(e)
    {
        var t = this.JWu.get(e);
        t && (this.JWu.delete(e); this.D9f(t))
    }
    D9f(e)
    {
        for (const t of e.Handles) EffectSystem_1.EffectSystem.IsValid(t) && EffectSystem_1.EffectSystem.StopEffectById(t, DangoBrawlBattleBuffEffectManager.uDS, !1);
        e.Handles.clear()
    }
    _DS(e)
    {
        var t = ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager();
        if (t) return t.GetEntity(t.GetIsSelfByFighterUid(e))?.GetComponent(DangoBrawlActorComponent_1.DangoBrawlActorComponent)?.SpawnedActor
    }
}(exports.DangoBrawlBattleBuffEffectManager = DangoBrawlBattleBuffEffectManager).uDS = "DangoBrawlBuff";
//# sourceMappingURL=DangoBrawlBattleBuffEffectManager.js.map
