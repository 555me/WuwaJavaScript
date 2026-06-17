"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PlotTipsView = void 0;
const UE = require("ue"),
    PlotTipsViewBase_1 = require("./PlotTipsViewBase");
class PlotTipsView extends PlotTipsViewBase_1.PlotTipsViewBase {
    constructor() {
        super(), this.ResourceId = "UiView_MascotTips"
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText]
        ]
    }
    OnInit() {
        this.IconItem = this.GetTexture(0), this.SubtitleItem = this.GetText(1)
    }
}
exports.PlotTipsView = PlotTipsView;
//# sourceMappingURL=PlotTipsView.js.map
