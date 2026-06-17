"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FilterCameraComponent = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../../Core/Common/Info"),
    Log_1 = require("../../../../../Core/Common/Log"),
    CommonDefine_1 = require("../../../../../Core/Define/CommonDefine"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    Global_1 = require("../../../../Global"),
    GlobalData_1 = require("../../../../GlobalData"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiTimeDilation_1 = require("../../../../Ui/Base/UiTimeDilation"),
    UiLayerType_1 = require("../../../../Ui/Define/UiLayerType"),
    TouchFingerManager_1 = require("../../../../Ui/TouchFinger/TouchFingerManager"),
    UiLayer_1 = require("../../../../Ui/UiLayer"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    PhotographDefine_1 = require("../../../Photograph/PhotographDefine"),
    UiCameraPostEffectComponent_1 = require("../../../UiCamera/UiCameraComponent/UiCameraPostEffectComponent"),
    UiCameraManager_1 = require("../../../UiCamera/UiCameraManager"),
    UiCameraPhotographerStructure_1 = require("../../../UiCamera/UiCameraStructure/UiCameraPhotographerStructure");
class FilterCameraComponent {
    constructor(e, t) {
        this.LastMoveVector = void 0, this.EWi = void 0, this.IWi = void 0, this.TWi = void 0, this.WDe = void 0,
            this.UiCameraPhotographerStructure = void 0, this.PhotographOptionMap = new Map, this.EntityDisableId =
            0, this.SetDisableEntity = void 0, this.AWi = [], this.CameraRotationLock = !1, this.Ycu = void 0, this
            .UWi = (e, t) => {
                t && UiManager_1.UiManager.IsViewOpen(this.WDe) && UiManager_1.UiManager.CloseView(this.WDe)
            }, this.OnDragMoved = e => {
                var t, i;
                1 < TouchFingerManager_1.TouchFingerManager.GetTouchFingerCount() || (e = e.pointerPosition, this
                    .LastMoveVector && (t = (e.Y - this.LastMoveVector.Y) * this.ControlCameraRate, i = (this
                            .LastMoveVector.X - e.X) * this.ControlCameraRate, this
                        .UiCameraPhotographerStructure?.AddCameraArmPitchInput(-t), this
                        .UiCameraPhotographerStructure?.AddCameraArmYawInput(-i)), this.LastMoveVector = e)
            }, this.OnOpenView = void 0, this.OnDragBegin = () => {
                this.CameraRotationLock = !0
            }, this.OnDragEnded = () => {
                this.LastMoveVector = void 0, this.CameraRotationLock = !1
            }, this.OnInputUiLookUp = (e, t) => {
                !Info_1.Info.IsInGamepad() || UiManager_1.UiManager.IsViewOpen("HelpView") || 0 !== t && this
                    .UiCameraPhotographerStructure?.AddCameraArmPitchInput(-t)
            }, this.OnInputUiTurn = (e, t) => {
                !Info_1.Info.IsInGamepad() || UiManager_1.UiManager.IsViewOpen("HelpView") || 0 !== t && this
                    .UiCameraPhotographerStructure?.AddCameraArmYawInput(t)
            }, this.OnOpenView = e, this.WDe = t
    }
    get ControlCameraRate() {
        return void 0 === this.Ycu && (this.Ycu = CommonParamById_1.configCommonParamById.GetIntConfig(
            "ControlCameraRate") / CommonDefine_1.PERCENTAGE_FACTOR), this.Ycu
    }
    async TryOpenPhotograph() {
        if (!this.$ha()) return !1;
        if (this.EWi = this.yWi(), !this.EWi) return !1;
        if (this.IWi = this.GetFightCameraActor(), !this.IWi) return !1;
        this.js1(), this.c$e(), await this.OMa(), this.Vcu(), UE.KismetSystemLibrary.ExecuteConsoleCommand(
            GlobalData_1.GlobalData.World, "r.Kuro.KuroScreenFilterFrame 5"), UiLayer_1.UiLayer.SetLayerActive(
            UiLayerType_1.ELayerType.HUD, !1), UiTimeDilation_1.UiTimeDilation.AddWaitSetTimeDilationTag(
            "FilterCameraComponent");
        var e = await this.OnOpenView?.();
        return await this.Wcu(), void 0 !== e
    }
    ClosePhotograph() {
        this.x5_(), this.U5_(), UiTimeDilation_1.UiTimeDilation.DeleteWaitSetTimeDilationTag(
            "FilterCameraComponent"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData
            .World, "r.Kuro.KuroScreenFilterFrame 60"), UiLayer_1.UiLayer.SetLayerActive(UiLayerType_1
            .ELayerType.HUD, !0)
    }
    ResetPhotograph() {
        this.x5_(), this.U5_()
    }
    x5_() {
        this.IWi = void 0, this.EWi = void 0, this.TWi = void 0
    }
    U5_() {
        UiCameraManager_1.UiCameraManager.Destroy(PhotographDefine_1.PHOTOGRAPH_CAMERA_BLEND_OUT), this
            .UiCameraPhotographerStructure = void 0, this.Xgu(), this.PhotographOptionMap.clear(), this
            .RemoveEntityEvents();
        this.DWi()
            .SetIsDitherEffectEnable(!0);
        var e = Global_1.Global.BaseCharacter;
        void 0 === e || ControllerHolder_1.ControllerHolder.SeamlessTravelController
            .WasRoleEntityInSeamlessTraveling(e.CharacterActorComponent?.Entity) || e?.SetDitherEffect(0, 1)
    }
    RemoveEntityEvents() {
        for (const e of this.AWi) e.EndTask();
        this.AWi.length = 0
    }
    async OMa() {
        await ControllerHolder_1.ControllerHolder.LevelLoadingController.WaitOpenLoading(11, 3,
            "FilterCameraComponent", .5)
    }
    async Wcu() {
        await ControllerHolder_1.ControllerHolder.LevelLoadingController.WaitCloseLoading(11,
                "FilterCameraComponent", .5), ControllerHolder_1.ControllerHolder.LevelLoadingController
            .CloseLoading(0, "FilterCameraComponent")
    }
    js1() {
        Global_1.Global.BaseCharacter && ModelManager_1.ModelManager.CreatureModel.GetEntityById(Global_1.Global
                .BaseCharacter.EntityId)
            ?.Entity?.GetComponent(69)
            ?.InterruptAutoMoving("打开眼保护界面")
    }
    c$e() {
        this.RWi(1996802261, this.UWi), this.RWi(40422668, this.UWi), this.RWi(855966206, this.UWi)
    }
    RWi(e, t) {
        var i = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
        i?.Valid && i.Entity?.Valid && (i = i.Entity.GetComponent(221)
            .ListenForTagAddOrRemove(e, t), this.AWi.push(i))
    }
    $ha() {
        var e, t = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
        return !(!t?.Valid || (ModelManager_1.ModelManager.PlotModel.IsInPlot ? (ControllerHolder_1.ControllerHolder
            .ScrollingTipsController.ShowTipsByTextId("GlobalFliterOpenTips"), Log_1.Log.CheckInfo() &&
            Log_1.Log.Info("Photo", 45, "无法设置滤镜:在剧情中"), 1) : !(e = t.Entity.GetComponent(221)) || (e
            .HasTag(40422668) ? (ControllerHolder_1.ControllerHolder.ScrollingTipsController
                .ShowTipsByTextId("GlobalFliterOpenTips"), Log_1.Log.CheckInfo() && Log_1.Log.Info(
                    "Photo", 45, "无法设置滤镜:在空中"), 1) : e.HasTag(855966206) ? (ControllerHolder_1
                .ControllerHolder.ScrollingTipsController.ShowTipsByTextId("GlobalFliterOpenTips"),
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Photo", 45, "无法设置滤镜:在水中"), 1) : e.HasTag(
                504239013) ? (ControllerHolder_1.ControllerHolder.ScrollingTipsController
                .ShowTipsByTextId("GlobalFliterOpenTips"), Log_1.Log.CheckInfo() && Log_1.Log.Info(
                    "Photo", 45, "无法设置滤镜:在攀爬"), 1) : e.HasTag(1996802261) ? (ControllerHolder_1
                .ControllerHolder.ScrollingTipsController.ShowTipsByTextId("GlobalFliterOpenTips"),
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Photo", 45, "无法设置滤镜:在战斗中"), 1) : e.HasTag(-
                1371021686) ? (ControllerHolder_1.ControllerHolder.ScrollingTipsController
                .ShowTipsByTextId("GlobalFliterOpenTips"), Log_1.Log.CheckInfo() && Log_1.Log.Info(
                    "Photo", 45, "无法设置滤镜:在技能中"), 1) : e.HasTag(525255941) ? (ControllerHolder_1
                .ControllerHolder.ScrollingTipsController.ShowTipsByTextId("GlobalFliterOpenTips"),
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Photo", 45, "无法设置滤镜:在驾驶载具"), 1) : UiManager_1
            .UiManager.IsViewOpen("FilterSettingView") || UiManager_1.UiManager.IsViewOpen(
                "EyeProtectView") ? (ControllerHolder_1.ControllerHolder.ScrollingTipsController
                .ShowTipsByTextId("GlobalFliterOpenTips"), Log_1.Log.CheckInfo() && Log_1.Log.Info(
                    "Photo", 45, "无法设置滤镜:已经在滤镜界面"), 1) : ModelManager_1.ModelManager.SceneTeamModel
            .IsPhantomTeam ? (ControllerHolder_1.ControllerHolder.ScrollingTipsController
                .ShowTipsByTextId("GlobalFliterOpenTips"), Log_1.Log.CheckInfo() && Log_1.Log.Info(
                    "Photo", 45, "无法设置滤镜:在声骸编队"), 1) : !t.Entity.GetComponent(191)
            ?.MainAnimInstance && (ControllerHolder_1.ControllerHolder.ScrollingTipsController
                .ShowTipsByTextId("GlobalFliterOpenTips"), Log_1.Log.CheckInfo() && Log_1.Log.Info(
                    "Photo", 45, "无法设置滤镜:实体状态机找不到"), 1))))
    }
    Vcu() {
        var e, t, i;
        this.EWi = this.yWi(), this.EWi && (this.IWi = this.GetFightCameraActor(), this.IWi) && (this.TWi = this
            .LWi(), this.DWi()
            .SetIsDitherEffectEnable(!1), (e = Global_1.Global.BaseCharacter)
            ?.SetDitherEffect(1, 1), e = e?.Mesh.D_GetSocketLocation(PhotographDefine_1.SPAWN_SOCKET_NAME), t =
            this.IWi.D_GetTransform(), i = this.Kgu(e, t.GetRotation(), t.GetScale3D()), this.TWi.FocusSettings
            .ManualFocusDistance = PhotographDefine_1.DEFAULT_MANUAL_FOCUS_DISTANCE, i?.SetPlayerSourceLocation(
                e), i?.SetCameraInitializeTransform(t), i?.SetFov(PhotographDefine_1.DEFAULT_FOV), this
            .UiCameraPhotographerStructure = i, UiCameraManager_1.UiCameraManager.Get()
            .Enter(.5), this.jcu())
    }
    jcu() {
        for (const i of ConfigManager_1.ConfigManager.PhotographConfig.GetAllPhotoSetupConfig()) {
            let e = -1;
            var t = i.Type;
            0 === t ? e = i.DefaultOptionIndex : 1 === t && (e = i.ValueRange[2]), this.Hcu(i.ValueType, e)
        }
    }
    Hcu(e, t) {
        switch (this.PhotographOptionMap.set(e, t), e) {
            case 3:
                var i;
                1 === t ? (r = this.PhotographOptionMap.get(4), i = this.PhotographOptionMap.get(5), this.TWi
                    .FocusSettings.ManualFocusDistance = r, this.TWi.CurrentAperture = i) : (this.TWi
                    .FocusSettings.ManualFocusDistance = PhotographDefine_1.DEFAULT_FOCAL_LENTGH, this.TWi
                    .CurrentAperture = PhotographDefine_1.DEFAULT_APERTURE);
                break;
            case 4:
                1 === this.PhotographOptionMap.get(3) && (this.TWi.FocusSettings.ManualFocusDistance = t);
                break;
            case 5:
                1 === this.PhotographOptionMap.get(3) && (this.TWi.CurrentAperture = t);
                break;
            case 0:
                var r = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
                1 === t ? this.wvl(r, !0) : this.wvl(r, !1)
        }
    }
    yWi() {
        var e = ControllerHolder_1.ControllerHolder.CameraController.MainModel.WidgetCamera;
        if (e) {
            e = e.GetComponent(12);
            if (e.Valid) return e.CineCamera
        }
    }
    GetFightCameraActor() {
        var e = ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera;
        if (e) {
            e = e.GetComponent(4);
            if (e.Valid) return e.CameraActor
        }
    }
    LWi() {
        var e = this.EWi;
        if (e?.IsValid()) return e.GetCineCameraComponent()
    }
    DWi() {
        var e = ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera;
        if (e) return e.GetComponent(5)
    }
    Kgu(e, t, i) {
        var r = new UE.TransformDouble,
            e = (r.SetLocation(e), r.SetRotation(t), r.SetScale3D(i), UiCameraManager_1.UiCameraManager.Get()),
            t = e.PushStructure(UiCameraPhotographerStructure_1.UiCameraPhotographerStructure);
        return t.SetActorTransform(r), e.GetUiCameraComponent(UiCameraPostEffectComponent_1
                .UiCameraPostEffectComponent)
            .SetCameraFocalDistance(PhotographDefine_1.DEFAULT_MANUAL_FOCUS_DISTANCE), t
    }
    wvl(e, t) {
        e?.Valid && e.Entity?.Valid && e.Entity.Active !== t && (t ? this.SetDisableEntity && e.Id === this
            .SetDisableEntity.Id ? (e.Entity.Enable(this.EntityDisableId,
                    "FilterCameraComponent.SetEntityEnable"), this.EntityDisableId = void 0, this
                .SetDisableEntity = void 0) : this.Xgu() : (this.SetDisableEntity && this.Xgu(), this
                .SetDisableEntity = e, this.EntityDisableId = e.Entity.Disable(
                    "[FilterCameraComponent.SetEntityEnable] bEnable为false")))
    }
    Xgu() {
        this.SetDisableEntity && this.SetDisableEntity.Entity?.Enable(this.EntityDisableId,
                "FilterCameraComponent.ResetEntityEnable"), this.EntityDisableId = void 0, this.SetDisableEntity =
            void 0
    }
}
exports.FilterCameraComponent = FilterCameraComponent;
//# sourceMappingURL=FilterCameraComponent.js.map
