"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryItemTipsHotKey = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../../Util/LguiUtil");
class HonamiStoryItemTipsHotKey extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem]
        ]
    }
    SetAutoLocation(e) {
        var t = LguiUtil_1.LguiUtil.GetAdaptiveTipsPosition(e, this.RootItem),
            i = this.GetItem(1)
            .Width,
            e = e.Height > e.Width ? -e.Width / 2 : -e.Height / 2,
            i = (t.X = t.X + i, t.Z = t.Z + e, t.ToUeVectorOld());
        this.RootItem.SetUIWorldLocation(i)
    }
}
exports.HonamiStoryItemTipsHotKey = HonamiStoryItemTipsHotKey;
//# sourceMappingURL=HonamiStoryItemTipsHotKey.js.map
