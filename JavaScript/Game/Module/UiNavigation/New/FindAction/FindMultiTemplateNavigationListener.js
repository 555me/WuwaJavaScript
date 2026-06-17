"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FindMultiTemplateNavigationListener = void 0;
const TsUiNavigationBehaviorListener_1 = require("../TsUiNavigationBehaviorListener"),
    FindActionBase_1 = require("./FindActionBase");
class FindMultiTemplateNavigationListener extends FindActionBase_1.FindActionBase {
    FindNavigation(i) {
        var e, t, a, s = this.Params[0];
        s && s.ScrollProxy && s.ScrollProxy.ScrollView ? (e = s.ScrollProxy.ScrollView, t = this.Params[1], (a =
                e.GetNavigationComponentByGridIndex(t)) ? (i.Listener = a.GetOwner()
                ?.GetComponentByClass(TsUiNavigationBehaviorListener_1.TsUiNavigationBehaviorListener
                    .StaticClass()), i.Result = 1) : e.IsInDisplayRange(t) ? (i.Listener = s, i.Result =
            1) : (i.Listener = void 0, i.Result = 8)) : (i.Listener = void 0, i.Result = 2)
    }
}
exports.FindMultiTemplateNavigationListener = FindMultiTemplateNavigationListener;
//# sourceMappingURL=FindMultiTemplateNavigationListener.js.map
