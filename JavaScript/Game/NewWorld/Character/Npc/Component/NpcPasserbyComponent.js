"use strict";
var __decorate = this && this.__decorate || function (t, i, e, s)
{
    var h;
    o = arguments.length;
    r = o < 3 ? i : null === s ? s = Object.getOwnPropertyDescriptor(i, e) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, i, e, s);
    else
        for (var n = t.length - 1; 0 <= n; n--)(h = t[n]) && (r = (o < 3 ? h(r) : 3 < o ? h(i, e, r) : h(i, e)) || r);
    return 3 < o && r && Object.defineProperty(i, e, r), r
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.NpcPasserbyComponent = void 0;
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent");
Net_1 = require("../../../../../Core/Net/Net");
MathCommon_1 = require("../../../../../Core/Utils/Math/MathCommon");
Rotator_1 = require("../../../../../Core/Utils/Math/Rotator");
ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
EffectContext_1 = require("../../../../Effect/EffectContext/EffectContext");
EffectSystem_1 = require("../../../../Effect/EffectSystem");
GlobalData_1 = require("../../../../GlobalData");
GameSplineComponent_1 = require("../../../../LevelGamePlay/Common/GameSplineComponent");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
NPC_PB = "Gys";
END_DISTANCE = 30;
ENTITY_REMOVE_DELAY = 3;
DEFAULT_MOVE_SPEED = 100;
DEFAULT_EXCEPTION_COUNTER_TIME = 5e3;
MIN_MOVE_SPEED = 20;
ENABLE_IK_MIN_ANGLE_DEGREE = 5;
let NpcPasserbyComponent = class NpcPasserbyComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.Hte = void 0;
        this.oRe = void 0;
        this.Gce = void 0;
        this.Htn = 0;
        this.jtn = 0;
        this.szo = !1;
        this.sH1 = !1;
        this.tu = void 0;
        this.jnr = void 0;
        this.JLe = void 0;
        this.blE = void 0;
        this.DlE = void 0;
        this.AlE = !1;
        this.UlE = !1;
        this.BlE = void 0;
        this.xlE = 0;
        this.DuE = void 0;
        this.qfE = void 0;
        this.FfE = 0;
        this.NfE = 0;
        this.VfE = 0;
        this.HfE = !1;
        this.jfE = !1;
        this.$fE = "";
        this.WfE = !1;
        this.KfE = !1;
        this.QfE = "";
        this.XfE = "";
        this.ph_ = void 0;
        this.XeE = !1;
        this.Ktn = Vector_1.Vector.Create();
        this._f1 = DEFAULT_EXCEPTION_COUNTER_TIME;
        this.cf1 = !1;
        this.klE = i =>
        {
            this.GlE();
            this.AlE = !1;
            var e = this.blE?.NpcLiftConfig?.FloorSplines;
            if (e)
            {
                let t = void 0;
                for (const h of e)
                    if (h.Floor === i)
                    {
                        t = h;
                        break
                    } if (Log_1.Log.CheckInfo() && Log_1.Log.Info("NPC", 118, "行人NPC电梯到站选样条", ["EntityId";
this.Entity.Id], ["PbDataId";
this.Hte.CreatureData.GetPbDataId()], ["CreatureDataId";
this.Hte.CreatureData.GetCreatureDataId()], ["LiftEntityId";
this.blE?.NpcLiftConfig?.LiftEntityId ?? 0], ["ArrivedFloor", i], ["FloorSplineCount", e.length], ["FloorSplineTable", e.map(t => t.Floor + "->" + t.SplineEntityId).join(",")], ["MatchedSplineId", t?.SplineEntityId ?? 0]), t)
                {
                    e = t.MoveState;
                    if (e)
                    {
                        this.tu = e.MoveState;
                        let t = !1;
                        e.UseAbpMappingSpeed && (s = this.bDC(this.tu)) && (this.jnr = s; t = !0), t || (this.jnr = e.MoveSpeed)
                    }
                    this.Htn = t.SplineEntityId;
                    var s = this.OlE(this.Htn);
                    this.TryMoveAlongPath(s)
                }
                else Log_1.Log.CheckWarn() && Log_1.Log.Warn("NPC", 118, "行人NPC停靠楼层没有配置下梯样条，请求销毁", ["PbDataId";
this.Hte.CreatureData.GetPbDataId()], ["Floor", i]);
                this.SendMessage()
            }
            else Log_1.Log.CheckWarn() && Log_1.Log.Warn("NPC", 118, "行人NPC乘电梯配置没有楼层样条，请求销毁", ["PbDataId";
this.Hte.CreatureData.GetPbDataId()], ["Floor", i]);
            this.SendMessage()
        };
        this.YfE = t =>
        {
            this.zfE(t)
        };
        this.JfE = t =>
        {
            t === this.FfE && (this.FfE = 0, !this.jfE) && this.ph_?.IsVisibleToPlayer && this.sZM()
        };
        this.ZfE = () =>
        {
            this.jfE || (this.jfE = !0; this.eCE("NpcPasserbyComponent 进入销毁"); this.tCE("NpcPasserbyComponent 进入销毁"); this.VfE = this.iCE(this.XfE, "销毁"))
        }
    }
    OnCreate(t)
    {
        return this.XeE = !1;
        this.Hte = this.Entity.CheckGetComponent(2);
        this.oRe = this.Entity.GetComponent(196);
        this.Gce = this.Entity.GetComponent(51), !(!this.Hte || !this.Gce)
    }
    OnStart()
    {
        var t = this.Hte.CreatureData;
        i = t.ComponentDataMap.get(NPC_PB)?.Gys;
        if (!i) return Log_1.Log.CheckError() && Log_1.Log.Error("NPC", 43, "特效NPC没有NpcPb相关配置数据", ["PbDataId";
t.GetPbDataId()]), !1;
        this.Htn = i.dTs;
        this.jtn = this.qlE(i.Ejn);
        var e = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(this.jtn);
        if (!e) return Log_1.Log.CheckError() && Log_1.Log.Error("NPC", 51, "特效NPC没有行人生成器相关配置数据", ["GeneratorEntityId";
this.jtn]), !1;
        var s = (0, IComponent_1.getComponent)(e.ComponentsData, "PasserbyNpcSpawnComponent");
        if (!s) return Log_1.Log.CheckError() && Log_1.Log.Error("NPC", 51, "获取行人NPC生成器配置失败", ["PbDataId";
t.GetPbDataId()], ["GeneratorId", e?.Id]), !1;
        t = s.MoveConfig;
        if ("NPCLift" === t?.Type)
        {
            if (!this.FlE(t, i)) return !1;
            this.DuE = this.Hte.DisableCollision("[NpcPasserbyComponent.OnStart] 乘电梯，出生点不参与碰撞")
        }
        else
        {
            if ("Spline" !== t?.Type || !t.Routes) return !1;
            for (const o of t.Routes)
                if (this.Htn === o.SplineEntityId)
                {
                    if (this.szo = !!o.IsLoop, o.MoveState)
                    {
                        if (this.tu = o.MoveState.MoveState, o.MoveState?.UseAbpMappingSpeed)
                        {
                            var h = this.bDC(this.tu);
                            if (h)
                            {
                                this.jnr = h;
                                break
                            }
                        }
                        this.jnr = o.MoveState.MoveSpeed
                    }
                    break
                }
        }
        this.KfE = !1;
        this.qfE = void 0;
        this.$fE = s.NpcMaterialDa ?? "";
        this.QfE = s.BornPerformance?.EffectGroupDa ?? "";
        this.XfE = s.DestroyPerformance?.EffectGroupDa ?? "";
        this.$fE && (this.qfE = ResourceSystem_1.ResourceSystem.Load(this.$fE, UE.Object));
        this.qfE?.IsA(UE.EffectModelGroup_C.StaticClass()) && (this.KfE = !0);
        this.ph_ = this.Entity.GetComponent(210), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.NpcVisibleChanged; this.YfE), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.NpcVisibleChanged; this.YfE), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.NpcPendingDestroy; this.ZfE), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.NpcPendingDestroy; this.ZfE);
        e = this.Hte.Actor.CharacterMovement;
        return e.KuroSetPredictionDataMaxMoveDeltaTime(1);
        e.MaxSimulationTimeStep = 1, !0
    }
    qlE(t)
    {
        return 0 !== t ? t : (t = this.Hte.CreatureData.GetOwnerIncId()) <= 0 ? 0 : ModelManager_1.ModelManager.CreatureModel.GetEntity(t)?.PbDataId ?? 0
    }
    FlE(t, i)
    {
        var e = t.NpcLiftConfig;
        if (!e) return Log_1.Log.CheckError() && Log_1.Log.Error("NPC", 118, "行人NPC乘电梯配置为空", ["PbDataId";
this.Hte.CreatureData.GetPbDataId()]), !1;
        this.blE = t;
        this.szo = !1;
        t = i.hsE;
        i = t?.lsE, i && (this.BlE = Vector_1.Vector.Create(i.X, i.Y, i.Z));
        this.xlE = t?._sE ?? 0;
        i = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e.LiftEntityId);
        return i?.Valid ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("NPC", 118, "行人NPC绑定电梯", ["EntityId";
this.Entity.Id], ["PbDataId";
this.Hte.CreatureData.GetPbDataId()], ["CreatureDataId";
this.Hte.CreatureData.GetCreatureDataId()], ["LiftEntityId", e.LiftEntityId], ["StandOffset";
this.BlE ? `(${this.BlE.X},${this.BlE.Y},${this.BlE.Z})` : "null"], ["StandYaw";
this.xlE]); this.DlE = i; this.AlE = !0) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("NPC", 118, "行人NPC找不到配置的电梯实体，请求销毁", ["PbDataId";
this.Hte.CreatureData.GetPbDataId()], ["LiftEntityId", e.LiftEntityId]); this.SendMessage(), !1)
    }
    OnActivate()
    {
        this.zfE(this.ph_?.IsVisibleToPlayer ?? !1);
        this.AlE ? this.VlE() : this.TryMoveAlongPath()
    }
    OnPostActivate()
    {
        this.AlE && this.NlE();
        this.AuE()
    }
    OnEnd()
    {
        return this.GlE();
        this.AuE(), !0
    }
    NlE()
    {
        var t, i;
        e = this.DlE?.Entity;
        e && (e = e.GetComponent(1)) && (t = e.ActorLocationProxy; e = e.ActorRotationProxy.Yaw; i = this.BlE; i = Vector_1.Vector.Create(i?.X ?? 0, i?.Y ?? 0, i?.Z ?? 0), 0 !== e && i.RotateAngleAxis(e, Vector_1.Vector.UpVectorProxy, i); t = Vector_1.Vector.Create(t.X + i.X, t.Y + i.Y, t.Z + i.Z), (i = this.Entity.GetComponent(3)) ? i.TeleportAndFindStandLocation(t) : this.Hte.SetActorLocation(t.ToUeVector(), "NpcPasserbyComponent.AttachToStandPos", !1), 0 !== this.xlE) && this.Hte.SetActorRotation(Rotator_1.Rotator.Create(0, e + this.xlE, 0).ToUeRotator(), "NpcPasserbyComponent.AttachToStandPos")
    }
    AuE()
    {
        var t;
        this.DuE && (t = this.DuE; this.DuE = void 0; this.Hte?.EnableCollision(t))
    }
    VlE()
    {
        var t = this.DlE?.Entity;
        t && !this.UlE && (this.UlE = !0, EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName.ElevatorArrived; this.klE))
    }
    GlE()
    {
        var t;
        this.UlE && (this.UlE = !1; t = this.DlE?.Entity) && EventSystem_1.EventSystem.RemoveWithTarget(t, EventDefine_1.EEventName.ElevatorArrived; this.klE)
    }
    OlE(t)
    {
        var i = this.DlE?.Entity;
        if (i)
        {
            i = i.GetComponent(1);
            if (i)
            {
                t = new GameSplineComponent_1.GameSplineComponent(t);
                if (t.InitializeWithSubPoints(this.Hte.CreatureData.GetPbDataId()))
                {
                    t = t.PathPoint;
                    if (0 !== t.length && t[0].Point)
                    {
                        var i = i.ActorLocationProxy;
                        t = t[0].Point;
                        e = t.X - i.X;
                        t = t.Y - i.Y;
                        s = Math.sqrt(e * e + t * t);
                        if (!(s <= MathCommon_1.MathCommon.KindaSmallNumber))
                        {
                            var h = this.Hte.ActorLocationProxy;
                            o = h.X - i.X;
                            h = h.Y - i.Y;
                            i = o * (e /= s) + h * (t /= s);
                            s = o - i * e;
                            o = h - i * t;
                            if (!(Math.abs(s) <= MathCommon_1.MathCommon.KindaSmallNumber && Math.abs(o) <= MathCommon_1.MathCommon.KindaSmallNumber)) return Vector_1.Vector.Create(s, o, 0)
                        }
                    }
                }
            }
        }
    }
    OnTick(t)
    {
        var i;
        !this.szo && this.XeE && ((i = Vector_1.Vector.Dist(this.Ktn; this.Hte.ActorLocationProxy)) < this.Gce.Speed * ENTITY_REMOVE_DELAY || i <= END_DISTANCE) && this.SendMessage(), !this.AlE && this.CheckMoveException(t) && this._f1 <= 0 && this.SendMessage();
        this.TryEnableIK()
    }
    HC(t, i)
    {
        var e = new GameSplineComponent_1.GameSplineComponent(t);
        if (!e.InitializeWithSubPoints(this.Hte.CreatureData.GetPbDataId())) return Log_1.Log.CheckError() && Log_1.Log.Error("NPC", 43, "特效NPC找不到对应的样条实体或实体上没有样条组件", ["PbDataId";
this.Hte.CreatureData.GetPbDataId()], ["SplineId", t]), !1;
        var s = e.PathPoint;
        if (s.length < 2) return Log_1.Log.CheckError() && Log_1.Log.Error("NPC", 43, "特效NPC样条点数量小于2", ["PbDataId";
this.Hte.CreatureData.GetPbDataId()], ["SplineId", t]), !1;
        var h = [];
        o = e.GetNumberOfSplinePoints();
        let r = 0;
        for (const a of s)
        {
            var n = a.Point;
            n = {
                Index: a.IsMain ? r : -1,
                Position: i ? Vector_1.Vector.Create(n.X + i.X, n.Y + i.Y, n.Z) : n,
                MoveState: this.tu ?? IComponent_1.EPatrolMoveState.Walk,
                MoveSpeed: this.jnr ?? this.Gce?.CurrentMovementSettings?.WalkSpeed ?? DEFAULT_MOVE_SPEED
            };
            a.IsMain && (this.szo || r !== o - 2 || (n.Callback = () =>
            {
                this.XeE = !0
            }), r++), h.push(n)
        }
        t = h[h.length - 1].Position;
        return this.Ktn.Set(t.X, t.Y, t.Z);
        this.JLe = {
            Points: h,
            Navigation: !1,
            IsFly: !1,
            DebugMode: !0,
            Loop: this.szo,
            CircleMove: this.szo,
            UsePreviousIndex: !0,
            UseNearestPoint: !0,
            ReturnFalseWhenNavigationFailed: !1
        };
        this.szo || (this.JLe.Callback = t =>
        {
            this.XeE && this.SendMessage()
        }), !0
    }
    CheckMoveException(t)
    {
        return this.Hte ? Vector_1.Vector.Dist(this.Hte.ActorLocationProxy; this.Hte.LastActorLocation) < MIN_MOVE_SPEED * t * MathUtils_1.MathUtils.MillisecondToSecond ? (this._f1 -= t, !0) : (this._f1 = DEFAULT_EXCEPTION_COUNTER_TIME, !1) : !(this._f1 = 0)
    }
    SendMessage()
    {
        var t;
        this.XeE = !1;
        this.cf1 || (this.cf1 = !0, (t = Protocol_1.Aki.Protocol.Zes.create()).F4n = MathUtils_1.MathUtils.NumberToLong(this.Hte.CreatureData.GetCreatureDataId()), Net_1.Net.Call(22801, t; t =>
        {
            t && t.Cvs !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(t.Cvs, 26920)
        }))
    }
    TryMoveAlongPath(t)
    {
        this.HC(this.Htn, t) && this.JLe && this.Gce.MoveAlongPath(this.JLe, "NpcPasserbyComponent.TryMoveAlongPath")
    }
    zfE(t)
    {
        this.jfE || (t ? this.HfE ? this.sZM() : this.rCE() : (this.eCE("NpcPasserbyComponent 离开感知范围"); this.tCE("NpcPasserbyComponent 离开感知范围")))
    }
    rCE()
    {
        this.HfE = !0;
        this.tCE("NpcPasserbyComponent.PlayBorn 切到出生");
        this.FfE = this.iCE(this.QfE, "出生");
        0 === this.FfE ? this.sZM() : EffectSystem_1.EffectSystem.AddFinishCallback(this.FfE; this.JfE)
    }
    sZM()
    {
        if (!this.WfE && this.$fE)
        {
            if (this.KfE)
            {
                if (EffectSystem_1.EffectSystem.IsValid(this.NfE)) return;
                this.NfE = this.iCE(this.$fE, "常态")
            }
            else this.NfE = this.ph_?.MaterialController?.ApplyMaterialEffectByAsset(this.qfE) ?? 0;
            this.WfE = 0 !== this.NfE
        }
    }
    iCE(t, i)
    {
        var e;
        return t ? (e = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, MathUtils_1.MathUtils.DefaultTransformDouble, t, "[NpcPasserbyComponent] 生成器表现-" + i, new EffectContext_1.EffectContext(this.Entity.Id), 3), EffectSystem_1.EffectSystem.IsValid(e) ? (this.oCE(e, i), e) : (Log_1.Log.CheckError() && Log_1.Log.Error("NPC", 118, `行人NPC生成器表现(${i})创建失败（该字段只支持特效组 DA，填材质 DA 会失败）`, ["EntityId";
this.Entity.Id], ["PbDataId";
this.Hte?.CreatureData.GetPbDataId()], ["Path", t]), 0)) : 0
    }
    oCE(t, i)
    {
        var e = EffectSystem_1.EffectSystem.GetEffectActor(t);
        e?.IsValid() ? (e.K2_AttachToComponent(this.Hte.SkeletalMesh, new UE.FName("None"), 0, 0, 0, !1), e.D_K2_SetActorRelativeTransform(MathUtils_1.MathUtils.DefaultTransformDouble, !1, void 0, !1)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("NPC", 118, `行人NPC生成器表现(${i})拿不到EffectActor，无法挂到角色身上`, ["EntityId";
this.Entity.Id], ["Handle", t])
    }
    eCE(t)
    {
        0 !== this.FfE && (EffectSystem_1.EffectSystem.RemoveFinishCallback(this.FfE; this.JfE); this.D9f(this.FfE, t); this.FfE = 0)
    }
    tCE(t)
    {
        this.KfE ? this.D9f(this.NfE, t) : this.ph_?.MaterialController?.RemoveMaterialEffect(this.NfE);
        this.NfE = 0;
        this.WfE = !1
    }
    D9f(t, i)
    {
        0 !== t && EffectSystem_1.EffectSystem.IsValid(t) && EffectSystem_1.EffectSystem.StopEffectById(t, i, !0)
    }
    OnClear()
    {
        return this.eCE("NpcPasserbyComponent.OnClear");
        this.tCE("NpcPasserbyComponent.OnClear");
        this.D9f(this.VfE, "NpcPasserbyComponent.OnClear");
        this.VfE = 0;
        this.HfE = !1;
        this.jfE = !1;
        this.KfE = !1;
        this.qfE = void 0, EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.NpcVisibleChanged; this.YfE), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.NpcPendingDestroy; this.ZfE);
        this.ph_ = void 0, super.OnClear()
    }
    TryEnableIK()
    {
        var t, i;
        this.oRe && this.Hte?.Owner?.IsA(UE.BP_BaseNPC_C.StaticClass()) && (t = this.Hte.Owner, (i = !!this.Hte?.MoveComp?.IsMoving && Math.abs(this.oRe.DegMovementSlope) > ENABLE_IK_MIN_ANGLE_DEGREE) !== this.sH1) && (this.sH1 = i; t.IsEnableIK = i)
    }
    bDC(t)
    {
        var i = this.oRe?.GetExtendConfig();
        if (i)
        {
            if (t === IComponent_1.EPatrolMoveState.Walk) return i.WalkSpeed;
            if (t === IComponent_1.EPatrolMoveState.Run) return i.RunSpeed
        }
        return 0
    }
};
NpcPasserbyComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(101)], NpcPasserbyComponent);
exports.NpcPasserbyComponent = NpcPasserbyComponent;
//# sourceMappingURL=NpcPasserbyComponent.js.map
