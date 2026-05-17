"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MultiMotorSettlementView = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiTickViewBase_1 = require("../../../../Ui/Base/UiTickViewBase"),
    EditFormationDefine_1 = require("../../../EditFormation/EditFormationDefine"),
    RewardExploreOnlineChallengePlayer_1 = require("../../../ItemReward/View/RewardExploreOnlineChallengePlayer"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    ABSOLUTE_RULE = "MultiMotor_Rank_1_AbsoluteRule_Tag",
    DESTROYER = "MultiMotor_Rank_1_Destroyer_Tag";
class MultiMotorSettlementView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.Qjp = void 0, this.Xjp = void 0, this.Yjp = void 0, this.zjp = void 0, this.dWs = void 0, this.wwe = () => {
            ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.LeaveInstanceDungeon()
        }, this.Pwe = () => {
            ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.SettleViewButtonSuccessOnMultiCallBack()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIButtonComponent],
            [4, UE.UIText],
            [5, UE.UIButtonComponent],
            [6, UE.UIText],
            [7, UE.UIItem]
        ], this.BtnBindInfo = [
            [3, this.wwe],
            [5, this.Pwe]
        ]
    }
    async OnBeforeStartAsync() {
        this.Qjp = new Map;
        var e = [];
        for (const i of this.OpenParam) this.Qjp.set(i.W5n, i), 1 === i.r3_ ? (this.Xjp = new MultiMotorSettlementPlayerChampionItem, this.Xjp.PlayerId = i.W5n, e.push(this.Xjp.CreateThenShowByActorAsync(this.GetItem(0).GetOwner()))) : 2 === i.r3_ ? (this.Yjp = new MultiMotorSettlementPlayerItem, this.Yjp.PlayerId = i.W5n, e.push(this.Yjp.CreateThenShowByActorAsync(this.GetItem(1).GetOwner()))) : 3 === i.r3_ && (this.zjp = new MultiMotorSettlementPlayerItem, this.zjp.PlayerId = i.W5n, e.push(this.zjp.CreateThenShowByActorAsync(this.GetItem(2).GetOwner())));
        var t = this.GetItem(7);
        this.dWs = new RewardExploreOnlineChallengePlayer_1.RewardExploreOnlineChallengePlayer, e.push(this.dWs.CreateByResourceIdAsync("UiItem_ChallengeAgain", t)), await Promise.all(e), this.Xjp?.RefreshItemByData(this.Qjp.get(this.Xjp?.PlayerId)), this.Yjp?.RefreshItemByData(this.Qjp.get(this.Yjp?.PlayerId)), this.zjp?.RefreshItemByData(this.Qjp.get(this.zjp?.PlayerId)), this.dWs.SetUiActive(!1)
    }
    OnStart() {
        var e = ModelManager_1.ModelManager.CreatureModel.IsMyWorld() ? "Text_ContinueChallenge_Text" : "Text_SuggestContinueChallenge_Text";
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), e)
    }
}
exports.MultiMotorSettlementView = MultiMotorSettlementView;
class MultiMotorSettlementPlayerItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.PlayerId = 0, this.OnClickAddFriendBtn = () => {}
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UISprite],
            [5, UE.UIText],
            [6, UE.UIButtonComponent],
            [7, UE.UIItem],
            [8, UE.UIItem]
        ], this.BtnBindInfo = [
            [6, this.OnClickAddFriendBtn]
        ]
    }
    RefreshItemByData(e) {
        e && (this.RefreshTag(e), this.RefreshRoleTexture(e.RUs, e.W5n === ModelManager_1.ModelManager.PlayerInfoModel.GetId()), this.RefreshTime(e.s3_), this.RefreshPlayerInfo(e.W5n), this.RefreshChampionInfo(e))
    }
    RefreshChampionInfo(e) {}
    RefreshTag(e) {
        this.GetText(1).SetUIActive(!0), this.GetText(2).SetUIActive(!0);
        var t, i = e.r3_;
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), `MultiMotor_Rank_${i}_Tag`), 1 === i && (e.L6p?.w6p || e.L6p?.b6p) ? (t = e.L6p?.w6p ? ABSOLUTE_RULE : DESTROYER, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), t)) : e.dMs ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), `MultiMotor_Rank_${i}_Finish_Tag`) : this.GetText(2).SetUIActive(!1)
    }
    RefreshRoleTexture(e, t) {
        e = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(e, t);
        e && (t = ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(e.GetRoleSkinId())) && this.SetTextureByPath(t.FormationRoleCard, this.GetTexture(0))
    }
    RefreshTime(e) {
        e <= 0 ? (this.GetItem(8).SetUIActive(!0), this.GetText(3).SetUIActive(!1)) : (this.GetItem(8).SetActive(!1), this.GetText(3).SetUIActive(!0), e = TimeUtil_1.TimeUtil.GetRemainTimeDataFormat5(e * TimeUtil_1.TimeUtil.Millisecond), this.GetText(3)?.SetText(e))
    }
    RefreshPlayerInfo(t) {
        var i = ModelManager_1.ModelManager.OnlineModel.GetCurrentTeamListById(t);
        if (i) {
            var s = ModelManager_1.ModelManager.PlayerInfoModel.GetId() === t;
            let e = void 0;
            e = s ? EditFormationDefine_1.SELF_ONLINE_INDEX : EditFormationDefine_1.OTHER_ONLINE_INDEX;
            var r = StringUtils_1.StringUtils.Format(e, i.PlayerNumber.toString()),
                r = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(r),
                r = (this.SetSpriteByPath(r, this.GetSprite(4), !1), this.GetText(5).SetText(i.PlayerName), ModelManager_1.ModelManager.FriendModel.IsMyFriend(t));
            this.RefreshIsFriend(!s && r)
        }
    }
    RefreshIsFriend(e) {
        this.GetItem(7).SetActive(e), this.GetButton(6).RootUIComp.SetUIActive(!e)
    }
}
class MultiMotorSettlementPlayerChampionItem extends MultiMotorSettlementPlayerItem {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UISprite],
            [5, UE.UIText],
            [6, UE.UIButtonComponent],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIText]
        ], this.BtnBindInfo = [
            [6, this.OnClickAddFriendBtn]
        ]
    }
    RefreshTime(e) {
        e <= 0 ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), "MultiMotorNotFinished") : (e = TimeUtil_1.TimeUtil.GetRemainTimeDataFormat5(e * TimeUtil_1.TimeUtil.Millisecond), this.GetText(3).SetText(e))
    }
    RefreshRoleTexture(e, t) {
        e = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(e, t);
        e && (t = ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(e.GetRoleSkinId())) && this.SetTextureByPath(t.RoleStand, this.GetTexture(0))
    }
    RefreshChampionInfo(e) {
        this.Jjp(e.L6p.p4p)
    }
    Jjp(e) {
        this.GetText(9).SetText(e.toString())
    }
}
//# sourceMappingURL=MultiMotorSettlementView.js.map