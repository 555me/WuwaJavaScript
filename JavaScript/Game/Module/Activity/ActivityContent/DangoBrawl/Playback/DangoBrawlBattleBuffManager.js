"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlBattleBuffManager = void 0;
const Log_1 = require("../../../../../../Core/Common/Log");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../Manager/ModelManager");
DangoBrawlDefine_1 = require("../DangoBrawlDefine");
DangoBrawlUtil_1 = require("../Util/DangoBrawlUtil");
DangoBrawlBattleBuffEffectManager_1 = require("./DangoBrawlBattleBuffEffectManager");
class DangoBrawlBattleBuffManager
{
    constructor()
    {
        this.ViM = new Map;
        this.HiM = new Map;
        this.jiM = new Map;
        this.$iM = [];
        this.WiM = new DangoBrawlBattleBuffEffectManager_1.DangoBrawlBattleBuffEffectManager
    }
    Init()
    {
        this.WiM.Init()
    }
    ApplyStateForAction(e)
    {
        let t = !1;
        var i;
        return void 0 !== e.BuffChange && (i = this.KiM(e.BuffChange); this.QiM(e.BuffChange); t = !0; this.jiM.set(e, i));
        t = void 0 !== e.BuffRemove && (void 0 !== (i = this.XiM(e.BuffRemove)) && this.jiM.set(e, i); this.YiM(e.BuffRemove)) ? !0 : t
    }
    PlayVisualForAction(e)
    {
        var t = this.jiM.get(e);
        void 0 !== t && (this.jiM.delete(e), 0 !== t.Op) && (DangoBrawlBattleBuffManager.ziM(t); this.WiM.PlayEffectByDelta(t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlBattleBuffVisualCue, t); this.JiM(t))
    }
    JiM(e)
    {
        var t, i, a;
        1 !== e.Op && 2 !== e.Op || (t = e.NewStack - e.OldStack) <= 0 || void 0 !== (i = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetBuffConfigById(e.BuffConfigId)) && 0 !== (i = i.DamageTxtBuffId) && void 0 !== (a = ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager()?.Damage) && a.Report(Object.assign(new DangoBrawlDefine_1.DangoBrawlDamageEvent,
        {
            Source: 6,
            SourceConfigId: e.BuffConfigId,
            SourceFighterUid: e.SourceFighterUId,
            TargetFighterUid: e.TargetFighterUId,
            Value: t,
            ShowType: i,
            SourceItemUid: e.SourceItemUId
        }))
    }
    KiM(e)
    {
        var t = this.ZiM(e.Rz0).get(e.Uuu);
        i = Object.assign(new DangoBrawlDefine_1.BuffVisualDelta,
        {
            SourceFighterUId: e.sC1,
            TargetFighterUId: e.Rz0,
            BuffUId: e.Uuu,
            BuffConfigId: e.wz0,
            OldStack: t?.Stack ?? 0,
            NewStack: e.bz0,
            OldRemainingMs: t?.RemainingMs ?? 0,
            NewRemainingMs: e.Pz0,
            SourceItemUId: e.qAy
        });
        return void 0 === t ? i.Op = 1 : t.Stack !== e.bz0 && (i.Op = 2), i
    }
    XiM(e)
    {
        var t = this.ZiM(e.Rz0).get(e.Uuu);
        if (void 0 !== t) return Object.assign(new DangoBrawlDefine_1.BuffVisualDelta,
        {
            Op: 3,
            TargetFighterUId: e.Rz0,
            BuffUId: e.Uuu,
            BuffConfigId: t.BuffConfigId,
            OldStack: t.Stack,
            NewStack: 0,
            OldRemainingMs: t.RemainingMs,
            NewRemainingMs: 0,
            SourceItemUId: t.SourceItemUId
        })
    }
    static ziM(e)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[BuffVisual]", ["Op", e.Op], ["SourceFighterUId", e.SourceFighterUId], ["TargetFighterUId", e.TargetFighterUId], ["BuffUId", e.BuffUId], ["BuffConfigId", e.BuffConfigId], ["OldStack", e.OldStack], ["NewStack", e.NewStack], ["OldRemainingMs", e.OldRemainingMs], ["NewRemainingMs", e.NewRemainingMs])
    }
    QiM(e)
    {
        var t = this.ZiM(e.Rz0);
        i = t.get(e.Uuu);
        void 0 !== i ? i.CopyFromChangeInfo(e) : ((i = new DangoBrawlDefine_1.BuffInfo).CopyFromChangeInfo(e), t.set(e.Uuu, i))
    }
    YiM(e)
    {
        return this.ZiM(e.Rz0).has(e.Uuu) ? (this.$iM.push([e.Rz0, e.Uuu]), !0) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 78, "[BuffManager] ApplyBuffRemove 找不到对应 Buff", ["BuffUId", e.Uuu], ["TargetFighterUId", e.Rz0]), !1)
    }
    FlushPendingRemovals()
    {
        if (0 !== this.$iM.length)
        {
            for (var [e, t] of this.$iM) this.ZiM(e).delete(t);
            this.$iM.splice(0)
        }
    }
    ZiM(e)
    {
        return ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager()?.GetIsSelfByFighterUid(e) ?? !1 ? this.ViM : this.HiM
    }
    ReportBuffTick(e)
    {
        var t = this.erM(e.Uuu);
        if (void 0 === t) Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 78, "[ReportBuffTick] 找不到对应 Buff，跳过飘字", ["BuffUId", e.Uuu]);
        else
        {
            0 < e.Lqy && DangoBrawlUtil_1.DangoBrawlUtil.ShouldTriggerItemUIEffect(t.SourceItemUId, DangoBrawlDefine_1.EDangoBrawlUIEffectSource.BuffTick) && ((i = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetBuffConfigById(t.BuffConfigId))?.NeedBuffTickUICD && !DangoBrawlUtil_1.DangoBrawlUtil.IsBagItemByUid(t.SourceItemUId) && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlItemCdUpdate, t.SourceItemUId, e.Lqy), i?.NeedBuffTickUIEffect) && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlItemUIEffectShow, Object.assign(new DangoBrawlDefine_1.DangoBrawlItemUIEffectData,
            {
                ItemUId: t.SourceItemUId,
                IsTriggerLimit: !1
            }));
            var i = e.r4v;
            if (void 0 !== i?.i4v && 0 !== i.i4v.length)
            {
                var a = ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager()?.Damage;
                if (void 0 !== a)
                {
                    var r = i.sAs;
                    for (const n of i.i4v) a.Report(Object.assign(new DangoBrawlDefine_1.DangoBrawlDamageEvent,
                    {
                        Source: 1,
                        SourceConfigId: t.BuffConfigId,
                        SourceFighterUid: t.SourceFighterUId,
                        TargetFighterUid: t.TargetFighterUId,
                        Value: n.nAs,
                        IsCrit: r,
                        ShowType: n.tkc,
                        SourceItemUid: n.L4d
                    }))
                }
            }
        }
    }
    GetCurrentBuffs(e)
    {
        e = e ? this.ViM : this.HiM;
        return Array.from(e.values())
    }
    GetBuffBrief(e)
    {
        e = this.erM(e);
        return void 0 === e ? void 0 : [e.SourceItemUId, e.BuffConfigId]
    }
    erM(e)
    {
        var t = this.ViM.get(e);
        return void 0 !== t || void 0 !== (t = this.HiM.get(e)) ? t : void 0
    }
    Destroy()
    {
        this.WiM.Destroy();
        this.jiM.clear();
        this.$iM.splice(0);
        this.ViM.clear();
        this.HiM.clear()
    }
}
exports.DangoBrawlBattleBuffManager = DangoBrawlBattleBuffManager;
//# sourceMappingURL=DangoBrawlBattleBuffManager.js.map
