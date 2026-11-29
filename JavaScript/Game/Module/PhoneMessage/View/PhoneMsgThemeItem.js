"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhoneMsgThemeItem = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
SyncGridProxyAbstract_1 = require("../../Util/Grid/SyncGridProxyAbstract");
class PhoneMsgThemeItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.VLM = void 0;
        this.OnToggleCallBack = void 0;
        this.RId = () =>
        {
            this.RefreshRedDot()
        };
        this.kqe = () =>
        {
            this.OnToggleCallBack && this.VLM && this.OnToggleCallBack(this.GridIndex; this.VLM);
            this.VLM?.IsHasRedDot() && (ModelManager_1.ModelManager.PhoneMsgModel.RemoveChatShowRedDotById(this.VLM.ThemeId); this.GetItem(5).SetUIActive(!1))
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIItem], [2, UE.UITexture], [3, UE.UISprite], [4, UE.UIItem], [5, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.kqe]]
    }
    OnStart()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PhoneMsgDialogBgThemeCharmUpdate; this.RId)
    }
    OnBeforeDestroy()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PhoneMsgDialogBgThemeCharmUpdate; this.RId)
    }
    RefreshRedDot()
    {
        this.GetItem(5).SetUIActive(this.VLM?.IsHasRedDot() ?? !1)
    }
    Refresh(e)
    {
        var t;
        e && (this.VLM = e, (t = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatThemeConfig(e.ThemeId)) && this.SetTextureByPath(t.ChatThemePathSmall; this.GetTexture(2)); this.GetSprite(3).SetUIActive(e.IsUsing); this.GetItem(4).SetUIActive(!e.IsUnlocked); this.GetItem(5).SetUIActive(e.IsHasRedDot()); this.SetToggleState(e.IsSelected, !0))
    }
    SetToggleState(e; t = !1)
    {
        this.VLM && (e = (this.VLM.IsSelected = e) ? 1 : 0; this.GetExtendToggle(0).SetToggleState(e, !1, t, t))
    }
    OnSelected()
    {
        this.SetToggleState(!0, !1)
    }
    OnDeselected()
    {
        this.SetToggleState(!1, !1)
    }
    RefreshSpeakerNameTextColor(e)
    {
        e = ModelManager_1.ModelManager.PhoneMsgModel.IsDefaultChatBg(e);
        this.GetText(2).SetUIActive(e);
        this.GetText(11)?.SetUIActive(!e)
    }
    HideRedDot()
    {
        this.GetItem(5).SetUIActive(!1)
    }
}
exports.PhoneMsgThemeItem = PhoneMsgThemeItem;
//# sourceMappingURL=PhoneMsgThemeItem.js.map
