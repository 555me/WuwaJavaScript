"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DrinksQTESectionItem = exports.DrinksQTEButton = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout");
class DrinksQTEButton extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.OnClickedCb = void 0, this.CanClick = !1, this.OnClickedBtn = () => {
            this.OnClickedCb && this.CanClick && (this.CanClick = !1, this.OnClickedCb())
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UISprite]
        ], this.BtnBindInfo = [
            [0, this.OnClickedBtn]
        ]
    }
    OnStart() {
        this.SetSelfActive(!0)
    }
    SetSelfActive(e) {
        this.GetSprite(1)
            ?.SetFillAmount(e ? 1 : 0), this.CanClick = e, this.GetButton(0)
            ?.SetSelfInteractive(e)
    }
    OnTick(e) {
        this.GetSprite(1)
            ?.SetFillAmount(Math.max(0, e)), e <= 0 && this.OnClickedBtn()
    }
}
exports.DrinksQTEButton = DrinksQTEButton;
class DrinksQTESectionItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Layout = void 0, this.LevelSequencePlayer = void 0, this.bXf = () =>
            new DrinksQTESectionFlaovr
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UIHorizontalLayout],
            [3, UE.UIItem]
        ]
    }
    OnStart() {
        this.LevelSequencePlayer = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.Layout =
            new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(2), this.bXf)
    }
    ApplyDrinkData(e) {
        var t, i, s = [];
        for ([t, i] of ConfigManager_1.ConfigManager.DrinksConfig.GetDrinkBase(e)
            .Flavor) {
            var r = {
                Type: t,
                Value: i
            };
            s.push(r)
        }
        this.Layout.RefreshByData(s), this.RootItem?.SetAlpha(1)
    }
    SetIsSelected(e) {
        this.RootItem?.SetAlpha(e ? 1 : .5), e && this.LevelSequencePlayer?.PlayLevelSequenceByName("Start")
    }
}
exports.DrinksQTESectionItem = DrinksQTESectionItem;
class DrinksQTESectionFlaovr extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText]
        ]
    }
    Refresh(e, t, i) {
        var s = ConfigManager_1.ConfigManager.DrinksConfig.GetFlavorType(e.Type);
        this.SetTextureByPath(s.Icon, this.GetTexture(0)), this.GetText(1)
            ?.SetText(String(e.Value))
    }
}
//# sourceMappingURL=DrinksQTEItem.js.map
