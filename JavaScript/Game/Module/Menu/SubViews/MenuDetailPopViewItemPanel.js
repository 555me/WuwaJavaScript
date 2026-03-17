"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MenuDetailPopViewItemView = exports.MenuDetailPopViewItemPanel = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    MediaPlayer_1 = require("../../Common/MediaPlayer"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    VIDEO_NAME = "MenuDetailPopViewItemPanel";
class MenuDetailPopViewItemPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Yzt = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        return this.Yzt = new MenuDetailPopViewItemView(this.GetText(1), this.GetTexture(0), (e, i) => {
            this.SetTextureByPath(e, i)
        }), Promise.resolve()
    }
    RefreshByData(e) {
        this.Yzt?.RefreshByData(e)
    }
    OnBeforeDestroy() {
        this.Yzt?.Clear(), this.Yzt = void 0
    }
}
exports.MenuDetailPopViewItemPanel = MenuDetailPopViewItemPanel;
class MenuDetailPopViewItemView {
    constructor(e, i, t) {
        this.jsi = void 0, this.FrC = void 0, this.NrC = () => {}, this.wNo = void 0, this.jsi = e, this.FrC = i, this.NrC = t
    }
    RefreshByData(e) {
        var i = this.jsi;
        i?.SetUIActive(0 < e.Title.length), i && 0 < e.Title.length && LguiUtil_1.LguiUtil.SetLocalTextNew(i, e.Title), 0 === e.ShowType ? this.NrC(e.ResourcePath, this.FrC) : 1 !== e.ShowType && 2 !== e.ShowType || (this.wNo = this.wNo ?? new MediaPlayer_1.MediaPlayer(this.FrC), this.wNo.PlayVideo(VIDEO_NAME, e.ResourcePath, !0))
    }
    Clear() {
        this.wNo?.Clear(), this.wNo = void 0
    }
}
exports.MenuDetailPopViewItemView = MenuDetailPopViewItemView;
//# sourceMappingURL=MenuDetailPopViewItemPanel.js.map