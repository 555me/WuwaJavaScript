"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AiHateList = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    Time_1 = require("../../../Core/Common/Time"),
    EntitySystem_1 = require("../../../Core/Entity/EntitySystem"),
    GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    IComponent_1 = require("../../../UniverseEditor/Interface/IComponent"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    Global_1 = require("../../Global"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    CampUtils_1 = require("../../NewWorld/Character/Common/Blueprint/Utils/CampUtils"),
    GravityUtils_1 = require("../../Utils/GravityUtils"),
    MIN_HATE = 1,
    ONE_THOUSAND_MILLISECONDS = 1e3,
    tmpVector = Vector_1.Vector.Create();
class HatredItem {
    constructor() {
        this.HatredValue = 0, this.TauntValue = 0, this.DisengageTime = -1, this.DecreaseCdEndTime = 0, this
            .DecreaseEndTime = 0, this.NextDecreaseTime = 0, this.EarliestClearTime = 0, this.InMaxArea = !1
    }
    get InDecreasing() {
        return 0 < this.NextDecreaseTime
    }
    get HatredValueActual() {
        return this.HatredValue + this.TauntValue
    }
    AfterTriggerHatredDecrease() {
        Time_1.Time.WorldTime > this.DecreaseEndTime ? this.NextDecreaseTime = 0 : this.NextDecreaseTime +=
            ONE_THOUSAND_MILLISECONDS
    }
}
class AiHateList {
    constructor(t) {
        this.Bte = t, this.vie = void 0, this.Mie = 0, this.Eie = 0, this.Sie = 0, this.yie = 0, this.Iie = 0, this
            .Tie = 0, this.Lie = void 0, this.Die = void 0, this.Fo0 = !1, this.ia0 = 0, this.Uie = (e, t, i, s,
            h) => {
                var r = s.DamageData;
                if (0 === r.CalculateType) {
                    r = s.Damage;
                    if (!this.Lie?.Valid || !this.Lie.HasTag(-893996770)) {
                        var s = e.GetComponent(221);
                        if (!s?.Valid || !s.HasTag(-1566015933)) {
                            let t = e.GetComponent(3);
                            if (!t) {
                                s = e.GetComponent(250);
                                if (!(t = s?.GetCurrentOrLastDriver()
                                        ?.GetComponent(3))) return
                            }
                            2 === CampUtils_1.CampUtils.GetCampRelationship(this.Bte.CharActorComp.Actor.Camp, t
                                .Actor.Camp) && ((s = this.Aie.get(e.Id)) ? s.HatredValue += Math.max(MIN_HATE,
                                s.InDecreasing ? -r * this.vie.IncreaseRateWhenDecreasing : -r) : this.Pie(e
                                .Id, Math.max(MIN_HATE, -r), 0, "Damage"))
                        }
                    }
                }
            }, this.j8c = t => {
                this.Fo0 || t && EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName.CharDamage,
                    this.No0)
            }, this.xie = (t, e) => {
                var i;
                this.Fo0 && ((i = e ? EntitySystem_1.EntitySystem.Get(e.Id) : void 0) && EventSystem_1.EventSystem
                    .HasWithTarget(i, EventDefine_1.EEventName.CharDamage, this.No0) && EventSystem_1
                    .EventSystem.RemoveWithTarget(i, EventDefine_1.EEventName.CharDamage, this.No0), i =
                    EntitySystem_1.EntitySystem.Get(t.Id)) && EventSystem_1.EventSystem.AddWithTarget(i,
                    EventDefine_1.EEventName.CharDamage, this.No0), e && this.vie && (this.Die?.Valid && this
                    .Die === e && (EventSystem_1.EventSystem.EmitWithTarget(this.Bte.CharAiDesignComp.Entity,
                            EventDefine_1.EEventName.AiHateTargetChanged, t.Id, e.Id), this.Die = t,
                        ControllerHolder_1.ControllerHolder.BlackboardController.SetEntityIdByEntity(this.Bte
                            .CharActorComp.Entity.Id, "HateTarget", t.Id)), void 0 !== (i = this.Aie.get(e?.Id))
                    ) && (this.wie(t.Id, i, "ChangeRole"), this.Bie(e.Id, "InActive"))
            }, this.Mjs = (t, e) => {
                this.vie && void 0 !== (e = this.Aie.get(e?.Id)) && this.wie(t.Id, e, "VisionMorphBegin")
            }, this.CMl = (t, e) => {
                this.vie && void 0 !== (e = this.Aie.get(e?.Id)) && this.wie(t.Id, e, "VisionMorphEnd")
            }, this.Aie = new Map, this.bie = new Array, this.qie = new Array, this.Gie = 0, this.Nie = 0, this
            .Oie = 0, this.kie = 2, this.pr1 = t => {
                t === this.Bte.CharActorComp?.Entity.Id && this.Bie(0, "Dead")
            }, this.No0 = (t, e, i, s, h) => {
                if (!(Time_1.Time.WorldTime < this.ia0)) {
                    this.ia0 = Time_1.Time.WorldTime + 100;
                    e = e.Id, e = this.Aie.get(e);
                    if (e) {
                        e.HatredValue += MIN_HATE;
                        for (var [, r] of this.Aie) r.TauntValue = 0;
                        e.TauntValue = 100
                    }
                }
            }
    }
    get AiHate() {
        return this.vie
    }
    set AiHate(t) {
        if (this.vie !== t) {
            var e = this.Bte.CharActorComp.Entity.GetComponent(192);
            if (e && ((s = this.Fie()) && ControllerHolder_1.ControllerHolder.BlackboardController
                    .SetVectorValueByEntity(this.Bte.CharActorComp.Entity.Id, "CenterLocation", s.X, s.Y, s.Z), e
                    .SetChain(t ? t.MaxMoveFromBorn : 0, s)), this.vie = t, Log_1.Log.CheckInfo() && Log_1.Log.Info(
                    "AI", 6, "AiHateInternal Changed", ["Actor", this.Bte.CharActorComp?.Actor.GetName()], ["Id", t
                        ?.Id
                    ]), t) {
                for (var [, i] of this.Aie) i.DisengageTime = -1;
                t.ExcludeTag && (this.Mie = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(t.ExcludeTag)), t
                    .SwornHatredTag && (this.Eie = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(t
                        .SwornHatredTag)), this.Sie = t.DisengageDistanceRange.Min * t.DisengageDistanceRange.Min,
                    this.yie = t.DisengageDistanceRange.Max * t.DisengageDistanceRange.Max;
                var e = t.DisengageBornDistance.Min,
                    s = t.DisengageBornDistance.Max;
                e < 0 && s < 0 ? (this.Iie = Number.MAX_VALUE, this.Tie = Number.MAX_VALUE) : (this.Iie = e * e,
                    this.Tie = s * s)
            } else this.Die = void 0, this.Aie.clear(), Log_1.Log.CheckInfo() && Log_1.Log.Info("AI", 6,
                "RemoveHatredItem", ["AiActor", this.Bte.CharActorComp?.Actor.GetName()], ["Reason",
                    "SetAiHate"])
        }
    }
    RefreshAbilityComp() {
        this.Lie = this.Bte.CharAiDesignComp?.Entity?.GetComponent(221)
    }
    GetHatredMap() {
        return this.Aie
    }
    GetHatredMapDebugText() {
        let t = "";
        for (var [e, i] of this.Aie) {
            e = ControllerHolder_1.ControllerHolder.CharacterController.GetCharacterActorComponentById(e);
            e?.Valid && (t += "--" + e.Actor.GetName() + "(" + i.HatredValue + "," + i.TauntValue + "," + i
                .DisengageTime + ")\n")
        }
        return t += "AiHateConfig:" + this.AiHate.Id
    }
    GetCurrentTarget() {
        return this.Die
    }
    get IsCurrentTargetInMaxArea() {
        var t;
        return !!this.Die && !!(t = this.Aie.get(this.Die.Id)) && t.InMaxArea
    }
    BindEvents() {
        this.vie && (EventSystem_1.EventSystem.AddWithTarget(this.Bte.CharAiDesignComp.Entity, EventDefine_1
                .EEventName.CharBeDamage, this.Uie), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .OnChangeRole, this.xie), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CharOnRoleDead,
                this.pr1), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.VisionMorphBegin, this.Mjs),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.VisionMorphEnd, this.CMl))
    }
    UnBindEvents() {
        this.Bte.CharAiDesignComp.Valid && EventSystem_1.EventSystem.HasWithTarget(this.Bte.CharAiDesignComp.Entity,
                EventDefine_1.EEventName.CharBeDamage, this.Uie) && EventSystem_1.EventSystem.RemoveWithTarget(this
                .Bte.CharAiDesignComp.Entity, EventDefine_1.EEventName.CharBeDamage, this.Uie), EventSystem_1
            .EventSystem.Has(EventDefine_1.EEventName.OnChangeRole, this.xie) && EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.OnChangeRole, this.xie), EventSystem_1.EventSystem.Has(EventDefine_1
                .EEventName.VisionMorphBegin, this.Mjs) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .VisionMorphBegin, this.Mjs), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.VisionMorphEnd,
                this.CMl) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.VisionMorphEnd, this.CMl),
            EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CharOnRoleDead, this.pr1) && EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.CharOnRoleDead, this.pr1)
    }
    Clear(t = !0) {
        t && (this.vie = void 0), this.Die = void 0, this.Lie = void 0, this.UnBindEvents(), this.Bie(0, "Clear")
    }
    Tick(t) {
        var e;
        this.vie && (e = this.Bte.CharActorComp.ScaledHalfHeight, t = this.Vie(t * MathUtils_1.MathUtils
                .MillisecondToSecond, e), e = this.Die?.Id, this.Die = t ? ModelManager_1.ModelManager
            .CreatureModel.GetEntityById(t) : void 0, (t = this.Die?.Id) !== e && EventSystem_1.EventSystem
            .EmitWithTarget(this.Bte.CharAiDesignComp.Entity, EventDefine_1.EEventName.AiHateTargetChanged, t,
                e), t = this.Bte.CharAiDesignComp.Entity.Id, this.Die ? (ControllerHolder_1.ControllerHolder
                .BlackboardController.GetEntityIdByEntity(t, "HateTarget") !== this.Die.Id && ControllerHolder_1
                .ControllerHolder.BlackboardController.SetEntityIdByEntity(t, "HateTarget", this.Die.Id), e =
                this.Aie.get(this.Die.Id), Time_1.Time.WorldTime > e.DecreaseCdEndTime && e.HatredValue >
                MIN_HATE && (e.DecreaseCdEndTime = Time_1.Time.WorldTime + this.vie.DecreaseTimeCd, e
                    .DecreaseEndTime = Time_1.Time.WorldTime + this.vie.DecreaseTimeLength, e.NextDecreaseTime =
                    Time_1.Time.WorldTime + ONE_THOUSAND_MILLISECONDS)) : ControllerHolder_1.ControllerHolder
            .BlackboardController.HasValueByEntity(t, "HateTarget") && ControllerHolder_1.ControllerHolder
            .BlackboardController.RemoveValueByEntity(t, "HateTarget"))
    }
    wie(t, e, i) {
        this.Aie.has(t) ? this.Aie.set(t, e) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("AI", 6, "AddHatredItem", [
                "Actor", this.Bte.CharActorComp?.Actor.GetName()
            ], ["entityId", t], ["reason", i]), this.Aie.set(t, e), (i = EntitySystem_1.EntitySystem.Get(t))
            ?.Valid && (EventSystem_1.EventSystem.EmitWithTarget(i, EventDefine_1.EEventName.AiHateAddOrRemove,
                !0, this.Bte), this.Bte.AiPerceptionEvents.CollectAiHateEvent(!0, i)), EventSystem_1.EventSystem
            .EmitWithTarget(this.Bte.CharAiDesignComp.Entity, EventDefine_1.EEventName.AiInFight, 0 < this.Aie
                .size))
    }
    Pie(e, i = MIN_HATE, s, h = "None") {
        if (this.vie) {
            let t = this.Aie.get(e);
            return t ? (t.HatredValue = i, s && (t.TauntValue = s)) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("AI",
                    6, "AddHatredItemByValue", ["Actor", this.Bte.CharActorComp?.Actor.GetName()], ["entityId",
                        e
                    ], ["reason", h]), (t = new HatredItem)
                .HatredValue = i, s && (t.TauntValue = s), t.EarliestClearTime = Time_1.Time.WorldTime + this
                .vie.MinClearTime, this.Aie.set(e, t), (h = EntitySystem_1.EntitySystem.Get(e))
                ?.Valid && (EventSystem_1.EventSystem.EmitWithTarget(h, EventDefine_1.EEventName
                        .AiHateAddOrRemove, !0, this.Bte), this.Bte.AiPerceptionEvents.CollectAiHateEvent(!0,
                    h)), this.Bte.CharAiDesignComp?.Entity && EventSystem_1.EventSystem.EmitWithTarget(this.Bte
                    .CharAiDesignComp.Entity, EventDefine_1.EEventName.AiInFight, 0 < this.Aie.size)), t
        }
    }
    Bie(t, e) {
        if (Log_1.Log.CheckInfo() && Log_1.Log.Info("AI", 6, "RemoveHatredItem", ["Actor", this.Bte.CharActorComp
                ?.Actor.GetName()
            ], ["entityId", t], ["reason", e]), t) {
            if (this.Aie.has(t)) {
                const s = EntitySystem_1.EntitySystem.Get(t);
                s?.Valid && (EventSystem_1.EventSystem.EmitWithTarget(s, EventDefine_1.EEventName.AiHateAddOrRemove,
                        !1, this.Bte), this.Bte.AiPerceptionEvents.CollectAiHateEvent(!1, s)), this.Aie.delete(t),
                    EventSystem_1.EventSystem.EmitWithTarget(this.Bte.CharAiDesignComp.Entity, EventDefine_1
                        .EEventName.AiInFight, 0 < this.Aie.size)
            }
        } else if (this.Aie.size) {
            for (var [i] of this.Aie) {
                const s = EntitySystem_1.EntitySystem.Get(i);
                s?.IsInit && (EventSystem_1.EventSystem.EmitWithTarget(s, EventDefine_1.EEventName
                        .AiHateAddOrRemove, !1, this.Bte), this.Bte.AiPerceptionEvents.CollectAiHateEvent(!1,
                    s))
            }
            this.Aie.clear(), EventSystem_1.EventSystem.EmitWithTarget(this.Bte.CharAiDesignComp.Entity,
                EventDefine_1.EEventName.AiInFight, 0 < this.Aie.size)
        }
    }
    Vie(t, e) {
        var i = this.Bte.CharAiDesignComp.HatredInitLocation,
            s = this.Bte.CharActorComp.ActorLocationProxy;
        this.Hie(t, i, s, e), this.jie(i, s, e);
        let h = 0;
        for (const r of this.bie) this.Bie(r, this.qie[h]), ++h;
        return this.Gie
    }
    Hie(t, e, i, s) {
        this.Gie = 0, this.Nie = this.yie, this.Oie = 0, this.kie = 2, this.bie.length = 0, this.qie.length = 0;
        for (var [h, r] of this.Aie) {
            var n = ControllerHolder_1.ControllerHolder.CharacterController.GetCharacterActorComponentById(h);
            if (n && n.Entity.Active) {
                n.ActorLocationProxy.Subtraction(i, tmpVector);
                var a = GravityUtils_1.GravityUtils.ConvertToPlanarVectorForActor(this.Bte.CharActorComp,
                    tmpVector),
                    _ = (a += s - n.ScaledHalfHeight, tmpVector.SizeSquared()),
                    o = (e.Subtraction(n.ActorLocationProxy, tmpVector), GravityUtils_1.GravityUtils
                        .GetPlanarSizeSquared2dForActor(this.Bte.CharActorComp, tmpVector)),
                    a = (r.InMaxArea = this.Wie(_, a, o), r.InMaxArea && this.Kie(_, a, o));
                if (Time_1.Time.WorldTime < r.EarliestClearTime) !(r.DisengageTime <= 0) || r.InMaxArea && a || (r
                    .DisengageTime = Time_1.Time.WorldTime + MathUtils_1.MathUtils.GetRandomRange(this.vie
                        .DisengageTimeRange.Min, this.vie.DisengageTimeRange.Max));
                else {
                    if (!r.InMaxArea) {
                        this.bie.push(h), this.qie.push("MaxArea");
                        continue
                    }
                    if (0 < r.DisengageTime) {
                        if (a) r.DisengageTime = -1;
                        else if (r.TauntValue <= 0 && Time_1.Time.WorldTime > r.DisengageTime) {
                            this.bie.push(h), this.qie.push("MinAreaTimer");
                            continue
                        }
                    } else a || (r.DisengageTime = Time_1.Time.WorldTime + MathUtils_1.MathUtils.GetRandomRange(this
                        .vie.DisengageTimeRange.Min, this.vie.DisengageTimeRange.Max))
                }
                r.InDecreasing && Time_1.Time.WorldTime > r.NextDecreaseTime && (r.HatredValue = Math.max(MIN_HATE,
                    r.HatredValue * this.vie.DecreaseRate), r.AfterTriggerHatredDecrease());
                o = this.Qie(n.Entity, r.TauntValue);
                if (!(this.kie > o)) {
                    if (this.kie === o) {
                        if (this.Oie > r.HatredValueActual) continue;
                        if (this.Oie === r.HatredValueActual && this.Nie <= _) continue
                    }
                    this.kie = o, this.Oie = r.HatredValue, this.Nie = _, this.Gie = h
                }
            } else this.bie.push(h), this.qie.push("InActive")
        }
    }
    AddNewHateListForTaunt(t, e) {
        var i = this.Aie.get(t);
        i ? i.TauntValue = e : this.Pie(t, MIN_HATE, e, "Taunt")
    }
    RemoveHateListForTaunt(t) {
        t = this.Aie.get(t);
        t && (t.TauntValue = 0)
    }
    jie(t, e, i) {
        if (!(this.vie.BaseHatred <= 0) && this.Bte.AiPerception)
            for (const a of this.Bte.AiPerception.AllEnemies)
                if (!this.Aie.has(a)) {
                    var s = ControllerHolder_1.ControllerHolder.CharacterController.GetCharacterActorComponentById(
                        a);
                    if (s?.Valid) {
                        var h = this.Qie(s.Entity, 0);
                        if (!(h <= 1)) {
                            s.ActorLocationProxy.Subtraction(e, tmpVector);
                            var r = GravityUtils_1.GravityUtils.ConvertToPlanarVectorForActor(this.Bte
                                    .CharActorComp, tmpVector),
                                n = (r += i - s.HalfHeight, tmpVector.SizeSquared()),
                                s = (t.Subtraction(s.ActorLocationProxy, tmpVector), GravityUtils_1.GravityUtils
                                    .GetPlanarSizeSquared2dForActor(this.Bte.CharActorComp, tmpVector));
                            if (this.Kie(n, r, s)) {
                                r = this.Pie(a, MIN_HATE, 0, "Area");
                                if (r && (r.InMaxArea = !0), !(this.kie > h)) {
                                    if (this.kie === h) {
                                        if (this.Oie > MIN_HATE) continue;
                                        if (this.Oie === MIN_HATE && this.Nie <= n) continue
                                    }
                                    this.kie = h, this.Oie = MIN_HATE, this.Nie = n, this.Gie = a
                                }
                            }
                        }
                    }
                }
    }
    ChangeHatred(t, e, i) {
        if (0 === t)
            for (var [s, h] of this.Aie) h.HatredValue = h.HatredValue * e + i, h.HatredValue <= 0 && this.Bie(s,
                "ForceChanged");
        else {
            var r = this.Aie.get(t);
            r ? r.HatredValue = r.HatredValue * e + i : 0 < i && this.Pie(t, i, 0, "Blueprint")
        }
    }
    ClearHatred(t) {
        0 === t ? this.Bie(0, "Clear") : this.Bie(t, "Clear")
    }
    Qie(t, e) {
        if (!t?.Active) return 0;
        var i = t.GetComponent(189);
        if (i?.Valid && !i.IsInGame) return 0;
        i = t.GetComponent(221);
        if (i) {
            if (this.Mie && i.HasTag(this.Mie)) return 1;
            if (i.HasTag(1008164187)) return 2;
            if (0 < e) return 6;
            e = t.GetComponent(0)
                .GetPlayerId();
            if (!ControllerHolder_1.ControllerHolder.OnlineController.CheckPlayerNetHealthy(e)) return 3;
            if (this.Eie && i.HasTag(this.Eie)) return 5
        } else {
            e = t.GetComponent(0)
                .GetPlayerId();
            if (!ControllerHolder_1.ControllerHolder.OnlineController.CheckPlayerNetHealthy(e)) return 3
        }
        return 4
    }
    Kie(t, e, i) {
        return t < this.Sie && MathUtils_1.MathUtils.InRange(e, this.vie.DisengageHeightRange) && i < this.Iie
    }
    Wie(t, e, i) {
        return t < this.yie && MathUtils_1.MathUtils.InRange(e, this.vie.DisengageHeightRangeMax) && i < this.Tie
    }
    SharedHatredTarget(t) {
        var e;
        this.vie && !this.Die && ((e = this.Aie.get(t)) ? e.EarliestClearTime = Time_1.Time.WorldTime + this.vie
            .MinClearTime : this.Pie(t, MIN_HATE, 0, "Shared"))
    }
    Fie() {
        var t = this.Bte.CharActorComp.CreatureData.GetPbEntityInitData();
        if (t) {
            t = (0, IComponent_1.getComponent)(t.ComponentsData, "AiComponent")
                ?.CenterPoint;
            if (t) {
                var t = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(t);
                if (t) return t = Vector_1.Vector.Create(t.Transform?.Pos.X ?? 0, t.Transform?.Pos.Y ?? 0, t
                    .Transform?.Pos.Z ?? 0), Vector_1.Vector.Create(t.X, t.Y, t.Z);
                Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 50, "CenterPoint实体非法, 请指定【TsEntity_用例_投放】以外的实体")
            }
        }
    }
    OnEntityCampModified(t, e, i) {
        t.Id === this.Bte.CharAiDesignComp?.Entity.Id ? this.Bie(0, "ChangeCamp") : 2 !== CampUtils_1.CampUtils
            .GetCampRelationship(this.Bte.CharActorComp.Actor.Camp, i) && (this.Bie(t.Id, "ChangeCamp"), this.Die
                ?.Id === t.Id) && (i = this.Bte.CharActorComp.ScaledHalfHeight, t = this.Vie(0, i), this.Die = t ?
                ModelManager_1.ModelManager.CreatureModel.GetEntityById(t) : void 0)
    }
    BindPlayerDamageEvents() {
        var t;
        this.Fo0 || (this.Fo0 = !0, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnInitRole, this.j8c), (
                t = Global_1.Global.BaseCharacter) && (t = t.GetEntityNoBlueprint()) && EventSystem_1
            .EventSystem.AddWithTarget(t, EventDefine_1.EEventName.CharDamage, this.No0), Log_1.Log
        .CheckInfo() && Log_1.Log.Info("AI", 6, "BindPlayerDamageEvents", ["Actor", this.Bte.CharActorComp
                ?.Actor.GetName()
            ]))
    }
    UnBindPlayerDamageEvents() {
        var t;
        this.Fo0 && (this.Fo0 = !1, EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnInitRole, this.j8c),
                (t = Global_1.Global.BaseCharacter) && (t = t.GetEntityNoBlueprint()) && EventSystem_1.EventSystem
                .HasWithTarget(t, EventDefine_1.EEventName.CharDamage, this.No0) && EventSystem_1.EventSystem
                .RemoveWithTarget(t, EventDefine_1.EEventName.CharDamage, this.No0), Log_1.Log.CheckInfo()) && Log_1
            .Log.Info("AI", 6, "UnBindPlayerDamageEvents", ["Actor", this.Bte.CharActorComp?.Actor.GetName()])
    }
}
exports.AiHateList = AiHateList;
//# sourceMappingURL=AiHateList.js.map
