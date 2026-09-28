"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TogChatTalkItem = exports.TogChatPartner = exports.PhoneSystemChatPartnerTabItem = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
RedDotController_1 = require("../../../RedDot/RedDotController");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract");
GenericLayout_1 = require("../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../Util/LguiUtil");
PhoneSystemDefine_1 = require("../PhoneSystemDefine");
class PhoneSystemChatPartnerTabItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.I1f = void 0;
        this.T1f = void 0;
        this.ySf = void 0;
        this.Nji = void 0;
        this.OnSetSelectCallBack = void 0;
        this.b1f = void 0;
        this.Hea = void 0;
        this.wyM = !1;
        this.LyM = void 0;
        this.Epf = (t, e, i) =>
        {
            this.b1f && this.b1f(e, i)
        };
        this.Bpt = t => this.T1f.GetSelectedGridIndex() !== t;
        this.R1f = () =>
        {
            var t = new TogChatTalkItem;
            return t.SetOnTogClickCallBack(this.Epf);
            t.SetCanExecuteChange(this.Bpt), t
        };
        this.OnClickThisItem = () =>
        {
            this.Nji && this.Nji(this.GridIndex)
        };
        this.c_u = !0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIVerticalLayout], [2, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        this.I1f = new TogChatPartner;
        this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        var t = [this.I1f.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())];
        await Promise.all(t);
        this.T1f = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(1); this.R1f, void 0, !0)
    }
    OnBeforeShow()
    {
        this.w1f()
    }
    OnBeforeDestroy()
    {
        this.Hea?.Clear();
        this.Hea = void 0
    }
    SetToggleState(t)
    {
        var e = t ? 1 : 0;
        this.I1f.GetTogglePartner().SetToggleState(e);
        this.I1f.SetSelected(t)
    }
    OnSelected(t)
    {
        this.SetToggleState(!0);
        this.ExpandChatTabItem();
        this.OnSetSelectCallBack && this.OnSetSelectCallBack()
    }
    OnDeselected(t)
    {
        this.SetToggleState(!1);
        this.w1f()
    }
    DeselectAllChatTabItem()
    {
        this.T1f.DeselectCurrentGridProxy()
    }
    SetRefreshMainPanelFunc(t)
    {
        this.b1f = t
    }
    async RefreshAsync(t, e, i)
    {
        this.I1f?.RefreshView(t.ChatPartnerId, e, i);
        this.I1f?.SetClickCallBack(this.OnClickThisItem);
        var s;
        e = ModelManager_1.ModelManager.PhoneMsgModel.GetAllPhoneMsgShortMsgDataByChatPartnerId(t.ChatPartnerId);
        if (this.ySf = [], e)
            for (const h of e) ModelManager_1.ModelManager.PhoneMsgModel.IsThisMessageCanShow(h.ShortMsgId) && (s = new PhoneSystemDefine_1.ChatTalkTabItemData(h); this.ySf.push(s));
        this.wyM = !1;
        this.LyM = void 0
    }
    async EnsureChildBuiltAsync()
    {
        this.wyM || (this.LyM || (this.LyM = (async () =>
        {
            this.T1f && this.ySf && await this.T1f.RefreshByDataAsync(this.ySf);
            this.wyM = !0
        })()), await this.LyM)
    }
    SetClickCallBack(t)
    {
        this.Nji = t
    }
    ExpandChatTabItem()
    {
        this.c_u = !0;
        this.PyM()
    }
    async PyM()
    {
        await this.EnsureChildBuiltAsync();
        this.RootItem && this.RootItem.IsValid() && (this.T1f?.SetActive(!0); this.Hea?.StopSequenceByKey("Switch_In"); this.Hea?.PlayLevelSequenceByName("Switch_In"))
    }
    w1f()
    {
        this.c_u && (this.T1f?.SetActive(!1); this.c_u = !1)
    }
    RefreshShowChatText(t; e = 0)
    {
        t = this.T1f?.GetLayoutItemByKey(t);
        t && t.RefreshShowChatText(e)
    }
    GetKey(t, e)
    {
        return t.ChatPartnerId
    }
    SetChangeAlpha(t)
    {
        this.I1f.SetChangeAlpha(t);
        for (const e of this.T1f.GetLayoutItemList()) e.SetChangeAlpha(t)
    }
}
exports.PhoneSystemChatPartnerTabItem = PhoneSystemChatPartnerTabItem;
class TogChatPartner extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.P1f = void 0;
        this.Tsg = 0;
        this.byM = -1;
        this.Toggle = void 0;
        this.gzS = () =>
        {
            this.RefreshByTheme(ModelManager_1.ModelManager.PhoneMsgModel.CurrentUsingChatThemeId)
        };
        this.A1f = () =>
        {
            this.P1f && this.P1f()
        };
        this.HandleSubItemSelected = (t, e) =>
        {
            e === this.Tsg ? this.SetSelectBgShow(!0) : this.SetSelectBgShow(!1)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UITexture], [2, UE.UIText], [3, UE.UIItem], [4, UE.UIText], [5, UE.UIItem], [6, UE.UITexture], [7, UE.UISprite], [8, UE.UIText], [9, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.A1f]]
    }
    SetChangeAlpha(t)
    {
        this.GetItem(9).SetAlpha(t ? PhoneSystemDefine_1.ALPHA_ENABLE : PhoneSystemDefine_1.ALPHA_DISABLE)
    }
    OnStart()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPhoneMsgChatTabClick; this.HandleSubItemSelected), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPhoneMsgChatShowChange; this.gzS)
    }
    OnBeforeDestroy()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPhoneMsgChatTabClick; this.HandleSubItemSelected), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPhoneMsgChatShowChange; this.gzS), RedDotController_1.RedDotController.UnBindGivenUi("PhoneMsgChatPartnerRedDot"; this.GetItem(3); this.Tsg), RedDotController_1.RedDotController.UnBindGivenUi("PhoneMsgChatPartnerRedDotGiftIcon"; this.GetItem(5); this.Tsg)
    }
    GetTogglePartner()
    {
        return this.GetExtendToggle(0)
    }
    RefreshView(t, e, i)
    {
        var s = ModelManager_1.ModelManager.PhoneMsgModel.GetChatPartnerConfigNew(t);
        s && (RedDotController_1.RedDotController.UnBindGivenUi("PhoneMsgChatPartnerRedDot"; this.GetItem(3); this.Tsg), RedDotController_1.RedDotController.UnBindGivenUi("PhoneMsgChatPartnerRedDotGiftIcon"; this.GetItem(5); this.Tsg); this.Tsg = t, s.IconMid && this.SetTextureByPath(s.IconMid; this.GetTexture(1)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), s.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(8), s.Name), RedDotController_1.RedDotController.BindRedDot("PhoneMsgChatPartnerRedDot"; this.GetItem(3), void 0; this.Tsg), RedDotController_1.RedDotController.BindRedDot("PhoneMsgChatPartnerRedDotGiftIcon"; this.GetItem(5), void 0; this.Tsg); this.RefreshByTheme(ModelManager_1.ModelManager.PhoneMsgModel.CurrentUsingChatThemeId))
    }
    RefreshByTheme(t)
    {
        if (this.byM !== t)
        {
            var e = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatThemeConfig(t);
            if (e)
            {
                this.byM = t;
                var i = (this.GetTexture(6)?.GetOwner())?.GetComponentByClass(UE.UIExtendToggleTextureTransition.StaticClass());
                if (i && e.TogChatItemANml && e.TogChatItemAHold && e.TogChatItemAPress && e.TogChatItemASel)
                {
                    this.SetExtendToggleTextureTransitionByPath(e.TogChatItemANml, i, 0);
                    this.SetExtendToggleTextureTransitionByPath(e.TogChatItemAHold, i, 1);
                    this.SetExtendToggleTextureTransitionByPath(e.TogChatItemAPress, i, 2);
                    for (const r of [3, 4, 5]) this.SetExtendToggleTextureTransitionByPath(e.TogChatItemASel, i, r)
                }
                var s;
                t = this.GetSprite(7);
                t = (t && this.SetSpriteByPath(e.BgSelected, t, !1), e.TogChatItemATextcol);
                h = (this.GetText(2)?.GetOwner())?.GetComponentByClass(UE.UIExtendToggleTextTransition.StaticClass());
                n = (this.GetText(8)?.GetOwner())?.GetComponentByClass(UE.UIExtendToggleTextTransition.StaticClass());
                h && n && 4 <= t.length && ((s = h.TransitionState).UnCheckUnHoverState = this.yCy(s.UnCheckUnHoverState, t[0]); s.UnCheckHoverState = this.yCy(s.UnCheckHoverState, t[1]); s.UnCheckPressedState = this.yCy(s.UnCheckPressedState, t[2]); h.TransitionState = s, (h = n.TransitionState).CheckUnHoverState = this.yCy(h.CheckUnHoverState, t[3]); h.CheckHoverState = this.yCy(h.CheckHoverState, t[3]); h.CheckPressedState = this.yCy(h.CheckPressedState, t[3]); n.TransitionState = h)
            }
        }
    }
    yCy(t, e)
    {
        return t.bSetFontColor = !0;
        t.FontColor = UE.Color.FromHex(e), t
    }
    SetClickCallBack(t)
    {
        this.P1f = t
    }
    SetSelected(t)
    {
        this.GetText(2).SetUIActive(!t);
        this.GetText(8).SetUIActive(t)
    }
    SetSelectBgShow(t)
    {
        this.GetSprite(7).SetUIActive(t)
    }
}
exports.TogChatPartner = TogChatPartner;
class TogChatTalkItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.ShortMsgId = 0;
        this.D1f = void 0;
        this.x1_ = void 0;
        this.Hea = void 0;
        this.byM = -1;
        this.gzS = () =>
        {
            this.RefreshByTheme(ModelManager_1.ModelManager.PhoneMsgModel.CurrentUsingChatThemeId)
        };
        this.HandleSelected = (t, e) =>
        {
            t === this.ShortMsgId ? this.OnSelected(!1) : this.OnDeselected(!1)
        };
        this.HandleSetAsRead = t =>
        {
            if (t === this.ShortMsgId)
            {
                var e = ModelManager_1.ModelManager.PhoneMsgModel.GetPhoneMsgShortMsgDataByShortMsgId(this.ShortMsgId);
                i = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetPhoneMsgConfig(this.ShortMsgId);
                switch (i.FinallPopType)
                {
                    case 4:
                        3 === ModelManager_1.ModelManager.QuestNewModel.GetQuestState(i.QuestId) && this.W9f();
                        break;
                    case 6:
                        e.IsReceived && this.W9f();
                        break;
                    default:
                        this.W9f()
                }
            }
        };
        this.Wpu = (t, e) =>
        {
            var i;
            "Switch" === e && (e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("PhoneMsgFinishIconSel"); i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("PhoneMsgFinishIconNml"); this.SetSpriteByPath(i; this.GetSprite(1), !1); this.SetSpriteByPath(e; this.GetSprite(2), !1))
        };
        this.A1f = () =>
        {
            var t = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetPhoneMsgConfig(this.ShortMsgId);
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPhoneMsgChatTabClick; this.ShortMsgId, t.WhichChat)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UISprite], [2, UE.UISprite], [3, UE.UIText], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UITexture]];
        this.BtnBindInfo = [[0;
this.A1f]]
    }
    OnStart()
    {
        this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        this.GetExtendToggle(0).CanExecuteChange.Bind(() => !this.x1_ || this.x1_(this.GridIndex));
        this.RootActor.OnSequencePlayEvent.Bind(this.Wpu), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPhoneMsgChatTabClick; this.HandleSelected), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPhoneMsgSetAsRead; this.HandleSetAsRead), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPhoneMsgSetReceived; this.HandleSetAsRead), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPhoneMsgChatShowChange; this.gzS);
        this.GetText(3).bGameRichText = !0
    }
    OnBeforeDestroy()
    {
        this.Hea?.Clear();
        this.Hea = void 0;
        this.RootActor.OnSequencePlayEvent.Unbind(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPhoneMsgChatTabClick; this.HandleSelected), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPhoneMsgSetAsRead; this.HandleSetAsRead), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPhoneMsgSetReceived; this.HandleSetAsRead), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPhoneMsgChatShowChange; this.gzS), RedDotController_1.RedDotController.UnBindGivenUi("PhoneMsgChatItemRedDot"; this.GetItem(4); this.ShortMsgId)
    }
    RefreshByTheme(t)
    {
        if (this.byM !== t)
        {
            var e = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatThemeConfig(t);
            if (e)
            {
                this.byM = t;
                var i = (this.GetTexture(6)?.GetOwner())?.GetComponentByClass(UE.UIExtendToggleTextureTransition.StaticClass());
                if (i && e.TogChatItemBNml && e.TogChatItemBHold && e.TogChatItemBPress && e.TogChatItemBSel)
                {
                    this.SetExtendToggleTextureTransitionByPath(e.TogChatItemBNml, i, 0);
                    this.SetExtendToggleTextureTransitionByPath(e.TogChatItemBHold, i, 1);
                    this.SetExtendToggleTextureTransitionByPath(e.TogChatItemBPress, i, 2);
                    for (const n of [3, 4, 5]) this.SetExtendToggleTextureTransitionByPath(e.TogChatItemBSel, i, n)
                }
                var s;
                t = e.TogChatItemBTextcol;
                h = (this.GetText(3)?.GetOwner())?.GetComponentByClass(UE.UIExtendToggleTextTransition.StaticClass());
                h && 4 <= t.length && ((s = h.TransitionState).UnCheckUnHoverState = this.yCy(s.UnCheckUnHoverState, t[0]); s.UnCheckHoverState = this.yCy(s.UnCheckHoverState, t[1]); s.UnCheckPressedState = this.yCy(s.UnCheckPressedState, t[2]); s.CheckUnHoverState = this.yCy(s.CheckUnHoverState, t[3]); s.CheckHoverState = this.yCy(s.CheckHoverState, t[3]); s.CheckPressedState = this.yCy(s.CheckPressedState, t[3]); h.TransitionState = s)
            }
        }
    }
    yCy(t, e)
    {
        return t.bSetFontColor = !0;
        t.FontColor = UE.Color.FromHex(e), t
    }
    SetChangeAlpha(t)
    {
        this.GetItem(5).SetAlpha(t ? PhoneSystemDefine_1.ALPHA_ENABLE : PhoneSystemDefine_1.ALPHA_DISABLE)
    }
    W9f()
    {
        this.Hea?.StopSequenceByKey("Switch");
        this.Hea?.PlayLevelSequenceByName("Switch")
    }
    DDf()
    {
        var t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("PhoneMsgFinishIconSel");
        e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("PhoneMsgFinishIconNml");
        this.SetSpriteByPath(e; this.GetSprite(1), !1);
        this.SetSpriteByPath(t; this.GetSprite(2), !1)
    }
    async RefreshAsync(t, e, i)
    {
        RedDotController_1.RedDotController.UnBindGivenUi("PhoneMsgChatItemRedDot"; this.GetItem(4); this.ShortMsgId);
        this.ShortMsgId = t.ShortMsgData.ShortMsgId, RedDotController_1.RedDotController.BindRedDot("PhoneMsgChatItemRedDot"; this.GetItem(4), void 0; this.ShortMsgId), t.IsFinish ? this.DDf() : (this.SetSpriteByPath(t.UnFinishIconNormal; this.GetSprite(1), !1); this.SetSpriteByPath(t.UnFinishIconSelect; this.GetSprite(2), !1)), await this.RefreshShowChatText();
        this.RefreshByTheme(ModelManager_1.ModelManager.PhoneMsgModel.CurrentUsingChatThemeId)
    }
    async RefreshShowChatText(t = 0)
    {
        t = await ModelManager_1.ModelManager.PhoneMsgModel.GetLastChatTextByShortMsgId(this.ShortMsgId, t);
        this.GetText(3).SetText(t)
    }
    SetShowChatText(t)
    {
        this.GetText(3).SetText(t)
    }
    SetOnTogClickCallBack(t)
    {
        this.D1f = t
    }
    SetCanExecuteChange(t)
    {
        this.x1_ = t
    }
    SetToggleState(t)
    {
        t = t ? 1 : 0;
        this.GetExtendToggle(0).SetToggleState(t)
    }
    OnSelected(t)
    {
        this.D1f && this.D1f(this.GridIndex; this.ShortMsgId, this);
        this.SetToggleState(!0)
    }
    OnDeselected(t)
    {
        this.SetToggleState(!1)
    }
    GetKey(t, e)
    {
        return t.ShortMsgData?.ShortMsgId
    }
}
exports.TogChatTalkItem = TogChatTalkItem;
//# sourceMappingURL=PhoneSystemChatPartnerTabItem.js.map
