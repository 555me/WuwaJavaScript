"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TeamRoleSelectView = exports.TeamRoleSelectViewData = void 0;
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    StringUtils_1 = require("../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiViewBase_1 = require("../../Ui/Base/UiViewBase"),
    UiPopViewData_1 = require("../../Ui/Define/UiPopViewData"),
    UiManager_1 = require("../../Ui/UiManager"),
    ActivityFunctionalTypeA_1 = require(
        "../Activity/ActivityContent/UniversalComponents/Functional/ActivityFunctionalTypeA"),
    FilterSortEntrance_1 = require("../Common/FilterSort/FilterSortEntrance"),
    LevelSequencePlayer_1 = require("../Common/LevelSequencePlayer"),
    TeamPlayerSelectionComponent_1 = require("../Common/TeamPlayerSelectionComponent"),
    EditFormationDefine_1 = require("../EditFormation/EditFormationDefine"),
    HonamiStoryUtil_1 = require("../HonamiStory/HonamiStoryUtil"),
    HonamiStoryRoleInfoPanel_1 = require("../HonamiStory/View/Items/HonamiStoryRoleInfoPanel"),
    RoleController_1 = require("../RoleUi/RoleController"),
    RoleDefine_1 = require("../RoleUi/RoleDefine"),
    RoleTagMediumIconItem_1 = require("../RoleUi/RoleTag/RoleTagMediumIconItem"),
    RoleUtils_1 = require("../RoleUi/RoleUtils"),
    RoleTrialLabelItem_1 = require("../RoleUi/View/RoleTrialLabelItem"),
    SceneTeamDefine_1 = require("../SceneTeam/SceneTeamDefine"),
    ScrollingTipsController_1 = require("../ScrollingTips/ScrollingTipsController"),
    GenericLayout_1 = require("../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../Util/LguiUtil"),
    LoopScrollView_1 = require("../Util/ScrollView/LoopScrollView"),
    TeamRoleGrid_1 = require("./TeamRoleGrid"),
    TeamRoleSelectSkillBranchItem_1 = require("./TeamRoleSelectSkillBranchItem"),
    TeamRoleSkillItem_1 = require("./TeamRoleSkillItem");
class TeamRoleSelectViewData extends UiPopViewData_1.UiPopViewData {
    constructor(i, t, e, s, h, o, r) {
        super(), this.UseWay = void 0, this.CurrentRoleId = 0, this.RoleList = void 0, this
            .EditBattleRoleSlotDataList = void 0, this.Position = 0, this.ForFunction = 0, this
            .FormationRoleList = void 0, this.CanUseSpecialTrialRole = !1, this.ConfirmCallBack = void 0, this
            .OnHideFinishCallBack = void 0, this.BackCallBack = void 0, this.GetConfirmButtonTextCallBack =
            void 0, this.GetConfirmButtonEnableCallBack = void 0, this.IsNeedRevive = void 0, this
            .CanConfirmFunc = void 0, this.CanJoinTeam = void 0, this.OnRoleSelect = void 0, this
            .GetCustomSkillShowData = void 0, this.DetailCallback = void 0, this.ShowLockPanel = void 0, this
            .GetLockTextCallBack = void 0, this.GetDetailButtonVisible = void 0, this.OverrideGridProxyCreate =
            void 0, this.UseWay = i, this.CurrentRoleId = t, this.RoleList = e, this.BackCallBack = h, this
            .ConfirmCallBack = s, this.Position = o, this.ForFunction = r ?? 0
    }
    SetHideFinishCallBack(i) {
        this.OnHideFinishCallBack = i
    }
    SetGetConfirmButtonTextFunction(i) {
        this.GetConfirmButtonTextCallBack = i
    }
    SetGetConfirmButtonEnableFunction(i) {
        this.GetConfirmButtonEnableCallBack = i
    }
    SetOtherTeamSlotData(i) {
        this.EditBattleRoleSlotDataList = i
    }
    SetConfirmCheckFunction(i) {
        this.CanConfirmFunc = i
    }
}
exports.TeamRoleSelectViewData = TeamRoleSelectViewData;
class TeamRoleSelectView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Pe = void 0, this.adi = void 0, this.CurSelectRole = void 0, this.Flo =
            void 0, this.Vlo = void 0, this.jlo = void 0, this.Wlo = void 0, this.Klo = void 0, this.Qlo =
            void 0, this.Xlo = void 0, this.SPe = void 0, this.Dcl = 0, this.IsNeedRefreshTeamList = !1, this
            .szd = void 0, this.wVl = void 0, this.UOf = void 0, this.oBC = void 0, this.Hlo = (i, t, e) => {
                this.Vlo = i;
                i = 0 < this.Vlo.length;
                if (this.GetItem(8)
                    .SetUIActive(!i), this.GetLoopScrollViewComponent(1)
                    .RootUIComp.SetUIActive(i), this.GetItem(24)
                    .SetUIActive(i), this.GetItem(10)
                    .SetUIActive(i), i) {
                    i = this.CurSelectRole?.GetDataId();
                    if (i && ModelManager_1.ModelManager.RoleSelectModel.SelectedRoleSet.delete(i), this.Flo
                        .DeselectCurrentGridProxy(), this.Flo.RefreshByData(this.Vlo), this.CurSelectRole)
                        if (1 !== e || t) {
                            let i = !1;
                            for (const s of this.Vlo)
                                if (s.GetDataId() === this.CurSelectRole?.GetDataId()) {
                                    i = !0;
                                    break
                                } i || (this.CurSelectRole = this.Vlo[0])
                        } else this.CurSelectRole = this.Vlo[0];
                    else
                        for (const h of this.Vlo)
                            if (this.CurSelectRole = h, this.Pe?.CanJoinTeam?.(h.GetDataId())) break;
                    this.zlo()
                } else this.GetButton(3)
                    .RootUIComp.SetUIActive(!1), this.GetButton(9)
                    .RootUIComp.SetUIActive(!1)
            }, this.cHe = () => {
                let i = void 0;
                return (i = void 0 !== this.Pe?.OverrideGridProxyCreate ? this.Pe.OverrideGridProxyCreate() :
                        new TeamRoleGrid_1.TeamRoleGrid)
                    .IsHighlightIndex = this.IsHighlightIndex, i.IsShowGray = this.IsShowGray, i
                    .BindOnExtendToggleStateChanged(this.ToggleFunction), i.BindOnCanExecuteChange(this
                        .CanExecuteChangeFunction), i
            }, this.IsHighlightIndex = i => i === this.Pe?.Position, this.IsShowGray = i => !this.Pe
            ?.CanUseSpecialTrialRole && RoleUtils_1.RoleUtils.IsSpecialTrialRole(i), this.ToggleFunction =
            i => {
                var t;
                1 === i.State && ((t = this.CurSelectRole?.GetDataId()) && ModelManager_1.ModelManager
                    .RoleSelectModel.SelectedRoleSet.delete(t), t = i.Data, this.CurSelectRole = t, this
                    .Zlo(), i = this.Vlo.indexOf(t), this.Flo.SelectGridProxy(i), t = this.CurSelectRole
                    .GetDataId(), ModelManager_1.ModelManager.RoleSelectModel.SelectedRoleSet.add(t), this
                    .e1o(t), this.F8t(t), this.U5t(t), this.Pe?.OnRoleSelect?.(t))
            }, this.CanExecuteChangeFunction = (i, t, e) => {
                if (!this.Pe?.CanUseSpecialTrialRole) {
                    var s = i.GetDataId();
                    if (RoleUtils_1.RoleUtils.IsSpecialTrialRole(s))
                        if ((this.Pe?.FormationRoleList ?? [])
                            .indexOf(s) < 0) return ScrollingTipsController_1.ScrollingTipsController
                            .ShowTipsByTextId("PrefabTextItem_1024721374_Text"), !1
                }
                return 1 !== e || this.CurSelectRole !== i
            }, this.tBC = i => {
                i = ModelManager_1.ModelManager.RoleModel.GetRoleBranchIdByIndex(this.CurSelectRole.GetDataId(),
                    i);
                ModelManager_1.ModelManager.RoleModel.IsInGamePlayRoleEdit ? ControllerHolder_1.ControllerHolder
                    .RoleController.ModifyRoleSkillBranchInCurrentGamePlay(this.CurSelectRole.GetDataId(), i) :
                    ControllerHolder_1.ControllerHolder.RoleController.RequestRoleSkillBranchModify(this
                        .CurSelectRole.GetDataId(), i)
            }, this.f9f = t => {
                var i = this.Vlo.findIndex(i => i.GetDataId() === t);
                i < 0 || this.Flo.RefreshGridProxy(i)
            }, this.t1o = () => {
                var i = new TeamRoleSkillItem_1.TeamRoleSkillItem;
                return i.BindOnSkillStateChange(this.i1o), i
            }, this.i1o = (i, t) => {
                1 === i && this.Wlo && (i = this.Wlo.indexOf(t), this.jlo.SelectGridProxy(i), this.Jlo(t))
            }, this.o1o = () => {
                this.CurSelectRole && (this.Zlo(), this.e1o(this.CurSelectRole.GetDataId()))
            }, this.Ylo = () => {
                this.IsNeedRefreshTeamList = !0
            }, this.GT1 = () => {
                var i = ModelManager_1.ModelManager.RoleSelectModel;
                let t = !1;
                for (const o of this.Vlo) {
                    var e, s = this.CurSelectRole === o,
                        h = ModelManager_1.ModelManager.RoleModel?.GetRoleDataById(o.GetDataId());
                    h && h !== o && (t = !0, -1 < (e = this.Pe.RoleList.findIndex(i => i === o)) && (this.Pe
                            .RoleList[e] = h), 0 < (e = i.GetRoleIndex(o.GetDataId())) && i.RoleIndexMap
                        .set(e, h), s) && (this.CurSelectRole = h)
                }
                t && (this.Vlo = this.Pe.RoleList, this.Vlo.sort((i, t) => t.GetRoleConfig()
                    .Priority - i.GetRoleConfig()
                    .Priority), this.adi?.UpdateData(this.Pe.UseWay, this.Vlo))
            }, this.C4t = i => {
                var t;
                this.Pe?.EditBattleRoleSlotDataList && ((t = ModelManager_1.ModelManager.EditBattleTeamModel
                        .GetRoleSlotData(this.Pe.Position)) && t.GetRoleData?.PlayerId === ModelManager_1
                    .ModelManager.PlayerInfoModel.GetId() || (this.Pe?.BackCallBack?.(), UiManager_1
                        .UiManager.CloseView(this.Info.Name)), this.Pe?.SetOtherTeamSlotData(ModelManager_1
                        .ModelManager.EditBattleTeamModel.GetAllRoleSlotData), this.RefreshTeamItem(this.Pe
                        ?.EditBattleRoleSlotDataList))
            }, this.qAt = () => {
                var i = this.CurSelectRole?.GetDataId(),
                    t = this.Pe?.CanConfirmFunc;
                t && !t(i) || (this.Pe?.ConfirmCallBack?.(i), UiManager_1.UiManager.CloseView(this.Info.Name))
            }, this.W7t = () => {
                this.Pe?.BackCallBack?.(), UiManager_1.UiManager.CloseView(this.Info.Name)
            }, this.$lo = () => {
                var i, t;
                this.Pe?.DetailCallback ? this.Pe.DetailCallback(this.CurSelectRole.GetDataId()) : (t = (i =
                        this.CurSelectRole.GetDataId()) >= RoleDefine_1.ROBOT_DATA_MIN_ID ? [i] : [],
                    RoleController_1.RoleController.OpenRoleMainView(0, i, t), EventSystem_1.EventSystem
                    .Add(EventDefine_1.EEventName.OnRoleChangeEnd, this.Ylo), EventSystem_1.EventSystem.Add(
                        EventDefine_1.EEventName.CloseView, this.$Ge), ModelManager_1.ModelManager.RoleModel
                    .StartRecordRoleSkillBranchChangeRequest())
            }, this.$Ge = i => {
                if ("RoleRootView" === i) {
                    EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRoleChangeEnd, this.Ylo),
                        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView, this.$Ge);
                    i = ModelManager_1.ModelManager.RoleModel.StopRecordRoleSkillBranchChangeRequest();
                    if (0 < i.length) {
                        this.C9f();
                        for (const t of i) this.f9f(t)
                    }
                }
            }, this.Acl = i => {
                1 === this.Dcl ? ModelManager_1.ModelManager.RoleModel.IsShowMultiSkillDesc = i : ModelManager_1
                    .ModelManager.RoleModel.IsShowSkillResume = i;
                i = this.jlo.GetSelectedGridIndex();
                !this.Wlo || i < 0 || this.Wlo.length < i || this.Jlo(this.Wlo[i])
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIInteractionGroup],
            [3, UE.UIButtonComponent],
            [4, UE.UIButtonComponent],
            [1, UE.UILoopScrollViewComponent],
            [2, UE.UIText],
            [19, UE.UIItem],
            [20, UE.UIItem],
            [21, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIText],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIButtonComponent],
            [10, UE.UIItem],
            [11, UE.UIText],
            [12, UE.UIText],
            [13, UE.UIHorizontalLayout],
            [14, UE.UIItem],
            [15, UE.UIText],
            [16, UE.UIMultiTemplateLayout],
            [17, UE.UIItem],
            [18, UE.UIText],
            [22, UE.UIExtendToggle],
            [23, UE.UIItem],
            [24, UE.UIItem],
            [25, UE.UIText],
            [26, UE.UIItem],
            [27, UE.UIItem],
            [28, UE.UIItem],
            [29, UE.UIItem],
            [30, UE.UIItem],
            [31, UE.UIItem],
            [32, UE.UIItem]
        ], this.BtnBindInfo = [
            [3, this.qAt],
            [4, this.W7t],
            [9, this.$lo],
            [22, this.Acl]
        ]
    }
    async OnBeforeStartAsync() {
        this.Pe = this.OpenParam;
        var i = [];
        for (const e of this.Pe.RoleList) e.GetDataId() > RoleDefine_1.ROBOT_DATA_MIN_ID && i.push(e
        .GetDataId());
        0 < i.length && await RoleController_1.RoleController.RobotRolePropRequest(i);
        var t = 1 === this.Pe.ForFunction,
            t = (t && await this.d1m(), this.wVl = new ActivityFunctionalTypeA_1.FunctionalPanelConditionLock,
                await this.wVl.CreateThenShowByActorAsync(this.GetItem(29)
                    .GetOwner()), this.GetItem(26)
                .SetUIActive(t), this.GetItem(27)
                .SetUIActive(!t), this.GetItem(28)
                .SetUIActive(t), []);
        t.push(this.xOf()), this.oBC = new TeamRoleSelectSkillBranchItem_1.TeamRoleSelectSkillBranchItem, this
            .oBC.SwitchBranchHandler = this.tBC, t.push(this.oBC.CreateThenShowByActorAsync(this.GetItem(32)
                .GetOwner())), await Promise.all(t)
    }
    OnStart() {
        this.Flo = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(1), this.GetItem(7)
            .GetOwner(), this.cHe);
        var i = this.GetItem(20),
            i = (this.Qlo = new TeamPlayerSelectionComponent_1.TeamPlayerSelectionComponent(i), this.GetItem(
                21)),
            t = (this.Xlo = new TeamPlayerSelectionComponent_1.TeamPlayerSelectionComponent(i), this.xcl(), this
                .jlo = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(13), this.t1o), this.Klo =
                new GenericLayout_1.GenericLayout(this.GetMultiTemplateLayout(16), () =>
                    new RoleTagMediumIconItem_1.RoleTagMediumIconItem), this.SPe = new LevelSequencePlayer_1
                .LevelSequencePlayer(this.RootItem), this.Vlo = this.Pe?.RoleList, this.Pe?.CurrentRoleId),
            e = this.Pe?.FormationRoleList,
            s = (ModelManager_1.ModelManager.RoleSelectModel.ClearData(), ModelManager_1.ModelManager
                .RoleSelectModel.RoleIndexMap);
        if (e)
            for (let i = 1; i <= EditFormationDefine_1.EDITE_FORAMTION_MAX_NUM && !(i > e.length); i++) {
                var h = e[i - 1];
                for (const o of this.Vlo)
                    if (o.GetDataId() === h) {
                        s.set(i, o);
                        break
                    }
            }
        i = this.GetItem(5);
        this.adi = new FilterSortEntrance_1.FilterSortEntrance(i, this.Hlo);
        for (const r of this.Vlo)
            if (r.GetDataId() === t) {
                this.CurSelectRole = r;
                break
            } this.RefreshTeamItem(this.Pe?.EditBattleRoleSlotDataList), this.Vlo.sort((i, t) => t
            .GetRoleConfig()
            .Priority - i.GetRoleConfig()
            .Priority), this.adi?.UpdateData(this.Pe.UseWay, this.Vlo)
    }
    OnBeforeShow() {
        this.IsNeedRefreshTeamList && (this.GT1(), this.IsNeedRefreshTeamList = !1)
    }
    xcl() {
        var i;
        this.Dcl = ModelManager_1.ModelManager.RoleModel.GetRoleSkillDescType(), 1 === this.Dcl ? (i =
            ModelManager_1.ModelManager.RoleModel.IsShowMultiSkillDesc ? 1 : 0, this.GetExtendToggle(22)
            .SetToggleState(i), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(25),
                "MultiplayerSkillDescription_text")) : (i = ModelManager_1.ModelManager.RoleModel
            .IsShowSkillResume ? 1 : 0, this.GetExtendToggle(22)
            .SetToggleState(i), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(25),
                "SkillBriefDescription_text"))
    }
    async d1m() {
        this.szd = new HonamiStoryRoleInfoPanel_1.HonamiStoryRoleInfoPanel, await this.szd
            .CreateThenShowByResourceIdAsync("PnlHonamiStorySVInfo", this.GetItem(28)), await LguiUtil_1
            .LguiUtil.LoadPrefabByResourceIdAsync("UiItem_HonamiStoryBg1", this.GetItem(26))
    }
    OnBeforeDestroy() {
        this.Pe?.OnHideFinishCallBack?.(), this.adi?.Destroy(), this.Pe = void 0, this.CurSelectRole = void 0,
            this.adi?.Destroy(), this.adi = void 0, this.Flo?.ClearGridProxies(), this.Flo = void 0, this.Vlo
            ?.splice(0, this.Vlo.length), this.Vlo = void 0, this.Qlo?.Destroy(), this.Qlo = void 0, this.Xlo
            ?.Destroy(), this.Xlo = void 0, this.jlo?.ClearChildren(), this.jlo = void 0, this.Wlo?.splice(0,
                this.Wlo.length), this.Wlo = void 0, this.Klo?.ClearChildren(), this.Klo = void 0
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRefreshEditBattleRoleSlotData, this.C4t),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoleRefreshAttribute, this.o1o),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRevive, this.o1o), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnRoleSkillBranchChanged, this.f9f), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnRoleSkillBranchInGamePlayChanged, this.f9f);
        var i = CommonParamById_1.configCommonParamById.GetFloatConfig("TermExplanationViewOffsetOnTeamView") ??
            0;
        ControllerHolder_1.ControllerHolder.TermExplanationController.RegisterTextHyperlink(this.GetText(18), 1,
            6, 1, void 0, void 0, [i, 0])
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRefreshEditBattleRoleSlotData, this.C4t),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoleRefreshAttribute, this.o1o),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRevive, this.o1o), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnRoleSkillBranchChanged, this.f9f), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnRoleSkillBranchInGamePlayChanged, this.f9f),
            ControllerHolder_1.ControllerHolder.TermExplanationController.UnRegisterTextHyperlink(this.GetText(
                18))
    }
    zlo() {
        this.Zlo();
        var i = this.Vlo.indexOf(this.CurSelectRole),
            i = (this.Flo.SelectGridProxy(i), this.CurSelectRole.GetDataId());
        ModelManager_1.ModelManager.RoleSelectModel.SelectedRoleSet.add(i), this.e1o(i), this.F8t(i), this.U5t(
            i)
    }
    RefreshTeamItem(t) {
        if (t) {
            this.Qlo.SetActive(!0), this.Xlo.SetActive(!0), this.Qlo.IsSet = !1, this.Xlo.IsSet = !1;
            for (let i = 1; i <= SceneTeamDefine_1.SCENE_TEAM_MAX_NUM; i++) {
                var e = t[i - 1];
                !e?.HasRole || e.GetRoleData.IsSelf || (this.Qlo.IsSet ? this.Xlo.IsSet || (this.Xlo.SetRoleId(e
                        .GetRoleData.ConfigId), this.Xlo.SetTeamNumber(e.GetRoleData.OnlineIndex), this
                    .Xlo.RefreshItem()) : (this.Qlo.SetRoleId(e.GetRoleData.ConfigId), this.Qlo
                    .SetTeamNumber(e.GetRoleData.OnlineIndex), this.Qlo.RefreshItem()))
            }
            this.Qlo.SetActive(this.Qlo.IsSet), this.Xlo.SetActive(this.Xlo.IsSet)
        } else this.Qlo.SetActive(!1), this.Xlo.SetActive(!1)
    }
    e1o(i) {
        var i = this.Pe?.GetConfirmButtonTextCallBack?.(i);
        i && (i = ConfigManager_1.ConfigManager.TextConfig.GetTextContentIdById(i), this.GetText(2)
            .ShowTextNew(i))
    }
    N2m() {
        var i, t;
        1 === this.Pe?.ForFunction ? (i = HonamiStoryUtil_1.HonamiStoryUtil.CheckInHonamiStoryDungeon(), t =
                ModelManager_1.ModelManager.FunctionModel.IsOpen(10111), this.GetButton(3)
                .RootUIComp.SetUIActive(!i && t)) : this.GetButton(3)
            .RootUIComp.SetUIActive(!0)
    }
    gFm() {
        let i = !1;
        var t, e;
        (i = !(!ModelManager_1.ModelManager.RecallQuestModel.IsInRecallInstance() && 1 !== this.Pe
            ?.ForFunction) || i) ? this.GetButton(9)
            .RootUIComp.SetUIActive(!1): (t = this.CurSelectRole?.GetDataId(), (e = this.Pe
                    ?.GetDetailButtonVisible) ? this.GetButton(9)
                .RootUIComp.SetUIActive(e(t)) : this.GetButton(9)
                .RootUIComp.SetUIActive(!0))
    }
    Kdf() {
        var i = this.Pe?.ShowLockPanel?.(this.CurSelectRole.GetDataId()) ?? !1;
        this.wVl.SetActive(i), i && (i = this.Pe?.GetLockTextCallBack?.(this.CurSelectRole.GetDataId()) ?? "",
            this.wVl.SetTextByTextId(i))
    }
    C9f() {
        var i = this.CurSelectRole.GetDataId();
        if (ModelManager_1.ModelManager.RoleModel.IsRoleHasBranch(i)) {
            if (UiManager_1.UiManager.IsViewOpen("EditBattleTeamView") || UiManager_1.UiManager.IsViewHide(
                    "EditBattleTeamView")) {
                var t = ModelManager_1.ModelManager.EditBattleTeamModel.GetCurrentDungeonConfig?.InstSubType;
                if (void 0 !== t && ModelManager_1.ModelManager.RoleModel.IsInHideSkillBranchInstSubTypeList(t))
                    return this.oBC?.SetUiActive(!1), void this.GetItem(31)
                        .SetUIActive(!1)
            }
            this.oBC?.SetUiActive(!0), this.GetItem(31)
                .SetUIActive(!0), this.oBC?.SetActiveBranchIndex(ModelManager_1.ModelManager.RoleModel
                    .GetRoleSkillBranchIndexInCurrentGamePlay(i)), this.oBC?.RefreshIcon(i => {
                    var t = this.CurSelectRole.GetDataId(),
                        t = ModelManager_1.ModelManager.RoleModel.GetRoleBranchIdByIndex(t, i),
                        i = ConfigManager_1.ConfigManager.RoleConfig.GetSkillBranchConfigById(t);
                    return i ? i.Icon : ""
                })
        } else this.oBC?.SetUiActive(!1), this.GetItem(31)
            .SetUIActive(!1)
    }
    F8t(i) {
        this.Pe?.GetConfirmButtonEnableCallBack && (i = this.Pe.GetConfirmButtonEnableCallBack(i), this
            .GetInteractionGroup(0)
            ?.SetInteractable(i))
    }
    U5t(i) {
        "Switch" === this.SPe?.GetCurrentSequence() ? this.SPe.ReplaySequenceByKey("Switch") : this.SPe
            ?.PlayLevelSequenceByName("Switch");
        var e = ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinDataByRoleId(i),
            e = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(11), e.GetName()), ConfigManager_1
                .ConfigManager.RoleConfig.GetRoleConfig(i));
        if (e) {
            1 === this.Pe?.ForFunction && this.szd?.SetData(e.Id), this.CurSelectRole && this.CurSelectRole
                .IsTrialRole() ? (s = this.CurSelectRole?.GetTrialRoleId(), this.BOf(s)) : this.UOf
                ?.SetUiActive(!1);
            var s = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillList(e.SkillId);
            if (s) {
                let t = void 0;
                var i = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(i);
                if (i) {
                    const r = i.GetSkillData();
                    if (r && r.HasAnySkillUpgrade()) {
                        t = Array.from(s);
                        for (let i = 0; i < t.length; i++) {
                            var h = t[i].Id,
                                h = r.GetSkillIdAfterUpgrade(h);
                            0 < h && (t[i] = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillConfigById(
                                h))
                        }
                    }
                }
                t = t || s;
                const r = new Array;
                if (this.Pe?.GetCustomSkillShowData) r.push(...this.Pe.GetCustomSkillShowData(this.CurSelectRole
                    .GetRoleId()));
                else
                    for (const n of CommonParamById_1.configCommonParamById.GetIntArrayConfig(
                            "DisplaySkillTypes"))
                        for (const a of t)
                            if (a.SkillType === n) {
                                var o = new TeamRoleSkillItem_1.TeamRoleSkillData;
                                o.SkillIcon = a.Icon, o.SkillType = n, o.SkillName = a.SkillName, o
                                    .SkillTagList = a.SkillTagList, o.SkillDesc = a.SkillDescribe, o
                                    .SkillDescNum = a.SkillDetailNum, o.MultiSkillDesc = a.MultiSkillDescribe, o
                                    .MultiSkillDescNum = a.MultiSkillDetailNum, o.SkillResume = a.SkillResume, o
                                    .SkillResumeNum = a.SkillResumeNum, r.push(o);
                                break
                            } r.length <= 0 || (this.Wlo = r, this.jlo.DeselectCurrentGridProxy(), this.jlo
                    .RefreshByData(r, () => {
                        this.jlo.SelectGridProxy(0), this.i1o(1, r[0])
                    }), s = void 0 !== (i = ModelManager_1.ModelManager.RoleModel.GetRoleTagByRoleInfo(
                    e)) && 0 < i.length, this.GetMultiTemplateLayout(16)
                    .RootUIComp.SetUIActive(s), s && this.Klo?.RefreshByData(i), this.N2m(), this.gFm(),
                    this.Kdf(), this.C9f())
            }
        }
    }
    Jlo(i) {
        let t = "",
            e = [],
            s = (e = 1 === this.Dcl ? ModelManager_1.ModelManager.RoleModel.IsShowMultiSkillDesc && i
                .MultiSkillDesc !== StringUtils_1.EMPTY_STRING ? (t = i.MultiSkillDesc, i.MultiSkillDescNum) : (
                    t = i.SkillDesc, i.SkillDescNum) : ModelManager_1.ModelManager.RoleModel
                .IsShowSkillResume && i.SkillResume !== StringUtils_1.EMPTY_STRING ? (t = i.SkillResume, i
                    .SkillResumeNum) : (t = i.SkillDesc, i.SkillDescNum), "");
        StringUtils_1.StringUtils.IsEmpty(i.SkillTypeText) ? (h = ConfigManager_1.ConfigManager.RoleSkillConfig
            .GetSkillTypeNameLocalText(i.SkillType)) && (s = h) : s = i.SkillTypeText;
        var h = 1 === this.Pe?.ForFunction;
        h ? this.szd?.RefreshSkillInfo(i.SkillName, t, s, e) : (LguiUtil_1.LguiUtil.SetLocalTextNew(this
                .GetText(15), i.SkillName), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(18), t, ...e),
            this.GetText(12)
            .SetText(s))
    }
    Zlo() {
        var i, t, e = this.GetText(6);
        !ModelManager_1.ModelManager.TowerModel.IsOpenFloorFormation() && !ControllerHolder_1.ControllerHolder
            .LordGymController.IsInLordGymDungeon() && (i = this.CurSelectRole.GetDataId(), t = this.Vlo
                .indexOf(this.CurSelectRole), this.Flo.RefreshGridProxy(t), this.Pe?.IsNeedRevive?.(i)) ? (e
                .SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalText(e, "EditBattleTeamNeedRevive")) : e
            .SetUIActive(!1)
    }
    GetGuideUiItemAndUiItemForShowEx(i) {
        var t = i[0];
        if ("Dream" === t) return void 0 === this.jlo || void 0 === this.Wlo || void 0 === (e = this.jlo
            .GetItemByIndex(this.Wlo.length - 1)) ? void 0 : [e, e];
        if ("Trial" === t) {
            const s = Number(i[1]);
            var e = this.Vlo?.findIndex(i => {
                return !!i.IsTrialRole() && (ConfigManager_1.ConfigManager.TrialRoleConfig
                        ?.GetTrialRoleConfig(i.GetRoleId()))
                    ?.GroupId === s
            });
            if (void 0 !== e && 0 <= e) return (t = this.Flo?.GetGrid(e)) ? [t, t] : void 0
        }
        e = Number(i[0]);
        if (0 !== e) {
            t = this.r1o(e);
            if (t) return [t, t]
        }
        Log_1.Log.CheckError() && Log_1.Log.Error("Guide", 53, "聚焦引导extraParam项配置有误", ["configParams", i])
    }
    r1o(t) {
        let e = 0,
            s = void 0;
        return this.Vlo?.forEach(i => i.GetRoleId() === t && (e = this.Vlo.indexOf(i), s = this.Flo?.GetGrid(e),
            !0)), TimerSystem_1.GameplayTimerSystem.Next(() => {
            this.Flo.ScrollToGridIndex(e, !1)
        }), s
    }
    async xOf() {
        this.UOf = new RoleTrialLabelItem_1.RoleTrialLabelItem, await this.UOf.CreateThenShowByActorAsync(this
            .GetItem(30)
            .GetOwner())
    }
    BOf(i) {
        !RoleUtils_1.RoleUtils.IsTrialRole(i) || 0 === RoleUtils_1.RoleUtils.GetTrialRoleType(i) ? this.UOf
            ?.SetUiActive(!1) : (this.UOf?.SetUiActive(!0), this.UOf?.Refresh(i))
    }
}
exports.TeamRoleSelectView = TeamRoleSelectView;
//# sourceMappingURL=TeamRoleSelectView.js.map
