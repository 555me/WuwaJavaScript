"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DollGrabShowcaseView = void 0;
const UE = require("ue"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    UiViewBase_1 = require("../../Ui/Base/UiViewBase"),
    InputDistributeController_1 = require("../../Ui/InputDistribute/InputDistributeController"),
    InputMappingsDefine_1 = require("../../Ui/InputDistribute/InputMappingsDefine");
class DollGrabShowcaseView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.$Rf = (e, t) => {}, this.bOi = (e, t) => {
            e === InputMappingsDefine_1.actionMappings.Ui方向左 ? ControllerHolder_1.ControllerHolder
                .DollGrabShowcaseController.OnClickMoveInput("向左移动", t) : e === InputMappingsDefine_1
                .actionMappings.Ui方向右 && ControllerHolder_1.ControllerHolder.DollGrabShowcaseController
                .OnClickMoveInput("向右移动", t)
        }, this.xpt = () => {
            ControllerHolder_1.ControllerHolder.DollGrabShowcaseController.OnClickEsc()
        }, this.nc0 = () => {
            ControllerHolder_1.ControllerHolder.DollGrabShowcaseController.OnClickDelivery()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIButtonComponent],
            [2, UE.UIButtonComponent],
            [3, UE.UIButtonComponent],
            [4, UE.UIButtonComponent],
            [5, UE.UIButtonComponent],
            [6, UE.UIButtonComponent],
            [7, UE.UIButtonComponent],
            [8, UE.UIItem],
            [9, UE.UIText],
            [10, UE.UISprite],
            [11, UE.UIItem],
            [12, UE.UIButtonComponent],
            [13, UE.UIItem],
            [14, UE.UIText],
            [15, UE.UIText],
            [16, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [7, this.xpt],
            [6, this.nc0]
        ]
    }
    OnBeforeShow() {
        this.AddEventListener()
    }
    OnBeforeHide() {
        this.RemoveEventListener()
    }
    AddEventListener() {
        InputDistributeController_1.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings
                .NavigationTopDown, this.$Rf), InputDistributeController_1.InputDistributeController.BindAxis(
                InputMappingsDefine_1.axisMappings.NavigationLeftRight, this.$Rf), InputDistributeController_1
            .InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.Ui方向上, this.bOi),
            InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1
                .actionMappings.Ui方向下, this.bOi), InputDistributeController_1.InputDistributeController
            .BindAction(InputMappingsDefine_1.actionMappings.Ui方向左, this.bOi), InputDistributeController_1
            .InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.Ui方向右, this.bOi)
    }
    RemoveEventListener() {
        InputDistributeController_1.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings
                .NavigationTopDown, this.$Rf), InputDistributeController_1.InputDistributeController.UnBindAxis(
                InputMappingsDefine_1.axisMappings.NavigationLeftRight, this.$Rf), InputDistributeController_1
            .InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.Ui方向上, this.bOi),
            InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1
                .actionMappings.Ui方向下, this.bOi), InputDistributeController_1.InputDistributeController
            .UnBindAction(InputMappingsDefine_1.actionMappings.Ui方向左, this.bOi), InputDistributeController_1
            .InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.Ui方向右, this.bOi)
    }
}
exports.DollGrabShowcaseView = DollGrabShowcaseView;
//# sourceMappingURL=DollGrabShowcaseView.js.map
