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
        this.zrM = "DangoBrawlSkillEffectConfig";
        this.JrM = new Map;
        this.ZrM = [];
        this.eoM = new Map;
        this.toM = new Map
    }
    Init()
    {
        this.ioM()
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
            })), void 0 !== (i = this.roM(t.Tz0))) && (i = new DangoBrawlSkillPerformer_1.DangoBrawlSkillPerformer(this, i, t); this.ZrM.push(i), i.Start())
        }
    }
    Destroy()
    {
        var e = [...this.ZrM];
        this.ZrM.splice(0);
        for (const i of e) i.Destroy();
        this.JrM.clear();
        this.eoM.clear();
        this.toM.clear()
    }
    Unregister(e)
    {
        e = this.ZrM.indexOf(e);
        0 <= e && this.ZrM.splice(e, 1)
    }
    TryClaimOffsetOrigin(e)
    {
        e = e ?? "";
        return !(this.eoM.get(e) ?? !1) && (this.eoM.set(e, !0), !0)
    }
    ReleaseOffsetOrigin(e)
    {
        this.eoM.delete(e ?? "")
    }
    RegisterOffset(e, i)
    {
        e = e ?? "";
        let t = this.toM.get(e);
        void 0 === t && (t = []; this.toM.set(e, t)), t.push(i)
    }
    UnregisterOffset(e, i)
    {
        e = this.toM.get(e ?? "");
        void 0 !== e && 0 <= (i = e.indexOf(i)) && e.splice(i, 1)
    }
    GetActiveOffsets(e)
    {
        return this.toM.get(e ?? "") ?? []
    }
    get HasActivePerformer()
    {
        return 0 < this.ZrM.length
    }
    Tick(i)
    {
        for (let e = this.ZrM.length - 1; 0 <= e; e--) this.ZrM[e].Tick(i)
    }
    GetSegmentHitDelayMs(e, i)
    {
        e = this.roM(e);
        if (void 0 === e) return 0;
        e = e.DamageHitDelay;
        if (void 0 === e || 0 === e.Num()) return 0;
        let t = i;
        return t < 0 ? t = 0 : t >= e.Num() && (t = e.Num() - 1), 1e3 * e.Get(t)
    }
    GetMontageLoopTimeMs(e)
    {
        e = this.roM(e);
        return void 0 === e ? 0 : 1e3 * e.MontageLoopTime
    }
    roM(e)
    {
        var i = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetSkillConfigById(e);
        if (void 0 !== i)
        {
            var i = i.PlayEffectId;
            t = this.JrM.get(i);
            if (void 0 !== t) return t;
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 78, "[SkillManager] DangoBrawlSkillEffectConfig 查不到 playEffectId, 跳过表现", ["skillConfigId", e], ["playEffectId", i])
        }
    }
    ioM()
    {
        this.JrM.clear();
        var e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(this.zrM);
        if (e)
        {
            var i = ResourceSystem_1.ResourceSystem.Load(e, UE.DataTable);
            if (void 0 !== i && i.IsValid())
                for (const t of DataTableUtil_1.DataTableUtil.GetDataTableAllRowFromTable(i)) this.JrM.set(t.Id, t);
            else Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "[SkillManager] 加载 DangoBrawlSkillEffectConfig 失败", ["resourceId";
this.zrM], ["path", e])
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "[SkillManager] UiResourceConfig 缺 DangoBrawlSkillEffectConfig 资源 id 配置", ["resourceId";
this.zrM])
    }
}
exports.DangoBrawlBattleSkillManager = DangoBrawlBattleSkillManager;
//# sourceMappingURL=DangoBrawlBattleSkillManager.js.map
