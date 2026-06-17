"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FindNavigationByListener = void 0;
const FindActionBase_1 = require("./FindActionBase");
class FindNavigationByListener extends FindActionBase_1.FindActionBase
{

    FindNavigation(i)
    {

        var e = this.Params[0];
        this.PanelConfig.CommonFindNavigationByListener(i, e, !0)
    }
}
exports.FindNavigationByListener = FindNavigationByListener;
//# sourceMappingURL=FindNavigationByListener.js.map
