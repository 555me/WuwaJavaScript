"use strict";
var SceneItemHitComponent_1, __decorate = this && this.__decorate || function (t, e, i, n) {
    var r, o = arguments.length,
        s = o < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, i) : n;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(t, e, i, n);
    else
        for (var a = t.length - 1; 0 <= a; a--)(r = t[a]) && (s = (o < 3 ? r(s) : 3 < o ? r(e, i, s) : r(e, i)) ||
            s);
    return 3 < o && s && Object.defineProperty(e, i, s), s
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SceneItemHitComponent = void 0;
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    Time_1 = require("../../../Core/Common/Time"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    EntityComponent_1 = require("../../../Core/Entity/EntityComponent"),
    EntitySystem_1 = require("../../../Core/Entity/EntitySystem"),
    RegisterComponent_1 = require("../../../Core/Entity/RegisterComponent"),
    Rotator_1 = require("../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    IComponent_1 = require("../../../UniverseEditor/Interface/IComponent"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    LevelGamePlayController_1 = require("../../LevelGamePlay/LevelGamePlayController"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    SceneInteractionManager_1 = require("../../Render/Scene/Interaction/SceneInteractionManager"),
    BulletCollisionUtil_1 = require("../Bullet/BulletStaticMethod/BulletCollisionUtil"),
    BulletUtil_1 = require("../Bullet/BulletUtil"),
    AimPartUtils_1 = require("../Common/AimPartUtils"),
    SceneItemHitUtils_1 = require("./Util/SceneItemHitUtils");
class ComponentHitReg {
    constructor() {
        this.ComponentHitConditionCheck = new Array, this.HitCompConfig = void 0
    }
}
class BulletHitReg {
    constructor() {
        this.HitBullet = void 0, this.HitConditionCheck = new Array, this.AttackerHitTimeScaleRatio = void 0, this
            .VictimHitTimeScaleRatio = void 0
    }
    SetupConfig(t, e, i) {
        this.HitBullet = t, this.AttackerHitTimeScaleRatio = e, this.VictimHitTimeScaleRatio = i
    }
}
let SceneItemHitComponent = SceneItemHitComponent_1 = class SceneItemHitComponent extends EntityComponent_1
    .EntityComponent {
        constructor() {
            super(...arguments), this.inn = void 0, this.Hte = void 0, this.Ifn = void 0, this.Dcd = void 0, this
                .xcd = new Array, this.Ucd = new Map, this.Ufn = void 0, this.Afn = Rotator_1.Rotator.Create(), this
                .w0n = 0, this.AimParts = new Array, this.Bcd = new Map, this.kcd = 0, this.qrg = (t, e) => {
                    var i = this.Hte?.GetSceneInteractionLevelHandleId();
                    void 0 !== i && SceneInteractionManager_1.SceneInteractionManager.Get()
                        .UpdateRangeOverlapInfo(i, t, e)
                }
        }
        OnStart() {
            this.inn = this.Entity.GetComponent(212), this.Ifn = this.Entity.GetComponent(144), this.Hte = this
                .Entity.GetComponent(218), this.w0n = this.Entity.GetComponent(0)
                .GetEntityOnlineInteractType();
            var t = this.Hte?.CreatureData;
            if (t)
                if (t.GetEntityConfigType() === Protocol_1.Aki.Protocol.rLs.F6n) {
                    var e = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(this.Hte?.CreatureData
                        .GetPbDataId());
                    if (!e) return !0;
                    e = (0, IComponent_1.getComponent)(e.ComponentsData, "HitComponent");
                    e && (this.Dcd = e)
                } else if (t.GetEntityConfigType() === Protocol_1.Aki.Protocol.rLs.Proto_Template) {
                e = ModelManager_1.ModelManager.CreatureModel.GetEntityTemplate(this.Hte.CreatureData
            .GetPbDataId());
                if (!e) return !0;
                t = (0, IComponent_1.getComponent)(e.ComponentsData, "HitComponent");
                t && (this.Dcd = t)
            }
            return this.Ocd(this.Dcd), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName
                .OnActorInOutRangeLocal, this.qrg), !0
        }
        OnEnd() {
            return EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName
                .OnActorInOutRangeLocal, this.qrg), super.OnEnd()
        }
        Ocd(t) {
            var e = new BulletHitReg;
            if (e.SetupConfig(t?.HitBullet, t?.AttackerHitTimeScaleRatio, t?.VictimHitTimeScaleRatio), this.xcd
                .push(e), t?.BulletHitConfigs?.length)
                for (const r of t.BulletHitConfigs) {
                    var i = new BulletHitReg;
                    i.SetupConfig(r.HitBullet, r.AttackerHitTimeScaleRatio, r.VictimHitTimeScaleRatio), this.xcd
                        .push(i)
                }
            if (t?.AimParts && this.Hte)
                for (const o of t.AimParts) {
                    var n = new AimPartUtils_1.AimPart(this.Hte);
                    n.InitSceneItem(o), this.AimParts.push(n)
                }
        }
        qcd(e, t = !1) {
            if (this.kcd === Time_1.Time.Frame) {
                if (!t) {
                    t = this.Bcd.get(e);
                    if (t) return t
                }
            } else this.Bcd.clear(), this.kcd = Time_1.Time.Frame;
            let i = void 0;
            for (let t = this.xcd.length - 1; 0 <= t; t--) {
                var n = this.xcd[t];
                if ((!this.Gcd(e) || n.HitBullet?.Type === IComponent_1.EHitBulletType.FixedBulletId) && (!n
                        .HitBullet || SceneItemHitUtils_1.SceneItemHitUtils.CheckHitDataMatchBulletType(n.HitBullet,
                            e, this.Entity))) {
                    let t = !0;
                    for (const r of n.HitConditionCheck)
                        if (!(t &&= r(e))) break;
                    if (t) {
                        i = n;
                        break
                    }
                }
            }
            return this.Bcd.set(e, i), i
        }
        Pfn(t) {
            return !this.inn.HasTag(-1431780499) && !this.Ifn?.IsLocked && !this.Entity.GetComponent(0)
                ?.IsConcealed && void 0 !== this.qcd(t, !0)
        }
        xfn(t, e) {
            t = this.Ucd.get(t)
                ?.ComponentHitConditionCheck;
            if (void 0 === t) return !0;
            let i = !0;
            if (0 < t.length)
                for (const n of t)
                    if (!(i &&= n(e))) break;
            return i
        }
        wfn(t, e) {
            t = this.Ucd.get(t)
                ?.HitCompConfig?.HitBullet;
            return !t || SceneItemHitUtils_1.SceneItemHitUtils.CheckHitDataMatchBulletType(t, e, this.Entity)
        }
        OnSceneItemHit(t, e) {
            if (EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName
                    .OnSceneItemEntityHitAlways, t), !LevelGamePlayController_1.LevelGamePlayController
                .MultiplayerLimitTypeCheck(this.w0n, !1)) return !1;
            var i = EntitySystem_1.EntitySystem.Get(t.BulletEntityId)
                ?.GetBulletInfo();
            if (i) {
                if (this.Entity.GetComponent(176)
                    ?.ReboundBullet(t, i)) return !1;
                if (this.Gcd(t)) return this.Fcd(t), !1;
                if (0 !== t.CalculateType) return !1;
                if (this.Pfn(t)) {
                    this.bfn(t), this.WVr(t, i.EffectInfo.DisablePostProcess), this.Bfn(t, e), this.iwr(t);
                    for (var [n] of this.Ucd) this.wfn(n, t) && this.xfn(n, t) && this.qfn(n, t);
                    EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName
                            .OnSceneItemEntityHit), EventSystem_1.EventSystem.EmitWithTarget(this.Entity,
                            EventDefine_1.EEventName.OnSceneItemEntityHitByHitActorData, e), EventSystem_1
                        .EventSystem.Emit(EventDefine_1.EEventName.OnAnySceneItemEntityHit, this.Entity)
                } else this.WVr(t, i.EffectInfo.DisablePostProcess)
            } else this.WVr(t, !1);
            return !0
        }
        GetPenetrationType() {
            return this.Entity.GetComponent(0)
                .GetBaseInfo()
                .Category.BulletPenetrationType
        }
        WVr(t, e) {
            let i = void 0;
            var n = t.ReBulletData.Render.EffectOnHit.get(12);
            ((i = n && 0 < n.length && t.Attacker.GetComponent(221)
                    ?.HasTag(412116357) ? n : i) || (i = t.ReBulletData.Render.EffectOnHit.get(4)) && 0 !== i
                .length) && (n = new UE.TransformDouble(t.HitEffectRotation.ToUeRotator(), t.HitPosition
                .ToUeVector(), Vector_1.Vector.OneVectorDouble), BulletCollisionUtil_1.BulletCollisionUtil
                .PlaySceneItemHitEffect(t.Attacker, i, n, t.ReBulletData.Render.AudioOnHit, e))
        }
        Bfn(e, i) {
            var n = this.Entity.GetComponent(212);
            if (n) {
                var r = SceneInteractionManager_1.SceneInteractionManager.Get()
                    .GetPartCollisionActorsNum(this.Hte.GetSceneInteractionLevelHandleId());
                let t = void 0;
                r && 0 < r ? 1 === i.ValidProcessIndex && (t = SceneInteractionManager_1.SceneInteractionManager
                        .Get()
                        .GetPartCollisionActorTag(this.Hte.GetSceneInteractionLevelHandleId(), i.Actor)
                        ?.TagId) : (i = (r = EntitySystem_1.EntitySystem.Get(e.BulletEntityId)
                            .GetBulletInfo())
                        .CollisionInfo.BeHitEffect, e = ConfigManager_1.ConfigManager.BulletConfig.GetBulletHitData(
                            r.Attacker, i), BulletUtil_1.BulletUtil.GetHitRotator(r, this.Hte, this.Afn), i =
                        BulletUtil_1.BulletUtil.GetOverrideHitAnimByAngle(this.Hte, e?.被击动作, this.Afn.Yaw), t = this
                        .Gfn(i)), void 0 !== this.Ufn && (n.RemoveTag(this.Ufn), this.Ufn = void 0), void 0 !== t &&
                    (n.AddTag(t), this.Ufn = t)
            }
        }
        bfn(t) {
            t.HitEffect && this.Hte.UpdateHitInfo(t.HitPosition, t.HitEffect.地面受击速度)
        }
        qfn(t, e) {
            t?.Valid && (EventSystem_1.EventSystem.EmitWithTarget(t, EventDefine_1.EEventName.OnSceneItemHit),
                EventSystem_1.EventSystem.EmitWithTarget(t, EventDefine_1.EEventName.OnSceneItemHitByHitData, e)
                )
        }
        iwr(t) {
            this.Nfn(t), this.Ofn(t)
        }
        Nfn(e) {
            var t = e.ReBulletData.TimeScale,
                i = t.TimeScaleOnAttack,
                n = this.qcd(e),
                r = n?.AttackerHitTimeScaleRatio?.ValueRatio ?? 1,
                o = n?.AttackerHitTimeScaleRatio?.TimeRatio ?? 1,
                s = n?.AttackerHitTimeScaleRatio?.MaxExtraTime ?? 0;
            if (t.TimeScaleOnAttackIgnoreAttacker) 0 < i.时间膨胀时长 && (n = EntitySystem_1.EntitySystem.Get(e
                    .BulletEntityId)
                .GetBulletInfo(), BulletUtil_1.BulletUtil.SetTimeScale(n, i.优先级, i.时间膨胀值 * r, i.时间膨胀变化曲线, Math
                    .min(i.时间膨胀时长 * o, i.时间膨胀时长 + s), 1));
            else if (0 < i.时间膨胀时长) {
                e.Attacker.GetComponent(136)
                    ?.SetTimeScale(i.优先级 - 1, i.时间膨胀值 * r, i.时间膨胀变化曲线, Math.min(i.时间膨胀时长 * o, i.时间膨胀时长 + s), 1);
                var a = t.CharacterCustomKeyTimeScale,
                    h = a?.length ?? 0;
                for (let t = 0; t < h; t++) {
                    var l = ModelManager_1.ModelManager.BulletModel.GetEntityIdByCustomKey(e.Attacker.Id, a[t], e
                        .BulletId.toString());
                    if (!l) return;
                    EntitySystem_1.EntitySystem.Get(l)
                        ?.GetComponent(136)
                        ?.SetTimeScale(i.优先级, i.时间膨胀值 * r, i.时间膨胀变化曲线, Math.min(i.时间膨胀时长 * o, i.时间膨胀时长 + s), 1)
                }
            }
        }
        Ofn(t) {
            var e, i, n, r, o, s, a;
            t.ReBulletData.Base.ContinuesCollision || (e = this.Entity.GetComponent(136)) && (i = this.Gcd(t), r = (
                        n = t.ReBulletData.TimeScale)
                    .TimeScaleOnHit, o = (a = this.qcd(t))
                    ?.VictimHitTimeScaleRatio?.ValueRatio ?? 1, s = a?.VictimHitTimeScaleRatio?.TimeRatio ?? 1, a =
                    a?.VictimHitTimeScaleRatio?.MaxExtraTime ?? 0, 0 < r.时间膨胀时长) && BulletUtil_1.BulletUtil
                .SetVictimTimeScale(t.BulletEntityId, this.Entity.Id, e, r.优先级, r.时间膨胀值 * o, r.时间膨胀变化曲线, Math.min(r
                    .时间膨胀时长 * s, r.时间膨胀时长 + a), 2, n.RemoveHitTimeScaleOnDestroy, i)
        }
        Gcd(t) {
            return 0 !== t.CalculateType && 0 < t.ReBulletData.TimeScale.TimeScaleOnHit.时间膨胀时长
        }
        Fcd(t) {
            this.Ofn(t)
        }
        RegisterComponent(t, e) {
            if (this.Ucd.has(t)) Log_1.Log.CheckError() && Log_1.Log.Error("SceneGameplay", 39,
                "[SceneItemHitComponent] RegisterComponent Failed: Already registered", ["EntityId", this.Entity
                    .Id
                ]);
            else {
                var i = new ComponentHitReg;
                if (this.Ucd.set(t, i), i.HitCompConfig = e) {
                    t = new BulletHitReg;
                    if (t.SetupConfig(e.HitBullet, e.AttackerHitTimeScaleRatio, e.VictimHitTimeScaleRatio), this.xcd
                        .push(t), e.AimParts && this.Hte)
                        for (const r of e.AimParts) {
                            var n = new AimPartUtils_1.AimPart(this.Hte);
                            n.InitSceneItem(r), this.AimParts.push(n)
                        }
                }
            }
        }
        AddComponentHitCondition(t, e) {
            var i;
            this.Ucd.has(t) || (i = new ComponentHitReg, this.Ucd.set(t, i)), this.Ucd.get(t)
                .ComponentHitConditionCheck.push(e)
        }
        RemoveComponentHitCondition(t, e) {
            t = this.Ucd.get(t)
                ?.ComponentHitConditionCheck;
            void 0 !== t && -1 !== (e = t.indexOf(e)) && t.splice(e, 1)
        }
        Gfn(t) {
            return SceneItemHitComponent_1.kfn.get(t)
        }
    };
SceneItemHitComponent.kfn = new Map([
    [8, 631236362],
    [1, -40693742],
    [9, 1688432695],
    [0, 178446985],
    [10, -1474770640],
    [3, -1876401816],
    [11, -350051159],
    [2, -2061161961]
]), SceneItemHitComponent = SceneItemHitComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(168)],
    SceneItemHitComponent), exports.SceneItemHitComponent = SceneItemHitComponent;
//# sourceMappingURL=SceneItemHitComponent.js.map
