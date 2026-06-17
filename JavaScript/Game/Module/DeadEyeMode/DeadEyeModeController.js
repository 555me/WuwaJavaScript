"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DeadEyeModeController = void 0;
const UE = require("ue"),
    AudioFilterController_1 = require("../../../Core/Audio/AudioFilterController"),
    CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../Core/Common/Log"),
    MotorEffectById_1 = require("../../../Core/Define/ConfigQuery/MotorEffectById"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    Net_1 = require("../../../Core/Net/Net"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils"),
    MathCommon_1 = require("../../../Core/Utils/Math/MathCommon"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../Common/TimeUtil"),
    EffectSystem_1 = require("../../Effect/EffectSystem"),
    Global_1 = require("../../Global"),
    GlobalData_1 = require("../../GlobalData"),
    LevelGeneralNetworks_1 = require("../../LevelGamePlay/LevelGeneralNetworks"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    FollowShooterDrone_1 = require("../../NewWorld/Character/Common/Component/Abilities/Follow/FollowShooterDrone"),
    FollowUtils_1 = require("../../NewWorld/Character/Common/Component/Abilities/Follow/FollowUtils"),
    UiLayerType_1 = require("../../Ui/Define/UiLayerType"),
    InputManager_1 = require("../../Ui/Input/InputManager"),
    UiLayer_1 = require("../../Ui/UiLayer"),
    UiManager_1 = require("../../Ui/UiManager"),
    DEAD_EYE_MODE_STRING = "DeadEyeMode",
    AUDIO_FILTER_STATE_NAME = "ui_only_ui";
class DeadEyeModeController extends ControllerBase_1.ControllerBase {
    static Init() {
        var e = super.Init();
        return this.sCe(), e
    }
    static Clear() {
        return this.aCe(), DeadEyeModeController.m$p(), super.Clear()
    }
    static OnLeaveLevel() {
        return TimerSystem_1.GameplayTimerSystem.Has(DeadEyeModeController.vwm) && TimerSystem_1
            .GameplayTimerSystem.Remove(DeadEyeModeController.vwm), !0
    }
    static m$p() {
        0 !== DeadEyeModeController.g$p && (AudioFilterController_1.AudioFilterController.RemoveUiFilterState(
            DeadEyeModeController.g$p, DEAD_EYE_MODE_STRING), DeadEyeModeController.g$p = 0)
    }
    static f$p() {
        DeadEyeModeController.m$p(), DeadEyeModeController.g$p = AudioFilterController_1.AudioFilterController
            .PushUiFilterState(AUDIO_FILTER_STATE_NAME, DEAD_EYE_MODE_STRING)
    }
    static sCe() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDeadEyeModeStageChange, DeadEyeModeController
            .Mcm)
    }
    static aCe() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDeadEyeModeStageChange,
            DeadEyeModeController.Mcm)
    }
    static async EnterDeadEyeJumpPlatform(o, r) {
        var t = UiManager_1.UiManager.GetViewByName("DeadEyeJumpRampView");
        if (!t) {
            var t = ModelManager_1.ModelManager.CreatureModel.GetEntity(r),
                t = ModelManager_1.ModelManager.CreatureModel.GetPbDataIdByEntity(t),
                t = (t && ControllerHolder_1.ControllerHolder.LevelPlayController.LogReportMotorcycleLevelPlay(
                    t, 5, !0), ModelManager_1.ModelManager.DeadEyeModeModel),
                a = (!t.HighlightDataLockedAsset && o.EffectConfig?.TargetLockedMaterialDa && (t
                        .HighlightDataLockedAsset = await this.tTf(o.EffectConfig?.TargetLockedMaterialDa)), !t
                    .HighlightDataNotLockAsset && o.EffectConfig?.TargetIdleMaterialDa && (t
                        .HighlightDataNotLockAsset = await this.tTf(o.EffectConfig?.TargetIdleMaterialDa)),
                    await DeadEyeModeController.cnf(10001017)),
                a = (this.mnf = new CustomPromise_1.CustomPromise, EventSystem_1.EventSystem.OnceWithCondition(
                        EventDefine_1.EEventName.OnDeadEyeModeTrigger, DeadEyeModeController.fnf, a), await this
                    .mnf.Promise, 201122),
                a = (0 === ModelManager_1.ModelManager.AchievementModel.GetAchievementData(a)
                    ?.GetFinishState() && ControllerHolder_1.ControllerHolder.AchievementController
                    .RequestAchievementFinish(a), o.DefaultLookAt?.TransitionTime ?? .4),
                l = o.TimeScaleTransitionTime ?? .4;
            let e = o.EnergyConfig?.MaxEnergy ?? 0;
            ModelManager_1.ModelManager.MotorcycleDevelopModel.IsLinkTimeNodeActivated() && (i =
                    MotorEffectById_1.configMotorEffectById.GetConfig(100010)) && (e += Number(i.Param1)), t
                .StartDeadEyeMode(0, o.EnergyConfig, e, l, r, o.TimeScale ?? .02, o.DefaultLookAt?.SubLensTag, o
                    .EffectConfig, o.FinishSendSelfEvent), DeadEyeModeController.f$p();
            var i = ModelManager_1.ModelManager.CreatureModel.GetAllEntities();
            if (i)
                for (const n of i) this.Tcm(n, o.FocusRadius, o.FocusOnTags);
            t.GetFocusEntities()
                .length && (t.EnterNextStage(), t.FilterEffectPath && (DeadEyeModeController.Lod =
                        ControllerHolder_1.ControllerHolder.DeadEyeModeController.PlayFilterEffect(t
                            .FilterEffectPath)), UiManager_1.UiManager.OpenViewAsync("DeadEyeJumpRampView")
                    .then(() => {
                        ModelManager_1.ModelManager.DeadEyeModeModel.EnterNextStage()
                    }), EffectSystem_1.EffectSystem.SetAdditionTimeScaleEnable(17, !0), DeadEyeModeController
                    .YCC(!1), DeadEyeModeController.vwm = TimerSystem_1.GameplayTimerSystem.Forever(
                        DeadEyeModeController.ywm, TimerSystem_1.MIN_TIME), r = Vector_1.Vector.Create(), i = o
                    .DefaultLookAt?.LookAtPointId, DeadEyeModeController.dA1(i, r) && DeadEyeModeController.gnf(
                        r, a, t.SubCameraTag), TimerSystem_1.GameplayTimerSystem.Delay(() => {
                        TimerSystem_1.GameplayTimerSystem.Has(DeadEyeModeController.vwm) && TimerSystem_1
                            .GameplayTimerSystem.Remove(DeadEyeModeController.vwm)
                    }, l * TimeUtil_1.TimeUtil.InverseMillisecond))
        }
    }
    static async EnterDeadEyeModeWithoutEntity(e) {
        var o = e.DefaultLookAt?.TransitionTime ?? .4,
            r = e.TimeScaleTransitionTime ?? .4,
            t = ModelManager_1.ModelManager.DeadEyeModeModel;
        t.HideFollowShooterWhenFinish = !1;
        let a = e.EnergyConfig?.MaxEnergy ?? 0;
        ModelManager_1.ModelManager.MotorcycleDevelopModel.IsLinkTimeNodeActivated() && (i = MotorEffectById_1
                .configMotorEffectById.GetConfig(100010)) && (a += Number(i.Param1)), t.StartDeadEyeMode(1, e
                .EnergyConfig, a, r, -1, e.TimeScale ?? .02, e.DefaultLookAt?.SubLensTag ?? 0), t
            .EnterNextStage();
        for (const _ of e.FocusPositions) {
            var l = Vector_1.Vector.Create(_.X ?? 0, _.Y ?? 0, _.Z ?? 0);
            ModelManager_1.ModelManager.DeadEyeModeModel.AddTargetLocation(l)
        }
        EffectSystem_1.EffectSystem.SetAdditionTimeScaleEnable(17, !0), DeadEyeModeController.YCC(!1),
            ModelManager_1.ModelManager.CharacterModel.AddExtraEntityToEnterSelfCenteredState(this.XFf()),
            DeadEyeModeController.vwm = TimerSystem_1.GameplayTimerSystem.Forever(DeadEyeModeController.ywm,
                TimerSystem_1.MIN_TIME);
        var i = e.DefaultLookAt?.LookAtPosition;
        i && (i = Vector_1.Vector.Create(i?.X ?? 0, i?.Y ?? 0, i?.Z ?? 0), DeadEyeModeController.gnf(i, o, t
            .SubCameraTag));
        const n = new CustomPromise_1.CustomPromise;
        TimerSystem_1.GameplayTimerSystem.Delay(() => {
                n.SetResult()
            }, r * TimeUtil_1.TimeUtil.InverseMillisecond), await n.Promise, TimerSystem_1.GameplayTimerSystem
            .Has(DeadEyeModeController.vwm) && TimerSystem_1.GameplayTimerSystem.Remove(DeadEyeModeController
                .vwm), e.FollowShooterConfig && (ModelManager_1.ModelManager.DeadEyeModeModel
                .DeadEyeFollowShooterConfig = await this.tPm(e.FollowShooterConfig.DeadeyeShooterDa)),
            await UiManager_1.UiManager.OpenViewAsync("DeadEyeFloaterShooterView"), ModelManager_1.ModelManager
            .DeadEyeModeModel.EnterNextStage()
    }
    static EnableSingleEntityHighlight(e, o) {
        var r = ModelManager_1.ModelManager.DeadEyeModeModel;
        let t = void 0,
            a = !1;
        switch (o) {
            case 2:
                t = r.HighlightDataLockedAsset;
                break;
            case 1:
                t = r.HighlightDataNotLockAsset, a = !0
        }
        o = e.Entity?.GetComponent(1);
        if (o && o.Owner?.IsValid()) {
            var l = UE.LGUIBPLibrary.GetComponentsInChildren(o.Owner, UE.StaticMeshComponent.StaticClass(), !1),
                i = t?.ReplaceMaterial;
            for (let e = 0; e < l.Num(); e++) {
                var n = l.Get(e);
                if (n && n.IsValid()) {
                    var _ = n.GetNumMaterials();
                    if (i) {
                        let o = void 0;
                        a && (o = new Map, r.RevertMaterialComponentsMaps.set(n, o));
                        var d = n.GetMaterials();
                        for (let e = 0; e < _; e++) o?.set(e, d.Get(e)), n.SetMaterial(e, i)
                    } else {
                        var s = r.RevertMaterialComponentsMaps?.get(n);
                        for (let e = 0; e < _; e++) n.SetMaterial(e, s?.get(e))
                    }
                }
            }
            var M = UE.LGUIBPLibrary.GetComponentsInChildren(o.Owner, UE.SkeletalMeshComponent.StaticClass(), !
                0);
            if (M.Num())
                if (t) {
                    if (r.CharRenderingComponents.size) {
                        for (var [y, E] of r.CharRenderingComponents) y.RemoveMaterialControllerData(E);
                        r.CharRenderingComponents.clear()
                    }
                    for (let e = 0; e < M.Num(); e++) {
                        var C = M.Get(e),
                            m = C?.GetOwner();
                        if (m && m.IsValid()) {
                            let e = m.GetComponentByClass(UE.CharRenderingComponent_C.StaticClass());
                            (e = e || m.AddComponentByClass(UE.CharRenderingComponent_C.StaticClass(), !1,
                                MathUtils_1.MathUtils.DefaultTransform, !1))
                            .Init(2), e.AddComponentByCase(0, C);
                            m = e.AddMaterialControllerData(t);
                            r.CharRenderingComponents.set(e, m)
                        }
                    }
                } else if (r.CharRenderingComponents.size) {
                for (var [D, c] of r.CharRenderingComponents) D.RemoveMaterialControllerData(c);
                r.CharRenderingComponents.clear()
            }
        }
    }
    static async ZLm() {
        var e, o = ModelManager_1.ModelManager.DeadEyeModeModel,
            r = o.SubCameraTag,
            t = (r && DeadEyeModeController.Ecm(r, !1), []),
            r = o.GetLockedEntities();
        if (0 < r.length)
            for (const i of r) i.Valid && i.Entity?.IsInit && (e = i.Entity.GetComponent(1)) && t.push(e
                .ActorLocationProxy);
        var a = o.GetTargetLocations();
        if (0 < a.length && t.push(...a), 0 !== o.Type && await DeadEyeModeController.ePm(t), 0 < r.length) {
            var l = [];
            for (const n of r) l.push(n.CreatureDataId);
            DeadEyeModeController.fPm(l)
        }
    }
    static async tPm(e) {
        const o = new CustomPromise_1.CustomPromise;
        if (ResourceSystem_1.ResourceSystem.LoadTypeAsync("BP_FollowShooterDeadEyeConfig_C", () => {
                o.SetResult()
            }), await o.Promise, ResourceSystem_1.ResourceSystem.GetLoadedType(
                "BP_FollowShooterDeadEyeConfig_C")) {
            const r = new CustomPromise_1.CustomPromise;
            return ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.BP_FollowShooterDeadEyeConfig_C, (e, o) => {
                r.SetResult(e)
            }), await r.Promise
        }
    }
    static async tTf(e) {
        const o = new CustomPromise_1.CustomPromise;
        if (ResourceSystem_1.ResourceSystem.LoadTypeAsync("PD_CharacterControllerData_C", () => {
                o.SetResult()
            }), await o.Promise, ResourceSystem_1.ResourceSystem.GetLoadedType(
            "PD_CharacterControllerData_C")) {
            const r = new CustomPromise_1.CustomPromise;
            return ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.PD_CharacterControllerData_C, (e, o) => {
                r.SetResult(e)
            }), await r.Promise
        }
    }
    static async cnf(e) {
        var o, r = Global_1.Global.BaseCharacter.CharacterActorComponent.Entity;
        return r ? (r = r.GetComponent(246)) && r.VehicleEntity ? (o = r.VehicleEntity.GetComponent(46)) ? (
            await o.BeginSkillAsync(e), r.VehicleEntity.Id) : (Log_1.Log.CheckError() && Log_1.Log.Error(
            "DeadEye", 18, "PlayMotorSkill.找不到vehicleSkillComponent"), 0) : (Log_1.Log.CheckError() && Log_1
            .Log.Error("DeadEye", 18, "PlayMotorSkill.找不到载具实体"), 0) : (Log_1.Log.CheckError() && Log_1.Log
            .Error("DeadEye", 18, "PlayMotorSkill.找不到玩家实体"), 0)
    }
    static gnf(e, o, r) {
        r && DeadEyeModeController.Ecm(r, !0), e && ControllerHolder_1.ControllerHolder.CameraController
            .MainModel.FightCamera.LogicComponent.PlayCameraRotatorWithCurveSustaining(e, o - .1, .1, !1)
    }
    static Ecm(e, o) {
        var r = (Global_1.Global.BaseCharacter?.GetEntityNoBlueprint())
            ?.GetComponent(221);
        r && (o ? r.AddTag(e) : r.RemoveTag(e))
    }
    static dA1(e, o) {
        if (e) {
            var r = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e);
            if (r?.Valid) {
                var t = r.Entity.GetComponent(1);
                if (t?.Valid) return o.DeepCopy(t.ActorLocationProxy), !0;
                t = r.Entity.GetComponent(0);
                if (t?.Valid) return o.DeepCopy(t.GetLocation()), !0
            } else {
                r = ModelManager_1.ModelManager.CreatureModel.GetEntityData(e);
                if (!r) return Log_1.Log.CheckError() && Log_1.Log.Error("DeadEye", 57, "[CameraLookAt]覆盖实体不存在",
                    ["pbDataId", e]), !1;
                t = r.Transform;
                if (t) return o.Set(t.Pos?.X ?? 0, t.Pos?.Y ?? 0, t.Pos?.Z ?? 0), !0
            }
            Log_1.Log.CheckError() && Log_1.Log.Error("DeadEye", 18,
                "[DeadEyeModeController.GetEntityPosition]覆盖实体无法获取有效位置", ["pbDataId", e])
        }
        return !1
    }
    static YCC(e) {
        var o = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity;
        o && (o = o.Entity?.GetComponent(246)) && o.VehicleEntity && (o = o.VehicleEntity.GetComponent(279)) &&
            (e ? o.Enable(DeadEyeModeController.zCC, DEAD_EYE_MODE_STRING) : DeadEyeModeController.zCC = o
                .Disable(DEAD_EYE_MODE_STRING))
    }
    static Tcm(e, o, r) {
        if (e?.Valid) {
            var t = e.Entity;
            if (t?.IsInit) {
                var a = t.GetComponent(212);
                if (a && !a.HasTag(-662723379)) {
                    t = t.GetComponent(1)
                        ?.ActorLocationProxy;
                    if (t) {
                        var l = ModelManager_1.ModelManager.CreatureModel.GetEntity(ModelManager_1.ModelManager
                            .DeadEyeModeModel.TriggerEntityCreatureDataId);
                        if (l && l.Entity && l.Entity.Valid) {
                            l = l.Entity.GetComponent(1)
                                ?.ActorLocationProxy;
                            if (l)
                                if (Vector_1.Vector.Dist(t, l) <= o)
                                    for (const n of r) {
                                        var i = GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagById(n);
                                        i && a.ContainsTag(i) && ModelManager_1.ModelManager.DeadEyeModeModel
                                            .AddFocusEntity(e)
                                    }
                        }
                    }
                }
            }
        }
    }
    static rTf(e) {
        for (const o of ModelManager_1.ModelManager.DeadEyeModeModel.GetFocusEntities()) DeadEyeModeController
            .EnableSingleEntityHighlight(o, e)
    }
    static XFf() {
        return FollowUtils_1.FollowUtils.GetPlayerFollowShooter(ModelManager_1.ModelManager.CreatureModel
            .GetPlayerId())
    }
    static async ePm(e) {
        var o, r = ModelManager_1.ModelManager.DeadEyeModeModel,
            t = this.XFf();
        t?.Valid && t.Entity?.Valid && (o = t.Entity.CheckGetComponent(239)) && o.FollowShooterConfig && (
            await FollowShooterDrone_1.FollowShooterDrone.AsyncStartShootAtTargets(t.Entity.Id, o
                .FollowShooterConfig, e, r.DeadEyeFollowShooterConfig, ModelManager_1.ModelManager
                .CharacterModel.InverseSelfCenteredTimeDilation), r.DeadEyeFollowShooterConfig = void 0)
    }
    static fPm(e) {
        e = Protocol_1.Aki.Protocol.eLm.create({
            r6n: ModelManager_1.ModelManager.CreatureModel.GetInstanceId(),
            PSs: e
        });
        Net_1.Net.Call(15696, e, e => {
            e.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder
                .ErrorCodeController.OpenErrorCodeTipView(e.G9n, 23910)
        })
    }
    static PlayFilterEffect(e, o) {
        e = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, Global_1.Global.BaseCharacter
            ?.D_GetTransform(), e, "[DeadEyeMode]", void 0, 3, void 0, o);
        return EffectSystem_1.EffectSystem.RegisterCustomCheckOwnerFunc(e, () => ModelManager_1.ModelManager
            .DeadEyeModeModel.IsInDeadEyeMode), e
    }
}
exports.DeadEyeModeController = DeadEyeModeController, (_a = DeadEyeModeController)
    .vwm = void 0, DeadEyeModeController.zCC = 0, DeadEyeModeController.mnf = void 0, DeadEyeModeController.Lod = 0,
    DeadEyeModeController.g$p = 0, DeadEyeModeController.fnf = () => {
        _a.mnf?.SetResult()
    }, DeadEyeModeController.Mcm = () => {
        const e = ModelManager_1.ModelManager.DeadEyeModeModel;
        var o = "DeadMode";
        switch (e.CurDeadEyeModeStage) {
            case 1:
                UiLayer_1.UiLayer.SetLayerActive(UiLayerType_1.ELayerType.Normal, !1), InputManager_1.InputManager
                    .RegisterLockShortcutKeyReason(o);
                break;
            case 2:
                UiLayer_1.UiLayer.SetLayerActive(UiLayerType_1.ELayerType.Normal, !0), InputManager_1.InputManager
                    .RemoveLockShortcutKeyReason(o), ModelManager_1.ModelManager.InputDistributeModel
                    .RefreshInputDistributeTag(), 0 === e.Type && DeadEyeModeController.rTf(1);
                break;
            case 3:
                ModelManager_1.ModelManager.InputDistributeModel.RefreshInputDistributeTag(), EffectSystem_1
                    .EffectSystem.IsValid(_a.Lod) && (EffectSystem_1.EffectSystem.StopEffectById(_a.Lod,
                        "[DeadEyeModeController.停止特效]", !1), _a.Lod = 0, Log_1.Log.CheckDebug()) && Log_1.Log.Debug(
                        "DeadEye", 18, "DeadEyeModeController.关闭ScreenEffect"), DeadEyeModeController.m$p(),
                    DeadEyeModeController.rTf(0), EffectSystem_1.EffectSystem.SetAdditionTimeScaleEnable(17, !1),
                    DeadEyeModeController.YCC(!0), ControllerHolder_1.ControllerHolder.CharacterController
                    .ExitSelfCenteredMode(2), ModelManager_1.ModelManager.CharacterModel
                    .ClearExtraEntitiesToEnterSelfCenteredState(), e.HideFollowShooterWhenFinish &&
                    DeadEyeModeController.cnf(100010102);
                break;
            case 4:
                _a.ZLm()
                    .then(() => {
                        e.FinishEvent && LevelGeneralNetworks_1.LevelGeneralNetworks.RequestEntitySendEvent(e
                                .TriggerEntityCreatureDataId, e.FinishEvent), e.EndDeadEyeMode(), EventSystem_1
                            .EventSystem.Emit(EventDefine_1.EEventName.OnDeadEyeModeFinish)
                    })
        }
        Log_1.Log.CheckInfo() && Log_1.Log.Info("DeadEye", 18, "死眼玩法：状态改变", ["curStage", e.CurDeadEyeModeStage])
    }, DeadEyeModeController.OnDeadEyeModeShowShooter = () => {
        DeadEyeModeController.cnf(100010101)
    }, DeadEyeModeController.ywm = e => {
        var o = ModelManager_1.ModelManager.DeadEyeModeModel,
            e = (o.LerpElapsedTime += e, MathCommon_1.MathCommon.Clamp(o.LerpElapsedTime / o.TimeScaleTransitionTime, 0,
                1)),
            o = MathCommon_1.MathCommon.Lerp(1, o.TimeScale, e),
            e = (ControllerHolder_1.ControllerHolder.CharacterController.EnterSelfCenteredMode(2, o), ModelManager_1
                .ModelManager.CharacterModel.InverseSelfCenteredTimeDilation);
        EffectSystem_1.EffectSystem.SetAdditionTimeScale(17, DeadEyeModeController.Lod, e)
    };
//# sourceMappingURL=DeadEyeModeController.js.map
