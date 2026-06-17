"use strict";
var __decorate = this && this.__decorate || function (t, i, e, s) {
    var h, o = arguments.length,
        a = o < 3 ? i : null === s ? s = Object.getOwnPropertyDescriptor(i, e) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, i, e, s);
    else
        for (var r = t.length - 1; 0 <= r; r--)(h = t[r]) && (a = (o < 3 ? h(a) : 3 < o ? h(i, e, a) : h(i, e)) ||
            a);
    return 3 < o && a && Object.defineProperty(i, e, a), a
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CharacterCaughtNewComponent = exports.CaughtBindingInfo = exports.CaughtTriggerInfo = void 0;
const UE = require("ue"),
    Time_1 = require("../../../../../Core/Common/Time"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    QueryTypeDefine_1 = require("../../../../../Core/Define/QueryTypeDefine"),
    EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent"),
    EntitySystem_1 = require("../../../../../Core/Entity/EntitySystem"),
    RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent"),
    DataTableUtil_1 = require("../../../../../Core/Utils/DataTableUtil"),
    FNameUtil_1 = require("../../../../../Core/Utils/FNameUtil"),
    Rotator_1 = require("../../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    TraceElementCommon_1 = require("../../../../../Core/Utils/TraceElementCommon"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    GlobalData_1 = require("../../../../GlobalData"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    CombatMessage_1 = require("../../../../Module/CombatMessage/CombatMessage"),
    CombatLog_1 = require("../../../../Utils/CombatLog"),
    BulletController_1 = require("../../../Bullet/BulletController"),
    BulletUtil_1 = require("../../../Bullet/BulletUtil"),
    CharacterUnifiedStateTypes_1 = require("./Abilities/CharacterUnifiedStateTypes"),
    SkillUtils_1 = require("./Skill/SkillUtils"),
    DEFAULT_CAUGHT_LEVEL = 10,
    ZOOM_PRECENTAGE = .1,
    ADD_LENGTH = 5,
    IS_DEBUG = !1,
    PROFILE_KEY2 = "FightCameraLogicComponent_CheckCollision_Camera",
    DISABLE_CORRECT_MONSTER_ID = 125850038;
class CaughtTriggerInfo {
    constructor() {
        this.Jh = void 0, this.Index = 0, this.CaughtId = "", this.AYo = void 0, this.TriggerInfo = void 0, this
            .BulletEntity = void 0, this.BulletActorComponent = void 0, this.Handle = void 0
    }
    Init(t, i, e, s, h) {
        this.Jh = e.Entity, this.CaughtId = t, this.AYo = i, this.TriggerInfo = this.AYo.TriggerInfo;
        t = BulletUtil_1.BulletUtil.CreateBulletFromAN(e.Actor, this.TriggerInfo.BulletId, e.ActorTransform, h, !1,
            s.CaughtTriggerAnsMessageId);
        this.BulletEntity = ModelManager_1.ModelManager.BulletModel?.GetBulletEntityById(t), this
            .BulletActorComponent = this.BulletEntity?.GetComponent(183), this.BulletEntity && (this.BulletEntity
                .GetBulletInfo()
                .AddTagId(1481010069), this.Handle = t => {
                    var i = t?.Target;
                    this.BulletEntity && i?.Valid && this.BulletEntity.Id === t.BulletEntityId && ((t = i
                            .GetComponent(0))
                        .GetEntityType() !== Protocol_1.Aki.Protocol.kks.Proto_Player && t.GetEntityType() !==
                        Protocol_1.Aki.Protocol.kks.Proto_Monster || s.TryCaught(this, i))
                }, EventSystem_1.EventSystem.AddWithTarget(this.Jh, EventDefine_1.EEventName.CharHitLocal, this
                    .Handle))
    }
    Clear() {
        this.BulletEntity && EventSystem_1.EventSystem.RemoveWithTarget(this.Jh, EventDefine_1.EEventName
                .CharHitLocal, this.Handle), BulletController_1.BulletController.DestroyBullet(this.BulletEntity.Id,
                !1), this.Index = 0, this.CaughtId = "", this.TriggerInfo = void 0, this.AYo = void 0, this
            .BulletEntity = void 0, this.BulletActorComponent = void 0, this.Handle = void 0
    }
}
exports.CaughtTriggerInfo = CaughtTriggerInfo;
class CaughtBindingInfo {
    constructor(t, i, e, s, h) {
        this.CaughtId = "", this.AYo = void 0, this.BindingInfo = void 0, this.BulletEntityId = void 0, this
            .BulletActorComponent = void 0, this.Targets = [], this.CaughtId = t, this.AYo = i, this.BindingInfo =
            this.AYo.BindingInfo, this.BindingInfo.BulletId && (this.BulletEntityId = BulletUtil_1.BulletUtil
                .CreateBulletFromAN(e.Actor, this.BindingInfo.BulletId, e.ActorTransform, h, !1, s
                    .CaughtBindingAnsMessageId)), this.BulletActorComponent = this.BulletEntity?.GetComponent(183)
    }
    get BulletEntity() {
        if (this.BulletEntityId) return EntitySystem_1.EntitySystem.Get(this.BulletEntityId)
    }
    Clear() {
        this.CaughtId = "", this.BindingInfo = void 0, this.AYo = void 0, this.BulletEntityId = void 0, this
            .BulletActorComponent = void 0
    }
}
exports.CaughtBindingInfo = CaughtBindingInfo;
let CharacterCaughtNewComponent = class CharacterCaughtNewComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.m1t = void 0, this.Xte = void 0, this.HBr = void 0, this.Gce = void 0, this
            .cBe = void 0, this.Hte = void 0, this.t4r = void 0, this.i4r = void 0, this.o4r = void 0, this
            .r4r = void 0, this.nWl = 0, this.n4r = Vector_1.Vector.Create(), this.Gue = Rotator_1.Rotator
            .Create(), this.s4r = new Map, this.a4r = new Map, this.h4r = void 0, this.Bv1 = TimeUtil_1.TimeUtil
            .Millisecond, this.l4r = new Map, this._4r = (t, i) => {
                i && (this.sWl && this.EndCaught(), this.aWl) && this.EndBeCaught()
            }, this.sWl = !1, this.aWl = !1, this.XZu = !1, this.hWl = !1, this.PendingCaughtList = new Map,
            this.lWl = new Map, this.wmo = 0, this.CaughtTriggerAnsMessageId = void 0, this
            .CaughtBindingAnsMessageId = void 0, this.Fse = void 0, this.c4r = Vector_1.Vector.Create(), this
            .uae = Vector_1.Vector.Create(), this.Wxr = !1, this.m4r = !1, this.k0m = Vector_1.Vector.Create(),
            this.n5t = Vector_1.Vector.Create(), this.OnCatcherForceRemove = (t, i) => {
                t !== Protocol_1.Aki.Protocol.Fks.Proto_RemoveTypeForce && t !== Protocol_1.Aki.Protocol.Fks
                    .Proto_RemoveTypeNormal || this.aWl && this.EndBeCaught(), EventSystem_1.EventSystem
                    .HasWithTarget(i, EventDefine_1.EEventName.RemoveEntity, this.OnCatcherForceRemove) &&
                    EventSystem_1.EventSystem.RemoveWithTarget(i, EventDefine_1.EEventName.RemoveEntity, this
                        .OnCatcherForceRemove)
            }
    }
    OnInit() {
        return this.Xte = this.Entity.GetComponent(221), this.m1t = this.Entity.GetComponent(188), !0
    }
    OnStart() {
        this.HBr = this.Entity.GetComponent(189), this.Gce = this.Entity.GetComponent(192), this.cBe = this
            .Entity.GetComponent(45), this.Hte = this.Entity.GetComponent(3);
        var t = this.Entity.GetComponent(0);
        return this.t4r = t?.GetEntityPropertyConfig(), this.f4r(), this.p4r(), this.i4r = this.Xte
            .ListenForTagAddOrRemove(1008164187, this._4r), this.ewr(), !0
    }
    OnEnd() {
        this.v4r(), this.Xte?.Valid && (this.Xte.RemoveTag(665255436), this.Xte.RemoveTag(-648310348), this.Xte
            .RemoveTag(-1697149502)), this.i4r && this.i4r.EndTask(), this.i4r = void 0;
        for (var [, t] of this.s4r) t.Clear();
        this.s4r.clear();
        for (var [, i] of this.a4r) i.Clear();
        return this.a4r.clear(), !0
    }
    OnActivate() {
        this.h4r = ConfigManager_1.ConfigManager.WorldConfig.GetCaughtDataInfo()
    }
    OnChangeTimeDilation(t) {
        var i = this.Entity.GetComponent(136)
            ?.CurrentTimeScale ?? 1;
        this.Bv1 = t * i * TimeUtil_1.TimeUtil.Millisecond
    }
    OnTick(t) {
        var i = t * this.Bv1;
        if (0 < this.PendingCaughtList.size) {
            var e, s, h, o, a, r, n = [];
            for ([e, s] of this.PendingCaughtList) s && (1 < s[2] ? (n.push(e), CombatLog_1.CombatLog.Info(
                    "Caught", this.Entity, "超时移除抓取搁置", ["caught id", e])) : s[2] += i, (h = s[0]
                    ?.GetComponent(57))
                ?.aWl) && IS_DEBUG && (o = this.a4r.get(e)) && o.BulletActorComponent && (a = (r = o
                    .BulletActorComponent.Owner)
                .D_K2_GetActorLocation(), this.c1u(r, a, e.toString(), 8, new UE.LinearColor(1, 1, 0, 1)),
                r = h.d1u(o.BindingInfo.TargetBoneName, 0)
                ?.GetLocation(), this.c1u(h.Hte?.Actor, r, `id:${o.CaughtId.toString()},caught bone:` + o
                    .BindingInfo.TargetBoneName, 4, new UE.LinearColor(0, 1, 1, 1)));
            for (const c of n) this.PendingCaughtList.delete(c)
        }
        if (0 < this.lWl.size) {
            var _, l, C, g, u, m, v = [];
            for ([_, l] of this.lWl) l && (1 < l[2] ? (v.push(_), CombatLog_1.CombatLog.Info("Caught", this
                    .Entity, "超时移除远端抓取搁置", ["caught id", _])) : l[2] += i, (C = l[0]?.GetComponent(57))
                ?.aWl) && IS_DEBUG && (g = this.a4r.get(_)) && g.BulletActorComponent && (u = (m = g
                    .BulletActorComponent.Owner)
                .D_K2_GetActorLocation(), this.c1u(m, u, _.toString(), 8, new UE.LinearColor(1, 0, 1, 1)),
                m = C.d1u(g.BindingInfo.TargetBoneName, 0)
                ?.GetLocation(), this.c1u(C.Hte?.Actor, m, `id:${g.CaughtId.toString()},caught bone:` + g
                    .BindingInfo.TargetBoneName, 4, new UE.LinearColor(0, 1, 1, 1)));
            for (const d of v) this.lWl.delete(d)
        }
        this.aWl && !this.XZu && this.CorrectPosition()
    }
    p4r() {
        for (let t = 0; t < 33; t++) {
            var i = this.Hte.Actor.CapsuleComponent.GetCollisionResponseToChannel(t);
            this.l4r.set(t, i)
        }
    }
    f4r() {
        switch (this.Entity.GetComponent(0)
            .GetEntityType()) {
            case Protocol_1.Aki.Protocol.kks.Proto_Player:
            case Protocol_1.Aki.Protocol.kks.Proto_Monster:
                this.r4r = this.t4r?.CaughtLevel;
                break;
            default:
                this.r4r = DEFAULT_CAUGHT_LEVEL
        }
    }
    M4r(i, t) {
        if (!i) return !0;
        if (0 === i.Num()) return !0;
        var e = t.GetComponent(221);
        for (let t = 0; t < i.Num(); t++) {
            var s = i.Get(t);
            if (s && e.HasTag(s.TagId)) return !0
        }
        return !1
    }
    E4r(t, i) {
        return !t || this.Entity.GetComponent(45)
            .SkillTarget?.Id === i
    }
    S4r(t, i) {
        this.Hte.Actor.CapsuleComponent.SetCollisionResponseToChannel(t, i), CombatLog_1.CombatLog.Info(
            "Caught", this.Entity, "抓取设置对象碰撞通道", ["通道", t], ["应答", i])
    }
    y4r(i) {
        if (i)
            for (let t = i.Num() - 1; 0 <= t; t--) {
                var e = i.GetKey(t);
                this.S4r(e, i.Get(e))
            }
    }
    I4r() {
        if (this.l4r) {
            var t, i, e = this.Hte.Actor.CapsuleComponent;
            for ([t, i] of this.l4r) e.SetCollisionResponseToChannel(t, i)
        }
    }
    T4r() {
        var t, i;
        this.o4r ? "" !== (i = this.o4r.BindingInfo.TargetMontagePath) && (t = this.Entity?.GetComponent(27)) &&
            (i = t.CreateTaskWithName(i)) && t.PlayMontageTaskWhenReady(i, 0, void 0) : CombatLog_1.CombatLog
            .Warn("Caught", this.Entity, "[Caught.PlayCaughtMontage] 没有CaughtInfoInternal数据", ["EntityID:", this
                .Entity.Id
            ])
    }
    D4r(t) {
        var i = Vector_1.Vector.Create(),
            e = Vector_1.Vector.Create();
        if (0 !== this.nWl) {
            var s = EntitySystem_1.EntitySystem.Get(this.nWl),
                h = (this.Gue.Reset(), this.Hte);
            switch (e.DeepCopy(h.Actor.D_K2_GetActorLocation()), t.BindingInfo.CaughtDirectionType) {
                case 0:
                    i.DeepCopy(s.GetComponent(3)
                            .ActorLocationProxy), i.SubtractionEqual(e), MathUtils_1.MathUtils
                        .LookRotationUpFirst(i, this.Gce.GravityUp, this.Gue);
                    break;
                case 1:
                    if (!t.BulletActorComponent) return;
                    i.FromUeVector(t.BulletActorComponent.ActorLocationProxy), i.SubtractionEqual(e),
                        MathUtils_1.MathUtils.LookRotationUpFirst(i, this.Gce.GravityUp, this.Gue);
                    break;
                case 2:
                    if (!t.BulletActorComponent) return;
                    i.FromUeVector(t.BulletActorComponent.ActorLocationProxy), i.Subtraction(this.n4r, i), i
                        .Set(-i.X, -i.Y, 0), MathUtils_1.MathUtils.LookRotationUpFirst(i, this.Gce.GravityUp,
                            this.Gue);
                    break;
                case 3:
                    return
            }
            h.SetActorRotation(this.Gue.ToUeRotator(), "抓取", !1)
        }
    }
    d1u(t, i) {
        return SkillUtils_1.SkillUtils.GetTargetSocketTransform(this.Entity, t, i, "抓取")
    }
    Rkd(t) {
        return this.Hte.SkeletalMesh.GetRefBoneWorldPosition(FNameUtil_1.FNameUtil.GetDynamicFName(t))
    }
    BeginCaughtTrigger(i, e) {
        if (CombatLog_1.CombatLog.Info("Caught", this.Entity, "开始抓取触发器", ["skillId", e], ["caughtIds", i]), i)
            for (let t = 0; t < i.Num(); t++) {
                var s = i.Get(t),
                    h = DataTableUtil_1.DataTableUtil.GetDataTableRow(this.h4r, s.toString());
                if (!h) return void CombatLog_1.CombatLog.Warn("Caught", this.Entity, "抓取失败，配置不存在", ["caughtId",
                    s
                ]);
                this.wmo = e;
                var o = new CaughtTriggerInfo;
                o.Init(s, h, this.Hte, this, this.wmo), CombatLog_1.CombatLog.Info("Caught", this.Entity,
                    "创建抓取触发器信息", ["id", s]), this.s4r.set(s, o)
            }
    }
    EndCaughtTrigger() {
        CombatLog_1.CombatLog.Info("Caught", this.Entity, "结束抓取触发器", ["caughtIds", [...this.s4r.keys()]]);
        for (var [, t] of this.s4r) t.Clear();
        this.s4r.clear()
    }
    CheckCaught(t, i) {
        var e, s, h, o, a = i.GetComponent(0);
        return !(a.IsRole() || a.IsMonster() && 4 === a.GetMonsterMatchType()) || (a = this.Xte, e = i
                .GetComponent(221), s = i.GetComponent(57), h = e.HasTag(501201e3), o = e.HasTag(-1800191060),
                a = a.HasTag(1105662407), e.HasTag(-648310348)) || !this.M4r(t.TriggerInfo.CaughtTargetTag,
            i) || !this.E4r(t.TriggerInfo.CaughtAimTarget, i.Id) || e.HasTag(943579542) ? 2 : !(h && o && a) &&
            (h || e.HasTag(627353781) || s.A4r(this.Entity) || t.TriggerInfo.CaughtLevel < s.r4r) ? 1 : 0
    }
    SetCaughtTriggerAnsInfo(t) {
        this.CaughtTriggerAnsMessageId = t
    }
    SetCaughtBindingAnsInfo(t) {
        this.CaughtBindingAnsMessageId = t
    }
    TryCaught(t, i) {
        switch (this.CheckCaught(t, i)) {
            case 0:
                var e = this.a4r.get(t.CaughtId);
                if (this.sWl && e) {
                    if (e.Targets.length >= t.TriggerInfo.CaughtMxNumber) return;
                    this.CaughtTarget(e, i)
                } else CombatLog_1.CombatLog.Info("Caught", this.Entity, "抓取目标至搁置", ["target EntityId", i.Id], [
                    "target CreatureDataId", ModelManager_1.ModelManager.CreatureModel
                    .GetCreatureDataId(i.Id)
                ], ["CaughtId", t.CaughtId]), this.PendingCaughtList.set(t.CaughtId, [i, Time_1.Time
                    .NowSeconds, 0
                ]);
                GlobalData_1.GlobalData.BpEventManager.CaughtEntity.Broadcast(this.Entity.Id, i.Id, t.CaughtId,
                        0), this.Entity.GetComponent(128)
                    ?.SetTakeOverTick(!0);
                break;
            case 1:
                GlobalData_1.GlobalData.BpEventManager.CaughtEntity.Broadcast(this.Entity.Id, i.Id, t.CaughtId,
                    1);
                break;
            case 2:
                GlobalData_1.GlobalData.BpEventManager.CaughtEntity.Broadcast(this.Entity.Id, i.Id, t.CaughtId,
                    2)
        }
    }
    BeginCaught(i, e) {
        CombatLog_1.CombatLog.Info("Caught", this.Entity, "开始抓取绑定器", ["skillId", e], ["caughtIds", i]), this
            .sWl = !0, this.Xte?.AddTag(665255436);
        for (let t = 0; t < i.Num(); t++) {
            var s = i.Get(t),
                h = DataTableUtil_1.DataTableUtil.GetDataTableRow(this.h4r, s.toString());
            if (!h) return void CombatLog_1.CombatLog.Warn("Caught", this.Entity, "抓取失败，配置不存在", ["caughtId",
            s]);
            this.wmo = e;
            var h = new CaughtBindingInfo(s, h, this.Hte, this, this.wmo),
                o = (this.a4r.set(s, h), this.PendingCaughtList.get(s)),
                o = (CombatLog_1.CombatLog.Info("Caught", this.Entity, "创建抓取绑定信息", ["CaughtId", s], [
                    "target EntityId", o?.[0].Id
                ]), o && this.CaughtTarget(h, o[0]), this.lWl.get(s));
            o && (CombatLog_1.CombatLog.Info("Caught", this.Entity, "抓取远端搁置目标", ["id", s], ["remote id", o[0]
                    .Id]), o[0].GetComponent(57)
                .P4r(h, this.Entity, !0))
        }
    }
    CaughtTarget(i, t) {
        CombatLog_1.CombatLog.Info("Caught", this.Entity, "抓取目标", ["CaughtId", i.CaughtId], ["target EntityId",
            t.Id
        ]);
        var e = this.Entity.GetComponent(188);
        for (let t = 0; t < i.BindingInfo.SourceBuffIds.Num(); t++) e.AddBuff(Number(i.BindingInfo.SourceBuffIds
            .Get(t)), {
            InstigatorId: e.CreatureDataId,
            PreMessageId: this.CaughtBindingAnsMessageId,
            Reason: "抓取目标添加buff"
        });
        t.GetComponent(57)
            .BeginBeCaught(i, this.Entity)
    }
    EndCaught() {
        CombatLog_1.CombatLog.Info("Caught", this.Entity, "结束抓取绑定器"), this.sWl = !1;
        for (var [, t] of this.a4r) {
            for (const i of t.Targets) i.GetComponent(57)
                .EndBeCaught();
            "" !== t.BindingInfo.EndBulletId && BulletUtil_1.BulletUtil.CreateBulletFromAN(this.Hte.Actor, t
                    .BindingInfo.EndBulletId, this.Hte.ActorTransform, this.wmo, !1, this
                    .CaughtBindingAnsMessageId), t.BulletEntityId && t.BindingInfo.DestroyBullet &&
                BulletController_1.BulletController.DestroyBullet(t.BulletEntityId, t.BindingInfo
                    .SummonChildBullet), t.Clear()
        }
        this.a4r.clear(), this.Xte.RemoveTag(665255436)
    }
    BeginBeCaught(i, t) {
        CombatLog_1.CombatLog.Info("Caught", this.Entity, "此对象开始被抓取", ["CaughtId", i.CaughtId]);
        var e = ModelManager_1.ModelManager.CharacterModel.GetHandleByEntity(t),
            s = (EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.RemoveEntity, this
                .OnCatcherForceRemove) || EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1
                .EEventName.RemoveEntity, this.OnCatcherForceRemove), this.cBe.StopAllSkills(
                "CharacterCaughtNewComponent.BeginBeCaught"), this.P4r(i, t), t.GetComponent(57));
        for (let t = 0; t < i.BindingInfo.TargetBuffIds.Num(); t++) this.m1t.AddBuff(Number(i.BindingInfo
            .TargetBuffIds.Get(t)), {
            InstigatorId: this.m1t.CreatureDataId,
            PreMessageId: s.CaughtBindingAnsMessageId,
            Reason: "被抓取者添加buff"
        });
        e = Protocol_1.Aki.Protocol.Le_.create();
        e.YVn = Protocol_1.Aki.Protocol.L4s.create(), e.YVn.Zjn = MathUtils_1.MathUtils.NumberToLong(t
                .GetComponent(0)
                .GetCreatureDataId()), e.YVn._Wn = MathUtils_1.MathUtils.BigIntToLong(BigInt(i.CaughtId)), e.YVn
            .uWn = !1, CombatMessage_1.CombatNet.Send(22650, this.Entity, e)
    }
    Vh1(t, i) {
        CombatLog_1.CombatLog.Info("Caught", this.Entity, "远端被抓取");
        var e = i.GetComponent(57),
            s = e.a4r.get(t);
        e.sWl && s ? this.P4r(s, i, !0) : (CombatLog_1.CombatLog.Info("Caught", this.Entity, "远端被抓取至搁置", [
            "CaughtId", t
        ], ["InCaught", e.sWl], ["bindingInfo", !!s]), e.lWl.set(t, [this.Entity, Time_1.Time
            .NowSeconds, 0
        ]))
    }
    P4r(t, i, e = !1) {
        CombatLog_1.CombatLog.Info("Caught", this.Entity, "开始被抓取", ["CaughtId", t.CaughtId], ["位置", this.Hte
                ?.Actor.D_K2_GetActorLocation()
            ], ["速度", this.Hte?.ActorVelocity]), t.Targets.push(this.Entity), this.n5t.Reset(), this.aWl = !0,
            this.hWl = e, this.o4r = t, this.nWl = i.Id, this.Gce.SetForceSpeed(Vector_1.Vector
            .ZeroVectorProxy), this.Hte?.Actor.KuroSetMovementMode({
                Mode: 5,
                CustomMode: 0,
                Context: "[CharacterCaughtNewComponent.BeginBeCaughtInternal]"
            }), this.HBr.SetMoveState(CharacterUnifiedStateTypes_1.ECharMoveState.Captured), this.XZu = i
            .GetComponent(0)
            ?.GetPbDataId() === DISABLE_CORRECT_MONSTER_ID, this.Hte?.SetEnableVoxelDetection(!1,
                "被抓取者关闭体素检测，防止因为穿地导致误检测"), this.Gce.EndWhirlpool("被抓取时终止位移吸附"), this.y4r(t.BindingInfo
                .CollisionResponseToChannel), this.T4r(), this.Xte.AddTag(-648310348), this.Xte.AddTag(-
                1697149502);
        var s, h, o, a, e = t.BulletEntity;
        e?.Valid ? (h = (s = t.BulletActorComponent.Owner)
                .D_K2_GetActorLocation(), (o = BulletController_1.BulletController.GetActionCenter()
                    .CreateBulletActionInfo(14))
                .IsParentActor = !1, o.Actor = this.Hte.Actor, o.LocationRule = 2, o.RotationRule = 2, o
                .ScaleRule = 2, o.WeldSimulatedBodies = !0, o.RelativeRotation = e.GetBulletInfo()
                .BulletDataMain?.Data.基础设置.初始旋转, t.BindingInfo.TargetBoneName && (a = this.Rkd(t.BindingInfo
                    .TargetBoneName)) && (a = this.Hte.ActorTransform.InverseTransformPosition(a), o
                    .RelativeLocation = a.op_Multiply(-1)), IS_DEBUG && (this.c1u(s, h, t.CaughtId.toString(),
                    16, new UE.LinearColor(1, 1, 0, 1)), this.m1u(t)), BulletController_1.BulletController
                .GetActionRunner()
                .AddAction(e.GetBulletInfo(), o)) : CombatLog_1.CombatLog.Warn("Caught", this.Entity, "抓取绑定失败"),
            this.D4r(t), (0, RegisterComponent_1.isComponentInstance)(this.Hte, 3) && this.Hte
            .SetRadiusAndHalfHeight(this.Hte.Radius * ZOOM_PRECENTAGE, this.Hte.HalfHeight * ZOOM_PRECENTAGE, !
                1), GlobalData_1.GlobalData.BpEventManager.抓取目标成功时.Broadcast(i.Id, this.Entity.Id, t.CaughtId)
    }
    EndBeCaught() {
        var t;
        CombatLog_1.CombatLog.Info("Caught", this.Entity, "结束被抓取"), this.EndBeCaughtInternal(), this.hWl || ((
                t = Protocol_1.Aki.Protocol.Le_.create())
            .YVn = Protocol_1.Aki.Protocol.L4s.create(), t.YVn.uWn = !0, CombatLog_1.CombatLog.Info(
                "Caught", this.Entity, "此对象结束被抓取,若联机通知远端", ["CaughtId", this.o4r?.CaughtId]),
            CombatMessage_1.CombatNet.Send(22650, this.Entity, t))
    }
    EndBeCaughtHandle() {
        CombatLog_1.CombatLog.Info("Caught", this.Entity, "远端结束被抓取"), this.EndBeCaughtInternal()
    }
    EndBeCaughtInternal() {
        var t;
        this.aWl && (this.aWl = !1, this.XZu = !1, this.Xte.RemoveTag(-648310348), this.Xte.RemoveTag(-
                1697149502), (t = this.Hte) && (t.ResetCapsuleRadiusAndHeight(), MathUtils_1.MathUtils
                .LookRotationUpFirst(t.ActorForwardProxy, this.Gce.GravityUp, this.Gue), t.SetActorRotation(
                    this.Gue.ToUeRotator(), "EndBeCaught", !1)), this.nWl && (t?.Actor.K2_DetachFromActor(1,
                1, 1), this.I4r()), t?.Actor.KuroSetMovementMode({
                Mode: 3,
                CustomMode: 0,
                Context: "[CharacterCaughtNewComponent.EndBeCaughtInternal]"
            }), this.HBr.SetMoveState(CharacterUnifiedStateTypes_1.ECharMoveState.Other), this.x4r(), this
            .o4r = void 0, t?.SetEnableVoxelDetection(!0, "被抓取者结束被抓取状态，恢复体素检测"), this.nWl = 0, CombatLog_1
            .CombatLog.Info("Caught", this.Entity, "结束被抓取后状态信息", ["位置", t?.Actor.D_K2_GetActorLocation()], [
                "速度", t?.ActorVelocity
            ]))
    }
    x4r() {
        var t = this.Hte,
            i = EntitySystem_1.EntitySystem.Get(this.nWl);
        if (i) {
            var e = ModelManager_1.ModelManager.CharacterModel.GetHandleByEntity(i);
            EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.RemoveEntity, this
                    .OnCatcherForceRemove) && EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1
                    .EEventName.RemoveEntity, this.OnCatcherForceRemove), this.Fse.HitResult?.Clear(), this.Fse
                .WorldContextObject = GlobalData_1.GlobalData.World;
            const s = i.GetComponent(3)
                .ActorLocation;
            TraceElementCommon_1.TraceElementCommon.SetStartLocation(this.Fse, s), TraceElementCommon_1
                .TraceElementCommon.SetEndLocation(this.Fse, t.ActorLocation), this.Fse.Radius = .3, this.Wxr =
                TraceElementCommon_1.TraceElementCommon.SphereTrace(this.Fse, PROFILE_KEY2), this.Wxr && (
                    TraceElementCommon_1.TraceElementCommon.GetHitLocation(this.Fse.HitResult, 0, this.n5t), e =
                    s.op_Subtraction(t.ActorLocation), this.k0m.DeepCopy(e), this.n5t = this
                    .SetAddRadiusLocation(this.k0m, this.n5t, t.Radius + ADD_LENGTH), this.n5t.IsZero() || (
                        CombatLog_1.CombatLog.Info("Caught", this.Entity, "被抓取结束时与抓取者碰撞检测修正", ["FixPos", this
                            .n5t
                        ], ["StartTrace", s], ["EndTrace", t.ActorLocation], ["Radius", t.Radius]), t
                        .SetActorLocation(this.n5t.ToUeVector(), "抓取.结束被抓取", !1)))
        } else CombatLog_1.CombatLog.Error("Caught", this.Entity, "该实体被抓取结束时无法找到抓取者！", ["BeCaughtEntity", this
            .Entity.Id
        ]);
        this.Fse.HitResult?.Clear(), this.Fse.WorldContextObject = GlobalData_1.GlobalData.World;
        const s = Vector_1.Vector.Create(t.ActorLocation.X, t.ActorLocation.Y, t.ActorLocation.Z + t
            .ScaledHalfHeight + ADD_LENGTH);
        i = Vector_1.Vector.Create(t.ActorLocation.X, t.ActorLocation.Y, t.ActorLocation.Z - t
            .ScaledHalfHeight - ADD_LENGTH);
        TraceElementCommon_1.TraceElementCommon.SetStartLocation(this.Fse, s), TraceElementCommon_1
            .TraceElementCommon.SetEndLocation(this.Fse, i), this.Fse.Radius = .3, this.Wxr =
            TraceElementCommon_1.TraceElementCommon.SphereTrace(this.Fse, PROFILE_KEY2), this.Wxr && (
                TraceElementCommon_1.TraceElementCommon.GetHitLocation(this.Fse.HitResult, 0, this.n5t), this
                .n5t.Addition(Vector_1.Vector.Create(0, 0, t.ScaledHalfHeight + ADD_LENGTH), this.n5t), this.n5t
                .IsZero() || (CombatLog_1.CombatLog.Info("Caught", this.Entity, "被抓取结束时地面碰撞检测修正", ["FixPos",
                    this.n5t
                ], ["StartTrace", s], ["EndTrace", t.ActorLocation], ["ScaledHalfHeight", t
                    .ScaledHalfHeight
                ]), t.SetActorLocation(this.n5t.ToUeVector(), "抓取.结束被抓取", !1)))
    }
    w4r(t, i) {
        var e = t.GetComponent(191);
        e ? e.GetCameraPosition(i) : i.DeepCopy(t.GetComponent(1)
            .ActorLocationProxy)
    }
    A4r(t) {
        return this.Fse.HitResult?.Clear(), this.Fse.WorldContextObject = GlobalData_1.GlobalData.World, this
            .w4r(t, this.c4r), this.w4r(this.Entity, this.uae), TraceElementCommon_1.TraceElementCommon
            .SetStartLocation(this.Fse, this.c4r), TraceElementCommon_1.TraceElementCommon.SetEndLocation(this
                .Fse, this.uae), this.Fse.Radius = .3, this.Wxr = TraceElementCommon_1.TraceElementCommon
            .SphereTrace(this.Fse, PROFILE_KEY2), this.m4r = this.Wxr, this.m4r
    }
    CorrectPosition() {
        var t = EntitySystem_1.EntitySystem.Get(this.nWl);
        t && t.Valid || this.aWl && this.EndBeCaught()
    }
    ewr() {
        this.Fse = UE.NewObject(UE.TraceSphereElement.StaticClass()), this.Fse.bIsSingle = !0, this.Fse
            .bIgnoreSelf = !0, this.Fse.bTraceComplex = !0, (0, RegisterComponent_1.isComponentInstance)(this
                .Hte, 3) && (this.Fse.Radius = this.Hte.DefaultRadius, this.Fse.ActorsToIgnore.Add(this.Hte
                .Actor)), IS_DEBUG && (this.Fse.DrawTime = 5, this.Fse.SetDrawDebugTrace(1)), this.Fse
            .AddObjectTypeQuery(QueryTypeDefine_1.KuroObjectTypeQuery.WorldStatic), this.Fse.AddObjectTypeQuery(
                QueryTypeDefine_1.KuroObjectTypeQuery.WorldStaticIgnoreBullet)
    }
    v4r() {
        this.Fse && (this.Fse.Dispose(), this.Fse = void 0)
    }
    SetAddRadiusLocation(t, i, e) {
        var s = Vector_1.Vector.Create(),
            h = Vector_1.Vector.Create();
        return h.DeepCopy(i), s.DeepCopy(t), s.Normalize(), s.Multiply(e, s), h.Addition(s, h), h
    }
    static CaughtNotify(t, i) {
        var e = MathUtils_1.MathUtils.LongToBigInt(i.YVn._Wn)
            .toString(),
            t = (CombatLog_1.CombatLog.Info("Caught", t, "收到抓取Notify", ["抓取Id", e], ["is end", i.YVn.uWn]), t
                ?.GetComponent(57));
        t && (i.YVn.uWn ? t.EndBeCaughtHandle() : (i = ModelManager_1.ModelManager.CreatureModel.GetEntity(
            MathUtils_1.MathUtils.LongToNumber(i.YVn.Zjn)), t.Vh1(e, i.Entity)))
    }
    m1u(i) {
        i = i.BulletEntity;
        if (i?.Valid) {
            var i = i.GetBulletInfo(),
                e = i.BulletDataMain?.Data.移动设置.骨骼名字;
            i.BulletDataMain?.Data.移动设置.骨骼网格体名字, i.BulletDataMain?.Data.移动设置.子弹跟随类型;
            let t = void 0;
            (t = i.Attacker && e ? SkillUtils_1.SkillUtils.GetTargetSocketTransform(i.Attacker, e.toString(), 0,
                "抓取") : t) && (i = t.GetLocation(), e = t.GetRotation()
                .Rotator(), UE.KismetSystemLibrary.D_DrawDebugCoordinateSystem(GlobalData_1.GlobalData.World, i,
                    e, 64, 16, 4))
        }
    }
    c1u(t, i, e, s, h) {
        UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World, i, s, 16, h, 16);
        s = i && new UE.Vector(i.X, i.Y, i.Z);
        UE.KismetSystemLibrary.DrawDebugString(GlobalData_1.GlobalData.World, s, e, t, h, 16)
    }
};
__decorate([CombatMessage_1.CombatNet.Listen("zFn", !0)], CharacterCaughtNewComponent, "CaughtNotify", null),
    CharacterCaughtNewComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(57)],
        CharacterCaughtNewComponent), exports.CharacterCaughtNewComponent = CharacterCaughtNewComponent;
//# sourceMappingURL=CharacterCaughtNewComponent.js.map
