"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SplineConstrainedDragView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    PublicUtil_1 = require("../../../Common/PublicUtil"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    InputDistributeController_1 = require("../../../Ui/InputDistribute/InputDistributeController"),
    InputMappingsDefine_1 = require("../../../Ui/InputDistribute/InputMappingsDefine"),
    SplineConstrainedCommonDefine_1 = require("../Define/SplineConstrainedCommonDefine");
class SplineConstrainedDragView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.dV1 = () => {
            ControllerHolder_1.ControllerHolder.SplineConstrainedDragController.DisableDragActorPlay(), this
                .CloseMe()
        }, this.Pgt = e => {
            e && (5 <= ModelManager_1.ModelManager.SundryModel.GetModuleDebugLevel(
                    SplineConstrainedCommonDefine_1.DEBUG_KEY) && Log_1.Log.CheckInfo() && Log_1.Log
                .Info("LevelPlay", 72, "[SplineConstrainedDragView] OnDragBegin", ["eventData", e]),
                ControllerHolder_1.ControllerHolder.SplineConstrainedDragController.OnPointerBegin(e
                    .pointerPosition))
        }, this.bQi = e => {
            e && e.isDragging && (5 <= ModelManager_1.ModelManager.SundryModel.GetModuleDebugLevel(
                    SplineConstrainedCommonDefine_1.DEBUG_KEY) && Log_1.Log.CheckInfo() && Log_1.Log
                .Info("LevelPlay", 72, "[SplineConstrainedDragView] OnDragMoved", ["eventData", e]),
                ControllerHolder_1.ControllerHolder.SplineConstrainedDragController.OnPointerMove(e
                    .pointerPosition))
        }, this.xgt = e => {
            5 <= ModelManager_1.ModelManager.SundryModel.GetModuleDebugLevel(SplineConstrainedCommonDefine_1
                    .DEBUG_KEY) && Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelPlay", 72,
                    "[SplineConstrainedDragView] OnDragEnded", ["eventData", e]), ControllerHolder_1
                .ControllerHolder.SplineConstrainedDragController.OnPointerEnd()
        }, this.N8i = e => {}, this.$Rf = (e, n) => {
            7 <= ModelManager_1.ModelManager.SundryModel.GetModuleDebugLevel(SplineConstrainedCommonDefine_1
                    .DEBUG_KEY) && Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelPlay", 72,
                    "[SplineConstrainedDragView] OnAxis", ["axisName", e], ["value", n]), ControllerHolder_1
                .ControllerHolder.SplineConstrainedDragController.OnGamepadAxis(e, n)
        }, this.bOi = (e, n) => {
            if (7 <= ModelManager_1.ModelManager.SundryModel.GetModuleDebugLevel(
                    SplineConstrainedCommonDefine_1.DEBUG_KEY) && Log_1.Log.CheckInfo() && Log_1.Log.Info(
                    "LevelPlay", 72, "[SplineConstrainedDragView] OnInput", ["actionName", e], [
                        "actionType", n
                    ]), 0 === n) switch (e) {
                case InputMappingsDefine_1.actionMappings.UI键盘Q手柄LB:
                    ControllerHolder_1.ControllerHolder.SplineConstrainedDragController
                        .SwitchActiveDragByStep(-1);
                    break;
                case InputMappingsDefine_1.actionMappings.UI键盘E手柄RB:
                    ControllerHolder_1.ControllerHolder.SplineConstrainedDragController
                        .SwitchActiveDragByStep(1);
                    break;
                case InputMappingsDefine_1.actionMappings.UI键盘数字1手柄上:
                    ControllerHolder_1.ControllerHolder.SplineConstrainedDragController
                        .SwitchActiveDragByDirection(0);
                    break;
                case InputMappingsDefine_1.actionMappings.UI键盘数字2手柄左:
                    ControllerHolder_1.ControllerHolder.SplineConstrainedDragController
                        .SwitchActiveDragByDirection(2);
                    break;
                case InputMappingsDefine_1.actionMappings.UI键盘数字3手柄右:
                    ControllerHolder_1.ControllerHolder.SplineConstrainedDragController
                        .SwitchActiveDragByDirection(3);
                    break;
                case InputMappingsDefine_1.actionMappings.UI键盘数字4手柄下:
                    ControllerHolder_1.ControllerHolder.SplineConstrainedDragController
                        .SwitchActiveDragByDirection(1)
            }
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIDraggableComponent]
        ]
    }
    OnAddEventListener() {
        var e = this.GetDraggable(3);
        e.OnPointerDragCallBack.Bind(this.bQi), e.OnPointerBeginDragCallBack.Bind(this.Pgt), e
            .OnPointerEndDragCallBack.Bind(this.xgt), e.OnPointerDownCallBack.Bind(this.Pgt), e
            .OnPointerUpCallBack.Bind(this.xgt), e.OnPointerScrollCallBack.Bind(this.N8i),
            InputDistributeController_1.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings
                .UiScroll1, this.$Rf), InputDistributeController_1.InputDistributeController.BindAxis(
                InputMappingsDefine_1.axisMappings.UiScroll2, this.$Rf), InputDistributeController_1
            .InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.UI键盘Q手柄LB, this.bOi),
            InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1
                .actionMappings.UI键盘E手柄RB, this.bOi), InputDistributeController_1.InputDistributeController
            .BindAction(InputMappingsDefine_1.actionMappings.UI键盘数字1手柄上, this.bOi), InputDistributeController_1
            .InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.UI键盘数字2手柄左, this.bOi),
            InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1
                .actionMappings.UI键盘数字3手柄右, this.bOi), InputDistributeController_1.InputDistributeController
            .BindAction(InputMappingsDefine_1.actionMappings.UI键盘数字4手柄下, this.bOi)
    }
    OnRemoveEventListener() {
        var e = this.GetDraggable(3);
        e.OnPointerDragCallBack.Unbind(), e.OnPointerBeginDragCallBack.Unbind(), e.OnPointerEndDragCallBack
            .Unbind(), e.OnPointerDownCallBack.Unbind(), e.OnPointerUpCallBack.Unbind(), e
            .OnPointerScrollCallBack.Unbind(), InputDistributeController_1.InputDistributeController.UnBindAxis(
                InputMappingsDefine_1.axisMappings.UiScroll1, this.$Rf), InputDistributeController_1
            .InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiScroll2, this.$Rf),
            InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1
                .actionMappings.UI键盘Q手柄LB, this.bOi), InputDistributeController_1.InputDistributeController
            .UnBindAction(InputMappingsDefine_1.actionMappings.UI键盘E手柄RB, this.bOi), InputDistributeController_1
            .InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.UI键盘数字1手柄上, this.bOi),
            InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1
                .actionMappings.UI键盘数字2手柄左, this.bOi), InputDistributeController_1.InputDistributeController
            .UnBindAction(InputMappingsDefine_1.actionMappings.UI键盘数字3手柄右, this.bOi),
            InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1
                .actionMappings.UI键盘数字4手柄下, this.bOi)
    }
    async OnBeforeStartAsync() {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, await this.lqe.CreateThenShowByActorAsync(this
            .GetItem(0)
            .GetOwner()), this.lqe.SetHelpBtnActive(!0), this.lqe.SetCloseCallBack(this.dV1);
        var e = ModelManager_1.ModelManager.SplineConstrainedDragModel,
            n = e.GetTitleTid(),
            n = (n && !StringUtils_1.StringUtils.IsBlank(n) && this.GetText(1)
                ?.SetText(PublicUtil_1.PublicUtil.GetConfigTextByKey(n)), e.GetDescTid());
        n && !StringUtils_1.StringUtils.IsBlank(n) && this.GetText(2)
            ?.SetText(PublicUtil_1.PublicUtil.GetConfigTextByKey(n))
    }
}
exports.SplineConstrainedDragView = SplineConstrainedDragView;
//# sourceMappingURL=SplineConstrainedDragView.js.map
