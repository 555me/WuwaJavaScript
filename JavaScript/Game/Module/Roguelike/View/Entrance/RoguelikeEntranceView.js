"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoguelikeEntranceView = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine"),
    TeamRoleSelectView_1 = require("../../../RoleSelect/TeamRoleSelectView"),
    RoguelikeDefine_1 = require("../../Define/RoguelikeDefine"),
    RoguelikePopularEntriesDescPanel_1 = require("./RoguelikePopularEntriesDescPanel"),
    RoguelikePopularEntriesPanel_1 = require("./RoguelikePopularEntriesPanel"),
    RoguelikeRoleSelectPanel_1 = require("./RoguelikeRoleSelectPanel"),
    TeamRoleGridRoguelike_1 = require("./TeamRoleGridRoguelike");
class RoguelikeEntranceView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.WBC = void 0, this.KBC = void 0, this.Brf = void 0, this
            .HLn = void 0, this.l4C = void 0, this.RZC = void 0, this.tlo = () => {
                ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.RevertEntranceFlowStep(),
                    this.CloseMe()
            }, this.QBC = e => {
                var i = this.HLn.CurrentEntriesGroupIndex;
                this.HLn.CurrentEntriesGroupIndex += e ? 1 : -1, i !== this.HLn.CurrentEntriesGroupIndex && (
                    this.WBC.Refresh(this.HLn), this.KBC.Refresh(this.HLn), this.KBC.ScrollToGroup(this.HLn
                        .EntriesDataGroupList[this.HLn.CurrentEntriesGroupIndex].Id))
            }, this.s8c = (e, i) => {
                this.HLn.CurrentSelectEntryData !== i && e && (this.HLn.CurrentSelectEntryData && (this.HLn
                        .CurrentSelectEntryData.SetEntryToggleState?.(!1, !1), this.HLn
                        .CurrentSelectEntryData = void 0), this.HLn.SetCurrentSelectEntryData(i), this.KBC
                    .RefreshSelectEntry(this.HLn, i, !0))
            }, this.XBC = e => {
                const s = this.HLn.FormationIdList[e];
                var i = new TeamRoleSelectView_1.TeamRoleSelectViewData(5, s, this.HLn
                .GetFormationRoleDataList(), i => {
                    if (s === i) this.HLn.FormationIdList[e] = 0;
                    else {
                        var t = s;
                        for (let e = 0; e < this.HLn.FormationIdList.length; e++)
                            if (this.HLn.FormationIdList[e] === i) {
                                this.HLn.FormationIdList[e] = t;
                                break
                            } this.HLn.FormationIdList[e] = i
                    }
                    this.HLn.CacheRoleSelect(), this.Brf.Refresh(this.HLn)
                }, void 0, e + 1);
                i.FormationRoleList = this.HLn.FormationIdList, i.IsNeedRevive = this.E4t, i
                    .GetConfirmButtonTextCallBack = e => {
                        if (e) return 0 === s ? "JoinText" : s === e ? "GoDownText" : "ChangeText"
                    }, i.GetDetailButtonVisible = this.YBC, i.GetConfirmButtonEnableCallBack = this.v4t, i
                    .CanJoinTeam = this.v4t, e !== RoguelikeDefine_1.ROGUELIKE_FORMATION_MAIN_INDEX && (i
                        .GetCustomSkillShowData = this.HLn.GetSupportCustomSkillShowData), i
                    .OverrideGridProxyCreate = () => new TeamRoleGridRoguelike_1.TeamRoleGridRoguelike,
                    ControllerHolder_1.ControllerHolder.RoleController.OpenTeamRoleSelectView(i), this.HLn
                    .ShowNewUnlockRole && (this.Brf.ShowNewUnlockRole(!1), this.HLn.CacheNewUnlockRoleId())
            }, this.E4t = e => {
                return !(ModelManager_1.ModelManager.RoleModel.GetRoleDataById(e)
                    ?.IsTrialRole() || !ModelManager_1.ModelManager.EditFormationModel.IsRoleDead(e))
            }, this.YBC = e => !1, this.v4t = e => {
                var i = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(e),
                    t = i?.IsTrialRole();
                for (const r of this.HLn.FormationIdList) {
                    var s = ModelManager_1.ModelManager.RoleModel?.GetRoleDataById(r);
                    if (s && s.IsTrialRole() && s.GetRoleId() === e) return !1;
                    if (i && t && i.GetRoleId() === r) return !1
                }
                return !0
            }, this.JBC = () => {
                var e, i = () => {
                    ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController
                        .ContinueEntranceFlow()
                };
                0 === this.HLn.FormationIdList[RoguelikeDefine_1.ROGUELIKE_FORMATION_MAIN_INDEX] ?
                    ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                        "RoguelikeInstEnterEmptyTips") : this.HLn.FormationIdList.some(e => 0 === e) ? ((e =
                            new ConfirmBoxDefine_1.ConfirmBoxDataNew(478))
                        .FunctionMap.set(2, i), ControllerHolder_1.ControllerHolder.ConfirmBoxController
                        .ShowConfirmBoxNew(e)) : i()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIText],
            [6, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        ModelManager_1.ModelManager.RoguelikeModel.ClearEntranceViewModel(), this.HLn = ModelManager_1
            .ModelManager.RoguelikeModel.GetEntranceViewModel();
        var e = this.OpenParam,
            e = (await this.HLn.InitAsync(e), this.HLn.OnClickEntry = this.s8c, this.l4C = this.HLn
                .GetNewUnlockEntriesGroupId(), []);
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe.SetCloseCallBack(this
            .tlo), e.push(this.ZBC()), e.push(this.e2C()), e.push(this.t2C()), this.RZC =
            new LevelSequencePlayer_1.LevelSequencePlayer(this.GetItem(4)), this.GetItem(4)
            .SetUIActive(!1), await Promise.all(e)
    }
    OnStart() {
        this.Brf.ShowNewUnlockRole(this.HLn.ShowNewUnlockRole), this.HLn.HasMultiAvailableEntriesGroup() ?
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent,
                "RoguelikeEntranceCanSetMultiplier") : EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .OnGuideTriggerEvent, "RoguelikeEntranceLockSetMultiplier")
    }
    OnBeforeShow() {
        var e = this.HLn.CurrentSelectEntryData?.GroupId;
        e && this.KBC.ScrollToGroup(e)
    }
    OnAfterShow() {
        void 0 !== this.l4C && (this.ShowNewUnlockEntriesGroupId(this.l4C), this.l4C = void 0)
    }
    OnBeforeDestroy() {
        this.RZC = void 0, ModelManager_1.ModelManager.RoguelikeModel.ClearEntranceViewModel()
    }
    async e2C() {
        this.KBC = new RoguelikePopularEntriesPanel_1.RoguelikePopularEntriesPanel, await this.KBC
            .CreateThenShowByActorAsync(this.GetItem(1)
                .GetOwner()), this.KBC.Refresh(this.HLn), this.HLn.CurrentSelectEntryData?.SetEntryToggleState?.
            (!0, !1)
    }
    async ZBC() {
        this.WBC = new RoguelikePopularEntriesDescPanel_1.RoguelikePopularEntriesDescPanel, this.WBC
            .OnMultiplierChange = this.QBC, await this.WBC.CreateThenShowByActorAsync(this.GetItem(2)
                .GetOwner()), await this.WBC.Init(this.HLn)
    }
    async ShowNewUnlockEntriesGroupId(e) {
        var i = this.HLn.EntriesDataGroupMap.get(e[0])
            .GetConfig(),
            i = (this.GetText(5)
                .SetText((i.Rate / 100)
                    .toString() + "%"), this.GetText(5)
                .SetColor(UE.Color.FromHex(i.RateColor)), this.HLn.EntriesDataGroupMap.get(e[1])
                .GetConfig());
        this.GetText(6)
            .SetText((i.Rate / 100)
                .toString() + "%"), this.GetText(6)
            .SetColor(UE.Color.FromHex(i.RateColor)), this.GetItem(4)
            ?.SetUIActive(!0), await this.RZC?.PlaySequenceAsync("Start", new CustomPromise_1.CustomPromise),
            await this.RZC?.PlaySequenceAsync("Close", new CustomPromise_1.CustomPromise), this.GetItem(4)
            ?.SetUIActive(!1)
    }
    async t2C() {
        this.Brf = new RoguelikeRoleSelectPanel_1.RoguelikeRoleSelectPanel, this.Brf.ClickRoleItemFunc = this
            .XBC, this.Brf.ClickEntranceFunc = this.JBC, await this.Brf.CreateThenShowByActorAsync(this.GetItem(
                    3)
                .GetOwner()), this.Brf.Refresh(this.HLn)
    }
}
exports.RoguelikeEntranceView = RoguelikeEntranceView;
//# sourceMappingURL=RoguelikeEntranceView.js.map
