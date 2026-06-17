"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.BossPilingBuffItem = exports.BossPilingBuffItemData = exports.BossPilingBuffTitleItem = exports
    .BossPilingBuffTitleItemData = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    SyncGridProxyAbstract_1 = require("../../../Util/Grid/SyncGridProxyAbstract");
class BossPilingBuffTitleItemData {
    constructor() {
        this.Data = 0
    }
    GetTemplateIndex() {
        return 0
    }
    CreateProxy() {
        return new BossPilingBuffTitleItem
    }
}
exports.BossPilingBuffTitleItemData = BossPilingBuffTitleItemData;
class BossPilingBuffTitleItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UISprite]
        ]
    }
    Refresh(t) {
        var s = 5 === t ? "BossPilingActivity_Buff01" : "BossPilingActivity_Buff02",
            i = this.GetText(0),
            e = i.changeColor,
            e = (i.SetChangeColor(5 !== t, e), i.ShowTextNew(s), this.GetSprite(1)),
            s = i.changeColor;
        e.SetChangeColor(5 !== t, s)
    }
}
exports.BossPilingBuffTitleItem = BossPilingBuffTitleItem;
class BossPilingBuffItemData {
    constructor() {
        this.Data = void 0, this.OnToggleClicked = void 0, this.IsSelectedCb = void 0
    }
    GetTemplateIndex() {
        return 1
    }
    CreateProxy() {
        var t = new BossPilingBuffItem;
        return t.OnToggleClicked = this.OnToggleClicked, t.IsSelectedCb = this.IsSelectedCb, t
    }
}
exports.BossPilingBuffItemData = BossPilingBuffItemData;
class BossPilingBuffCountItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText]
        ]
    }
    Refresh(t) {
        this.SetUiActive(2 <= t), t < 2 || this.GetText(0)
            ?.SetText("x" + t)
    }
}
class BossPilingBuffItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract {
    constructor() {
        super(...arguments), this.OnToggleClicked = void 0, this.IsSelectedCb = void 0, this.CountItem = void 0,
            this.CurInfo = void 0, this.Yai = () => {
                this.OnToggleClicked && this.OnToggleClicked(this.CurInfo)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UISprite],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIExtendToggle],
            [7, UE.UIItem],
            [8, UE.UISprite]
        ]
    }
    OnStart() {
        this.GetExtendToggle(6)
            .SetToggleState(0), this.GetExtendToggle(6)
            .bLockStateOnSelect = !0, this.GetExtendToggle(6)
            .OnStateChange.Add(this.Yai), this.CountItem = new BossPilingBuffCountItem, this.CountItem
            .CreateByResourceIdAsync("UiItem_ItemAMult", this.GetItem(4))
            .then(() => {
                0 < this.CurInfo.Count && this.CountItem.Refresh(this.CurInfo.Count)
            })
    }
    Refresh(t) {
        this.CurInfo = t, this.CountItem.IsShowOrShowing && this.CountItem.Refresh(t.Count);
        var s = ConfigManager_1.ConfigManager.BossPilingConfig.GetBuffInfo(t.BuffId);
        this.SetQualityIconById(this.GetSprite(0), s.Quality), this.SetTextureByPath(s.Icon, this.GetTexture(
            1)), this.GetText(2)
            .ShowTextNew(s.Name), this.IsSelectedCb && this.SetSelected(this.IsSelectedCb(t.BuffId))
    }
    SetSelected(t) {
        t = t ? 1 : 0;
        this.GetExtendToggle(6)
            ?.SetToggleState(t)
    }
}
exports.BossPilingBuffItem = BossPilingBuffItem;
//# sourceMappingURL=BossPilingBuffItem.js.map
