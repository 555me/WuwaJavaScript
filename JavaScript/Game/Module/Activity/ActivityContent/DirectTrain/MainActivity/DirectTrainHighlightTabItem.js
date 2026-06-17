"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DirectTrainHighlightTabItem = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../../Util/LguiUtil");
class DirectTrainHighlightTabItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.UIi = void 0, this.N8e = () => {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 95,
                "[DirectTrainMain] HighlightTab点击", ["id", this.Pe?.Id ?? 0]), this.Pe && this.UIi?.(
                this.Pe)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.N8e]
        ]
    }
    SetOnSelectCallback(t) {
        this.UIi = t
    }
    Refresh(t, i, e) {
        this.Pe = t, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), t.TabTitle), this.RefreshToggleState(
            i)
    }
    GetKey(t, i) {
        return t.Id
    }
    OnSelected(t) {
        this.RefreshToggleState(!0), t && this.Pe && this.UIi?.(this.Pe)
    }
    OnDeselected(t) {
        this.RefreshToggleState(!1)
    }
    RefreshToggleState(t) {
        var i = this.GetExtendToggle(0);
        i && i.SetToggleState(t ? 1 : 0, !1)
    }
}
exports.DirectTrainHighlightTabItem = DirectTrainHighlightTabItem;
//# sourceMappingURL=DirectTrainHighlightTabItem.js.map
