"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RacingBetsGamePlayPreviewView = void 0;
const UE = require("ue"),
    CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    CameraController_1 = require("../../../Camera/CameraController"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    InputMappingsDefine_1 = require("../../../Ui/InputDistribute/InputMappingsDefine"),
    UiManager_1 = require("../../../Ui/UiManager"),
    UiCameraAnimationController_1 = require("../../UiCameraAnimation/UiCameraAnimationController"),
    UiCameraAnimationManager_1 = require("../../UiCameraAnimation/UiCameraAnimationManager"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    RacingBetsDangoRankPanel_1 = require("./Item/RacingBetsDangoRankPanel"),
    RacingBetsPreviewViewOrganItem_1 = require("./Item/RacingBetsPreviewViewOrganItem"),
    defaultFreeCameraConfigList = [106];
class RacingBetsGamePlayPreviewView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.U8i = !1, this.Ckc = [], this.LT1 = void 0, this.E5C = void 0, this.TDe =
            void 0, this.yap = !1, this.mmo = e => {
                "RacingBetsGamePlayPreviewView" === e.ViewName && this.U8i && (e = CommonParamById_1
                    .configCommonParamById.GetIntArrayConfig("RacingBetsPreviewViewCameraIdList") ??
                    defaultFreeCameraConfigList, CameraController_1.CameraController.MainModel.FreeCamera
                    .LogicComponent.InitConfig([...e]), CameraController_1.CameraController.MainModel
                    .FreeCamera.InputComponent.CanCameraInput = !0, CameraController_1.CameraController
                    .MainModel.FreeCamera.InputComponent.SetIsMoveBySelf(!1), CameraController_1
                    .CameraController.MainModel.FreeCamera.InputComponent.BindAxes(this.GetDraggable(4)),
                    UiCameraAnimationController_1.UiCameraAnimationController.ExitUiCameraMode())
            }, this.VJc = () => {
                var e = new RacingBetsPreviewViewOrganItem_1.RacingBetsPreviewViewOrganItem;
                return e.OnToggleCallBack = this.I5C, e
            }, this.I5C = (e, i) => {
                this.E5C?.SelectGridProxy(e);
                var i = ConfigManager_1.ConfigManager.RacingBetsConfig.GetOrganConfig(i),
                    t = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(15), i.Name), LguiUtil_1.LguiUtil
                        .SetLocalTextNew(this.GetText(16), i.Description), 10 + e);
                for (let e = 10; e <= 14; e++) this.GetSprite(e)
                    ?.SetUIActive(e === t)
            }, this.lyt = () => {
                ModelManager_1.ModelManager.RacingBetsModel.CloseDangoGamePlayPreviewView()
            }, this.N8e = e => {
                const i = 1 === e;
                e = i ? "Hide" : "Show";
                this.PlaySequence(e, () => {
                    this.GetItem(6)
                        ?.SetUIActive(!i)
                })
            }, this.T5C = () => {
                this.U8i && CameraController_1.CameraController.MainModel.FreeCamera?.InputComponent
                    ?.UnBindAxes(), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxis(
                        InputMappingsDefine_1.axisMappings.UiMoveForward, this.OnUiMove), ControllerHolder_1
                    .ControllerHolder.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings
                        .UiMoveRight, this.OnUiMove);
                var e = {
                    DangoList: this.Ckc,
                    CloseCallback: this.czp
                };
                UiManager_1.UiManager.OpenView("RacingBetsDangoSkillView", e)
            }, this.czp = () => {
                this.U8i && CameraController_1.CameraController.MainModel.FreeCamera?.InputComponent?.BindAxes(
                        this.GetDraggable(4)), ControllerHolder_1.ControllerHolder.InputDistributeController
                    .BindAxis(InputMappingsDefine_1.axisMappings.UiMoveForward, this.OnUiMove),
                    ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxis(InputMappingsDefine_1
                        .axisMappings.UiMoveRight, this.OnUiMove)
            }, this.R5C = () => {
                this.TDe?.Remove(), this.TDe = void 0, this.yap && this.PlaySequence("DragTipsHide", () => {
                        this.GetItem(17)
                            ?.SetUIActive(!1)
                    }), this.GetDraggable(4)
                    ?.OnPointerDownCallBack.Unbind(), ControllerHolder_1.ControllerHolder
                    .InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiMoveForward, this
                        .R5C), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxis(
                        InputMappingsDefine_1.axisMappings.UiMoveRight, this.R5C)
            }, this.OnUiMove = (e, i) => {
                0 !== i && this.R5C()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [4, UE.UIDraggableComponent],
            [5, UE.UIExtendToggle],
            [6, UE.UIItem],
            [7, UE.UIButtonComponent],
            [8, UE.UIHorizontalLayout],
            [10, UE.UISprite],
            [11, UE.UISprite],
            [12, UE.UISprite],
            [13, UE.UISprite],
            [14, UE.UISprite],
            [15, UE.UIText],
            [16, UE.UIText],
            [17, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.lyt],
            [5, this.N8e],
            [7, this.T5C]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnActivateUiCameraAnimationHandle, this.mmo),
            ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxis(InputMappingsDefine_1
                .axisMappings.UiMoveForward, this.OnUiMove), ControllerHolder_1.ControllerHolder
            .InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiMoveRight, this.OnUiMove),
            this.GetDraggable(4)
            .OnPointerDownCallBack.Bind(this.R5C)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnActivateUiCameraAnimationHandle, this.mmo),
            ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxis(InputMappingsDefine_1
                .axisMappings.UiMoveForward, this.OnUiMove), ControllerHolder_1.ControllerHolder
            .InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiMoveRight, this
            .OnUiMove), this.GetDraggable(4)
            ?.OnPointerDownCallBack.Unbind()
    }
    async OnBeforeStartAsync() {
        this.U8i = this.OpenParam;
        var e = ModelManager_1.ModelManager.RacingBetsModel.DungeonMatchId,
            i = ModelManager_1.ModelManager.RacingBetsModel.GetRacingBetsLegMatchData(e),
            e = ConfigManager_1.ConfigManager.RacingBetsConfig.GetRacingBetsLegMatches(e)
            .ShowOrganList,
            t = [];
        this.U8i && (this.E5C = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(8), this.VJc), t
                .push(this.E5C.RefreshByDataAsync(e))), this.Ckc = ModelManager_1.ModelManager.RacingBetsModel
            .GetDungeonDangoListForGamePreview(i), this.LT1 = new RacingBetsDangoRankPanel_1
            .RacingBetsDangoRankPanel, t.push(this.LT1.CreateThenShowByActorAsync(this.GetItem(2)
                .GetOwner())), await Promise.all(t), await this.LT1.InitAsync(this.Ckc, 2 === i.Type, 1 === i
                .Type), this.U8i && this.I5C(0, e[0])
    }
    PushCameraHandle(e, i, t) {
        UiCameraAnimationController_1.UiCameraAnimationController.PushCameraHandle(e, i, !0)
    }
    OnBeforeShow() {
        this.GetItem(17)
            ?.SetUIActive(!0);
        var e = CommonParamById_1.configCommonParamById.GetIntConfig("RacingBetsPreviewViewIntervalTime") ??
        5e3;
        this.TDe = TimerSystem_1.GameplayTimerSystem.Delay(() => {
            this.TDe = void 0, this.GetItem(17)
                ?.SetUIActive(!0), this.PlaySequence("DragTipsShow"), this.yap = !0
        }, e)
    }
    OnBeforeHide() {
        this.TDe?.Remove(), this.TDe = void 0
    }
    PopCameraHandle(e, i, t, r) {
        this.U8i && (CameraController_1.CameraController.MainModel.FreeCamera?.InputComponent?.ResetInputData(),
                CameraController_1.CameraController.MainModel.FreeCamera?.InputComponent?.UnBindAxes()),
            UiCameraAnimationController_1.UiCameraAnimationController.DeepCopyCamera(CameraController_1
                .CameraController.MainModel.FreeCamera.DisplayComponent.CameraActor), CameraController_1
            .CameraController.SetViewTarget(UiCameraAnimationManager_1.UiCameraAnimationManager.UiCamera
                ?.GetCameraActor(), "RacingBetsGamePlayPreviewView"), UiCameraAnimationController_1
            .UiCameraAnimationController.PopCameraHandle(e, i, t, r)
    }
}
exports.RacingBetsGamePlayPreviewView = RacingBetsGamePlayPreviewView;
//# sourceMappingURL=RacingBetsGamePlayerPreviewView.js.map
