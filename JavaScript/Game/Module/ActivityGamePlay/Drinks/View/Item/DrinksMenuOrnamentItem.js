"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DrinksMenuOrnamentItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../../Util/LguiUtil");
class DrinksMenuOrnamentItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Id = 0, this.IsSelectOnCb = void 0, this.OnToggleStateChangeFunction = void 0,
            this.Yai = t => {
                1 === t && this.OnToggleStateChangeFunction && this.OnToggleStateChangeFunction(this.Id)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UITexture],
            [2, UE.UIText]
        ]
    }
    OnStart() {
        this.GetExtendToggle(0)
            .OnStateChange.Add(this.Yai)
    }
    OnSelected(t) {
        this.IsSelectOnCb && 0 !== this.Id && this.Oei(this.IsSelectOnCb(this.Id))
    }
    Refresh(t, i, e) {
        this.Id = t;
        var s = ConfigManager_1.ConfigManager.DrinksConfig.GetOrnament(t);
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), s.Name), this.SetTextureByPath(s.Icon, this
            .GetTexture(1)), this.IsSelectOnCb && this.Oei(this.IsSelectOnCb(t))
    }
    Oei(t, i = !1) {
        this.GetExtendToggle(0)
            .SetToggleState(t ? 1 : 0, i)
    }
}
exports.DrinksMenuOrnamentItem = DrinksMenuOrnamentItem;
//# sourceMappingURL=DrinksMenuOrnamentItem.js.map
