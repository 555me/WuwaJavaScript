"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.EndLineChatItem = exports.EndLineChatGridData = exports.RewardChatItem = exports.RewardChatGridData = exports.BirthdayChatItem = exports.BirthdayChatGridData = exports.TaskChatItem = exports.TaskChatGridData = exports.TipsChatItem = exports.TipsChatGridData = exports.PhoneMsgLinkButton = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../../Core/Common/CustomPromise");
Log_1 = require("../../../../Core/Common/Log");
BirthDayByItemId_1 = require("../../../../Core/Define/ConfigQuery/BirthDayByItemId");
ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem");
GlobalData_1 = require("../../../GlobalData");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiAsyncTask_1 = require("../../../Ui/Base/UiAsyncTask");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
UiManager_1 = require("../../../Ui/UiManager");
CommonItemSmallItemGrid_1 = require("../../Common/ItemGrid/CommonItemSmallItemGrid");
LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
LogReportDefine_1 = require("../../LogReport/LogReportDefine");
QuestUtil_1 = require("../../QuestNew/QuestUtil");
SyncGridProxyAbstract_1 = require("../../Util/Grid/SyncGridProxyAbstract");
LguiUtil_1 = require("../../Util/LguiUtil");
GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew");
class PhoneMsgLinkButton extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.Data = void 0;
        this.HWv = 0;
        this.jWv = () =>
        {
            ControllerHolder_1.ControllerHolder.InfoDisplayController.OpenInfoDisplay(this.HWv);
            var t;
            e = ModelManager_1.ModelManager.PhoneMsgModel.GetPhoneMsgShortMsgDataByShortMsgId(this.Data.ShortMessageId);
            i = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetPhoneMsgConfig(this.Data.ShortMessageId);
            e && i && ((t = new LogReportDefine_1.OnClickShortMessageLogEvent).i_id = this.Data.ShortMessageId; t.i_type = this.Data.IsGroupChat ? 1 : 2; t.i_role_id = i.WhichChat; t.l_received_time = e.UnLockTime.low ?? 0; t.i_config_id = this.HWv, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(t))
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIText], [2, UE.UIText]];
        this.BtnBindInfo = [[0;
this.jWv]]
    }
    RefreshContent(t, e, i)
    {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), t);
        this.HWv = e;
        this.Data = i
    }
}
exports.PhoneMsgLinkButton = PhoneMsgLinkButton;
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
            const a = new Map;
            var s = Array.from(s).map(async t =>
            {
                var e = await this.cxg(t);
                e && a.set(t, e)
            });
            s = (await Promise.all(s), a.get(t.PhoneMsgCakeBg));
            r = a.get(t.PhoneMsgHighLightCakeBg);
            t = a.get(t.PhoneMsgCakeIcon);
            s && e.IsValid() && (e.SetStateTexture(0, s); e.SetStateTexture(2, s); e.SetStateTexture(3, s)), r && e.IsValid() && e.SetStateTexture(1, r), t && i.IsValid() && (i.SetStateTexture(0, t); i.SetStateTexture(2, t); i.SetStateTexture(3, t); i.SetStateTexture(1, t)), s && this.GetTexture(5).SetTexture(s), t && this.GetTexture(0).SetTexture(t)
        }
    }
    async cxg(s)
    {
        var t;
        if (GlobalData_1.GlobalData.World) return void 0 !== (t = this._xg.get(s)) && t !== ResourceSystem_1.ResourceSystem.InvalidId && ResourceSystem_1.ResourceSystem.CancelAsyncLoad(t), new Promise(i =>
        {
            var t = ResourceSystem_1.ResourceSystem.LoadAsync(s, UE.Texture, (t, e) =>
            {
                this._xg.delete(s), t && t.IsValid() ? i(t) : (Log_1.Log.CheckError() && Log_1.Log.Error("UiImageSetting", 79, "加载Texture失败", ["图片路径", e]), i(void 0))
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
            r = [];
            for ([i, s] of e)
            {
                var a = [
                {
                    IncId: 0,
                    ItemId: i
                }, s];
                r.push(a)
            }
            this.T8e.RefreshByData(r);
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
