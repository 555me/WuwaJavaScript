"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhoneSystemTopic = void 0;
const UE = require("ue");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
PhoneMsgSettingView_1 = require("./PhoneMsgSettingView");
class PhoneSystemTopic extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.LeftChatItem = void 0;
        this.RightChatItem = void 0;
        this.XYS = 0;
        this.wYS = void 0;
        this.LYS = !1;
        this.bYS = void 0;
        this.czS = void 0;
        this.DYS = void 0;
        this.BYS = "";
        this.dzS = "";
        this.xYS = "";
        this.fzS = () =>
        {
            var t;
            i = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatCharmConfig(this.XYS);
            e = this.GetSpine(9);
            i && e && 0 !== i.SpineAnimTouch.length && (t = Math.floor(MathUtils_1.MathUtils.GetRandomRange(0, i.SpineAnimTouch.length)); i = i.SpineAnimTouch[t]) && (this.NYS(); this.LYS = !0; e.SetAnimation(0, i, !1))
        };
        this.T3S = t =>
        {
            this.LYS && this.qYS(this.XYS)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIText], [4, UE.UIText], [5, UE.UIText], [6, UE.UIText], [7, UE.UIText], [8, UE.UIText], [9, UE.SpineSkeletonAnimationComponent], [10, UE.UIButtonComponent], [11, UE.UITexture], [12, UE.UIItem], [13, UE.UITexture], [14, UE.UIItem], [15, UE.UITexture], [16, UE.UIItem], [17, UE.UISprite], [18, UE.UITexture], [19, UE.UISprite], [20, UE.UITexture], [21, UE.UITexture], [22, UE.UITexture]];
        this.BtnBindInfo = [[10;
this.fzS]]
    }
    async OnBeforeStartAsync()
    {
        this.LeftChatItem = new PhoneMsgSettingView_1.SettingPanelChatItem;
        this.RightChatItem = new PhoneMsgSettingView_1.SettingPanelChatRightItem, await Promise.all([this.LeftChatItem.CreateThenShowByActorAsync(this.GetItem(1).GetOwner());
this.RightChatItem.CreateThenShowByActorAsync(this.GetItem(2).GetOwner())]);
        this.XYS = ModelManager_1.ModelManager.PhoneMsgModel.CurrentUsingChatCharmId;
        this.SetSpineByCharmId(ModelManager_1.ModelManager.PhoneMsgModel.CurrentUsingChatCharmId);
        this.RefreshThemeId(ModelManager_1.ModelManager.PhoneMsgModel.CurrentUsingChatThemeId)
    }
    SetChatBg(t)
    {
        this.SetTextureByPath(t; this.GetTexture(0))
    }
    SetSpineByCharmId(t)
    {
        this.XYS = t;
        var i;
        e = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatCharmConfig(t);
        e && ((i = this.GetSpine(9)) && e.SpineAtlas && e.SpineSkeleton ? this.VYS(t, e.SpineAtlas, e.SpineSkeleton, i) : (this.NYS(), (i?.GetOwner()?.GetComponentByClass(UE.UISpineRenderable.StaticClass()))?.SetUIActive(!1)))
    }
    async VYS(t, i, e, s)
    {
        await this.SetSpineAssetByPath(i, e, s), s.IsValid() && ((s.GetOwner()?.GetComponentByClass(UE.UISpineRenderable.StaticClass()))?.SetUIActive(!0), s.AnimationComplete.Clear(), s.AnimationComplete.Add(this.T3S); this.qYS(t))
    }
    qYS(t)
    {
        var i = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatCharmConfig(t);
        e = this.GetSpine(9);
        i && e?.IsValid() && (this.LYS = !1, i.SpineAnimIdle && e.SetAnimation(0, i.SpineAnimIdle, !0); this.HYS(t))
    }
    HYS(t)
    {
        this.NYS();
        var i = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatCharmConfig(t);
        !i || i.SpineStandbyTime.length < 2 || (i = 1e3 * MathUtils_1.MathUtils.GetRandomRange(i.SpineStandbyTime[0], i.SpineStandbyTime[1]); this.wYS = TimerSystem_1.GameplayTimerSystem.Delay(() =>
        {
            this.jYS(t)
        }, i, void 0, "PhoneSystemTopicStandby"))
    }
    NYS()
    {
        this.wYS && (TimerSystem_1.GameplayTimerSystem.Remove(this.wYS); this.wYS = void 0)
    }
    jYS(t)
    {
        this.wYS = void 0;
        var i;
        t = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatCharmConfig(t);
        e = this.GetSpine(9);
        t && e?.IsValid() && 0 !== t.SpineAnimStandby.length && (i = Math.floor(MathUtils_1.MathUtils.GetRandomRange(0, t.SpineAnimStandby.length)); t = t.SpineAnimStandby[i]) && (this.LYS = !0; e.SetAnimation(0, t, !1))
    }
    OnBeforeDestroy()
    {
        this.NYS();
        this.GetSpine(9)?.AnimationComplete.Clear()
    }
    RefreshThemeId(t)
    {
        var i, e, s;
        h = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatThemeConfig(t);
        h && (this.CzS(t); t = h.TogChatItemATextcol[3]; i = h.TogChatItemATextcol[0]; e = h.TogChatItemBTextcol[3]; s = h.TogChatItemBTextcol[0], t && this.GetText(4).SetColor(UE.Color.FromHex(t)), i && this.GetText(7).SetColor(UE.Color.FromHex(i)), e && this.GetText(5).SetColor(UE.Color.FromHex(e)), s && this.GetText(6).SetColor(UE.Color.FromHex(s)), h.TxtTitle1 && this.GetText(3).SetColor(UE.Color.FromHex(h.TxtTitle1)), h.TxtTitle2 && this.GetText(8).SetColor(UE.Color.FromHex(h.TxtTitle2)); this.pzS(h.BgTitle1, h.PrefabTitle1, 11, 12, "Title1Prefab", "Title1PrefabPath"); this.pzS(h.BgTitle2, h.PrefabTitle2, 15, 16, "Title2Prefab", "Title2PrefabPath"); this.pzS(h.BgLeftChat, h.PrefabLeftChat, 13, 14, "LeftChatPrefab", "LeftChatPrefabPath"))
    }
    pzS(t, i, e, s, h, a)
    {
        e = this.GetTexture(e);
        s = this.GetItem(s);
        t && e ? (this.SetTextureByPath(t, e), this[h]?.SetActive(!1)) : i && s && (this[a] !== i && (this[h]?.Destroy(); t = new UiPanelBase_1.UiPanelBase, (this[h] = t).CreateThenShowByPathAsync(i, s), this[a] = i), this[h]?.SetActive(!0), e) && this.SetTextureByPath(ModelManager_1.ModelManager.PhoneMsgModel.GetEmptyTexturePath(), e)
    }
    CzS(t)
    {
        t = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatThemeConfig(t);
        if (t)
        {
            var i, e;
            s = this.GetSprite(19);
            s = (t.BgSelected && s && this.SetSpriteByPath(t.BgSelected, s, !1); this.GetSprite(17));
            s = (t.BgFilterNml && s && this.SetSpriteByPath(t.BgFilterNml, s, !1), [[t.TogChatItemASel, 18], [t.TogChatItemBSel, 20], [t.TogChatItemBNml, 21], [t.TogChatItemANml, 22]]);
            for ([i, e] of s)
            {
                var h = this.GetTexture(e);
                i && h && this.SetTextureByPath(i, h)
            }
        }
    }
}
exports.PhoneSystemTopic = PhoneSystemTopic;
//# sourceMappingURL=PhoneSystemTopic.js.map
