"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlBattleSkillManager = void 0;
const UE = require("ue");
Log_1 = require("../../../../../../Core/Common/Log");
ResourceSystem_1 = require("../../../../../../Core/Resource/ResourceSystem");
DataTableUtil_1 = require("../../../../../../Core/Utils/DataTableUtil");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
DangoBrawlDefine_1 = require("../DangoBrawlDefine");
DangoBrawlUtil_1 = require("../Util/DangoBrawlUtil");
DangoBrawlSkillPerformer_1 = require("./DangoBrawlSkillPerformer");
class DangoBrawlBattleSkillManager
{
    constructor()
    {
        this.K9S = "DangoBrawlSkillEffectConfig";
        this.Q9S = new Map;
        this.X9S = [];
        this.Y9S = new Map;
        this.z9S = new Map
    }
    Init()
    {
        this.J9S()
    }
    OnActivateGroup(e)
    {
        for (const r of e.Actions)
        {
            var i;
            t = r.SkillCast;
            void 0 !== t && (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlItemCdUpdate, t.GAy, t.Lqy), DangoBrawlUtil_1.DangoBrawlUtil.ShouldTriggerItemUIEffect(t.GAy, DangoBrawlDefine_1.EDangoBrawlUIEffectSource.Skill) && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlItemUIEffectShow, Object.assign(new DangoBrawlDefine_1.DangoBrawlItemUIEffectData,
            {
                ItemUId: t.GAy,
                IsTriggerLimit: !1
            })), void 0 !== (i = this.Z9S(t.Tz0))) && (i = new DangoBrawlSkillPerformer_1.DangoBrawlSkillPerformer(this, i, t); this.X9S.push(i), i.Start())
        }
    }
    Destroy()
    {
        var e = [...this.X9S];
        this.X9S.splice(0);
        for (const i of e) i.Destroy();
        this.Q9S.clear();
        this.Y9S.clear();
        this.z9S.clear()
    }
    Unregister(e)
    {
        e = this.X9S.indexOf(e);
        0 <= e && this.X9S.splice(e, 1)
    }
    TryClaimOffsetOrigin(e)
    {
        e = e ?? "";
        return !(this.Y9S.get(e) ?? !1) && (this.Y9S.set(e, !0), !0)
    }
    ReleaseOffsetOrigin(e)
    {
        this.Y9S.delete(e ?? "")
    }
    RegisterOffset(e, i)
    {
        e = e ?? "";
        let t = this.z9S.get(e);
        void 0 === t && (t = []; this.z9S.set(e, t)), t.push(i)
    }
    UnregisterOffset(e, i)
    {
        e = this.z9S.get(e ?? "");
        void 0 !== e && 0 <= (i = e.indexOf(i)) && e.splice(i, 1)
    }
    GetActiveOffsets(e)
    {
        return this.z9S.get(e ?? "") ?? []
    }
    get HasActivePerformer()
    {
        return 0 < this.X9S.length
    }
    Tick(i)
    {
        for (let e = this.X9S.length - 1; 0 <= e; e--) this.X9S[e].Tick(i)
    }
    GetSegmentHitDelayMs(e, i)
    {
        e = this.Z9S(e);
        if (void 0 === e) return 0;
        e = e.DamageHitDelay;
        if (void 0 === e || 0 === e.Num()) return 0;
        let t = i;
        return t < 0 ? t = 0 : t >= e.Num() && (t = e.Num() - 1), 1e3 * e.Get(t)
    }
    GetMontageLoopTimeMs(e)
    {
        e = this.Z9S(e);
        return void 0 === e ? 0 : 1e3 * e.MontageLoopTime
    }
    Z9S(e)
    {
        var i = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetSkillConfigById(e);
        if (void 0 !== i)
        {
            var i = i.PlayEffectId;
            t = this.Q9S.get(i);
            if (void 0 !== t) return t;
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 78, "[SkillManager] DangoBrawlSkillEffectConfig 查不到 playEffectId, 跳过表现", ["skillConfigId", e], ["playEffectId", i])
        }
    }
    J9S()
    {
        this.Q9S.clear();
        var e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(this.K9S);
        if (e)
        {
            var i = ResourceSystem_1.ResourceSystem.Load(e, UE.DataTable);
            if (void 0 !== i && i.IsValid())
                for (const t of DataTableUtil_1.DataTableUtil.GetDataTableAllRowFromTable(i)) this.Q9S.set(t.Id, t);
            else Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "[SkillManager] 加载 DangoBrawlSkillEffectConfig 失败", ["resourceId";
this.K9S], ["path", e])
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "[SkillManager] UiResourceConfig 缺 DangoBrawlSkillEffectConfig 资源 id 配置", ["resourceId";
this.K9S])
    }
}
exports.DangoBrawlBattleSkillManager = DangoBrawlBattleSkillManager;
//# sourceMappingURL=DangoBrawlBattleSkillManager.js.map
