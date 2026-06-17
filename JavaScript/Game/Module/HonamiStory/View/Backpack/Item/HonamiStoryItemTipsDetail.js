"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryItemTipsDetail = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    HonamiStoryWeaponTagItem_1 = require("../../Items/HonamiStoryWeaponTagItem"),
    TIPS_OFFSET_WIDTH = 50;
class HonamiStoryItemTipsDetail extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.It_ = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.It_ = new HonamiStoryWeaponTagItem_1.HonamiStoryWeaponTagItem, await this.It_
            .CreateThenShowByActorAsync(this.GetItem(8)
                .GetOwner())
    }
    Refresh(t, e) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), t.GetName()), this.GetText(2)
            .SetText(t.GetSellPrice()
                .toString()), this.GetItem(8)
            .SetUIActive(!1), 2 !== t.GetItemType() && (t = t) && 0 !== t.GetBuffTempIdList()
            .length && 0 !== t.GetWeaponTag() && (this.It_.Refresh(t.GetWeaponTag(), !1, -1), this.GetItem(8)
                .SetUIActive(!0))
    }
    AddHotKey(t) {
        t.SetUIActive(!0), t.SetUIParent(this.GetItem(4))
    }
    SetAutoLocation(t) {
        var e = this.GetText(0)
            .GetTextRenderSize()
            .X,
            e = LguiUtil_1.LguiUtil.GetAdaptiveTipsPosition(t, this.RootItem, e + TIPS_OFFSET_WIDTH),
            i = this.GetItem(6)
            .Width,
            t = t.Height > t.Width ? -t.Width / 2 : -t.Height / 2,
            i = (e.X = e.X + i, e.Z = e.Z + t, e.ToUeVectorOld());
        this.RootItem.SetUIWorldLocation(i)
    }
}
exports.HonamiStoryItemTipsDetail = HonamiStoryItemTipsDetail;
//# sourceMappingURL=HonamiStoryItemTipsDetail.js.map
