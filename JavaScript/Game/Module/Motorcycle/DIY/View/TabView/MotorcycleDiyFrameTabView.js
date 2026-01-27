"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleDiyFrameTabView = void 0;
const UE = require("ue"),
    UiTabViewBase_1 = require("../../../../../Ui/Base/UiTabViewBase"),
    LoopScrollView_1 = require("../../../../Util/ScrollView/LoopScrollView"),
    MotorcycleDiyFrameItem_1 = require("../../Item/MotorcycleDiyFrameItem");
class MotorcycleDiyFrameTabView extends UiTabViewBase_1.UiTabViewBase {
    constructor() {
        super(...arguments), this.OCf = void 0, this.GCf = () => {
            return new MotorcycleDiyFrameItem_1.FrameItem
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UILoopScrollViewComponent],
            [1, UE.UIItem],
            [2, UE.UIItem]
        ]
    }
    OnStart() {
        this.OCf = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(0), this.GetItem(2).GetOwner(), this.GCf, !0)
    }
    RefreshByData() {
        this.OCf?.RefreshByData([])
    }
}
exports.MotorcycleDiyFrameTabView = MotorcycleDiyFrameTabView;
//# sourceMappingURL=MotorcycleDiyFrameTabView.js.map