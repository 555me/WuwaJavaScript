"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RouletteViewPanelHandle = void 0;
const UiNavigationLogic_1 = require("../UiNavigationLogic"),
    SpecialPanelHandleBase_1 = require("./SpecialPanelHandleBase");
class RouletteViewPanelHandle extends SpecialPanelHandleBase_1.SpecialPanelHandleBase {
    constructor() {
        super(...arguments), this.aBo = void 0
    }
    OnGetSuitableNavigationListenerList(i) {
        return !i && (i = this.GetNavigationGroup("GroupTab2"), UiNavigationLogic_1.UiNavigationLogic
            .HasActiveListenerInGroup(i)) ? (i = this.GetNavigationGroup("Group2"), UiNavigationLogic_1
            .UiNavigationLogic.HasActiveListenerInGroup(i) ? (this.aBo || (this.aBo = [...this
                    .DefaultNavigationListener
                ], 2 <= this.aBo.length && (i = this.aBo[0], this.aBo[0] = this.aBo[1], this.aBo[1] =
                i)), this.aBo) : ((i = this.DefaultNavigationListener[0])
                .GetNavigationGroup()
                .LastSelectListener && (i = i.GetNavigationGroup()
                    .LastSelectListener, this.DefaultNavigationListener[0] = i), this
                .DefaultNavigationListener)) : this.DefaultNavigationListener
    }
}
exports.RouletteViewPanelHandle = RouletteViewPanelHandle;
//# sourceMappingURL=RouletteViewPanelHandle.js.map
