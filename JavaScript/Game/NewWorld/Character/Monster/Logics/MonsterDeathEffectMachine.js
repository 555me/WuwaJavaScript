"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MonsterDeathEffectMachine = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../../../Core/Common/Log"),
    ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    IEntity_1 = require("../../../../../UniverseEditor/Interface/IEntity"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    EffectContext_1 = require("../../../../Effect/EffectContext/EffectContext"),
    EffectSystem_1 = require("../../../../Effect/EffectSystem"),
    GlobalData_1 = require("../../../../GlobalData"),
    RenderConfig_1 = require("../../../../Render/Config/RenderConfig"),
    DEATH_EFFECT_MAX_TIME = 1e4,
    DEATH_MATERIAL_TOLERANCE_TIME = 500;
class MonsterDeathEffectMachine {
    constructor() {
        this.Jh = void 0, this.eat = void 0, this.Mim = void 0, this.Nql = 0, this.Fql = -1, this.Vql = 0, this
            .Hql = void 0, this.jql = void 0, this.LSd = void 0, this.z4l = void 0, this.Wql = (t, e) => {
                t === this.Nql && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 67,
                        "[MonsterDeathComponent]怪物特殊死亡特效播放结束, 继续执行死亡流程", ["handleId", t]), e && EffectSystem_1
                    .EffectSystem.RemoveFinishCallback(t, this.Wql), this.Mim?.(), this.Qql(), this.Nql = 0)
            }, this.Kql = (t, e) => {
                t === this.Fql && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 67,
                        "[MonsterDeathComponent]怪物特殊死亡材质播放结束, 继续执行死亡流程", ["materialId", t]), this.Mim?.(), this
                    .$ql(), this.Qql(), this.Fql = -1, this.Hql = void 0)
            }
    }
    Init(t, e, i) {
        this.Jh = t, this.eat = e, this.Mim = i
    }
    Clear() {
        this.Xql(), this.Jh = void 0, this.eat = void 0, this.Mim = void 0
    }
    Play() {
        var t, e;
        this.eat ? (e = [], (t = this.eat)
            .ParticleEffect && e.push({
                Path: t.ParticleEffect,
                EndRule: t.EndRule ?? 0
            }), t.MaterialEffect && e.push({
                Path: t.MaterialEffect,
                EndRule: t.EndRule ?? 0
            }), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 67, "[MonsterDeathComponent]怪物特殊死亡特效流程开始"),
            this.J4l(e)) : this.Mim?.()
    }
    async J4l(t) {
        var e = [];
        for (const o of t) e.push(this.Yql(o));
        await Promise.all(e);
        let i = !1,
            s = !1;
        if (this.z4l) {
            this.z4l.sort((t, e) => e.CallbackPriority - t.CallbackPriority);
            for (const h of this.z4l) h.DataAsset instanceof UE.EffectModelGroup_C ? i = this.Jql(h.Path, h
                    .DataAsset, h.NeedCallback && !s) || i : h.DataAsset instanceof UE
                .PD_CharacterControllerData_C || h.DataAsset instanceof UE.PD_CharacterControllerDataGroup_C ? i =
                this.Zql(h.Path, h.DataAsset, h.NeedCallback && !s) || i : Log_1.Log.CheckDebug() && Log_1.Log
                .Debug("Battle", 67, "[MonsterDeathComponent]怪物特殊死亡特效播放失败, 请检查资源类型", ["path", h.Path], ["type",
                    typeof h.DataAsset
                ]), i && h.NeedCallback && (s = !0)
        }
        i ? (this.eGl(), this.tGl()) : this.Mim?.()
    }
    async Yql(e) {
        const i = new CustomPromise_1.CustomPromise;
        return ResourceSystem_1.ResourceSystem.LoadAsync(e.Path, UE.Object, t => {
            t ? (this.PSd(e, t), this.z4l || (this.z4l = []), this.z4l.push(e)) : Log_1.Log.CheckDebug() &&
                Log_1.Log.Debug("Battle", 67, "[MonsterDeathComponent]怪物特殊死亡特效加载失败, 请检查资源路径", ["path", e
                    .Path
                ]), i.SetResult()
        }), i.Promise
    }
    PSd(t, e) {
        t.DataAsset = e, t.CallbackPriority = 0, t.NeedCallback = !1, t.EndRule === IEntity_1
            .EMonsterDeathEffectEndRule.Any ? e instanceof UE.EffectModelGroup_C ? (t.CallbackPriority = 2, 0 < e
                .StartTime && 0 === e.LoopTime && (t.NeedCallback = !0)) : e instanceof UE
            .PD_CharacterControllerData_C ? (t.CallbackPriority = 1, 0 === e.LoopTime.Loop && (t.NeedCallback = !
            0)) : e instanceof UE.PD_CharacterControllerDataGroup_C && (t.CallbackPriority = 1, t.NeedCallback = !
            0) : (t.EndRule === IEntity_1.EMonsterDeathEffectEndRule.Particle && e instanceof UE
                .EffectModelGroup_C || t.EndRule === IEntity_1.EMonsterDeathEffectEndRule.Material && (
                    e instanceof UE.PD_CharacterControllerData_C || e instanceof UE
                    .PD_CharacterControllerDataGroup_C)) && (t.CallbackPriority = 10, t.NeedCallback = !0)
    }
    Jql(t, e, i) {
        var s = this.Jh?.GetComponent(3),
            o = s?.Owner,
            h = new EffectContext_1.EffectContext,
            o = (h.SourceObject = o, h.EntityId = this.Jh?.Id, EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1
                .GlobalData.World, o?.D_GetTransform(), t, "[MonsterDeathComponent.PlayDeathEffect]", h, 0));
        return 0 !== o ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 67,
                "[MonsterDeathComponent]怪物特殊死亡特效开始播放", ["handleId", o]), EffectSystem_1.EffectSystem
            .GetEffectActor(o)
            .K2_AttachToComponent(s?.SkeletalMesh, RenderConfig_1.RenderConfig.RootName, 2, 1, 1, !1), this
            .Nql = o, i && EffectSystem_1.EffectSystem.AddFinishCallback(o, this.Wql), !0) : (Log_1.Log
            .CheckDebug() && Log_1.Log.Debug("Battle", 67, "[MonsterDeathComponent]怪物特殊死亡特效播放失败, 请检查特效参数", [
                "path", t
            ]), !1)
    }
    Zql(i, s, o) {
        var h = this.Jh?.GetComponent(3)
            ?.Actor.CharRenderingComponent;
        if (h) {
            this.Hql = h;
            let t = -1,
                e = (s instanceof UE.PD_CharacterControllerData_C ? t = h.AddMaterialControllerData(s) :
                    s instanceof UE.PD_CharacterControllerDataGroup_C && (t = h.AddMaterialControllerDataGroup(s)),
                    !1);
            if (o && -1 !== t && (e = this.iGl(s, t)), o && !e && Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                    "Battle", 67, "[MonsterDeathComponent]怪物特殊死亡材质设置回调失败", ["path", i]), -1 !== t) return Log_1.Log
                .CheckDebug() && Log_1.Log.Debug("Battle", 67, "[MonsterDeathComponent]怪物特殊死亡材质开始播放", [
                    "materialId", t
                ]), this.Fql = t, !0;
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 67, "[MonsterDeathComponent]怪物特殊死亡材质播放失败, 请检查资源类型",
                ["path", i], ["type", typeof s])
        } else this.Mim?.();
        return !1
    }
    iGl(s, t) {
        if (this.Hql)
            if (s instanceof UE.PD_CharacterControllerData_C) {
                var e = this.Hql.GetComponent(RenderConfig_1.RenderConfig.IdMaterialContainerV2);
                if (e) {
                    if (0 === s.DataType) return e.AddEffectFinishCallback(this.Kql), this.Vql = 1, !0;
                    e = s.LoopTime.Start + s.LoopTime.End;
                    if (0 < e) return this.LSd = TimerSystem_1.TimerSystem.Delay(() => {
                            this.Kql(t)
                        }, e * TimeUtil_1.TimeUtil.InverseMillisecond + DEATH_MATERIAL_TOLERANCE_TIME), this
                        .Vql = 3, !0
                }
            } else if (s instanceof UE.PD_CharacterControllerDataGroup_C) {
            let e = 0,
                i = !1;
            for (let t = 0; t < s.DataMap.Num(); t++) {
                var o = s.DataMap.GetKey(t);
                (0 !== o.DataType || 0 < o.LoopTime.Loop) && (i = !0), 0 === o.LoopTime.Loop && (e = Math.max(e, o
                    .LoopTime.Start + o.LoopTime.End))
            }
            if (!i) return EventSystem_1.EventSystem.AddWithTarget(this.Hql, EventDefine_1.EEventName
                .OnRemoveMaterialControllerGroup, this.Kql), this.Vql = 2, !0;
            if (0 < e) return this.LSd = TimerSystem_1.TimerSystem.Delay(() => {
                this.Kql(t)
            }, e * TimeUtil_1.TimeUtil.InverseMillisecond + DEATH_MATERIAL_TOLERANCE_TIME), this.Vql = 3, !0
        }
        return this.Vql = 0, !1
    }
    $ql() {
        var t;
        this.Hql && (1 === this.Vql ? (t = this.Hql.GetComponent(RenderConfig_1.RenderConfig
            .IdMaterialContainerV2)) && t.RemoveEffectFinishCallback(this.Kql) : 2 === this.Vql ? EventSystem_1
            .EventSystem.HasWithTarget(this.Hql, EventDefine_1.EEventName.OnRemoveMaterialControllerGroup, this
                .Kql) && EventSystem_1.EventSystem.RemoveWithTarget(this.Hql, EventDefine_1.EEventName
                .OnRemoveMaterialControllerGroup, this.Kql) : 3 === this.Vql && this.LSd && (TimerSystem_1
                .TimerSystem.Remove(this.LSd), this.LSd = void 0)), this.Vql = 0
    }
    eGl() {
        this.Jh?.GetComponent(136)
            ?.SetTimeScale(100, 0, void 0, DEATH_EFFECT_MAX_TIME, 13)
    }
    tGl() {
        this.Qql(), this.jql = TimerSystem_1.TimerSystem.Delay(() => {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 67,
                    "[MonsterDeathComponent]怪物特殊死亡特效播放超时, 执行保底逻辑, 请检查特效参数", ["handleId", this.Nql], [
                        "materialId", this.Fql
                    ]), this.jql = void 0, 0 !== this.Nql ? this.Wql(this.Nql, !0) : -1 !== this.Fql ? this
                .Kql(this.Fql, !0) : this.Mim?.()
        }, DEATH_EFFECT_MAX_TIME)
    }
    Qql() {
        this.jql && (TimerSystem_1.TimerSystem.Remove(this.jql), this.jql = void 0)
    }
    Xql() {
        this.Qql(), 0 !== this.Vql && this.$ql(), 0 !== this.Nql && EffectSystem_1.EffectSystem
            .RemoveFinishCallback(this.Nql, this.Wql), this.z4l = void 0, this.Hql = void 0, this.Nql = 0, this
            .Fql = -1
    }
}
exports.MonsterDeathEffectMachine = MonsterDeathEffectMachine;
//# sourceMappingURL=MonsterDeathEffectMachine.js.map
