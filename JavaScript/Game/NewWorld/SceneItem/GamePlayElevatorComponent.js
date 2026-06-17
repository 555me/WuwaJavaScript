"use strict";
var GamePlayElevatorComponent_1, __decorate = this && this.__decorate || function (t, i, e, s) {
    var h, o = arguments.length,
        r = o < 3 ? i : null === s ? s = Object.getOwnPropertyDescriptor(i, e) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, i, e, s);
    else
        for (var n = t.length - 1; 0 <= n; n--)(h = t[n]) && (r = (o < 3 ? h(r) : 3 < o ? h(i, e, r) : h(i, e)) ||
            r);
    return 3 < o && r && Object.defineProperty(i, e, r), r
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GamePlayElevatorComponent = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    ActorSystem_1 = require("../../../Core/Actor/ActorSystem"),
    Info_1 = require("../../../Core/Common/Info"),
    Log_1 = require("../../../Core/Common/Log"),
    CommonDefine_1 = require("../../../Core/Define/CommonDefine"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    EntityComponent_1 = require("../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../Core/Entity/RegisterComponent"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    StringUtils_1 = require("../../../Core/Utils/StringUtils"),
    TraceElementCommon_1 = require("../../../Core/Utils/TraceElementCommon"),
    IComponent_1 = require("../../../UniverseEditor/Interface/IComponent"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    GameSettingsDefine_1 = require("../../GameSettings/GameSettingsDefine"),
    GameSettingsDeviceRender_1 = require("../../GameSettings/GameSettingsDeviceRender"),
    GameSettingsManager_1 = require("../../GameSettings/GameSettingsManager"),
    Global_1 = require("../../Global"),
    GlobalData_1 = require("../../GlobalData"),
    LevelGamePlayController_1 = require("../../LevelGamePlay/LevelGamePlayController"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LogReportDefine_1 = require("../../Module/LogReport/LogReportDefine"),
    SceneInteractionManager_1 = require("../../Render/Scene/Interaction/SceneInteractionManager"),
    ActorUtils_1 = require("../../Utils/ActorUtils"),
    TraceUtils_1 = require("../../Utils/TraceUtils"),
    ComponentForceTickController_1 = require("../../World/Controller/ComponentForceTickController"),
    LogController_1 = require("../../World/Controller/LogController"),
    CharacterBuffIds_1 = require("../Character/Common/Component/Abilities/CharacterBuffIds"),
    MIN_SPEED = 1,
    NORMALIZE = .01,
    DELTATIMECHANGEVALUE = 10,
    ACCELERATETIMERADIO = 1.5,
    ELEVATOR_SEQUENCE_TAG = new UE.FName("Elevator"),
    SEQUENCE_TIME_EPSILON = .001;
let GamePlayElevatorComponent = GamePlayElevatorComponent_1 = class GamePlayElevatorComponent extends EntityComponent_1
    .EntityComponent {
        constructor() {
            super(...arguments), this.ac = 0, this.Hte = void 0, this.Igo = void 0, this.J_n = void 0, this.W1u =
                void 0, this.Q1u = void 0, this.K1u = void 0, this.X1u = !1, this.z_n = void 0, this.Z_n = void 0,
                this.eun = void 0, this.tun = void 0, this.cz = void 0, this.kRe = void 0, this.iun = void 0, this
                .oun = void 0, this.run = void 0, this.nun = void 0, this.sun = -0, this.aun = void 0, this.hun =
                void 0, this.lun = -0, this.vtn = void 0, this._un = void 0, this.EIe = void 0, this.HYo = void 0,
                this.io0 = "", this.uun = -0, this.cun = -0, this.mun = void 0, this.dun = 1, this.Cun = 0, this
                .rYp = 0, this.Y1u = "Default", this.z1u = !1, this.J1u = !1, this.QEo = 0, this.Z1u = 0, this.euu =
                0, this.Fid = void 0, this.Nid = 0, this.Vid = 0, this.tuu = !1, this.vun = !1, this.Mun = !1, this
                .Eun = !1, this.Sun = void 0, this.yun = void 0, this.Iun = void 0, this.xOi = void 0, this.U$p =
                void 0, this.D$p = void 0, this.x$p = 0, this.B$p = 0, this.k$p = void 0, this.q$p = !1, this.G$p =
                void 0, this.O$p = void 0, this.GJp = [], this.N$p = 0, this.OJp = 0, this.FJp = !1, this.NJp = 0,
                this.KHr = t => {
                    this.ptg(t), this.vtg(t)
                }, this.Pun = () => {
                    this.hun = !1
                }, this.xun = (t, i) => {
                    var e, i = i.Entity;
                    i.GetComponent(169) && (i = i.GetComponent(1), e = this.yun.indexOf(i.Owner), t ? -1 === e &&
                        this.yun.push(i.Owner) : -1 !== e && this.yun.splice(e, 1), -1 !== (e = this.Sun
                            .indexOf(i.Owner))) && this.Sun.splice(e, 1)
                }, this.wun = t => {
                    var i, e, s;
                    this.IsMovingOrTeleporting() && (i = this.V$p(), s = void 0, e = Global_1.Global
                        .BaseCharacter) && (s = e.CharacterActorComponent.Entity.GetComponent(187)) && (t ? (t =
                        e
                        .D_K2_GetActorLocation()
                        .Z, this.Hte.ActorLocationProxy.Z < t && (s.AddBuff(i, {
                            InstigatorId: s.CreatureDataId,
                            Duration: this.Bun(),
                            Reason: "电梯添加buff"
                        }), EventSystem_1.EventSystem.EmitWithTarget(s.Entity, EventDefine_1.EEventName
                            .ElevatorMove))) : s.RemoveBuff(i, -1, "电梯移除buff"))
                }, this.bun = (t, i) => {
                    var e = ActorUtils_1.ActorUtils.GetEntityByActor(i);
                    e && e.Entity.GetComponent(169) && -1 === this.Sun.indexOf(i) && (this
                        .IsMovingOrTeleporting() && -1 !== this.yun.indexOf(i) && this.qun(i), this.Sun.push(i))
                }, this.OnSceneInteractionLoadCompleted = () => {
                    var t = this.Entity.GetComponent(217),
                        t = SceneInteractionManager_1.SceneInteractionManager.Get()
                        .GetMainCollisionActor(t.GetSceneInteractionLevelHandleId());
                    this.Iun = t?.GetComponentByClass(UE.PrimitiveComponent.StaticClass()), this.Iun && (t
                        .OnActorHit.Add(this.bun), this.Iun.SetNotifyRigidBodyCollision(!0))
                }, this.ytg = new Map, this.Stg = []
        }
        get CurLiftFloor() {
            return this.dun
        }
        OnInitData(t) {
            t = t.GetParam(GamePlayElevatorComponent_1)[0];
            if (!t) throw Error("创建GamePlayElevatorComponent缺少配置参数");
            this.q$p = !!t.UseFloorSeqMarkMapping, this.G$p = t.CustomLiftBuffType, this.eun = t.UniformMovement,
                this.tun = t.TurnTime, this.cz = Vector_1.Vector.Create(0, 0, 0), this.iun = Vector_1.Vector.Create(
                    0, 0, 0), this.nun = t.MaxSpeed, this.z_n = Vector_1.Vector.Create(0, 0, 0), this.Z_n = Vector_1
                .Vector.Create(0, 0, 0), this.kRe = Vector_1.Vector.Create(0, 0, 0), this.run = Vector_1.Vector
                .Create(0, 0, 0), this.oun = Vector_1.Vector.Create(0, 0, 0), this.Sun = [], this.yun = [], this
                .EIe = this.Entity.GetComponent(0), this.HYo = this.EIe.GetPbDataId(), this.io0 = "Elevator_" + this
                .HYo;
            var i = this.EIe.GetInitLocation(),
                e = i.X || 0,
                s = i.Y || 0,
                h = i.Z || 0;
            if (this.mun = [], this.q$p) t.StayPositions && 0 < t.StayPositions.length && Log_1.Log.CheckWarn() &&
                Log_1.Log.Warn("SceneItem", 79, "Sequence电梯不应配置StayPositions, 已跳过", ["EntityConfigId", this.EIe
                    .GetPbDataId()
                ]);
            else if (t.StayPositions)
                for (const o of t.StayPositions) this.mun.push(Vector_1.Vector.Create(o.X ? e + o.X : e, o.Y ? s + o
                    .Y : s, o.Z ? h + o.Z : h));
            return this.dun = 0 < (this.EIe.LiftFloor ?? 0) ? this.EIe.LiftFloor : 1, this.Cun = 0, this.Igo =
                Vector_1.Vector.Create(0, 0, 0), this.J_n = Vector_1.Vector.Create(0, 0, 0), this.W1u = Vector_1
                .Vector.Create(0, 0, 0), this.Q1u = Vector_1.Vector.Create(0, 0, 0), this.K1u = Vector_1.Vector
                .Create(0, 0, 0), this.tuu = !1, this.vun = void 0 !== t.AutoConfig, this.Mun = t.AutoConfig
                ?.IsCircle ?? !1, this.Eun = !1, this.cun = t.AutoConfig?.Interval ?? 0, this.uun = 0, t
                .SafePoint && (this.aun = Vector_1.Vector.Create(t.SafePoint.X ?? 0, t.SafePoint.Y ?? 0, t.SafePoint
                    .Z ?? 0)), this.Hte = this.Entity.GetComponent(1), this.k$p = UE.NewArray(UE.Actor), !0
        }
        OnInit() {
            return this.q$p && this.H$p(), !0
        }
        OnStart() {
            return this.vtn = this.Entity.GetComponent(93), this.vtn && (this.vtn.AddOnPlayerOverlapCallback(this
                    .wun), this.vtn.AddOnEntityOverlapCallback(this.xun)), this._un = this.Entity.GetComponent(143),
                this.q$p ? this.nYp(() => {
                    this.oYp()
                }) : this.oYp(), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName
                    .OnSceneInteractionLoadCompleted, this.OnSceneInteractionLoadCompleted), !0
        }
        OnClear() {
            return this.vtn && (this.vtn.RemoveOnPlayerOverlapCallback(this.wun), this.vtn
                    .RemoveOnEntityOverlapCallback(this.xun)), EventSystem_1.EventSystem.HasWithTarget(this.Entity,
                    EventDefine_1.EEventName.OnSceneInteractionLoadCompleted, this.OnSceneInteractionLoadCompleted
                ) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName
                    .OnSceneInteractionLoadCompleted, this.OnSceneInteractionLoadCompleted), this.ro0(), void 0 !==
                this.xOi && TimerSystem_1.TimerSystem.Remove(this.xOi), this.$$p(), !0
        }
        OnForceTick(t) {
            this.KHr(t)
        }
        ptg(t) {
            this.Tun() || (3 === this.ac ? this.VJp(t) : 1 !== this.ac && 2 !== this.ac || this.tuu && this.Dun() ||
                (this.q$p ? this.HJp(t) : (this.iuu(), this.Swr(t), this.ruu(() => this.z1u, () => this.K1u,
                    "关卡.事件.电梯.开始传送", t => {
                        this.z1u = t
                    }), this.ruu(() => this.J1u, () => this.Q1u, "关卡.事件.电梯.传送结束", t => {
                    this.J1u = t
                })), this.Aun()))
        }
        HJp(t) {
            var i;
            this.U$p && this.D$p ? (t = t * MathUtils_1.MathUtils.MillisecondToSecond) <= 0 || (i = Math.abs(this
                .B$p - this.x$p), t + SEQUENCE_TIME_EPSILON >= i ? this.x$p = this.B$p : (i = this.B$p >
                this.x$p ? 1 : -1, this.x$p += t * i), this.U$p.SequencePlayer?.PlayToSeconds(this.x$p)) : (this
                .x$p = this.B$p, Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 79,
                    "TickSequenceMove: ElevatorSequenceActor 或 ElevatorSequence 异常丢失", ["EntityConfigId", this
                        .HYo
                    ]))
        }
        ouu(t) {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 79, "EnterState", ["EntityConfigId", this.HYo], [
                "Before", this.ac
            ], ["After", t]);
            const i = this.ac;
            switch (this.ac = t) {
                case 3:
                case 0:
                    this.aYp(!1), this.sYp();
                    break;
                case 1:
                    this.Nid = UE.GameplayStatics.GetTimeSeconds(this.Hte.Owner), this.jid();
                    break;
                case 2:
                    this.jid();
                    break;
                case 5:
                    this.ouu(6);
                    break;
                case 6:
                    return void(this.Kun() ? ControllerHolder_1.ControllerHolder.TeleportController
                        .TeleportElevatorAndPlayerSeparately({
                            ClientReason: "ElevatorTeleportPlayer",
                            TargetPosition: this.Q1u.ToUeVector(),
                            ElevatorEntity: this.Entity
                        })
                        .finally(() => {
                            this.ouu(2), this.oFe(i, t)
                        }) : (this.Entity.GetComponent(1)
                            .SetActorLocation(this.Q1u.ToUeVector()), this.ouu(2), this.oFe(i, t)))
            }
            this.oFe(i, t)
        }
        jid() {
            this.aYp(!0), this.sYp(), this.q$p || (this.suu(), this.auu())
        }
        aYp(t) {
            this._un && (this._un.IsMoving = t)
        }
        sYp() {
            this.tuu = 0 < this.Cun && this.Cun < this.dun
        }
        oFe(t, i) {
            t !== i && (0 !== t && 3 !== t || 1 !== i && 2 !== i ? 1 !== t && 2 !== t || 0 !== i && 3 !== i || this
                .huu(!1) : this.huu(!0))
        }
        V$p() {
            return this.G$p === IComponent_1.ELiftBuffType.AllowJumpDash ? CharacterBuffIds_1.buffId.ElevatorBuff2 :
                CharacterBuffIds_1.buffId.ElevatorBuff
        }
        static IsCharacterOnMovingElevator(t) {
            return !!t?.Valid && (void 0 !== (t = t.GetComponent(187))
                ?.GetBuffById(CharacterBuffIds_1.buffId.ElevatorBuff) || void 0 !== t?.GetBuffById(
                    CharacterBuffIds_1.buffId.ElevatorBuff2))
        }
        huu(t) {
            var i = Global_1.Global.BaseCharacter?.CharacterActorComponent?.Entity?.GetComponent(187),
                e = this.V$p();
            if (i && this.Kun() && (t ? (i.AddBuff(e, {
                    InstigatorId: i.CreatureDataId,
                    Duration: this.Bun() + (this.tun ?? 0),
                    Reason: "电梯添加buff"
                }), EventSystem_1.EventSystem.EmitWithTarget(i.Entity, EventDefine_1.EEventName
                    .ElevatorMove)) : i.RemoveBuff(e, -1, "电梯移除buff")), 0 < this.Sun.length)
                for (const s of this.Sun) - 1 !== this.yun.indexOf(s) && (t ? this.qun(s) : this.Qun(s));
            t ? (UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                "r.MotionBlur.Amount 0"), this.oo0()) : (GameSettingsManager_1.GameSettingsManager.ReApply(
                GameSettingsDefine_1.EFunction.MOTIONBLUR), this.ro0())
        }
        oo0() {
            GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsSupportedAFME && GameSettingsDeviceRender_1
                .GameSettingsDeviceRender.TemporaryDisableAFME(this.io0)
        }
        ro0() {
            GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsSupportedAFME && GameSettingsDeviceRender_1
                .GameSettingsDeviceRender.CancelTemporaryDisableAFME(this.io0)
        }
        jJp(i, e) {
            if (!this.Tun() && !this.hun) {
                this.hun = !0;
                let t = Protocol_1.Aki.Protocol.Z4s.Proto_End;
                e && (t = this.Cun > this.dun ? Protocol_1.Aki.Protocol.Z4s.f6n : Protocol_1.Aki.Protocol.Z4s
                        .Proto_Reverse), LevelGamePlayController_1.LevelGamePlayController
                    .ElevatorStateChangeRequest(this.Entity.Id, i, t, this.Pun)
            }
        }
        Aun() {
            var t, i;
            this.q$p ? this.K$p(this.x$p, this.B$p) && this.$Jp() : (t = this.luu(), i = this.Hte
                .ActorLocationProxy, t.Subtraction(i, this.cz), !this.cz.IsNearlyZero(.01) && 0 < this.cz
                .DotProduct(this.iun) || this.WJp())
        }
        WJp() {
            var t = this.luu();
            this.oun.DeepCopy(Vector_1.Vector.ZeroVectorProxy), this.run.DeepCopy(Vector_1.Vector.ZeroVectorProxy),
                this.Hte.SetActorLocation(t.ToUeVector()), this.lun = 0, this.KJp()
        }
        $Jp() {
            var t;
            this.x$p = this.B$p, this.U$p?.SequencePlayer?.PlayToSeconds(this.B$p), this.FJp && (this.FJp = !1, t =
                this.J$p(), this.x$p = t, this.B$p = this.NJp, this.U$p?.SequencePlayer?.PlayToSeconds(t), !this
                .K$p(this.x$p, this.B$p)) || this.KJp()
        }
        KJp() {
            if ("Teleport" === this.Y1u && 1 === this.ac) this.ouu(5);
            else {
                this.vun || 0 !== this.rYp || this.jJp(this.Cun, !1);
                var i = this.Cun;
                this.dun = i;
                let t = 0;
                0 < this.rYp && (this.dun !== this.rYp && (t = this.rYp), this.rYp = 0), this.Cun = 0,
                    "Teleport" === this.Y1u && 2 === this.ac ? (this.ouu(0), 0 < t && this.MoveToTargetFloor(t,
                        "TeleportPhaseTwoComplete_PendingFloor")) : this.vun ? (t <= 0 && (t = this.Hun()), 0 < this
                        .cun ? (this.OJp = t, this.ouu(3)) : this.MoveToTargetFloor(t, "AutoRun")) : (this.ouu(0),
                        0 < t && this.MoveToTargetFloor(t, "MoveComplete_PendingFloor"))
            }
        }
        ruu(t, i, e, s) {
            t() && (t = this.Hte, i = i(), t = t.ActorLocationProxy, i.Subtraction(t, this.cz), this.cz
                .MultiplyEqual(this.iun), 0 <= this.cz.X && 0 <= this.cz.Y && 0 <= this.cz.Z || ((i =
                        GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagByName(e)) && EventSystem_1
                    .EventSystem.Emit(EventDefine_1.EEventName.CheckClientEvent, i), s(!1)))
        }
        luu() {
            return "Teleport" !== this.Y1u || 1 !== this.ac ? this.J_n : this.W1u
        }
        _uu() {
            var t = this.Igo,
                i = this.J_n,
                e = this.Hte.ActorLocationProxy,
                s = this.sun;
            const h = Vector_1.Vector.DistSquared(e, t);
            t = MathUtils_1.MathUtils.Bisection(t => t * t > h, 0, h, 1);
            const o = Vector_1.Vector.DistSquared(e, i);
            e = MathUtils_1.MathUtils.Bisection(t => t * t > o, 0, o, 1);
            0 !== this.run.SizeSquared() && t > 1 / CommonDefine_1.FOUR * s && e > 1 / CommonDefine_1.FOUR * s &&
                this.run.DeepCopy(Vector_1.Vector.ZeroVectorProxy), 0 === this.run.SizeSquared() && e < 1 /
                CommonDefine_1.FOUR * s && this.run.DeepCopy(this.jun()
                    .MultiplyEqual(CommonDefine_1.NEGATIVEONE))
        }
        iuu() {
            this.eun || "CustomSpeed" === this.Y1u || this._uu()
        }
        Swr(t) {
            (!this.lun || Math.abs(t - this.lun) > DELTATIMECHANGEVALUE) && (this.lun = t);
            var i, e, t = this.Hte,
                s = this.lun * MathUtils_1.MathUtils.MillisecondToSecond;
            "CustomSpeed" === this.Y1u ? (e = UE.GameplayStatics.GetTimeSeconds(this.Hte.Owner) - this.Nid, e =
                MathUtils_1.MathUtils.Clamp(e / this.Vid, 0, 1), i = this.Fid ? this.Fid.GetFloatValue(e) : e,
                1 <= e ? t.SetActorLocation(this.J_n.ToUeVector()) : (Vector_1.Vector.Lerp(this.Igo, this.J_n,
                    i, this.kRe), t.SetActorLocation(this.kRe.ToUeVector()))) : (this.cz.DeepCopy(this.run),
                this.cz.MultiplyEqual(s), this.oun.Addition(this.cz, this.kRe), e = this.kRe, this.Z_n
                .SizeSquared() > e.SizeSquared() || e.DotProduct(this.oun) < 0 ? this.oun.DeepCopy(this.Z_n) :
                this.z_n.SizeSquared() < e.SizeSquared() ? this.oun.DeepCopy(this.z_n) : this.oun.AdditionEqual(
                    this.cz), this.cz.DeepCopy(this.oun), this.cz.MultiplyEqual(s), this.kRe.DeepCopy(t
                    .ActorLocationProxy), this.kRe.AdditionEqual(this.cz), t.SetActorLocation(this.kRe
                    .ToUeVector()))
        }
        VJp(t) {
            this.uun += t * MathUtils_1.MathUtils.MillisecondToSecond, this.uun > this.cun && (this.uun = 0, t =
                this.OJp, this.OJp = 0, this.ouu(0), 0 < t) && this.MoveToTargetFloor(t, "HoverFinished")
        }
        Wun() {
            return this.J_n.Subtraction(this.Igo, this.cz), this.cz.Normalize(NORMALIZE), this.cz.MultiplyEqual(this
                .nun * CommonDefine_1.MTOCM), this.cz
        }
        jun() {
            var t = this.Igo,
                t = (this.J_n.Subtraction(t, this.cz), this.cz.Size());
            return this.cz.Normalize(NORMALIZE), this.cz.MultiplyEqual(this.nun * CommonDefine_1.MTOCM * this.nun *
                CommonDefine_1.MTOCM * 2 / t), this.cz
        }
        IsMovingOrTeleporting() {
            return 1 === this.ac || 2 === this.ac || 5 === this.ac
        }
        oYp() {
            var t;
            this.vun && (t = this.Hun(), this.MoveToTargetFloor(t, "AutoRunStart"))
        }
        MoveToTargetFloor(t, i) {
            var e;
            Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 79, "MoveToTargetFloor", ["EntityConfigId", this
                .HYo
            ], ["TargetFloor", t], ["Reason", i]), this.Hid(t) && (this.q$p ? (this.Cun = t, this.QJp(t)) : (
                this.$id(t, "Default"), this.uuu()), this.vun && this.jJp(t, !0), this.vun || (i = Global_1
                .Global.BaseCharacter) && (i = i.CharacterActorComponent.ActorLocationProxy, (e =
                    new LogReportDefine_1.ElevatorUsedRecord)
                .i_config_id = this.HYo.toString() ?? "", e.i_area_id = ModelManager_1.ModelManager
                .AreaModel.AreaInfo.AreaId.toString(), e.i_state_id = t.toString(), e.f_player_pos_x = i.X
                .toFixed(2), e.f_player_pos_y = i.Y.toFixed(2), e.f_player_pos_z = i.Z.toFixed(2),
                LogController_1.LogController.LogElevatorUsedPush(e)))
        }
        MoveToTargetFloorByTeleport(t, i, e, s = !1, h = 0) {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 79, "MoveToTargetFloorByTeleport", [
                "EntityConfigId", this.HYo
            ], ["TargetFloor", t]), this.Hid(t) && (this.$id(t, "Teleport", s, i, e, h), this.uuu(), this
                .vun) && this.jJp(t, !0)
        }
        MoveToTargetFloorByCurve(t, i, e) {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 79, "MoveToTargetFloorByPath", ["EntityConfigId",
                this.HYo
            ], ["TargetFloor", t]), this.Hid(t) && (StringUtils_1.StringUtils.IsBlank(i) || (this.Fid =
                ResourceSystem_1.ResourceSystem.Load(i, UE.CurveFloat)), this.Vid = e, this.$id(t,
                "CustomSpeed"), this.uuu(), this.vun) && this.jJp(t, !0)
        }
        X$p(t) {
            var i;
            return this.U$p && this.D$p ? !this.Tun() && (void 0 === (i = this.Y$p(this.D$p, t)) ? (Log_1.Log
                .CheckError() && Log_1.Log.Error("SceneItem", 79, "PlayElevatorSequence Mark配置非法", [
                    "EntityConfigId", this.HYo
                ], ["Mark", t]), !1) : (this.Mun && this.U$p && i < this.x$p - SEQUENCE_TIME_EPSILON ? (this
                .FJp = !0, this.NJp = i, this.B$p = this.XJp()) : (this.FJp = !1, this.B$p = i), !0)) : (Log_1
                .Log.CheckError() && Log_1.Log.Error("SceneItem", 79,
                    "PlayElevatorSequence ElevatorSequenceActor未就绪", ["EntityConfigId", this.HYo]), !1)
        }
        Hid(t) {
            return this.q$p ? !(this.Tun() || (t < 1 || t > this.GJp.length ? (Log_1.Log.CheckError() && Log_1.Log
                    .Error("SceneItem", 79, "CheckTargetFloorValid Failed, Floor Out Of Range", [
                        "EntityConfigId", this.HYo
                    ], ["TargetFloor", t]), 1) : this.Cun === t ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn(
                    "SceneItem", 79, "CheckTargetFloorValid Failed, Already At TargetFloor", [
                        "EntityConfigId", this.HYo
                    ], ["TargetFloor", t]), 1) : 0 !== this.Cun && (Log_1.Log.CheckWarn() && Log_1.Log.Warn(
                    "SceneItem", 79, "Elevator Running", ["EntityConfigId", this.HYo]), this.rYp = t, 1))) : !this
                .Tun() && (t < 1 || t > this.mun.length || this.Cun === t ? (Log_1.Log.CheckWarn() && Log_1.Log
                    .Warn("SceneItem", 79, "CheckTargetFloorValid Failed, Wrong Floor", ["EntityConfigId", this
                        .HYo
                    ], ["TargetFloor", t]), !1) : 0 === this.Cun || (Log_1.Log.CheckWarn() && Log_1.Log.Warn(
                    "SceneItem", 79, "Elevator Running", ["EntityConfigId", this.HYo]), this.rYp = t, !1))
        }
        $id(t, i, e = !1, s = 0, h = 0, o = 0) {
            this.Cun = t, this.Y1u = i, this.X1u = e, this.z1u = e, this.J1u = e, this.QEo = s, this.Z1u = h, this
                .euu = o
        }
        uuu() {
            this.tun ? this.xOi = TimerSystem_1.TimerSystem.Delay(t => {
                this.cuu(), this.xOi = void 0
            }, this.tun * CommonDefine_1.THOUSAND) : this.cuu()
        }
        cuu() {
            6 === this.ac ? this.ouu(2) : this.ouu(1)
        }
        suu() {
            if (this.Igo.DeepCopy(this.mun[this.dun - 1]), this.J_n.DeepCopy(this.mun[this.Cun - 1]), this.J_n
                .Subtraction(this.Igo, this.iun), "Teleport" === this.Y1u && 6 !== this.ac) {
                var t = this.iun.Size(),
                    i = t / 2;
                if (this.QEo > i || this.Z1u > i) return void(Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem",
                    79, "传送电梯位置偏移配置非法, 偏移超过移动距离的一半", ["EntityConfigId", this.HYo], ["StartOffset", this
                        .QEo
                    ], ["EndOffset", this.Z1u], ["MoveLength", this.iun.Size()]));
                this.iun.Multiply(this.QEo / t, this.W1u)
                    .AdditionEqual(this.Igo), this.X1u && this.iun.Multiply(this.euu / t, this.K1u)
                    .AdditionEqual(this.Igo), this.iun.Multiply(this.Z1u / t, this.Q1u)
                    .SubtractionEqual(this.J_n)
                    .MultiplyEqual(-1)
            }
            this.sun = this.iun.Size()
        }
        auu() {
            "CustomSpeed" !== this.Y1u && (this.cz.DeepCopy(this.iun), this.cz.Normalize(NORMALIZE), this.cz
                .Multiply(this.nun * CommonDefine_1.MTOCM, this.z_n), this.cz.Multiply(MIN_SPEED *
                    CommonDefine_1.MTOCM, this.Z_n), this.eun ? this.oun.DeepCopy(this.Wun()) : this.run
                .DeepCopy(this.jun()))
        }
        Tun() {
            return this.Entity.GetComponent(211)
                .HasTag(-662723379)
        }
        Dun() {
            if (!this.vtn) return !1;
            var t, i, e, s, h = this.vtn.GetEntitiesInRangeLocal();
            if (!h) return !1;
            let o = !1;
            for (const r of h.values()) r?.Valid && r.Entity !== this.Entity && (t = r.Entity.GetComponent(1)
                ?.ActorLocationProxy, i = r.Entity.GetComponent(1)
                ?.HasMesh(), e = void 0 !== (e = r.Entity.GetComponent(0)
                    ?.GetSummonerId()) && 0 !== e, s = this.Entity.GetComponent(1)
                ?.ActorLocationProxy, i) && t && t.Z < s.Z - 100 && !e && (r.Entity === Global_1.Global
                .BaseCharacter?.CharacterActorComponent.Entity && r.Entity?.GetComponent(72)
                ?.StopManipulate(), this.Yun(r.Entity), o = !0);
            return o
        }
        Yun(i) {
            var e = i.GetComponent(1)
                ?.ActorLocationProxy,
                t = this.Hte.ActorLocationProxy;
            if (e && t)
                if (this.aun) {
                    const _ = i.GetComponent(1);
                    var s, h = _.GetRadius(),
                        h = Vector_1.Vector.Create(t.X + this.aun.X, t.Y + this.aun.Y, t.Z + this.aun.Z + h),
                        o = i.GetComponent(3);
                    void(o ? (s = _.DisableCollision("[GamePlayElevatorComponent.SetEntitySafePos]"), o
                        .TeleportAndFindStandLocation(h), _.EnableCollision(s)) : _.SetActorLocation(h
                        .ToUeVector(), this.constructor.name, !1))
                } else {
                    t.Subtraction(e, this.cz), this.cz.Z = 0;
                    const _ = i.GetComponent(1);
                    for (let t = 0; t <= 3; t++) {
                        this.kRe.X = e.X + this.cz.X * (t / 3), this.kRe.Y = e.Y + this.cz.Y * (t / 3), this.kRe.Z =
                            e.Z;
                        var [r, n] = TraceUtils_1.TraceUtils.LineTraceWithLocation(this.kRe, 2e3, 0);
                        if (r && !n.bStartPenetrating) {
                            var a, r = ModelManager_1.ModelManager.TraceElementModel.CommonHitLocation,
                                n = (TraceElementCommon_1.TraceElementCommon.GetImpactPoint(n, 0, r), _
                                    .GetRadius()),
                                n = (r.Z += n, i.GetComponent(3));
                            n ? (a = _.DisableCollision("[GamePlayElevatorComponent.SetEntitySafePos]"), n
                                .TeleportAndFindStandLocation(r), _.EnableCollision(a)) : ((n = i.GetComponent(
                                169)) && n.TryEnableTick(!0), _.SetActorLocation(r.ToUeVector(), this
                                .constructor.name, !1));
                            break
                        }
                    }
                }
        }
        Kun() {
            if (!this.vtn) return !1;
            var t = this.vtn.GetEntitiesInRangeLocal();
            if (!t) return !1;
            let i = -1;
            var e = Global_1.Global.BaseCharacter;
            return e && (i = e.CharacterActorComponent.Entity.Id), t.has(i)
        }
        Bun() {
            if (this.q$p) {
                const i = Math.abs(this.B$p - this.x$p);
                return i > CommonDefine_1.THOUSAND ? CommonDefine_1.THOUSAND : i
            }
            this.Igo.Subtraction(this.J_n, this.cz);
            var t = this.cz.Size();
            let i = 0;
            return (i = "CustomSpeed" === this.Y1u ? this.Vid - UE.GameplayStatics.GetTimeSeconds(this.Hte.Owner) +
                    this.Nid : this.eun ? t / CommonDefine_1.MTOCM / this.nun : ACCELERATETIMERADIO * t /
                    CommonDefine_1.MTOCM / this.nun) < 0 ? 0 : i > CommonDefine_1.THOUSAND ? CommonDefine_1
                .THOUSAND : i
        }
        Y$p(t, i) {
            var e = t.GetMovieScene();
            if (e) {
                var s = e.TickResolution;
                if (s.Numerator)
                    for (let t = 0; t < e.MarkedFrames.Num(); t++) {
                        var h = e.MarkedFrames.Get(t);
                        if (h.Label === i) return h.FrameNumber.Value * s.Denominator / s.Numerator
                    }
            }
        }
        J$p() {
            var t;
            return this.U$p?.SequencePlayer ? ((t = this.U$p.SequencePlayer.GetStartTime())
                .Time.FrameNumber.Value + t.Time.SubFrame) * t.Rate.Denominator / t.Rate.Numerator : 0
        }
        XJp() {
            var t;
            return this.U$p?.SequencePlayer ? ((t = this.U$p.SequencePlayer.GetEndTime())
                .Time.FrameNumber.Value + t.Time.SubFrame) * t.Rate.Denominator / t.Rate.Numerator : 0
        }
        hYp(t) {
            var i = this.GJp[this.dun - 1];
            if (i) return this.Y$p(t, i)
        }
        z$p() {
            if (this.U$p) {
                let t = new UE.VectorDouble;
                var i = (0, puerts_1.$ref)(t);
                this.U$p.GetSequence()
                    ?.D_GetCenterOffset(i) ? t = (0, puerts_1.$unref)(i) : t.Set(0, 0, 0), this.U$p
                    .bOverrideInstanceData = !0, this.U$p.DefaultInstanceData?.IsA(UE
                        .DefaultLevelSequenceInstanceData.StaticClass()) && (this.U$p.DefaultInstanceData
                        .TransformOrigin = new UE.Transform(t.op_ToVector()))
            }
        }
        K$p(t, i) {
            return Math.abs(t - i) <= SEQUENCE_TIME_EPSILON
        }
        $$p() {
            if (this.N$p += 1, this.U$p) {
                this.U$p.SequencePlayer?.Stop();
                const t = this.U$p;
                TimerSystem_1.TimerSystem.Next(() => {
                    ActorSystem_1.ActorSystem.Put("GamePlayElevatorComponent.ReleaseElevatorSequenceActor",
                        t)
                }), this.U$p = void 0
            }
            this.D$p = void 0, this.k$p?.Empty()
        }
        YJp(i) {
            const e = this.O$p?.SequencePath;
            if (e) {
                const s = ++this.N$p;
                ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.LevelSequence, t => {
                    s === this.N$p && (t?.IsValid() ? i(t) : Log_1.Log.CheckError() && Log_1.Log.Error(
                        "SceneItem", 79, "Sequence异步加载失败", ["EntityConfigId", this.HYo], [
                            "SequencePath", e
                        ]))
                })
            } else Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 79, "LoadSequenceAsync 缺少SequencePath", [
                "EntityConfigId", this.HYo
            ])
        }
        zJp(t) {
            if (!this.U$p) {
                if (this.$$p(), this.D$p = t, this.U$p = ActorSystem_1.ActorSystem.Get(UE.LevelSequenceActor
                        .StaticClass(), new UE.TransformDouble, void 0, !1), !this.U$p) return Log_1.Log
                    .CheckError() && Log_1.Log.Error("SceneItem", 79, "获取LevelSequenceActor失败", [
                        "EntityConfigId", this.HYo
                    ]), !1;
                if (this.U$p.SetSequence(t), this.z$p(), !this.k$p) return Log_1.Log.CheckError() && Log_1.Log
                    .Error("SceneItem", 79, "InitElevatorSequenceActor SeqBindingActors未初始化", ["EntityConfigId",
                        this.HYo
                    ]), !1;
                this.k$p.Add(this.Hte.Owner), this.U$p.SetBindingByTag(ELEVATOR_SEQUENCE_TAG, this.k$p, !1), this
                    .k$p.Empty(), this.x$p = this.hYp(t) ?? this.J$p(), this.U$p.SequencePlayer?.PlayToSeconds(this
                        .x$p)
            }
            return !0
        }
        H$p() {
            this.GJp = [];
            var t = this.Entity.GetComponent(176);
            if (this.O$p = t?.GetLiftFloorSeqMarkConfig?.(), this.O$p?.SequencePath && this.O$p.FloorMarks
                ?.length) {
                var i = [...this.O$p.FloorMarks].filter(t => t?.Floor && t.Mark)
                    .sort((t, i) => t.Floor - i.Floor);
                if (0 === i.length) Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 79,
                    "FloorSeqMarkConfig中无有效楼层配置", ["EntityConfigId", this.HYo]);
                else {
                    for (let t = 0; t < i.length; t++) {
                        var e = t + 1;
                        if (i[t].Floor !== e) return void(Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 79,
                            "FloorSeqMarkConfig楼层配置非法, Floor必须从1开始且连续递增", ["EntityConfigId", this.HYo],
                            ["ExpectedFloor", e], ["ActualFloor", i[t].Floor]))
                    }
                    this.GJp = i.map(t => t.Mark)
                }
            } else Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 79,
                "UseFloorSeqMarkMapping开启但SceneItemReferenceComponent映射配置缺失", ["EntityConfigId", this.HYo])
        }
        nYp(i) {
            const e = this.dun,
                s = this.GJp[e - 1];
            s ? this.YJp(t => {
                this.zJp(t) && (void 0 === (t = this.Y$p(t, s)) ? Log_1.Log.CheckError() && Log_1.Log.Error(
                    "SceneItem", 79, "JumpElevatorSequenceToInitFloor Mark配置非法", ["EntityConfigId",
                        this.HYo
                    ], ["Mark", s]) : (this.x$p = t, this.B$p = t, this.U$p.SequencePlayer
                    ?.PlayToSeconds(t), Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 79,
                        "JumpElevatorSequenceToInitFloor 完成", ["EntityConfigId", this.HYo], [
                            "InitFloor", e
                        ], ["TargetTime", t]))), i?.()
            }) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 79,
                "JumpElevatorSequenceToInitFloor 找不到初始楼层对应Mark", ["EntityConfigId", this.HYo], ["InitFloor",
                    e
                ]), i?.())
        }
        QJp(t) {
            const i = this.GJp[t - 1];
            i ? this.YJp(t => {
                this.zJp(t) && this.X$p(i) && (this.K$p(this.B$p, this.x$p) ? this.$Jp() : this.ouu(1))
            }) : Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 79, "电梯楼层-SeqMark映射缺少目标楼层Mark", [
                "EntityConfigId", this.HYo
            ], ["TargetFloor", t])
        }
        Hun() {
            var t = (this.q$p ? this.GJp : this.mun)
                .length;
            if (0 === t) return Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 79,
                "GetNextTargetFloor 楼层列表为空", ["EntityConfigId", this.HYo]), this.dun;
            var i = this.dun - 1;
            if (i < 0 || t <= i) return Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 79,
                "GetNextTargetFloor 当前楼层索引越界", ["EntityConfigId", this.HYo], ["CurFloor", this.dun]), 1;
            let e = this.Eun ? i - 1 : 1 + i;
            return this.Mun ? e >= t ? e = 0 : e < 0 && (e = t - 1) : e >= t ? (e = i - 1, this.Eun = !0) : e < 0 &&
                (e = 1 + i, this.Eun = !1), e + 1
        }
        qun(t) {
            var i = ActorUtils_1.ActorUtils.GetEntityByActor(t);
            i && (i = i.Entity.GetComponent(169)) && (i.TryDisableTick(
                    "[GamePlayElevator.AttachToElevator] 上电梯关闭Tick"), i = this.Entity.GetComponent(217),
                ControllerHolder_1.ControllerHolder.AttachToActorController.AttachToActor(t, i.Owner, 2,
                    "GamePlayElevatorComponent.AttachToElevator", void 0, 1, 1, 1, !1))
        }
        Qun(t) {
            ControllerHolder_1.ControllerHolder.AttachToActorController.DetachActor(t, !1,
                "GamePlayElevatorComponent.DetachFromElevator", 1, 1, 1);
            var t = ActorUtils_1.ActorUtils.GetEntityByActor(t);
            t && (t = t.Entity.GetComponent(169)) && t.TryEnableTick(!0)
        }
        RegisterAfterElevatorTickHandler(t, i) {
            let e = this.ytg.get(t);
            e || (e = new Set, this.ytg.set(t, e)), e.add(i)
        }
        UnRegisterAfterElevatorTickHandlers(t) {
            this.ytg.delete(t)
        }
        vtg(t) {
            this.Stg.length = 0;
            for (const i of this.ytg.values()) this.Stg.push(...i);
            for (const e of this.Stg) e?.(t);
            this.Stg.length = 0
        }
        OnActivate() {
            !Info_1.Info.EnableForceTick && this.Active && ComponentForceTickController_1
                .ComponentForceTickController.RegisterPreMoveTick(this, this.KHr)
        }
        OnEnable() {
            !Info_1.Info.EnableForceTick && this.Entity?.IsInit && ComponentForceTickController_1
                .ComponentForceTickController.RegisterPreMoveTick(this, this.KHr)
        }
        OnEnd() {
            return Info_1.Info.EnableForceTick || ComponentForceTickController_1.ComponentForceTickController
                .UnregisterPreMoveTick(this), !0
        }
        OnDisable(t) {
            Info_1.Info.EnableForceTick || ComponentForceTickController_1.ComponentForceTickController
                .UnregisterPreMoveTick(this)
        }
    };
GamePlayElevatorComponent = GamePlayElevatorComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(152)],
    GamePlayElevatorComponent), exports.GamePlayElevatorComponent = GamePlayElevatorComponent;
//# sourceMappingURL=GamePlayElevatorComponent.js.map
