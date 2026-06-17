"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhotographView = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    AudioSystem_1 = require("../../../../Core/Audio/AudioSystem"),
    CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    Info_1 = require("../../../../Core/Common/Info"),
    Log_1 = require("../../../../Core/Common/Log"),
    CommonDefine_1 = require("../../../../Core/Define/CommonDefine"),
    CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../Core/Net/Net"),
    ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    Rotator_1 = require("../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    Global_1 = require("../../../Global"),
    GlobalData_1 = require("../../../GlobalData"),
    SimpleLevelSequenceActor_1 = require("../../../LevelGamePlay/StaticScene/SimpleLevelSequenceActor"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    RefCompDefine_1 = require("../../../NewWorld/SceneItem/RefCompController/RefCompDefine"),
    RedDotController_1 = require("../../../RedDot/RedDotController"),
    UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase"),
    UiTimeDilation_1 = require("../../../Ui/Base/UiTimeDilation"),
    UiLayerType_1 = require("../../../Ui/Define/UiLayerType"),
    InputDistributeController_1 = require("../../../Ui/InputDistribute/InputDistributeController"),
    InputMappingsDefine_1 = require("../../../Ui/InputDistribute/InputMappingsDefine"),
    TouchFingerDefine_1 = require("../../../Ui/TouchFinger/TouchFingerDefine"),
    TouchFingerManager_1 = require("../../../Ui/TouchFinger/TouchFingerManager"),
    UiLayer_1 = require("../../../Ui/UiLayer"),
    UiManager_1 = require("../../../Ui/UiManager"),
    UiCameraManager_1 = require("../../UiCamera/UiCameraManager"),
    PhotographController_1 = require("../PhotographController"),
    PhotographDefine_1 = require("../PhotographDefine"),
    FightPhotoOptionPanel_1 = require("./Item/FightPhotoOptionPanel"),
    PhotographEntityPanel_1 = require("./PhotographEntityPanel"),
    CHANGE_FOV_INTERVAL = 100;
class PhotographView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.vQi = void 0, this.SQi = void 0, this.yQi = 0, this.IQi = void 0, this.PYe =
            new UE.Vector2D(0, 0), this.TQi = new UE.Vector2D(0, 0), this.A$e = new UE.Vector2D(1, -1), this
            .LQi = new UE.Vector2D(0, 0), this.DQi = new UE.Vector2D(0, 0), this.RQi = new UE.Vector2D(0, 0),
            this.cSl = !1, this.mSl = !0, this.BQd = PhotographDefine_1.MIN_FOV, this.kQd = PhotographDefine_1
            .MAX_FOV, this.Phm = 1, this.$2_ = void 0, this.SEd = void 0, this.mJC = [], this.N8i = t => {
                0 !== t.scrollAxisValue && this.AQi(t.scrollAxisValue * this.Phm)
            }, this.O8i = (t, e) => {
                0 !== e && Info_1.Info.IsInGamepad() && this.AQi(-e)
            }, this.k8i = (t, e) => {
                0 !== e && Info_1.Info.IsInGamepad() && this.AQi(-e)
            }, this.Eqt = (t, e) => {
                e = e.TouchType, t = Number(t);
                2 === e && this.Egt(t)
            }, this.xQi = t => {
                this.PlaySequence(t ? "PhotoSetting_In" : "PhotoSetting_Out")
            }, this.NEl = () => {
                this.dSl(!0)
            }, this.Igt = () => {
                PhotographController_1.PhotographController.CheckIfInEntityCamera() ? ModelManager_1
                    .ModelManager.PhotographModel.UpValue = -1 : ModelManager_1.ModelManager.PhotographModel
                    .UpValue = 1
            }, this.Tgt = () => {
                ModelManager_1.ModelManager.PhotographModel.UpValue = 0, PhotographController_1
                    .PhotographController.SetIsLineTraceBlock(!1)
            }, this.Sgt = () => {
                PhotographController_1.PhotographController.CheckIfInEntityCamera() ? ModelManager_1
                    .ModelManager.PhotographModel.UpValue = 1 : ModelManager_1.ModelManager.PhotographModel
                    .UpValue = -1
            }, this.ygt = () => {
                ModelManager_1.ModelManager.PhotographModel.UpValue = 0, PhotographController_1
                    .PhotographController.SetIsLineTraceBlock(!1)
            }, this.Lgt = () => {
                PhotographController_1.PhotographController.CheckIfInEntityCamera() ? ModelManager_1
                    .ModelManager.PhotographModel.RightValue = 1 : ModelManager_1.ModelManager.PhotographModel
                    .RightValue = -1
            }, this.Dgt = () => {
                ModelManager_1.ModelManager.PhotographModel.RightValue = 0, PhotographController_1
                    .PhotographController.SetIsLineTraceBlock(!1)
            }, this.Rgt = () => {
                PhotographController_1.PhotographController.CheckIfInEntityCamera() ? ModelManager_1
                    .ModelManager.PhotographModel.RightValue = -1 : ModelManager_1.ModelManager.PhotographModel
                    .RightValue = 1
            }, this.Ugt = () => {
                ModelManager_1.ModelManager.PhotographModel.RightValue = 0, PhotographController_1
                    .PhotographController.SetIsLineTraceBlock(!1)
            }, this.PBp = () => {
                PhotographController_1.PhotographController.CheckIfInEntityCamera() ? ModelManager_1
                    .ModelManager.PhotographModel.ForwardValue = -1 : ModelManager_1.ModelManager
                    .PhotographModel.ForwardValue = 1
            }, this.ABp = () => {
                ModelManager_1.ModelManager.PhotographModel.ForwardValue = 0, PhotographController_1
                    .PhotographController.SetIsLineTraceBlock(!1)
            }, this.UBp = () => {
                PhotographController_1.PhotographController.CheckIfInEntityCamera() ? ModelManager_1
                    .ModelManager.PhotographModel.ForwardValue = 1 : ModelManager_1.ModelManager.PhotographModel
                    .ForwardValue = -1
            }, this.DBp = () => {
                ModelManager_1.ModelManager.PhotographModel.ForwardValue = 0, PhotographController_1
                    .PhotographController.SetIsLineTraceBlock(!1)
            }, this.BQi = (t, e = 0) => {
                var o;
                PhotographController_1.PhotographController.CheckIfInEntityCamera() ? PhotographController_1
                    .PhotographController.MinFov && PhotographController_1.PhotographController.MaxFov && (o =
                        MathUtils_1.MathUtils.RangeClamp(t, PhotographController_1.PhotographController.MinFov
                            .Value, PhotographController_1.PhotographController.MaxFov.Value,
                            PhotographController_1.PhotographController.MaxFov.Value, PhotographController_1
                            .PhotographController.MinFov.Value), PhotographController_1.PhotographController
                        .SetFov(o)) : (ModelManager_1.ModelManager.PhotographModel.GetPhotographerStructure()
                        ?.GetFov(), o = MathUtils_1.MathUtils.RangeClamp(t, this.BQd, this.kQd, this.kQd, this
                            .BQd), PhotographController_1.PhotographController.SetFov(o))
            }, this.bQi = t => {
                if (this.cSl = !0, !(1 < TouchFingerManager_1.TouchFingerManager.GetTouchFingerCount())) {
                    t = t.pointerPosition;
                    if (this.SQi) {
                        var e = ModelManager_1.ModelManager.PhotographModel.GetPhotographerStructure();
                        if (!e) return;
                        var o = (t.Y - this.SQi.Y) * this.yQi,
                            i = (this.SQi.X - t.X) * this.yQi;
                        e.AddCameraArmPitchInput(-o), e.AddCameraArmYawInput(-i)
                    }
                    this.SQi = t
                }
            }, this.Pgt = () => {
                this.cSl = !1
            }, this.xgt = () => {
                this.SQi = void 0, PhotographController_1.PhotographController.SetIsLineTraceBlock(!1), this
                    .cSl || this.dSl(!0)
            }, this.qQi = () => {
                this.GQi(), this.vQi = TimerSystem_1.GameplayTimerSystem.Forever(this.NQi, CHANGE_FOV_INTERVAL)
            }, this.OQi = () => {
                this.GQi()
            }, this.kQi = () => {
                this.GQi(), this.vQi = TimerSystem_1.GameplayTimerSystem.Forever(this.FQi, CHANGE_FOV_INTERVAL)
            }, this.VQi = () => {
                this.GQi()
            }, this.NQi = () => {
                this.AQi(1)
            }, this.FQi = () => {
                this.AQi(-1)
            }, this.HQi = () => {
                this.AQi(1)
            }, this.jQi = () => {
                this.AQi(-1)
            }, this.WQi = () => {
                var t, e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
                e?.Valid && e?.Entity ? (e = e.Entity.CheckGetComponent(0)) && (t = PhotographController_1
                    .PhotographController.GetRoleMainAnimInstanceType(), UiManager_1.UiManager.OpenView(
                        "PhotographSetupView", {
                            PhotoSetupMode: 1,
                            SkinId: e.GetSkinId(),
                            RoleAnimType: t
                        })) : Log_1.Log.CheckError() && Log_1.Log.Error("Photograph", 58, "场景队伍数据当前实体为空")
            }, this.Ixi = () => {
                PhotographController_1.PhotographController.ResetCamera(), this.SetCameraFov()
            }, this.KQi = () => {
                UiManager_1.UiManager.IsViewOpen("PhotographSetupView") && UiManager_1.UiManager.CloseView(
                        "PhotographSetupView"), PhotographController_1.PhotographController
                    .SetHasTakenPhotoInThisSession(), Net_1.Net.Send(22282, Protocol_1.Aki.Protocol._Zn
                    .create()), PhotographController_1.PhotographController.ScreenShot({
                        ScreenShot: !0,
                        PrepareFullScreenShot: !0,
                        IsHiddenBattleView: !1,
                        HandBookPhotoData: void 0,
                        GachaData: void 0,
                        FragmentMemory: void 0,
                        RoleSkinData: void 0
                    })
            }, this.OnBackButtonClicked = () => {
                PhotographController_1.PhotographController.ClosePhotograph()
            }, this.CSl = () => {
                this.dSl(!1)
            }, this.XQi = () => {
                this.UiViewSequence.PlaySequence("ShowChanging"), this.UiViewSequence.PlaySequence("Loop"),
                    AudioSystem_1.AudioSystem.PostEvent("play_ui_camera_task")
            }, this.$Qi = (t, e, o) => {
                t = this.IQi.GetInfoItemByDesc(t);
                t && this.YQi(t, e)
            }, this.Bh1 = () => {
                PhotographController_1.PhotographController.IsLastChecked && (this.UiViewSequence
                    .StopSequenceByKey("Loop"), this.UiViewSequence.SequencePlayReverseByKey("ShowChanging",
                        !1))
            }, this.Thl = t => {
                var e = this.IQi.GetInfoItemByDesc(t);
                e && this.Lhl(e, t)
            }, this.MEd = t => {
                this.SetCameraFov(t)
            }, this.sVd = () => {
                this.SEd?.RefreshTip()
            }, this.$Ge = t => {
                "FightPhotoResultView" === t && (ControllerHolder_1.ControllerHolder.PhotographController
                    .InitFightPhotoTask(), this.SEd?.RefreshCondition(), this.SEd?.SetTipVisible(!1))
            }, this.xQe = () => {
                var t = Global_1.Global.CharacterController,
                    e = (0, puerts_1.$ref)(void 0),
                    o = (0, puerts_1.$ref)(void 0),
                    t = (t.GetViewportSize(e, o), (0, puerts_1.$unref)(e)),
                    e = (0, puerts_1.$unref)(o),
                    o = (this.PYe.Set(t, e), UiLayer_1.UiLayer.UiRootItem);
                o && (this.DQi.Set(o.GetWidth(), o.GetHeight()), this.TQi.Set(.5 * -o.GetWidth(), .5 * -o
                    .GetHeight()))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIButtonComponent],
            [2, UE.UIButtonComponent],
            [3, UE.UIButtonComponent],
            [4, UE.UIButtonComponent],
            [5, UE.UIButtonComponent],
            [6, UE.UISprite],
            [7, UE.UIButtonComponent],
            [8, UE.UIButtonComponent],
            [9, UE.UIButtonComponent],
            [10, UE.UISliderComponent],
            [11, UE.UIItem],
            [12, UE.UIItem],
            [13, UE.UIDraggableComponent],
            [14, UE.UIButtonComponent],
            [15, UE.UIItem],
            [16, UE.UIItem],
            [17, UE.UIItem],
            [18, UE.UIButtonComponent],
            [19, UE.UIItem],
            [20, UE.UIItem],
            [21, UE.UIButtonComponent],
            [22, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [4, this.HQi],
            [5, this.jQi],
            [7, this.Ixi],
            [8, this.KQi],
            [9, this.OnBackButtonClicked],
            [14, this.WQi],
            [18, this.CSl]
        ]
    }
    OnStart() {
        UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                "r.Kuro.KuroEnableScreenShotSaveFile 0"), GlobalData_1.GlobalData.BpEventManager
            .OnEnterPhotograph.Broadcast();
        var t = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Entity;
        t?.Valid && t.GetComponent(128)
            ?.SetLodBias(PhotographDefine_1.MAX_LOD_BIAS)
    }
    OnAfterDestroy() {
        UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                "r.Kuro.KuroEnableScreenShotSaveFile 1"), GlobalData_1.GlobalData.BpEventManager
            .OnExitPhotograph.Broadcast();
        var t = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Entity;
        t?.Valid && t.GetComponent(128)
            ?.SetLodBias(PhotographDefine_1.DEFAULT_LOD_BIAS)
    }
    OnAddEventListener() {
        var t = this.GetButton(0),
            e = this.GetButton(1),
            o = this.GetButton(2),
            i = this.GetButton(3),
            r = this.GetButton(21),
            h = this.GetButton(22),
            n = this.GetSlider(10),
            s = this.GetButton(4),
            a = this.GetButton(5),
            l = this.GetDraggable(13);
        t.OnPointDownCallBack.Bind(this.Igt), t.OnPointUpCallBack.Bind(this.Tgt), t.OnPointCancelCallBack.Bind(
                this.Tgt), e.OnPointDownCallBack.Bind(this.Sgt), e.OnPointUpCallBack.Bind(this.ygt), e
            .OnPointCancelCallBack.Bind(this.ygt), o.OnPointDownCallBack.Bind(this.Lgt), o.OnPointUpCallBack
            .Bind(this.Dgt), o.OnPointCancelCallBack.Bind(this.Dgt), i.OnPointDownCallBack.Bind(this.Rgt), i
            .OnPointUpCallBack.Bind(this.Ugt), i.OnPointCancelCallBack.Bind(this.Ugt), r.OnPointDownCallBack
            .Bind(this.PBp), r.OnPointUpCallBack.Bind(this.ABp), r.OnPointCancelCallBack.Bind(this.ABp), h
            .OnPointDownCallBack.Bind(this.UBp), h.OnPointUpCallBack.Bind(this.DBp), h.OnPointCancelCallBack
            .Bind(this.DBp), s.OnPointDownCallBack.Bind(this.qQi), s.OnPointUpCallBack.Bind(this.OQi), s
            .OnPointCancelCallBack.Bind(this.OQi), a.OnPointDownCallBack.Bind(this.kQi), a.OnPointUpCallBack
            .Bind(this.VQi), a.OnPointCancelCallBack.Bind(this.VQi), n.OnValueChangeCb.Bind(this.BQi), l
            .OnPointerDragCallBack.Bind(this.bQi), l.OnPointerBeginDragCallBack.Bind(this.Pgt), l
            .OnPointerEndDragCallBack.Bind(this.xgt), l.OnPointerDownCallBack.Bind(this.Pgt), l
            .OnPointerUpCallBack.Bind(this.xgt), l.OnPointerScrollCallBack.Bind(this.N8i),
            InputDistributeController_1.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings
                .UiIncrease, this.O8i), InputDistributeController_1.InputDistributeController.BindAxis(
                InputMappingsDefine_1.axisMappings.UiReduce, this.k8i), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnPhotographSetUpViewVisibleChanged, this.xQi), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnEntityCameraSearchGreat, this.XQi), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnEntityCameraOneSituationChanged, this.$Qi),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnEntityCameraOptionalSituationChanged, this
                .Thl), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnEntityCameraMissTarget, this
                .Bh1), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.SetImageQuality, this.xQe),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.SetResolution, this.xQe), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.SetDisplayMode, this.xQe), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnPhotographSetVisible, this.NEl), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnChangeFovByOption, this.MEd), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.NotifyBtFightPhotoTaskFinish, this.sVd), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.CloseView, this.$Ge)
    }
    OnRemoveEventListener() {
        var t = this.GetButton(0),
            e = this.GetButton(1),
            o = this.GetButton(2),
            i = this.GetButton(3),
            r = this.GetButton(21),
            h = this.GetButton(22),
            n = this.GetSlider(10),
            s = this.GetButton(4),
            a = this.GetButton(5),
            l = this.GetDraggable(13);
        t.OnPointDownCallBack.Unbind(), t.OnPointUpCallBack.Unbind(), e.OnPointDownCallBack.Unbind(), e
            .OnPointUpCallBack.Unbind(), o.OnPointDownCallBack.Unbind(), o.OnPointUpCallBack.Unbind(), i
            .OnPointDownCallBack.Unbind(), i.OnPointUpCallBack.Unbind(), r.OnPointDownCallBack.Unbind(), r
            .OnPointUpCallBack.Unbind(), h.OnPointDownCallBack.Unbind(), h.OnPointUpCallBack.Unbind(), s
            .OnPointDownCallBack.Unbind(), s.OnPointUpCallBack.Unbind(), a.OnPointDownCallBack.Unbind(), a
            .OnPointUpCallBack.Unbind(), n.OnValueChangeCb.Unbind(), l.OnPointerDragCallBack.Unbind(), l
            .OnPointerBeginDragCallBack.Unbind(), l.OnPointerEndDragCallBack.Unbind(), l.OnPointerDownCallBack
            .Unbind(), l.OnPointerUpCallBack.Unbind(), l.OnPointerScrollCallBack.Unbind(),
            InputDistributeController_1.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings
                .UiIncrease, this.O8i), InputDistributeController_1.InputDistributeController.UnBindAxis(
                InputMappingsDefine_1.axisMappings.UiReduce, this.k8i), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.OnPhotographSetUpViewVisibleChanged, this.xQi), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnEntityCameraSearchGreat, this.XQi), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnEntityCameraOneSituationChanged, this.$Qi),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnEntityCameraOptionalSituationChanged,
                this.Thl), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnEntityCameraMissTarget,
                this.Bh1), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.SetImageQuality, this.xQe),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.SetResolution, this.xQe), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.SetDisplayMode, this.xQe), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.OnPhotographSetVisible, this.NEl), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.OnChangeFovByOption, this.MEd), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.NotifyBtFightPhotoTaskFinish, this.sVd), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.CloseView, this.$Ge)
    }
    OnAfterTick(t) {
        super.OnAfterTick(t), !PhotographController_1.PhotographController.CheckIfInEntityCamera() || !(t =
                PhotographController_1.PhotographController.GetNowBehaviorNodes()) || t.length <= 0 || t
            .forEach(t => {
                this.ehi(t)
            })
    }
    OnBeforeCreate() {
        PhotographController_1.PhotographController.InitPhotographRelativeContent()
    }
    OnBeforeShow() {
        var t, e, o, i = ModelManager_1.ModelManager.PhotographModel.GetPhotographerStructure();
        i && (this.gSl(), (t = Global_1.Global.BaseCharacter) && PhotographController_1.PhotographController
            .GetFightCameraActor() && PhotographController_1.PhotographController.CheckIfInEntityCamera() &&
            (t = new UE.VectorDouble(t?.D_K2_GetActorLocation()
                    .X, t?.D_K2_GetActorLocation()
                    .Y, PhotographController_1.PhotographController.GetFightCameraActor()
                    .D_K2_GetActorLocation()
                    .Z), e = PhotographController_1.PhotographController.GetFightCameraActor()
                .K2_GetActorRotation(), o = PhotographController_1.PhotographController
                .GetFightCameraActor()
                .D_GetActorScale3D(), i.SetSpringArmLength(0), i.SetCameraInitializeTransform(new UE
                    .TransformDouble(e, t, o))), InputDistributeController_1.InputDistributeController
            .BindTouches([InputMappingsDefine_1.touchIdMappings.Touch1, InputMappingsDefine_1
                .touchIdMappings.Touch2
            ], this.Eqt), PhotographController_1.PhotographController.CheckIfInFightPhotographCamera() ? (UE
                .KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                    "r.Kuro.KuroEnableScreenFilter 1"), this.BQd = CommonParamById_1.configCommonParamById
                .GetIntConfig("FightCameraMinFov"), this.kQd = CommonParamById_1.configCommonParamById
                .GetIntConfig("FightCameraMaxFov"), this.Phm = CommonParamById_1.configCommonParamById
                .GetFloatConfig("PhotoFightCameraZoomSpeed") ?? 1) : (UiTimeDilation_1.UiTimeDilation
                .AddWaitSetTimeDilationTag(this.Info.Name), this.BQd = CommonParamById_1
                .configCommonParamById.GetIntConfig("CameraMinFov") ?? PhotographDefine_1.MIN_FOV, this
                .kQd = CommonParamById_1.configCommonParamById.GetIntConfig("CameraMaxFov") ??
                PhotographDefine_1.MAX_FOV, this.Phm = CommonParamById_1.configCommonParamById
                .GetFloatConfig("CommonCameraZoomSpeed") ?? 1, ControllerHolder_1.ControllerHolder
                .FilterSettingController.SwitchFilter(!1)), ControllerHolder_1.ControllerHolder
            .EyeProtectController.SwitchFilter(!1), this.ZQi(), this.JQi(), RedDotController_1
            .RedDotController.BindRedDot("FunctionPhotograph", this.GetItem(19)))
    }
    OnAfterHide() {
        InputDistributeController_1.InputDistributeController.UnBindTouches([InputMappingsDefine_1
                .touchIdMappings.Touch1, InputMappingsDefine_1.touchIdMappings.Touch2
            ], this.Eqt), RedDotController_1.RedDotController.UnBindGivenUi("FunctionPhotograph", this.GetItem(
                19)), this.gJC(), PhotographController_1.PhotographController
        .CheckIfInFightPhotographCamera() || UiTimeDilation_1.UiTimeDilation.DeleteWaitSetTimeDilationTag(this
                .Info.Name), ControllerHolder_1.ControllerHolder.MenuController.OpenAllFilter()
    }
    async OnPlayingStartSequenceAsync() {
        await this.fJC()
    }
    JQi() {
        var t;
        PhotographController_1.PhotographController.CheckIfInEntityCamera() && (this.SetEntityCameraVisibility(!
                0), t = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity, ModelManager_1
            .ModelManager.PhotographModel.SetEntityEnable(t, !1))
    }
    async fJC() {
        if (PhotographController_1.PhotographController.CheckIfInEntityCamera()) {
            var t = PhotographController_1.PhotographController.GetNowBehaviorNodes();
            if (t?.length) {
                var e = new Set;
                for (const r of t) {
                    var o = r?.OverrideConfig?.BoundCameraSeqPath;
                    o && e.add(o)
                }
                if (0 !== e.size) {
                    const h = new RefCompDefine_1.PlayRateStruct;
                    var i = [];
                    for (const n of e) {
                        const s = new CustomPromise_1.CustomPromise;
                        i.push(s.Promise), ResourceSystem_1.ResourceSystem.LoadAsync(n, UE.LevelSequence, t => {
                            t && PhotographController_1.PhotographController.CheckIfInEntityCamera() &&
                                ((t = new SimpleLevelSequenceActor_1.default(t))
                                    .PlayLoop(!1, -1, void 0, void 0, h), Log_1.Log.CheckInfo() && Log_1
                                    .Log.Info("Photograph", 58, "PlayEntityCameraOpenSequenceAsync: " +
                                        n), this.mJC.push(t)), s.SetResult()
                        }, 100, "Ui.PhotographUi")
                    }
                    await Promise.all(i)
                }
            }
        }
    }
    gJC() {
        for (const t of this.mJC) t.Clear();
        this.mJC.length = 0
    }
    Egt(t) {
        if (ModelManager_1.ModelManager.PhotographModel.GetPhotographerStructure()) {
            var e = TouchFingerManager_1.TouchFingerManager.GetTouchFingerCount();
            if (!(e <= 1)) {
                let t = TouchFingerManager_1.TouchFingerManager.GetTouchFingerData(TouchFingerDefine_1
                    .EFingerIndex.One);
                (t?.IsTouchEmpty() || t?.IsTouchComponentContainTag(PhotographDefine_1.ignoreTouchTag)) && ((t =
                        TouchFingerManager_1.TouchFingerManager.GetTouchFingerData(TouchFingerDefine_1
                            .EFingerIndex.Two))
                    ?.IsTouchEmpty() || t?.IsTouchComponentContainTag(PhotographDefine_1.ignoreTouchTag)) && (
                    e = TouchFingerManager_1.TouchFingerManager.GetFingerExpandCloseValue(TouchFingerDefine_1
                        .EFingerIndex.One, TouchFingerDefine_1.EFingerIndex.Two), e = MathUtils_1.MathUtils
                    .RangeClamp(e, PhotographDefine_1.MIN_TOUCH_MOVE_DIFFERENCE, PhotographDefine_1
                        .MAX_TOUCH_MOVE_DIFFERENCE, -1, 1), this.AQi(e))
            }
        }
    }
    dSl(t) {
        var e;
        this.mSl !== t && (this.GetItem(11)
            .SetUIActive(t), (e = UiManager_1.UiManager.GetViewByName("PhotographSetupView")) && e
            .IsShowOrShowing && e.SetPanelVisible(t), this.SEd?.SetUiActive(t), this.mSl = t, ModelManager_1
            .ModelManager.LoadingModel.IsShowUidView = this.mSl)
    }
    GQi() {
        TimerSystem_1.GameplayTimerSystem.Has(this.vQi) && TimerSystem_1.GameplayTimerSystem.Remove(this.vQi)
    }
    async OnBeforeStartAsync() {
        var t = [],
            e = (this.IQi = new PhotographEntityPanel_1.PhotographEntityPanel, t.push(this.IQi
                    .CreateByActorAsync(this.GetItem(15)
                        .GetOwner())), ControllerHolder_1.ControllerHolder.PhotographController
                .CheckIfInFightPhotographCamera() && (this.GetButton(14)
                    .RootUIComp.SetUIActive(!1), this.SEd = new FightPhotoOptionPanel_1.FightPhotoOptionPanel,
                    e = this.GetItem(16), t.push(this.SEd.CreateThenShowByResourceIdAsync(
                        "UiItem_BattlePhotoPlus", e))), t.push(PhotographController_1.PhotographController
                    .ChangeNpcFace()), await Promise.all(t), this.zQi(), this.IQi.SetActive(!1), this.yQi =
                CommonParamById_1.configCommonParamById.GetIntConfig("ControlCameraRate") / CommonDefine_1
                .PERCENTAGE_FACTOR, UiLayer_1.UiLayer.SetLayerActive(UiLayerType_1.ELayerType.HUD, !1), this
                .xQe(), CommonParamById_1.configCommonParamById.GetStringConfig("PhotographDAPath")),
            t = (0 !== e?.length && ResourceSystem_1.ResourceSystem.LoadAsync(e, UE
                .KuroSequenceConsoleCommandDataAsset, t => {
                    UE.KuroSequencePerformanceManager.OpenKuroPerformanceModeInPhotographModel(t)
                }, 100, this.MemoryTag), GlobalData_1.GlobalData.World),
            e = CommonParamById_1.configCommonParamById.GetStringConfig("PhotographPPVLevelPath"),
            o = (0, puerts_1.$ref)(!1);
        if (this.$2_ = UE.LevelStreamingDynamic.LoadLevelInstance(t, e, Vector_1.Vector.ZeroVector, Rotator_1
                .Rotator.ZeroRotator, o), (0, puerts_1.$unref)(o)) {
            const i = new CustomPromise_1.CustomPromise;
            this.$2_.OnLevelShown.Add(() => {
                ModelManager_1.ModelManager.PhotographModel.InitFilterPostProcessVolume(),
                    PhotographController_1.PhotographController.InitPostProcessVolBlendWeight(), i
                    .SetResult(void 0)
            }), await i.Promise
        }
    }
    OnBeforeDestroy() {
        this.GQi(), PhotographController_1.PhotographController.ResetNpcFace(), this.IQi.Destroy(), this.IQi =
            void 0, this.LQi.Set(0, 0), UiCameraManager_1.UiCameraManager.Clear(), UiLayer_1.UiLayer
            .SetLayerActive(UiLayerType_1.ELayerType.HUD, !0), ModelManager_1.ModelManager.LoadingModel
            .IsShowUidView = !0, UE.KuroSequencePerformanceManager.CloseKuroPerformanceMode(), this.$2_ && (this
                .$2_.OnLevelShown.Clear(), this.$2_.SetShouldBeLoaded(!1))
    }
    ZQi() {
        var t, e, o, i = this.GetSlider(10);
        PhotographController_1.PhotographController.CheckIfInNormalCamera() || PhotographController_1
            .PhotographController.CheckIfInFightPhotographCamera() ? (i.SetMinValue(this.BQd, !1, !1), i
                .SetMaxValue(this.kQd, !1, !1), this.SetCameraFov()) : PhotographController_1
            .PhotographController.CheckIfInTogetherCamera() ? (i.SetMinValue(this.BQd, !1, !1), i.SetMaxValue(
                    this.kQd, !1, !1), (t = PhotographController_1.PhotographController.TogetherCameraFov) &&
                t >= this.BQd && t <= this.kQd ? this.SetCameraFov(PhotographController_1.PhotographController
                    .TogetherCameraFov, !0) : this.SetCameraFov()) : (t = parseInt(PhotographController_1
                    .PhotographController.MaxFov.Value), e = parseInt(PhotographController_1
                    .PhotographController.MinFov.Value), i.SetMinValue(e, !1, !1), i.SetMaxValue(t, !1, !1), i
                .SetValue(o = (t - e) / 2 + e, !0), this.BQi(o), Log_1.Log.CheckInfo() && Log_1.Log.Info(
                    "Photo", 45, "实体拍照RefreshFov：", ["MaxValue:", i.GetMaxValue()], ["MinValue:", i
                    .GetMinValue()], ["NowValue:", i.GetValue()], ["max:", t], ["min", e]))
    }
    SetCameraFov(t, e) {
        var o = this.GetSlider(10);
        if (t)
            if (e) {
                const i = MathUtils_1.MathUtils.RangeClamp(t, this.BQd, this.kQd, this.kQd, this.BQd);
                o.SetValue(i), void PhotographController_1.PhotographController.SetFov(t)
            } else o.SetValue(t);
        else {
            e = ControllerHolder_1.ControllerHolder.PhotographController.GetCameraInitialFov();
            const i = MathUtils_1.MathUtils.RangeClamp(e, this.BQd, this.kQd, this.kQd, this.BQd);
            o.SetValue(i), PhotographController_1.PhotographController.SetFov(e)
        }
    }
    AQi(t) {
        var e = this.GetSlider(10),
            t = e.GetValue() + t;
        e.SetValue(t, !0)
    }
    SetEntityCameraVisibility(t) {
        this.GetItem(15)
            .SetUIActive(t), PhotographController_1.PhotographController.CheckIfInMission() ? this.GetItem(17)
            .SetUIActive(!0) : this.GetItem(17)
            .SetUIActive(!1)
    }
    zQi() {
        var t = PhotographController_1.PhotographController.CheckIfInEntityCamera();
        this.IQi.SetActive(t), this.GetItem(20)
            ?.SetUIActive(!t), t && this.eXi()
    }
    eXi() {
        var t = PhotographController_1.PhotographController.Missions?.length;
        if (!t || t <= 0) this.IQi.SetInfoPanelVisible(!1);
        else {
            this.IQi.SetInfoPanelVisible(!0);
            var e = [];
            for (const i of PhotographController_1.PhotographController.Missions) {
                var o = {
                    Text: i.Description,
                    IsFinish: i.IsFinished,
                    IsOptionFinished: i.IsOptionalFinished ?? !1
                };
                e.push(o)
            }
            this.IQi.Refresh(e)
        }
    }
    YQi(t, e) {
        t.RefreshFinishState(e), !e && this.UiViewSequence?.HasSequenceNameInPlaying("Loop") && this
            .UiViewSequence.StopSequenceByKey("Loop", !1, !0)
    }
    Lhl(t, e) {
        t.SetTextLine(e)
    }
    tXi(t) {
        return t.op_Multiply(this.DQi)
            .op_Division(this.PYe)
            .op_Addition(this.TQi)
            .op_Multiply(this.A$e)
    }
    ehi(t) {
        var r = [];
        if (t)
            if (t.IsOverrideConfig()) {
                var e = PhotographController_1.PhotographController.GetSatisfiedTrackingPointsForNode(t);
                if (e?.length) {
                    for (const i of e) {
                        var o = PhotographController_1.PhotographController.GetPosition2D(i.Position);
                        o ? (o = this.tXi(o), r.push({
                            Id: i.Id,
                            Vector: o,
                            NotShow: !1,
                            IsOptional: i.IsOptional,
                            IsOptionalFinished: !1
                        })) : r.push({
                            Id: i.Id,
                            Vector: this.RQi,
                            NotShow: !0,
                            IsOptional: i.IsOptional,
                            IsOptionalFinished: !1
                        })
                    }
                    this.IQi.UpdateIcons(r, t)
                } else this.IQi.UpdateIcons([], t)
            } else {
                var h = t.TakeTargetArray;
                if (!h || h.length <= 0) this.IQi.UpdateIcons(r, void 0);
                else {
                    for (const v of h) {
                        var n = PhotographController_1.PhotographController.GetAllCheckPoints(v.EntityId);
                        if (n && !(n.length <= 0)) {
                            let e = "RequiredPointsCenter";
                            var s = PhotographController_1.PhotographController.GetPointType(v.EntityId);
                            switch (e = s ? s.Type : e) {
                                case "EntityZero":
                                    var a = PhotographController_1.PhotographController.GetCheckEntityPosition(v
                                        .EntityId);
                                    if (!a) continue;
                                    a = PhotographController_1.PhotographController.GetPosition2D(a);
                                    if (!a || !PhotographController_1.PhotographController
                                        .GetEntityFinishSituation(v.EntityId)) {
                                        r.push({
                                            Id: v.EntityId.toString(),
                                            Vector: this.RQi,
                                            NotShow: !0,
                                            IsOptional: v.IsOptionalTarget ?? !1,
                                            IsOptionalFinished: PhotographController_1
                                                .PhotographController.GetPhotoMissionById(v.EntityId)
                                                ?.IsOptionalFinished ?? !1
                                        });
                                        continue
                                    }
                                    a = this.tXi(a);
                                    r.push({
                                        Id: v.EntityId.toString(),
                                        Vector: a,
                                        NotShow: !1,
                                        IsOptional: v.IsOptionalTarget ?? !1,
                                        IsOptionalFinished: PhotographController_1.PhotographController
                                            .GetPhotoMissionById(v.EntityId)
                                            ?.IsOptionalFinished ?? !1
                                    });
                                    continue;
                                case "CustomPoints":
                                    var l = s.Points,
                                        _ = PhotographController_1.PhotographController.GetCheckEntityPosition(v
                                            .EntityId);
                                    if (!_) continue;
                                    for (let t = 0; t < l.length; t++) {
                                        var p = (l[t].X ?? 0) + (_.X ?? 0),
                                            g = (l[t].Y ?? 0) + (_.Y ?? 0),
                                            C = (l[t].Z ?? 0) + (_.Z ?? 0),
                                            p = Vector_1.Vector.Create(p, g, C),
                                            g = PhotographController_1.PhotographController.GetPosition2D(p);
                                        g && PhotographController_1.PhotographController
                                            .GetEntityFinishSituation(v.EntityId) ? (C = this.tXi(g), r.push({
                                                Id: v.EntityId.toString() + t.toString(),
                                                Vector: C,
                                                NotShow: !1,
                                                IsOptional: v.IsOptionalTarget ?? !1,
                                                IsOptionalFinished: PhotographController_1
                                                    .PhotographController.GetPhotoMissionById(v
                                                        .EntityId)
                                                    ?.IsOptionalFinished ?? !1
                                            })) : r.push({
                                                Id: v.EntityId.toString() + t.toString(),
                                                Vector: this.RQi,
                                                NotShow: !0,
                                                IsOptional: v.IsOptionalTarget ?? !1,
                                                IsOptionalFinished: PhotographController_1
                                                    .PhotographController.GetPhotoMissionById(v.EntityId)
                                                    ?.IsOptionalFinished ?? !1
                                            })
                                    }
                                    continue
                            }
                            var P = n.length;
                            let o = !0,
                                i = !1;
                            this.LQi.Set(0, 0);
                            for (let t = 0; t < n.length; t++) {
                                var m = n[t],
                                    u = (PhotographController_1.PhotographController.GetEntityFinishSituation(v
                                            .EntityId) || (i = !0), PhotographController_1.PhotographController
                                        .GetPosition2D(m));
                                u ? (u = this.tXi(u), "RequiredPoints" === e ? (r.push({
                                        Id: v.EntityId.toString() + t.toString(),
                                        Vector: u,
                                        NotShow: !PhotographController_1.PhotographController
                                            .CheckInUi(m) || !PhotographController_1
                                            .PhotographController.CheckLineTrace(m.ToUeVectorOld(),
                                                h.map(t => t.EntityId)),
                                        IsOptional: v.IsOptionalTarget ?? !1,
                                        IsOptionalFinished: PhotographController_1
                                            .PhotographController.GetPhotoMissionById(v.EntityId)
                                            ?.IsOptionalFinished ?? !1
                                    }), o = !1) : this.LQi = this.LQi.op_Addition(u)) : "RequiredPoints" === e ?
                                    r.push({
                                        Id: v.EntityId.toString() + t.toString(),
                                        Vector: this.RQi,
                                        NotShow: !0,
                                        IsOptional: v.IsOptionalTarget ?? !1,
                                        IsOptionalFinished: PhotographController_1.PhotographController
                                            .GetPhotoMissionById(v.EntityId)
                                            ?.IsOptionalFinished ?? !1
                                    }) : r.push({
                                        Id: v.EntityId.toString(),
                                        Vector: this.RQi,
                                        NotShow: !0,
                                        IsOptional: v.IsOptionalTarget ?? !1,
                                        IsOptionalFinished: PhotographController_1.PhotographController
                                            .GetPhotoMissionById(v.EntityId)
                                            ?.IsOptionalFinished ?? !1
                                    })
                            }
                            o && (this.LQi.X = this.LQi.X / P, this.LQi.Y = this.LQi.Y / P, P = {
                                Id: v.EntityId.toString(),
                                Vector: new UE.Vector2D(this.LQi.X, this.LQi.Y),
                                NotShow: i,
                                IsOptional: v.IsOptionalTarget ?? !1,
                                IsOptionalFinished: PhotographController_1.PhotographController
                                    .GetPhotoMissionById(v.EntityId)
                                    ?.IsOptionalFinished ?? !1
                            }, r.push(P))
                        }
                    }
                    this.IQi.UpdateIcons(r, t)
                }
            }
        else this.IQi.UpdateIcons(r, void 0)
    }
    gSl() {
        1 === PhotographController_1.PhotographController.CameraCaptureType ? this.pSl() : this.fSl()
    }
    pSl() {
        this.GetItem(11)
            .SetUIActive(!0), this.GetButton(14)
            .RootUIComp.SetUIActive(!1), this.GetButton(18)
            .RootUIComp.SetUIActive(!1), this.GetButton(7)
            .RootUIComp.SetUIActive(!1)
    }
    fSl() {
        this.GetItem(11)
            .SetUIActive(!0)
    }
    GetGuideUiItemAndUiItemForShowEx(t) {
        var e, o;
        if (0 !== t.length) return "FightPhotoTask" === (e = t[0]) ? (o = this.SEd?.GetGuideUiItem("0")) ? [o,
                o] : void 0 : "FightPhotoFilter" === e ? (o = this.SEd?.GetGuideUiItem("1")) ? [o, o] :
            void 0 : "HideEnemy" === e || "FightPhotoTab" === e ? this.SEd
            ?.GetGuideUiItemAndUiItemForShowEx(t) : void 0
    }
}
exports.PhotographView = PhotographView;
//# sourceMappingURL=PhotographView.js.map
