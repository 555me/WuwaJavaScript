"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.EndLineChatItem = exports.EndLineChatGridData = exports.RewardChatItem = exports.RewardChatGridData = exports.BirthdayChatItem = exports.BirthdayChatGridData = exports.TaskChatItem = exports.TaskChatGridData = exports.TipsChatItem = exports.TipsChatGridData = exports.PhoneMsgOtherChatItem = exports.OtherChatGridData = exports.PhoneMsgSelfChatItem = exports.SelfChatGridData = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../../Core/Common/CustomPromise");
Log_1 = require("../../../../Core/Common/Log");
BirthDayByItemId_1 = require("../../../../Core/Define/ConfigQuery/BirthDayByItemId");
PhoneMessageAttachmentById_1 = require("../../../../Core/Define/ConfigQuery/PhoneMessageAttachmentById");
ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
StringUtils_1 = require("../../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
PublicUtil_1 = require("../../../Common/PublicUtil");
GlobalData_1 = require("../../../GlobalData");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiAsyncTask_1 = require("../../../Ui/Base/UiAsyncTask");
UiManager_1 = require("../../../Ui/UiManager");
CommonItemSmallItemGrid_1 = require("../../Common/ItemGrid/CommonItemSmallItemGrid");
LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
LogReportDefine_1 = require("../../LogReport/LogReportDefine");
QuestUtil_1 = require("../../QuestNew/QuestUtil");
SyncGridProxyAbstract_1 = require("../../Util/Grid/SyncGridProxyAbstract");
GenericLayout_1 = require("../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../Util/LguiUtil");
GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew");
PhoneMsgEmojiItem_1 = require("./PhoneMsgEmojiItem");
PhoneMsgPhraseItem_1 = require("./PhoneMsgPhraseItem");
class SelfChatGridData
{

    constructor(t)
    {

        this.Data = t;
        this.OnOptionItemClickDelegate = void 0;
        this.GetTemplateIndex = () => 1;
        this.CreateProxy = () =>
        {

            var t = new PhoneMsgSelfChatItem;
            return t.OnOptionItemClickDelegate = this.OnOptionItemClickDelegate, t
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
        this.$Tp = void 0;
        this.WTp = void 0;
        this.dWf = [];
        this.mWf = [];
        this.l1f = void 0;
        this.h1f = void 0;
        this.cng = 0;
        this.dng = 0;
        this.mng = 0;
        this.fng = 0;
        this.QTp = !0;
        this.OnOptionItemClickDelegate = void 0;
        this.RefreshChatDialogShow = t =>
        {

            this.XTp(t)
        };
        this.RefreshChatDialogShowAfterChange = () =>
        {

            this.XTp(!1)
        };
        this.jVp = "";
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
        this.Wpu = (t, e) =>
        {

            this.WTp && "Sequence_bubble_In" === e && this.QTp && (this.QTp = !1; this.WTp.PlayLevelSequenceByName("Start"))
        };
        this.Ylf = () =>
        {

            var t = this.PhoneMsgChatData?.ContentNum ?? 0;
            t <= 0 || ControllerHolder_1.ControllerHolder.PhoneMsgController.OpenAttachmentImgView(t)
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UITexture], [2, UE.UIText], [3, UE.UIItem], [4, UE.UIText], [5, UE.UIItem], [6, UE.UITexture], [7, UE.UIItem], [8, UE.UIButtonComponent], [9, UE.UITexture], [10, UE.UISprite], [11, UE.UIText], [12, UE.UIItem], [13, UE.UIScrollViewWithScrollbarComponent], [14, UE.UILayoutBase], [15, UE.UIItem], [16, UE.UIItem], [17, UE.UIScrollViewWithScrollbarComponent], [18, UE.UILayoutBase], [19, UE.UIItem], [20, UE.UIItem], [21, UE.UIItem]];
        this.BtnBindInfo = [[8;
this.Ylf]]
    }
    OnStart()
    {

        this.LevelSequencePlayer = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        var t = this.GetText(4);
        e = this.GetText(2);
        t = (t.bGameRichText = !0; t.richText = !0; e.bGameRichText = !0; e.richText = !0; this.h1f = new GenericLayout_1.GenericLayout(this.GetLayoutBase(18); this.fWf); this.l1f = new GenericLayout_1.GenericLayout(this.GetLayoutBase(14); this.CWf); this.GetItem(20));
        e = (this.cng = t.Alpha; this.dng = t.GetAnchorOffsetY(); this.GetItem(16));
        this.mng = e.Alpha;
        this.fng = e.GetStretchBottom(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPhoneMsgChatShowChange; this.RefreshChatDialogShowAfterChange), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnNameChange; this.ETg);
        this.RootActor.OnSequencePlayEvent.Bind(this.Wpu)
    }
    OnBeforeDestroy()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPhoneMsgChatShowChange; this.RefreshChatDialogShowAfterChange), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnNameChange; this.ETg)
    }
    async XTp(t)
    {

        var e;
        i = ModelManager_1.ModelManager.PhoneMsgModel.CurrentUsingChatDialogId;
        i = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatDialogConfig(i);
        i && (e = i.BgPath; this.SetSpriteByPath(e; this.GetSprite(10), !1); this.GetText(4).SetColor(UE.Color.FromHex(i.TextColor)), await this.KTp(i.SpineItemPath); this.GetText(2).SetUIActive(ModelManager_1.ModelManager.PhoneMsgModel.IsUsingDefaultChatBg); this.GetText(11)?.SetUIActive(!ModelManager_1.ModelManager.PhoneMsgModel.IsUsingDefaultChatBg), !t) && this.GetItem(21).IsUIActiveSelf() && this.WTp && this.WTp.PlayLevelSequenceByName("Idle")
    }
    Refresh(t; e = !1)
    {

        this.PhoneMsgChatData = t;
        this.QTp = !0;
        this.UpdateOptionData();
        this.RefreshDisplayItem();
        this.ResetTextOptionAnimItem();
        this.ResetEmojiOptionAnimItem();
        this.RefreshTimeText();
        this.RefreshSpeakerInfo();
        this.RefreshChatContent();
        this.RefreshChatDialogShow(e)
    }
    async KTp(t)
    {

        var e = this.GetItem(21);
        e.SetUIActive(!1), t ? (e.SetUIActive(!0); this.jVp !== t && (this.jVp = t; this.$Vp(); this.$Tp = await LguiUtil_1.LguiUtil.LoadPrefabByAsync(t, e); t = this.$Tp.K2_GetComponentsByClass(UE.UIItem.StaticClass())) && 0 < t.Num() && (e = t.Get(0); this.WTp = new LevelSequencePlayer_1.LevelSequencePlayer(e))) : this.jVp = ""
    }
    $Vp()
    {

        this.$Tp && (this.$Tp.K2_DestroyActor(); this.$Tp = void 0)
    }
    UpdateOptionData()
    {

        var t = this.PhoneMsgChatData.TalkItem.Options;
        if (t && 0 !== t.length)
        {

            this.dWf.length = 0;
            this.mWf.length = 0;
            for (const e of t) e.TypeParams ? "PhoneMessageEmoji" === e.TypeParams.Type && this.mWf.push(e.TypeParams.EmojiId ?? 0) : this.dWf.push(PublicUtil_1.PublicUtil.GetFlowConfigLocalText(e.TidTalkOption) ?? "")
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
        e = this.PhoneMsgChatData.SpeakerIcon;
        e ? (e = ModelManager_1.ModelManager.PersonalModel.GetPlayerHeadData(e, !1); this.SetTextureShowUntilLoaded(e.GetRoleHeadIconCircle(), t)) : (e = this.PhoneMsgChatData.SpeakerHeadIconPath, StringUtils_1.StringUtils.IsEmpty(e) ? t.SetUIActive(!1) : this.SetTextureShowUntilLoaded(e, t))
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
                t = PhoneMessageAttachmentById_1.configPhoneMessageAttachmentById.GetConfig(this.PhoneMsgChatData.ContentNum);
                this.SetTextureByPath(t.Thumbnail; this.GetTexture(9));
                break;
            case 8:
                this.l1f.RefreshByData(this.dWf);
                break;
            case 9:
                this.h1f.RefreshByData(this.mWf)
        }
    }
    RefreshDisplayItem()
    {

        var t = this.PhoneMsgChatData.ContentType;
        this.GetItem(12).SetUIActive(8 === t);
        this.GetItem(16).SetUIActive(9 === t);
        this.GetItem(7).SetUIActive(!1);
        this.GetItem(5).SetUIActive(this.PhoneMsgChatData.IsSendError);
        this.GetItem(3).SetUIActive(1 === t);
        this.GetTexture(6).SetUIActive(2 === t);
        this.GetButton(8).RootUIComp.SetUIActive(3 === t)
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
                return t ? "Pic_In_NoHead" : "Pic_In";
            case 8:
                return "Reply_In";
            case 9:
                return "Reply_Emote_In";
            default:
                return ""
        }
    }
    async PlayChatContentAnimationAsync(t = !1)
    {

        this.GetItem(5).SetUIActive(!1);
        var e = new CustomPromise_1.CustomPromise;
        await this.LevelSequencePlayer.PlaySequenceAsync(this.GetChatContentSequenceName(t), e), await this.PlayRedDotAnimationAsync()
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
}
exports.PhoneMsgSelfChatItem = PhoneMsgSelfChatItem;
class OtherChatGridData
{

    constructor(t)
    {

        this.Data = t;
        this.GetTemplateIndex = () => 0;
        this.CreateProxy = () => new PhoneMsgOtherChatItem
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
        this.Ylf = () =>
        {

            var t = this.PhoneMsgChatData?.ContentNum ?? 0;
            t <= 0 || ControllerHolder_1.ControllerHolder.PhoneMsgController.OpenAttachmentImgView(t)
        };
        this.v5C = () =>
        {

            this.GetText(2).SetUIActive(ModelManager_1.ModelManager.PhoneMsgModel.IsUsingDefaultChatBg);
            this.GetText(11).SetUIActive(!ModelManager_1.ModelManager.PhoneMsgModel.IsUsingDefaultChatBg)
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UITexture], [2, UE.UIText], [3, UE.UIItem], [4, UE.UIText], [5, UE.UIItem], [6, UE.UITexture], [7, UE.UIItem], [8, UE.UIButtonComponent], [9, UE.UITexture], [10, UE.UISprite], [11, UE.UIText]];
        this.BtnBindInfo = [[8;
this.Ylf]]
    }
    OnStart()
    {

        this.LevelSequencePlayer = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        var t = this.GetText(4);
        e = this.GetText(2);
        i = this.GetText(11);
        t.bGameRichText = !0;
        t.richText = !0;
        e.bGameRichText = !0;
        e.richText = !0;
        i.bGameRichText = !0;
        i.richText = !0, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPhoneMsgChatShowChange; this.v5C)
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
    RefreshDisplayItem()
    {

        var t = this.PhoneMsgChatData.ContentType;
        this.GetItem(7).SetUIActive(!1);
        this.GetItem(5).SetUIActive(this.PhoneMsgChatData.IsSendError);
        this.GetItem(3).SetUIActive(1 === t);
        this.GetTexture(6).SetUIActive(2 === t);
        this.GetButton(8).RootUIComp.SetUIActive(3 === t)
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

        switch (this.PhoneMsgChatData.ContentType)
        {

            case 1:
                this.GetText(4).SetText(this.PhoneMsgChatData.ContentStr);
                break;
            case 2:
                var e = this.PhoneMsgChatData.ContentNum;
                e = ModelManager_1.ModelManager.PhoneMsgModel.GetEmojiTexturePathByEmojiId(e);
                e && this.SetTextureByPath(e; this.GetTexture(6));
                break;
            case 3:
            {

                e = PhoneMessageAttachmentById_1.configPhoneMessageAttachmentById.GetConfig(this.PhoneMsgChatData.ContentNum);
                let t = e.ThumbnailMaleVariant;
                t = t && 1 === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender() ? e.ThumbnailMaleVariant : e.Thumbnail;
                this.SetTextureByPath(t; this.GetTexture(9))
            }
        }
    }
    HideAllItemsExceptInputtingItem()
    {

        this.GetTexture(6).SetUIActive(!1);
        this.GetItem(3).SetUIActive(!1);
        this.GetButton(8).RootUIComp.SetUIActive(!1);
        this.GetItem(5).SetUIActive(!1)
    }
    async PlayInputtingAnimationAsync()
    {

        this.GetItem(7).SetUIActive(!0);
        this.HideAllItemsExceptInputtingItem(), await this.LevelSequencePlayer.PlaySequenceAsync("Send_Text_1", new CustomPromise_1.CustomPromise)
    }
    async PlayInputtingAnimationAsyncNew(t)
    {

        this.GetItem(7).SetUIActive(!0);
        this.HideAllItemsExceptInputtingItem();
        this.LevelSequencePlayer.PlaySequencePurely("Send_Text_1"), await TimerSystem_1.GameplayTimerSystem.Wait(t)
    }
    StopInputtingAnimation()
    {

        this.LevelSequencePlayer.StopSequenceByKey("Send_Text_1", !1, !0)
    }
    StopInputtingAnimationNew()
    {

        this.LevelSequencePlayer.StopSequenceByKey("Dot_Loop", !1, !0)
    }
    GetChatContentSequenceName()
    {

        switch (this.PhoneMsgChatData.ContentType)
        {

            case 1:
                return "Send_Text_2";
            case 2:
                return "Emote_In";
            case 3:
                return "Pic_In";
            default:
                return ""
        }
    }
    async PlayChatContentAnimationAsync()
    {

        this.GetItem(5).SetUIActive(!1);
        var t = new CustomPromise_1.CustomPromise;
        await this.LevelSequencePlayer.PlaySequenceAsync(this.GetChatContentSequenceName(), t), await this.PlayRedDotAnimationAsync()
    }
    StopChatContentAnimation()
    {

        var t = this.GetChatContentSequenceName();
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
}
exports.PhoneMsgOtherChatItem = PhoneMsgOtherChatItem;
class TipsChatGridData
{

    constructor(t)
    {

        this.Data = t;
        this.GetTemplateIndex = () => 2;
        this.CreateProxy = () => new TipsChatItem
    }
}
exports.TipsChatGridData = TipsChatGridData;
class TipsChatItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract
{

    constructor()
    {

        super(...arguments);
        this.Xlf = void 0;
        this.SPe = void 0
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIText], [2, UE.UIText]]
    }
    OnStart()
    {

        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        var t = this.GetText(1);
        e = this.GetText(2);
        t.bGameRichText = !0;
        t.richText = !0;
        e.bGameRichText = !0;
        e.richText = !0
    }
    Refresh(t)
    {

        this.Xlf = t;
        this.GetItem(0).SetUIActive(!0);
        this.GetText(1).SetUIActive(!0);
        this.GetText(2).SetUIActive(!1);
        this.GetText(1).SetText(this.Xlf.ContentStr)
    }
    async PlayTipsAnimationAsync()
    {

        var t = new CustomPromise_1.CustomPromise;
        await this.SPe.PlaySequenceAsync("In", t)
    }
    StopTipsAnimation()
    {

        this.SPe.StopSequenceByKey("In", !1, !0)
    }
}
exports.TipsChatItem = TipsChatItem;
class TaskChatGridData
{

    constructor(t)
    {

        this.Data = t;
        this.GetTemplateIndex = () => 3;
        this.CreateProxy = () => new TaskChatItem
    }
}
exports.TaskChatGridData = TaskChatGridData;
class TaskChatItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract
{

    constructor()
    {

        super(...arguments);
        this.Xlf = void 0;
        this.Jlf = void 0;
        this.SPe = void 0;
        this.Zlf = () =>
        {

            var t, e;
            this.Jlf && this.Xlf && (UiManager_1.UiManager.OpenView("QuestView"; this.Jlf.Id); t = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetPhoneMsgConfig(this.Xlf.ShortMessageId), (e = new LogReportDefine_1.OnJumpInShortMessageLogEvent).i_id = this.Jlf.Id; e.i_type = this.Xlf.IsGroupChat ? 1 : 2; e.i_role_id = t.WhichChat; e.l_received_time = this.Xlf.UnLockTime.low ?? 0; e.i_trigger_type = 1; e.i_config_id = this.Jlf.Id, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(e))
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UISprite], [2, UE.UIText], [3, UE.UIText], [4, UE.UIButtonComponent], [5, UE.UISprite]];
        this.BtnBindInfo = [[4;
this.Zlf]]
    }
    OnStart()
    {

        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    Refresh(t)
    {

        var e;
        this.Xlf = t;
        this.Jlf = ModelManager_1.ModelManager.QuestNewModel.GetQuestConfig(t.QuestId);
        this.Jlf && (this.e1f(); e = 3 === (t = ModelManager_1.ModelManager.QuestNewModel.GetQuestState(t.QuestId)); t = 2 === t; this.GetButton(4).SetSelfInteractive(t); this.GetSprite(5).SetUIActive(e), e ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), "Message_QuestCompleted") : t ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), "Message_QuestAccepted") : LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), "Message_QuestNotAccepted"))
    }
    e1f()
    {

        var t;
        this.Jlf && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3); this.Jlf.TidName); t = ConfigManager_1.ConfigManager.QuestNewConfig.GetQuestTypeConfig(this.Jlf.Type)) && (t = QuestUtil_1.QuestUtil.GetQuestMarkId(t.MainId; this.Jlf.Id) ?? 0; t = ConfigManager_1.ConfigManager.QuestNewConfig.GetQuestTypeMark(t); this.SetSpriteByPath(t; this.GetSprite(1), !1))
    }
    async PlayTaskAnimationAsync()
    {

        var t = new CustomPromise_1.CustomPromise;
        await this.SPe.PlaySequenceAsync("In", t)
    }
    StopTaskAnimation()
    {

        this.SPe.StopSequenceByKey("In", !1, !0)
    }
}
exports.TaskChatItem = TaskChatItem;
class BirthdayChatGridData
{

    constructor(t)
    {

        this.Data = t;
        this.GetTemplateIndex = () => 4;
        this.CreateProxy = () => new BirthdayChatItem
    }
}
exports.BirthdayChatGridData = BirthdayChatGridData;
class BirthdayChatItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract
{

    constructor()
    {

        super(...arguments);
        this.Xlf = void 0;
        this.SPe = void 0;
        this._xg = new Map;
        this.Zlf = () =>
        {

            var t;
            e = this.Xlf.BirthdayCardItemId;
            e && (ControllerHolder_1.ControllerHolder.BirthdayController.UseBirthdayItem(e); e = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetPhoneMsgConfig(this.Xlf.ShortMessageId), (t = new LogReportDefine_1.OnJumpInShortMessageLogEvent).i_id = this.Xlf.ShortMessageId; t.i_type = this.Xlf.IsGroupChat ? 1 : 2; t.i_role_id = e.WhichChat; t.l_received_time = ModelManager_1.ModelManager.PhoneMsgModel.GetPhoneMsgShortMsgDataByShortMsgId(this.Xlf.ShortMessageId)?.UnLockTime.low ?? 0; t.i_trigger_type = 2, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(t))
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UIText], [2, UE.UIText], [3, UE.UIButtonComponent], [4, UE.UISprite], [5, UE.UITexture], [6, UE.UITextureTransitionComponent], [7, UE.UITextureTransitionComponent]];
        this.BtnBindInfo = [[3;
this.Zlf]]
    }
    OnStart()
    {

        this.GetSprite(4).SetUIActive(!1);
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        this.GetButton(3).RootUIComp.SetUIActive(!0)
    }
    Refresh(t)
    {

        var e;
        this.Xlf = t, BirthDayByItemId_1.configBirthDayByItemId.GetConfig(t.BirthdayCardItemId) && (e = new UiAsyncTask_1.UiAsyncTask("BirthdayChatItem.UpdateBirthdayItemAs", async () =>
        {

            await this.uxg(t)
        }); this.RunAsyncTask(e))
    }
    async uxg(t)
    {

        t = BirthDayByItemId_1.configBirthDayByItemId.GetConfig(t.BirthdayCardItemId);
        if (t)
        {

            var e = this.GetUiTextureTransitionComponent(6);
            i = this.GetUiTextureTransitionComponent(7);
            s = new Set;
            s.add(t.PhoneMsgCakeBg), s.add(t.PhoneMsgHighLightCakeBg), s.add(t.PhoneMsgCakeIcon);
            const r = new Map;
            var s = Array.from(s).map(async t =>
            {

                var e = await this.cxg(t);
                e && r.set(t, e)
            });
            s = (await Promise.all(s), r.get(t.PhoneMsgCakeBg));
            h = r.get(t.PhoneMsgHighLightCakeBg);
            t = r.get(t.PhoneMsgCakeIcon);
            s && e.IsValid() && (e.SetStateTexture(0, s); e.SetStateTexture(2, s); e.SetStateTexture(3, s)), h && e.IsValid() && e.SetStateTexture(1, h), t && i.IsValid() && (i.SetStateTexture(0, t); i.SetStateTexture(2, t); i.SetStateTexture(3, t); i.SetStateTexture(1, t)), s && this.GetTexture(5).SetTexture(s), t && this.GetTexture(0).SetTexture(t)
        }
    }
    async cxg(s)
    {

        var t;
        if (GlobalData_1.GlobalData.World) return void 0 !== (t = this._xg.get(s)) && t !== ResourceSystem_1.ResourceSystem.InvalidId && ResourceSystem_1.ResourceSystem.CancelAsyncLoad(t), new Promise(i =>
        {

            var t = ResourceSystem_1.ResourceSystem.LoadAsync(s, UE.Texture, (t, e) =>
            {

                this._xg.delete(s), t && t.IsValid() ? i(t) : (Log_1.Log.CheckError() && Log_1.Log.Error("UiImageSetting", 78, "加载Texture失败", ["图片路径", e]), i(void 0))
            }, 102);
            t !== ResourceSystem_1.ResourceSystem.InvalidId ? this._xg.set(s, t) : i(void 0)
        })
    }
    async PlayBirthdayAnimationAsync()
    {

        var t = new CustomPromise_1.CustomPromise;
        await this.SPe.PlaySequenceAsync("In", t)
    }
    StopBirthdayAnimation()
    {

        this.SPe.StopSequenceByKey("In", !1, !0)
    }
    OnBeforeDestroy()
    {

        for (const t of this._xg.values()) t !== ResourceSystem_1.ResourceSystem.InvalidId && ResourceSystem_1.ResourceSystem.CancelAsyncLoad(t);
        this._xg.clear()
    }
}
exports.BirthdayChatItem = BirthdayChatItem;
class RewardChatGridData
{

    constructor(t)
    {

        this.Data = t;
        this.OnRewardClick = void 0;
        this.GetTemplateIndex = () => 5;
        this.CreateProxy = () =>
        {

            var t = new RewardChatItem;
            return t.OnRewardClick = this.OnRewardClick, t
        }
    }
}
exports.RewardChatGridData = RewardChatGridData;
class RewardChatItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract
{

    constructor()
    {

        super(...arguments);
        this.OnRewardClick = void 0;
        this.T8e = void 0;
        this.SPe = void 0;
        this.W2e = () =>
        {

            return new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid
        };
        this.i1f = () =>
        {

            this.OnRewardClick?.()
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UISprite], [2, UE.UIScrollViewWithScrollbarComponent], [3, UE.UIItem], [4, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.i1f]]
    }
    OnStart()
    {

        this.T8e = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(2); this.W2e);
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    Refresh(t)
    {

        var e = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackage(t.DropId)?.DropPreview;
        if (e)
        {

            var i, s;
            h = [];
            for ([i, s] of e)
            {

                var r = [
                {

                    IncId: 0,
                    ItemId: i
}, s];
                h.push(r)
            }
            this.T8e.RefreshByData(h);
            this.GetButton(0).RootUIComp.SetUIActive(!t.IsFinish);
            this.GetSprite(1).SetUIActive(t.IsFinish)
        }
    }
    async PlayRewardAnimationAsync()
    {

        var t = new CustomPromise_1.CustomPromise;
        await this.SPe.PlaySequenceAsync("In", t)
    }
    StopRewardAnimation()
    {

        this.SPe.StopSequenceByKey("In", !1, !0)
    }
}
exports.RewardChatItem = RewardChatItem;
class EndLineChatGridData
{

    constructor(t)
    {

        this.Data = t;
        this.GetTemplateIndex = () => 6;
        this.CreateProxy = () => new EndLineChatItem
    }
}
exports.EndLineChatGridData = EndLineChatGridData;
class EndLineChatItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract
{

    Refresh(t)
    {}
}
exports.EndLineChatItem = EndLineChatItem;
//# sourceMappingURL=PhoneSystemChatItem.js.map
