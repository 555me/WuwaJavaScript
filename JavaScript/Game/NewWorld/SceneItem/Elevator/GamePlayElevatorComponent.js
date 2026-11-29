"use strict";
var GamePlayElevatorComponent_1;
__decorate = this && this.__decorate || function (t, e, i, o)
{
    var r;
    s = arguments.length;
    h = s < 3 ? e : null === o ? o = Object.getOwnPropertyDescriptor(e, i) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) h = Reflect.decorate(t, e, i, o);
    else
        for (var n = t.length - 1; 0 <= n; n--)(r = t[n]) && (h = (s < 3 ? r(h) : 3 < s ? r(e, i, h) : r(e, i)) || h);
    return 3 < s && h && Object.defineProperty(e, i, h), h
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GamePlayElevatorComponent = void 0;
const UE = require("ue");
Info_1 = require("../../../../Core/Common/Info");
Log_1 = require("../../../../Core/Common/Log");
CommonDefine_1 = require("../../../../Core/Define/CommonDefine");
Protocol_1 = require("../../../../Core/Define/Net/Protocol");
EntityComponent_1 = require("../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
TraceElementCommon_1 = require("../../../../Core/Utils/TraceElementCommon");
IComponent_1 = require("../../../../UniverseEditor/Interface/IComponent");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
GameSettingsDefine_1 = require("../../../GameSettings/GameSettingsDefine");
GameSettingsDeviceRender_1 = require("../../../GameSettings/GameSettingsDeviceRender");
GameSettingsManager_1 = require("../../../GameSettings/GameSettingsManager");
Global_1 = require("../../../Global");
GlobalData_1 = require("../../../GlobalData");
LevelGamePlayController_1 = require("../../../LevelGamePlay/LevelGamePlayController");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
LogReportDefine_1 = require("../../../Module/LogReport/LogReportDefine");
SceneInteractionManager_1 = require("../../../Render/Scene/Interaction/SceneInteractionManager");
ActorUtils_1 = require("../../../Utils/ActorUtils");
TraceUtils_1 = require("../../../Utils/TraceUtils");
ComponentForceTickController_1 = require("../../../World/Controller/ComponentForceTickController");
LogController_1 = require("../../../World/Controller/LogController");
CharacterBuffIds_1 = require("../../Character/Common/Component/Abilities/CharacterBuffIds");
ElevatorNormalMoveStrategy_1 = require("./ElevatorNormalMoveStrategy");
ElevatorSequenceMoveStrategy_1 = require("./ElevatorSequenceMoveStrategy");
IElevatorMoveStrategy_1 = require("./IElevatorMoveStrategy");
let GamePlayElevatorComponent = GamePlayElevatorComponent_1 = class GamePlayElevatorComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.ac = 0;
        this.Hte = void 0;
        this.aun = void 0;
        this.hun = void 0;
        this.vtn = void 0;
        this._un = void 0;
        this.EIe = void 0;
        this.HYo = void 0;
        this.nP0 = "";
        this.uun = -0;
        this.cun = -0;
        this.dun = 1;
        this.Cun = 0;
        this.kv0 = 0;
        this.tuu = !1;
        this.sP0 = !1;
        this.Mun = !1;
        this.Eun = !1;
        this.HlE = !1;
        this.Sun = void 0;
        this.yun = void 0;
        this.Iun = void 0;
        this.Hv0 = void 0;
        this.Kv0 = 0;
        this.aP0 = void 0;
        this.cz = void 0;
        this.kRe = void 0;
        this.WJy = !1;
        this.KJy = 1;
        this.KHr = t =>
        {
            t *= this.KJy;
            this.ptg(t);
            this.vtg(t)
        };
        this.Pun = () =>
        {
            this.hun = !1
        };
        this.xun = (t, e) =>
        {
            var i;
            e = e.Entity;
            e.GetComponent(175) && (e = e.GetComponent(1); i = this.yun.indexOf(e.Owner), t ? -1 === i && this.yun.push(e.Owner) : -1 !== i && this.yun.splice(i, 1), -1 !== (i = this.Sun.indexOf(e.Owner))) && this.Sun.splice(i, 1)
        };
        this.wun = t =>
        {
            var e, i, o;
            this.IsMovingOrTeleporting() && (e = this.Yv0(); o = void 0; i = Global_1.Global.BaseCharacter) && (o = i.CharacterActorComponent.Entity.GetComponent(193)) && (t ? (t = i.D_K2_GetActorLocation().Z; this.Hte.ActorLocationProxy.Z < t && (o.AddBuff(e,
            {
                InstigatorId: o.CreatureDataId,
                Duration: this.Bun(),
                Reason: "电梯添加buff"
            }), EventSystem_1.EventSystem.EmitWithTarget(o.Entity, EventDefine_1.EEventName.ElevatorMove); this.hP0())) : (o.RemoveBuff(e, -1, "电梯移除buff"); this.lP0()))
        };
        this.bun = (t, e) =>
        {
            var i = ActorUtils_1.ActorUtils.GetEntityByActor(e);
            i && i.Entity.GetComponent(175) && -1 === this.Sun.indexOf(e) && (this.IsMovingOrTeleporting() && -1 !== this.yun.indexOf(e) && this.qun(e); this.Sun.push(e))
        };
        this.OnSceneInteractionLoadCompleted = () =>
        {
            var t = this.Entity.GetComponent(226);
            t = SceneInteractionManager_1.SceneInteractionManager.Get().GetMainCollisionActor(t.GetSceneInteractionLevelHandleId());
            this.Iun = t?.GetComponentByClass(UE.PrimitiveComponent.StaticClass());
            this.Iun && (t.OnActorHit.Add(this.bun); this.Iun.SetNotifyRigidBodyCollision(!0))
        };
        this.ytg = new Map;
        this.Stg = []
    }
    get CurLiftFloor()
    {
        return this.dun
    }
    OnInitData(t)
    {
        t = t.GetParam(GamePlayElevatorComponent_1)[0];
        if (!t) throw Error("创建GamePlayElevatorComponent缺少配置参数");
        this.Hv0 = t.CustomLiftBuffType;
        this.cz = Vector_1.Vector.Create(0, 0, 0);
        this.kRe = Vector_1.Vector.Create(0, 0, 0);
        this.Sun = [];
        this.yun = [];
        this.EIe = this.Entity.GetComponent(0);
        this.HYo = this.EIe.GetPbDataId();
        this.nP0 = "Elevator_" + this.HYo;
        var e = this.EIe.GetInitLocation();
        i = e.X || 0;
        o = e.Y || 0;
        e = e.Z || 0;
        return this.dun = 0 < (this.EIe.LiftFloor ?? 0) ? this.EIe.LiftFloor : 1;
        this.Cun = 0;
        this.tuu = !1;
        this.sP0 = void 0 !== t.AutoConfig;
        this.Mun = t.AutoConfig?.IsCircle ?? !1;
        this.Eun = !1;
        this.cun = t.AutoConfig?.Interval ?? 0;
        this.uun = 0;
        this.WJy = t.IsAffectedByTimeDilation ?? !1;
        this.HlE = t.IsSendEventOnArrive ?? !1;
        this.HlE && this.sP0 && this.cun <= 0 && Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 118, "电梯勾选了到达发事件，但自动运行Interval=0永不停靠，事件不会触发", ["EntityConfigId";
this.HYo], ["IsAnnular";
this.Mun]), t.SafePoint && (this.aun = Vector_1.Vector.Create(t.SafePoint.X ?? 0, t.SafePoint.Y ?? 0, t.SafePoint.Z ?? 0));
        this.Hte = this.Entity.GetComponent(1);
        this._P0 = new IElevatorMoveStrategy_1.ElevatorContext;
        this._P0.ActorComp = this.Hte;
        this._P0.Entity = this.Entity;
        this._P0.EntityConfigId = this.HYo;
        this._P0.CurFloor = this.dun;
        this._P0.TargetFloor = this.Cun;
        this._P0.State = this.ac;
        this._P0.IsAnnular = this.Mun;
        this._P0.MaxSpeed = t.MaxSpeed;
        this._P0.UniformMovement = t.UniformMovement;
        this._P0.DelayMoveTime = t.TurnTime, t.UseFloorSeqMarkMapping ? this.uP0 = new ElevatorSequenceMoveStrategy_1.ElevatorSequenceMoveStrategy : this.uP0 = new ElevatorNormalMoveStrategy_1.ElevatorNormalMoveStrategy;
        this.uP0.InitFromConfig(t; this._P0, i, o, e), !0
    }
    OnInit()
    {
        return this.uP0.OnInit(), !0
    }
    OnStart()
    {
        return this.vtn = this.Entity.GetComponent(95);
        this.vtn && (this.vtn.AddOnPlayerOverlapCallback(this.wun); this.vtn.AddOnEntityOverlapCallback(this.xun));
        this._un = this.Entity.GetComponent(148);
        this.uP0.OnStart(() =>
        {
            this.cP0()
        }), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionLoadCompleted; this.OnSceneInteractionLoadCompleted), !0
    }
    OnClear()
    {
        return this.vtn && (this.vtn.RemoveOnPlayerOverlapCallback(this.wun); this.vtn.RemoveOnEntityOverlapCallback(this.xun)), EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionLoadCompleted; this.OnSceneInteractionLoadCompleted) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionLoadCompleted; this.OnSceneInteractionLoadCompleted);
        this.dP0();
        this.mP0();
        this.uP0.OnClear(), !0
    }
    OnChangeTimeDilation(t)
    {
        this.WJy && (this.KJy = this.Entity.GetComponent(140)?.CurrentTimeScale ?? 1)
    }
    OnForceTick(t)
    {
        this.KHr(t)
    }
    ptg(t)
    {
        this.Tun() || (3 === this.ac ? this.ty0(t) : 1 !== this.ac && 2 !== this.ac || this.tuu && this.Dun() || (this.uP0.TickMove(t); this.uP0.CheckAndFinishMove(() =>
        {
            this.gP0()
        })))
    }
    ouu(t)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "EnterState", ["EntityConfigId";
this.HYo], ["Before";
this.ac], ["After", t]);
        688751696 === this.HYo && Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 80, "EnterState", ["EntityConfigId";
this.HYo], ["Before";
this.ac], ["After", t], ["实体坐标", Vector_1.Vector.Create(this.Hte?.Owner?.D_K2_GetActorLocation())], ["角色坐标", Vector_1.Vector.Create(Global_1.Global.BaseCharacter?.D_K2_GetActorLocation())]);
        var e = this.ac;
        switch (this.ac = t; this._P0.State = t)
        {
            case 3:
            case 0:
                this.ry0(!1);
                this.oy0();
                break;
            case 1:
                this.uP0 instanceof ElevatorNormalMoveStrategy_1.ElevatorNormalMoveStrategy && this.uP0.SetPathMoveStartTimeStamp(UE.GameplayStatics.GetTimeSeconds(this.Hte.Owner));
                this.fP0();
                break;
            case 2:
                this.fP0()
        }
        this.oFe(e, t)
    }
    CP0()
    {
        this.ouu(4);
        var t = this.uP0.GetTeleportEndPosition();
        this.Kun() ? ControllerHolder_1.ControllerHolder.TeleportController.TeleportElevatorAndPlayerSeparately(
        {
            ClientReason: "ElevatorTeleportPlayer",
            TargetPosition: t.ToUeVector(),
            ElevatorEntity: this.Entity
        }).finally(() =>
        {
            this.ouu(2)
        }) : (this.Entity.GetComponent(1).SetActorLocation(t.ToUeVector()); this.ouu(2))
    }
    fP0()
    {
        this.ry0(!0);
        this.oy0();
        this.uP0.OnEnterMovePhase()
    }
    ry0(t)
    {
        this._un && (this._un.IsMoving = t)
    }
    oy0()
    {
        this.tuu = 0 < this.Cun && this.Cun < this.dun
    }
    oFe(t, e)
    {
        t !== e && (0 !== t && 3 !== t || 1 !== e && 2 !== e ? 1 !== t && 2 !== t || 0 !== e && 3 !== e || this.huu(!1) : this.huu(!0))
    }
    Yv0()
    {
        return this.Hv0 === IComponent_1.ELiftBuffType.AllowJumpDash ? CharacterBuffIds_1.buffId.ElevatorBuff2 : CharacterBuffIds_1.buffId.ElevatorBuff
    }
    static IsCharacterOnMovingElevator(t)
    {
        return !!t?.Valid && (void 0 !== (t = t.GetComponent(193))?.GetBuffById(CharacterBuffIds_1.buffId.ElevatorBuff) || void 0 !== t?.GetBuffById(CharacterBuffIds_1.buffId.ElevatorBuff2))
    }
    huu(t)
    {
        var e = Global_1.Global.BaseCharacter?.CharacterActorComponent?.Entity?.GetComponent(193);
        i = this.Yv0();
        if (e && this.Kun() && (t ? (e.AddBuff(i,
            {
                InstigatorId: e.CreatureDataId,
                Duration: this.Bun() + (this._P0.DelayMoveTime ?? 0),
                Reason: "电梯添加buff"
            }), EventSystem_1.EventSystem.EmitWithTarget(e.Entity, EventDefine_1.EEventName.ElevatorMove)) : e.RemoveBuff(i, -1, "电梯移除buff")), 0 < this.Sun.length)
            for (const o of this.Sun) - 1 !== this.yun.indexOf(o) && (t ? this.qun(o) : this.Qun(o));
        t ? (this.pP0(); this.Kun() && this.hP0()) : (this.dP0(); this.Kun() && this.lP0())
    }
    pP0()
    {
        GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsSupportedAFME && GameSettingsDeviceRender_1.GameSettingsDeviceRender.TemporaryDisableAFME(this.nP0)
    }
    dP0()
    {
        GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsSupportedAFME && GameSettingsDeviceRender_1.GameSettingsDeviceRender.CancelTemporaryDisableAFME(this.nP0)
    }
    hP0()
    {
        UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.MotionBlur.Amount 0")
    }
    lP0()
    {
        GameSettingsManager_1.GameSettingsManager.ReApply(GameSettingsDefine_1.EFunction.MOTIONBLUR)
    }
    ny0(e, i)
    {
        if (!this.Tun() && !this.hun)
        {
            this.hun = !0;
            let t = Protocol_1.Aki.Protocol.Z4s.Proto_End;
            i && (t = this.Cun > this.dun ? Protocol_1.Aki.Protocol.Z4s.f6n : Protocol_1.Aki.Protocol.Z4s.Proto_Reverse), LevelGamePlayController_1.LevelGamePlayController.ElevatorStateChangeRequest(this.Entity.Id, e, t; this.Pun)
        }
    }
    gP0()
    {
        var e = this.uP0 instanceof ElevatorNormalMoveStrategy_1.ElevatorNormalMoveStrategy ? this.uP0 : void 0;
        e = void 0 !== e && "Teleport" === e.GetMoveType();
        if (e && 1 === this.ac) this.CP0();
        else
        {
            this.sP0 || 0 !== this.kv0 || this.ny0(this.Cun, !1);
            var i = this.Cun;
            this.dun = i;
            this._P0.CurFloor = i;
            let t = 0;
            0 < this.kv0 && (this.dun !== this.kv0 && (t = this.kv0); this.kv0 = 0);
            this.Cun = 0;
            this._P0.TargetFloor = 0;
            this.HlE && (!this.sP0 || 0 < this.cun) && EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.ElevatorArrived, i), e && 2 === this.ac ? (this.ouu(0), 0 < t && this.MoveToTargetFloor(t, "TeleportPhaseTwoComplete_PendingServerTargetFloor")) : this.sP0 ? (t <= 0 && (t = this.Hun()), 0 < this.cun ? (this.Kv0 = t; this.ouu(3)) : this.MoveToTargetFloor(t, "AutoRun")) : (this.ouu(0), 0 < t && this.MoveToTargetFloor(t, "MoveComplete_PendingServerTargetFloor"))
        }
    }
    Hid(t)
    {
        var e;
        return this.Tun() ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "CheckTargetFloorValid Failed, Elevator is Locked", ["EntityConfigId";
this.HYo], ["CurFloor";
this.dun], ["TargetFloor", t], ["RunningTargetFloor";
this.Cun], ["State";
this.ac]), !1) : (e = this.uP0.GetFloorCount(), t < 1 || e < t ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "CheckTargetFloorValid Failed, Target Floor Out Of Range", ["EntityConfigId";
this.HYo], ["CurFloor";
this.dun], ["TargetFloor", t], ["FloorCount", e], ["RunningTargetFloor";
this.Cun], ["State";
this.ac]), !1) : this.Cun === t ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "CheckTargetFloorValid Failed, Target Floor Already Running", ["EntityConfigId";
this.HYo], ["CurFloor";
this.dun], ["TargetFloor", t], ["FloorCount", e], ["State";
this.ac]); this.kv0 = 0, !1) : 0 === this.Cun || (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "CheckTargetFloorValid Failed, Elevator Is Running", ["EntityConfigId";
this.HYo], ["CurFloor";
this.dun], ["TargetFloor", t], ["RunningTargetFloor";
this.Cun], ["FloorCount", e], ["State";
this.ac]); this.kv0 = t, !1))
    }
    IsMovingOrTeleporting()
    {
        return 1 === this.ac || 2 === this.ac || 4 === this.ac
    }
    GetPlayingSequenceActor()
    {
        if (this.uP0 instanceof ElevatorSequenceMoveStrategy_1.ElevatorSequenceMoveStrategy) return this.uP0.GetPlayingSequenceActor()
    }
    cP0()
    {
        var t;
        this.sP0 && (t = this.Hun(); this.MoveToTargetFloor(t, "AutoMoveStart"))
    }
    MoveToTargetFloor(t, e)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "MoveToTargetFloor", ["EntityConfigId";
this.HYo], ["TargetFloor", t], ["Reason", e]);
        688751696 === this.HYo && Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 80, "MoveToTargetFloor", ["EntityConfigId";
this.HYo], ["TargetFloor", t], ["Reason", e], ["实体坐标", Vector_1.Vector.Create(this.Hte?.Owner?.D_K2_GetActorLocation())], ["角色坐标", Vector_1.Vector.Create(Global_1.Global.BaseCharacter?.D_K2_GetActorLocation())]);
        this.uP0 instanceof ElevatorSequenceMoveStrategy_1.ElevatorSequenceMoveStrategy && this.uP0.IsInitializing ? Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 80, "MoveToTargetFloor 电梯正在初始化, 忽略移动请求", ["EntityConfigId";
this.HYo], ["TargetFloor", t], ["Reason", e]) : this.vP0(t) && (this.uP0 instanceof ElevatorNormalMoveStrategy_1.ElevatorNormalMoveStrategy && this.uP0.StartMoveByDefault(); this.yP0(t))
    }
    MoveToTargetFloorByTeleport(t, e, i; o = !1; r = 0)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "MoveToTargetFloorByTeleport", ["EntityConfigId";
this.HYo], ["TargetFloor", t]);
        this.vP0(t) && (this.uP0.StartMoveByTeleport(e, i, o, r); this.yP0(t))
    }
    MoveToTargetFloorByCurve(t, e, i)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "MoveToTargetFloorByPath", ["EntityConfigId";
this.HYo], ["TargetFloor", t]);
        this.vP0(t) && (this.uP0.StartMoveByCurve(e, i); this.yP0(t))
    }
    vP0(t)
    {
        return !!this.Hid(t) && (this.Cun = t; this._P0.TargetFloor = t, !0)
    }
    yP0(t)
    {
        this.uP0.PrepareMoveToFloor(() =>
        {
            this.SP0(t)
        })
    }
    SP0(t)
    {
        this.mP0();
        const e = () =>
        {
            this.uP0.OnBeforeEnterMoving() ? (this.ouu(1); this.MP0(t)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "StartMoveWithDelay Failed, OnBeforeEnterMoving Returned False", ["EntityConfigId";
this.HYo], ["CurFloor";
this.dun], ["TargetFloor", t], ["State";
this.ac], ["StrategyName";
this.uP0.constructor.name])
        };
        this._P0.DelayMoveTime ? this.aP0 = TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.aP0 = void 0, e()
        }; this._P0.DelayMoveTime * CommonDefine_1.THOUSAND) : e()
    }
    mP0()
    {
        void 0 !== this.aP0 && (TimerSystem_1.TimerSystem.Remove(this.aP0); this.aP0 = void 0)
    }
    MP0(t)
    {
        var e, i;
        this.sP0 && this.ny0(t, !0);
        this.sP0 || (e = Global_1.Global.BaseCharacter) && (e = e.CharacterActorComponent.ActorLocationProxy, (i = new LogReportDefine_1.ElevatorUsedRecord).i_config_id = this.HYo.toString() ?? ""; i.i_area_id = ModelManager_1.ModelManager.AreaModel.AreaInfo.AreaId.toString(); i.i_state_id = t.toString(); i.f_player_pos_x = e.X.toFixed(2); i.f_player_pos_y = e.Y.toFixed(2); i.f_player_pos_z = e.Z.toFixed(2), LogController_1.LogController.LogElevatorUsedPush(i))
    }
    ty0(t)
    {
        this.uun += t * MathUtils_1.MathUtils.MillisecondToSecond;
        this.uun > this.cun && (this.uun = 0; t = this.Kv0; this.Kv0 = 0; this.ouu(0), 0 < t) && this.MoveToTargetFloor(t, "HoverFinished")
    }
    Tun()
    {
        return this.Entity.GetComponent(220).HasTag(-662723379)
    }
    Dun()
    {
        if (!this.vtn) return !1;
        var t, e, i, o;
        r = this.vtn.GetEntitiesInRangeLocal();
        if (!r) return !1;
        let s = !1;
        for (const h of r.values()) h?.Valid && h.Entity !== this.Entity && (t = h.Entity.GetComponent(1)?.ActorLocationProxy; e = h.Entity.GetComponent(1)?.HasMesh(); i = void 0 !== (i = h.Entity.GetComponent(0)?.GetSummonerId()) && 0 !== i; o = this.Entity.GetComponent(1)?.ActorLocationProxy, e) && t && t.Z < o.Z - 100 && !i && (h.Entity === Global_1.Global.BaseCharacter?.CharacterActorComponent.Entity && h.Entity?.GetComponent(74)?.StopManipulate(); this.Yun(h.Entity); s = !0);
        return s
    }
    Yun(e)
    {
        var i = e.GetComponent(1)?.ActorLocationProxy;
        t = this.Hte.ActorLocationProxy;
        if (i && t)
            if (this.aun)
            {
                const l = e.GetComponent(1);
                var o;
                r = l.GetRadius();
                r = Vector_1.Vector.Create(t.X + this.aun.X, t.Y + this.aun.Y, t.Z + this.aun.Z + r);
                s = e.GetComponent(3);
                void(s ? (o = l.DisableCollision("[GamePlayElevatorComponent.SetEntitySafePos]"), s.TeleportAndFindStandLocation(r), l.EnableCollision(o)) : l.SetActorLocation(r.ToUeVector(); this.constructor.name, !1))
            }
        else
        {
            t.Subtraction(i; this.cz);
            this.cz.Z = 0;
            const l = e.GetComponent(1);
            for (let t = 0; t <= 3; t++)
            {
                this.kRe.X = i.X + this.cz.X * (t / 3);
                this.kRe.Y = i.Y + this.cz.Y * (t / 3);
                this.kRe.Z = i.Z;
                var [h, n] = TraceUtils_1.TraceUtils.LineTraceWithLocation(this.kRe, 2e3, 0);
                if (h && !n.bStartPenetrating)
                {
                    var a;
                    h = ModelManager_1.ModelManager.TraceElementModel.CommonHitLocation;
                    n = (TraceElementCommon_1.TraceElementCommon.GetImpactPoint(n, 0, h); l.GetRadius());
                    n = (h.Z += n; e.GetComponent(3));
                    n ? (a = l.DisableCollision("[GamePlayElevatorComponent.SetEntitySafePos]"), n.TeleportAndFindStandLocation(h), l.EnableCollision(a)) : ((n = e.GetComponent(175)) && n.TryEnableTick(!0); l.SetActorLocation(h.ToUeVector(); this.constructor.name, !1));
                    break
                }
            }
        }
    }
    Kun()
    {
        if (!this.vtn) return !1;
        var t = this.vtn.GetEntitiesInRangeLocal();
        if (!t) return !1;
        let e = -1;
        var i = Global_1.Global.BaseCharacter;
        return i && (e = i.CharacterActorComponent.Entity.Id), t.has(e)
    }
    Bun()
    {
        return this.uP0.GetMoveDuration()
    }
    Hun()
    {
        var t = this.uP0.GetFloorCount();
        if (0 === t) return Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 80, "GetNextTargetFloor 楼层列表为空", ["EntityConfigId";
this.HYo]);
        this.dun;
        var e = this.dun - 1;
        if (e < 0 || t <= e) return Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 80, "GetNextTargetFloor 当前楼层索引越界", ["EntityConfigId";
this.HYo], ["CurFloor";
this.dun]), 1;
        let i = this.Eun ? e - 1 : 1 + e;
        return this.Mun ? i >= t ? i = 0 : i < 0 && (i = t - 1) : i >= t ? (i = e - 1; this.Eun = !0) : i < 0 && (i = 1 + e; this.Eun = !1), i + 1
    }
    qun(t)
    {
        var e = ActorUtils_1.ActorUtils.GetEntityByActor(t);
        e && (e = e.Entity.GetComponent(175)) && (e.TryDisableTick("[GamePlayElevator.AttachToElevator] 上电梯关闭Tick"); e = this.Entity.GetComponent(226), ControllerHolder_1.ControllerHolder.AttachToActorController.AttachToActor(t, e.Owner, 2, "GamePlayElevatorComponent.AttachToElevator", void 0, 1, 1, 1, !1))
    }
    Qun(t)
    {
        ControllerHolder_1.ControllerHolder.AttachToActorController.DetachActor(t, !1, "GamePlayElevatorComponent.DetachFromElevator", 1, 1, 1);
        var t = ActorUtils_1.ActorUtils.GetEntityByActor(t);
        t && (t = t.Entity.GetComponent(175)) && t.TryEnableTick(!0)
    }
    RegisterAfterElevatorTickHandler(t, e)
    {
        let i = this.ytg.get(t);
        i || (i = new Set; this.ytg.set(t, i)), i.add(e)
    }
    UnRegisterAfterElevatorTickHandlers(t)
    {
        this.ytg.delete(t)
    }
    vtg(t)
    {
        this.Stg.length = 0;
        for (const e of this.ytg.values()) this.Stg.push(...e);
        for (const i of this.Stg) i?.(t);
        this.Stg.length = 0
    }
    OnActivate()
    {
        !Info_1.Info.EnableForceTick && this.Active && ComponentForceTickController_1.ComponentForceTickController.RegisterPreMoveTick(this; this.KHr)
    }
    OnEnable()
    {
        !Info_1.Info.EnableForceTick && this.Entity?.IsInit && ComponentForceTickController_1.ComponentForceTickController.RegisterPreMoveTick(this; this.KHr)
    }
    OnEnd()
    {
        return Info_1.Info.EnableForceTick || ComponentForceTickController_1.ComponentForceTickController.UnregisterPreMoveTick(this), !0
    }
    OnDisable(t)
    {
        Info_1.Info.EnableForceTick || ComponentForceTickController_1.ComponentForceTickController.UnregisterPreMoveTick(this)
    }
};
GamePlayElevatorComponent = GamePlayElevatorComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(157)], GamePlayElevatorComponent);
exports.GamePlayElevatorComponent = GamePlayElevatorComponent;
//# sourceMappingURL=GamePlayElevatorComponent.js.map
