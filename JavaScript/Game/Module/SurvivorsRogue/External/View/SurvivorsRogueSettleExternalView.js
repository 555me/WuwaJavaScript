"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SurvivorsRogueSettleExternalView = void 0;
const SurvivorsRogueSettleBaseView_1 = require("../../RogueFlow/View/SurvivorsRogueSettleBaseView");
class SurvivorsRogueSettleExternalView extends SurvivorsRogueSettleBaseView_1.SurvivorsRogueSettleBaseView
{

    constructor()
    {

        super(...arguments);
        this.OnClickBtnReturnMain = () =>
        {

            this.CloseMe()
        }
    }
    GetViewInfo()
    {

        return this.OpenParam
    }
}
exports.SurvivorsRogueSettleExternalView = SurvivorsRogueSettleExternalView;
//# sourceMappingURL=SurvivorsRogueSettleExternalView.js.map
