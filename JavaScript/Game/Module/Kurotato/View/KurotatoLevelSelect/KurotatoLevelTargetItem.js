"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KurotatoLevelTargetItem = exports.KurotatoLevelTargetItemData = void 0;
const UE = require("ue"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class KurotatoLevelTargetItemData {
    constructor() {
        this.Text = "", this.IsFinish = !1, this.IsEndless = !1
    }
}
exports.KurotatoLevelTargetItemData = KurotatoLevelTargetItemData;
class KurotatoLevelTargetItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIItem],
            [2, UE.UIItem]
        ]
    }
    Refresh(t, e, r) {
        var s = this.GetText(0);
        LguiUtil_1.LguiUtil.SetLocalTextNew(s, t.Text), s?.SetChangeColor(t.IsFinish, s.changeColor), this
            .GetItem(1)
            ?.SetUIActive(!t.IsEndless && t.IsFinish), this.GetItem(2)
            ?.SetUIActive(!t.IsEndless && !t.IsFinish)
    }
}
exports.KurotatoLevelTargetItem = KurotatoLevelTargetItem;
//# sourceMappingURL=KurotatoLevelTargetItem.js.map
