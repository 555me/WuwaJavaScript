"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleLangCustomElementTabItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    FILTER_ALL_ID = 0;
class RoleLangCustomElementTabItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.CurElementId = 0, this.OnToggleStateChangedCallback = void 0, this
            .OnToggleSelectedCheck = void 0, this.RefreshTransition = () => {
                var t = this.GetUiExtendToggleSpriteTransition(3);
                t && t.SetAllStateSprite(this.GetSprite(0)
                    .GetSprite())
            }, this.sui = t => {
                this.OnToggleStateChangedCallback?.(this.CurElementId)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIExtendToggle],
            [2, UE.UIItem],
            [3, UE.UIExtendToggleSpriteTransition],
            [4, UE.UISprite]
        ]
    }
    OnStart() {
        this.GetExtendToggle(1)
            .OnStateChange.Add(this.sui)
    }
    Refresh(t, i, s) {
        var e;
        (this.CurElementId = t) === FILTER_ALL_ID ? (e = ConfigManager_1.ConfigManager.UiResourceConfig
                .GetResourcePath("SP_TutorialIconAll"), this.SetSpriteByPath(e, this.GetSprite(0), !1, void 0,
                    this.RefreshTransition)) : (e = ConfigManager_1.ConfigManager.ElementInfoConfig
                .GetElementInfo(t)
                .SpriteIcon1, this.SetSpriteByPath(e, this.GetSprite(0), !1, void 0, this.RefreshTransition)),
            this.OnToggleSelectedCheck && this.SetSelected(this.OnToggleSelectedCheck(t))
    }
    RefreshSelected() {
        this.OnToggleSelectedCheck && this.SetSelected(this.OnToggleSelectedCheck(this.CurElementId))
    }
    SetSelected(t, i = !1) {
        this.GetExtendToggle(1)
            .SetToggleState(t ? 1 : 0, i)
    }
}
exports.RoleLangCustomElementTabItem = RoleLangCustomElementTabItem;
//# sourceMappingURL=RoleLangCustomElementTabItem.js.map
