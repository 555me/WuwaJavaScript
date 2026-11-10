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
        this.vaM = void 0;
        this.yaM = e =>
        {
            this.vaM?.()
        }
    }
    OnStart()
    {
        this.vaM = this.OpenParam
    }
    OnFinishShow()
    {
        this.CloseMe(this.yaM)
    }
}
exports.MatchThreeFailPopView = MatchThreeFailPopView;
//# sourceMappingURL=MatchThreeFailPopView.js.map
