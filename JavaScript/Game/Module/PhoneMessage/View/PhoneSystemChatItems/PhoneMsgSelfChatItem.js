"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhoneMsgSelfChatItem = exports.SelfChatGridData = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../../../Core/Common/CustomPromise");
CommonDefine_1 = require("../../../../../Core/Define/CommonDefine");
CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById");
PhoneMessageAttachmentById_1 = require("../../../../../Core/Define/ConfigQuery/PhoneMessageAttachmentById");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
StringBuilder_1 = require("../../../../../Core/Utils/StringBuilder");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
PublicUtil_1 = require("../../../../Common/PublicUtil");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiAsyncTask_1 = require("../../../../Ui/Base/UiAsyncTask");
LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
SyncGridProxyAbstract_1 = require("../../../Util/Grid/SyncGridProxyAbstract");
GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../Util/LguiUtil");
PhoneMsgEmojiItem_1 = require("../PhoneMsgEmojiItem");
PhoneMsgPhraseItem_1 = require("../PhoneMsgPhraseItem");
PhoneSystemChatItem_1 = require("../PhoneSystemChatItem");
class SelfChatGridData
{
    constructor(t)
    {
        this.Data = t;
        this.OnOptionItemClickDelegate = void 0;
        this.OnItemClickDelegate = void 0;
        this.GetTemplateIndex = () => 1;
        this.CreateProxy = () =>
        {
            var t = new PhoneMsgSelfChatItem;
            return t.OnOptionItemClickDelegate = this.OnOptionItemClickDelegate;
            t.OnItemClickDelegate = this.OnItemClickDelegate, t
        }
    }
}
exports.SelfChatGridData = SelfChatGridData;
class PhoneMsgSelfChatItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.PhoneMsgChatData = void 0;
        this.LevelSequencePlayer = void 0;
        this.tbp = void 0;
        this.ibp = void 0;
        this.dWf = [];
        this.mWf = [];
        this.l1f = void 0;
        this.h1f = void 0;
        this.cng = 0;
        this.dng = 0;
        this.mng = 0;
        this.fng = 0;
        this.obp = !0;
        this.zMv = void 0;
        this.JMv = void 0;
        this.OnOptionItemClickDelegate = void 0;
        this.OnItemClickDelegate = void 0;
        this.LinkButton = void 0;
        this.RefreshChatDialogShowAfterChange = () =>
        {
            this.oFf()
        };
        this.h$p = "";
        this.ETg = () =>
        {
            var t = ModelManager_1.ModelManager.FunctionModel.GetPlayerName();
            t && (this.PhoneMsgChatData.SpeakerName = t; this.GetText(2).SetText(t); this.GetText(11)?.SetText(t))
        };
        this.fWf = () =>
        {
            var t = new PhoneMsgEmojiItem_1.PhoneMsgEmojiItem;
            return t.OnClickDelegate = this.gWf, t
        };
        this.CWf = () =>
        {
            var t = new PhoneMsgPhraseItem_1.PhoneMsgPhraseItem;
            return t.OnClickDelegate = this.gWf, t
        };
        this.gWf = t =>
        {
            this.OnOptionItemClickDelegate?.(this.GridIndex, t)
        };
        this.Wpu = (t, i) =>
        {
            this.ibp && "Sequence_bubble_In" === i && this.obp && (this.obp = !1; this.ibp.StopCurrentSequence(); this.ibp.PlayLevelSequenceByName("Start"))
        };
        this.Ylf = () =>
        {
            var t = this.PhoneMsgChatData?.ContentNum ?? 0;
            t <= 0 || ControllerHolder_1.ControllerHolder.PhoneMsgController.OpenAttachmentImgView(t)
        };
        this.IFc = () =>
        {
            this.OnItemClickDelegate?.(this.GridIndex)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UITexture], [2, UE.UIText], [3, UE.UIItem], [4, UE.UIText], [5, UE.UIItem], [6, UE.UITexture], [7, UE.UIItem], [8, UE.UIButtonComponent], [9, UE.UITexture], [10, UE.UISprite], [11, UE.UIText], [12, UE.UIItem], [13, UE.UIScrollViewWithScrollbarComponent], [14, UE.UILayoutBase], [15, UE.UIItem], [16, UE.UIItem], [17, UE.UIScrollViewWithScrollbarComponent], [18, UE.UILayoutBase], [19, UE.UIItem], [20, UE.UIItem], [21, UE.UIItem], [22, UE.UIItem], [23, UE.UIItem], [24, UE.UIItem], [25, UE.UIText], [26, UE.UIButtonComponent], [27, UE.UIItem]];
        this.BtnBindInfo = [[8;
this.Ylf], [26;
this.IFc]]
    }
    OnStart()
    {
        this.LevelSequencePlayer = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        this.LinkButton = new PhoneSystemChatItem_1.PhoneMsgLinkButton;
        var t = this.GetText(4);
        i = this.GetText(2);
        t = (t.bGameRichText = !0; t.richText = !0; i.bGameRichText = !0; i.richText = !0; this.h1f = new GenericLayout_1.GenericLayout(this.GetLayoutBase(18); this.fWf); this.l1f = new GenericLayout_1.GenericLayout(this.GetLayoutBase(14); this.CWf); this.GetItem(20));
        i = (this.cng = t.Alpha; this.dng = t.GetAnchorOffsetY(); this.GetItem(16));
        this.mng = i.Alpha;
        this.fng = i.GetStretchBottom(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPhoneMsgChatShowChange; this.RefreshChatDialogShowAfterChange), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnNameChange; this.ETg);
        this.RootActor.OnSequencePlayEvent.Bind(this.Wpu);
        this.LinkButton.CreateByActor(this.GetItem(27).GetOwner())
    }
    OnBeforeDestroy()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPhoneMsgChatShowChange; this.RefreshChatDialogShowAfterChange), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnNameChange; this.ETg)
    }
    oFf()
    {
        var t;
        i = ModelManager_1.ModelManager.PhoneMsgModel.CurrentUsingChatDialogId;
        i = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatDialogConfig(i);
        i && (t = i.BgPath; this.SetSpriteByPath(t; this.GetSprite(10), !1); this.GetText(4).SetColor(UE.Color.FromHex(i.TextColor)); this.GetItem(22).SetColor(UE.Color.FromHex(i.TextColor)); this.rbp(i.SpineItemPath); this.GetText(2).SetUIActive(ModelManager_1.ModelManager.PhoneMsgModel.IsUsingDefaultChatBg); this.GetText(11)?.SetUIActive(!ModelManager_1.ModelManager.PhoneMsgModel.IsUsingDefaultChatBg))
    }
    Refresh(t)
    {
        this.PhoneMsgChatData = t;
        this.obp = !0;
        this.UpdateOptionData();
        this.RefreshDisplayItem();
        this.ResetTextOptionAnimItem();
        this.ResetEmojiOptionAnimItem();
        this.RefreshTimeText();
        this.RefreshSpeakerInfo();
        this.RefreshChatContent();
        this.oFf()
    }
    rbp(t)
    {
        var i = new UiAsyncTask_1.UiAsyncTask("PhoneMsgSelfChatItem.TryLoadDynamicDialogNode", async () =>
        {
            await this.j1y(t)
        });
        this.RunAsyncTask(i)
    }
    async j1y(t)
    {
        var i = this.GetItem(21);
        t ? (i.SetUIActive(!0); this.h$p !== t && (this.h$p = t; this.l$p(); this.tbp = await LguiUtil_1.LguiUtil.LoadPrefabByAsync(t, i); this.tbp) && this.tbp.IsValid() && (t = this.tbp.K2_GetComponentsByClass(UE.UIItem.StaticClass())) && 0 < t.Num() && (t = t.Get(0); this.ibp = new LevelSequencePlayer_1.LevelSequencePlayer(t); this.ibp.PlayLevelSequenceByName("Idle"))) : (this.h$p = ""; i.SetUIActive(!1))
    }
    l$p()
    {
        this.tbp && this.tbp.IsValid() && (UE.LGUIBPLibrary.DestroyActorWithHierarchy(this.tbp, !0); this.tbp = void 0)
    }
    UpdateOptionData()
    {
        var t = this.PhoneMsgChatData.TalkItem.Options;
        if (t && 0 !== t.length)
        {
            this.dWf.length = 0;
            this.mWf.length = 0;
            for (const i of t) i.TypeParams ? "PhoneMessageEmoji" === i.TypeParams.Type && this.mWf.push(i.TypeParams.EmojiId ?? 0) : this.dWf.push(PublicUtil_1.PublicUtil.GetFlowConfigLocalText(i.TidTalkOption) ?? "")
        }
    }
    RefreshTimeText()
    {
        this.GetText(0).SetUIActive(!1)
    }
    RefreshSpeakerInfo()
    {
        this.GetText(2).SetText(this.PhoneMsgChatData.SpeakerName);
        this.GetText(11)?.SetText(this.PhoneMsgChatData.SpeakerName);
        var t = this.GetTexture(1);
        i = this.PhoneMsgChatData.SpeakerIcon;
        i ? (i = ModelManager_1.ModelManager.PersonalModel.GetPlayerHeadData(i, !1); this.SetTextureShowUntilLoaded(i.GetRoleHeadIconCircle(), t)) : (i = this.PhoneMsgChatData.SpeakerHeadIconPath, StringUtils_1.StringUtils.IsEmpty(i) ? t.SetUIActive(!1) : this.SetTextureShowUntilLoaded(i, t))
    }
    RefreshChatContent()
    {
        switch (this.PhoneMsgChatData.ContentType)
        {
            case 1:
                this.GetText(4).SetText(this.PhoneMsgChatData.ContentStr);
                break;
            case 2:
                var t = this.PhoneMsgChatData.ContentNum;
                t = ModelManager_1.ModelManager.PhoneMsgModel.GetEmojiTexturePathByEmojiId(t);
                t && this.SetTextureByPath(t; this.GetTexture(6));
                break;
            case 3:
                var e = 1 === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender();
                s = PhoneMessageAttachmentById_1.configPhoneMessageAttachmentById.GetConfig(this.PhoneMsgChatData.ContentNum);
                switch (s.Type)
                {
                    case "Spine":
                    case "Image":
                    {
                        this.GetButton(8).RootUIComp.SetUIActive(!0);
                        let t = s.ThumbnailMaleVariant;
                        t = t && e ? s.ThumbnailMaleVariant : s.Thumbnail;
                        this.SetTextureByPath(t; this.GetTexture(9));
                        break
                    }
                    case "InformationView":
                    {
                        this.GetItem(27).SetUIActive(!0);
                        var h = s.Id;
                        let t = "";
                        i = 0;
                        i = 0 !== s.InformationViewIdMaleVariant && e ? (t = `PhoneMessageAttachment_${h}_InformationViewHyperlinkTextMaleVariant`, s.InformationViewIdMaleVariant) : (t = `PhoneMessageAttachment_${h}_InformationViewHyperlinkText`, s.InformationViewId);
                        this.LinkButton.RefreshContent(t, i; this.PhoneMsgChatData);
                        break
                    }
                }
                break;
            case 8:
                this.l1f.RefreshByData(this.dWf);
                break;
            case 9:
                this.h1f.RefreshByData(this.mWf);
                break;
            case 10:
                var t = this.GetText(4);
                i = this.GetText(25);
                n = Math.round(this.PhoneMsgChatData.VoiceDuration / CommonDefine_1.MILLIONSECOND_PER_SECOND);
                n = Math.max(n, 1);
                a = CommonParamById_1.configCommonParamById.GetIntConfig("OneSecondToSpace") ?? 1;
                o = CommonParamById_1.configCommonParamById.GetIntConfig("MaxTimeLength") ?? 40;
                r = new StringBuilder_1.StringBuilder;
                r.Append(n + "″"), 1 < n && (n = Math.min(n - 1, o), r.Append(" ".repeat(n * a)));
                t.SetText(r.ToString());
                i.SetText(this.PhoneMsgChatData.ContentStr)
        }
    }
    RefreshDisplayItem()
    {
        var t = this.PhoneMsgChatData.ContentType;
        i = (this.GetItem(12).SetUIActive(8 === t); this.GetItem(16).SetUIActive(9 === t); this.GetItem(7).SetUIActive(!1); this.GetItem(5).SetUIActive(this.PhoneMsgChatData.IsSendError); this.GetTexture(6).SetUIActive(2 === t); 3 === t ? (i = PhoneMessageAttachmentById_1.configPhoneMessageAttachmentById.GetConfig(this.PhoneMsgChatData.ContentNum)?.Type; this.GetButton(8).RootUIComp.SetUIActive("Image" === i || "Spine" === i); this.GetItem(27).SetUIActive("InformationView" === i)) : (this.GetItem(27).SetUIActive(!1); this.GetButton(8).RootUIComp.SetUIActive(!1)); 10 === t);
        this.GetItem(3).SetUIActive(1 === t || i);
        this.GetItem(22).SetUIActive(i);
        this.GetItem(23).SetUIActive(i);
        this.GetItem(24).SetUIActive(!1);
        this.GetText(25).SetUIActive(i);
        this.GetButton(26).SetSelfInteractive(1 !== t)
    }
    GetChatContentSequenceName(t = !1)
    {
        switch (this.PhoneMsgChatData.ContentType)
        {
            case 1:
                return t ? "Send_Text_NoHead" : "Send_Text";
            case 2:
                return t ? "Emote_In_NoHead" : "Emote_In";
            case 3:
                return "InformationView" === PhoneMessageAttachmentById_1.configPhoneMessageAttachmentById.GetConfig(this.PhoneMsgChatData.ContentNum)?.Type ? t ? "Info_In_NoHead" : "Info_In" : t ? "Pic_In_NoHead" : "Pic_In";
            case 8:
                return "Reply_In";
            case 9:
                return "Reply_Emote_In";
            case 10:
                return t ? "Send_Text_NoHead" : "Send_Text";
            default:
                return ""
        }
    }
    async PlayChatContentAnimationAsync(t = !1)
    {
        this.GetItem(5).SetUIActive(!1);
        var i = new CustomPromise_1.CustomPromise;
        await this.LevelSequencePlayer.PlaySequenceAsync(this.GetChatContentSequenceName(t), i), await this.PlayRedDotAnimationAsync()
    }
    StopChatContentAnimation(t = !1)
    {
        t = this.GetChatContentSequenceName(t);
        StringUtils_1.StringUtils.IsEmpty(t) || (this.LevelSequencePlayer.StopSequenceByKey(t, !1, !0); this.StopRedDotAnimation())
    }
    async PlayRedDotAnimationAsync()
    {
        var t;
        this.PhoneMsgChatData?.IsSendError && (t = new CustomPromise_1.CustomPromise, await this.LevelSequencePlayer.PlaySequenceAsync("Red_Tips", t))
    }
    StopRedDotAnimation()
    {
        this.PhoneMsgChatData?.IsSendError && this.LevelSequencePlayer.StopSequenceByKey("Red_Tips", !1, !0)
    }
    async PlayTextOptionAnimationAsync()
    {
        var t = new CustomPromise_1.CustomPromise;
        await this.LevelSequencePlayer.PlaySequenceAsync("Reply_Out", t)
    }
    StopTextOptionAnimation()
    {
        this.LevelSequencePlayer.StopSequenceByKey("Reply_Out", !1, !0)
    }
    async PlayEmojiOptionAnimationAsync()
    {
        var t = new CustomPromise_1.CustomPromise;
        await this.LevelSequencePlayer.PlaySequenceAsync("Reply_Emote_Out", t)
    }
    StopEmojiOptionAnimation()
    {
        this.LevelSequencePlayer.StopSequenceByKey("Reply_Emote_Out", !1, !0)
    }
    async PlayOptionHideAnimationAsync()
    {
        8 === this.PhoneMsgChatData.ContentType ? await this.PlayTextOptionAnimationAsync() : 9 === this.PhoneMsgChatData.ContentType && await this.PlayEmojiOptionAnimationAsync()
    }
    StopOptionHideAnimation()
    {
        8 === this.PhoneMsgChatData.ContentType ? this.StopTextOptionAnimation() : 9 === this.PhoneMsgChatData.ContentType && this.StopEmojiOptionAnimation()
    }
    ResetTextOptionAnimItem()
    {
        var t = this.GetItem(20);
        t.SetAlpha(this.cng);
        t.SetAnchorOffsetY(this.dng)
    }
    ResetEmojiOptionAnimItem()
    {
        var t = this.GetItem(16);
        t.SetAlpha(this.mng);
        t.SetStretchBottom(this.fng)
    }
    async PlayVoicePlayingAnimationAsync()
    {
        this.LevelSequencePlayer.PlaySequencePurely("Voice_Play_Loop");
        this.JMv = new CustomPromise_1.CustomPromise;
        this.zMv = TimerSystem_1.GameplayTimerSystem.Delay(() =>
        {
            this.JMv?.SetResult(!0);
            this.JMv = void 0;
            this.zMv = void 0;
            this.StopVoicePlayingAnimation()
        }; this.PhoneMsgChatData.VoiceDuration), await this.JMv.Promise
    }
    async ShowVoiceTextPanel()
    {}
    SkipVoicePlayingAnimation()
    {
        this.JMv && (this.JMv.SetResult(!1); this.JMv = void 0);
        this.StopVoicePlayingAnimation();
        this.zMv && (TimerSystem_1.GameplayTimerSystem.Remove(this.zMv); this.zMv = void 0)
    }
    StopVoicePlayingAnimation()
    {
        this.LevelSequencePlayer.StopSequenceByKey("Voice_Play_Loop", !1, !0)
    }
}
exports.PhoneMsgSelfChatItem = PhoneMsgSelfChatItem;
//# sourceMappingURL=PhoneMsgSelfChatItem.js.map
