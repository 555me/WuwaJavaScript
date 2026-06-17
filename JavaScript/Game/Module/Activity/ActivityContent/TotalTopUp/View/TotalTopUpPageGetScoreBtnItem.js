"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TotalTopUpPageGetScoreBtnItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase");
class TotalTopUpPageGetScoreBtnItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.OnClickCallback = void 0, this.hoc = () => {
            this.OnClickCallback?.()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.hoc]
        ]
    }
    OnStart() {
        this.GetItem(1)
            ?.SetUIActive(!1)
    }
}
exports.TotalTopUpPageGetScoreBtnItem = TotalTopUpPageGetScoreBtnItem;
//# sourceMappingURL=TotalTopUpPageGetScoreBtnItem.js.map
