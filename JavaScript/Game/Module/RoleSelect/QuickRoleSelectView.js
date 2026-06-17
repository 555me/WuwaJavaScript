"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.QuickRoleSelectView = exports.QuickRoleSelectViewData = void 0;
const UE = require("ue"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiSequencePlayer_1 = require("../../Ui/Base/UiSequencePlayer"),
    UiViewBase_1 = require("../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../Ui/UiManager"),
    FilterSortEntrance_1 = require("../Common/FilterSort/FilterSortEntrance"),
    EditFormationDefine_1 = require("../EditFormation/EditFormationDefine"),
    RoleDefine_1 = require("../RoleUi/RoleDefine"),
    RoleUtils_1 = require("../RoleUi/RoleUtils"),
    ScrollingTipsController_1 = require("../ScrollingTips/ScrollingTipsController"),
    LguiUtil_1 = require("../Util/LguiUtil"),
    LoopScrollView_1 = require("../Util/ScrollView/LoopScrollView"),
    TeamRoleGrid_1 = require("./TeamRoleGrid");
class QuickRoleSelectViewData {
    constructor(i, e, t) {
        this.UseWay = void 0, this.SelectedRoleList = void 0, this.RoleList = void 0, this.YellowTipText = "", this
            .IsNeedChangeBtnState = !1, this.CanUseSpecialTrialRole = !1, this.CanConfirm = void 0, this.OnConfirm =
            void 0, this.OnWaitLoadingConfirm = void 0, this.OnBack = void 0, this.OnHideFinish = void 0, this
            .OnRoleSelectFull = void 0, this.CanSelectRole = void 0, this.UseWay = i, this.SelectedRoleList = e,
            this.RoleList = t
    }
}
exports.QuickRoleSelectViewData = QuickRoleSelectViewData;
class QuickRoleSelectView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Data = void 0, this.FilterSortEntrance = void 0, this.RoleScrollView = void 0,
            this.RoleList = void 0, this.DelayLoadingTimer = void 0, this.AutoCloseTimer = void 0, this
            .LoadingSequencePlayer = void 0, this.qAt = () => {
                var e = ModelManager_1.ModelManager.RoleSelectModel.RoleIndexMap,
                    t = new Array;
                for (let i = 1; i <= EditFormationDefine_1.EDITE_FORAMTION_MAX_NUM; i++) {
                    var s = e.get(i);
                    s && t.push(s.GetDataId())
                }
                var i = this.Data?.CanConfirm;
                i && !i(t) || (this.Data?.OnWaitLoadingConfirm ? (this.E5t(), this.Data?.OnWaitLoadingConfirm(t)
                    .finally(() => {
                        this.CloseMe()
                    })) : (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .TowerDefenseBeforeConfirmQuickRoleSelect), this.Data?.OnConfirm?.(t),
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .TowerDefenseBeforeConfirmQuickRoleSelect), UiManager_1.UiManager.CloseView(this
                        .Info.Name)))
            }, this.W7t = () => {
                this.Data?.OnBack?.(), UiManager_1.UiManager.CloseView(this.Info.Name)
            }, this.$lo = () => {
                let i = 0;
                var e = Array.from(ModelManager_1.ModelManager.RoleSelectModel.SelectedRoleSet),
                    e = (i = 0 < e.length ? e[e.length - 1] : i) >= RoleDefine_1.ROBOT_DATA_MIN_ID ? [i] :
                    ModelManager_1.ModelManager.RoleModel.GetRoleIdList();
                ControllerHolder_1.ControllerHolder.RoleController.OpenRoleMainView(0, i, e, void 0, i => {
                    i && (EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRoleChangeEnd, this
                            .Ylo), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView,
                            this.$Ge), ModelManager_1.ModelManager.RoleModel
                        .StartRecordRoleSkillBranchChangeRequest())
                })
            }, this.$Ge = i => {
                if ("RoleRootView" === i) {
                    EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CloseView, this.$Ge) && EventSystem_1
                        .EventSystem.Remove(EventDefine_1.EEventName.CloseView, this.$Ge), EventSystem_1
                        .EventSystem.Has(EventDefine_1.EEventName.OnRoleChangeEnd, this.Ylo) && EventSystem_1
                        .EventSystem.Remove(EventDefine_1.EEventName.OnRoleChangeEnd, this.Ylo);
                    i = ModelManager_1.ModelManager.RoleModel.StopRecordRoleSkillBranchChangeRequest();
                    if (0 < i.length && this.RoleScrollView && this.RoleList)
                        for (const t of i) {
                            var e = this.RoleList.findIndex(i => i.GetDataId() === t);
                            0 <= e && this.RoleScrollView.RefreshGridProxy(e)
                        }
                }
            }, this.Ylo = () => {
                this.CloseMe()
            }, this.cHe = () => {
                var i = new TeamRoleGrid_1.TeamRoleGrid;
                return i.IsShowGray = this.IsShowGray, i.BindOnExtendToggleStateChanged(this.ToggleFunction), i
                    .BindOnCanExecuteChange(this.CanExecuteChange), i
            }, this.IsShowGray = i => !this.Data?.CanUseSpecialTrialRole || !RoleUtils_1.RoleUtils
            .IsSpecialTrialRole(i), this.ToggleFunction = i => {
                var e = ModelManager_1.ModelManager.RoleSelectModel.RoleIndexMap,
                    t = ModelManager_1.ModelManager.RoleSelectModel.SelectedRoleSet,
                    s = i.Data;
                if (0 === i.State) {
                    for (const r of e)
                        if (r[1] === s) {
                            e.delete(r[0]), t.delete(s.GetDataId());
                            break
                        }
                } else if (1 === i.State)
                    for (let i = 1; i <= EditFormationDefine_1.EDITE_FORAMTION_MAX_NUM; i++)
                        if (!e.has(i)) {
                            e.set(i, s), t.add(s.GetDataId());
                            break
                        } i = this.RoleList.indexOf(s);
                this.RoleScrollView.RefreshGridProxy(i), this.P7e()
            }, this.CanExecuteChange = (i, e, t) => {
                if (0 === t) {
                    t = i, i = t.GetRoleId();
                    if (ModelManager_1.ModelManager.MowingTowerModel.OtherHalfAreaRoleList?.includes(i))
                    return ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(
                            "EditBattleTeamCannotSwitchOtherArea"), !1;
                    if (ModelManager_1.ModelManager.RoleSelectModel.RoleIndexMap.size >= EditFormationDefine_1
                        .EDITE_FORAMTION_MAX_NUM) return this.Data?.OnRoleSelectFull ? this.Data
                        ?.OnRoleSelectFull() : ScrollingTipsController_1.ScrollingTipsController
                        .ShowTipsById("EditBattleTeamRoleFull"), !1;
                    if (!this.Data?.CanUseSpecialTrialRole && RoleUtils_1.RoleUtils.IsSpecialTrialRole(t
                            .GetDataId())) return ScrollingTipsController_1.ScrollingTipsController
                        .ShowTipsByTextId("PrefabTextItem_1024721374_Text"), !1;
                    i = this.Data?.CanSelectRole;
                    if (i) {
                        var s = Array.from(ModelManager_1.ModelManager.RoleSelectModel.SelectedRoleSet);
                        if (!i(t.GetDataId(), s)) return !1
                    }
                }
                return !0
            }, this.Hlo = (i, e) => {
                var t = ModelManager_1.ModelManager.RoleSelectModel.RoleIndexMap,
                    s = new Array;
                for (let i = 1; i <= EditFormationDefine_1.EDITE_FORAMTION_MAX_NUM; i++) t.has(i) && s.push(t
                    .get(i));
                for (const a of i) s.includes(a) || s.push(a);
                var i = 0 < s.length,
                    r = (this.GetItem(11)
                        .SetUIActive(!i), this.GetButton(3)
                        .RootUIComp.SetUIActive(i), "" !== this.Data.YellowTipText);
                if (this.GetItem(16)
                    .SetUIActive(r && i), this.GetButton(12)
                    .RootUIComp.SetUIActive(!r && i), this.GetLoopScrollViewComponent(1)
                    .RootUIComp.SetUIActive(i), i) {
                    this.RoleScrollView.RefreshByData(s);
                    for (const l of t.values()) {
                        var o = this.RoleList.indexOf(l),
                            h = s.indexOf(l);
                        0 <= this.RoleScrollView.Iei && o !== h && o < this.RoleScrollView
                            .GetDisplayGridEndIndex() && (ModelManager_1.ModelManager.RoleSelectModel
                                .SelectedRoleSet.delete(l.GetDataId()), this.RoleScrollView.UnsafeGetGridProxy(
                                    o)
                                ?.OnDeselected(!1))
                    }
                    for (const _ of t.values()) {
                        var n = s.indexOf(_);
                        ModelManager_1.ModelManager.RoleSelectModel.SelectedRoleSet.add(_.GetDataId()), this
                            .RoleScrollView.UnsafeGetGridProxy(n)
                            ?.OnForceSelected()
                    }
                    this.RoleList = s
                }
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIInteractionGroup],
            [3, UE.UIButtonComponent],
            [4, UE.UIButtonComponent],
            [1, UE.UILoopScrollViewComponent],
            [2, UE.UIText],
            [5, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIText],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIButtonComponent],
            [13, UE.UIItem],
            [14, UE.UIItem],
            [15, UE.UIText],
            [16, UE.UIItem],
            [17, UE.UIText]
        ], this.BtnBindInfo = [
            [3, this.qAt],
            [4, this.W7t],
            [12, this.$lo]
        ]
    }
    E5t() {
        this.DelayLoadingTimer || (this.GetItem(14)
            .SetUIActive(!0), this.DelayLoadingTimer = TimerSystem_1.GameplayTimerSystem.Delay(() => {
                this.GetButton(4)
                    ?.RootUIComp.SetUIActive(!1), this.GetItem(13)
                    ?.SetUIActive(!0), this.LoadingSequencePlayer?.PlaySequence("Progressing")
            }, EditFormationDefine_1.DELAY_SHOW_LOADING)), this.AutoCloseLoading()
    }
    AutoCloseLoading() {
        this.AutoCloseTimer || (this.AutoCloseTimer = TimerSystem_1.GameplayTimerSystem.Delay(() => {
            UiManager_1.UiManager.ResetToBattleView()
        }, EditFormationDefine_1.AUTO_CLOSE_EDIT_FORMATION))
    }
    OnStart() {
        this.Data = this.OpenParam, this.RoleScrollView = new LoopScrollView_1.LoopScrollView(this
                .GetLoopScrollViewComponent(1), this.GetItem(10)
                .GetOwner(), this.cHe), this.LoadingSequencePlayer = new UiSequencePlayer_1.UiSequencePlayer(
                this.GetItem(13)), this.GetText(15)
            ?.SetUIActive(-1 !== ModelManager_1.ModelManager.MowingTowerModel.CurrentOptionArea);
        var i = ModelManager_1.ModelManager.MowingTowerModel.AddLevel[0],
            i = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(15), "MowTower_LevelTips", i, i), "" !== this
                .Data.YellowTipText);
        this.GetButton(12)
            .RootUIComp.SetUIActive(!i), this.GetItem(16)
            ?.SetUIActive(i), this.GetText(17)
            ?.SetText(this.Data.YellowTipText), this.RefreshRoleList()
    }
    RefreshRoleList() {
        this.RoleList = this.Data?.RoleList;
        var e = this.Data?.SelectedRoleList,
            t = (ModelManager_1.ModelManager.RoleSelectModel.ClearData(), ModelManager_1.ModelManager
                .RoleSelectModel.RoleIndexMap),
            s = ModelManager_1.ModelManager.RoleSelectModel.SelectedRoleSet;
        if (e)
            for (let i = 1; i <= EditFormationDefine_1.EDITE_FORAMTION_MAX_NUM && !(i > e.length); i++) {
                var r = e[i - 1];
                for (const o of this.RoleList)
                    if (o.GetDataId() === r) {
                        t.set(i, o), s.add(o.GetDataId());
                        break
                    }
            }
        var i = this.GetItem(8);
        this.FilterSortEntrance = new FilterSortEntrance_1.FilterSortEntrance(i, this.Hlo), this.RoleList.sort((
                    i, e) => e.GetRoleConfig()
                .Priority - i.GetRoleConfig()
                .Priority), this.FilterSortEntrance.UpdateData(this.Data.UseWay, this.RoleList), this.GetItem(5)
            .SetUIActive(!1), this.GetText(9)
            .SetUIActive(!1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), "FastFormation_Finish"), this
            .P7e()
    }
    OnBeforeDestroy() {
        this.Data?.OnHideFinish?.(), this.Data = void 0, this.FilterSortEntrance?.Destroy(), this
            .FilterSortEntrance = void 0, this.RoleScrollView?.ClearGridProxies(), this.RoleScrollView = void 0,
            this.RoleList?.splice(0, this.RoleList.length), this.RoleList = void 0, this.DelayLoadingTimer && (
                TimerSystem_1.GameplayTimerSystem.Has(this.DelayLoadingTimer) && TimerSystem_1
                .GameplayTimerSystem.Remove(this.DelayLoadingTimer), this.DelayLoadingTimer = void 0), this
            .AutoCloseTimer && (TimerSystem_1.GameplayTimerSystem.Has(this.AutoCloseTimer) && TimerSystem_1
                .GameplayTimerSystem.Remove(this.AutoCloseTimer), this.AutoCloseTimer = void 0)
    }
    P7e() {
        if (this.Data.IsNeedChangeBtnState && this.Data.CanConfirm) {
            var e = ModelManager_1.ModelManager.RoleSelectModel.RoleIndexMap,
                t = new Array;
            for (let i = 1; i <= EditFormationDefine_1.EDITE_FORAMTION_MAX_NUM; i++) {
                var s = e.get(i);
                s && t.push(s.GetDataId())
            }
            this.GetButton(3)
                ?.SetSelfInteractive(this.Data.CanConfirm(t))
        }
    }
}
exports.QuickRoleSelectView = QuickRoleSelectView;
//# sourceMappingURL=QuickRoleSelectView.js.map
