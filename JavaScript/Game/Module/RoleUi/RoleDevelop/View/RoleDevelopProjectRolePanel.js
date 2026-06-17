"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDevelopProjectRolePanel = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    SmallItemGrid_1 = require("../../../Common/SmallItemGrid/SmallItemGrid"),
    UiSceneManager_1 = require("../../../UiComponent/UiSceneManager"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    RoleViewViewModel_1 = require("../../View/ViewData/RoleViewViewModel"),
    RoleDevelopUtil_1 = require("../RoleDevelopUtil"),
    RoleDevelopProjectBasePanel_1 = require("./RoleDevelopProjectBasePanel"),
    RoleDevelopProjectMaterialItem_1 = require("./RoleDevelopProjectMaterialItem"),
    roleDevelopMaterialTypeToLogSubPageMap = {
        [1]: 2,
        3: 3,
        4: 5,
        6: 4,
        7: 5
    };
class RoleDevelopProjectRolePanel extends RoleDevelopProjectBasePanel_1.RoleDevelopProjectBasePanel {
    constructor() {
        super(...arguments), this.Wvd = void 0, this.vpm = void 0, this.ypm = void 0, this.s4e = void 0, this
            .U1d = () => {
                var e = RoleDevelopUtil_1.RoleDevelopUtil.GetHotRoleGachaIds(this.Data.GetId(), !0);
                UiManager_1.UiManager.OpenView("GachaMainView", e[0])
            }, this.i9i = () => {
                var e, t, i = this.Data.GetId();
                ModelManager_1.ModelManager.RoleModel.IsRoleOwned(i) && (e = this.Data.GetDevelopRoleData()
                    .IsRoleNeedBreakUp(), (t = new RoleViewViewModel_1.RoleViewViewModel(i, !
                        UiSceneManager_1.UiSceneManager.HasRoleSystemRoleActor()))
                    .FadeInCurveId = "RoleFadeInCurve", t.FadeOutCurveId = "RoleFadeOutCurve", t
                    .NeedShowOnViewPlayingStartSequence = !0, t.NeedHideOnViewPlayingCloseSequence = !0, t
                    .RoleStatePlayContextOnShow = void 0, t.RoleStatePlayContextOnHide = void 0, e ?
                    ControllerHolder_1.ControllerHolder.RoleController.OpenRoleViewByViewModel(
                        "RoleBreachView", t) : ControllerHolder_1.ControllerHolder.RoleController
                    .OpenRoleViewByViewModel("RoleLevelUpView", t), ControllerHolder_1.ControllerHolder
                    .RoleController.LogRoleDevelopClick(i, 1, 1, 3))
            }, this.PVp = () => !1, this.Bqe = () => {
                return new RoleDevelopProjectMaterialItem_1.RoleDevelopProjectMaterialItem
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIButtonComponent],
            [7, UE.UIItem],
            [8, UE.UIVerticalLayout],
            [9, UE.UIItem],
            [10, UE.UIText]
        ], this.BtnBindInfo = [
            [6, this.U1d]
        ]
    }
    OnStart() {
        this.Qvd(), this.Oa1(), this.dAn()
    }
    Qvd() {
        this.Wvd = new SmallItemGrid_1.SmallItemGrid, this.Wvd.Initialize(this.GetItem(0)
                .GetOwner()), this.Wvd.BindOnCanExecuteChange(this.PVp), this.Wvd.SetExtendToggleEnable(!1),
            this.Wvd.SetToggleInteractive(!1)
    }
    Oa1() {
        this.vpm = new ButtonItem_1.ButtonItem(this.GetItem(4)), this.vpm.SetLocalTextNew(
            "RoleProject_Button01"), this.vpm.SetFunction(this.i9i), this.ypm = new ButtonItem_1.ButtonItem(
            this.GetItem(5)), this.ypm.SetLocalTextNew("RoleProject_Button01"), this.ypm.SetFunction(this
            .i9i)
    }
    dAn() {
        this.s4e = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(8), this.Bqe)
    }
    OnCommonItemCountAnyChange(e) {
        for (const t of this.s4e.GetLayoutItemList()) t.HasItem(e) && t.RefreshSelf()
    }
    OnRefreshView(e) {
        RoleDevelopUtil_1.RoleDevelopUtil.IsProspectRole(this.Data.GetId()) ? this.UVp() : this.AVp()
    }
    UVp() {
        var e = this.Data.GetId(),
            t = this.Data.GetDevelopRoleData(),
            i = this.Data.GetProjectData(),
            o = {
                Type: 6,
                Data: this.Data,
                RoleId: e
            },
            o = (this.Wvd.Apply(o), this.GetText(1)
                .SetText(t.GetName()), this.GetItem(3)
                .SetUIActive(!1), this.GetText(2)
                .SetUIActive(!0), RoleDevelopUtil_1.RoleDevelopUtil.GetHotRoleGachaIds(e, !0)),
            t = (this.GetButton(6)
                .RootUIComp.SetUIActive(0 < o.length), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2),
                    "RoleProject_TargetLevel", i.GetRoleTargetLevel()), i.GetRoleDevelopProjectViewItems());
        this.s4e.RefreshByData(t)
    }
    AVp() {
        const i = this.Data.GetId();
        var e = this.Data.GetProjectData(),
            t = e.GetRoleTargetLevel(),
            o = ModelManager_1.ModelManager.RoleModel.IsRoleOwned(i),
            r = this.GetText(2),
            l = this.GetText(10),
            s = this.GetItem(4),
            a = this.GetItem(5),
            n = this.GetItem(7),
            h = (this.GetText(1)
                .SetText(this.Data.GetDevelopRoleData()
                    .GetName()), this.GetItem(3)
                .SetUIActive(!0), RoleDevelopUtil_1.RoleDevelopUtil.GetHotRoleGachaIds(i, !0)),
            h = (this.GetButton(6)
                .RootUIComp.SetUIActive(0 < h.length), e.GetRoleDevelopProjectViewItems());
        if (h.forEach(e => {
                var t = roleDevelopMaterialTypeToLogSubPageMap[e.GroupItem.Type];
                t && (e.LogSubPage = t, e.LogRoleId = i, e.LogMainPage = 1)
            }), this.s4e.RefreshByData(h), o) {
            e = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(i), h = e.GetLevelData(), o = h
        .GetLevel();
            const _ = {
                Type: 2,
                ItemConfigId: e.GetDataId(),
                SkinId: e.GetRoleSkinId(),
                BottomTextId: "Text_LevelShow_Text",
                BottomTextParameter: [o],
                Data: this.Data,
                ElementId: e.GetElementInfo()
                    .Id
            };
            this.Wvd.Apply(_);
            e = t <= o, o = h.GetRoleIsMaxLevel();
            e && o ? (r.SetUIActive(!1), s.SetUIActive(!1), a.SetUIActive(!1), n.SetUIActive(!0), LguiUtil_1
                .LguiUtil.SetLocalTextNew(l, "RoleProject_Tips06")) : (r.SetUIActive(!0), n.SetUIActive(!1),
                e ? LguiUtil_1.LguiUtil.SetLocalTextNew(r, "RoleProject_Tips04") : LguiUtil_1.LguiUtil
                .SetLocalTextNew(r, "RoleProject_TargetLevel", t), this.DVp())
        } else {
            r.SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(r, "RoleProject_TargetLevel", t), s
                .SetUIActive(!1), a.SetUIActive(!1), LguiUtil_1.LguiUtil.SetLocalTextNew(l,
                    "RoleProject_Tips07");
            h = RoleDevelopUtil_1.RoleDevelopUtil.IsCurrentVersionProspectRoleInProspect(i);
            if (n.SetUIActive(!h), h) {
                const _ = {
                    Type: 6,
                    Data: this.Data,
                    RoleId: i
                };
                this.Wvd.Apply(_)
            } else {
                o = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(i);
                const _ = {
                    Type: 2,
                    ItemConfigId: i,
                    Data: this.Data,
                    ElementId: o.ElementId
                };
                this.Wvd.Apply(_)
            }
        }
    }
    DVp() {
        var e = this.Data.GetId(),
            t = this.Data.GetDevelopRoleData(),
            i = this.Data.GetProjectData(),
            t = t.IsRoleNeedBreakUp();
        if (t && 4 === ModelManager_1.ModelManager.RoleModel.GetRoleBreachState(e)) return void this.xVp(!1,
            "RoleProject_Button02");
        t = i.GetRoleDevelopNeedItems(), e = RoleDevelopUtil_1.RoleDevelopUtil
            .CheckIsAllNeedItemsEnoughOrCanBeFilled(t);
        this.xVp(e, "RoleProject_Button01")
    }
    xVp(e, t) {
        this.vpm.SetUiActive(!e), this.ypm.SetUiActive(e), (e ? this.ypm : this.vpm)
            .SetLocalTextNew(t)
    }
}
exports.RoleDevelopProjectRolePanel = RoleDevelopProjectRolePanel;
//# sourceMappingURL=RoleDevelopProjectRolePanel.js.map
