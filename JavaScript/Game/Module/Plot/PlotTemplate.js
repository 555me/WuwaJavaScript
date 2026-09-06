"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PlotTemplate = exports.BEGIN_WAIT_TIME = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../Core/Common/CustomPromise");
Log_1 = require("../../../Core/Common/Log");
Time_1 = require("../../../Core/Common/Time");
CommonDefine_1 = require("../../../Core/Define/CommonDefine");
PlotAudioById_1 = require("../../../Core/Define/ConfigQuery/PlotAudioById");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
QueryTypeDefine_1 = require("../../../Core/Define/QueryTypeDefine");
EntitySystem_1 = require("../../../Core/Entity/EntitySystem");
RegisterComponent_1 = require("../../../Core/Entity/RegisterComponent");
ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
MathCommon_1 = require("../../../Core/Utils/Math/MathCommon");
Quat_1 = require("../../../Core/Utils/Math/Quat");
Rotator_1 = require("../../../Core/Utils/Math/Rotator");
Transform_1 = require("../../../Core/Utils/Math/Transform");
Vector_1 = require("../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
ObjectUtils_1 = require("../../../Core/Utils/ObjectUtils");
StringUtils_1 = require("../../../Core/Utils/StringUtils");
TraceElementCommon_1 = require("../../../Core/Utils/TraceElementCommon");
IAction_1 = require("../../../UniverseEditor/Interface/IAction");
CameraController_1 = require("../../Camera/CameraController");
TimeUtil_1 = require("../../Common/TimeUtil");
GameSettingsDeviceRender_1 = require("../../GameSettings/GameSettingsDeviceRender");
GameSettingsUtils_1 = require("../../GameSettings/GameSettingsUtils");
GlobalData_1 = require("../../GlobalData");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
CharacterNameDefines_1 = require("../../NewWorld/Character/Common/CharacterNameDefines");
GameplayCueController_1 = require("../../NewWorld/Character/Common/Component/Abilities/GameplayCueSFX/Controller/GameplayCueController");
NpcPerformController_1 = require("../../NewWorld/Character/Npc/Controller/NpcPerformController");
GravityUtils_1 = require("../../Utils/GravityUtils");
WaitEntityTask_1 = require("../../World/Define/WaitEntityTask");
HoldingHandsController_1 = require("../HoldHands/HoldingHandsController");
TeleportController_1 = require("../Teleport/TeleportController");
MovingShotManager_1 = require("./MovingShotManager");
PlotAudioModel_1 = require("./PlotAudioModel");
SequenceDefine_1 = require("./Sequence/SequenceDefine");
NpcTurnToLookAtUtils_1 = require("../../NewWorld/Character/Npc/Logics/NpcTurnToLookAtUtils");
PLAYER_UNUSED_INDEX = -1;
PLAYER_USED_ID = -1;
ACTOR_EMPTY_INDEX = -1;
FIX_TELEPORT_TRACE_DOWN = -1e3;
PROFILE_KEY = "PlotTemplate_GroundCheckModify";
ACTOR_NUM_MAX = 10;
WAIT_ENTITY_TIME = 3e4;
DITHER_RATE_PER_SECOND = .33;
WAIT_TURING_TIME = 1500;
MONTAGE_BLEND_OUT_TIME = (exports.BEGIN_WAIT_TIME = 800, .5);
DEFAULT_CAMERA_BASE = 140.19;
DEFAULT_CAMERA_BASE_HEAD = 135.96;
BLUR_TRANSITION_FOCUS_DISTANCE = 10;
BLUR_TRANSITION_FOCAL_REGION = 0;
BLUR_TRANSITION_FOCUS_PHASE_RATIO = .3;
MAX_POS_DIST_SQ = 1e6;
class ActorData
{
    constructor()
    {
        this.ValidInternal = !1;
        this.PbDataId = 0;
        this.EntityId = 0;
        this.TalkerId = 0;
        this.EntityType = Protocol_1.Aki.Protocol.kks.Proto_Npc;
        this.Pos = {
            X: 0,
            Y: 0,
            Z: 0,
            A: 0,
            Roll: 0,
            Pitch: 0
        };
        this.Visible = !1;
        this.MontageBlendToEnd = !1;
        this.MontageLooping = !1;
        this.MontageKeeping = !1;
        this.BodyMontage = void 0;
        this.BodyMontagePath = void 0;
        this.OverlayMontageLooping = !1;
        this.OverlayMontageKeeping = !1;
        this.OverlayMontage = void 0;
        this.OverlayMontagePath = void 0;
        this.FaceMontage = void 0;
        this.MouseMontageLoadingId = ResourceSystem_1.ResourceSystem.InvalidId;
        this.FaceExpressionId = void 0;
        this.FaceChangeManager = void 0;
        this.OriginPos = {
            X: 0,
            Y: 0,
            Z: 0,
            A: 0,
            Roll: 0,
            Pitch: 0
        };
        this.IsPosReset = !1;
        this.IsMontageKeep = !1;
        this.OriginEnableLookAt = !1;
        this.OriginEnableAi = !1;
        this.OriginMoveSync = !1;
        this.OriginMoveMode = void 0;
        this.LookLocked = !1;
        this.PositionLocked = !1;
        this.NoFixLocation = !1;
        this.FixLocationMoveCompHandle = void 0;
        this.FixLocationUeMoveCompHandle = void 0;
        this.QueHandleIds = [];
        this.HoldingHands = !1;
        this.PlayerExpressionLoadingId = ResourceSystem_1.ResourceSystem.InvalidId;
        this.FxEmoteHandles = new Map;
        this.PersistFxEmoteHandles = new Map;
        this.FxEmoteDefaultKeySeq = 0
    }
    get Valid()
    {
        var t;
        return !!this.ValidInternal && (this.IsPlayer() ? ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Valid ?? !1 : !!(t = EntitySystem_1.EntitySystem.Get(this.EntityId)) && t.Valid && t.IsInit)
    }
    set Valid(t)
    {
        this.ValidInternal = t
    }
    Reset()
    {
        this.ValidInternal = !1;
        this.PbDataId = 0;
        this.EntityId = 0;
        this.TalkerId = 0;
        this.Visible = !0;
        this.MontageBlendToEnd = !1;
        this.MontageLooping = !1;
        this.MontageKeeping = !1;
        this.BodyMontage = void 0;
        this.BodyMontagePath = void 0;
        this.FaceMontage = void 0;
        this.MouseMontageLoadingId = ResourceSystem_1.ResourceSystem.InvalidId;
        this.OverlayMontageLooping = !1;
        this.OverlayMontageKeeping = !1;
        this.OverlayMontage = void 0;
        this.OverlayMontagePath = void 0;
        this.FaceExpressionId = void 0;
        this.FaceChangeManager = void 0;
        this.Pos.X = 0;
        this.Pos.Y = 0;
        this.Pos.Z = 0;
        this.Pos.A = 0;
        this.Pos.Roll = 0;
        this.Pos.Pitch = 0;
        this.OriginPos.X = 0;
        this.OriginPos.Y = 0;
        this.OriginPos.Z = 0;
        this.OriginPos.A = 0;
        this.OriginPos.Roll = 0;
        this.OriginPos.Pitch = 0;
        this.IsPosReset = !1;
        this.IsMontageKeep = !1;
        this.OriginEnableLookAt = !1;
        this.OriginEnableAi = !1;
        this.OriginMoveSync = !1;
        this.OriginMoveMode = void 0;
        this.LookLocked = !1;
        this.PositionLocked = !1;
        this.NoFixLocation = !1;
        this.FixLocationMoveCompHandle = void 0;
        this.FixLocationUeMoveCompHandle = void 0;
        this.QueHandleIds.length = 0;
        this.HoldingHands = !1;
        this.PlayerExpressionLoadingId = ResourceSystem_1.ResourceSystem.InvalidId;
        this.FxEmoteHandles.clear();
        this.PersistFxEmoteHandles.clear();
        this.FxEmoteDefaultKeySeq = 0
    }
    IsPlayer()
    {
        return this.PbDataId === PLAYER_USED_ID
    }
    IsMonster()
    {
        return this.EntityType === Protocol_1.Aki.Protocol.kks.Proto_Monster
    }
}
class ShowActorParam
{
    constructor()
    {
        this.Visible = !1;
        this.UseEffect = !1
    }
}
class DelayActionManager
{
    constructor()
    {
        this.Sia = new Set;
        this.Eia = new Map;
        this.J2d = new Map
    }
    AddActionProxy(t, e, i)
    {
        let o = void 0;
        this.J2d.has(t) ? o = this.J2d.get(t) : (o = []; this.J2d.set(t, o)), o.push([(e ?? 0) * CommonDefine_1.MILLIONSECOND_PER_SECOND, i])
    }
    ClearActionProxy()
    {
        this.J2d.clear()
    }
    HandleActionProxy()
    {
        for (var [e, i] of this.J2d)
        {
            i.sort((t, e) => t[0] - e[0]);
            for (let t = 0; t < i.length; t++)
            {
                var o = i[t];
                this.DelayAction(e, o[0], o[1]; t === i.length - 1)
            }
        }
    }
    DelayAction(e, t, i, o)
    {
        if (t < TimerSystem_1.MIN_TIME || t > TimerSystem_1.MAX_TIME) i();
        else if (o)
        {
            o = TimerSystem_1.TimerSystem.Delay(() =>
            {
                var t = this.Eia.get(e)[1];
                this.Eia.delete(e), t()
            }, t);
            this.Eia.has(e) && this.Eia.get(e)[0].Remove();
            this.Eia.set(e, [o, i])
        }
        else
        {
            const s = TimerSystem_1.TimerSystem.Delay(() =>
            {
                this.Sia.delete(s), i()
            }, t);
            this.Sia.add(s)
        }
    }
    CleanAction(i = !0)
    {
        this.Sia.forEach(t => t.Remove());
        this.Sia.clear();
        this.Eia.forEach(t =>
        {
            var e = t[0];
            t = t[1];
            e.Remove(), i && t()
        });
        this.Eia.clear()
    }
}
class PlotTemplate
{
    constructor()
    {
        this.iJi = void 0;
        this.nx = void 0;
        this.oJi = !1;
        this.rJi = Transform_1.Transform.Create();
        this.fuc = !0;
        this.nJi = 0;
        this.sJi = void 0;
        this.aJi = new Map;
        this.ZYi = new Map;
        this.hJi = new Set;
        this.lJi = new Set;
        this._Ji = new ShowActorParam;
        this.uJi = ACTOR_EMPTY_INDEX;
        this.cJi = "";
        this.mJi = void 0;
        this.dJi = PLAYER_UNUSED_INDEX;
        this.fJi = Vector_1.Vector.Create();
        this.uoe = void 0;
        this.vJi = new RegExp(/(?<=station)\d/);
        this.MJi = new RegExp(/_CU|_MS|_FS|_RFS/);
        this.EJi = !1;
        this.AWl = !1;
        this.SJi = 0;
        this.yJi = 0;
        this.tNn = -1;
        this.iNn = void 0;
        this.xJt = void 0;
        this.a9s = 0;
        this.Y2_ = void 0;
        this.O30 = void 0;
        this.F30 = void 0;
        this.jJy = void 0;
        this.$Jy = void 0;
        this.LJi = new MovingShotManager_1.MovingShotManager;
        this.yia = new DelayActionManager;
        this.m8a = new DelayActionManager;
        this.z2_ = new DelayActionManager;
        this.Z2d = new DelayActionManager;
        this.YKv = new DelayActionManager;
        this.aYv = 0;
        this.Uld = !1;
        this.NP1 = new Map
    }
    get IsInTemplate()
    {
        return this.oJi
    }
    get IsCameraControl()
    {
        return this.EJi
    }
    get DJi()
    {
        if (!this.sJi)
        {
            this.sJi = new Array;
            for (let t = 0; t < ACTOR_NUM_MAX; t++)
            {
                var e = new ActorData;
                this.sJi.push(e)
            }
        }
        return this.sJi
    }
    get MinWaitingTime()
    {
        return this.IsInTemplate ? TimeUtil_1.TimeUtil.SetTimeSecond(this.SJi) : 0
    }
    StartTemplateNew(i, t, o)
    {
        this.oJi = !0;
        this.EJi = i.UseFreeCamera;
        this.SJi = 0;
        this.nx = t;
        this.AWl = i.IsSwitchMainRole ?? !1;
        this.Uld = i.IsUseSeqFace ?? !1, GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsFFXFISupported() && GameSettingsDeviceRender_1.GameSettingsDeviceRender.ToggleFFXFIStateTemporarily(GameSettingsUtils_1.EFFXFIApplyMode.SeqC, !1);
        var e = new Array;
        for (const s of i.Actors) e.push(s.EntityId);
        this.RJi(e, () =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "等待模板演出实体完成");
            const t = this.VP1();
            var e;
            this.EJi ? ControllerHolder_1.ControllerHolder.PlotController.EnableViewControl(!0) : ((e = ModelManager_1.ModelManager.CameraModel.MainModel.SequenceCamera.DisplayComponent.CineCamera).ResetSeqCineCamSetting(), e.D_K2_SetActorTransform(ModelManager_1.ModelManager.CameraModel.MainModel.CameraTransform, !1, void 0, !0), ControllerHolder_1.ControllerHolder.PlotController.EnableViewControl(!1); this.yJi = UE.KismetSystemLibrary.GetConsoleVariableFloatValue("r.MotionBlur.Amount"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.MotionBlur.Amount 0"), ModelManager_1.ModelManager.PlotModel.SwitchCameraMode(3));
            this.UJi(i.Actors);
            this.mJi = new Array;
            this.EJi && this.DJi.forEach((t, e) =>
            {
                t.Valid && this.mJi.push(
                {
                    Index: e
                })
            });
            this.AJi(i.Actors, () =>
            {
                t.finally(o)
            })
        })
    }
    async VP1()
    {
        var t = ControllerHolder_1.ControllerHolder.FlowController.GetNameAction("ShowTalk");
        if (0 !== t.length)
        {
            var e = new Array;
            i = new Set;
            for (const s of t)
                for (const r of s.TalkItems)
                    if (r.ActorMontageArray)
                        for (const a of r.ActorMontageArray)
                        {
                            var o = this.wup(a.MontageId, a.IsAbpMontage; a.ActorIndex === this.dJi);
                            if (o?.ActionMontage && !i.has(o.ActionMontage))
                            {
                                i.add(o.ActionMontage);
                                const _ = new CustomPromise_1.CustomPromise;
                                e.push(_.Promise), ModelManager_1.ModelManager.PreloadModelNew.PlotAssetManager.GetAsset(o.ActionMontage, UE.AnimMontage, (t, e) =>
                                {
                                    t?.IsValid() && this.NP1.set(e, t);
                                    _.SetResult()
                                })
                            }
                        }
            await Promise.all(e)
        }
    }
    UJi(e)
    {
        this.aJi.clear();
        for (let t = 0; t < ACTOR_NUM_MAX; t++)
        {
            var i = this.DJi[t];
            if (i.Reset(), !(t >= e.length))
            {
                var o = t === this.dJi ? ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity : ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e[t].EntityId);
                if (this._Ws(o))
                {
                    var s = o.Entity.GetComponent(3);
                    if (s)
                    {
                        ModelManager_1.ModelManager.WorldModel.AddIgnore(s.Actor), s.ClearInput();
                        var r = o.Entity.GetComponent(45);
                        r = (r?.Valid && r.StopAllSkills("PlotTemplate.ControlActor"); s.SetActorVelocity(Vector_1.Vector.ZeroVectorProxy), o.Entity.GetComponent(195));
                        a = o.Entity.GetComponent(76);
                        a = (a?.Valid && (i.OriginMoveSync = a.GetEnableMovementSync(), i.OriginMoveSync) && a.SetEnableMovementSync(!1, "PlotTemplate"), HoldingHandsController_1.HoldingHandsController.ForceNoLerpNextUpdate(o); i.Valid = !0; i.EntityId = o.Id; i.PbDataId = e[t].EntityId; i.TalkerId = e[t].TalkerId, o.Entity.GetComponent(0));
                        if (i.EntityType = a?.GetEntityType() ?? Protocol_1.Aki.Protocol.kks.Proto_Npc; i.OriginPos.X = s.ActorLocationProxy.X; i.OriginPos.Y = s.ActorLocationProxy.Y; i.OriginPos.Z = s.ActorLocationProxy.Z; i.OriginPos.A = s.ActorRotationProxy.Yaw; i.OriginPos.Roll = s.ActorRotationProxy.Roll; i.OriginPos.Pitch = s.ActorRotationProxy.Pitch, Object.assign(i.Pos, i.OriginPos); i.IsPosReset = e[t].IsResetPosition; i.OriginEnableLookAt = !1; i.Visible = !0; i.OriginMoveMode = s.Actor.CharacterMovement.MovementMode, i.IsPlayer() || (a = o?.Entity?.GetComponent(207); i.FaceChangeManager = a?.ExpressionController), -1 !== i.TalkerId ? (this.aJi.has(i.TalkerId) && Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 27, "重复的对话人，请策划检查配置"); this.aJi.set(i.TalkerId, i)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 27, "未配置说话人，口型和自动看向功能不生效", ["演员位", t]); t === this.dJi) s.Entity.GetComponent(89).HideWeapon(-1, !0, !1, !1, 0, "PlotTemplate.ControlActor");
                        this.EJi || s.Actor.CharRenderingComponent?.SetDisableFightDither(!0);
                        i.PositionLocked = this.nx.KeepMainRolePose;
                        else
                        {
                            let t = !1;
                            NpcPerformController_1.NpcPerformController.ForceSetNpcDitherVisible(!0, i.PbDataId, 1);
                            a = o.Entity?.GetComponent(53);
                            a = (a?.Valid && (i.OriginEnableAi = a.IsAiDriver && a.IsEnabled(), i.OriginEnableAi) && a.DisableAi("Plot Control Ai"), i.IsMonster() ? i.PositionLocked = !1 : (a = o.Entity.GetComponent(207))?.Valid && (i.OriginEnableLookAt = a.OpenLookAt, a.SightController && (a.SightController.DelaySetBlendSpaceLookAt(!0); t = !0), a.OnNpcInPlot(!0); i.PositionLocked = a.GetIsUseFixLocation()), i.PositionLocked || (o?.Entity?.GetComponent(250))?.IsOnVehicle || s.Actor.KuroSetMovementMode(
                            {
                                Mode: 1,
                                Context: "[PlotTemplate.ControlActor]"
                            }), t || r.SetBlendSpaceLookAt(!0), o?.Entity?.GetComponent(337));
                            a && a.GetIfHanding() && (a.OnlyStopAiMove(); i.HoldingHands = !0)
                        }
                        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "演员信息", ["index", t], ["actor", s.Actor.GetName()], ["entityId", i.EntityId], ["pbDataId", -1 === i.PbDataId ? s.CreatureData.GetPbDataId() : i.PbDataId])
                    }
                    else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 27, "实体类型错误", ["PbDataId", e[t].EntityId])
                }
                else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 27, "模板演出拿不到演员", ["PbDataId", e[t].EntityId])
            }
        }
    }
    _Ws(t)
    {
        return !!t?.Valid && !(!t?.IsInit || !t?.Entity?.Active || !(t = t.Entity.GetComponent(0)) || t.GetRemoveState())
    }
    AJi(e, t)
    {
        if (this.nx.IsBackground) t();
        else
        {
            var i = new Array;
            for (let t = 0; t < e.length; t++)
            {
                var o = e[t];
                s = this.DJi[t];
                if (s.Valid)
                {
                    var r = o.InitialState?.InitialMontage;
                    a = (r && ((_ = this.wup(r.MontageId.MontageId, r.MontageId.IsAbp, s.IsPlayer())) ? i.push(this.xJi(s, _.ActionMontage)) : ControllerHolder_1.ControllerHolder.FlowController.LogError("初始化演员蒙太奇时找不到资源", ["id", r.MontageId.MontageId])), EntitySystem_1.EntitySystem.Get(s.EntityId));
                    _ = o.InitialState?.InitialLookAt;
                    r = (_ && (r = a.GetComponent(195); this.wJi(r, _, s)), o.InitialState?.InitialEffects);
                    if (r)
                    {
                        let t = void 0;
                        for (const n of t = s.IsPlayer() && 1 === ModelManager_1.ModelManager.PlayerInfoModel?.GetPlayerGender() ? r.EffectIdsMaleVariant ?? r.EffectIds : r.EffectIds)
                        {
                            var h = a.GetComponent(246);
                            h && s.QueHandleIds.push(h.AddCue(n))
                        }
                    }
                    this.Uld && o.SeqFacePath && t !== this.dJi && i.push(this.Bld(s, o.SeqFacePath))
                }
                else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 27, "初始化演员失败", ["EntityId", o.EntityId])
            }
            if (this.nx.SeamlessPlot) t();
            else
            {
                const l = new CustomPromise_1.CustomPromise;
                i.push(l.Promise), TimerSystem_1.TimerSystem.Delay(() =>
                {
                    l.SetResult()
                }, exports.BEGIN_WAIT_TIME), Promise.all(i).finally(t)
            }
        }
    }
    async SetTemplateNew(e)
    {
        if (!this.EJi && e && this.IsInTemplate)
        {
            var i, o;
            s = e.TransitionEffect;
            if (!s || (await this.N30(s); this.IsInTemplate))
            {
                this.bJi(e.TemplateMode.CameraId), e.TargetPos && (this.qJi(e.TargetPos); i = Vector_1.Vector.Create(e.TargetPos.X, e.TargetPos.Y, e.TargetPos.Z); o = Rotator_1.Rotator.Create(e.TargetPos.Pitch ?? 0, e.TargetPos.A ?? 0, e.TargetPos.Roll ?? 0); this.rJi.SetRotation(o.Quaternion()); this.rJi.SetLocation(i); this.rJi.SetScale3D(Vector_1.Vector.OneVectorProxy); this.nJi = e.TargetPos.A; 0 === o.Pitch && 0 === o.Roll ? this.fuc = !0 : this.fuc = !1);
                let t = !1;
                e.ActorIndexArray && (t = !0; this.mJi = e.ActorIndexArray);
                this.mJi ? (i = e.CameraPosAndRot ? Transform_1.Transform.Create(Rotator_1.Rotator.Create(e.CameraPosAndRot.CameraRotate.Y, e.CameraPosAndRot.CameraRotate.Z, e.CameraPosAndRot.CameraRotate.X).Quaternion(), Vector_1.Vector.Create(e.CameraPosAndRot.CameraOffset.X, e.CameraPosAndRot.CameraOffset.Y, e.CameraPosAndRot.CameraOffset.Z), Vector_1.Vector.OneVectorProxy) : void 0; o = this.GJi(t); this.NJi(); this.OJi(i, e.CameraSetting), s && this.V30(s), e.CameraMotion ? this.nx?.IsBackground || this.LJi.Play(e.CameraMotion) : e.CameraAnim && this.PlayCameraAnimCompatible(e.CameraAnim), await o) : ControllerHolder_1.ControllerHolder.FlowController.LogError("没有演员列表啊，前面也没有")
            }
        }
    }
    bJi(t)
    {
        var e;
        this.iJi = ModelManager_1.ModelManager.PlotModel.GetPlotTemplateConfig(t);
        this.iJi ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "演出模板", ["TemplateName";
this.iJi.Name]); e = this.vJi.exec(this.iJi.Name); this.uJi = null !== e && 0 < e.length ? parseInt(e[0]) - 1 : ACTOR_EMPTY_INDEX; e = this.MJi.exec(this.iJi.Name); this.cJi = null !== e && 0 < e.length ? e[0] : "UNDEFINED") : ControllerHolder_1.ControllerHolder.FlowController.LogError("C级演出模板配置读取失败", ["Id", t])
    }
    async GJi(e)
    {
        let i = void 0;
        var o = this.iJi.ActorDataArray;
        s = Vector_1.Vector.Create(0, 0, 0);
        r = Vector_1.Vector.Create(0, 0, 0);
        a = Rotator_1.Rotator.Create(0, 0, 0);
        _ = Vector_1.Vector.Create(0, 0, 0);
        t = (this.fJi.X = 0; this.fJi.Y = 0; this.fJi.Z = 0, Time_1.Time.Frame);
        this.nx.IsBackground || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "剧情切镜飘带处理 -关闭", ["frame", t]), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Kuro.DisableKawaiiSimulate 1"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.InvalidSeveralFrameOcculusion 5"));
        for (let t = 0; t < o.length && !(t >= this.mJi.length || t >= this.DJi.length); t++)
        {
            var h = this.mJi[t];
            if (!(h.Index === ACTOR_EMPTY_INDEX || h.Index >= this.DJi.length))
            {
                var n = this.DJi[h.Index];
                if (n.Valid)
                {
                    var l = EntitySystem_1.EntitySystem.Get(n.EntityId)?.GetComponent(3);
                    if (l)
                    {
                        if (!n.IsPlayer() && l.HasMesh() && (l.SkeletalMesh.bForceTickThisFrame = !0), !n.PositionLocked)
                        {
                            this.Nip(n, h.IsUseFixedPosition);
                            var c;
                            m = ModelManager_1.ModelManager.CreatureModel.GetEntityById(n.EntityId);
                            m = (m && HoldingHandsController_1.HoldingHandsController.ForceNoLerpNextUpdate(m); this.fuc ? (e && h.Offset ? (this.qJi(h.Offset); r.X = h.Offset.X; r.Y = h.Offset.Y; r.Z = h.Offset.Z; a.Yaw = (h.Offset.A + 180) % 360 - 180) : (m = o[t]; s.Set(m.X, m.Y, 0); this.rJi.TransformPosition(s, r); a.Yaw = (m.A + this.nJi + 180) % 360 - 180); a.Roll = 0; a.Pitch = 0; m = r.Z, n.NoFixLocation || this.kJi(r, l); _.X = 0; _.Y = 0; _.Z = r.Z - m, r.Z += l.Actor.CapsuleComponent.GetScaledCapsuleHalfHeight()) : (e && h.Offset ? (this.qJi(h.Offset); r.X = h.Offset.X; r.Y = h.Offset.Y; r.Z = h.Offset.Z; a.Roll = (h.Offset.Roll + 180) % 360 - 180; a.Pitch = (h.Offset.Pitch + 180) % 360 - 180; a.Yaw = (h.Offset.A + 180) % 360 - 180) : (m = o[t]; s.Set(m.X, m.Y, 0); this.rJi.TransformPosition(s, r); r.Set(r.X, r.Y, r.Z); m = Rotator_1.Rotator.Create(0, m.A, 0); c = Rotator_1.Rotator.Create(0, 0, 0); this.rJi.TransformRotation(m, c); a.Roll = (c.Roll + 180) % 360 - 180; a.Pitch = (c.Pitch + 180) % 360 - 180; a.Yaw = (c.Yaw + 180) % 360 - 180); m = Vector_1.Vector.Create(r), n.NoFixLocation || this.kJi(r, l), r.Subtraction(m, _); c = Vector_1.Vector.Create(0, 0, 0), a.Quaternion().RotateVector(Vector_1.Vector.Create(0, 0, l.Actor.CapsuleComponent.GetScaledCapsuleHalfHeight()), c), r.AdditionEqual(c)); this.FJi(n.Pos, r.X, r.Y, r.Z, a.Yaw));
                            if (n.Pos.X = r.X; n.Pos.Y = r.Y; n.Pos.Z = r.Z; n.Pos.A = a.Yaw; n.Pos.Roll = a.Roll; n.Pos.Pitch = a.Pitch, !this.nx.IsBackground)
                                if (t === this.uJi && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "演员位", ["station";
this.uJi]); this.fJi = _), m) Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "位置相同，略了", ["id", n.PbDataId]);
                                else
                                {
                                    if (n.IsPlayer())
                                    {
                                        if (this.VJi(l.ActorLocationProxy, n.Pos))
                                        {
                                            i = TeleportController_1.TeleportController.TeleportToPositionNoLoading(r.ToUeVector(), a.ToUeRotator(), "剧情演出.SetupTemplateActor");
                                            continue
                                        }
                                        l.Actor.CharacterMovement && !n.NoFixLocation && l.Actor.KuroSetMovementMode(
                                        {
                                            Mode: l.Actor.CharacterMovement.DefaultLandMovementMode,
                                            Context: "[PlotTemplate.SetupTemplateActor]"
                                        })
                                    }
                                    l.TeleportAndFindStandLocation(r, !1);
                                    l.SetActorRotation(a.ToUeRotator(), "剧情演出.SetupTemplateActor", !1);
                                    l.SetInputRotator(a.ToUeRotator())
                                }
                        }
                    }
                    else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 27, "无法获取实体CharacterActorComponent", ["PbDataId", n.PbDataId]);
                    n.Valid = !1
                }
                else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 27, "演员无效", ["演员位置", h.Index])
            }
        }
        return void 0 !== i && await i;
        this.nx.IsBackground || (this.iNn = new CustomPromise_1.CustomPromise; this.tNn = t + 3, await this.iNn.Promise), !0
    }
    rNn()
    {
        var t;
        !this.iNn || (t = Time_1.Time.Frame) < this.tNn || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "剧情切镜飘带处理 -开启", ["curFrame", t]), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Kuro.DisableKawaiiSimulate 0"); t = this.iNn; this.tNn = -1; this.iNn = void 0; t.SetResult())
    }
    FJi(t, e, i, o, s)
    {
        return MathUtils_1.MathUtils.IsNearlyEqual(t.X, e, 1) && MathUtils_1.MathUtils.IsNearlyEqual(t.Y, i, 1) && MathUtils_1.MathUtils.IsNearlyEqual(t.Z, o, 1) && MathUtils_1.MathUtils.IsNearlyEqual(t.A, s, 1)
    }
    VJi(t, e)
    {
        t = Vector_1.Vector.Create(t);
        e = Vector_1.Vector.Create(e);
        return Vector_1.Vector.DistSquared(t, e) > MAX_POS_DIST_SQ
    }
    OJi(i, e)
    {
        if (!this.nx.IsBackground)
        {
            this.LJi.Stop();
            var o = this.iJi.CameraData;
            let t = i;
            if (!t)
            {
                var i = Vector_1.Vector.Create(o.Pos.X, o.Pos.Y, o.Pos.Z);
                s = Rotator_1.Rotator.Create(o.Rot.Y, o.Rot.Z, o.Rot.X);
                if (("_CU" === this.cJi || "_MS" === this.cJi) && 0 <= this.uJi && this.uJi < this.mJi.length)
                {
                    var r = this.mJi[this.uJi].Index;
                    let e = 0;
                    if (r !== ACTOR_EMPTY_INDEX)
                    {
                        r = this.DJi[r];
                        let t = EntitySystem_1.EntitySystem.Get(r.EntityId)?.GetComponent(3)?.Actor.Mesh.D_GetSocketTransform(PlotTemplate.HJi, 2)?.GetLocation().Z ?? DEFAULT_CAMERA_BASE;
                        e = 0 === t ? 0 !== (t = EntitySystem_1.EntitySystem.Get(r.EntityId)?.GetComponent(3)?.Actor.Mesh.D_GetSocketTransform(PlotTemplate.jJi, 2)?.GetLocation().Z ?? DEFAULT_CAMERA_BASE_HEAD) ? t - DEFAULT_CAMERA_BASE_HEAD : 0 : t - DEFAULT_CAMERA_BASE;
                        r = Vector_1.Vector.Create(0, 0, e);
                        this.fuc || (a = Vector_1.Vector.Create(0, 0, 0); this.rJi.TransformVector(r, a), r.DeepCopy(a));
                        this.fJi.X += r.X;
                        this.fJi.Y += r.Y;
                        this.fJi.Z += r.Z, i.X += this.fJi.X, i.Y += this.fJi.Y, i.Z += this.fJi.Z, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "CU、MS相机自动调整", ["Offset";
this.fJi])
                    }
                }
                var a = Transform_1.Transform.Create(s.Quaternion(), i, Vector_1.Vector.OneVectorProxy);
                t = Transform_1.Transform.Create(), a.ComposeTransforms(this.rJi, t)
            }
            r = CameraController_1.CameraController.MainModel.SequenceCamera.GetComponent(9).CineCamera;
            s = r.CameraComponent;
            ObjectUtils_1.ObjectUtils.IsValid(r) && (r.D_K2_SetActorTransform(t.ToUeTransform(), !1, void 0, !0), r.ResetSeqCineCamSetting(), e ? (s.CurrentAperture = e.Aperture; s.CurrentFocalLength = e.FocalLength; s.FocusSettings.ManualFocusDistance = e.FocusDistance; s.CurrentFocalRegion = e.FocalRegion) : (o.Aperture && (s.CurrentAperture = o.Aperture), o.FocalLength && (s.CurrentFocalLength = o.FocalLength), o.FocusDistance && (s.FocusSettings.ManualFocusDistance = o.FocusDistance), o.FocalRegion && (s.CurrentFocalRegion = o.FocalRegion)); this.WJi())
        }
    }
    WJi()
    {
        for (const t of this.DJi) t.Valid && t.Visible && (EntitySystem_1.EntitySystem.Get(t.EntityId)?.GetComponent(195))?.StartForceDisableAnimOptimization(8)
    }
    H30()
    {
        var t = ModelManager_1.ModelManager.CameraModel?.MainModel.SequenceCamera?.DisplayComponent?.CineCamera;
        if (t && ObjectUtils_1.ObjectUtils.IsValid(t))
        {
            t = t.CameraComponent;
            if (t && ObjectUtils_1.ObjectUtils.IsValid(t)) return t
        }
    }
    j30()
    {
        var t;
        this.O30 && (TimerSystem_1.TimerSystem.Remove(this.O30); this.O30 = void 0);
        this.F30 && (t = this.F30; this.F30 = void 0; t.SetResult())
    }
    WJy(t, e)
    {
        t.CurrentAperture = e.Aperture;
        t.FocusSettings.ManualFocusDistance = e.FocusDistance;
        t.CurrentFocalRegion = e.FocalRegion
    }
    async KJy(i, o, s, r, a)
    {
        if (this.j30(), r < TimerSystem_1.MIN_TIME) return ObjectUtils_1.ObjectUtils.IsValid(i) && this.WJy(i, s), Promise.resolve();
        var t = new CustomPromise_1.CustomPromise;
        this.F30 = t;
        const _ = TimerSystem_1.TimerSystem.Now;
        var e = TimerSystem_1.TimerSystem.Forever(() =>
        {
            var t, e;
            (!ObjectUtils_1.ObjectUtils.IsValid(i) || (t = TimerSystem_1.TimerSystem.Now - _; t = r <= t ? 1 : t / r; e = a ? Math.min(1, t / BLUR_TRANSITION_FOCUS_PHASE_RATIO) : Math.max(0, (t - (1 - BLUR_TRANSITION_FOCUS_PHASE_RATIO)) / BLUR_TRANSITION_FOCUS_PHASE_RATIO); i.CurrentAperture = MathUtils_1.MathUtils.Lerp(o.Aperture, s.Aperture, t); i.FocusSettings.ManualFocusDistance = MathUtils_1.MathUtils.Lerp(o.FocusDistance, s.FocusDistance, e); i.CurrentFocalRegion = MathUtils_1.MathUtils.Lerp(o.FocalRegion, s.FocalRegion, e), 1 <= t)) && this.j30()
        }, TimerSystem_1.MIN_TIME);
        return e ? (this.O30 = e, t.Promise) : (ObjectUtils_1.ObjectUtils.IsValid(i) && this.WJy(i, s); this.F30 = void 0, Promise.resolve())
    }
    async N30(t)
    {
        var e, i, o;
        this.nx?.IsBackground || t.Type === IAction_1.EFlowTemplateTransitionEffectType.Blur && (t = t; e = this.H30()) && (i = Math.max(0, (t.FadeInTime ?? 0) * CommonDefine_1.MILLIONSECOND_PER_SECOND); o = {
            Aperture: e.CurrentAperture,
            FocusDistance: e.FocusSettings.ManualFocusDistance,
            FocalRegion: e.CurrentFocalRegion
        }; t = {
            Aperture: t.Aperture,
            FocusDistance: BLUR_TRANSITION_FOCUS_DISTANCE,
            FocalRegion: BLUR_TRANSITION_FOCAL_REGION
        }; this.jJy = o.FocusDistance; this.$Jy = o.FocalRegion, await this.KJy(e, o, t, i, !0), ObjectUtils_1.ObjectUtils.IsValid(e)) && (this.WJy(e, t), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Plot", 27, "模糊转场淡入完成", ["Aperture", e.CurrentAperture], ["FocusDistance", e.FocusSettings.ManualFocusDistance], ["FocalRegion", e.CurrentFocalRegion], ["FocusMethod", e.FocusSettings.FocusMethod])
    }
    V30(t)
    {
        var e, i, o;
        this.nx?.IsBackground || t.Type === IAction_1.EFlowTemplateTransitionEffectType.Blur && (t = t; e = this.H30()) && (i = Math.max(0, (t.FadeOutTime ?? 0) * CommonDefine_1.MILLIONSECOND_PER_SECOND), (o = {
            Aperture: e.CurrentAperture,
            FocusDistance: e.FocusSettings.ManualFocusDistance,
            FocalRegion: e.CurrentFocalRegion
        }).FocusDistance <= BLUR_TRANSITION_FOCUS_DISTANCE && (o.FocusDistance = this.jJy ?? o.FocusDistance), o.FocalRegion <= BLUR_TRANSITION_FOCAL_REGION && (o.FocalRegion = this.$Jy ?? o.FocalRegion); this.jJy = void 0; this.$Jy = void 0; t = {
            Aperture: t.Aperture,
            FocusDistance: BLUR_TRANSITION_FOCUS_DISTANCE,
            FocalRegion: BLUR_TRANSITION_FOCAL_REGION
        }; this.WJy(e, t); this.KJy(e, t, o, i, !1))
    }
    async EndTemplateNew(t)
    {
        this.IsInTemplate && (GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsFFXFISupported() && GameSettingsDeviceRender_1.GameSettingsDeviceRender.ToggleFFXFIStateTemporarily(GameSettingsUtils_1.EFFXFIApplyMode.SeqC, !0); this.LJi.Stop(); this.yia.CleanAction(!1); this.m8a.CleanAction(!1); this.YKv.CleanAction(!1); this.j30(); this.jJy = void 0; this.$Jy = void 0; this.hJi.forEach(t =>
        {
            TimerSystem_1.TimerSystem.Remove(t)
        }); this.hJi.clear(); this.lJi.forEach(t =>
        {
            TimerSystem_1.TimerSystem.Remove(t)
        }); this.lJi.clear(); this.EJi || (ControllerHolder_1.ControllerHolder.FlowController.CollectSeamlessFinalize(16) || (ModelManager_1.ModelManager.PlotModel.SwitchCameraMode(1), CameraController_1.CameraController.MainModel.FightCamera.LogicComponent.ResetArmLengthAndRotation(ModelManager_1.ModelManager.PlotModel.PlotGlobalConfig.PlotTemplateCameraExitRotation.ToUeRotator())), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.MotionBlur.Amount " + this.yJi)); this.AWl && ControllerHolder_1.ControllerHolder.PlotController.RestoreChangeRole(), t?.ExitFilmAspectRatio && ModelManager_1.ModelManager.PlotModel.HasEnterMovieMode && (ModelManager_1.ModelManager.PlotModel.HasEnterMovieMode = !1, ControllerHolder_1.ControllerHolder.MovieModeController.ExitMovieMode(
        {
            BlendTime: 0
        })); t = this.Lc(t); this.nx.IsBackground || await t; this.ZYi.clear(); this.fJi.X = 0; this.fJi.Y = 0; this.fJi.Z = 0; this.iJi = void 0; this.rJi.Reset(); this.nJi = 0; this.fuc = !0; this.dJi = PLAYER_UNUSED_INDEX; this.oJi = !1; this.SJi = 0; this.NP1.clear(), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Kuro.DisableKawaiiSimulate 0"))
    }
    async Lc(e)
    {
        e?.EndState?.StayFlowMontageActors?.forEach(t =>
        {
            this.DJi[t].IsMontageKeep = !0
        });
        var i = [];
        for (let t = 0; t < this.DJi.length; t++)
        {
            var o = this.DJi[t];
            if (o.Valid)
            {
                var s = EntitySystem_1.EntitySystem.Get(o.EntityId);
                r = s?.GetComponent(3);
                if (r)
                {
                    r.ClearInput(), ModelManager_1.ModelManager.WorldModel.RemoveIgnore(r.Actor), o.Visible || ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(s, !0, "[PlotTemplate.ReleaseActor] 恢复模板演出实体显隐"), o.MouseMontageLoadingId !== ResourceSystem_1.ResourceSystem.InvalidId && (ResourceSystem_1.ResourceSystem.CancelAsyncLoad(o.MouseMontageLoadingId); o.MouseMontageLoadingId = ResourceSystem_1.ResourceSystem.InvalidId);
                    var a = s.GetComponent(195);
                    _ = o.IsPlayer() || o.IsMonster() ? void 0 : s.GetComponent(207);
                    h = a?.MainAnimInstance;
                    h = (ObjectUtils_1.ObjectUtils.IsValid(h) && (this.Dwm(o, void 0), NpcTurnToLookAtUtils_1.NpcTurnToLookAtUtils.ClearSmallAngleTurnToLookAt(s), a.ResetSightSpeedRate()); s.GetComponent(76));
                    h?.Valid && o.OriginMoveSync && h.SetEnableMovementSync(!0, "PlotTemplate");
                    const n = s?.GetComponent(246);
                    n && (o.QueHandleIds.forEach(t =>
                    {
                        t !== GameplayCueController_1.INVALID_CUE_HANDLE && n.RemoveCueByHandle(t)
                    }); this.zKv(o, n));
                    t === this.dJi ? (this.EJi || r.Actor.CharRenderingComponent?.SetDisableFightDither(!1), o.IsMontageKeep || a.MontageManager.StopMontage(
                    {
                        Method: 0,
                        BlendOutTime: MONTAGE_BLEND_OUT_TIME
                    }); this.eOd(o)) : (NpcPerformController_1.NpcPerformController.ForceSetNpcDitherVisible(!1, o.PbDataId, 1), (h = s?.GetComponent(53))?.Valid && o.OriginEnableAi && h.EnableAi("Plot Control Ai"), o.IsMonster() || _?.Valid && (o.OriginEnableLookAt && _.SetLookAtPlayerEnabled(!0), o.IsMontageKeep || _.StopPerformMontage(1,
                    {
                        Method: 0,
                        BlendOutTime: MONTAGE_BLEND_OUT_TIME
                    }), _.OnNpcInPlot(!1)); s.GetComponent(250)?.IsOnVehicle || r.Actor.KuroSetMovementMode(
                    {
                        Mode: o.OriginMoveMode,
                        Context: "[PlotTemplate.ReleaseActor]"
                    }), _?.Valid && void 0 !== _.SightController ? _.SightController.DelaySetBlendSpaceLookAt(!1) : a.SetBlendSpaceLookAt(!1); h = s.GetComponent(0).GetModelConfig(), ObjectUtils_1.ObjectUtils.SoftObjectPathIsValid(h.DA) && !StringUtils_1.StringUtils.IsEmpty(h.DA.AssetPathName?.toString()) && "None" !== h.DA.AssetPathName?.toString() || (_ = r.SkeletalMesh.SkeletalMesh, UE.KuroMeshTextureFunctionLibrary.HandleSkeletalMeshComponentStreaming(_, !1)), (a = s?.GetComponent(337)) && a.GetIsBeHoldingHands() && a.OnlyStartAiMove(), o.FaceChangeManager?.ResetFacialExpressionOuter(); this.Uld && this.kld(o.EntityId)), i.push(this.KJi(o, e?.IsResetPosition)), o.Reset()
                }
                else Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "模板结束时无法获取实体CharacterActorComponent", ["EntityId", o.EntityId], ["PbDataId", o.PbDataId])
            }
        }
        await Promise.all(i)
    }
    async KJi(e; i = !1)
    {
        if (e.IsPlayer() || !e.PositionLocked)
        {
            var o, s, r;
            a = Vector_1.Vector.Create();
            _ = new UE.Rotator(0, 0, 0);
            h = e.NoFixLocation;
            if (this.Nip(e, !1), !ModelManager_1.ModelManager.AutoRunModel.IsInLogicTreeGmMode())
            {
                let t = !1;
                i && e.IsPosReset ? (_.Yaw = e.OriginPos.A; _.Roll = e.OriginPos.Roll; _.Pitch = e.OriginPos.Pitch; a.Set(e.OriginPos.X, e.OriginPos.Y, e.OriginPos.Z); t = !0) : (this.nx.IsBackground || h) && (_.Yaw = e.Pos.A; _.Roll = e.Pos.Roll; _.Pitch = e.Pos.Pitch; a.Set(e.Pos.X, e.Pos.Y, e.Pos.Z); t = !0), t && (h = (i = EntitySystem_1.EntitySystem.Get(e.EntityId)).GetComponent(3); this.EJi ? e.IsPlayer() ? h.SetInputRotator(_) : (o = i.GetComponent(52); s = Rotator_1.Rotator.Create(_); r = Vector_1.Vector.Create(), s.Vector(r), o.PerformTurn(1,
                {
                    Direction: r
                })) : e.IsPlayer() ? await TeleportController_1.TeleportController.TeleportToPositionNoLoading(a.ToUeVector(), _, "模板演出结束设置位置", !1) : (h.SetActorRotation(_, "模板演出结束设置位置", !1); h.SetInputRotator(_), h.FixBornLocation("模板演出结束设置位置", !0, a, !1), (i?.GetComponent(337))?.GetIfHanding() && h.MoveComp?.MoveController.PushMoveInfo()))
            }
        }
    }
    RJi(t, e)
    {
        const i = new Array;
        this.dJi = PLAYER_UNUSED_INDEX;
        for (const o of t) o !== PLAYER_USED_ID ? i.push(o) : this.dJi = t.indexOf(o);
        this.AWl && ControllerHolder_1.ControllerHolder.PlotController.RequestChangeRole(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 17, "剧情加载等待-npc-开始", ["", i]), WaitEntityTask_1.WaitEntityTask.CreateWithPbDataId("PlotTemplate.WaitActor", i; t =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 17, "剧情加载等待-npc-完成", ["result", t]);
            this.$In(i, e)
        }, WAIT_ENTITY_TIME)
    }
    $In(t, o)
    {
        if (this.nx.SeamlessPlot) o();
        else
        {
            const s = new Map;
            for (const r of t)
            {
                var e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(r);
                if (e?.IsInit)
                {
                    var i = e.Entity.GetComponent(0)?.GetModelConfig();
                    if (i)
                    {
                        if (ObjectUtils_1.ObjectUtils.SoftObjectPathIsValid(i.DA))
                        {
                            i = i.DA.AssetPathName?.toString();
                            if (i?.length && "None" !== i) continue
                        }
                        i = e.Entity.GetComponent(3)?.SkeletalMesh?.SkeletalMesh;
                        ObjectUtils_1.ObjectUtils.IsValid(i) && s.set(i, !1)
                    }
                }
            }
            0 === s.size ? o() : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 27, "剧情加载等待 npc纹理流送 开始", ["size", s.size]); this.a9s = 0; this.xJt = TimerSystem_1.TimerSystem.Forever(() =>
            {
                this.a9s++;
                let t = !0;
                for (var [e, i] of s) i || (UE.KuroMeshTextureFunctionLibrary.IsSkeletalMeshComponentStreamingComplete(e) ? s.set(e, !0) : t = !1);
                (t || 15 < this.a9s) && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 27, "剧情加载等待 npc纹理流送 完成", ["checkTimes";
this.a9s]); this.a9s = 0; this.xJt?.Remove(); this.xJt = void 0, o())
            }, 200))
        }
    }
    qJi(t)
    {
        return !(!t || (t.A = t.A ?? 0; t.X = t.X ?? 0; t.Y = t.Y ?? 0; t.Z = t.Z ?? 0, void 0 === t.A) || void 0 === t.X || void 0 === t.Y || void 0 === t.Z || isNaN(t.A) || isNaN(t.X) || isNaN(t.Y) || isNaN(t.Z))
    }
    PlayCameraAnimCompatible(t)
    {
        t && !this.nx.IsBackground && this.LJi.Play(
        {
            Type: IAction_1.EShowTalkCameraMotionType.Preset,
            CamShake:
            {
                CameraShakeBp: ModelManager_1.ModelManager.PlotModel.PlotGlobalConfig.TemplateCameraShakePath
            }
        })
    }
    async HandleTemplateShowTalk(t)
    {
        var e, i;
        this.IsInTemplate && (t.CameraData && Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 27, "旧演出模板已废弃"), (t.FlowTemplateList || t.FlowTemplate) && (e = [], t.FlowTemplateList && e.push(...t.FlowTemplateList), t.FlowTemplate && e.push(t.FlowTemplate), 0 < e.length) ? (e.sort((t, e) => (t.DelayTime ?? 0) - (e.DelayTime ?? 0)); i = !!e[0].DelayTime && e[0].DelayTime > TimerSystem_1.MIN_TIME && e[0].DelayTime < TimerSystem_1.MAX_TIME; this.z2_.CleanAction(i); this.J2_(e)) : this.z2_.CleanAction(!0); this.Y2_ && await this.Y2_; this.JJi(t); this.QJi(t.WhoId, t.ActorTurnToArray); this.nx.IsBackground || (this.XJi(t.WhoId, t.ActorLookAtArray, "Option" === t.Type); this.hYv(); this.$Ji(t.ActorMontageArray); this.tOd(t.ActorFaceExpressionArray); this.JKv(t.ActorFxEmoteArray)))
    }
    J2_(e)
    {
        for (let t = 0; t < e.length; t++)
        {
            const o = e[t];
            var i = o.DelayTime ? o.DelayTime * CommonDefine_1.MILLIONSECOND_PER_SECOND : 0;
            this.z2_.DelayAction(0, i, () =>
            {
                this.Z2_(o)
            }; t === e.length - 1)
        }
    }
    Z2_(t)
    {
        if (t)
            if (this.Y2_) this.Y2_.finally(() =>
            {
                this.Z2_(t)
            });
            else
            {
                const e = new CustomPromise_1.CustomPromise;
                this.Y2_ = e.Promise, ControllerHolder_1.ControllerHolder.PlotController.NextPriority2(() =>
                {
                    this.SetTemplateNew(t).finally(() =>
                    {
                        this.Y2_ = void 0;
                        e.SetResult()
                    })
                })
            }
    }
    JJi(t)
    {
        let e = void 0;
        switch (t.Type)
        {
            case "Talk":
            case "Option":
                e = t.CameraMotion
        }
        e && this.LJi.Play(e)
    }
    XJi(t, e, i)
    {
        this.yia.CleanAction();
        let o = void 0;
        s = void 0;
        i ? this.dJi !== PLAYER_UNUSED_INDEX && (o = this.DJi[this.dJi]; s = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity.Entity.GetComponent(3)) : (o = this.aJi.get(t); s = o?.Valid ? EntitySystem_1.EntitySystem.Get(o.EntityId)?.GetComponent(3) : void 0), s?.Valid || Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "说话人未在模板内，可能会导致演员看向错误");
        const r = new Map;
        e?.forEach(t =>
        {
            var e;
            r.has(t.ActorIndex) ? ((e = r.get(t.ActorIndex)).push(t), e.sort((t, e) => (t.DelayTime ?? 0) - (e.DelayTime ?? 0))) : ((e = new Array).push(t), r.set(t.ActorIndex, e))
        });
        for (const h of this.DJi) !h.Valid || h.Visible || h.LookLocked || (EntitySystem_1.EntitySystem.Get(h.EntityId)?.GetComponent(195))?.Valid && this.Dwm(h, void 0);
        for (const n of this.mJi)
            if (n.Index !== ACTOR_EMPTY_INDEX)
            {
                const l = this.DJi[n.Index];
                var a, _;
                l.Valid && (_ = EntitySystem_1.EntitySystem.Get(l.EntityId)?.GetComponent(195))?.Valid && (a = l.LookLocked, r.has(n.Index) && this.Iia(_, r.get(n.Index), l, o) || a || ("_CU" === this.cJi && n === this.mJi[this.uJi] ? this.Dwm(l, void 0) : l.Visible && l.Valid && (o?.Visible && o?.Valid ? l === o ? _.GetSightTargetPoint() || this.zJi(_.GetSightTargetItem()) || this.Dwm(l, void 0) : (a = ModelManager_1.ModelManager.PlotModel.PlotGlobalConfig.PlotTemplateLookAtDelay; _ = MathUtils_1.MathUtils.GetRandomRange(a[0], a[1]); this.yia.DelayAction(l.EntityId, _, () =>
                {
                    this.Dwm(l, s)
                }, !1)) : this.Dwm(l, void 0))))
            }
    }
    Iia(i, t, o, s)
    {
        const r = t.length - 1;
        if (r < 0) return !1;
        let a = !1;
        return t.forEach((t, e) =>
        {
            a ||= (t.DelayTime ?? 0) * CommonDefine_1.MILLIONSECOND_PER_SECOND < TimerSystem_1.MIN_TIME;
            this.wJi(i, t.Target, o, s, t.DelayTime; e === r, t.LookAtSpeedRate)
        }), a
    }
    wJi(t, e, i, o; s = 0, r; a = 1)
    {
        let _ = void 0;
        h = !1;
        switch (e.Type)
        {
            case 3:
            {
                var n = e;
                const c = Vector_1.Vector.Create(n.Pos.X ?? 0, n.Pos.Y ?? 0, n.Pos.Z ?? 0);
                h = n.Lock ?? !1;
                _ = () =>
                {
                    this.Dwm(i, c, a)
                };
                break
            }
            case 2:
                var n = e;
                l = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(n.EntityId);
                if (l?.IsInit)
                {
                    const m = l.Entity.GetComponent(3) ?? l.Entity.GetComponent(222);
                    h = n.Lock ?? !1;
                    _ = () =>
                    {
                        this.Dwm(i, m, a)
                    }
                }
                else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 27, "看向的实体不存在", ["pbdataid", n.EntityId]);
                break;
            case 1:
                h = e.Lock ?? !1;
                _ = () =>
                {
                    this.Dwm(i, void 0, a)
                };
                break;
            case 4:
            {
                l = e;
                const v = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity.Entity.GetComponent(3);
                h = l.Lock ?? !1;
                _ = () =>
                {
                    this.Dwm(i, v, a)
                };
                break
            }
            case 0:
            case 5:
            {
                let t = void 0;
                o && i !== o && (t = EntitySystem_1.EntitySystem.Get(o.EntityId)?.GetComponent(3));
                h = !1;
                _ = () =>
                {
                    this.Dwm(i, t, a)
                };
                break
            }
            case 6:
                n = e;
                if (0 <= n.ActorIndex && n.ActorIndex < this.DJi.length && this.DJi[n.ActorIndex].Valid)
                {
                    const d = EntitySystem_1.EntitySystem.Get(this.DJi[n.ActorIndex].EntityId)?.GetComponent(1);
                    h = n.Lock ?? !1;
                    _ = () =>
                    {
                        this.Dwm(i, d, a)
                    }
                }
        }
        _ && (i.LookLocked = h, (s = (s ?? 0) * CommonDefine_1.MILLIONSECOND_PER_SECOND) > TimerSystem_1.MIN_TIME ? this.yia.DelayAction(i.EntityId, s, _, h) : _())
    }
    zJi(t)
    {
        if (!t) return !1;
        if ((0, RegisterComponent_1.isComponentInstance)(t, 3))
            for (const e of this.DJi)
                if (!e.Visible && e.Valid)
                    if (EntitySystem_1.EntitySystem.Get(e.EntityId)?.GetComponent(3) === t) return !1;
        return !0
    }
    $Ji(t)
    {
        this.m8a.CleanAction();
        this.hJi.clear();
        for (const l of this.DJi) l.OverlayMontageKeeping || (l.OverlayMontagePath = void 0);
        l.MontageBlendToEnd = !1, l.MouseMontageLoadingId !== ResourceSystem_1.ResourceSystem.InvalidId && (ResourceSystem_1.ResourceSystem.CancelAsyncLoad(l.MouseMontageLoadingId); l.MouseMontageLoadingId = ResourceSystem_1.ResourceSystem.InvalidId), (EntitySystem_1.EntitySystem.Get(l.EntityId)?.GetComponent(195)?.MainAnimInstance)?.StopSlotAnimation(0, SequenceDefine_1.ABP_Mouth_Slot_Name);
        var e = new Set;
        if (t)
        {
            var i = [...t];
            o = (i.sort((t, e) => (t.DelayTime ?? 0) - (e.DelayTime ?? 0)), new Set);
            for (let t = i.length - 1; 0 <= t; t--)
            {
                var s = i[t];
                o.has(s.ActorIndex) ? s.KeepPose = !1 : (s.KeepPose ?? s.EndLoopingMontage ?? s.EndMontageDirectly) && (s.KeepPose = !0, o.add(s.ActorIndex); s.KeepPose = !0)
            }
            for (const c of i)
                if (!(c.ActorIndex < 0 || c.ActorIndex >= ACTOR_NUM_MAX))
                {
                    const m = this.DJi[c.ActorIndex];
                    if (m.Valid && m.Visible)
                    {
                        var r = c.DelayTime ? TimeUtil_1.TimeUtil.SetTimeMillisecond(c.DelayTime) : 0;
                        if (r <= TimerSystem_1.MIN_TIME)
                        {
                            if (c.EndMontageDirectly)
                            {
                                m.MontageKeeping = !1;
                                m.OverlayMontageKeeping = !1;
                                m.MontageBlendToEnd = !0;
                                continue
                            }
                            if (c.EndLoopingMontage)
                            {
                                m.MontageKeeping = !1;
                                m.OverlayMontageKeeping = !1;
                                m.MontageBlendToEnd = !1;
                                continue
                            }
                            this.ZJi(m, c), e.add(m)
                        }
                        else
                        {
                            if (c.EndMontageDirectly)
                            {
                                this.m8a.DelayAction(m.PbDataId, r, () =>
                                {
                                    m.MontageKeeping = !1;
                                    m.OverlayMontageKeeping = !1;
                                    m.MontageBlendToEnd = !0;
                                    this.tzi(m)
                                }, c.KeepPose ?? !1);
                                continue
                            }
                            if (c.EndLoopingMontage)
                            {
                                this.m8a.DelayAction(m.PbDataId, r, () =>
                                {
                                    m.MontageKeeping = !1;
                                    m.OverlayMontageKeeping = !1;
                                    m.MontageBlendToEnd = !1;
                                    this.tzi(m)
                                }, c.KeepPose ?? !1);
                                continue
                            }
                            this.m8a.DelayAction(m.PbDataId, r, () =>
                            {
                                this.ZJi(m, c)
                            }, c.KeepPose ?? !1)
                        }
                        if (c.FxEmote)
                            for (const v of c.FxEmote)
                            {
                                var a, _;
                                h = r + (v.DelayTime ? TimeUtil_1.TimeUtil.SetTimeMillisecond(v.DelayTime) : 0);
                                h <= TimerSystem_1.MIN_TIME ? this.ZKv(m, v) : (_ = (a = !0 === v.KeepPlay) ? this.aYv++ : m.PbDataId; this.YKv.DelayAction(_, h, () =>
                                {
                                    m.Valid && m.Visible && this.ZKv(m, v)
                                }, a))
                            }
                        if (c.OverlayMontage)
                        {
                            var n = c.OverlayMontage?.DelayTime ? TimeUtil_1.TimeUtil.SetTimeMillisecond(c.OverlayMontage.DelayTime) : 0;
                            if (n <= TimerSystem_1.MIN_TIME) this.ezi(m, c, !1);
                            else
                            {
                                const d = TimerSystem_1.TimerSystem.Delay(() =>
                                {
                                    this.ezi(m, c, !0);
                                    this.hJi.delete(d)
                                }, n);
                                this.hJi.add(d)
                            }
                        }
                    }
                }
        }
        for (const T of this.DJi) T.Valid && T.Visible && (e.has(T) || this.tzi(T); this.izi(T); this.BJi(T.OverlayMontagePath; t =>
        {
            this.rzi(T, t)
        }))
    }
    ezi(e, t, i)
    {
        var o;
        void 0 !== t.OverlayMontage?.MontageId.MontageId && ((o = ModelManager_1.ModelManager.PlotModel.GetOverlayAbpMontageConfig(t.OverlayMontage.MontageId.MontageId, e.IsPlayer())) ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "模板演出蒙太奇播放", ["演员", e.PbDataId], ["蒙太奇", o]); e.OverlayMontagePath = o.ActionMontage; e.OverlayMontageLooping = t.OverlayMontage.IsLoop ?? !1; e.OverlayMontageKeeping = t.OverlayMontage.KeepPose ?? !1, i && (this.izi(e); this.BJi(e.OverlayMontagePath; t =>
        {
            this.rzi(e, t)
        }))) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 27, "叠加蒙太奇库中没有该资源", ["Id", t.OverlayMontage.MontageId.MontageId]))
    }
    wup(t, e, i)
    {
        let o = void 0;
        if (t)
            if (o = e ? ModelManager_1.ModelManager.PlotModel.GetAbpMontageConfig(t, i) : ModelManager_1.ModelManager.PlotModel.GetMontageConfig(t, i))
            {
                if (o.ActionMontage) return o;
                ControllerHolder_1.ControllerHolder.FlowController.LogError("模板蒙太奇资源路径为空", ["isAbp", e], ["Id", t])
            }
        else ControllerHolder_1.ControllerHolder.FlowController.LogError("模板蒙太奇库中没有该资源", ["isAbp", e], ["Id", t])
    }
    ZJi(e, i)
    {
        var t;
        void 0 !== i.MontageId && (t = this.wup(i.MontageId, i.IsAbpMontage; i.ActorIndex === this.dJi)) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "模板演出蒙太奇播放", ["演员", e.PbDataId], ["蒙太奇", t]); e.BodyMontagePath = t.ActionMontage; e.MontageLooping = i.IsLoop ?? !1; e.MontageKeeping = i.KeepPose ?? !1; e.FaceExpressionId = i.FaceExpressionId; this.ij_(e,
        {
            MontagePath: e.BodyMontagePath,
            MontageAsset: this.NP1.get(e.BodyMontagePath),
            IsLoop: e.MontageLooping,
            InSectionToStartMontageAt: i.StartFromLoop ? CharacterNameDefines_1.CharacterNameDefines.LOOP_SECTION : void 0,
            OnPlayCallback: t =>
            {
                e.BodyMontage = t, e.IsPlayer() || e.IsMonster() ? e.IsPlayer() && this.iOd(e, e.FaceExpressionId) : i.KeepFaceExpression && void 0 === i.FaceExpressionId || (e.FaceChangeManager?.ResetFacialExpressionOuter(), e.FaceChangeManager?.ChangeFaceForExpression(t, e.FaceExpressionId))
            },
            KeepOtherMontage: !0,
            DisableBlinkCurve: t.DisableBlinkCurve ?? !1
        }))
    }
    async xJi(e, i)
    {
        const o = new CustomPromise_1.CustomPromise;
        s = (ModelManager_1.ModelManager.PreloadModelNew.PlotAssetManager.GetAsset(i, UE.AnimMontage; t =>
        {
            t?.IsValid() && this.NP1.set(i, t);
            o.SetResult()
        }), await o.Promise, new CustomPromise_1.CustomPromise);
        return this.ij_(e,
        {
            MontageAsset: this.NP1.get(i),
            IsLoop: !0,
            InSectionToStartMontageAt: CharacterNameDefines_1.CharacterNameDefines.LOOP_SECTION,
            OnPlayCallback: t =>
            {
                e.BodyMontage = t;
                e.MontageLooping = !0;
                e.MontageKeeping = !0;
                s.SetResult()
            },
            KeepOtherMontage: !0
        }), s.Promise
    }
    ij_(t, e)
    {
        var i = EntitySystem_1.EntitySystem.Get(t.EntityId);
        t.IsPlayer() || t.IsMonster() ? i.GetComponent(49).MontageManager.PlayMontage(e) : i.GetComponent(52).PlayPerformMontage(1, e)
    }
    rj_(t, e)
    {
        var i = EntitySystem_1.EntitySystem.Get(t.EntityId);
        t.IsPlayer() || t.IsMonster() ? i.GetComponent(49).MontageManager.StopMontage(e) : i.GetComponent(52).StopPerformMontage(1, e)
    }
    BJi(e, i)
    {
        var t;
        !e || StringUtils_1.StringUtils.IsEmpty(e) ? i(void 0) : (t = this.ZYi.get(e), ObjectUtils_1.ObjectUtils.IsValid(t) ? i(t) : ModelManager_1.ModelManager.PreloadModelNew.PlotAssetManager.GetAsset(e, UE.AnimMontage; t =>
        {
            this.IsInTemplate && (this.ZYi.set(e, t), i(t))
        }))
    }
    tzi(t)
    {
        var e = (EntitySystem_1.EntitySystem.Get(t.EntityId)?.GetComponent(195))?.MainAnimInstance;
        ObjectUtils_1.ObjectUtils.IsValid(e) && !t.MontageKeeping && (t.MontageBlendToEnd ? ObjectUtils_1.ObjectUtils.IsValid(t.BodyMontage) && this.rj_(t,
        {
            Method: 5,
            Montage: t.BodyMontage
        }) : this.rj_(t,
        {
            Method: 1
        }); t.BodyMontage = void 0; t.BodyMontagePath = void 0)
    }
    izi(t)
    {
        var e;
        i = (EntitySystem_1.EntitySystem.Get(t.EntityId)?.GetComponent(195))?.MainAnimInstance;
        ObjectUtils_1.ObjectUtils.IsValid(i) && (ObjectUtils_1.ObjectUtils.IsValid(t.OverlayMontage) && i.Montage_IsPlaying(t.OverlayMontage) ? StringUtils_1.StringUtils.IsEmpty(t.OverlayMontagePath) ? t.MontageBlendToEnd ? this.rj_(t,
        {
            Method: 5,
            Montage: t.OverlayMontage
        }) : t.OverlayMontageKeeping || !(e = i.Montage_GetCurrentSection(t.OverlayMontage)).op_Equality(CharacterNameDefines_1.CharacterNameDefines.START_SECTION) && !e.op_Equality(CharacterNameDefines_1.CharacterNameDefines.LOOP_SECTION) || i.Montage_SetNextSection(e, CharacterNameDefines_1.CharacterNameDefines.END_SECTION, t.OverlayMontage) : t.OverlayMontage !== this.ZYi.get(t.OverlayMontagePath) && (i.Montage_Stop(MONTAGE_BLEND_OUT_TIME, t.OverlayMontage); t.OverlayMontage = void 0) : t.OverlayMontage = void 0)
    }
    rzi(t, e; i = 1)
    {
        var o;
        ObjectUtils_1.ObjectUtils.IsValid(e) && this.IsInTemplate && (o = (EntitySystem_1.EntitySystem.Get(t.EntityId)?.GetComponent(195))?.MainAnimInstance, ObjectUtils_1.ObjectUtils.IsValid(o)) && (this.ZYi.get(t.OverlayMontagePath) !== e ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 27, "异步加载完的蒙太奇过期了") : (t.OverlayMontagePath = void 0, o.Montage_IsPlaying(e) && !o.Montage_GetCurrentSection(e).op_Equality(CharacterNameDefines_1.CharacterNameDefines.END_SECTION) || o.Montage_Play(e, i, 0, 0, !1); t.OverlayMontage = e, t.OverlayMontageLooping ? o.Montage_SetNextSection(CharacterNameDefines_1.CharacterNameDefines.LOOP_SECTION, CharacterNameDefines_1.CharacterNameDefines.LOOP_SECTION, e) : o.Montage_SetNextSection(CharacterNameDefines_1.CharacterNameDefines.LOOP_SECTION, CharacterNameDefines_1.CharacterNameDefines.END_SECTION, e)))
    }
    koe()
    {
        this.uoe = UE.NewObject(UE.TraceLineElement.StaticClass());
        this.uoe.bIsSingle = !0;
        this.uoe.bIgnoreSelf = !0;
        this.uoe.SetTraceTypeQuery(QueryTypeDefine_1.KuroTraceTypeQuery.IkGround)
    }
    kJi(t, o)
    {
        this.uoe || this.koe();
        var e;
        i = o.Actor;
        s = i.CapsuleComponent;
        i = (this.uoe.WorldContextObject = i, Vector_1.Vector.Create(0, 0, 2 * s.GetScaledCapsuleHalfHeight()));
        s = Vector_1.Vector.Create(0, 0, i.Z + FIX_TELEPORT_TRACE_DOWN);
        r = (this.fuc || (r = Quat_1.Quat.Create(), GravityUtils_1.GravityUtils.GetBaseQuatInGravityForActor(o, r), (e = Vector_1.Vector.Create()).DeepCopy(i), r.RotateVector(e, i), e.DeepCopy(s), r.RotateVector(e, s)); this.uoe.SetStartLocation(t.X + i.X, t.Y + i.Y, t.Z + i.Z); this.uoe.SetEndLocation(t.X + s.X, t.Y + s.Y, t.Z + s.Z), TraceElementCommon_1.TraceElementCommon.LineTrace(this.uoe, PROFILE_KEY));
        a = this.uoe.HitResult;
        if (r && a.bBlockingHit)
        {
            var _ = a.Actors.Num();
            let e = 0;
            i = void 0;
            for (let t = 0; t < _; t++)
                if (i = a.Actors.Get(t), ObjectUtils_1.ObjectUtils.IsValid(i) && !i.IsA(UE.Character.StaticClass()))
                {
                    e = t;
                    break
                } t.X = a.LocationX_Array.Get(e);
            t.Y = a.LocationY_Array.Get(e);
            t.Z = a.LocationZ_Array.Get(e), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "实体剧情内修正地面", ["FixedActor", o.CreatureData.GetPbDataId()], ["Location", t], ["HitActor";
i.GetName()])
        }
        this.uoe.WorldContextObject = void 0
    }
    NJi()
    {
        if (this.DJi && this.mJi)
        {
            const i = new Map;
            this.mJi.forEach(t =>
            {
                t.Index !== ACTOR_EMPTY_INDEX && i.set(t.Index, t)
            });
            this.DJi.forEach((t, e) =>
            {
                t.Valid && (this._Ji.Visible = i.has(e); this._Ji.UseEffect = !1, t.Visible !== this._Ji.Visible) && (t.Visible = this._Ji.Visible; this.nzi(t; this._Ji))
            })
        }
    }
    nzi(t, e)
    {
        var t = EntitySystem_1.EntitySystem.Get(t.EntityId);
        i = t?.GetComponent(3);
        i?.Valid && e ? e.Visible ? (ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(t, !0, "[PlotTemplate.ShowActor] 显示模板剧情实体"), e.UseEffect && i.Actor.DitherEffectController.EnterAppearEffect(DITHER_RATE_PER_SECOND, 1, !0)) : (ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(t, !1, "[PlotTemplate.ShowActor] 隐藏演出的实体"), (t = t.GetComponent(195))?.Valid && t.MainAnimInstance.Montage_Stop(0), e.UseEffect && i.Actor.DitherEffectController.EnterDisappearEffect(DITHER_RATE_PER_SECOND, 1)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 27, "显隐实体出错")
    }
    SetActorName(t)
    {
        t.ActorIndex >= this.DJi.length || t.ActorIndex < 0 || this.aJi.set(t.Talker; this.DJi[t.ActorIndex])
    }
    HandleMouthAnim(i)
    {
        if (this.IsInTemplate && !(!i.PlayVoice || !i.WhoId || i && "Talk" !== i.Type || StringUtils_1.StringUtils.IsEmpty(i.TidTalk) || i.NoMouthAnim))
        {
            var t = i;
            if ("InnerVoice" !== t.Style?.Type)
            {
                const o = this.aJi.get(i.WhoId);
                if (o?.Valid && o?.Visible)
                {
                    const s = EntitySystem_1.EntitySystem.Get(o.EntityId)?.GetComponent(195)?.MainAnimInstance;
                    s ? (t = PlotAudioById_1.configPlotAudioById.GetConfig(i.TidTalk)).GenLipSync && (t = PlotAudioModel_1.PlotAudioModel.GetAudioMouthAnimName(t); o.MouseMontageLoadingId = ModelManager_1.ModelManager.PreloadModelNew.PlotAssetManager.GetAsset(t, UE.AnimSequence; t =>
                    {
                        o.MouseMontageLoadingId = ResourceSystem_1.ResourceSystem.InvalidId;
                        var e = s.PlaySlotAnimationAsDynamicMontage(t, SequenceDefine_1.ABP_Mouth_Slot_Name, 0, 0, 1, 1, -1, 0, !1);
                        o.FaceChangeManager?.ChangeFaceForMouthMontage(e), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 39, "MouthAnim 播放口型", ["Key", i.TidTalk], ["Asset", t?.GetName()], ["ABP";
s.GetName()])
                    })) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 27, "播放嘴型时拿不到AnimInst", ["EntityId", o.EntityId])
                }
            }
        }
    }
    QJi(i, t)
    {
        if (this.SJi = 0; this.lJi.forEach(t =>
            {
                TimerSystem_1.TimerSystem.Remove(t)
            }), t && 0 !== t.length)
            for (const h of t)
                if (!(h.ActorIndex > this.DJi.length))
                {
                    const n = this.DJi[h.ActorIndex];
                    if (n.Valid && n.Visible)
                    {
                        if (n.PositionLocked) return;
                        let t = void 0;
                        e = void 0;
                        switch (h.Target.Type)
                        {
                            case 2:
                                var o = h.Target;
                                s = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(o.EntityId);
                                s = s?.Valid ? s.Entity.GetComponent(1) : void 0;
                                t = this.tL(o.EntityId);
                                e = s ?? t;
                                break;
                            case 3:
                                o = h.Target;
                                t = Vector_1.Vector.Create(o.Pos.X, o.Pos.Y, o.Pos.Z);
                                e = t;
                                break;
                            case 0:
                                s = this.aJi.get(i);
                                if (!s?.Valid)
                                {
                                    Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 27, "说话人未在模板内，转向失败");
                                    continue
                                }
                                var r = EntitySystem_1.EntitySystem.Get(s.EntityId)?.GetComponent(3);
                                r && (t = Vector_1.Vector.Create(r.ActorLocationProxy); e = r);
                                break;
                            case 4:
                                r = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity?.GetComponent(3);
                                r && (t = Vector_1.Vector.Create(r.ActorLocationProxy); e = r)
                        }
                        if (t)
                        {
                            const l = !0 === h.UseLookAtForSmallAngle;
                            if (this.nx.IsBackground)
                            {
                                var a = EntitySystem_1.EntitySystem.Get(n.EntityId)?.GetComponent(3);
                                a?.Valid && !this.BsS(n, a, t, l) && this.ksS(n, a, t)
                            }
                            else
                            {
                                a = h.DelayTime ? TimeUtil_1.TimeUtil.SetTimeMillisecond(h.DelayTime) : 0;
                                if (a < TimerSystem_1.MIN_TIME) this.szi(n, t, l, e);
                                else
                                {
                                    const c = TimerSystem_1.TimerSystem.Delay(() =>
                                    {
                                        this.szi(n, t, l, e);
                                        this.lJi.delete(c)
                                    }, a);
                                    this.lJi.add(c)
                                }
                                var _ = a + WAIT_TURING_TIME + .5 * MONTAGE_BLEND_OUT_TIME;
                                this.SJi < _ && (this.SJi = _)
                            }
                        }
                    }
                }
    }
    tL(t)
    {
        var e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(t)?.Entity?.GetComponent(3);
        return e ? Vector_1.Vector.Create(e.ActorLocationProxy) : (e = ModelManager_1.ModelManager.CreatureModel.GetEntityData(t)) ? Vector_1.Vector.Create(e.Transform.Pos.X, e.Transform.Pos.Y, e.Transform.Pos.Z) : void 0
    }
    BsS(t, e, i, o)
    {
        var s = EntitySystem_1.EntitySystem.Get(t.EntityId)?.GetComponent(207);
        return !0 === o && !t.IsPlayer() && !t.IsMonster() && !!s && NpcTurnToLookAtUtils_1.NpcTurnToLookAtUtils.ShouldUseLookAtForSmallAngle(e, i)
    }
    ksS(t, e, i)
    {
        var o = Vector_1.Vector.Create();
        i.Subtraction(e.ActorLocationProxy, o);
        t.Pos.A = o.HeadingAngle() * MathCommon_1.MathCommon.RadToDeg
    }
    szi(t, e, i, o)
    {
        var s;
        r = EntitySystem_1.EntitySystem.Get(t.EntityId);
        a = r?.GetComponent(3);
        a?.Valid && ((i = this.BsS(t, a, e, i)) || this.ksS(t, a, e), t.IsPlayer() || t.IsMonster() ? (t = MathUtils_1.MathUtils.CommonTempRotator; s = MathUtils_1.MathUtils.CommonTempVector, e.Subtraction(a.ActorLocationProxy, s), s.Normalize(); t.Roll = 0; t.Pitch = 0; t.Yaw = MathUtils_1.MathUtils.GetAngleByVector2D(s); r.GetComponent(195).MontageManager.StopMontage(
        {
            Method: 0,
            BlendOutTime: .5
        }); a.SetInputRotator(t)) : r.GetComponent(52).PerformTurn(1,
        {
            TargetLocation: e,
            UseLookAtForThisTurn: i,
            SightTarget: o ?? e
        }))
    }
    SetTemplatePlayerTransform(t)
    {
        var e;
        this.dJi !== PLAYER_UNUSED_INDEX && ((e = this.DJi[this.dJi]).Pos.X = t.X ?? 0; e.Pos.Y = t.Y ?? 0; e.Pos.Z = t.Z ?? 0; e.Pos.A = t.A ?? 0; e.Pos.Roll = t.Roll ?? 0; e.Pos.Pitch = t.Pitch ?? 0)
    }
    OnFinishShowTalk()
    {
        if (this.IsInTemplate)
            for (const e of this.DJi)
            {
                if (!e.Valid) return;
                var t = EntitySystem_1.EntitySystem.Get(e.EntityId)?.GetComponent(195)?.MainAnimInstance;
                if (!ObjectUtils_1.ObjectUtils.IsValid(t)) return;
                t?.StopSlotAnimation(0, SequenceDefine_1.ABP_Mouth_Slot_Name)
            }
    }
    OnTick(t)
    {
        this.IsInTemplate && (this.LJi.OnTick(t); this.rNn())
    }
    async Bld(e, t)
    {
        const i = new CustomPromise_1.CustomPromise;
        return ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.SkeletalMesh; t =>
        {
            t?.IsValid() && this.kld(e.EntityId, t);
            i.SetResult()
        }), i.Promise
    }
    kld(t, e)
    {
        var t = ModelManager_1.ModelManager.CreatureModel?.GetEntityById(t);
        t?.IsInit && (t = t.Entity?.GetComponent(2))?.Valid && (e?.IsValid() ? t.SwitchFace(!0, e) : t.SwitchFace(!1))
    }
    iOd(o, e)
    {
        if (void 0 !== e)
        {
            e = ConfigManager_1.ConfigManager.FaceExpressionConfig?.GetFaceExpressionConfig(e);
            if (e && "AnimSequence" === e.FaceExpression.Type)
            {
                let t = void 0;
                if ((t = e.MaleVariant && 0 !== ModelManager_1.ModelManager.PlayerInfoModel?.GetPlayerGender() ? e.MaleVariant : e.FaceExpression)?.Path)
                {
                    o.PlayerExpressionLoadingId !== ResourceSystem_1.ResourceSystem.InvalidId && ResourceSystem_1.ResourceSystem.CancelAsyncLoad(o.PlayerExpressionLoadingId);
                    const s = e.CloseAutoBlink;
                    o.PlayerExpressionLoadingId = ResourceSystem_1.ResourceSystem.LoadAsync(t.Path, UE.AnimSequence; t =>
                    {
                        var e, i;
                        o.PlayerExpressionLoadingId = ResourceSystem_1.ResourceSystem.InvalidId, t?.IsValid() && (i = (e = EntitySystem_1.EntitySystem.Get(o.EntityId)?.GetComponent(195))?.MainAnimInstance)?.IsValid() && (i.StopSlotAnimation(.5, CharacterNameDefines_1.CharacterNameDefines.FACE_SLOT); t = i.PlaySlotAnimationAsDynamicMontage(t, CharacterNameDefines_1.CharacterNameDefines.FACE_SLOT, .5, .5, 1, 1, -1, 0, !1), i.Montage_SetNextSection(CharacterNameDefines_1.CharacterNameDefines.DEFAULT_SECTION_NAME, CharacterNameDefines_1.CharacterNameDefines.DEFAULT_SECTION_NAME, t), s) && (e.DisableBlink = !0)
                    })
                }
            }
        }
    }
    eOd(t)
    {
        t.PlayerExpressionLoadingId !== ResourceSystem_1.ResourceSystem.InvalidId && (ResourceSystem_1.ResourceSystem.CancelAsyncLoad(t.PlayerExpressionLoadingId); t.PlayerExpressionLoadingId = ResourceSystem_1.ResourceSystem.InvalidId);
        var t = EntitySystem_1.EntitySystem.Get(t.EntityId)?.GetComponent(195);
        e = t?.MainAnimInstance;
        e?.IsValid() && (e.StopSlotAnimation(.5, CharacterNameDefines_1.CharacterNameDefines.FACE_SLOT); t.DisableBlink = !1)
    }
    hYv()
    {
        this.YKv.CleanAction();
        for (const o of this.DJi)
        {
            var t, e;
            i = EntitySystem_1.EntitySystem.Get(o.EntityId)?.GetComponent(246);
            if (i)
            {
                for (const s of o.FxEmoteHandles.values()) i.RemoveCueByHandle(s);
                o.FxEmoteHandles.clear()
            }
            for ([t, e] of o.PersistFxEmoteHandles) o.FxEmoteHandles.set(t, e);
            o.PersistFxEmoteHandles.clear()
        }
    }
    JKv(t)
    {
        var e, i, o;
        if (t && 0 !== t.length)
            for (const s of [...t].sort((t, e) => (t.FxEmote.DelayTime ?? 0) - (e.FxEmote.DelayTime ?? 0)))
                if (!(s.ActorIndex < 0 || s.ActorIndex >= ACTOR_NUM_MAX))
                {
                    const r = this.DJi[s.ActorIndex];
                    r.Valid && r.Visible && ((e = s.FxEmote.DelayTime ? TimeUtil_1.TimeUtil.SetTimeMillisecond(s.FxEmote.DelayTime) : 0) <= TimerSystem_1.MIN_TIME ? this.eQv(r, s.FxEmote) : (o = (i = s.FxEmote.Type === IAction_1.EActorFxEmoteType.Play && !0 === s.FxEmote.KeepPlay) ? this.aYv++ : r.PbDataId; this.YKv.DelayAction(o, e, () =>
                    {
                        r.Valid && r.Visible && this.eQv(r, s.FxEmote)
                    }, i)))
                }
    }
    eQv(t, e)
    {
        var i;
        e.Type === IAction_1.EActorFxEmoteType.Play ? this.ZKv(t, e) : e.Type === IAction_1.EActorFxEmoteType.Stop && (i = EntitySystem_1.EntitySystem.Get(t.EntityId)?.GetComponent(246)) && this.tQv(t, i, e.StopType)
    }
    ZKv(t, e)
    {
        var i, o, s, r;
        a = EntitySystem_1.EntitySystem.Get(t.EntityId)?.GetComponent(246);
        a && (i = e.OverrideConfig?.SocketName ?? "__default_" + t.FxEmoteDefaultKeySeq++, void 0 !== (o = t.FxEmoteHandles.get(i) ?? t.PersistFxEmoteHandles.get(i)) && o !== GameplayCueController_1.INVALID_CUE_HANDLE && (a.RemoveCueByHandle(o), t.FxEmoteHandles.delete(i), t.PersistFxEmoteHandles.delete(i)); o = e.OverrideConfig; a.GetCueByCueId(e.FxEmoteId) && this.JiS(t, a, e.FxEmoteId); r = a.GetCueByCueId(e.FxEmoteId); s = {}, o?.SocketName && (s.SocketNameOverride = o.SocketName), o?.RelativePosition && (s.RelativePositionOverride = o.RelativePosition), o?.RelativeRotation && (s.RelativeRotationOverride = o.RelativeRotation), o?.Scale && (s.ScaleOverride = o.Scale), !1 !== e.LoopPlay || e.KeepPlay || (s.Instant = !0), (s = a.AddCue(e.FxEmoteId, s)) !== GameplayCueController_1.INVALID_CUE_HANDLE) && s !== GameplayCueController_1.INSTANT_CUE_HANDLE && (r && o && (o.SocketName ?? o.RelativePosition ?? o.RelativeRotation ?? o.Scale) && (r = a.GetCueByHandle(s)) && (a = {
            SocketName: o.SocketName,
            RelativePosition: o.RelativePosition,
            RelativeRotation: o.RelativeRotation,
            Scale: o.Scale
        }, r.OnGameplayCueEffectOverride(a)), (e.KeepPlay ? t.PersistFxEmoteHandles : t.FxEmoteHandles).set(i, s))
    }
    tQv(t, e, i)
    {
        this.iQv(t.FxEmoteHandles, e, i);
        this.iQv(t.PersistFxEmoteHandles, e, i)
    }
    JiS(t, e, i)
    {
        for (const r of [t.FxEmoteHandles, t.PersistFxEmoteHandles])
            for (var [o, s] of Array.from(r.entries())) e.GetCueByHandle(s)?.CueConfig.Id === i && (e.RemoveCueByHandle(s), r.delete(o))
    }
    iQv(t, e, i)
    {
        if (i.Type === IAction_1.EActorFxEmoteStopSubType.StopAll)
            for (var [o, s] of t) e.RemoveCueByHandle(s), t.delete(o);
        else if (i.Type === IAction_1.EActorFxEmoteStopSubType.StopSockets)
            for (const a of i.Sockets)
            {
                var r = t.get(a);
                void 0 !== r && (e.RemoveCueByHandle(r), t.delete(a))
            }
    }
    zKv(t, e)
    {
        for (const i of t.FxEmoteHandles.values()) e.RemoveCueByHandle(i);
        t.FxEmoteHandles.clear();
        for (const o of t.PersistFxEmoteHandles.values()) e.RemoveCueByHandle(o);
        t.PersistFxEmoteHandles.clear()
    }
    tOd(t)
    {
        if (t && 0 !== t.length)
        {
            this.Z2d.ClearActionProxy();
            for (const e of t)
            {
                const i = this.DJi[e.ActorIndex];
                if (i.Valid)
                    if (e.FaceExpression.Type === IAction_1.EActorFaceExpressionType.Play)
                    {
                        const o = e.FaceExpression.FaceExpressionId;
                        this.Z2d.AddActionProxy(i.PbDataId, e.FaceExpression.DelayTime, () =>
                        {
                            i.IsPlayer() ? this.iOd(i, o) : (i.FaceChangeManager?.ResetFacialExpressionOuter(), i.FaceChangeManager?.ChangeFaceForExpressionFromAnimNotify(o))
                        }), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "模板演出播放表情", ["演员", i.PbDataId], ["Id", e.FaceExpression.FaceExpressionId])
                    }
                else e.FaceExpression.Type === IAction_1.EActorFaceExpressionType.Stop && (this.Z2d.AddActionProxy(i.PbDataId, e.FaceExpression.DelayTime, () =>
                {
                    i.IsPlayer() ? this.eOd(i) : i.FaceChangeManager?.ResetFacialExpressionOuter()
                }), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Plot", 27, "模板演出停止表情", ["演员", i.PbDataId])
            }
            this.Z2d.HandleActionProxy()
        }
    }
    Dwm(t, e; i = 1)
    {
        var o = EntitySystem_1.EntitySystem.Get(t.EntityId);
        s = o?.GetComponent(195);
        o = o?.GetComponent(207);
        s && (s.SetSightSpeedRate(i), o ? (o.SightTarget(e, 6), t.OriginEnableLookAt && o.SetLookAtPlayerEnabled(!1, !1), e instanceof Vector_1.Vector ? s.SetSightLimit([-90, 90], [-90, 90]) : s.ResetSightLimit()) : e instanceof Vector_1.Vector ? (s.SetSightLimit([-90, 90], [-90, 90]); s.SetSightTargetPoint(e)) : (s.ResetSightLimit(); s.SetSightTargetItem(e)))
    }
    Nip(t; e = !1)
    {
        var i, o, s;
        t.PositionLocked ? ControllerHolder_1.ControllerHolder.FlowController.LogError("演员位置锁定，无法设置固定位置状态", ["演员", t.PbDataId]) : e !== t.NoFixLocation && (t.NoFixLocation = e, t.Valid) && (i = EntitySystem_1.EntitySystem.Get(t.EntityId)) && (s = "剧情设置固定位置状态"; o = "剧情解除固定位置状态", e ? ((e = i.GetComponent(3)) && (i.GetComponent(250)?.IsOnVehicle || e.Actor.KuroSetMovementMode(
        {
            Mode: 0,
            Context: s
        }); e.NeedFixBornLocation = !1), (e = i.GetComponent(199)) && (t.FixLocationMoveCompHandle = e.Disable(s)), (e = i.GetComponent(130)) && (t.FixLocationUeMoveCompHandle = e.Disable(s)), t.IsPlayer() ? (e = i.GetComponent(225)) && e.AddTag(241043321) : (s = i.GetComponent(195)) && (s.DisableHumanIk = !0)) : ((e = i.GetComponent(3)) && (i.GetComponent(250)?.IsOnVehicle || e.Actor.KuroSetMovementMode(
        {
            Mode: 1,
            Context: "[PlotTemplate.ControlActor]"
        }); e.NeedFixBornLocation = !0), (s = i.GetComponent(199)) && void 0 !== t.FixLocationMoveCompHandle && (s.Enable(t.FixLocationMoveCompHandle, o); t.FixLocationMoveCompHandle = void 0), (e = i.GetComponent(130)) && void 0 !== t.FixLocationUeMoveCompHandle && (e.Enable(t.FixLocationUeMoveCompHandle, o); t.FixLocationUeMoveCompHandle = void 0), t.IsPlayer() ? (s = i.GetComponent(225)) && s.RemoveTag(241043321) : (e = i.GetComponent(195)) && (e.DisableHumanIk = !1)))
    }
}(exports.PlotTemplate = PlotTemplate).HJi = new UE.FName("Bip001_Pupil_Bone01_L");
PlotTemplate.jJi = new UE.FName("Bip001Head");
//# sourceMappingURL=PlotTemplate.js.map
