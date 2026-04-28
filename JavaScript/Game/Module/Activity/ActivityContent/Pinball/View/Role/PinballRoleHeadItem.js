"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballRoleHeadItem = void 0;
const UE = require("ue"),
    RedDotController_1 = require("../../../../../../RedDot/RedDotController"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract");
class PinballRoleHeadItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.OnSelectCallBack = void 0, this.MUt = () => {
            return !(!this.Pe || 1 === this.GetExtendToggle(0).GetToggleState() && this.Pe.IsSelected)
        }, this.Yai = t => {
            1 === t && this.ScrollViewDelegate?.SelectGridProxy(this.GridIndex, this.DisplayIndex, !0)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UITexture],
            [2, UE.UITexture],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.Yai]
        ]
    }
    OnStart() {
        this.GetExtendToggle(0).CanExecuteChange.Bind(this.MUt)
    }
    Refresh(t, s, i) {
        this.Pe = t, this.RefreshSelectState(!0), this.RefreshHeadTexture(), this.RefreshLockState(), this.RefreshTrailState(), this.Pe.NeedRedDot ? (this.UnBindRedDot(), this.BindRedDot()) : this.GetItem(4)?.SetUIActive(!1)
    }
    RefreshSelectState(t) {
        var s = this.Pe?.IsSelected ?? !1 ? 1 : 0;
        this.GetExtendToggle(0).SetToggleState(s, !1, !1, t)
    }
    RefreshHeadTexture() {
        var t;
        this.Pe && (t = this.Pe.RoleConfig.MiddleIcon, this.SetTextureByPath(t, this.GetTexture(1)), this.SetTextureByPath(t, this.GetTexture(2)))
    }
    RefreshLockState() {
        var t, s;
        this.Pe && (t = this.Pe.IsLocked, this.GetItem(3).SetUIActive(t), (s = this.GetTexture(1)).SetChangeColor(t, s.changeColor), (s = this.GetTexture(2)).SetChangeColor(t, s.changeColor))
    }
    RefreshTrailState() {
        this.Pe && this.GetItem(5).SetUIActive(this.Pe.IsTrail)
    }
    BindRedDot() {
        this.Pe && RedDotController_1.RedDotController.BindRedDot("RedDotPinballRole", this.GetItem(4), void 0, this.Pe.RoleConfig.Id)
    }
    UnBindRedDot() {
        this.Pe && RedDotController_1.RedDotController.UnBindGivenUi("RedDotPinballRole", this.GetItem(4))
    }
    OnSelected(t) {
        this.GetExtendToggle(0)?.SetToggleState(1, t), this.OnSelectCallBack?.(this.Pe)
    }
    OnDeselected(t) {
        this.Pe.IsSelected = !1, this.GetExtendToggle(0)?.SetToggleState(0, t)
    }
    OnDestroy() {
        this.UnBindRedDot()
    }
}
exports.PinballRoleHeadItem = PinballRoleHeadItem;
//# sourceMappingURL=PinballRoleHeadItem.js.map