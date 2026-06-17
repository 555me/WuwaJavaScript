"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RacingBetsDangoTerrainView = void 0;
const UE = require("ue"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    RacingBetsDangoTerrainItem_1 = require("./Item/RacingBetsDangoTerrainItem");
class RacingBetsDangoTerrainView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.$qC = void 0, this.lyt = () => {
            this.CloseMe()
        }, this.WqC = () => new RacingBetsDangoTerrainItem_1.RacingBetsDangoTerrainItem
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIVerticalLayout],
            [2, UE.UIItem],
            [3, UE.UIButtonComponent],
            [4, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.lyt],
            [3, this.lyt]
        ]
    }
    async OnBeforeStartAsync() {
        var e = this.OpenParam;
        void 0 !== e && (this.$qC = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(1), this.WqC),
            await this.$qC.RefreshByDataAsync(e), this.GetText(4)
            ?.ShowTextNew("Dango_ActivityPage_TerrainTitle"))
    }
}
exports.RacingBetsDangoTerrainView = RacingBetsDangoTerrainView;
//# sourceMappingURL=RacingBetsDangoTerrainView.js.map
