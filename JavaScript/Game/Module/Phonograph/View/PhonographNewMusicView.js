"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhonographNewMusicView = void 0;
const UE = require("ue"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    PhonographNewMusicItem_1 = require("../Component/PhonographNewMusicItem");
class PhonographNewMusicView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.GenericLayout = void 0, this.yUc = void 0, this.OnCreateItem = () =>
            new PhonographNewMusicItem_1.PhonographNewMusicItem, this.OnBtnMask = () => {
                this.CloseMe()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIVerticalLayout],
            [2, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.OnBtnMask]
        ]
    }
    async OnBeforeStartAsync() {
        this.yUc = this.OpenParam, this.yUc && (this.GenericLayout = new GenericLayout_1.GenericLayout(this
            .GetVerticalLayout(1), this.OnCreateItem), await this.GenericLayout.RefreshByDataAsync(this
            .yUc.UnlockMusicList, !0))
    }
    OnBeforeDestroy() {
        this.yUc?.CloseCallback?.()
    }
}
exports.PhonographNewMusicView = PhonographNewMusicView;
//# sourceMappingURL=PhonographNewMusicView.js.map
