"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchBuffItem = void 0;
const UE = require("ue"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class FloroRanchBuffItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UITexture],
            [5, UE.UIText]
        ]
    }
    OnStart() {
        var r = {
            UiText: this.GetText(3),
            ViewType: 0,
            Style: 2,
            ReportType: 8
        };
        ControllerHolder_1.ControllerHolder.TermExplanationController.RegisterTextHyperlinkByParam(r)
    }
    OnBeforeDestroy() {
        ControllerHolder_1.ControllerHolder.TermExplanationController.UnRegisterTextHyperlink(this.GetText(3))
    }
    Refresh(r, e, t) {
        var o = r.RemindDay,
            s = 0 < o;
        this.GetItem(1)
            ?.SetUIActive(s), s && this.GetText(2)
            ?.SetText(o.toString()), this.GetText(3)
            ?.ShowTextNew(r.GetBuffName()), this.GetTexture(4)
            ?.SetUIActive(!1), this.GetText(5)
            ?.SetUIActive(!1)
    }
}
exports.FloroRanchBuffItem = FloroRanchBuffItem;
//# sourceMappingURL=FloroRanchBuffItem.js.map
