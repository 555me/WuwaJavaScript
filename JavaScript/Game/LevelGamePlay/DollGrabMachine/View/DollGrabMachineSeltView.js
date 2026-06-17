"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DollGrabMachineEndSuccessfulItem = exports.DollGrabMachineSeltView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    GenericLayout_1 = require("../../../Module/Util/Layout/GenericLayout"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    DollGrabSmallItemGrid_1 = require("./DollGrabSmallItemGrid");
class DollGrabMachineSeltView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Sui = void 0, this.OU0 = void 0, this.FU0 = void 0, this.NU0 = void 0, this
            .VU0 = void 0, this.ij0 = void 0, this.HU0 = () => {
                return new DollGrabSmallItemGrid_1.DollGrabSmallItemGrid
            }, this.OW1 = () => {
                ControllerHolder_1.ControllerHolder.DollGrabMachineController.ExitDollGrabMachine()
            }, this.qW1 = () => {
                ControllerHolder_1.ControllerHolder.DollGrabMachineController.RestartDollGrabMachine()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIButtonComponent],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIText],
            [8, UE.UIText],
            [9, UE.UISprite],
            [10, UE.UIText],
            [11, UE.UIScrollViewWithScrollbarComponent],
            [12, UE.UIHorizontalLayout],
            [13, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.OW1],
            [1, this.qW1]
        ]
    }
    async OnBeforeStartAsync() {
        this.VU0 = new DollGrabMachineEndSuccessfulItem, await this.VU0.CreateThenShowByResourceIdAsync(
                "UiItem_ComSuccessful", this.GetItem(2), !0), this.Sui = new GenericLayout_1.GenericLayout(this
                .GetHorizontalLayout(12), this.HU0), this.FU0 = this.GetItem(6), this.OU0 = this.GetItem(3),
            this.NU0 = this.GetItem(5), this.ij0 = this.GetButton(1)
            ?.GetOwner()
            ?.GetComponentByClass(UE.UIItem.StaticClass()), this.ij0?.SetUIActive(!0)
    }
    OnBeforeShow() {
        ControllerHolder_1.ControllerHolder.DollGrabMachineController.IsEndlessMode || this.FU0?.SetUIActive(!
        1);
        var e = [],
            i = ControllerHolder_1.ControllerHolder.DollGrabMachineController.CurrentDropItemList;
        if (i && 0 !== i.length) {
            this.OU0?.SetUIActive(!1), this.NU0?.SetUIActive(!0);
            for (const o of i) {
                var t = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreview(o);
                if (t && 0 < t.size)
                    for (var [r, s] of t) e.push({
                        ItemId: r,
                        Count: s
                    })
            }
            this.Sui?.RefreshByData(e)
        } else this.OU0?.SetUIActive(!0), this.NU0?.SetUIActive(!1);
        0 === ControllerHolder_1.ControllerHolder.DollGrabMachineController.LeaveDollCount && this.ij0
            ?.SetUIActive(!1)
    }
}
exports.DollGrabMachineSeltView = DollGrabMachineSeltView;
class DollGrabMachineEndSuccessfulItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIButtonComponent]
        ]
    }
}
exports.DollGrabMachineEndSuccessfulItem = DollGrabMachineEndSuccessfulItem;
//# sourceMappingURL=DollGrabMachineSeltView.js.map
