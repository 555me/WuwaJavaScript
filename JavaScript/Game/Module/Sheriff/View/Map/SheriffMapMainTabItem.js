"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SheriffMapMainTabItem = void 0;
const UE = require("ue"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class SheriffMapMainTabItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.SelectCallBack = void 0, this.jbe = t => {
            0 !== t && (this.ScrollViewDelegate?.SelectGridProxy(this.GridIndex, this.DisplayIndex, !1),
                this.Pe) && this.SelectCallBack?.(this.Pe)
        }, this.yMa = () => {
            this.Pe?.HintTxt && ControllerHolder_1.ControllerHolder.ScrollingTipsController
                .ShowTipsByTextId(this.Pe.HintTxt)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText],
            [2, UE.UISprite]
        ], this.BtnBindInfo = [
            [0, this.jbe]
        ]
    }
    OnStart() {
        this.GetExtendToggle(0)
            .SetToggleStateForce(0, !1), this.GetExtendToggle(0)
            .bLockStateOnSelect = !0, this.GetExtendToggle(0)
            .OnUndeterminedClicked.Add(this.yMa)
    }
    Refresh(t, i, e) {
        this.Pe = t, LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(1), t.TabTxt), this.TrySetSpriteByPath(
                t.TabIcon, this.GetSprite(2), !1), t.IsLock && this.GetExtendToggle(0)
            .SetToggleStateForce(2, !1)
    }
    OnSelected(t) {
        this.GetExtendToggle(0)
            .SetToggleStateForce(1, t)
    }
    OnDeselected(t) {
        this.GetExtendToggle(0)
            .SetToggleStateForce(0, t)
    }
    GetKey(t, i) {
        return t.TabType
    }
}
exports.SheriffMapMainTabItem = SheriffMapMainTabItem;
//# sourceMappingURL=SheriffMapMainTabItem.js.map
