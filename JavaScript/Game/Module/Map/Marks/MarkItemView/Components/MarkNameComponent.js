"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MarkNameComponent = void 0;
const UE = require("ue"),
    MarkPanelBase_1 = require("../MarkPanelBase");
class MarkNameComponent extends MarkPanelBase_1.MarkPanelBase {
    constructor() {
        super(...arguments), this.OPt = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText]
        ]
    }
    OnBeforeShow() {
        this.oCo()
    }
    SetNameParam(e) {
        this.OPt = e, this.IsShowOrShowing && this.oCo()
    }
    oCo() {
        var e;
        this.OPt && (e = this.GetText(0)) && (this.OPt.FontSize && e.SetFontSize(this.OPt.FontSize), this.OPt
            .AnchorOffset && e.SetAnchorOffset(this.OPt.AnchorOffset), this.OPt.OutlineSize && (e
                .outlineSize = this.OPt.OutlineSize), this.OPt.OutlineColor && e.SetFontOutlineColor(this
                .OPt.OutlineColor), e.SetText(this.OPt.Txt))
    }
}
exports.MarkNameComponent = MarkNameComponent;
//# sourceMappingURL=MarkNameComponent.js.map
