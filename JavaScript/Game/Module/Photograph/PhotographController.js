"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhotographController = exports.ENTITYCAMERA = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    Info_1 = require("../../../Core/Common/Info"),
    Log_1 = require("../../../Core/Common/Log"),
    FightPhotoOptionById_1 = require("../../../Core/Define/ConfigQuery/FightPhotoOptionById"),
    GlobalConfigFromCsvByName_1 = require("../../../Core/Define/ConfigQuery/GlobalConfigFromCsvByName"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    QueryTypeDefine_1 = require("../../../Core/Define/QueryTypeDefine"),
    EntitySystem_1 = require("../../../Core/Entity/EntitySystem"),
    Net_1 = require("../../../Core/Net/Net"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    FNameUtil_1 = require("../../../Core/Utils/FNameUtil"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    TraceElementCommon_1 = require("../../../Core/Utils/TraceElementCommon"),
    IComponent_1 = require("../../../UniverseEditor/Interface/IComponent"),
    CameraController_1 = require("../../Camera/CameraController"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../Common/LocalStorageDefine"),
    TimeUtil_1 = require("../../Common/TimeUtil"),
    Global_1 = require("../../Global"),
    GlobalData_1 = require("../../GlobalData"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    CharacterNameDefines_1 = require("../../NewWorld/Character/Common/CharacterNameDefines"),
    UiControllerBase_1 = require("../../Ui/Base/UiControllerBase"),
    InputDistributeController_1 = require("../../Ui/InputDistribute/InputDistributeController"),
    InputMappingsDefine_1 = require("../../Ui/InputDistribute/InputMappingsDefine"),
    UiManager_1 = require("../../Ui/UiManager"),
    UiModel_1 = require("../../Ui/UiModel"),
    FormationDataController_1 = require("../Abilities/FormationDataController"),
    ActivityControllerHolder_1 = require("../Activity/ActivityControllerHolder"),
    FeatureRestrictionTemplate_1 = require("../Common/FeatureRestrictionTemplate"),
    EntityPhotoBehaviorNode_1 = require("../GeneralLogicTree/BehaviorNode/ChildQuestNode/EntityPhotoBehaviorNode"),
    TakePicturesWithTimeScaleChildQuestNode_1 = require(
        "../GeneralLogicTree/BehaviorNode/ChildQuestNode/TakePicturesWithTimeScaleChildQuestNode"),
    SpecialItemController_1 = require("../Item/SpecialItem/SpecialItemController"),
    LevelLoadingController_1 = require("../LevelLoading/LevelLoadingController"),
    LogReportController_1 = require("../LogReport/LogReportController"),
    LogReportDefine_1 = require("../LogReport/LogReportDefine"),
    MenuDefine_1 = require("../Menu/MenuDefine"),
    ScreenShotManager_1 = require("../ScreenShot/ScreenShotManager"),
    SeamlessTravelController_1 = require("../SeamlessTravel/SeamlessTravelController"),
    SeamlessTravelDefine_1 = require("../SeamlessTravel/SeamlessTravelDefine"),
    UiCameraManager_1 = require("../UiCamera/UiCameraManager"),
    RangeCheck_1 = require("../Util/RangeCheck"),
    PhotographDefine_1 = require("./PhotographDefine"),
    PhotographNodeChecker_1 = require("./PhotographNodeChecker"),
    TsPhotographer_1 = require("./TsPhotographer");
exports.ENTITYCAMERA = 70140001;
class PhotoMission {
    constructor(t, e, o, i, r, a) {
        this.Node = void 0, this.ItsMissionType = void 0, this.IsFinished = !1, this.EntityId = void 0, this
            .Description = "", this.IsOptional = !1, this.IsOptionalFinished = void 0, this.Node = t, this
            .ItsMissionType = e, this.IsFinished = o, this.EntityId = i, this.Description = r, this.IsOptional = a,
            this.IsOptional && (this.IsOptionalFinished = !1)
    }
}
class PhotoThing {
    constructor(t, e, o) {
        this.BehaviorNode = void 0, this.PhotoMissions = void 0, this.Type = void 0, this.BehaviorNode = t, this
            .PhotoMissions = e, this.Type = o
    }
}
class PhotographController extends UiControllerBase_1.UiControllerBase {
    static GetIsLineTraceBlock() {
        return this.tdu
    }
    static SetIsLineTraceBlock(t) {
        this.tdu = t
    }
    static HFa(t) {
        (this.b1n = t) ? this.URe(661863530): this.ARe(661863530)
    }
    static jFa(t) {
        (this.WFa = t) ? this.URe(-119194461): this.ARe(-119194461)
    }
    static Init() {
        var t = super.Init();
        return this.uWi = new RangeCheck_1.RangeCheck, this.CameraCaptureType = 0, this.Missions = new Array,
            this.IsLastChecked = !1, this.AMa = !1, this.XTn = !1, this.cWi = !1, this.mWi || (this.mWi = UE
                .NewObject(UE.TraceLineElement.StaticClass()), this.mWi.bIsSingle = !1, this.mWi.bIgnoreSelf = !
                0, this.mWi.bIsProfile = !1, this.mWi.AddObjectTypeQuery(QueryTypeDefine_1.KuroObjectTypeQuery
                    .WorldStatic), this.mWi.AddObjectTypeQuery(QueryTypeDefine_1.KuroObjectTypeQuery
                    .WorldDynamic), this.mWi.AddObjectTypeQuery(QueryTypeDefine_1.KuroObjectTypeQuery.Pawn),
                this.mWi.AddObjectTypeQuery(QueryTypeDefine_1.KuroObjectTypeQuery.PawnMonster), this.mWi
                .AddObjectTypeQuery(QueryTypeDefine_1.KuroObjectTypeQuery.PawnPlayer), this.mWi
                .AddObjectTypeQuery(QueryTypeDefine_1.KuroObjectTypeQuery.PhysicsBody), this.mWi
                .SetDrawDebugTrace(0), this.mWi.SetTraceColor(1, 0, 0, 1), this.mWi.SetTraceHitColor(0, 1, 0, 1)
                ), this.MinFov = GlobalConfigFromCsvByName_1.configGlobalConfigFromCsvByName.GetConfig(
                "Photo.EntityCameraFovRangeMin"), this.MaxFov = GlobalConfigFromCsvByName_1
            .configGlobalConfigFromCsvByName.GetConfig("Photo.EntityCameraFovRangeMax"), this
            .SetIsLineTraceBlock(!1), t
    }
    static Clear() {
        return this.ResetPhotograph(), this.Missions = void 0, this.IsLastChecked = !1, this.AMa = !1, this
            .cWi = !1, this.XTn = !1, this.mWi = void 0, this.uWi?.OnClear(), this.uWi = void 0, this.UMa = !1,
            this.PhotoMissionFinishMap.clear(), this.NzC = !1, this.xMa.clear(), this.wh1 = void 0, this
            .SetIsLineTraceBlock(!1), super.Clear()
    }
    static OnLeaveLevel() {
        return this.ResetPhotograph(), this.mWi?.ActorsToIgnore?.Empty(), !0
    }
    static OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole, this.xie), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.CharOnRoleDead, this.Jze), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnLogicTreeNodeStatusChange, this.$Ct), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnLogicTreeTrackUpdate, this.Gre), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.CurTrackQuestUnTrackedCheck, this.CWi), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.GeneralLogicTreeWakeUp, this.gWi), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnSpecialItemNotAllow, this.pWi), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.SpawnPlayer, this.QFa), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.WorldDone, this.nye), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .TeleportComplete, this.nye), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .RoleTriggerInit, this.Woh), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .CsMemoryFragmentMainViewRequestScreenshot, this.SCg), InputDistributeController_1
            .InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiMoveForward, this.vWi),
            InputDistributeController_1.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings
                .UiMoveRight, this.MWi), InputDistributeController_1.InputDistributeController.BindAxis(
                InputMappingsDefine_1.axisMappings.UiLookUp, this.q8i), InputDistributeController_1
            .InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiTurn, this.G8i),
            InputDistributeController_1.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings
                .UiLookInOut, this.nYp)
    }
    static OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole, this.xie), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.CharOnRoleDead, this.Jze), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.OnLogicTreeNodeStatusChange, this.$Ct), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.CurTrackQuestUnTrackedCheck, this.CWi), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.OnLogicTreeTrackUpdate, this.Gre), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.GeneralLogicTreeWakeUp, this.gWi), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.OnSpecialItemNotAllow, this.pWi), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.SpawnPlayer, this.QFa), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.WorldDone, this.nye), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .TeleportComplete, this.nye), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .RoleTriggerInit, this.Woh), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .CsMemoryFragmentMainViewRequestScreenshot, this.SCg), InputDistributeController_1
            .InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiMoveForward, this.vWi),
            InputDistributeController_1.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings
                .UiMoveRight, this.MWi), InputDistributeController_1.InputDistributeController.UnBindAxis(
                InputMappingsDefine_1.axisMappings.UiLookUp, this.q8i), InputDistributeController_1
            .InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiTurn, this.G8i),
            InputDistributeController_1.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings
                .UiLookInOut, this.nYp), this.m$e()
    }
    static OnTick(t) {
        this.cWi && (this.PMa() && (this.AMa = SpecialItemController_1.SpecialItemController.EquipSpecialItem(
            exports.ENTITYCAMERA, !0)), this.jFa(ModelManager_1.ModelManager.RouletteModel
            .IsEquipItemSelectOn && ModelManager_1.ModelManager.SpecialItemModel
        .GetEquipSpecialItemId() === exports.ENTITYCAMERA && this.b1n));
        var e = ModelManager_1.ModelManager.PhotographModel,
            o = e.GetPhotographerStructure();
        if (o && this.EWi) {
            var i = e.RightValue,
                i = (0 !== i && o.MoveRight(i), e.UpValue),
                i = (0 !== i && o.MoveUp(i), e.ForwardValue);
            if (0 !== i && o.MoveForward(i), UiManager_1.UiManager.IsViewShow("PhotographView") && this.XTn && (
                    this.VzC(), 1 === this.CameraCaptureType) && !this.NzC) {
                e = this.GetNowBehaviorNodes();
                if (e && !(e.length <= 0)) {
                    this.HzC.clear();
                    let i = 0;
                    e.forEach(t => {
                        var e, o;
                        t && (e = this.wMa(t), t.IsOverrideConfig() && (o = this.jzC
                                .GetLastSatisfiedTrackingPoints(), this.HzC.set(t, [...o])), e ? (
                                i++, this.PhotoMissionFinishMap.get(t.RangeEntity) || (this
                                    .PhotoMissionFinishMap.set(t.RangeEntity, !0), EventSystem_1
                                    .EventSystem.Emit(EventDefine_1.EEventName
                                        .OnEntityCameraSearchGreat), Log_1.Log.CheckInfo() && Log_1
                                    .Log.Info("Photo", 45, "拍照:实体相机拍摄所有检查条件都符合", ["id", t
                                        .RangeEntity
                                    ])), this.IsLastChecked = !0) : t.RangeEntity && this
                            .PhotoMissionFinishMap.set(t.RangeEntity, !1))
                    }), 0 === i && (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .OnEntityCameraMissTarget), this.IsLastChecked = !1)
                }
            }
        }
    }
    static VzC() {
        var t = this.EWi.D_GetTransform();
        ModelManager_1.ModelManager.PhotographModel.CameraTransformProxy.FromUeTransform(t)
    }
    static V01() {
        this.NMa() ? (this.AMa = !1, this.cWi = !0, this.UMa = !0) : (this.UMa = !1, this.cWi = !1, this.HFa(!
            1), this.jFa(!1))
    }
    static PhotographFastScreenShot(t = 0) {
        ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Valid && (this.CameraCaptureType = t, this
            .ScreenShot({
                ScreenShot: !0,
                PrepareFullScreenShot: !1,
                IsHiddenBattleView: !0,
                HandBookPhotoData: void 0,
                GachaData: void 0,
                FragmentMemory: void 0,
                RoleSkinData: void 0
            }))
    }
    static CouldRequestPhotoPermission() {
        return TimeUtil_1.TimeUtil.GetServerTime() > LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1
            .ELocalStorageGlobalKey.RequestPhotoPermissionMinTime, 0)
    }
    static TryOpenPhotograph(t) {
        return !!this.$ha(t) && (3 === t ? this.mEd(t) : this.c7t(t), !0)
    }
    static async TryOpenTogetherPhotograph(t) {
        return !!this.$ha(2) && (this.PhotoTargets = t.PhotographConfig?.PhotoTargets, this.p_m = t
            .FadeInScreenWhenClose ?? !1, ModelManager_1.ModelManager.PhotographModel.PlayerActionSortId = t
            .PhotographConfig?.PlayerPerform?.MontageId, this.v_m = t.PhotographConfig?.CameraParams
            ?.CameraTransform, this.TogetherCameraFov = t.PhotographConfig?.CameraParams?.Fov, await this
            .c7t(2), !0)
    }
    static $ha(t) {
        var e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
        return !(!e?.Valid || (ModelManager_1.ModelManager.PlotModel.IsInPlot ? (ControllerHolder_1
                .ControllerHolder.GenericPromptController.ShowPromptByCode("NotAllowOpenPhotograph"),
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Photo", 45, "无法拍照:在剧情中"), 1) : 3 !== t && !this
            .mKa() || (1 !== t || UiManager_1.UiManager.IsViewOpen(UiModel_1.UiModel.MainViewName) ?
                UiManager_1.UiManager.IsViewOpen("PhotographView") ? (ControllerHolder_1
                    .ControllerHolder.GenericPromptController.ShowPromptByCode(
                    "NotAllowOpenPhotograph"), Log_1.Log.CheckInfo() && Log_1.Log.Info("Photo", 45,
                        "无法拍照:已经在拍照界面"), 1) : ModelManager_1.ModelManager.SceneTeamModel.IsPhantomTeam ?
                (ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode(
                    "NotAllowOpenPhotograph"), Log_1.Log.CheckInfo() && Log_1.Log.Info("Photo", 45,
                    "无法拍照:在声骸编队"), 1) : !e.Entity.GetComponent(191)
                ?.MainAnimInstance && (ControllerHolder_1.ControllerHolder.GenericPromptController
                    .ShowPromptByCode("NotAllowOpenPhotograph"), Log_1.Log.CheckInfo() && Log_1.Log
                    .Info("Photo", 45, "无法拍照:实体状态机找不到"), 1) : (ControllerHolder_1.ControllerHolder
                    .GenericPromptController.ShowPromptByCode("NotAllowOpenPhotograph"), Log_1.Log
                    .CheckInfo() && Log_1.Log.Info("Photo", 45, "无法拍照:不在BattleView中"), 1))))
    }
    static mKa() {
        var t = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity.Entity.GetComponent(221);
        return !(!t || (t.HasTag(40422668) ? (ControllerHolder_1.ControllerHolder.GenericPromptController
            .ShowPromptByCode("NotAllowOpenPhotograph"), Log_1.Log.CheckInfo() && Log_1.Log.Info(
                "Photo", 45, "无法拍照:在空中"), 1) : t.HasTag(855966206) ? (ControllerHolder_1
            .ControllerHolder.GenericPromptController.ShowPromptByCode("NotAllowOpenPhotograph"),
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Photo", 45, "无法拍照:在水中"), 1) : t.HasTag(
            504239013) ? (ControllerHolder_1.ControllerHolder.GenericPromptController
            .ShowPromptByCode("NotAllowOpenPhotograph"), Log_1.Log.CheckInfo() && Log_1.Log.Info(
                "Photo", 45, "无法拍照:在攀爬"), 1) : t.HasTag(1996802261) ? (ControllerHolder_1
            .ControllerHolder.GenericPromptController.ShowPromptByCode("NotAllowOpenPhotograph"),
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Photo", 45, "无法拍照:在战斗中"), 1) : t.HasTag(-
            1371021686) ? (ControllerHolder_1.ControllerHolder.GenericPromptController
            .ShowPromptByCode("NotAllowOpenPhotograph"), Log_1.Log.CheckInfo() && Log_1.Log.Info(
                "Photo", 45, "无法拍照:在技能中"), 1) : t.HasTag(525255941) && (ControllerHolder_1
            .ControllerHolder.GenericPromptController.ShowPromptByCode("NotAllowOpenPhotograph"),
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Photo", 45, "无法拍照:在驾驶载具"), 1)))
    }
    static BMa(t, e, o) {
        return e.GetDungeonId() === ModelManager_1.ModelManager.GameModeModel.InstanceDungeon.Id && (this.GMa(
            t) ? (this.xMa.has(t) ? this.xMa.get(t)
                ?.BehaviorNode !== e && (this.xMa.set(t, new PhotoThing(e, this.SWi(e), o)), this
                    .PhotoMissionFinishMap.set(t, !1), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Photo", 45,
                    "拍照:重进了拍照范围", ["OldBehaviorTree", this.xMa.get(t)
                        ?.BehaviorNode?.NodeId
                    ], ["NewBehaviorTree", e?.NodeId]) : (this.xMa.set(t, new PhotoThing(e, this.SWi(e),
                    o)), this.PhotoMissionFinishMap.set(t, !1)), !0) : (Log_1.Log.CheckInfo() && Log_1.Log
                .Info("Photo", 45, "拍照:UpdateNewRangeCheckById失败"), !1))
    }
    static qMa(o, i) {
        let r = 0;
        this.xMa.forEach((t, e) => {
            t.Type !== i || o.includes(e) || (r = e)
        }), 0 !== r && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Photo", 45, "拍照:RemovePhotoEntityThings", [
            "id", r
        ]), this.xMa.delete(r), this.PhotoMissionFinishMap.delete(r), this.uWi?.Remove(r))
    }
    static InitPhotographRelativeContent() {
        if (this.EWi = this.yWi(), this.EWi && (this.IWi = this.GetFightCameraActor(), this.IWi)) {
            this.TWi = this.LWi(), this.TWi && (this.TWi.CurrentFocalRegion = 0);
            var e, o, i = this.DWi(),
                r = (i.SetIsDitherEffectEnable(!1), Global_1.Global.BaseCharacter),
                r = (r?.SetDitherEffect(1, 1), r?.Mesh.D_GetSocketLocation(FNameUtil_1.FNameUtil
                    .GetDynamicFName("CameraPosition"))),
                a = ModelManager_1.ModelManager.PhotographModel,
                n = this.IWi.D_GetTransform();
            let t = void 0;
            this.CheckIfInTogetherCamera() ? (this.v_m ? (e = new UE.VectorDouble(this.v_m.CameraPos?.X ?? r.X,
                            this.v_m.CameraPos?.Y ?? r.Y, this.v_m.CameraPos?.Z ?? r.Z), (t = a
                            .SpawnPhotographerStructure(e, new UE.Rotator(this.v_m.CameraRot?.Y ?? 0, this.v_m
                                    .CameraRot?.Z ?? 0, this.v_m.CameraRot?.X ?? 0)
                                .Quaternion(), n.GetScale3D(), n.GetLocation()))
                        ?.SetPlayerSourceLocation(e), t?.SetCameraInitializeTransform(new UE.TransformDouble(
                            new UE.Rotator(this.v_m.CameraRot?.Y ?? 0, this.v_m.CameraRot?.Z ?? 0, this.v_m
                                .CameraRot?.X ?? 0)
                            .Quaternion(), new UE.VectorDouble(this.v_m.CameraPos?.X ?? r.X, this.v_m
                                .CameraPos?.Y ?? r.Y, this.v_m.CameraPos?.Z ?? r.Z), n.GetScale3D()))) : (t = a
                        .SpawnPhotographerStructure(r, n.GetRotation(), n.GetScale3D(), n.GetLocation()))
                    ?.SetCameraInitializeTransform(n), this.TogetherCameraFov && (t.SetCameraInitializeFov(this
                        .TogetherCameraFov), PhotographController.SetFov(this.TogetherCameraFov)), t
                    ?.ResetCamera(), ModelManager_1.ModelManager.PhotographModel.PlayerActionSortId && (e =
                        ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity) && (o = (e.Entity
                            .GetComponent(3)
                            ?.CreatureData)
                        ?.GetRoleId()) && (o = ConfigManager_1.ConfigManager.RoleConfig.GetBaseRoleId(o), o =
                        ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoMontageConfigByRoleId(o,
                            ModelManager_1.ModelManager.PhotographModel.PlayerActionSortId)) && 0 < o.length &&
                    PhotographController.PlayPhotoMontage(e, o[0]?.Id ?? 0)) : ((t = a
                        .SpawnPhotographerStructure(r, n.GetRotation(), n.GetScale3D(), n.GetLocation()))
                    ?.SetCameraInitializeTransform(n), t?.SetPlayerSourceLocation(r)), this
                .CheckIfInFightPhotographCamera() && (this.DPd = !1, this.NBm = !1, t.SetCameraInitializeFov(i
                    .Fov), this.SetTargetActorAndSkeletalMesh(), this.InitFightPhotoTask()), this.TWi
                .FocusSettings.ManualFocusDistance = PhotographDefine_1.DEFAULT_MANUAL_FOCUS_DISTANCE,
                UiCameraManager_1.UiCameraManager.Get()
                .Enter(this.CheckIfInTogetherCamera() ? 0 : .5), this.CheckIfInFightPhotographCamera() ?
                ModelManager_1.ModelManager.FightPhotoModel.ApplyAllOptionsToCamera() : this
                .InitializeDefaultPhotographOption()
        }
    }
    static async c7t(t) {
        const e = new CustomPromise_1.CustomPromise,
            o = t => {
                e.SetResult(t)
            };
        return this.EWi = this.yWi(), this.EWi ? (this.IWi = this.GetFightCameraActor(), this.IWi ? (this.js1(),
            this.c$e(), ModelManager_1.ModelManager.PhotographModel.IsOpenPhotograph = !0, this
            .CameraCaptureType = t, this.SetIsLineTraceBlock(!1), 1 === t && this.PMa(), await this
            .OMa(), UiManager_1.UiManager.OpenView("PhotographView", void 0, t => {
                t ? o(!0) : o(!1)
            })) : o(!1)) : o(!1), e.Promise
    }
    static mEd(t) {
        this.EWi = this.yWi(), this.EWi && (this.IWi = this.GetFightCameraActor(), this.IWi) && (this.js1(),
            this.c$e(), ModelManager_1.ModelManager.PhotographModel.IsOpenPhotograph = !0, this
            .CameraCaptureType = t, this.SetIsLineTraceBlock(!1), 1 === t && this.PMa(), 3 === t ?
            UiManager_1.UiManager.OpenView("FightPhotographView") : UiManager_1.UiManager.OpenView(
                "PhotographView"))
    }
    static js1() {
        Global_1.Global.BaseCharacter && ModelManager_1.ModelManager.CreatureModel.GetEntityById(Global_1.Global
                .BaseCharacter.EntityId)
            ?.Entity?.GetComponent(69)
            ?.InterruptAutoMoving("打开拍照界面")
    }
    static async OMa() {
        this.XTn = !1, await LevelLoadingController_1.LevelLoadingController.WaitOpenLoading(11, 3,
            "Photograph", .5), await this.AsyncLoadIgnoreBp()
    }
    static async CloseBlackScreen() {
        await LevelLoadingController_1.LevelLoadingController.WaitCloseLoading(11, "Photograph", .5),
            LevelLoadingController_1.LevelLoadingController.CloseLoading(0, "Photograph"), this.XTn = !0
    }
    static async AsyncLoadIgnoreBp() {
        const t = new CustomPromise_1.CustomPromise;
        ResourceSystem_1.ResourceSystem.LoadTypeAsync("NinjaLive_C", () => {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Photo", 45, "拍照:NinjaLive_C加载完成"), t.SetResult()
        }, "Ui.PhotographUi"), await t.Promise
    }
    static PMa() {
        var t;
        return !!ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Valid && (!(t = this.uWi
            ?.MapCheckReached()) || t.length <= 0 ? (this.HFa(!1), this.AMa = !1) : !(this.AMa && this
            .Ah1(t, this.Ph1) || (this.Ph1 = t, this.xh1(), this.HFa(!0), this.UpdatePhotoWindow(t),
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Photo", 45, "拍照:成功检测在范围里"), 0)))
    }
    static UpdatePhotoWindow(t) {
        this.Missions && (this.Missions.length = 0, t.forEach(t => {
            t = this.xMa.get(t)
                ?.PhotoMissions;
            !t || t.length <= 0 || this.Missions.push(...t)
        }))
    }
    static NMa() {
        if (ModelManager_1.ModelManager.GameModeModel.IsMulti) return this.cWi = !1;
        let t = void 0,
            e = !1;
        var o = ModelManager_1.ModelManager.QuestNewModel.GetCurTrackedQuest()
            ?.GetCurrentActiveChildQuestNodes(),
            i = ModelManager_1.ModelManager.LevelPlayModel.GetTrackLevelPlayInfo()
            ?.GetCurrentActiveChildQuestNodes(),
            r = ModelManager_1.ModelManager.InstanceDungeonModel.GetInstanceDungeonInfo()
            ?.GetCurrentActiveChildQuestNodes(),
            a = new Array;
        if (o) {
            for (const n of o) n instanceof EntityPhotoBehaviorNode_1.EntityPhotoBehaviorNode && (t = n) &&
                0 !== t.RangeEntity && this.BMa(t.RangeEntity, t, 0) && (e = !0, a.push(t.RangeEntity));
            this.qMa(a, 0)
        }
        if (i) {
            for (const s of i) s instanceof EntityPhotoBehaviorNode_1.EntityPhotoBehaviorNode && (t = s) &&
                0 !== t.RangeEntity && this.BMa(t.RangeEntity, t, 1) && (e = !0, a.push(t.RangeEntity));
            this.qMa(a, 1)
        }
        if (r) {
            for (const h of r) h instanceof EntityPhotoBehaviorNode_1.EntityPhotoBehaviorNode && (t = h) &&
                0 !== t.RangeEntity && this.BMa(t.RangeEntity, t, 2) && (e = !0, a.push(t.RangeEntity));
            this.qMa(a, 2)
        }
        return e
    }
    static CheckIfInMission() {
        return 1 === this.CameraCaptureType && this.UMa
    }
    static async ReturnPhotograph() {
        this.x5_(), await this.OMa(), this.U5_(), await this.CloseBlackScreen()
    }
    static ResetPhotograph() {
        this.x5_(), this.U5_()
    }
    static async ClosePhotograph(t = !1) {
        var e = ModelManager_1.ModelManager.PhotographModel;
        e.IsOpenPhotograph && (t || this.x5_(), await this.OMa(), t ? (ModelManager_1.ModelManager
                .PhotographModel.IsOpenPhotograph = !1, this.UpdateMissionOptionToFinished(!0)) : this
        .U5_(), e.MontageId = 0, UiManager_1.UiManager.IsViewOpen("PhotographSetupView") && UiManager_1
            .UiManager.CloseView("PhotographSetupView"), UiManager_1.UiManager.IsViewOpen(
            "PhotoSaveView") && UiManager_1.UiManager.CloseView("PhotoSaveView"), ModelManager_1
            .ModelManager.PlotModel.IsInPlot ? (UiManager_1.UiManager.NormalResetToView(UiModel_1.UiModel
                .MainViewName), this.CloseBlackScreen(), this.p_m = !1) : UiManager_1.UiManager
            .GetViewByName("ReviveView") ? (this.CloseBlackScreen(), this.p_m = !1) : UiManager_1.UiManager
            .NormalResetToView(UiModel_1.UiModel.MainViewName, () => {
                this.p_m ? (LevelLoadingController_1.LevelLoadingController.OpenLoading(0, 3,
                        "ClosePhotoGraph", void 0, 0), LevelLoadingController_1
                    .LevelLoadingController.CloseLoading(11, "ClosePhotoGraph"), this.p_m = !1, this
                    .XTn = !0) : this.CloseBlackScreen()
            }))
    }
    static x5_() {
        this.CameraCaptureType = 0, this.IWi = void 0, this.EWi = void 0, this.TWi = void 0
    }
    static U5_() {
        ModelManager_1.ModelManager.PhotographModel.IsOpenPhotograph = !1;
        var t = ModelManager_1.ModelManager.PhotographModel;
        this.ResetPhotoMontage(), t.ClearPhotographFilter(), t.DestroyUiCamera(), t.ResetEntityEnable(), t
            .ClearPhotographOption(), this.m$e();
        this.DWi()
            .SetIsDitherEffectEnable(!0);
        t = Global_1.Global.BaseCharacter;
        void 0 === t || SeamlessTravelController_1.SeamlessTravelController.WasRoleEntityInSeamlessTraveling(t
                .CharacterActorComponent?.Entity) || t?.SetDitherEffect(0, 1), this.SetNpcFocusPhotograph(!1),
            this.IsLastChecked = !1, this.NzC = !1, this.SetIsLineTraceBlock(!1), this.PhotoTargets = void 0,
            this.TogetherCameraFov = void 0, this.v_m = void 0
    }
    static Dh1(t) {
        this.uWi?.Remove(t), Log_1.Log.CheckInfo() && Log_1.Log.Info("Photo", 45,
                "拍照:EndEntityPhotographMission", ["delete", t]), this.xMa.delete(t), this.PhotoMissionFinishMap
            .delete(t), this.AMa = !1, this.Ph1 = void 0, this.SetIsLineTraceBlock(!1), this.xh1()
    }
    static ScreenShot(t) {
        var e = Global_1.Global.BaseCharacter.CharacterActorComponent.ActorLocationProxy,
            o = ModelManager_1.ModelManager.PhotographModel,
            i = ModelManager_1.ModelManager.SceneTeamModel,
            r = ModelManager_1.ModelManager.AreaModel,
            i = i.GetCurrentEntity.Entity.GetComponent(0)
            .GetRoleId(),
            a = o.GetPhotographOption(0),
            n = LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey
                .PhotoAndShareShowPlayerName, !0),
            s = o.GetPhotographOption(3),
            h = o.GetPhotographFilter(),
            _ = new LogReportDefine_1.PhotographerLogData;
        _.event_id = "1009", _.i_area_id = r.AreaInfo.AreaId, _.i_father_area_id = r.AreaInfo.Father, _
            .f_pos_x = e.X, _.f_pos_y = e.Y, _.f_pos_z = e.Z, _.i_motion = o.MontageId, _.i_expression = 0, _
            .i_role_id = i, _.i_shot_option = o.GetPhotographOption(2), _.i_self_option = a ? 0 : 1, _
            .i_info_option = n ? 0 : 1, _.i_dof_option = s ? 1 : 0, _.i_filter_id = h, LogReportController_1
            .LogReportController.LogReport(_), this.CheckIfInFightPhotographCamera() ? UiManager_1.UiManager
            .OpenView("FightPhotoSaveView") : UiManager_1.UiManager.OpenView("PhotoSaveView", t, () => {
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnScreenShotDone), 1 === this
                    .CameraCaptureType && (this.IsLastChecked ? EventSystem_1.EventSystem.Emit(EventDefine_1
                        .EEventName.OnEntityCameraFinished, !0) : EventSystem_1.EventSystem.Emit(
                        EventDefine_1.EEventName.OnEntityCameraFinished, !1))
            })
    }
    static FightPhotoLogReport() {
        var t, e;
        this.CheckIfInFightPhotographCamera() && (t = new LogReportDefine_1.FightPhotoTakePhotoLogEvent, e =
            ActivityControllerHolder_1.ActivityControllerHolder.FightPhotoController.GetActivityData()
            .GetCurrentLevelData(), t.inst_id = e.InstanceId, t.inst_diff = e.IsDifficulty ? 1 : 0, t
            .trace_id = ModelManager_1.ModelManager.CreatureModel.GetSceneTraceId()
            .toString(), t.filter_id = ModelManager_1.ModelManager.FightPhotoModel.GetFightPhotoExtraOption(
                0) ?? 0, this.CurrentBtNode ? t.photo_num = this.DPd ? this.xPd.length : this.xPd.length +
            1 : t.photo_num = 0, t.photo_status = this.IsSatisfyAllConditions() ? 1 : 0,
            LogReportController_1.LogReportController.LogReport(t))
    }
    static c$e() {
        this.RWi(1996802261, this.UWi), this.RWi(40422668, this.UWi), this.RWi(855966206, this.UWi)
    }
    static m$e() {
        for (const t of this.AWi) t.EndTask();
        this.AWi.length = 0
    }
    static RWi(t, e) {
        var o = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
        o?.Valid && o.Entity?.Valid && (o = o.Entity.GetComponent(221)
            .ListenForTagAddOrRemove(t, e), this.AWi.push(o))
    }
    static URe(t) {
        var e;
        t && (e = ModelManager_1.ModelManager.CreatureModel.GetPlayerId(), FormationDataController_1
                .FormationDataController.IsPlayerExist(e)) && !FormationDataController_1.FormationDataController
            .HasPlayerTag(e, t) && FormationDataController_1.FormationDataController.AddPlayerTag(e, t)
    }
    static ARe(t) {
        var e;
        t && (e = ModelManager_1.ModelManager.CreatureModel.GetPlayerId(), FormationDataController_1
                .FormationDataController.IsPlayerExist(e)) && FormationDataController_1.FormationDataController
            .HasPlayerTag(e, t) && FormationDataController_1.FormationDataController.RemovePlayerTag(e, t)
    }
    static yWi() {
        var t = CameraController_1.CameraController.MainModel.WidgetCamera;
        if (t) {
            t = t.GetComponent(12);
            if (t.Valid) return t.CineCamera
        }
    }
    static LWi() {
        var t = this.EWi;
        if (t?.IsValid()) return t.GetCineCameraComponent()
    }
    static GetFightCameraActor() {
        var t = CameraController_1.CameraController.MainModel.FightCamera;
        if (t) {
            t = t.GetComponent(4);
            if (t.Valid) return t.CameraActor
        }
    }
    static DWi() {
        var t = CameraController_1.CameraController.MainModel.FightCamera;
        if (t) return t.GetComponent(5)
    }
    static SetFov(t) {
        var e = ModelManager_1.ModelManager.PhotographModel.GetPhotographerStructure();
        e && e.SetFov(t)
    }
    static GetFov() {
        var t = ModelManager_1.ModelManager.PhotographModel.GetPhotographerStructure();
        return t ? t.GetFov() : 0
    }
    static GetCameraInitialFov() {
        var t = ModelManager_1.ModelManager.PhotographModel.GetPhotographerStructure();
        return t ? t.GetCameraInitialFov() : 0
    }
    static ResetCamera() {
        var t = ModelManager_1.ModelManager.PhotographModel,
            e = t.GetPhotographerStructure();
        e && (this.CheckIfInTogetherCamera ? (e.ResetCamera(), this.qQ0(), EventSystem_1.EventSystem.Emit(
            EventDefine_1.EEventName.OnResetPhotographCamera)) : (this.PWi(t.PlayMontageEntity), e
            .ResetCamera(), ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Valid && (this
                .qQ0(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnResetPhotographCamera)
                )))
    }
    static qQ0() {
        var t = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoSetupConfig(7);
        t && this.SetPhotographOption(7, t.ValueRange[2], !0)
    }
    static PlayPhotoMontage(e, t) {
        var o = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoMontageConfig(t);
        if (o) {
            var i = o.MontagePath;
            const r = o.IsLoop;
            o = ModelManager_1.ModelManager.PhotographModel;
            this.PWi(o.PlayMontageEntity), o.PlayMontageEntity = e, o.MontageId = t, ResourceSystem_1
                .ResourceSystem.LoadAsync(i, UE.AnimMontage, o => {
                    if (e.Valid) {
                        const i = e.Entity;
                        var t = i.GetComponent(31);
                        t.IsSitDown ? (t.PreLeaveSitDownAction(), this.RWi(-2104691392, (t, e) => {
                            e || (e = i.GetComponent(191)
                                .MainAnimInstance, r && e.OnMontageEnded.Add(this.Kue), e
                                .Montage_Play(o))
                        })) : (t = i.GetComponent(191)
                            .MainAnimInstance, r && t.OnMontageEnded.Add(this.Kue), t.Montage_Play(o))
                    }
                }, 100, "Ui.PhotographUi")
        }
    }
    static PWi(t) {
        ModelManager_1.ModelManager.PhotographModel.GetPhotographerStructure() && t?.Valid && (t.Entity
            .GetComponent(191)
            .MainAnimInstance?.Montage_Stop(0), ModelManager_1.ModelManager.PhotographModel.MontageId = 0)
    }
    static ResetPhotoMontage() {
        var t = ModelManager_1.ModelManager.PhotographModel,
            t = (this.PWi(t.PlayMontageEntity), t.PlayMontageEntity = void 0, t.PlayerActionSortId = void 0,
                ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Id);
        t && (t = EntitySystem_1.EntitySystem.Get(t))
            ?.Valid && 0 === this.GetRoleMainAnimInstanceType() && t.GetComponent(191)
            .MainAnimInstance.设置头部转向状态(1)
    }
    static InitializeDefaultPhotographOption() {
        var t = ConfigManager_1.ConfigManager.PhotographConfig.GetAllPhotoSetupConfig(),
            e = LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey
                .PhotographSetupOption) ?? new Map;
        for (const i of t) {
            let t = -1;
            var o = i.Type;
            i.IsLocalStorage && e.has(i.ValueType) ? t = e.get(i.ValueType) : 0 === o ? t = i
                .DefaultOptionIndex : 1 === o || 3 === o ? t = i.ValueRange[2] : 2 === o && (t = i
                    .DefaultDropDownIndex), this.SetPhotographOption(i.ValueType, t, !0)
        }
        2 === this.CameraCaptureType && this.SetNpcFocusPhotograph(!0)
    }
    static SetPhotographOption(t, e, o = !1) {
        var i = ModelManager_1.ModelManager.PhotographModel;
        switch (i.SetPhotographOption(t, e), t) {
            case 3:
                1 === e ? (r = i.GetPhotographOption(4), a = i.GetPhotographOption(5), this.TWi.FocusSettings
                    .ManualFocusDistance = r, this.TWi.CurrentAperture = a) : (this.TWi.FocusSettings
                    .ManualFocusDistance = PhotographDefine_1.DEFAULT_FOCAL_LENTGH, this.TWi
                    .CurrentAperture = PhotographDefine_1.DEFAULT_APERTURE);
                break;
            case 4:
                1 === i.GetPhotographOption(3) ? this.TWi.FocusSettings.ManualFocusDistance = e : o || Log_1.Log
                    .CheckError() && Log_1.Log.Error("Photo", 71, "焦距选项未打开，尝试设置焦距失败");
                break;
            case 5:
                1 === i.GetPhotographOption(3) ? this.TWi.CurrentAperture = e : o || Log_1.Log.CheckError() &&
                    Log_1.Log.Error("Photo", 71, "光圈选项未打开，尝试设置光圈失败");
                break;
            case 0:
                var r = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
                1 === e ? i.SetEntityEnable(r, !0) : i.SetEntityEnable(r, !1);
                break;
            case 2:
                var a = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Id;
                if (!a) return;
                r = EntitySystem_1.EntitySystem.Get(a);
                if (!r?.Valid) return;
                if (0 !== this.GetRoleMainAnimInstanceType()) return;
                r.GetComponent(191)
                    .MainAnimInstance.设置头部转向状态(1);
                break;
            case 6:
                a = ModelManager_1.ModelManager.PhotographModel.GetPhotographerStructure();
                if (!a) return;
                1 === e ? (r = i.GetPhotographOption(7), a.SetCameraArmRoll(r)) : a.SetCameraArmRoll(0);
                break;
            case 7:
                r = ModelManager_1.ModelManager.PhotographModel.GetPhotographerStructure();
                if (!r) return;
                1 === i.GetPhotographOption(6) ? r.SetCameraArmRoll(e < 0 ? e + 360 : e) : o || Log_1.Log
                    .CheckError() && Log_1.Log.Error("Photo", 71, "倾斜角选项未打开，尝试设置倾斜角失败")
        }
    }
    static SetFightPhotographSetupOption(t, e, o = !1) {
        switch (ModelManager_1.ModelManager.FightPhotoModel.SetFightPhotoSetupOption(t, e), t) {
            case 2:
                this.TWi.CurrentAperture = e, o || EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .OnChangeFightPhotoOption);
                break;
            case 3:
                var i = ModelManager_1.ModelManager.PhotographModel.GetPhotographerStructure();
                if (!i) return;
                i.SetCameraArmRoll(e < 0 ? e + 360 : e)
        }
    }
    static SetFightPhotographExtraOption(t, e, o = !1) {
        switch (ModelManager_1.ModelManager.FightPhotoModel.SetFightPhotoExtraOption(t, e), t) {
            case 0:
                var i = FightPhotoOptionById_1.configFightPhotoOptionById.GetConfig(e);
                i && UE.KuroGISystem.SetKuroAdvancedModeScreenFilter(GlobalData_1.GlobalData.World, i
                    .FilterIndex, i.FilterParamX, i.FilterParamY, i.FilterIntensity, MenuDefine_1
                    .DEFAULT_FILTER_SENIOR_SETTING_VALUE, MenuDefine_1.DEFAULT_FILTER_SENIOR_SETTING_VALUE,
                    MenuDefine_1.DEFAULT_FILTER_SENIOR_SETTING_VALUE, MenuDefine_1
                    .DEFAULT_FILTER_SENIOR_SETTING_VALUE, MenuDefine_1.DEFAULT_FILTER_SENIOR_SETTING_VALUE,
                    MenuDefine_1.DEFAULT_FILTER_SENIOR_SETTING_VALUE, MenuDefine_1
                    .DEFAULT_FILTER_SENIOR_SETTING_VALUE, MenuDefine_1.DEFAULT_FILTER_SENIOR_SETTING_VALUE,
                    MenuDefine_1.DEFAULT_FILTER_SENIOR_SETTING_VALUE, MenuDefine_1
                    .DEFAULT_FILTER_SENIOR_SETTING_VALUE), o || EventSystem_1.EventSystem.Emit(EventDefine_1
                    .EEventName.OnChangeFightPhotoOption);
                break;
            case 1:
                o || EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnChangeFightPhotoOption)
        }
    }
    static IsPlayerLookAtCamera() {
        return 1 === ModelManager_1.ModelManager.PhotographModel.GetPhotographOption(2)
    }
    static SetNpcFocusPhotograph(t) {
        if (this.PhotoTargets && !(this.PhotoTargets.length <= 0))
            for (const o of this.PhotoTargets) {
                var e = o;
                e && (e = ModelManager_1.ModelManager.CreatureModel.GetEntityIdByPbDataId(e), (e =
                        EntitySystem_1.EntitySystem.Get(e))
                    ?.Valid) && (e = e.GetComponent(203)) && e.SightTarget(t ? CameraController_1
                    .CameraController.MainModel.WidgetCamera.DisplayComponent.CineCamera : void 0, 6)
            }
    }
    static IsOpenPhotograph() {
        return ModelManager_1.ModelManager.PhotographModel.IsOpenPhotograph || UiManager_1.UiManager.IsViewOpen(
            "FilterSettingView") || UiManager_1.UiManager.IsViewOpen("EyeProtectView")
    }
    static GetAllCheckPoints(t) {
        var e = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(t);
        if (e) {
            t = (0, IComponent_1.getComponent)(e.ComponentsData, "PhotoTargetComponent");
            if (t) {
                var o = new Array;
                for (const i of t.RequiredPoints) o.push(Vector_1.Vector.Create((i.X ?? 0) + (e.Transform.Pos
                    .X ?? 0), (i.Y ?? 0) + (e.Transform.Pos.Y ?? 0), (i.Z ?? 0) + (e.Transform.Pos
                    .Z ?? 0)));
                return o
            }
        }
    }
    static GetCheckEntityPosition(t) {
        t = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(t);
        if (t) return Vector_1.Vector.Create(t.Transform?.Pos.X ?? 0, t.Transform?.Pos.Y ?? 0, t.Transform?.Pos
            .Z ?? 0)
    }
    static xWi(t) {
        t = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(t);
        if (t) {
            var e = (0, IComponent_1.getComponent)(t.ComponentsData, "PhotoTargetComponent");
            if (e && e.RayCastIgnoreEntities) {
                var o = new Array;
                for (let t = 0; t < e.RayCastIgnoreEntities.length; t++) {
                    var i = e.RayCastIgnoreEntities[t];
                    o.push(i)
                }
                return o
            }
        }
    }
    static wWi(t) {
        t = ModelManager_1.ModelManager.CreatureModel.GetEntityIdByPbDataId(t);
        if (t) return t
    }
    static GetPointType(t) {
        t = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(t);
        if (t) {
            t = (0, IComponent_1.getComponent)(t.ComponentsData, "PhotoTargetComponent");
            if (t && t.TargetCapturePromptUi) return t.TargetCapturePromptUi
        }
    }
    static GMa(t) {
        return this.uWi || (this.uWi = new RangeCheck_1.RangeCheck), void 0 !== this.uWi.GetOrAdd(t)
    }
    static CheckInUi(t) {
        var e = this.BWi();
        return !(!e || !t || !this.FMa(t, e))
    }
    static CheckInUi2D(t) {
        var e = this.BWi();
        return !(!e || !t || !this.VMa(t, e))
    }
    static FMa(t, e) {
        var o = Global_1.Global.CharacterController,
            i = (0, puerts_1.$ref)(void 0);
        return !!UE.GameplayStatics.D_ProjectWorldToScreen(o, t.ToUeVector(), i, !1) && (o = (0, puerts_1
            .$unref)(i), this.VMa(o, e))
    }
    static HMa(t, e) {
        return Math.pow(Math.pow(t.X - e.X, 2) + Math.pow(t.Y - e.Y, 2), .5)
    }
    static VMa(t, e) {
        return this.HMa(t, this.jMa()) <= e
    }
    static wMa(t) {
        var e;
        return t.IsOverrideConfig() ? (e = this.jzC.CheckPhotographNode(t), this.GWi(t, 3, void 0, e), e) : this
            .$zC(t)
    }
    static $zC(e) {
        let o = 0;
        var t, i = e.TakeTime,
            r = (i && i.TimeRange ? void 0 !== (t = this.bWi(e)) && this.qWi(Math.floor(ModelManager_1
                    .ModelManager.TimeOfDayModel.GameTime.Hour), Math.floor(ModelManager_1.ModelManager
                    .TimeOfDayModel.GameTime.Minute - 60 * Math.floor(ModelManager_1.ModelManager
                        .TimeOfDayModel.GameTime.Hour)), i.TimeRange.Start.Hour, i.TimeRange.Start.Min, i
                .TimeRange.End.Hour, i.TimeRange.End.Min, t) ? this.GWi(e, 0, void 0, !0) : (this.GWi(e, 0,
                void 0, !1), o--) : this.GWi(e, 0, void 0, !1), e.TakeTargetArray);
        if (r)
            for (const n of r) {
                var a = this.GetAllCheckPoints(n.EntityId);
                if (!a || 0 === a.length) {
                    o--;
                    break
                }
                let t = !0;
                for (const s of a)
                    if (!this.CheckInUi(s) || !this.CheckLineTrace(s.ToUeVectorOld(), r.map(t => t.EntityId))) {
                        this.GWi(e, 1, n.EntityId, !1), t = !1, this.Ihl(n.EntityId) || o--;
                        break
                    } t && this.GWi(e, 1, n.EntityId, !0)
            } else o--;
        return 0 === o
    }
    static jMa() {
        var t = Global_1.Global.CharacterController,
            e = (0, puerts_1.$ref)(void 0),
            o = (0, puerts_1.$ref)(void 0),
            t = (t.GetViewportSize(e, o), (0, puerts_1.$unref)(e)),
            e = (0, puerts_1.$unref)(o);
        return new UE.Vector2D(t / 2, e / 2)
    }
    static BWi() {
        var t, e, o, i = GlobalConfigFromCsvByName_1.configGlobalConfigFromCsvByName.GetConfig(
            "Photo.TargetFinderFrameSize");
        if (i) return t = Global_1.Global.CharacterController, i = parseFloat(i.Value), e = (0, puerts_1.$ref)(
                void 0), o = (0, puerts_1.$ref)(void 0), t.GetViewportSize(e, o), (0, puerts_1.$unref)(o) *
            i / 2
    }
    static SWi(e) {
        var t, o = new Array;
        if (e && (e.IsOverrideConfig() && (t = new PhotoMission(e, 3, !1, void 0, e.OverrideConfig
                .TidConditionDescription, !1), o.push(t)), e.TakeTime && (t = new PhotoMission(e, 0, !1,
                void 0, e.TakeTime.TidDescription, !1), o.push(t)), e.TakeTargetArray))
            for (let t = 0; t < e.TakeTargetArray.length; t++) {
                var i = new PhotoMission(e, 1, !1, e.TakeTargetArray[t].EntityId, e.TakeTargetArray[t]
                    .TidDescription, e.TakeTargetArray[t].IsOptionalTarget ?? !1);
                o.push(i)
            }
        return o
    }
    static GWi(t, e, o, i) {
        for (const r of this.Missions)
            if (r.ItsMissionType === e && t === r.Node) {
                if (1 !== e) return r.IsFinished = i, void EventSystem_1.EventSystem.Emit(EventDefine_1
                    .EEventName.OnEntityCameraOneSituationChanged, r.Description, i, r.IsOptional);
                if (r.EntityId === o && !r.IsOptionalFinished && t === r.Node) return r.IsFinished = i,
                    void EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .OnEntityCameraOneSituationChanged, r.Description, i, r.IsOptional)
            }
    }
    static Ihl(t) {
        for (const e of this.Missions)
            if (e.EntityId === t && e.IsOptional) return !0;
        return !1
    }
    static UpdateMissionOptionToFinished(o = !1) {
        if (this.GetNowBehaviorNodes())
            if (this.Missions) {
                const i = [];
                for (const t of this.Missions) t.IsOptional && t.IsFinished && !t.IsOptionalFinished && i.push(t
                    .EntityId);
                this.PhotographShotRequest(i, t => {
                    if (t) {
                        if (this.Missions)
                            for (const e of this.Missions) i.includes(e.EntityId) && (e
                                .IsOptionalFinished = !0, EventSystem_1.EventSystem.Emit(
                                    EventDefine_1.EEventName.OnEntityCameraOptionalSituationChanged,
                                    e.Description))
                    } else Log_1.Log.CheckInfo() && Log_1.Log.Info("Photo", 45,
                        "拍照:UpdateMissionOptionToFinished失败：");
                    this.SubmitQuest(o)
                })
            } else Log_1.Log.CheckInfo() && Log_1.Log.Info("Photo", 45,
                "拍照:UpdateMissionOptionToFinished Mission为空");
        else Log_1.Log.CheckInfo() && Log_1.Log.Info("Photo", 45, "拍照:没找到要提交的BehaviorNode")
    }
    static bWi(t) {
        if (t?.TakeTime) switch (t.TakeTime.Compare) {
            case "Eq":
                return !0;
            case "Ne":
                return !1
        }
    }
    static qWi(t, e, o, i, r, a, n) {
        if (r < o) return o <= t ? t !== o || i <= e ? n : !n : t <= r && (t !== r || e <= a) ? n : !n;
        if (o < r) {
            if (o <= t && t <= r) return t === o ? i <= e ? n : !n : t !== r || e <= a ? n : !n
        } else if (t === o) return i <= e && e <= a ? n : !n;
        return !n
    }
    static CheckLineTrace(t, e, o) {
        if (!t) return !1;
        let i = !0;
        var r;
        if (this.mWi ? (this.mWi.WorldContextObject = GlobalData_1.GlobalData.World, r = ModelManager_1
                .ModelManager.PhotographModel.CameraTransformProxy.GetLocation(), this.mWi.StartX = r.X, this
                .mWi.StartY = r.Y, this.mWi.StartZ = r.Z, this.mWi.EndX = t.X, this.mWi.EndY = t.Y, this.mWi
                .EndZ = t.Z, i = TraceElementCommon_1.TraceElementCommon.LineTrace(this.mWi, "PhotographCheck")
                ) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("Photo", 45, "拍照:射线检测失败："), i)
            for (let t = 0; t < this.mWi.HitResult.Actors.Num(); t++) {
                var a = this.mWi.HitResult.Actors.Get(t);
                if (a && !(o && a === o || a instanceof TsPhotographer_1.default || a instanceof UE
                        .AkReverbVolume || a instanceof UE.NinjaLive_C)) {
                    if (a instanceof UE.BP_BaseVision_C) {
                        var n = this.mWi.HitResult.Components.Get(t);
                        if (n && n.ComponentTags?.Contains(this.NWi)) {
                            this.GetIsLineTraceBlock() || (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Photo", 45,
                                "拍照:被声骸遮挡", ["名称：", a.GetName()]), this.SetIsLineTraceBlock(!0));
                            continue
                        }
                    }
                    if (UE.KuroStaticLibrary.IsImplementInterface(a.GetClass(), UE.BPI_CreatureInterface_C
                            .StaticClass())) {
                        n = a.GetEntityId();
                        if (this.WMa(n, e, !0)) continue
                    }
                    var s = ModelManager_1.ModelManager.SceneInteractionModel.GetEntityByActor(a);
                    if (!s || !this.WMa(s.PbDataId, e, !1)) return Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                        "Photo", 45, "拍照:视野中有物品遮挡：", ["名称：", a.GetName()]), !1
                }
            }
        return !0
    }
    static SubmitQuest(t = !1) {
        var e;
        this.IsLastChecked && (e = this.PhotoMissionFinishMap) && 0 < e.size && e.forEach((t, e) => {
            var o = this.xMa.get(e);
            o && t ? (o.BehaviorNode?.UseSubmitNode(), this.Dh1(e)) : Log_1.Log.CheckDebug() && Log_1
                .Log.Debug("Photo", 45, "拍照:提交请求但并没有完成：", ["其中第一个任务的名称：", o?.PhotoMissions ? o
                    .PhotoMissions[0]?.Description : void 0
                ])
        }), t && this.ResetPhotograph()
    }
    static SetHasTakenPhotoInThisSession() {
        this.NzC = !0
    }
    static GetEntityFinishSituation(t) {
        if (this.Missions)
            for (const e of this.Missions)
                if (e.EntityId === t) return !!e.IsOptionalFinished || e.IsFinished;
        return !1
    }
    static GetPosition2D(t) {
        var e = Global_1.Global.CharacterController,
            o = (0, puerts_1.$ref)(void 0);
        if (UE.GameplayStatics.D_ProjectWorldToScreen(e, t.ToUeVector(), o, !1)) return (0, puerts_1.$unref)(o)
    }
    static WMa(t, e, o) {
        if (e?.length) {
            if (o) {
                for (const a of e)
                    if (this.wWi(a) === t) return !0
            } else if (e.includes(t)) return !0;
            for (const n of e) {
                var i = this.xWi(n);
                if (i)
                    for (const s of i)
                        if (o) {
                            var r = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(s);
                            if (r)
                                if (this.wWi(s) === t) return !0
                        } else if (s === t) return !0
            }
        }
        return !1
    }
    static CheckHasSpecifiedFeatureForSave() {
        return FeatureRestrictionTemplate_1.FeatureRestrictionTemplate.TemplateForPioneerClient.Check()
    }
    static GetEntityOptionalFinished(t) {
        if (this.Missions)
            for (const e of this.Missions)
                if (e.EntityId === t) return e.IsOptionalFinished ?? !1;
        return !1
    }
    static GetPhotoMissionById(t) {
        if (this.Missions)
            for (const e of this.Missions)
                if (e.EntityId === t) return e
    }
    static xh1() {
        const e = new Array;
        !this.Ph1 || this.Ph1.length <= 0 ? this.wh1 = void 0 : (this.Ph1.forEach(t => {
                t = this.xMa.get(t)
                    ?.BehaviorNode;
                t && e.push(t)
            }), 0 < (this.wh1 = e)
            .length || Log_1.Log.CheckDebug() && Log_1.Log.Debug("Photo", 45, "拍照:GetNowBehaviorNodes为空"))
    }
    static GetNowBehaviorNodes() {
        return this.wh1
    }
    static GetSatisfiedTrackingPointsForNode(t) {
        return this.HzC.get(t)
    }
    static PhotographShotRequest(o, i) {
        var t = this.GetNowBehaviorNodes();
        !t || t.length <= 0 || t.forEach(t => {
            var e;
            t && ((e = Protocol_1.Aki.Protocol.ng_.create())
                .d9n = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTreeOwnerId(t
                    ?.TreeIncId), e.C9n = MathUtils_1.MathUtils.BigIntToLong(t?.TreeIncId), e.b5n =
                t?.NodeId, e.PSs = o, Net_1.Net.Call(15587, e, t => {
                    !t || t.BEs !== Protocol_1.Aki.Protocol.Q4n.KRs ? i && i(!1) : i && i(!0)
                }))
        })
    }
    static GetPointToFinishTask() {
        var e = this.GetNowBehaviorNodes();
        if (e && !(e.length <= 0)) {
            e = e[0]?.TakeTargetArray;
            if (e) {
                let t = new UE.Vector(0, 0, 0);
                for (const r of e) {
                    var o = this.GetAllCheckPoints(r.EntityId);
                    if (o && 0 !== o.length)
                        for (const a of o) {
                            var i = a.ToUeVectorOld();
                            t = t.IsZero() ? i : t.op_Addition(i)
                                .op_Division(2)
                        }
                }
                if (Log_1.Log.CheckInfo() && Log_1.Log.Info("Photo", 45, "拍照:GetPointToFinishTask", [
                        "finalPoint:", t
                    ]), !t.IsZero()) return t
            }
        }
    }
    static GetRoleMainAnimInstanceType() {
        var t = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
        return t?.Valid && (t = t.Entity.GetComponent(191)
            ?.MainAnimInstance, UE.KuroStaticLibrary.IsObjectClassByName(t, CharacterNameDefines_1
                .CharacterNameDefines.ABP_BASEROLE)) ? 0 : 1
    }
    static SetCameraLUT(t) {
        var e = ModelManager_1.ModelManager.PhotographModel.GetPhotographerStructure();
        e && e.SetCameraLUT(t)
    }
    static InitPostProcessVolBlendWeight(o = PhotographDefine_1.DEFAULT_FILTER_CONFIGID) {
        const i = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoFilterConfigById(o)
            ?.PPVName;
        ModelManager_1.ModelManager.PhotographModel.GetFilterPostProcessVolumeMap()
            .forEach((t, e) => {
                t.IsValid() && (e === i ? (e = ModelManager_1.ModelManager.PhotographModel
                    .GetFilterStrengthByFilterId(o), t.BlendWeight = e) : t.BlendWeight = 0)
            })
    }
    static SetSingleFilterStrength(t, e) {
        ModelManager_1.ModelManager.PhotographModel.SetFilterStrength(t, e);
        var t = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoFilterConfigById(t);
        t && (t = t.PPVName, t = ModelManager_1.ModelManager.PhotographModel.GetFilterPostProcessVolumeMap()
            .get(t)) && (t.BlendWeight = e)
    }
    static SetTargetActorAndSkeletalMesh() {
        this.FPo = ControllerHolder_1.ControllerHolder.CharacterController.GetActor(ModelManager_1.ModelManager
            .SceneTeamModel.GetCurrentEntity), this.FPo && (this.VPo = this.FPo.GetComponentByClass(UE
            .SkeletalMeshComponent.StaticClass()))
    }
    static PushCameraPlayerAsTarget(t) {
        var e, o, i = ModelManager_1.ModelManager.PhotographModel.GetPhotographerStructure();
        i && (t = ConfigManager_1.ConfigManager.PhotographConfig.GetUiCameraFightPhotographConfig(t.toString()),
            e = this.fEd(t.Location), o = this.gEd(t.Rotation), e && o ? (i.SetActorRotation(o), i
                .SetCameraArmTargetOffset(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .OnChangeFovByOption, t.Fov)) : Log_1.Log.CheckInfo() && Log_1.Log.Info("Photo", 71,
                "切换界面镜头时，找不到对应位置或旋转，可能是对应目标无法找到"))
    }
    static fEd(t) {
        if (this.VPo) {
            var e = this.VPo.D_K2_GetComponentToWorld();
            if (e) {
                if (this.FPo?.IsValid()) return UE.KismetMathLibrary.D_TransformLocation(e, t)
            } else Log_1.Log.CheckError() && Log_1.Log.Error("Photo", 71, "无法获得对应的Actor骨骼")
        }
    }
    static gEd(t) {
        var e;
        return this.FPo ? (e = this.FPo.D_GetTransform(), UE.KismetMathLibrary.D_TransformRotation(e, t)) : t
    }
    static CloseFightPhotographMode() {
        this.NBm || (this.NBm = !0, this.ResetCamera(), this.DPd = !1, TimerSystem_1.TimerSystem.Delay(() => {
            var t = new SeamlessTravelDefine_1.SeamlessTravelContext;
            ControllerHolder_1.ControllerHolder.SeamlessTravelController.EnableSeamlessTravel(t, !0)
                .then(t => {
                    this.ResetPhotograph(), UiManager_1.UiManager.IsViewOpen(
                        "FightPhotoResultView") && UiManager_1.UiManager.CloseView(
                        "FightPhotoResultView");
                    UiManager_1.UiManager.CloseView("FightPhotographView", () => {
                        ControllerHolder_1.ControllerHolder.SeamlessTravelController
                            .EndSeamlessTravel(), this.NBm = !1
                    })
                })
        }, 200))
    }
    static InitFightPhotoTask() {
        this.CurrentBtNode = void 0;
        var t = ModelManager_1.ModelManager.LevelPlayModel.GetTrackLevelPlayInfo()
            ?.GetCurrentActiveChildQuestNodes();
        if (t)
            for (const e of t)
                if (e instanceof TakePicturesWithTimeScaleChildQuestNode_1
                    .TakePicturesWithTimeScaleChildQuestNode) return void(this.CurrentBtNode = e);
        t = ModelManager_1.ModelManager.InstanceDungeonModel.GetInstanceDungeonInfo()
            ?.GetCurrentActiveChildQuestNodes();
        if (t)
            for (const o of t)
                if (o instanceof TakePicturesWithTimeScaleChildQuestNode_1
                    .TakePicturesWithTimeScaleChildQuestNode) return void(this.CurrentBtNode = o)
    }
    static TrySaveFightPhotoFromBuffer(t, e, o, i) {
        this.W4m() && ((t = ScreenShotManager_1.ScreenShotManager.CreateTextureFromBuffer(t, e, o, i)) ? (this
            .xPd.push(t), Log_1.Log.CheckInfo() && Log_1.Log.Info("FightPhotograph", 71, "保存战斗拍照截图成功", [
                "任务", this.xPd.length
            ]), this.DPd = !0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .NotifyBtFightPhotoTaskFinish)) : Log_1.Log.CheckError() && Log_1.Log.Error(
            "FightPhotograph", 71, "战斗拍照截图生成texture失败"))
    }
    static TrySaveFightPhoto(t, e, o) {
        this.W4m() && ((t = UE.LGUIBPLibrary.CreateTexture2DFromColors(t, e, o)) ? (this.xPd.push(t), Log_1.Log
            .CheckInfo() && Log_1.Log.Info("FightPhotograph", 71, "保存战斗拍照截图成功", ["任务", this.xPd
            .length]), this.DPd = !0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .NotifyBtFightPhotoTaskFinish)) : Log_1.Log.CheckError() && Log_1.Log.Error(
            "FightPhotograph", 71, "战斗拍照截图生成texture失败"))
    }
    static async ChangeNpcFace() {
        if (this.CheckIfInEntityCamera()) {
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.AddEntity, this.GUe);
            var t = ModelManager_1.ModelManager.CreatureModel.GetAllEntities();
            if (t && 0 !== t.length) {
                var e = [];
                for (const o of t) e.push(this.Etp(o));
                await Promise.all(e)
            }
        }
    }
    static async Etp(e) {
        if (!ModelManager_1.ModelManager.PhotographModel.NpcFaceSet.has(e.PbDataId)) {
            var t = Global_1.Global.BaseCharacter?.CharacterActorComponent?.ActorLocationProxy;
            if (t) {
                var o = e.Entity;
                if (o?.IsInit) {
                    const i = o.GetComponent(3);
                    o = o.GetComponent(0);
                    if (i && o) {
                        o = o.GetModelComponent()
                            ?.PerformanceFaceSkeletalMeshPath;
                        if (o) {
                            t = Vector_1.Vector.DistSquared(t, i.ActorLocationProxy);
                            if (!(t > ModelManager_1.ModelManager.PhotographModel.ChangeNpcFaceRangeSquared)) {
                                const r = new CustomPromise_1.CustomPromise;
                                ResourceSystem_1.ResourceSystem.LoadAsync(o, UE.SkeletalMesh, t => {
                                    this.CheckIfInEntityCamera() && t?.IsValid() && (i.SwitchFace(!0,
                                        t), ModelManager_1.ModelManager.PhotographModel.NpcFaceSet
                                        .add(e.PbDataId)), r.SetResult()
                                }), await r.Promise
                            }
                        }
                    }
                }
            }
        }
    }
    static ResetNpcFace() {
        for (const e of ModelManager_1.ModelManager.PhotographModel.NpcFaceSet) {
            var t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e)
                ?.Entity;
            t && t.GetComponent(3)
                ?.SwitchFace(!1)
        }
        ModelManager_1.ModelManager.PhotographModel.NpcFaceSet.clear(), EventSystem_1.EventSystem.Has(
            EventDefine_1.EEventName.AddEntity, this.GUe) && EventSystem_1.EventSystem.Remove(EventDefine_1
            .EEventName.AddEntity, this.GUe)
    }
    static W4m() {
        return !!this.CheckIfInFightPhotographCamera() && !this.DPd && !!this.IsSatisfyAllConditions()
    }
    static IsSatisfyAllConditions() {
        return !!(this.CurrentBtNode && (this.IsIgnoreAllCondition || this.CurrentBtNode.InProgress &&
            ModelManager_1.ModelManager.FightPhotoModel.CheckRoleInCamera(this.CurrentBtNode
                .PhotographCondition) && ModelManager_1.ModelManager.FightPhotoModel
            .CheckCameraCondition(this.CurrentBtNode.CameraCondition) && ModelManager_1.ModelManager
            .FightPhotoModel.CheckPhotographCondition(this.CurrentBtNode.PhotographCondition)))
    }
    static IsFinishCurrentBtNode() {
        return !!this.CheckIfInFightPhotographCamera() && this.DPd
    }
    static GetSavedFightPhotos() {
        return this.xPd
    }
    static ClearAllSavedFightPhotos() {
        this.xPd = []
    }
    static IsFightPhotoCanSettle() {
        return !!this.CheckIfInFightPhotographCamera() && 3 === this.xPd.length
    }
    static Ah1(t, e) {
        if (!t || !e) return !1;
        if (t.length !== e.length) return !1;
        let o = !0;
        return t.forEach(t => {
            e.includes(t) || (o = !1)
        }), o
    }
    static CheckIfInNormalCamera() {
        return 0 === this.CameraCaptureType
    }
    static CheckIfInEntityCamera() {
        return 1 === this.CameraCaptureType
    }
    static CheckIfInTogetherCamera() {
        return 2 === this.CameraCaptureType
    }
    static CheckIfInFightPhotographCamera() {
        return 3 === this.CameraCaptureType
    }
}
exports.PhotographController = PhotographController, (_a = PhotographController)
    .AWi = [], PhotographController.EWi = void 0, PhotographController.TWi = void 0, PhotographController.IWi = void 0,
    PhotographController.CameraCaptureType = 0, PhotographController.uWi = void 0, PhotographController.xMa = new Map,
    PhotographController.PhotoMissionFinishMap = new Map, PhotographController.NzC = !1, PhotographController.Missions =
    void 0, PhotographController.wh1 = void 0, PhotographController.IsLastChecked = !1, PhotographController.AMa = !1,
    PhotographController.cWi = !1, PhotographController.XTn = !1, PhotographController.mWi = void 0,
    PhotographController.Ph1 = void 0, PhotographController.MaxFov = void 0, PhotographController.MinFov = void 0,
    PhotographController.UMa = !1, PhotographController.b1n = !1, PhotographController.tdu = !1, PhotographController
    .jzC = new PhotographNodeChecker_1.PhotographNodeChecker, PhotographController.HzC = new Map, PhotographController
    .WFa = !1, PhotographController.NWi = new UE.FName("EntityPhotoIgnore"), PhotographController.PhotoTargets = void 0,
    PhotographController.p_m = !1, PhotographController.v_m = void 0, PhotographController.TogetherCameraFov = void 0,
    PhotographController.$Ct = () => {
        _a.V01()
    }, PhotographController.Gre = () => {
        _a.V01()
    }, PhotographController.CWi = () => {
        _a.V01()
    }, PhotographController.gWi = () => {
        _a.V01()
    }, PhotographController.pWi = () => {
        ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("NotAllowOpenPhotograph"), Log_1
            .Log.CheckInfo() && Log_1.Log.Info("Photo", 45, "无法拍照:不在使用范围内")
    }, PhotographController.xie = (t, e) => {
        _a.ClosePhotograph()
    }, PhotographController.Jze = t => {
        _a.ClosePhotograph()
    }, PhotographController.nYp = (t, e) => {
        if (0 !== e) {
            var o, i, r, a, n = ModelManager_1.ModelManager.PhotographModel.GetPhotographerStructure();
            if (n)
                if (!(UiManager_1.UiManager.IsViewShow("PhotographSetupView") || UiManager_1.UiManager.IsViewShow(
                        "PhotoSaveView") || UiManager_1.UiManager.IsViewShow("FightPhotoSaveView")))
                    if (1 !== _a.CameraCaptureType || !UiManager_1.UiManager.IsViewShow("PhotoSaveView")) return _a
                        .CheckIfInFightPhotographCamera() ? !(a = ConfigManager_1.ConfigManager.PhotographConfig
                            .GetFightPhotoSetupConfigById(3)) || (r = ModelManager_1.ModelManager.FightPhotoModel,
                            o = Math.round(a.ValueRange[0]), i = Math.round(a.ValueRange[1]), r = r
                            .GetFightPhotoSetupOption(3) ?? a.ValueRange[2], (a = MathUtils_1.MathUtils.Clamp(Math
                                .round(r + e), o, i)) === Math.round(r)) ? void 0 : (_a
                            .SetFightPhotographSetupOption(3, a), void EventSystem_1.EventSystem.Emit(EventDefine_1
                                .EEventName.OnSyncFightPhotoTiltAngle, a)) : void n.MoveForward(e)
        }
    }, PhotographController.vWi = (t, e) => {
        var o;
        0 === e || !(o = ModelManager_1.ModelManager.PhotographModel.GetPhotographerStructure()) || UiManager_1
            .UiManager.IsViewShow("PhotographSetupView") || UiManager_1.UiManager.IsViewShow("PhotoSaveView") ||
            UiManager_1.UiManager.IsViewShow("FightPhotoSaveView") || 1 === _a.CameraCaptureType && UiManager_1
            .UiManager.IsViewShow("PhotoSaveView") || (1 === _a.CameraCaptureType ? o.AddCameraArmPitchInput(e) : o
                .MoveUp(e))
    }, PhotographController.MWi = (t, e) => {
        var o;
        0 === e || !(o = ModelManager_1.ModelManager.PhotographModel.GetPhotographerStructure()) || UiManager_1
            .UiManager.IsViewShow("PhotographSetupView") || UiManager_1.UiManager.IsViewShow("PhotoSaveView") ||
            UiManager_1.UiManager.IsViewShow("FightPhotoSaveView") || 1 === _a.CameraCaptureType && UiManager_1
            .UiManager.IsViewShow("PhotoSaveView") || (1 === _a.CameraCaptureType ? o.AddCameraArmYawInput(e) : o
                .MoveRight(e))
    }, PhotographController.q8i = (t, e) => {
        var o;
        0 === e || !(o = ModelManager_1.ModelManager.PhotographModel.GetPhotographerStructure()) || !Info_1.Info
            .IsInGamepad() || UiManager_1.UiManager.IsViewShow("PhotographSetupView") || UiManager_1.UiManager
            .IsViewShow("PhotoSaveView") || UiManager_1.UiManager.IsViewShow("FightPhotoSaveView") || 1 === _a
            .CameraCaptureType && UiManager_1.UiManager.IsViewShow("PhotoSaveView") || o.AddCameraArmPitchInput(-e)
    }, PhotographController.G8i = (t, e) => {
        var o;
        0 === e || !(o = ModelManager_1.ModelManager.PhotographModel.GetPhotographerStructure()) || !Info_1.Info
            .IsInGamepad() || UiManager_1.UiManager.IsViewShow("PhotographSetupView") || UiManager_1.UiManager
            .IsViewShow("PhotoSaveView") || UiManager_1.UiManager.IsViewShow("FightPhotoSaveView") || 1 === _a
            .CameraCaptureType && UiManager_1.UiManager.IsViewShow("PhotoSaveView") || o.AddCameraArmYawInput(e)
    }, PhotographController.QFa = (t, e) => {
        _a.HFa(_a.b1n), _a.jFa(_a.WFa)
    }, PhotographController.nye = () => {
        _a.V01()
    }, PhotographController.UWi = (t, e) => {
        e && _a.ClosePhotograph()
    }, PhotographController.Woh = () => {
        var t;
        _a.mWi?.IsValid() && (_a.mWi.ActorsToIgnore.Empty(), (t = ControllerHolder_1.ControllerHolder
                .RoleTriggerController.GetMyRolePhysicInteract())
            ?.IsValid()) && _a.mWi.ActorsToIgnore.Add(t)
    }, PhotographController.SCg = (t, e, o, i, r) => {
        i = ModelManager_1.ModelManager.FragmentMemoryModel.GetTopicDataById(i);
        PhotographController.ScreenShot({
            ScreenShot: t,
            PrepareFullScreenShot: e,
            IsHiddenBattleView: o,
            HandBookPhotoData: void 0,
            GachaData: void 0,
            FragmentMemory: i?.GetCollectDataList()[r],
            RoleSkinData: void 0
        })
    }, PhotographController.Kue = (t, e) => {
        e || (e = ModelManager_1.ModelManager.PhotographModel.PlayMontageEntity)
            ?.Valid && e.Entity.GetComponent(191)
            .MainAnimInstance.Montage_Play(t)
    }, PhotographController.FPo = void 0, PhotographController.VPo = void 0, PhotographController.NBm = !1,
    PhotographController.xPd = [], PhotographController.DPd = !1, PhotographController.CurrentBtNode = void 0,
    PhotographController.IsIgnoreAllCondition = !1, PhotographController.GUe = (t, e, o) => {
        _a.Etp(e)
    };
//# sourceMappingURL=PhotographController.js.map
