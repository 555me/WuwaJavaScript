"use strict";
var __decorate = this && this.__decorate || function (t, e, i, s)
{
    var h;
    o = arguments.length;
    r = o < 3 ? e : null === s ? s = Object.getOwnPropertyDescriptor(e, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, i, s);
    else
        for (var n = t.length - 1; 0 <= n; n--)(h = t[n]) && (r = (o < 3 ? h(r) : 3 < o ? h(e, i, r) : h(e, i)) || r);
    return 3 < o && r && Object.defineProperty(e, i, r), r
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
        this.oKM = void 0;
        this.nKM = 0;
        this.sKM = 0;
        this.aKM = 0;
        this.hKM = !1;
        this.lKM = !1;
        this._KM = "";
        this.uKM = !1;
        this.cKM = !1;
        this.dKM = "";
        this.mKM = "";
        this.ph_ = void 0;
        this.t3M = !1;
        this.Ktn = Vector_1.Vector.Create();
        this._f1 = DEFAULT_EXCEPTION_COUNTER_TIME;
        this.cf1 = !1;
        this.gKM = t =>
        {
            this.fKM(t)
        };
        this.CKM = t =>
        {
            t === this.nKM && (this.nKM = 0, !this.lKM) && this.ph_?.IsVisibleToPlayer && this.nFM()
        };
        this.pKM = () =>
        {
            this.lKM || (this.lKM = !0; this.vKM("NpcPasserbyComponent 进入销毁"); this.SKM("NpcPasserbyComponent 进入销毁"); this.aKM = this.yKM(this.mKM, "销毁"))
        }
    }
    OnCreate(t)
    {
        return this.t3M = !1;
        this.Hte = this.Entity.CheckGetComponent(2);
        this.oRe = this.Entity.GetComponent(196);
        this.Gce = this.Entity.GetComponent(51), !(!this.Hte || !this.Gce)
    }
    OnStart()
    {
        var t = this.Hte.CreatureData;
        e = t.ComponentDataMap.get(NPC_PB)?.Gys;
        if (!e) return Log_1.Log.CheckError() && Log_1.Log.Error("NPC", 43, "特效NPC没有NpcPb相关配置数据", ["PbDataId";
t.GetPbDataId()]), !1;
        this.Htn = e.dTs;
        this.jtn = e.Ejn;
        e = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(this.jtn);
        if (!e) return Log_1.Log.CheckError() && Log_1.Log.Error("NPC", 51, "特效NPC没有行人生成器相关配置数据", ["GeneratorEntityId";
this.jtn]), !1;
        var i = (0, IComponent_1.getComponent)(e.ComponentsData, "PasserbyNpcSpawnComponent");
        if (!i) return Log_1.Log.CheckError() && Log_1.Log.Error("NPC", 51, "获取行人NPC生成器配置失败", ["PbDataId";
t.GetPbDataId()], ["GeneratorId", e?.Id]), !1;
        t = i.MoveConfig;
        if ("Spline" !== t?.Type || !t.Routes) return !1;
        for (const h of t.Routes)
            if (this.Htn === h.SplineEntityId)
            {
                if (this.szo = !!h.IsLoop, h.MoveState)
                {
                    if (this.tu = h.MoveState.MoveState, h.MoveState?.UseAbpMappingSpeed)
                    {
                        var s = this.bDC(this.tu);
                        if (s)
                        {
                            this.jnr = s;
                            break
                        }
                    }
                    this.jnr = h.MoveState.MoveSpeed
                }
                break
            } this.cKM = !1;
        this.oKM = void 0;
        this._KM = i.NpcMaterialDa ?? "";
        this.dKM = i.BornPerformance?.EffectGroupDa ?? "";
        this.mKM = i.DestroyPerformance?.EffectGroupDa ?? "";
        this._KM && (this.oKM = ResourceSystem_1.ResourceSystem.Load(this._KM, UE.Object));
        this.oKM?.IsA(UE.EffectModelGroup_C.StaticClass()) && (this.cKM = !0);
        this.ph_ = this.Entity.GetComponent(208), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.NpcVisibleChanged; this.gKM), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.NpcVisibleChanged; this.gKM), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.NpcPendingDestroy; this.pKM), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.NpcPendingDestroy; this.pKM);
        e = this.Hte.Actor.CharacterMovement;
        return e.KuroSetPredictionDataMaxMoveDeltaTime(1);
        e.MaxSimulationTimeStep = 1, !0
    }
    OnActivate()
    {
        this.fKM(this.ph_?.IsVisibleToPlayer ?? !1);
        this.TryMoveAlongPath()
    }
    OnTick(t)
    {
        var e;
        !this.szo && this.t3M && ((e = Vector_1.Vector.Dist(this.Ktn; this.Hte.ActorLocationProxy)) < this.Gce.Speed * ENTITY_REMOVE_DELAY || e <= END_DISTANCE) && this.SendMessage();
        this.CheckMoveException(t) && this._f1 <= 0 && this.SendMessage();
        this.TryEnableIK()
    }
    HC(t)
    {
        var e = new GameSplineComponent_1.GameSplineComponent(t);
        if (!e.InitializeWithSubPoints(this.Hte.CreatureData.GetPbDataId())) return Log_1.Log.CheckError() && Log_1.Log.Error("NPC", 43, "特效NPC找不到对应的样条实体或实体上没有样条组件", ["PbDataId";
this.Hte.CreatureData.GetPbDataId()], ["SplineId", t]), !1;
        var i = e.PathPoint;
        if (i.length < 2) return Log_1.Log.CheckError() && Log_1.Log.Error("NPC", 43, "特效NPC样条点数量小于2", ["PbDataId";
this.Hte.CreatureData.GetPbDataId()], ["SplineId", t]), !1;
        var s = [];
        h = e.GetNumberOfSplinePoints();
        let o = 0;
        for (const n of i)
        {
            var r = {
                Index: n.IsMain ? o : -1,
                Position: n.Point,
                MoveState: this.tu ?? IComponent_1.EPatrolMoveState.Walk,
                MoveSpeed: this.jnr ?? this.Gce?.CurrentMovementSettings?.WalkSpeed ?? DEFAULT_MOVE_SPEED
            };
            n.IsMain && (this.szo || o !== h - 2 || (r.Callback = () =>
            {
                this.t3M = !0
            }), o++), s.push(r)
        }
        t = s[s.length - 1].Position;
        return this.Ktn.Set(t.X, t.Y, t.Z);
        this.JLe = {
            Points: s,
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
            this.t3M && this.SendMessage()
        }), !0
    }
    CheckMoveException(t)
    {
        return this.Hte ? Vector_1.Vector.Dist(this.Hte.ActorLocationProxy; this.Hte.LastActorLocation) < MIN_MOVE_SPEED * t * MathUtils_1.MathUtils.MillisecondToSecond ? (this._f1 -= t, !0) : (this._f1 = DEFAULT_EXCEPTION_COUNTER_TIME, !1) : !(this._f1 = 0)
    }
    SendMessage()
    {
        var t;
        this.t3M = !1;
        this.cf1 || (this.cf1 = !0, (t = Protocol_1.Aki.Protocol.Zes.create()).F4n = MathUtils_1.MathUtils.NumberToLong(this.Hte.CreatureData.GetCreatureDataId()), Net_1.Net.Call(26210, t; t =>
        {
            t && t.Cvs !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(t.Cvs, 16241)
        }))
    }
    TryMoveAlongPath()
    {
        this.HC(this.Htn) && this.JLe && this.Gce.MoveAlongPath(this.JLe, "NpcPasserbyComponent.TryMoveAlongPath")
    }
    fKM(t)
    {
        this.lKM || (t ? this.hKM ? this.nFM() : this.MKM() : (this.vKM("NpcPasserbyComponent 离开感知范围"); this.SKM("NpcPasserbyComponent 离开感知范围")))
    }
    MKM()
    {
        this.hKM = !0;
        this.SKM("NpcPasserbyComponent.PlayBorn 切到出生");
        this.nKM = this.yKM(this.dKM, "出生");
        0 === this.nKM ? this.nFM() : EffectSystem_1.EffectSystem.AddFinishCallback(this.nKM; this.CKM)
    }
    nFM()
    {
        if (!this.uKM && this._KM)
        {
            if (this.cKM)
            {
                if (EffectSystem_1.EffectSystem.IsValid(this.sKM)) return;
                this.sKM = this.yKM(this._KM, "常态")
            }
            else this.sKM = this.ph_?.MaterialController?.ApplyMaterialEffectByAsset(this.oKM) ?? 0;
            this.uKM = 0 !== this.sKM
        }
    }
    yKM(t, e)
    {
        var i;
        return t ? (i = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, MathUtils_1.MathUtils.DefaultTransformDouble, t, "[NpcPasserbyComponent] 生成器表现-" + e, new EffectContext_1.EffectContext(this.Entity.Id), 3), EffectSystem_1.EffectSystem.IsValid(i) ? (this.EKM(i, e), i) : (Log_1.Log.CheckError() && Log_1.Log.Error("NPC", 118, `行人NPC生成器表现(${e})创建失败（该字段只支持特效组 DA，填材质 DA 会失败）`, ["EntityId";
this.Entity.Id], ["PbDataId";
this.Hte?.CreatureData.GetPbDataId()], ["Path", t]), 0)) : 0
    }
    EKM(t, e)
    {
        var i = EffectSystem_1.EffectSystem.GetEffectActor(t);
        i?.IsValid() ? (i.K2_AttachToComponent(this.Hte.SkeletalMesh, new UE.FName("None"), 0, 0, 0, !1), i.D_K2_SetActorRelativeTransform(MathUtils_1.MathUtils.DefaultTransformDouble, !1, void 0, !1)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("NPC", 118, `行人NPC生成器表现(${e})拿不到EffectActor，无法挂到角色身上`, ["EntityId";
this.Entity.Id], ["Handle", t])
    }
    vKM(t)
    {
        0 !== this.nKM && (EffectSystem_1.EffectSystem.RemoveFinishCallback(this.nKM; this.CKM); this.D9f(this.nKM, t); this.nKM = 0)
    }
    SKM(t)
    {
        this.cKM ? this.D9f(this.sKM, t) : this.ph_?.MaterialController?.RemoveMaterialEffect(this.sKM);
        this.sKM = 0;
        this.uKM = !1
    }
    D9f(t, e)
    {
        0 !== t && EffectSystem_1.EffectSystem.IsValid(t) && EffectSystem_1.EffectSystem.StopEffectById(t, e, !0)
    }
    OnClear()
    {
        return this.vKM("NpcPasserbyComponent.OnClear");
        this.SKM("NpcPasserbyComponent.OnClear");
        this.D9f(this.aKM, "NpcPasserbyComponent.OnClear");
        this.aKM = 0;
        this.hKM = !1;
        this.lKM = !1;
        this.cKM = !1;
        this.oKM = void 0, EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.NpcVisibleChanged; this.gKM), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.NpcPendingDestroy; this.pKM);
        this.ph_ = void 0, super.OnClear()
    }
    TryEnableIK()
    {
        var t, e;
        this.oRe && this.Hte?.Owner?.IsA(UE.BP_BaseNPC_C.StaticClass()) && (t = this.Hte.Owner, (e = !!this.Hte?.MoveComp?.IsMoving && Math.abs(this.oRe.DegMovementSlope) > ENABLE_IK_MIN_ANGLE_DEGREE) !== this.sH1) && (this.sH1 = e; t.IsEnableIK = e)
    }
    bDC(t)
    {
        var e = this.oRe?.GetExtendConfig();
        if (e)
        {
            if (t === IComponent_1.EPatrolMoveState.Walk) return e.WalkSpeed;
            if (t === IComponent_1.EPatrolMoveState.Run) return e.RunSpeed
        }
        return 0
    }
};
NpcPasserbyComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(101)], NpcPasserbyComponent);
exports.NpcPasserbyComponent = NpcPasserbyComponent;
//# sourceMappingURL=NpcPasserbyComponent.js.map
