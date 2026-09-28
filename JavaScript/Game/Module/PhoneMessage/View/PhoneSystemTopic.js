"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhoneSystemTopic = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
HotKeyComponentUtil_1 = require("../../UiNavigation/UIComponent/HotKeyComponentUtil");
PhoneSystemCharm_1 = require("./PhoneSystemCharm");
PhoneMsgSettingView_1 = require("./PhoneMsgSettingView");
class PhoneSystemTopic extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.LeftChatItem = void 0;
        this.RightChatItem = void 0;
        this.yyM = void 0;
        this.SyM = "";
        this.bYS = void 0;
        this.czS = void 0;
        this.DYS = void 0;
        this.BYS = "";
        this.dzS = "";
        this.xYS = "";
        this.tSM = void 0;
        this.nSM = void 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIText], [4, UE.UIText], [5, UE.UIText], [6, UE.UIText], [7, UE.UIText], [8, UE.UIText], [9, UE.UITexture], [10, UE.UIItem], [11, UE.UITexture], [12, UE.UIItem], [13, UE.UITexture], [14, UE.UIItem], [15, UE.UISprite], [16, UE.UITexture], [17, UE.UISprite], [18, UE.UITexture], [19, UE.UITexture], [20, UE.UITexture], [21, UE.UITexture], [22, UE.UITexture], [23, UE.UIItem], [24, UE.UISprite]];
        this.BtnBindInfo = []
    }
    async OnBeforeStartAsync()
    {
        this.LeftChatItem = new PhoneMsgSettingView_1.SettingPanelChatItem;
        this.RightChatItem = new PhoneMsgSettingView_1.SettingPanelChatRightItem, await Promise.all([this.LeftChatItem.CreateThenShowByActorAsync(this.GetItem(1).GetOwner());
this.RightChatItem.CreateThenShowByActorAsync(this.GetItem(2).GetOwner())]);
        this.SetSpineByCharmId(ModelManager_1.ModelManager.PhoneMsgModel.CurrentUsingChatCharmId);
        this.RefreshThemeId(ModelManager_1.ModelManager.PhoneMsgModel.CurrentUsingChatThemeId)
    }
    SetChatBg(e)
    {
        this.SetTextureByPath(e; this.GetTexture(0))
    }
    SetSpineByCharmId(e)
    {
        var t;
        i = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatCharmConfig(e);
        i && (t = this.GetItem(23)) && ((i = i.Spinepre) ? (t.SetUIActive(!0); this.SyM !== i ? (this.yyM?.Destroy(); this.yyM = new PhoneSystemCharm_1.PhoneSystemCharm; this.SyM = i; this.IyM(i, t, e)) : (this.yyM?.SetActive(!0); this.yyM?.Play(e))) : (t.SetUIActive(!1); this.yyM?.SetActive(!1)))
    }
    async IyM(e, t, i)
    {
        await this.yyM.CreateThenShowByPathAsync(e, t);
        this.yyM.Play(i), HotKeyComponentUtil_1.HotKeyComponentUtil.SetupComponents(this.RootItem, "PhonePetInteractCallback", () => this.yyM.TriggerInteract())
    }
    TriggerCharmInteract()
    {
        this.yyM?.TriggerInteract()
    }
    OnBeforeDestroy()
    {
        this.yyM?.Destroy();
        this.yyM = void 0;
        this.tSM?.Clear();
        this.tSM = void 0;
        this.nSM?.Clear();
        this.nSM = void 0
    }
    RefreshThemeId(e)
    {
        var t, i, s, h;
        a = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatThemeConfig(e);
        a && (this.CzS(e); s = a.TogChatItemATextcol[3]; h = a.TogChatItemATextcol[0]; t = a.TogChatItemBTextcol[3]; i = a.TogChatItemBTextcol[0], s && this.GetText(4).SetColor(UE.Color.FromHex(s)), h && this.GetText(7).SetColor(UE.Color.FromHex(h)), t && this.GetText(5).SetColor(UE.Color.FromHex(t)), i && this.GetText(6).SetColor(UE.Color.FromHex(i)), a.TxtTitle1 && this.GetText(3).SetColor(UE.Color.FromHex(a.TxtTitle1)), a.TxtTitle2 && this.GetText(8).SetColor(UE.Color.FromHex(a.TxtTitle2)); this.pzS(a.BgTitle1, a.PrefabTitle1, 9, 10, "Title1Prefab", "Title1PrefabPath"); this.pzS(a.BgTitle2, a.PrefabTitle2, 13, 14, "Title2Prefab", "Title2PrefabPath"); this.pzS(a.BgLeftChat, a.PrefabLeftChat, 11, 12, "LeftChatPrefab", "LeftChatPrefabPath"); s = this.GetSprite(24), a.BgDescri && s ? (this.SetSpriteByPath(a.BgName, s, !1), s?.SetUIActive(!0)) : s?.SetUIActive(!1); h = ModelManager_1.ModelManager.PhoneMsgModel.IsDefaultTheme(e); this.GetTexture(21)?.SetUIActive(h); this.GetTexture(22)?.SetUIActive(!h))
    }
    pzS(e, t, i, s, h, a)
    {
        i = this.GetTexture(i);
        s = this.GetItem(s);
        e && i ? (this.SetTextureByPath(e, i), this[h]?.SetActive(!1)) : t && s && (this[a] !== t && (this[h]?.Destroy(); e = new UiPanelBase_1.UiPanelBase, this[h] = e; this.aSM(e, t, s, h), this[a] = t), this[h]?.SetActive(!0), i) && this.SetTextureByPath(ModelManager_1.ModelManager.PhoneMsgModel.GetEmptyTexturePath(), i)
    }
    async aSM(e, t, i, s)
    {
        await e.CreateThenShowByPathAsync(t, i), "LeftChatPrefab" !== s && (t = e.GetRootItem())?.IsValid() && ("Title1Prefab" === s ? (this.tSM?.Clear(); this.tSM = new LevelSequencePlayer_1.LevelSequencePlayer(t); this.tSM) : (this.nSM?.Clear(); this.nSM = new LevelSequencePlayer_1.LevelSequencePlayer(t); this.nSM)).PlayLevelSequenceByName("Idle")
    }
    CzS(e)
    {
        e = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatThemeConfig(e);
        if (e)
        {
            var t, i;
            s = this.GetSprite(17);
            s = (e.BgSelected && s && this.SetSpriteByPath(e.BgSelected, s, !1); this.GetSprite(15));
            s = (e.BgFilterNml && s && this.SetSpriteByPath(e.BgFilterNml, s, !1), [[e.TogChatItemASel, 16], [e.TogChatItemBSel, 18], [e.TogChatItemBNml, 19], [e.TogChatItemANml, 20]]);
            for ([t, i] of s)
            {
                var h = this.GetTexture(i);
                t && h && this.SetTextureByPath(t, h)
            }
        }
    }
}
exports.PhoneSystemTopic = PhoneSystemTopic;
//# sourceMappingURL=PhoneSystemTopic.js.map
