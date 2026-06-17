"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.NavigationChatTalkPartnerToggle = void 0;
const UiManager_1 = require("../../../../../Ui/UiManager");
NavigationToggle_1 = require("../NavigationToggle");
class NavigationChatTalkPartnerToggle extends NavigationToggle_1.NavigationToggle
{

    constructor()
    {

        super(...arguments);
        this.ProxyInternal = void 0
    }
    get Proxy()
    {

        var e;
        return this.ProxyInternal || (e = UiManager_1.UiManager.GetViewByName("PhoneMsgPanelViewBig")) && (this.ProxyInternal = e.GetProxy());
        this.ProxyInternal
    }
    OnCanFocusInScrollOrLayout()
    {

        return this.IsInteractive, !1
    }
    OnNotifyFocusListener(e)
    {

        this.Proxy && !e && this.Proxy.SetChatSelectPanelBlackMarkEnable(!1)
    }
}
exports.NavigationChatTalkPartnerToggle = NavigationChatTalkPartnerToggle;
//# sourceMappingURL=NavigationChatTalkPartnerToggle.js.map
