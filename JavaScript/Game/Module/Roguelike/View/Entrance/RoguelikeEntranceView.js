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
        super(...arguments), this.lqe = void 0, this.VAC = void 0, this.HAC = void 0, this.Brf = void 0, this.HLn = void 0, this.$qC = void 0, this.dKC = void 0, this.tlo = () => {
            ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.RevertEntranceFlowStep(), this.CloseMe()
        }, this.jAC = e => {
            var i = this.HLn.CurrentEntriesGroupIndex;
            this.HLn.CurrentEntriesGroupIndex += e ? 1 : -1, i !== this.HLn.CurrentEntriesGroupIndex && (this.VAC.Refresh(this.HLn), this.HAC.Refresh(this.HLn), this.HAC.ScrollToGroup(this.HLn.EntriesDataGroupList[this.HLn.CurrentEntriesGroupIndex].Id))
        }, this.s8c = (e, i) => {
            this.HLn.CurrentSelectEntryData !== i && e && (this.HLn.CurrentSelectEntryData && (this.HLn.CurrentSelectEntryData.SetEntryToggleState?.(!1, !1), this.HLn.CurrentSelectEntryData = void 0), this.HLn.SetCurrentSelectEntryData(i), this.HAC.RefreshSelectEntry(this.HLn, i, !0))
        }, this.$AC = e => {
            const s = this.HLn.FormationIdList[e];
            var i = new TeamRoleSelectView_1.TeamRoleSelectViewData(5, s, this.HLn.GetFormationRoleDataList(), i => {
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
            i.FormationRoleList = this.HLn.FormationIdList, i.IsNeedRevive = this.E4t, i.GetConfirmButtonTextCallBack = e => {
                if (e) return 0 === s ? "JoinText" : s === e ? "GoDownText" : "ChangeText"
            }, i.GetDetailButtonVisible = this.WAC, i.GetConfirmButtonEnableCallBack = this.v4t, i.CanJoinTeam = this.v4t, e !== RoguelikeDefine_1.ROGUELIKE_FORMATION_MAIN_INDEX && (i.GetCustomSkillShowData = this.HLn.GetSupportCustomSkillShowData), i.OverrideGridProxyCreate = () => new TeamRoleGridRoguelike_1.TeamRoleGridRoguelike, ControllerHolder_1.ControllerHolder.RoleController.OpenTeamRoleSelectView(i), this.HLn.ShowNewUnlockRole && (this.Brf.ShowNewUnlockRole(!1), this.HLn.CacheNewUnlockRoleId())
        }, this.E4t = e => {
            return !(ModelManager_1.ModelManager.RoleModel.GetRoleDataById(e)?.IsTrialRole() || !ModelManager_1.ModelManager.EditFormationModel.IsRoleDead(e))
        }, this.WAC = e => !1, this.v4t = e => {
            var i = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(e),
                t = i?.IsTrialRole();
            for (const r of this.HLn.FormationIdList) {
                var s = ModelManager_1.ModelManager.RoleModel?.GetRoleDataById(r);
                if (s && s.IsTrialRole() && s.GetRoleId() === e) return !1;
                if (i && t && i.GetRoleId() === r) return !1
            }
            return !0
        }, this.QAC = () => {
            var e, i = () => {
                ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.ContinueEntranceFlow()
            };
            0 === this.HLn.FormationIdList[RoguelikeDefine_1.ROGUELIKE_FORMATION_MAIN_INDEX] ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("RoguelikeInstEnterEmptyTips") : this.HLn.FormationIdList.some(e => 0 === e) ? ((e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(478)).FunctionMap.set(2, i), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)) : i()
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
        ModelManager_1.ModelManager.RoguelikeModel.ClearEntranceViewModel(), this.HLn = ModelManager_1.ModelManager.RoguelikeModel.GetEntranceViewModel();
        var e = this.OpenParam,
            e = (await this.HLn.InitAsync(e), this.HLn.OnClickEntry = this.s8c, this.$qC = this.HLn.GetNewUnlockEntriesGroupId(), []);
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe.SetCloseCallBack(this.tlo), e.push(this.XAC()), e.push(this.YAC()), e.push(this.zAC()), this.dKC = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetItem(4)), this.GetItem(4).SetUIActive(!1), await Promise.all(e)
    }
    OnStart() {
        this.Brf.ShowNewUnlockRole(this.HLn.ShowNewUnlockRole), this.HLn.HasMultiAvailableEntriesGroup() ? EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent, "RoguelikeEntranceCanSetMultiplier") : EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent, "RoguelikeEntranceLockSetMultiplier")
    }
    OnBeforeShow() {
        var e = this.HLn.CurrentSelectEntryData?.GroupId;
        e && this.HAC.ScrollToGroup(e)
    }
    OnAfterShow() {
        void 0 !== this.$qC && (this.ShowNewUnlockEntriesGroupId(this.$qC), this.$qC = void 0)
    }
    OnBeforeDestroy() {
        this.dKC = void 0, ModelManager_1.ModelManager.RoguelikeModel.ClearEntranceViewModel()
    }
    async YAC() {
        this.HAC = new RoguelikePopularEntriesPanel_1.RoguelikePopularEntriesPanel, await this.HAC.CreateThenShowByActorAsync(this.GetItem(1).GetOwner()), this.HAC.Refresh(this.HLn), this.HLn.CurrentSelectEntryData?.SetEntryToggleState?.(!0, !1)
    }
    async XAC() {
        this.VAC = new RoguelikePopularEntriesDescPanel_1.RoguelikePopularEntriesDescPanel, this.VAC.OnMultiplierChange = this.jAC, await this.VAC.CreateThenShowByActorAsync(this.GetItem(2).GetOwner()), await this.VAC.Init(this.HLn)
    }
    async ShowNewUnlockEntriesGroupId(e) {
        var i = this.HLn.EntriesDataGroupMap.get(e[0]).GetConfig(),
            i = (this.GetText(5).SetText((i.Rate / 100).toString() + "%"), this.GetText(5).SetColor(UE.Color.FromHex(i.RateColor)), this.HLn.EntriesDataGroupMap.get(e[1]).GetConfig());
        this.GetText(6).SetText((i.Rate / 100).toString() + "%"), this.GetText(6).SetColor(UE.Color.FromHex(i.RateColor)), this.GetItem(4)?.SetUIActive(!0), await this.dKC?.PlaySequenceAsync("Start", new CustomPromise_1.CustomPromise), await this.dKC?.PlaySequenceAsync("Close", new CustomPromise_1.CustomPromise), this.GetItem(4)?.SetUIActive(!1)
    }
    async zAC() {
        this.Brf = new RoguelikeRoleSelectPanel_1.RoguelikeRoleSelectPanel, this.Brf.ClickRoleItemFunc = this.$AC, this.Brf.ClickEntranceFunc = this.QAC, await this.Brf.CreateThenShowByActorAsync(this.GetItem(3).GetOwner()), this.Brf.Refresh(this.HLn)
    }
}
exports.RoguelikeEntranceView = RoguelikeEntranceView;
//# sourceMappingURL=RoguelikeEntranceView.js.map