"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoguelikePhantomNewUnlockView = void 0;
const UE = require("ue"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    RoguelikePhantomSelectDragItem_1 = require("../PhantomSelect/RoguelikePhantomSelectDragItem");
class RoguelikePhantomNewUnlockView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.yho = void 0, this._0o = () => {
            this.CloseMe()
        }, this.QqC = () => {
            var e = new RoguelikePhantomSelectDragItem_1.RoguelikePhantomSelectDragItem;
            return e.CanToggleStateChange = this.I2C, e
        }, this.I2C = e => !1
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIScrollViewWithScrollbarComponent],
            [5, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this._0o]
        ]
    }
    async OnBeforeStartAsync() {
        await LguiUtil_1.LguiUtil.LoadPrefabByResourceIdAsync("UiItem_RoguePhantomList", this.GetItem(5)), this
            .yho = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(4), this
            .QqC);
        var i = this.OpenParam,
            t = [];
        for (let e = 0; e < i.length; e++) {
            var s = {
                PhantomId: i[e],
                Index: e,
                IsLock: !1
            };
            t.push(s)
        }
        await this.yho.RefreshByDataAsync(t), this.yho.GetScrollItemList()
            .forEach(e => {
                e.SetToggleInteractive(!1)
            })
    }
}
exports.RoguelikePhantomNewUnlockView = RoguelikePhantomNewUnlockView;
//# sourceMappingURL=RoguelikePhantomNewUnlockView.js.map
