"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PersonalOptionController = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../Core/Common/Info"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiControllerBase_1 = require("../../../Ui/Base/UiControllerBase"),
    UiManager_1 = require("../../../Ui/UiManager"),
    ChatController_1 = require("../../Chat/ChatController"),
    CommonInputViewController_1 = require("../../Common/InputView/Controller/CommonInputViewController"),
    ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine"),
    FriendController_1 = require("../../Friend/FriendController"),
    ReportController_1 = require("../../Report/ReportController"),
    ScrollingTipsController_1 = require("../../ScrollingTips/ScrollingTipsController"),
    PersonalDefine_1 = require("./PersonalDefine");
class PersonalOptionController extends UiControllerBase_1.UiControllerBase {
    static InitOptionMap() {
        this.v5i.set(1, this.M5i), this.v5i.set(2, this.M5i), this.v5i.set(3, this.E5i), this.v5i.set(4, this
                .qHe), this.v5i.set(5, this.S5i), this.v5i.set(11, this.z7t), this.v5i.set(6, this.y5i), this
            .v5i.set(7, this.I5i), this.v5i.set(8, this.W0), this.v5i.set(9, this.T5i), this.v5i.set(10, this
                .L5i), this.v5i.set(12, this.D5i), this.v5i.set(13, this.R5i), this.v5i.set(14, this.Kac), this
            .v5i.set(15, this.BEd), this.v5i.set(16, this.v0g)
    }
    static OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CsRequestLookCard, PersonalOptionController.Vbf),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CsRequestReportPlayer,
                PersonalOptionController.Hbf), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .CsRequestChangePlayerRemark, PersonalOptionController.cug)
    }
    static OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CsRequestLookCard, PersonalOptionController
            .Vbf), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CsRequestReportPlayer,
            PersonalOptionController.Hbf), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
            .CsRequestChangePlayerRemark, PersonalOptionController.cug)
    }
    static GetOptionFunc(e) {
        return 0 === this.v5i.size && this.InitOptionMap(), this.v5i.get(e)
    }
    static async AB0() {
        const e = PersonalOptionController.GetPersonalData();
        1 === await ControllerHolder_1.ControllerHolder.KuroSdkController.GetUserGeneratedContentRestricted(e
                .ThirdUserId) ? ControllerHolder_1.ControllerHolder.KuroSdkController.OpenMessageBox(
                ModelManager_1.ModelManager.PlayerInfoModel.GetThirdPartyUserId(), 3, 6, 3) : UiManager_1
            .UiManager.IsViewOpen("FriendProcessView") ? UiManager_1.UiManager.CloseViewAsync(
                "FriendProcessView")
            .then(() => {
                UiManager_1.UiManager.OpenView("PersonalRootView", e)
            }, () => {}) : UiManager_1.UiManager.IsViewOpen("OnlineProcessView") ? UiManager_1.UiManager
            .CloseViewAsync("OnlineProcessView")
            .then(() => {
                UiManager_1.UiManager.OpenView("PersonalRootView", e)
            }, () => {}) : UiManager_1.UiManager.OpenView("PersonalRootView", e)
    }
    static GetPersonalData() {
        var e, o = new PersonalDefine_1.PersonalInfoData,
            r = ModelManager_1.ModelManager.FriendModel.GetSelectedPlayerOrItemInstance();
        return r ? (o.RoleShowList = r.RoleShowList, o.CardShowList = r.CardShowList, o.CurCardId = r.CurCard, o
            .Birthday = r.Birthday, o.IsBirthdayDisplay = r.IsBirthdayDisplay, o.CardDataList = r
            .CardUnlockList, o.Signature = r.Signature, o.HeadPhotoId = r.PlayerHeadPhoto, o.IsOtherData = !
            0, o.Name = r.PlayerName, o.PlayerId = r.PlayerId, o.Level = r.PlayerLevel, o.WorldLevel = r
            .WorldLevel, o.CurPlayerTitleId = r.PlayerTitleId, o.CurPlayerTitleLevel = r
            .PlayerTitleStarLevel, o.Sex = r.PlayerSex, o.ThirdUserId = r.GetSdkUserId(), o.ThirdOnlineId =
            r.GetSdkOnlineId()) : (r = ModelManager_1.ModelManager.OnlineModel.CachePlayerData
            .PlayerDetails, o.RoleShowList = r.MSs, o.CardShowList = r.SSs, o.CurCardId = r.ESs ?? void 0, o
            .Birthday = r.ZVn ?? 0, o.IsBirthdayDisplay = r.ySs ?? !1, o.CardDataList = ModelManager_1
            .ModelManager.OnlineModel.CachePlayerData.CardUnlockList, o.Signature = r.zVn ?? "", o
            .HeadPhotoId = r.dSs ?? void 0, o.IsOtherData = !0, o.Name = r.H8n ?? "", o.PlayerId = r.W5n ??
            0, o.Level = r.F6n ?? 0, o.WorldLevel = r.cSs ?? 0, e = Info_1.Info.IsPs5Platform() ? r.Jxa : r
            .XboxUserId, o.ThirdUserId = e ?? void 0, e = Info_1.Info.IsPs5Platform() ? r.Qxa : r
            .XboxOnlineId, o.ThirdOnlineId = e ?? void 0, o.CurPlayerTitleId = r.tnc ?? void 0, o
            .CurPlayerTitleLevel = r.inc ?? 0, o.Sex = r.v7n ?? 0), o
    }
}
exports.PersonalOptionController = PersonalOptionController, (_a = PersonalOptionController)
    .v5i = new Map, PersonalOptionController.M5i = () => {
        var e = (UiManager_1.UiManager.IsViewOpen("OnlineProcessView") ? ModelManager_1.ModelManager.OnlineModel :
                ModelManager_1.ModelManager.FriendModel)
            .CachePlayerData;
        ModelManager_1.ModelManager.FriendModel.IsMyFriend(e.PlayerId) ? ModelManager_1.ModelManager.ChatModel.IsInMute(
                e.PlayerId) ? ChatController_1.ChatController.ChatMutePlayerRequest(e.PlayerId, !1) : ChatController_1
            .ChatController.ChatMutePlayerRequest(e.PlayerId, !0) : ScrollingTipsController_1.ScrollingTipsController
            .ShowTipsByTextId("NotFriendShieldTips")
    }, PersonalOptionController.S5i = () => {
        var e = (UiManager_1.UiManager.IsViewOpen("OnlineProcessView") ? ModelManager_1.ModelManager.OnlineModel :
                ModelManager_1.ModelManager.FriendModel)
            .CachePlayerData;
        ReportController_1.ReportController.OpenReportView(e, 2)
    }, PersonalOptionController.qHe = () => {
        var e = ModelManager_1.ModelManager.FriendModel;
        const o = (UiManager_1.UiManager.IsViewOpen("OnlineProcessView") ? ModelManager_1.ModelManager.OnlineModel : e)
            .CachePlayerData;
        e.HasFriend(o.PlayerId) || (ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode(
            "NotOnFriendList"), UiManager_1.UiManager.CloseView("FriendProcessView"));
        e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(56);
        e.SetTextArgs(o.PlayerName), e.FunctionMap.set(2, () => {
            FriendController_1.FriendController.RequestFriendDelete(o.PlayerId)
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)
    }, PersonalOptionController.E5i = () => {
        const e = ModelManager_1.ModelManager.FriendModel.CachePlayerData;
        var o = new ConfirmBoxDefine_1.ConfirmBoxDataNew(57);
        o.SetTextArgs(e.PlayerName), o.FunctionMap.set(2, () => {
            FriendController_1.FriendController.RequestBlockPlayer(e.PlayerId)
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(o)
    }, PersonalOptionController.z7t = () => {
        ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("CopiedMyUid"), UE.LGUIBPLibrary
            .ClipBoardCopy(ModelManager_1.ModelManager.PlayerInfoModel.GetId()
                .toString())
    }, PersonalOptionController.y5i = () => {
        UiManager_1.UiManager.OpenView("PersonalEditView", 0)
    }, PersonalOptionController.I5i = () => {
        UiManager_1.UiManager.OpenView("PersonalEditView", 1)
    }, PersonalOptionController.Kac = () => {
        UiManager_1.UiManager.OpenView("PersonalEditView", 2)
    }, PersonalOptionController.BEd = () => {
        UiManager_1.UiManager.OpenView("PersonalRootView", ModelManager_1.ModelManager.PersonalModel
            .GetPersonalInfoData()), UiManager_1.UiManager.CloseView("PersonalOptionView")
    }, PersonalOptionController.v0g = () => {
        UiManager_1.UiManager.OpenView("FeedbackRewardMainView"), UiManager_1.UiManager.CloseView("PersonalOptionView")
    }, PersonalOptionController.W0 = () => {
        CommonInputViewController_1.CommonInputViewController.OpenSetRoleNameInputView()
    }, PersonalOptionController.T5i = () => {
        CommonInputViewController_1.CommonInputViewController.OpenPersonalSignInputView()
    }, PersonalOptionController.L5i = () => {
        ModelManager_1.ModelManager.FunctionModel.IsOpen(10084) ? UiManager_1.UiManager.OpenView("PersonalBirthView") :
            ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("BirthdaySet_OpenCondition_Tips")
    }, PersonalOptionController.D5i = () => {
        _a.AB0()
    }, PersonalOptionController.R5i = () => {
        CommonInputViewController_1.CommonInputViewController.OpenSetPlayerRemarkNameInputView()
    }, PersonalOptionController.Vbf = () => {
        _a.D5i()
    }, PersonalOptionController.Hbf = e => {
        _a.S5i()
    }, PersonalOptionController.cug = e => {
        ModelManager_1.ModelManager.FriendModel.SetCurrentOperationPlayerId(e), _a.R5i()
    };
//# sourceMappingURL=PersonalOptionController.js.map
