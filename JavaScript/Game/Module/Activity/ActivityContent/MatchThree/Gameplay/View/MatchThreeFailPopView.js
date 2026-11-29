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
        this.MyM = void 0;
        this.EyM = e =>
        {
            this.MyM?.()
        }
    }
    OnStart()
    {
        this.MyM = this.OpenParam
    }
    OnFinishShow()
    {
        this.CloseMe(this.EyM)
    }
}
exports.MatchThreeFailPopView = MatchThreeFailPopView;
//# sourceMappingURL=MatchThreeFailPopView.js.map
