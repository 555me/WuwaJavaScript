"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchRecommendTipView = void 0;
const UE = require("ue"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    FloroRanchUnlockCardData_1 = require("../Data/UnlockData/FloroRanchUnlockCardData"),
    FloroRanchUnlockToyData_1 = require("../Data/UnlockData/FloroRanchUnlockToyData"),
    FloroRanchCommonTipItem_1 = require("./Item/FloroRanchCommonTipItem"),
    FloroRanchHandBookSmallSlotItem_1 = require("./Item/FloroRanchHandBookSmallSlotItem");
class FloroRanchRecommendTipView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.WNp = [], this.KNp = [], this.zRu = -1, this.QNp = void 0, this.hDp = 0, this
            .kD_ = async t => {
                var i = new FloroRanchHandBookSmallSlotItem_1.FloroRanchHandBookSmallSlotItem,
                    a = (i.SetActivityDataType(this.hDp), i.BindClickCallback(this.XNp), this.GetItem(3)),
                    o = this.GetItem(2),
                    a = LguiUtil_1.LguiUtil.CopyItem(a, o),
                    o = (await i.CreateThenShowByActorAsync(a.GetOwner()), this.WNp.push(i), this.WNp
                        .length - 1);
                await i.RefreshAsync(t, !1, o), i.GetRootItem()
                    .SetAlpha(1)
            }, this.XNp = t => {
                t = this.WNp.indexOf(t);
                t < 0 || this.YNp(t)
            }, this.zNp = () => {
                var t;
                this.zRu < 0 || (t = this.WNp[this.zRu]) && t.OnDeselected()
            }, this.lyt = () => {
                this.CloseMe(), this.zRu = -1
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [1, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.lyt]
        ]
    }
    async OnBeforeStartAsync() {
        var t = [],
            i = (this.WNp.length = 0, this.zRu = -1, this.OpenParam);
        this.hDp = i?.ActivityDataType ?? 0, this.KNp.length = 0, i?.RefreshDataList?.length && this.KNp.push(
            ...i.RefreshDataList);
        for (const o of this.KNp) t.push(this.kD_(o));
        await Promise.all(t), this.QNp = new FloroRanchCommonTipItem_1.FloroRanchCommonTipItem, this.QNp
            .TermGroup = 4;
        var a = this.GetItem(1);
        await this.QNp.CreateThenShowByActorAsync(a.GetOwner()), this.KNp.length <= 0 || (await this.JNp(), a =
            i?.DefaultIndex ?? 0, this.YNp(a))
    }
    async JNp() {
        var i = Math.min(this.WNp.length, this.KNp.length),
            a = [];
        for (let t = 0; t < i; t++) a.push(this.WNp[t].RefreshAsync(this.KNp[t], !1, t));
        await Promise.all(a), this.ZNp()
    }
    ZNp() {
        for (const t of this.WNp) t.GetRootItem()
            .SetAlpha(1)
    }
    YNp(t) {
        var i;
        t < 0 || t >= this.KNp.length || (this.zNp(), this.zRu = t, (i = this.WNp[t]) && i.OnSelected(), i =
            this.KNp[t], (t = this.e3p(i)) && this.QNp.RefreshInfoTipByParam(t))
    }
    e3p(t) {
        return t instanceof FloroRanchUnlockCardData_1.FloroRanchUnlockCardData ? {
            TipType: 3,
            CardData: t.GetCardData()
        } : t instanceof FloroRanchUnlockToyData_1.FloroRanchUnlockToyData ? {
            TipType: 2,
            ToyData: t.GetToyData()
        } : void 0
    }
}
exports.FloroRanchRecommendTipView = FloroRanchRecommendTipView;
//# sourceMappingURL=FloroRanchRecommendTipView.js.map
