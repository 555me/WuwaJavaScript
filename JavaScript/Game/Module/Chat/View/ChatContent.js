"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ChatContent = exports.ChatContentItem = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../Core/Common/Info"),
    Log_1 = require("../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    PlayerHeadItem_1 = require("../../Common/PlayerHeadItem"),
    PlayerTitleItem_1 = require("../../Common/PlayerTitleItem"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    ChatTeamTipsContent_1 = require("./ChatTeamTipsContent");
class ChatContentItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Data = void 0, this.YGl = void 0, this.L8e = void 0, this._U1 = void 0
    }
    async Init(e) {
        await super.CreateByActorAsync(e.GetOwner(), void 0, !0), await this.WZt()
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem]
        ]
    }
    async WZt() {
        this.YGl = new ChatContent, this.AddChild(this.YGl), this.L8e = new ChatContent, this.AddChild(this
            .L8e), this._U1 = new ChatTeamTipsContent_1.ChatTeamTipsContent, this.AddChild(this._U1),
            await Promise.all([this.YGl.CreateByActorAsync(this.GetItem(2)
                .GetOwner()), this.L8e.CreateByActorAsync(this.GetItem(1)
                .GetOwner()), this._U1.CreateByActorAsync(this.GetItem(0)
                .GetOwner())])
    }
    GetUsingItem(e) {
        switch (e.Type) {
            case 0:
                return this.GetItem(1)
                    .GetOwner();
            case 1:
                return this.GetItem(2)
                    .GetOwner();
            case 2:
                return this.GetItem(0)
                    .GetOwner();
            default:
                return this.GetItem(1)
                    .GetOwner()
        }
    }
    ClearItem() {
        this.Destroy()
    }
    Update(e, t) {
        switch (this.Data = e, this.YGl?.SetUiActive(!1), this.L8e?.SetUiActive(!1), this._U1?.SetUiActive(!1),
            e.Type) {
            case 0:
                this.L8e?.SetUiActive(!0), this.L8e?.Refresh(e.ChatContentData);
                break;
            case 1:
                this.YGl?.SetUiActive(!0), this.YGl?.Refresh(e.ChatContentData);
                break;
            case 2:
                this._U1?.SetUiActive(!0), this._U1?.Refresh(e.ChatContentData)
        }
    }
    GetInteractItem() {
        return (0 === this.Data?.Type ? this.L8e : this.YGl)
            .GetBtnItem()
    }
}
exports.ChatContentItem = ChatContentItem;
class ChatContent extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.yOd = void 0, this.oSt = void 0, this.gLt = void 0, this.SPe = void 0, this
            .rSt = () => {
                this.nSt(), this.Oac(), this.LOn()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UITexture],
            [5, UE.UIItem],
            [6, UE.UIText],
            [8, UE.UIItem],
            [9, UE.UITexture],
            [10, UE.UIText],
            [7, UE.UIItem],
            [11, UE.UIItem]
        ], Info_1.Info.IsInTouch() || this.ComponentRegisterInfos.push([12, UE.UIItem])
    }
    async OnBeforeStartAsync() {
        this.gLt = new PlayerTitleItem_1.PlayerTitleItem, this.gLt.SkipDestroyActor = !0, await this.gLt
            .CreateThenShowByActorAsync(this.GetItem(7)
                .GetOwner())
    }
    OnStart() {
        var e = this.GetItem(0);
        this.oSt = new PlayerHeadItem_1.PlayerHeadItem(e.GetOwner()), this.SPe = new LevelSequencePlayer_1
            .LevelSequencePlayer(this.RootItem), this.Ore()
    }
    OnBeforeDestroy() {
        this.oSt = void 0, this.gLt?.Destroy(), this.kre()
    }
    Ore() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChatPlayerInfoChanged, this.rSt)
    }
    kre() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChatPlayerInfoChanged, this.rSt)
    }
    Refresh(e) {
        this.yOd = e, this.nSt(), this.Dke(), this.Oac(), this.sSt(), this.wA0()
    }
    nSt() {
        var e = ModelManager_1.ModelManager.PersonalModel,
            t = this.yOd.SenderPlayerId,
            i = e.GetPersonalInfoData();
        i && i.PlayerId === t ? this.oSt.RefreshByRoleIdUseCard(e.GetHeadPhotoId()) : (i = ModelManager_1
            .ModelManager.ChatModel.GetChatPlayerData(t)) && ((e = ModelManager_1.ModelManager.FriendModel
                .GetFriendById(t)) && this.oSt?.SetIsGray(!e.PlayerIsOnline), (e = i?.GetPlayerIcon()) ?
            this.oSt.RefreshByRoleIdUseCard(e) : this.oSt.RefreshByPlayerId(t, !0))
    }
    Dke() {
        var e, t, i, s = this.GetItem(5);
        const r = this.GetItem(3);
        this.yOd.ContentType === Protocol_1.Aki.Protocol.p8n.DIs && (e = this.GetText(1), t = this.yOd.Content,
                e.SetText(t), s.SetUIActive(!0), r.SetUIActive(!1), Log_1.Log.CheckInfo()) && Log_1.Log.Info(
                "Chat", 5, "表情:" + this.yOd.Content, ["expressionItemActive", r?.IsUIActiveSelf()]), this.yOd
            .ContentType === Protocol_1.Aki.Protocol.p8n.Proto_Emoji && (e = this.GetTexture(4), t = Number(this
                    .yOd.Content), ((i = ConfigManager_1.ConfigManager.ChatConfig.GetExpressionConfig(t)) ? (i =
                    i.ExpressionTexturePath, this.SetTextureByPath(i, e, void 0, e => {
                        r.SetUIActive(e)
                    }), s) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Chat", 5, "表情表找不到对应的Id", [
                    "expressionId", t
                ]), s.SetUIActive(!1), r))
                .SetUIActive(!1))
    }
    wA0() {
        if (ControllerHolder_1.ControllerHolder.KuroSdkController.NeedShowThirdPartyId()) {
            let e = this.yOd.ThirdOnlineId;
            var i = ModelManager_1.ModelManager.PersonalModel,
                s = this.yOd.SenderPlayerId,
                r = i.GetPersonalInfoData();
            let t = void 0;
            r && r.PlayerId === s ? t = i.GetThirdUserId() : (r = ModelManager_1.ModelManager.FriendModel
                .GetFriendById(s)) && (t = r.GetSdkUserId(), e = r.GetSdkOnlineId());
            i = "" !== (t ?? "") || "" !== (e ?? ""), s = (this.GetTexture(9)
                ?.SetUIActive(i), this.GetItem(8)
                ?.SetUIActive(!0), ConfigManager_1.ConfigManager.UiResourceConfig
                .GetThirdPartyLogoTexturePath("40"));
            this.SetTextureByPath(s, this.GetTexture(9)), this.GetText(10)
                ?.SetUIActive(i), this.GetItem(11)
                ?.SetUIActive(!i), i ? (this.GetText(10)
                    ?.SetText(e), r = ConfigManager_1.ConfigManager.UiResourceConfig.GetThirdPartyTextColor(0),
                    this.GetText(10)
                    ?.SetColor(UE.Color.FromHex(r))) : this.GetText(10)
                ?.SetText("")
        } else this.GetTexture(9)
            ?.SetUIActive(!1), this.GetText(10)
            ?.SetUIActive(!1), this.GetItem(8)
            ?.SetUIActive(!1), this.GetItem(11)
            ?.SetUIActive(!1)
    }
    Oac() {
        var e = this.yOd.SenderPlayerId,
            t = this.GetText(6),
            i = this.yOd.ChatRoomType;
        if (2 === i || 3 === i) {
            i = ModelManager_1.ModelManager.PersonalModel.GetPersonalInfoData();
            if (i && i.PlayerId === e) t.SetText(i.Name), this.gLt?.Refresh(i.CurPlayerTitleId, i
                .CurPlayerTitleLevel, i.Sex);
            else {
                i = ModelManager_1.ModelManager.FriendModel.GetFriendById(e);
                if (i) {
                    var s = i.FriendRemark;
                    StringUtils_1.StringUtils.IsEmpty(s) ? t.SetText(i.PlayerName) : t.SetText(s), this.gLt
                        ?.Refresh(i.PlayerTitleId, i.PlayerTitleStarLevel, i.PlayerSex)
                } else {
                    s = ModelManager_1.ModelManager.ChatModel.GetChatPlayerData(e);
                    if (!s) return t.SetUIActive(!1), void this.gLt?.GetRootItem()
                        .SetUIActive(!1);
                    t.SetText(s.GetPlayerName()), this.gLt?.Refresh(s.GetPlayerTitleId(), s
                        .GetPlayerTitleStarLevel(), s.GetSex())
                }
            }
            t.SetUIActive(!0)
        } else t.SetUIActive(!1), this.gLt?.GetRootItem()
            .SetUIActive(!1)
    }
    sSt() {
        var e = this.GetText(2),
            t = this.yOd.TimeStamp,
            i = this.yOd.LastTimeStamp,
            s = TimeUtil_1.TimeUtil.GetServerTime();
        t - i < ModelManager_1.ModelManager.ChatModel.ShowTimeDifferent && 0 !== i ? e.SetUIActive(!1) : (i =
            TimeUtil_1.TimeUtil.GetDataFromTimeStamp(t), t = TimeUtil_1.TimeUtil.GetDataFromTimeStamp(s), i
            .Year === t.Year && i.Month === t.Month && i.Day === t.Day ? (LguiUtil_1.LguiUtil.SetLocalText(
                e, "HourText", i.Hour, i.Minute), e.SetUIActive(!0)) : i.Month === t.Month && i.Day === t
            .Day || i.Year !== t.Year ? i.Year !== t.Year ? (LguiUtil_1.LguiUtil.SetLocalText(e, "YearText",
                i.Year, i.Month, i.Day, i.Hour, i.Minute), e.SetUIActive(!0)) : e.SetUIActive(!1) : (
                LguiUtil_1.LguiUtil.SetLocalText(e, "DayText", i.Month, i.Day, i.Hour, i.Minute), e
                .SetUIActive(!0)))
    }
    LOn() {
        this.SPe?.PlayLevelSequenceByName("Start")
    }
    GetBtnItem() {
        if (!Info_1.Info.IsInTouch()) return this.GetItem(12)
    }
}
exports.ChatContent = ChatContent;
//# sourceMappingURL=ChatContent.js.map
