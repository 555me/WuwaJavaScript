"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MatchThreeFailPopView = void 0;
const UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase");
class MatchThreeFailPopView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.K9S = void 0;
        this.Q9S = e =>
        {
            this.K9S?.()
        }
    }
    OnStart()
    {
        this.K9S = this.OpenParam
    }
    OnFinishShow()
    {
        this.CloseMe(this.Q9S)
    }
}
exports.MatchThreeFailPopView = MatchThreeFailPopView;
//# sourceMappingURL=MatchThreeFailPopView.js.map
