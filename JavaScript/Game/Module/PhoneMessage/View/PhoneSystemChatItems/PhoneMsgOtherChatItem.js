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
SEQ_SEND_TEXT_1 = "Send_Text_1";
SEQ_VOICE_PLAY = "Voice_Play_Loop";
SEQ_VOICE_TXT_IN = "Voice_LoadText";
SEQ_SEND_TEXT_2 = "Send_Text_2";
SEQ_EMOTE_IN = "Emote_In";
SEQ_PIC_IN = "Pic_In";
SEQ_RED_TIPS = "Red_Tips";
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
        this.VBv = void 0;
        this._dv = void 0;
        this.KIv = void 0;
        this.QIv = void 0;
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
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UITexture], [2, UE.UIText], [3, UE.UIItem], [4, UE.UIText], [5, UE.UIItem], [6, UE.UITexture], [7, UE.UIItem], [8, UE.UIButtonComponent], [9, UE.UITexture], [10, UE.UISprite], [11, UE.UIText], [12, UE.UISprite], [13, UE.UIItem], [14, UE.UIItem], [15, UE.UIItem], [16, UE.UIText], [17, UE.UIButtonComponent]];
        this.BtnBindInfo = [[8;
this.Ylf], [17;
this.IFc]]
    }
    OnStart()
    {
        this.LevelSequencePlayer = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        var t = this.GetText(4);
        i = this.GetText(2);
        e = this.GetText(11);
        t.bGameRichText = !0;
        t.richText = !0;
        i.bGameRichText = !0;
        i.richText = !0;
        e.bGameRichText = !0;
        e.richText = !0, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPhoneMsgChatShowChange; this.v5C)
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
        i = (this.GetItem(7).SetUIActive(!1); this.GetItem(5).SetUIActive(this.PhoneMsgChatData.IsSendError); this.GetTexture(6).SetUIActive(2 === t); this.GetButton(8).RootUIComp.SetUIActive(3 === t); 10 === t);
        e = this.PhoneMsgChatData.IsVoicePlayed;
        this.GetItem(13).SetUIActive(i);
        this.GetItem(3).SetUIActive(1 === t || i);
        this.GetSprite(12).SetUIActive(i && !e);
        this.GetItem(14).SetUIActive(i && e);
        this.GetItem(15).SetUIActive(!1);
        this.GetText(16).SetUIActive(i && e);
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
        i = this.PhoneMsgChatData.SpeakerIcon;
        i ? (i = ModelManager_1.ModelManager.PersonalModel.GetPlayerHeadData(i, !1); this.SetTextureShowUntilLoaded(i.GetRoleHeadIconCircle(), t)) : (i = this.PhoneMsgChatData.SpeakerHeadIconPath, StringUtils_1.StringUtils.IsEmpty(i) ? t.SetUIActive(!1) : this.SetTextureShowUntilLoaded(i, t))
    }
    RefreshChatContent()
    {
        var t, i, e, s, h;
        r = this.PhoneMsgChatData.ContentType;
        n = 10 === r;
        switch (this.GetItem(13).SetUIActive(n), r)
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
            {
                o = PhoneMessageAttachmentById_1.configPhoneMessageAttachmentById.GetConfig(this.PhoneMsgChatData.ContentNum);
                let t = o.ThumbnailMaleVariant;
                t = t && 1 === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender() ? o.ThumbnailMaleVariant : o.Thumbnail;
                this.SetTextureByPath(t; this.GetTexture(9))
            }
            break;
            case 10:
                this.QIv || (o = this.GetText(4); t = this.GetText(16); h = Math.round(this.PhoneMsgChatData.VoiceDuration / CommonDefine_1.MILLIONSECOND_PER_SECOND); i = CommonParamById_1.configCommonParamById.GetIntConfig("OneSecondToSpace") ?? 1; e = CommonParamById_1.configCommonParamById.GetIntConfig("MaxTimeLength") ?? 40, (s = new StringBuilder_1.StringBuilder).Append(h + "″"), 1 < h && (h = Math.min(h - 1, e), s.Append(" ".repeat(h * i))); o.SetText(s.ToString()); t.SetText(this.PhoneMsgChatData.ContentStr))
        }
    }
    HideAllItemsExceptInputtingItem()
    {
        this.GetTexture(6).SetUIActive(!1);
        this.GetItem(3).SetUIActive(!1);
        this.GetButton(8).RootUIComp.SetUIActive(!1);
        this.GetItem(5).SetUIActive(!1)
    }
    async PlayInputtingAnimationAsyncNew(t)
    {
        this.GetItem(7).SetUIActive(!0);
        this.HideAllItemsExceptInputtingItem();
        this.LevelSequencePlayer.PlaySequencePurely(SEQ_SEND_TEXT_1);
        this.KIv = new CustomPromise_1.CustomPromise;
        this.VBv = TimerSystem_1.GameplayTimerSystem.Delay(() =>
        {
            this.KIv.SetResult(!0);
            this.KIv = void 0;
            this.VBv = void 0
        }, t), await this.KIv.Promise
    }
    async PlayVoicePlayingAnimationAsync()
    {
        this.LevelSequencePlayer.PlaySequencePurely(SEQ_VOICE_PLAY);
        this.QIv = new CustomPromise_1.CustomPromise;
        this._dv = TimerSystem_1.GameplayTimerSystem.Delay(() =>
        {
            this.QIv?.SetResult(!0);
            this.QIv = void 0;
            this._dv = void 0;
            this.StopVoicePlayingAnimation()
        }; this.PhoneMsgChatData.VoiceDuration), await this.QIv.Promise
    }
    async ShowVoiceTextPanel(t)
    {
        var i;
        this.PhoneMsgChatData.IsVoicePlayed || (this.GetItem(15).SetUIActive(!0); this.GetItem(14).SetUIActive(!0); this.GetSprite(12).SetUIActive(!1); i = new CustomPromise_1.CustomPromise, await this.LevelSequencePlayer.PlaySequenceAsync(SEQ_VOICE_TXT_IN, i); this.GetItem(15).SetUIActive(!1); this.GetText(16).SetUIActive(!0), t?.())
    }
    async PlayChatContentAnimationAsync()
    {
        this.GetItem(5).SetUIActive(!1);
        var t = new CustomPromise_1.CustomPromise;
        await this.LevelSequencePlayer.PlaySequenceAsync(this.ldv(), t), await this.PlayRedDotAnimationAsync()
    }
    async PlayRedDotAnimationAsync()
    {
        var t;
        this.PhoneMsgChatData?.IsSendError && (t = new CustomPromise_1.CustomPromise, await this.LevelSequencePlayer.PlaySequenceAsync(SEQ_RED_TIPS, t))
    }
    SkipInputtingAnimationTask()
    {
        this.KIv && (this.KIv.SetResult(!1); this.KIv = void 0);
        this.StopInputtingAnimation();
        this.VBv && (TimerSystem_1.GameplayTimerSystem.Remove(this.VBv); this.VBv = void 0)
    }
    SkipVoicePlayingAnimation()
    {
        this.QIv && (this.QIv.SetResult(!1); this.QIv = void 0);
        this.StopVoicePlayingAnimation();
        this._dv && (TimerSystem_1.GameplayTimerSystem.Remove(this._dv); this._dv = void 0)
    }
    StopInputtingAnimation()
    {
        this.LevelSequencePlayer.StopSequenceByKey(SEQ_SEND_TEXT_1, !1, !0)
    }
    StopVoicePlayingAnimation()
    {
        this.LevelSequencePlayer.StopSequenceByKey(SEQ_VOICE_PLAY, !1, !0);
        this.LevelSequencePlayer.StopSequenceByKey(SEQ_VOICE_TXT_IN, !1, !0)
    }
    StopChatContentAnimation()
    {
        var t = this.ldv();
        StringUtils_1.StringUtils.IsEmpty(t) || (this.LevelSequencePlayer.StopSequenceByKey(t, !1, !0); this.StopRedDotAnimation())
    }
    StopRedDotAnimation()
    {
        this.PhoneMsgChatData?.IsSendError && this.LevelSequencePlayer.StopSequenceByKey(SEQ_RED_TIPS, !1, !0)
    }
    ldv()
    {
        switch (this.PhoneMsgChatData.ContentType)
        {
            case 1:
                return SEQ_SEND_TEXT_2;
            case 2:
                return SEQ_EMOTE_IN;
            case 3:
                return SEQ_PIC_IN;
            case 10:
                return SEQ_SEND_TEXT_2;
            default:
                return ""
        }
    }
}
exports.PhoneMsgOtherChatItem = PhoneMsgOtherChatItem;
//# sourceMappingURL=PhoneMsgOtherChatItem.js.map
