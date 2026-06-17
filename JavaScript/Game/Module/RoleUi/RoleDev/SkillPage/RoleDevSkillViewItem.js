"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDevSkillViewItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ButtonItem_1 = require("../../../../Module/Common/Button/ButtonItem"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiViewSequence_1 = require("../../../../Ui/Base/UiViewSequence"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    RoleDevDetailItem_1 = require("../Item/RoleDevDetailItem"),
    RoleDevUtils_1 = require("../RoleDevUtils"),
    RoleDevSkillSlotItem_1 = require("./RoleDevSkillSlotItem");
class RoleDevSkillViewItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Qhd = [], this.pnd = void 0, this.Pe = void 0, this.vpm = void 0, this.ypm =
            void 0, this.OnClickToggleCallBack = void 0, this.CanClickCallBack = void 0, this
            .OnConfirmCallback = void 0, this.OnPlanChangeCallback = void 0, this.UiViewSequence = void 0, this
            .vnd = () => {
                return new RoleDevDetailItem_1.RoleDevDetailItem
            }, this.Xhd = () => {
                this.Pe && (this.UiViewSequence?.StopSequenceByKey("Switch", !1, !0), this.UiViewSequence
                    ?.PlaySequence("Switch"), this.Pe.SwitchPlan(), this.OnPlanChangeCallback?.(this.Pe),
                    ControllerHolder_1.ControllerHolder.RoleDevController.LogRoleDevSubPageClick(this.Pe
                        .RoleId, 4, 20), this.Refresh(this.Pe))
            }, this.syd = () => {
                var e, i;
                this.Pe?.IsRoleOwned && (e = {
                        RoleId: this.Pe?.RoleId ?? 0,
                        SkillNodeIndex: ConfigManager_1.ConfigManager.RoleDevConfig
                            .GetDefaultSkillNodeIndex()
                    }, i = this.Pe.CurrentPlanFinished, ControllerHolder_1.ControllerHolder
                    .RoleDevController.LogRoleDevSubPageClick(this.Pe.RoleId, 4, i ? 25 : 21), UiManager_1
                    .UiManager.OpenView("RoleSkillMergeView", e))
            }, this.PWd = e => {
                var i = this.Pe?.SkillSlots ?? [],
                    i = e < i.length ? i[e] : void 0;
                i && (e = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillTreeNode(i.SkillNodeId), i = {
                    RoleId: this.Pe?.RoleId ?? 0,
                    SkillNodeIndex: e?.NodeIndex ?? ConfigManager_1.ConfigManager.RoleDevConfig
                        .GetDefaultSkillNodeIndex()
                }, UiManager_1.UiManager.OpenView("RoleSkillMergeView", i))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIButtonComponent],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIVerticalLayout],
            [13, UE.UIItem],
            [14, UE.UIItem],
            [15, UE.UIText],
            [16, UE.UIItem]
        ], this.BtnBindInfo = [
            [1, this.Xhd]
        ]
    }
    async OnBeforeStartAsync() {
        this.pnd = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(12), this.vnd), await Promise.all([
            this.Yhd(), this.ayd()
        ])
    }
    OnBeforeCreateImplement() {
        this.UiViewSequence = new UiViewSequence_1.UiBehaviorLevelSequence(this), this.AddUiBehavior(this
            .UiViewSequence)
    }
    Refresh(e) {
        this.Pe = e, this.zhd(e), this.hyd(e), this.lyd(e), this._yd(e)
    }
    hyd(e) {
        var i = 0 === RoleDevUtils_1.RoleDevUtils.GetRoleTypeTagByRoleId(e.RoleId),
            t = e.IsPerfectPlan || e.ShouldForcePerfectPlan ? "RoleProject_SkillUpgradePrefect" :
            "RoleProject_SkillUpgradeBasic";
        if (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(15), t), i) {
            const s = this.GetButton(1),
                l = this.GetText(0);
            s && l && (s.RootUIComp.SetUIActive(!1), l.SetUIActive(!1)), void LguiUtil_1.LguiUtil
                .SetLocalTextNew(this.GetText(15), "RoleProject_SkillUpgradePrefect")
        } else {
            var t = !!RoleDevUtils_1.RoleDevUtils.GetCultivateProject(e.RoleId)
                ?.PrefectSkillLevel;
            const s = this.GetButton(1),
                l = this.GetText(0);
            s && l && (i = t && !e.ShouldForcePerfectPlan, s.RootUIComp.SetUIActive(i), l.SetUIActive(i), i) &&
                (t = e.IsPerfectPlan ? "RoleProject_Button_SkillUpgradeBasic" :
                    "RoleProject_Button_SkillUpgradePrefect", LguiUtil_1.LguiUtil.SetLocalTextNew(l, t))
        }
    }
    lyd(e) {
        e = 0 === RoleDevUtils_1.RoleDevUtils.GetRoleTypeTagByRoleId(e.RoleId) || e.IsPerfectPlan || e
            .ShouldForcePerfectPlan ? e.PerfectDetailItems : e.NormalDetailItems;
        this.pnd?.RefreshByData(e), this.GetItem(16)
            .SetUIActive(0 !== e.length)
    }
    _yd(l) {
        this.GetVerticalLayout(12)
            .RootUIComp.SetUIActive(!0);
        var o = 0 === RoleDevUtils_1.RoleDevUtils.GetRoleTypeTagByRoleId(l.RoleId),
            r = l.IsRoleOwned,
            o = !o && r;
        if (this.GetItem(7)
            .SetUIActive(o), this.GetItem(11)
            .SetUIActive(!o), r) {
            o = l.CurrentPlanFinished;
            let e = !1,
                i = !1,
                t = "",
                s = !1;
            s = o ? (r = l.IsBreakthroughLevelLow, e = !0, i = !1, t = "RoleProject_Button02", r) : (o = l
                    .CurrentPlanMaterialEnough, e = !o, i = o, !(t = "RoleProject_Button01")), this.vpm
                ?.SetLocalTextNew(t), this.ypm?.SetLocalTextNew(t), this.vpm?.SetUiActive(e), this.ypm
                ?.SetUiActive(i), this.GetItem(9)
                .SetUIActive(s), s && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9), "RoleProject_Tips05")
        } else this.vpm?.SetUiActive(!1), this.ypm?.SetUiActive(!1), this.GetItem(9)
            .SetUIActive(!1)
    }
    async Yhd() {
        var i = [2, 3, 4, 5, 6],
            t = [];
        for (let e = 0; e < i.length; e++) {
            var s = i[e],
                l = new RoleDevSkillSlotItem_1.RoleDevSkillSlotItem,
                s = l.CreateThenShowByActorAsync(this.GetItem(s)
                    .GetOwner());
            t.push(s), l.SetClickCallback(() => {
                this.PWd(e)
            }), this.Qhd.push(l)
        }
        await Promise.all(t)
    }
    async ayd() {
        this.vpm = new ButtonItem_1.ButtonItem, this.ypm = new ButtonItem_1.ButtonItem, await Promise.all([this
            .vpm.CreateThenShowByActorAsync(this.GetItem(8)
                .GetOwner()), this.ypm.CreateThenShowByActorAsync(this.GetItem(10)
                .GetOwner())
        ]), this.vpm.SetFunction(this.syd), this.ypm.SetFunction(this.syd)
    }
    zhd(i) {
        var t = i.SkillSlots;
        for (let e = 0; e < this.Qhd.length; e++) {
            var s = this.Qhd[e],
                l = e < t.length ? t[e] : void 0;
            s.SetIsPerfectPlan(i.IsPerfectPlan || i.ShouldForcePerfectPlan), s.Refresh(l)
        }
    }
}
exports.RoleDevSkillViewItem = RoleDevSkillViewItem;
//# sourceMappingURL=RoleDevSkillViewItem.js.map
