"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleSkillTreeView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiTabViewBase_1 = require("../../../Ui/Base/UiTabViewBase"),
    UiManager_1 = require("../../../Ui/UiManager"),
    LogReportController_1 = require("../../LogReport/LogReportController"),
    LogReportDefine_1 = require("../../LogReport/LogReportDefine"),
    UiSceneManager_1 = require("../../UiComponent/UiSceneManager"),
    RoleController_1 = require("../RoleController"),
    RoleSkillDefine_1 = require("./RoleSkillDefine"),
    RoleSkillTreeItem_1 = require("./RoleSkillTreeItem");
class RoleSkillTreeView extends UiTabViewBase_1.UiTabViewBase {
    constructor() {
        super(...arguments), this.d1o = void 0, this.kWd = void 0, this.dFe = 0, this.Z0m =
            new RoleSkillDefine_1.RoleSkillTreeInfoViewData, this.eCm = -1, this.Kco = e => {
                this.kWd.PlayItemSequence("ChangeRole"), this.wdo(e), this.kWd?.SetSkillBranchTipsVisible(!1)
            }, this.Qco = () => {
                this.kWd.PlayItemSequence("MoveLeft"), this.kWd.CancelToggleSelect(), this.Ado(!0), this.eCm = -
                    1
            }, this.Pdo = () => {
                this.kWd.PlayItemSequence("MoveLeft"), this.kWd.CancelToggleSelect(), this.Ado(!0)
            }, this.Ldo = e => {
                this.kWd?.OnAttributeNodeActive(e), 1 === this.d1o.RoleViewState && this.Rdo()
            }, this.Udo = e => {
                var t;
                this.kWd?.OnSkillNodeLevelUp(e), 1 === this.d1o.RoleViewState && (e = ConfigManager_1
                    .ConfigManager.RoleSkillConfig.GetSkillTreeNode(e)
                    .SkillId, t = 0 < (t = ModelManager_1.ModelManager.RoleModel
                        .GetUpgradeSkillIdIfUpgraded(e, this.dFe)) ? t : e, RoleController_1.RoleController
                    .SendRoleSkillViewRequest(this.dFe, t, this.Rdo))
            }, this.Ido = e => {
                this.kWd?.SelectSkillItem(e), this.Tdo()
            }, this.TTt = () => {
                this.kWd?.OnAddCommonItemList()
            }, this.wdo = e => {
                this.dFe = e, this.Refresh()
            }, this.Rdo = () => {
                this.tCm(), 0 !== this.d1o.RoleViewState && -1 !== this.eCm && UiManager_1.UiManager.GetView(
                        this.eCm)
                    ?.Refresh()
            }, this.xdo = () => {
                this.kWd?.GetCurrentSelectedSkillItem() && (this.tCm(), UiManager_1.UiManager.OpenView(
                        "RoleSkillTreeInfoView", this.Z0m, (e, t) => {
                            this.eCm = t
                        }), this.Ado(!1), this.kWd.PlayItemSequence("MoveRight"), EventSystem_1.EventSystem
                    .Emit(EventDefine_1.EEventName.OnRoleInternalViewEnter))
            }, this.f9f = () => {
                this.kWd?.OnRoleSkillBranchChanged()
            }, this.p7g = e => {
                this.kWd?.SetSkillBranchVisible(1, !e)
            }, this.Lt0 = () => {
                this.kWd?.RefreshAllShowTags()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.d1o = this.ExtraParams, void 0 !== this.d1o && (this.kWd = new RoleSkillTreeItem_1
            .RoleSkillTreeItem, this.kWd.SetEnableSwitchBranch(2 !== this.d1o.GetRoleSystemMode()),
            await this.kWd.CreateThenShowByResourceIdAsync("UiItem_RoleSkillTree", this.GetItem(0), !1))
    }
    AddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoleSystemChangeRole, this.Kco), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnSkillTreeNodeToggleClick, this.Ido), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnRoleInternalViewQuit, this.Qco), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.SelectRoleTabOutside, this.Pdo), EventSystem_1.EventSystem
            .Add(EventDefine_1.EEventName.SkillTreeNodeActive, this.Ldo), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.SkillTreeNodeLevelUp, this.Udo), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnAddCommonItemList, this.TTt), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnRoleSkillBranchChanged, this.f9f), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnRoleSkillInputPanelVisible, this.p7g), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnSkillShowTagToggleChanged, this.Lt0)
    }
    RemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoleSystemChangeRole, this.Kco), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnSkillTreeNodeToggleClick, this.Ido), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnRoleInternalViewQuit, this.Qco), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.SelectRoleTabOutside, this.Pdo), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.SkillTreeNodeActive, this.Ldo), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.SkillTreeNodeLevelUp, this.Udo), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnAddCommonItemList, this.TTt), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnRoleSkillBranchChanged, this.f9f), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnRoleSkillInputPanelVisible, this.p7g), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnSkillShowTagToggleChanged, this.Lt0)
    }
    OnBeforeShow() {
        RoleController_1.RoleController.PlayRoleMontage(5);
        var e = this.d1o.GetCurSelectRoleId();
        this.wdo(e), (UiSceneManager_1.UiSceneManager.GetRoleSystemRoleActor()
                .Model?.CheckGetComponent(3))
            ?.SetLoadingOpen(!1)
    }
    OnBeforeHide() {
        UiSceneManager_1.UiSceneManager.HasRoleSystemRoleActor() && (UiSceneManager_1.UiSceneManager
                .GetRoleSystemRoleActor()
                .Model?.CheckGetComponent(3))
            ?.SetLoadingOpen(!0), this.kWd?.SetSkillBranchTipsVisible(!1)
    }
    OnAfterShow() {
        var e = new LogReportDefine_1.RoleSkillTreeLogEvent;
        LogReportController_1.LogReportController.LogReport(e)
    }
    OnShowUiTabViewFromToggle() {
        this.d1o.GetPreSelectTabName() === this.GetViewName() ? this.kWd?.PlayItemSequence("ChangeRole") : this
            .kWd?.PlayItemSequence("Sle")
    }
    OnShowUiTabViewFromView() {
        this.kWd?.PlayItemSequence("Start")
    }
    Refresh() {
        this.kWd?.UpdateRole(this.dFe)
    }
    Tdo() {
        var t = this.kWd?.GetCurrentSelectedSkillItem();
        if (t) {
            var i = t.GetRoleId(),
                s = this.d1o.RoleViewState,
                n = t.GetType();
            let e = void 0;
            e = 1 === s ? this.Rdo : this.xdo, 4 === n || 3 === n ? e() : (n = 0 < (s = t.GetUpgradeSkillId()) ?
                s : t.GetSkillId(), RoleController_1.RoleController.SendRoleSkillViewRequest(i, n, e))
        }
    }
    tCm() {
        var e = this.kWd?.GetCurrentSelectedSkillItem();
        e && (e = e.GetSkillNodeId(), this.Z0m.RoleId = this.dFe, this.Z0m.SkillNodeId = e, this.Z0m
            .RoleViewAgent = this.d1o)
    }
    Ado(e) {
        this.kWd?.SetSkillInputButtonVisible(e)
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        if ("FirstDoubleTag" === e[0]) return this.kWd?.GetGuideUiItemAndUiItemForShowEx(e)
    }
}
exports.RoleSkillTreeView = RoleSkillTreeView;
//# sourceMappingURL=RoleSkillTreeView.js.map
