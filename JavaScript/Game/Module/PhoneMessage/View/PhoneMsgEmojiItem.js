"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhoneMsgEmojiItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract");
class PhoneMsgEmojiItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Data = void 0, this.OnClickDelegate = void 0, this.kqe = () => {
            this.OnClickDelegate?.(this.GridIndex)
        }, this.Lke = () => !1
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UITexture]
        ]
    }
    OnStart() {
        super.OnStart();
        var t = this.GetExtendToggle(0);
        t.OnPointDownCallBack.Bind(this.kqe), t.CanExecuteChange.Bind(this.Lke)
    }
    Refresh(t, r, s) {
        this.Data = t;
        var e = this.GetTexture(1),
            t = ConfigManager_1.ConfigManager.ChatConfig.GetExpressionConfig(t);
        t && (t = t.ExpressionTexturePath, this.SetTextureByPath(t, e, void 0))
    }
}
exports.PhoneMsgEmojiItem = PhoneMsgEmojiItem;
//# sourceMappingURL=PhoneMsgEmojiItem.js.map