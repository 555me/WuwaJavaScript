"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerReviewView = void 0;
const UE = require("ue"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    GenericScrollViewNew_1 = require("../../../../Util/ScrollView/GenericScrollViewNew"),
    WheelTowerModeResultItem_1 = require("../Component/PreviousResult/WheelTowerModeResultItem");
class WheelTowerReviewView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Omi = void 0, this.tWt = () => {
            this.CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [1, UE.UIScrollViewWithScrollbarComponent],
            [3, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [3, this.tWt]
        ]
    }
    async OnBeforeStartAsync() {
        this.Omi = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(1), () =>
            new WheelTowerModeResultItem_1.WheelTowerModeResultItem, void 0, !0);
        var e = this.OpenParam;
        await this.Omi?.RefreshByDataAsync(e.dmC)
    }
}
exports.WheelTowerReviewView = WheelTowerReviewView;
//# sourceMappingURL=WheelTowerReviewView.js.map
