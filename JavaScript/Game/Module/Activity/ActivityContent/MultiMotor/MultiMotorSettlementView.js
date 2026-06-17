"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MultiMotorSettlementView = void 0;
const UE = require("ue"),
    CommonDefine_1 = require("../../../../../Core/Define/CommonDefine"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiTickViewBase_1 = require("../../../../Ui/Base/UiTickViewBase"),
    EditFormationDefine_1 = require("../../../EditFormation/EditFormationDefine"),
    FriendController_1 = require("../../../Friend/FriendController"),
    RewardExploreOnlineChallengePlayer_1 = require("../../../ItemReward/View/RewardExploreOnlineChallengePlayer"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    ABSOLUTE_RULE = "MultiMotor_Rank_1_AbsoluteRule_Tag",
    DESTROYER = "MultiMotor_Rank_1_Destroyer_Tag",
    AUTO_LEAVE_TIME = 300;
class MultiMotorSettlementView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.Ii0 = void 0, this.Ti0 = void 0, this.Ri0 = void 0, this.Li0 = void 0, this
            .dWs = void 0, this.$Fe = void 0, this.wwe = () => {
                ControllerHolder_1.ControllerHolder.OnlineController.LeaveWorldTeamRequest(ModelManager_1
                    .ModelManager.PlayerInfoModel.GetId() ?? 0)
            }, this.Pwe = () => {
                ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController
                    .SettleViewButtonSuccessOnMultiCallBack()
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
        this.Ii0 = new Map;
        const e = this.OpenParam;
        var t = [];
        for (const n of e) this.Ii0.set(n.W5n, n);
        var i = t => e.find(e => e.r3_ === t),
            r = i(1),
            s = i(2),
            i = i(3),
            o = (this.Ti0 = new MultiMotorSettlementPlayerChampionItem, r && (this.Ti0.PlayerId = r.W5n), t
                .push(this.Ti0.CreateThenShowByActorAsync(this.GetItem(0)
                    .GetOwner())), this.Ri0 = new MultiMotorSettlementPlayerItem, s && (this.Ri0.PlayerId = s
                    .W5n), t.push(this.Ri0.CreateThenShowByActorAsync(this.GetItem(1)
                    .GetOwner())), this.Li0 = new MultiMotorSettlementPlayerItem, i && (this.Li0.PlayerId = i
                    .W5n), t.push(this.Li0.CreateThenShowByActorAsync(this.GetItem(2)
                    .GetOwner())), this.GetItem(7));
        this.dWs = new RewardExploreOnlineChallengePlayer_1.RewardExploreOnlineChallengePlayer, t.push(this.dWs
                .CreateByResourceIdAsync("UiItem_ChallengeAgain", o)), await Promise.all(t), this.Ti0
            .RefreshItemByData(r), this.Ri0.RefreshItemByData(s), this.Li0.RefreshItemByData(i), this.dWs
            .SetUiActive(!1)
    }
    OnStart() {
        var e = ModelManager_1.ModelManager.CreatureModel.IsMyWorld() ? "Text_ContinueChallenge_Text" :
            "Text_SuggestContinueChallenge_Text";
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), e), this.e3e()
    }
    OnBeforeDestroy() {
        this.o3e()
    }
    e3e() {
        let e = AUTO_LEAVE_TIME;
        this.$Fe = TimerSystem_1.GameplayTimerSystem.Forever(() => {
            e <= 0 ? (this.o3e(), ControllerHolder_1.ControllerHolder.OnlineController
                    .LeaveWorldTeamRequest(ModelManager_1.ModelManager.PlayerInfoModel.GetId() ?? 0)) :
                LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4),
                    "Text_InstanceDungeonLeftTimeToAutoLeave_Text", e--)
        }, CommonDefine_1.MILLIONSECOND_PER_SECOND)
    }
    o3e() {
        TimerSystem_1.GameplayTimerSystem.Has(this.$Fe) && TimerSystem_1.GameplayTimerSystem.Remove(this.$Fe),
            this.$Fe = void 0
    }
}
exports.MultiMotorSettlementView = MultiMotorSettlementView;
class MultiMotorSettlementPlayerItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.PlayerId = 0, this.OnClickAddFriendBtn = () => {
            FriendController_1.FriendController.RequestFriendApplyAddSend(this.PlayerId, Protocol_1.Aki
                .Protocol.D6s.Proto_RecentlyTeam), this.RefreshIsFriend(!1, !1, !0)
        }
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
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem]
        ], this.BtnBindInfo = [
            [6, this.OnClickAddFriendBtn]
        ]
    }
    RefreshItemByData(e) {
        e && ModelManager_1.ModelManager.OnlineModel.GetCurrentTeamListById(e.W5n) ? (this
            .ShowHavePlayerState(), this.RefreshTag(e), this.RefreshRoleTexture(e.Z7n), this.RefreshTime(e.s3_,
                    e.dMs), this.RefreshPlayerInfo(e.W5n), this.RefreshChampionInfo(e)) : this
            .ShowNoPlayerState()
    }
    ShowNoPlayerState() {
        this.GetItem(10)
            ?.SetUIActive(!0), this.GetItem(9)
            ?.SetUIActive(!1)
    }
    ShowHavePlayerState() {
        this.GetItem(10)
            ?.SetUIActive(!1), this.GetItem(9)
            ?.SetUIActive(!0)
    }
    RefreshChampionInfo(e) {}
    RefreshTag(e) {
        this.GetText(1)
            .SetUIActive(!0), this.GetText(2)
            .SetUIActive(!0);
        var t, i = e.r3_;
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), `MultiMotor_Rank_${i}_Tag`), 1 === i && (e.QWp
                ?.XWp || e.QWp?.YWp) ? (t = e.QWp?.XWp ? ABSOLUTE_RULE : DESTROYER, LguiUtil_1.LguiUtil
                .SetLocalTextNew(this.GetText(2), t)) : e.dMs ? LguiUtil_1.LguiUtil.SetLocalTextNew(this
                .GetText(2), `MultiMotor_Rank_${i}_Finish_Tag`) : this.GetText(2)
            .SetUIActive(!1)
    }
    RefreshRoleTexture(e) {
        e = ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(e);
        e && this.SetTextureByPath(e.FormationRoleCard, this.GetTexture(0))
    }
    RefreshTime(e, t) {
        e <= 0 || !t ? (this.GetItem(8)
            .SetUIActive(!0), this.GetText(3)
            .SetUIActive(!1)) : (this.GetItem(8)
            .SetActive(!1), this.GetText(3)
            .SetUIActive(!0), t = TimeUtil_1.TimeUtil.GetRemainTimeDataFormat5(e * TimeUtil_1.TimeUtil
                .Millisecond), this.GetText(3)
            ?.SetText(t))
    }
    RefreshPlayerInfo(t) {
        var i = ModelManager_1.ModelManager.OnlineModel.GetCurrentTeamListById(t);
        if (i) {
            var r = ModelManager_1.ModelManager.PlayerInfoModel.GetId() === t;
            let e = void 0;
            e = r ? EditFormationDefine_1.SELF_ONLINE_INDEX : EditFormationDefine_1.OTHER_ONLINE_INDEX;
            var s = StringUtils_1.StringUtils.Format(e, i.PlayerNumber.toString()),
                s = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(s),
                s = (this.SetSpriteByPath(s, this.GetSprite(4), !1), this.GetText(5)
                    .SetText(i.PlayerName), ModelManager_1.ModelManager.FriendModel.IsMyFriend(t)),
                i = ModelManager_1.ModelManager.FriendModel.CurrentApplyFriendListHasPlayer(t);
            this.RefreshIsFriend(r, s, i)
        }
    }
    RefreshIsFriend(e, t, i) {
        e = e || t;
        this.GetItem(7)
            .SetUIActive(!e && i), this.GetButton(6)
            .RootUIComp.SetUIActive(!e && !i)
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
    RefreshTime(e, t) {
        e <= 0 || !t ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), "MultiMotorNotFinished") : (t =
            TimeUtil_1.TimeUtil.GetRemainTimeDataFormat5(e * TimeUtil_1.TimeUtil.Millisecond), this.GetText(3)
            .SetText(t))
    }
    RefreshRoleTexture(e) {
        e = ConfigManager_1.ConfigManager.MultiMotorConfig.GetMotorOnlineRoleSkinBySkinId(e);
        e && this.SetTextureByPath(e.RoleStand, this.GetTexture(0))
    }
    RefreshChampionInfo(e) {
        this.wi0(e.QWp.tjp)
    }
    wi0(e) {
        this.GetText(9)
            .SetText(e.toString())
    }
}
//# sourceMappingURL=MultiMotorSettlementView.js.map
