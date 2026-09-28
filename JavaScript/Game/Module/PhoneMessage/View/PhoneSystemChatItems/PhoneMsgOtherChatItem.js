"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhoneMsgOtherChatItem = exports.OtherChatGridData = void 0;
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
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
SyncGridProxyAbstract_1 = require("../../../Util/Grid/SyncGridProxyAbstract");
PhoneSystemChatItem_1 = require("../PhoneSystemChatItem");
class OtherChatGridData
{
    constructor(t)
    {
        this.Data = t;
        this.OnItemClickDelegate = void 0;
        this.GetTemplateIndex = () => 0;
        this.CreateProxy = () =>
        {
            var t = new PhoneMsgOtherChatItem;
            return t.OnItemClickDelegate = this.OnItemClickDelegate, t
        }
    }
}
exports.OtherChatGridData = OtherChatGridData;
class PhoneMsgOtherChatItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.PhoneMsgChatData = void 0;
        this.LevelSequencePlayer = void 0;
        this.OnItemClickDelegate = void 0;
        this.LinkButton = void 0;
        this.rAy = void 0;
        this.zMv = void 0;
        this.O7v = void 0;
        this.F7v = void 0;
        this.Ylf = () =>
        {
            var t = this.PhoneMsgChatData?.ContentNum ?? 0;
            t <= 0 || ControllerHolder_1.ControllerHolder.PhoneMsgController.OpenAttachmentImgView(t)
        };
        this.IFc = () =>
        {
            this.OnItemClickDelegate?.(this.GridIndex)
        };
        this.v5C = () =>
        {
            this.GetText(2).SetUIActive(ModelManager_1.ModelManager.PhoneMsgModel.IsUsingDefaultChatBg);
            this.GetText(11).SetUIActive(!ModelManager_1.ModelManager.PhoneMsgModel.IsUsingDefaultChatBg)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UITexture], [2, UE.UIText], [3, UE.UIItem], [4, UE.UIText], [5, UE.UIItem], [6, UE.UITexture], [7, UE.UIItem], [8, UE.UIButtonComponent], [9, UE.UITexture], [10, UE.UISprite], [11, UE.UIText], [12, UE.UISprite], [13, UE.UIItem], [14, UE.UIItem], [15, UE.UIItem], [16, UE.UIText], [17, UE.UIButtonComponent], [18, UE.UIItem]];
        this.BtnBindInfo = [[8;
this.Ylf], [17;
this.IFc]]
    }
    OnStart()
    {
        this.LevelSequencePlayer = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        this.LinkButton = new PhoneSystemChatItem_1.PhoneMsgLinkButton;
        var t = this.GetText(4);
        e = this.GetText(2);
        i = this.GetText(11);
        t.bGameRichText = !0;
        t.richText = !0;
        e.bGameRichText = !0;
        e.richText = !0;
        i.bGameRichText = !0;
        i.richText = !0, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPhoneMsgChatShowChange; this.v5C);
        this.LinkButton.CreateByActor(this.GetItem(18).GetOwner())
    }
    OnBeforeDestroy()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPhoneMsgChatShowChange; this.v5C)
    }
    Refresh(t)
    {
        this.PhoneMsgChatData = t;
        this.RefreshDisplayItem();
        this.RefreshTimeText();
        this.RefreshSpeakerInfo();
        this.RefreshChatContent()
    }
    GetChatContent()
    {
        return this.PhoneMsgChatData.ContentStr
    }
    GetChatContentNum()
    {
        return this.PhoneMsgChatData.ContentStr.length
    }
    GetScrollWaitTimeType()
    {
        return this.PhoneMsgChatData.ScrollWaitTimeType
    }
    GetScrollWaitTime()
    {
        return this.PhoneMsgChatData.ScrollWaitTime
    }
    IsVoiceAndAutoPlay()
    {
        return 10 === this.PhoneMsgChatData.ContentType && !this.PhoneMsgChatData.IsVoicePlayed
    }
    GetPushCondition()
    {
        return this.PhoneMsgChatData.PushCondition
    }
    RefreshDisplayItem()
    {
        var t = this.PhoneMsgChatData.ContentType;
        e = (this.GetItem(7).SetUIActive(!1); this.GetItem(5).SetUIActive(this.PhoneMsgChatData.IsSendError); this.GetTexture(6).SetUIActive(2 === t); 3 === t ? (e = PhoneMessageAttachmentById_1.configPhoneMessageAttachmentById.GetConfig(this.PhoneMsgChatData.ContentNum)?.Type; this.GetButton(8).RootUIComp.SetUIActive("Image" === e || "Spine" === e); this.GetItem(18).SetUIActive("InformationView" === e)) : (this.GetItem(18).SetUIActive(!1); this.GetButton(8).RootUIComp.SetUIActive(!1)); 10 === t);
        i = this.PhoneMsgChatData.IsVoicePlayed;
        this.GetItem(13).SetUIActive(e);
        this.GetItem(3).SetUIActive(1 === t || e);
        this.GetSprite(12).SetUIActive(e && !i);
        this.GetItem(14).SetUIActive(e && i);
        this.GetItem(15).SetUIActive(!1);
        this.GetText(16).SetUIActive(e && i);
        this.GetButton(17).SetSelfInteractive(1 !== t)
    }
    RefreshTimeText()
    {
        this.GetText(0).SetUIActive(!1)
    }
    RefreshSpeakerInfo()
    {
        this.GetText(2).SetText(this.PhoneMsgChatData.SpeakerName);
        this.GetText(11).SetText(this.PhoneMsgChatData.SpeakerName);
        this.v5C();
        var t = this.GetTexture(1);
        e = this.PhoneMsgChatData.SpeakerIcon;
        e ? (e = ModelManager_1.ModelManager.PersonalModel.GetPlayerHeadData(e, !1); this.SetTextureShowUntilLoaded(e.GetRoleHeadIconCircle(), t)) : (e = this.PhoneMsgChatData.SpeakerHeadIconPath, StringUtils_1.StringUtils.IsEmpty(e) ? t.SetUIActive(!1) : this.SetTextureShowUntilLoaded(e, t))
    }
    RefreshChatContent()
    {
        var t, e, i, s, h;
        n = this.PhoneMsgChatData.ContentType;
        r = 10 === n;
        switch (this.GetItem(13).SetUIActive(r), n)
        {
            case 1:
                this.GetText(4).SetText(this.PhoneMsgChatData.ContentStr);
                break;
            case 2:
                var o = this.PhoneMsgChatData.ContentNum;
                o = ModelManager_1.ModelManager.PhoneMsgModel.GetEmojiTexturePathByEmojiId(o);
                o && this.SetTextureByPath(o; this.GetTexture(6));
                break;
            case 3:
                var a = 1 === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender();
                m = PhoneMessageAttachmentById_1.configPhoneMessageAttachmentById.GetConfig(this.PhoneMsgChatData.ContentNum);
                switch (m.Type)
                {
                    case "Spine":
                    case "Image":
                    {
                        this.GetButton(8).RootUIComp.SetUIActive(!0);
                        let t = m.ThumbnailMaleVariant;
                        t = t && a ? m.ThumbnailMaleVariant : m.Thumbnail;
                        this.SetTextureByPath(t; this.GetTexture(9));
                        break
                    }
                    case "InformationView":
                    {
                        this.GetItem(18).SetUIActive(!0);
                        var _ = m.Id;
                        let t = "";
                        e = 0;
                        e = 0 !== m.InformationViewIdMaleVariant && a ? (t = `PhoneMessageAttachment_${_}_InformationViewHyperlinkTextMaleVariant`, m.InformationViewIdMaleVariant) : (t = `PhoneMessageAttachment_${_}_InformationViewHyperlinkText`, m.InformationViewId);
                        this.LinkButton.RefreshContent(t, e; this.PhoneMsgChatData);
                        break
                    }
                }
                break;
            case 10:
                this.F7v || (o = this.GetText(4); t = this.GetText(16); h = Math.round(this.PhoneMsgChatData.VoiceDuration / CommonDefine_1.MILLIONSECOND_PER_SECOND); e = CommonParamById_1.configCommonParamById.GetIntConfig("OneSecondToSpace") ?? 1; i = CommonParamById_1.configCommonParamById.GetIntConfig("MaxTimeLength") ?? 40, (s = new StringBuilder_1.StringBuilder).Append(h + "″"), 1 < h && (h = Math.min(h - 1, i), s.Append(" ".repeat(h * e))); o.SetText(s.ToString()); t.SetText(this.PhoneMsgChatData.ContentStr))
        }
    }
    HideAllItemsExceptInputtingItem()
    {
        this.GetTexture(6).SetUIActive(!1);
        this.GetItem(3).SetUIActive(!1);
        this.GetButton(8).RootUIComp.SetUIActive(!1);
        this.GetItem(18).SetUIActive(!1);
        this.GetItem(5).SetUIActive(!1)
    }
    async PlayInputtingAnimationAsyncNew(t)
    {
        this.GetItem(7).SetUIActive(!0);
        this.HideAllItemsExceptInputtingItem();
        this.LevelSequencePlayer.PlaySequencePurely("Send_Text_1");
        this.O7v = new CustomPromise_1.CustomPromise;
        this.rAy = TimerSystem_1.GameplayTimerSystem.Delay(() =>
        {
            this.O7v.SetResult(!0);
            this.O7v = void 0;
            this.rAy = void 0
        }, t), await this.O7v.Promise
    }
    async PlayVoicePlayingAnimationAsync()
    {
        this.LevelSequencePlayer.PlaySequencePurely("Voice_Play_Loop");
        this.F7v = new CustomPromise_1.CustomPromise;
        this.zMv = TimerSystem_1.GameplayTimerSystem.Delay(() =>
        {
            this.F7v?.SetResult(!0);
            this.F7v = void 0;
            this.zMv = void 0;
            this.StopVoicePlayingAnimation()
        }; this.PhoneMsgChatData.VoiceDuration), await this.F7v.Promise
    }
    async ShowVoiceTextPanel(t)
    {
        var e;
        this.PhoneMsgChatData.IsVoicePlayed || (this.GetItem(15).SetUIActive(!0); this.GetItem(14).SetUIActive(!0); this.GetSprite(12).SetUIActive(!1); e = new CustomPromise_1.CustomPromise, await this.LevelSequencePlayer.PlaySequenceAsync("Voice_LoadText", e); this.GetItem(15).SetUIActive(!1); this.GetText(16).SetUIActive(!0), t?.())
    }
    async PlayChatContentAnimationAsync()
    {
        this.GetItem(5).SetUIActive(!1);
        var t = new CustomPromise_1.CustomPromise;
        await this.LevelSequencePlayer.PlaySequenceAsync(this.YMv(), t), await this.PlayRedDotAnimationAsync()
    }
    async PlayRedDotAnimationAsync()
    {
        var t;
        this.PhoneMsgChatData?.IsSendError && (t = new CustomPromise_1.CustomPromise, await this.LevelSequencePlayer.PlaySequenceAsync("Red_Tips", t))
    }
    SkipInputtingAnimationTask()
    {
        this.O7v && (this.O7v.SetResult(!1); this.O7v = void 0);
        this.StopInputtingAnimation();
        this.rAy && (TimerSystem_1.GameplayTimerSystem.Remove(this.rAy); this.rAy = void 0)
    }
    SkipVoicePlayingAnimation()
    {
        this.F7v && (this.F7v.SetResult(!1); this.F7v = void 0);
        this.StopVoicePlayingAnimation();
        this.zMv && (TimerSystem_1.GameplayTimerSystem.Remove(this.zMv); this.zMv = void 0)
    }
    StopInputtingAnimation()
    {
        this.LevelSequencePlayer.StopSequenceByKey("Send_Text_1", !1, !0)
    }
    StopVoicePlayingAnimation()
    {
        this.LevelSequencePlayer.StopSequenceByKey("Voice_Play_Loop", !1, !0);
        this.LevelSequencePlayer.StopSequenceByKey("Voice_LoadText", !1, !0)
    }
    StopChatContentAnimation()
    {
        var t = this.YMv();
        StringUtils_1.StringUtils.IsEmpty(t) || (this.LevelSequencePlayer.StopSequenceByKey(t, !1, !0); this.StopRedDotAnimation())
    }
    StopRedDotAnimation()
    {
        this.PhoneMsgChatData?.IsSendError && this.LevelSequencePlayer.StopSequenceByKey("Red_Tips", !1, !0)
    }
    YMv()
    {
        switch (this.PhoneMsgChatData.ContentType)
        {
            case 1:
                return "Send_Text_2";
            case 2:
                return "Emote_In";
            case 3:
                return "InformationView" === PhoneMessageAttachmentById_1.configPhoneMessageAttachmentById.GetConfig(this.PhoneMsgChatData.ContentNum)?.Type ? "Info_In" : "Pic_In";
            case 10:
                return "Send_Text_2";
            default:
                return ""
        }
    }
}
exports.PhoneMsgOtherChatItem = PhoneMsgOtherChatItem;
//# sourceMappingURL=PhoneMsgOtherChatItem.js.map
