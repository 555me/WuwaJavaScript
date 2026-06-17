"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DollGrabMachinePauseItem = exports.DollGrabMachinePauseView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ConfirmBoxDefine_1 = require("../../../Module/ConfirmBox/ConfirmBoxDefine"),
    GenericLayout_1 = require("../../../Module/Util/Layout/GenericLayout"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
class DollGrabMachinePauseView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.YN0 = void 0, this.OU0 = void 0, this.zN0 = void 0, this.Sui = void 0, this
            .JN0 = () => {
                var e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(528);
                e.FunctionMap.set(2, () => {
                    this.CloseMe(), ControllerHolder_1.ControllerHolder.DollGrabMachineController
                        .PreExitDollGrabMachine("Exit", !0)
                }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)
            }, this.ZN0 = () => {
                this.CloseMe(), ControllerHolder_1.ControllerHolder.DollGrabMachineController
                    .ResumeDollGrabMachine()
            }, this.e30 = () => new DollGrabMachinePauseItem
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIHorizontalLayout],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIButtonComponent],
            [5, UE.UIButtonComponent],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIText],
            [9, UE.UIText],
            [10, UE.UISprite],
            [11, UE.UIText]
        ], this.BtnBindInfo = [
            [4, this.JN0],
            [5, this.ZN0]
        ]
    }
    OnStart() {
        this.Sui = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(1), this.e30), this.OU0 = this
            .GetItem(3), this.YN0 = this.GetItem(6), this.zN0 = this.GetItem(7), this.zN0.SetUIActive(!1)
    }
    async OnBeforeShowAsyncImplementImplement() {
        var e = [],
            i = ControllerHolder_1.ControllerHolder.DollGrabMachineController.CurrentDropItemList;
        if (i && 0 !== i.length) {
            this.OU0?.SetUIActive(!1), this.YN0?.SetUIActive(!0);
            var t, s, r = new Map;
            for (const h of i) {
                var o = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreview(h);
                if (o && 0 < o.size)
                    for (var [n, a] of o) r.has(n) ? r.set(n, r.get(n) + a) : r.set(n, a)
            }
            for ([t, s] of r) e.push({
                ItemId: t,
                Count: s
            });
            await this.Sui?.RefreshByDataAsync(e)
        } else this.OU0?.SetUIActive(!0), this.YN0?.SetUIActive(!1)
    }
}
exports.DollGrabMachinePauseView = DollGrabMachinePauseView;
class DollGrabMachinePauseItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.ScrollViewDelegate = void 0, this.GridIndex = 0, this.DisplayIndex = 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText]
        ]
    }
    Refresh(e) {
        this.RefreshAsync(e)
    }
    async RefreshAsync(e) {
        this.GetText(1)
            ?.SetText("x" + e.Count), await this.SetItemIconAsync(this.GetTexture(0), e.ItemId)
    }
    Clear() {}
    OnSelected(e) {}
    OnDeselected(e) {}
    GetKey(e, i) {
        return this.GridIndex
    }
}
exports.DollGrabMachinePauseItem = DollGrabMachinePauseItem;
//# sourceMappingURL=DollGrabMachinePauseView.js.map
