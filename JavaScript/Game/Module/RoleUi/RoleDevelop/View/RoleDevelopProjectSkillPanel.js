"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDevelopProjectSkillPanel = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    RoleDevelopDefine_1 = require("../RoleDevelopDefine"),
    RoleDevelopUtil_1 = require("../RoleDevelopUtil"),
    RoleDevelopProjectBasePanel_1 = require("./RoleDevelopProjectBasePanel"),
    RoleDevelopProjectMaterialItem_1 = require("./RoleDevelopProjectMaterialItem"),
    RoleDevelopProjectSkillSlotItem_1 = require("./RoleDevelopProjectSkillSlotItem"),
    skillDevelopMaterialTypeToLogSubPageMap = {
        [5]: 23,
        4: 22,
        7: 24
    };
class RoleDevelopProjectSkillPanel extends RoleDevelopProjectBasePanel_1.RoleDevelopProjectBasePanel {
    constructor() {
        super(...arguments), this.Qhd = [], this.vpm = void 0, this.ypm = void 0, this.s4e = void 0, this.Xhd =
            () => {
                this.StopSequenceByName("Switch", !1, !0), this.PlaySequenceByName("Switch"), ControllerHolder_1
                    .ControllerHolder.RoleController.LogRoleDevelopClick(this.Data.GetId(), 4, 20)
            }, this.syd = () => {
                var e, t = this.Data.GetId();
                ModelManager_1.ModelManager.RoleModel.IsRoleOwned(t) && (e = {
                        RoleId: t,
                        SkillNodeIndex: ConfigManager_1.ConfigManager.RoleDevConfig
                            .GetDefaultSkillNodeIndex()
                    }, UiManager_1.UiManager.OpenView("RoleSkillMergeView", e), e = this.Data
                    .GetProjectData()
                    .IsSkillPlanFinished() ? 25 : 21, ControllerHolder_1.ControllerHolder.RoleController
                    .LogRoleDevelopClick(t, 4, e))
            }, this.gVp = () => new RoleDevelopProjectMaterialItem_1.RoleDevelopProjectMaterialItem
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
        this.s4e = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(12), this.gVp), await this.GLf(),
            await this.BVp()
    }
    async BVp() {
        var t = [];
        for (let e = 2; e <= 6; e++) {
            var i = new RoleDevelopProjectSkillSlotItem_1.RoleDevelopProjectSkillSlotItem;
            t.push(i.CreateThenShowByActorAsync(this.GetItem(e)
                .GetOwner())), this.Qhd.push(i)
        }
        await Promise.all(t)
    }
    async GLf() {
        this.vpm = new ButtonItem_1.ButtonItem, await this.vpm.CreateThenShowByActorAsync(this.GetItem(8)
                .GetOwner()), this.vpm.SetFunction(this.syd), this.ypm = new ButtonItem_1.ButtonItem, await this
            .ypm.CreateThenShowByActorAsync(this.GetItem(10)
                .GetOwner()), this.ypm.SetFunction(this.syd)
    }
    kVp() {
        var t = this.Data.GetProjectData()
            .GetSkillDevelopData();
        for (let e = 0; e < this.Qhd.length; e++) this.Qhd[e].Refresh(t[e])
    }
    AdC() {
        let e = [];
        this.Data.GetProjectData()
            .IsSkillPlanFinished() || (e = this.Data.GetProjectData()
                .GetSkillDevelopProjectViewItems())
            .forEach(e => {
                var t = skillDevelopMaterialTypeToLogSubPageMap[e.GroupItem.Type];
                t && (e.LogSubPage = t, e.LogRoleId = this.Data.GetId(), e.LogMainPage = 4)
            }), this.s4e.RefreshByData(e), this.GetItem(16)
            .SetUIActive(0 < e.length)
    }
    mGe() {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(15), "RoleProject_SkillUpgradePrefect"), this
            .GetButton(1)
            .RootUIComp.SetUIActive(!1), this.GetText(0)
            .SetUIActive(!1)
    }
    cGu() {
        var l = this.Data.GetId(),
            r = RoleDevelopUtil_1.RoleDevelopUtil.IsProspectRole(l),
            s = ModelManager_1.ModelManager.RoleModel.IsRoleOwned(l),
            r = s && !r,
            r = (this.GetItem(7)
                .SetUIActive(r), this.GetItem(11)
                .SetUIActive(!r), this.GetItem(9));
        if (s) {
            var s = this.Data.GetProjectData(),
                a = s.IsSkillPlanFinished();
            let e = !1,
                t = !1,
                i = "",
                o = !1;
            o = a ? (a = s.GetSkillDevelopData(), l = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(l)
                    .GetLevelData()
                    .GetBreachLevel(), a = a.every(e => e.CurrentLevel >= e.TargetLevel), e = !0, t = !1, i =
                    "RoleProject_Button02", a && l < RoleDevelopDefine_1.SKILL_PLAN_BREAKTHROUGH_LEVEL_LIMIT) :
                (a = s.GetSkillPlanNeedItems(), l = RoleDevelopUtil_1.RoleDevelopUtil
                    .CheckIsAllNeedItemsEnoughOrCanBeFilled(a), e = !l, t = l, !(i = "RoleProject_Button01")),
                this.vpm.SetLocalTextNew(i), this.ypm.SetLocalTextNew(i), this.vpm.SetUiActive(e), this.ypm
                .SetUiActive(t), r.SetUIActive(o)
        } else this.vpm.SetUiActive(!1), this.ypm.SetUiActive(!1), r.SetUIActive(!1)
    }
    OnCommonItemCountAnyChange(e) {
        for (const t of this.s4e.GetLayoutItemList()) t.HasItem(e) && t.RefreshSelf()
    }
    OnRefreshView(e) {
        this.kVp(), this.AdC(), this.mGe(), this.cGu()
    }
}
exports.RoleDevelopProjectSkillPanel = RoleDevelopProjectSkillPanel;
//# sourceMappingURL=RoleDevelopProjectSkillPanel.js.map
