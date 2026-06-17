"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SurvivorsCardTipsView = void 0;
const UE = require("ue"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    SurvivorsRogueCardBase_1 = require("../../Card/SurvivorsRogueCardBase");
class SurvivorsCardTipsView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.eVi = void 0, this.Jvt = () => {
            this.CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.Jvt]
        ]
    }
    async OnBeforeStartAsync() {
        this.eVi = new SurvivorsRogueCardBase_1.SurvivorsRogueCardBase, await this.eVi
            .CreateThenShowByActorAsync(this.GetItem(1)
                .GetOwner())
    }
    OnStart() {
        var s = this.OpenParam;
        this.eVi?.Apply(s)
    }
}
exports.SurvivorsCardTipsView = SurvivorsCardTipsView;
//# sourceMappingURL=SurvivorsCardTipsView.js.map
