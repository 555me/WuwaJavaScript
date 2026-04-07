"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.NavigationChatPhraseToggle = void 0;
const UiManager_1 = require("../../../../../Ui/UiManager"),
    NavigationToggle_1 = require("../NavigationToggle");
class NavigationChatPhraseToggle extends NavigationToggle_1.NavigationToggle {
    constructor() {
        super(...arguments), this.ProxyInternal = void 0
    }
    get Proxy() {
        var e;
        return this.ProxyInternal || (e = UiManager_1.UiManager.GetViewByName("PhoneMsgPanelViewBig")) && (this.ProxyInternal = e.GetProxy()), this.ProxyInternal
    }
    OnNotifyFocusListener(e) {
        this.Proxy && !e && this.Proxy.SetChatSelectPanelBlackMarkEnable(!0)
    }
}
exports.NavigationChatPhraseToggle = NavigationChatPhraseToggle;
//# sourceMappingURL=NavigationChatPhraseToggle.js.map