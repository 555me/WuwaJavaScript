"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RacingBetsDangoSkillView = void 0;
const UE = require("ue"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    RacingBetsDangoSkillItem_1 = require("./Item/RacingBetsDangoSkillItem");
class RacingBetsDangoSkillView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.aNc = void 0, this.PNo = void 0, this.lyt = () => {
            this.PNo?.(), this.CloseMe()
        }, this.hNc = () => new RacingBetsDangoSkillItem_1.RacingBetsDangoSkillItem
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
        var i = this.OpenParam;
        this.PNo = i?.CloseCallback, void 0 !== i?.DangoList && (this.aNc = new GenericLayout_1.GenericLayout(
                this.GetVerticalLayout(1), this.hNc), await this.aNc.RefreshByDataAsync(i.DangoList), this
            .GetText(4)
            ?.ShowTextNew("Dango_ActivityPage_SkillTitle"))
    }
}
exports.RacingBetsDangoSkillView = RacingBetsDangoSkillView;
//# sourceMappingURL=RacingBetsDangoSkillView.js.map
