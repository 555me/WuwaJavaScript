"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.NavigationChatPhraseToggle = void 0;
const UiManager_1 = require("../../../../../Ui/UiManager");
NavigationButton_1 = require("../NavigationButton");
class NavigationChatPhraseToggle extends NavigationButton_1.NavigationButton
{

    constructor()
    {

        super(...arguments);
        this.ProxyInternal = void 0
    }
    get Proxy()
    {

        var t;
        return this.ProxyInternal || (t = UiManager_1.UiManager.GetViewByName("PhoneMsgPanelViewBig")) && (this.ProxyInternal = t.GetProxy());
        this.ProxyInternal
    }
    OnNotifyFocusListener(t)
    {

        this.Proxy && !t && this.Proxy.SetChatSelectPanelBlackMarkEnable(!0)
    }
}
exports.NavigationChatPhraseToggle = NavigationChatPhraseToggle;
//# sourceMappingURL=NavigationChatPhraseToggle.js.map
