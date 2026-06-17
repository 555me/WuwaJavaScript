"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleSkillMergeView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    RoleController_1 = require("../RoleController"),
    RoleSkillTreeInfoItem_1 = require("./RoleSkillTreeInfoItem"),
    RoleSkillTreeInfoItemData_1 = require("./RoleSkillTreeInfoItemData"),
    RoleSkillTreeItem_1 = require("./RoleSkillTreeItem"),
    RoleSkillTreeItemData_1 = require("./RoleSkillTreeItemData");
class RoleSkillMergeView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.kWd = void 0, this.OWd = void 0, this.qWd = new RoleSkillTreeItemData_1
            .RoleSkillTreeItemData, this.GWd = new RoleSkillTreeInfoItemData_1.RoleSkillTreeInfoItemData, this
            .hSm = -1, this.xpt = () => {
                this.CloseMe()
            }, this.Ido = e => {
                this.kWd?.SelectSkillItem(e), this.z0m()
            }, this.J0m = () => {
                var e = this.kWd?.GetCurrentSelectedSkillItem();
                e && (e = e.GetSkillNodeId(), this.GWd.SkillNodeId = e, this.OWd.Update(this.GWd), this.OWd
                    .ShowLeftPanelByTabType(this.OWd.GetCurSkillTabShowType()))
            }, this.Udo = e => {
                this.kWd?.OnSkillNodeLevelUp(e), this.z0m()
            }, this.TTt = () => {
                this.kWd?.OnAddCommonItemList()
            }, this.qdi = () => {
                this.OWd?.OnCommonItemCountAnyChange()
            }, this.f9f = () => {
                this.kWd?.OnRoleSkillBranchChanged(), this.z0m()
            }, this.p7g = e => {
                this.kWd?.SetSkillBranchVisible(1, !e)
            }, this.Lt0 = () => {
                this.kWd?.RefreshAllShowTags()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSkillTreeNodeToggleClick, this.Ido),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.SkillTreeNodeActive, this.Udo), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.SkillTreeNodeLevelUp, this.Udo), EventSystem_1.EventSystem
            .Add(EventDefine_1.EEventName.OnAddCommonItemList, this.TTt), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnCommonItemCountAnyChange, this.qdi), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnRoleSkillBranchChanged, this.f9f), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnRoleSkillInputPanelVisible, this.p7g), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnSkillShowTagToggleChanged, this.Lt0)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSkillTreeNodeToggleClick, this.Ido),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.SkillTreeNodeActive, this.Udo),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.SkillTreeNodeLevelUp, this.Udo),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnAddCommonItemList, this.TTt),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCommonItemCountAnyChange, this.qdi),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRoleSkillBranchChanged, this.f9f),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRoleSkillInputPanelVisible, this.p7g),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSkillShowTagToggleChanged, this.Lt0)
    }
    async OnBeforeStartAsync() {
        await this.$Wd(), this.AU()
    }
    OnBeforeShow() {
        this.bl(), 0 <= this.hSm && (this.lSm(this.hSm), this.hSm = -1), this.kWd?.PlayItemSequence(
            "MoveRight"), this.OWd?.PlayItemSequence("Start")
    }
    async $Wd() {
        this.kWd = new RoleSkillTreeItem_1.RoleSkillTreeItem, this.kWd.SetEnableSwitchBranch(!0), this.OWd =
            new RoleSkillTreeInfoItem_1.RoleSkillTreeInfoItem, this.OWd.SetSkillBranchEnable(!0), this.OWd
            .SetParentView(this), await Promise.all([this.kWd.CreateThenShowByResourceIdAsync(
                "UiItem_RoleSkillTree", this.GetItem(0), !1), this.OWd.CreateThenShowByResourceIdAsync(
                "UiItem_RoleSkillTreeDetail", this.GetItem(1), !1)]), this.OWd.OnBackBtnCallBack = this.xpt
    }
    async OnPlayingStartSequenceAsync() {
        await this.OWd?.PlayItemSequenceAsync("Start")
    }
    async OnPlayingCloseSequenceAsync() {
        await Promise.all([this.OWd?.PlayItemSequenceAsync("Close"), this.kWd?.PlayItemSequenceAsync("Close")])
    }
    AU() {
        var e = this.OpenParam;
        this.qWd.RoleId = e.RoleId, this.GWd.RoleId = e.RoleId, this.hSm = e.SkillNodeIndex
    }
    lSm(e) {
        e = this.kWd.GetSkillItemByIndex(e);
        e && (this.kWd.SelectSkillItem(e, !0), this.z0m())
    }
    bl() {
        this.kWd?.UpdateRole(this.qWd.RoleId), this.kWd?.SetSkillInputButtonVisible(!1), this.z0m()
    }
    z0m() {
        var e, t, i = this.kWd?.GetCurrentSelectedSkillItem();
        i && (4 === (e = i.GetType()) || 3 === e ? this.J0m() : (e = i.GetRoleId(), t = 0 < (t = i
                .GetUpgradeSkillId()) ? t : i.GetSkillId(), RoleController_1.RoleController
            .SendRoleSkillViewRequest(e, t, this.J0m)))
    }
}
exports.RoleSkillMergeView = RoleSkillMergeView;
//# sourceMappingURL=RoleSkillMergeView.js.map
