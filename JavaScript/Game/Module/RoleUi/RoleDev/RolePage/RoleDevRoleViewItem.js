"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDevRoleViewItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiViewSequence_1 = require("../../../../Ui/Base/UiViewSequence"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    SmallItemGrid_1 = require("../../../Common/SmallItemGrid/SmallItemGrid"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    RoleController_1 = require("../../RoleController"),
    RoleViewViewModel_1 = require("../../View/ViewData/RoleViewViewModel"),
    RoleDevDetailItem_1 = require("../Item/RoleDevDetailItem"),
    RoleDevController_1 = require("../RoleDevController"),
    RoleDevUtils_1 = require("../RoleDevUtils");
class RoleDevRoleViewItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.UiViewSequence = void 0, this.Wvd = void 0, this.OnClickToggleCallBack =
            void 0, this.CanClickCallBack = void 0, this.pnd = void 0, this.Pe = void 0, this.vpm = void 0, this
            .ypm = void 0, this.vnd = () => {
                return new RoleDevDetailItem_1.RoleDevDetailItem
            }, this.i9i = () => {
                var e = this.Pe.RoleId;
                void 0 !== ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(e) && (RoleDevController_1
                    .RoleDevController.LogRoleDevSubPageClick(e, 1, 1), (e = new RoleViewViewModel_1
                        .RoleViewViewModel(e, !1))
                    .FadeInCurveId = "RoleFadeInCurve", e.FadeOutCurveId = "RoleFadeOutCurve", e
                    .NeedShowOnViewPlayingStartSequence = !0, e.NeedHideOnViewPlayingCloseSequence = !0,
                    this.Pe.IsCanUpgrade ? RoleController_1.RoleController.OpenRoleViewByViewModel(
                        "RoleLevelUpView", e) : this.Pe.IsCanBreach && RoleController_1.RoleController
                    .OpenRoleViewByViewModel("RoleBreachView", e))
            }, this.U1d = () => {
                UiManager_1.UiManager.OpenView("GachaMainView", this.Pe.GachaId)
            }, this.Lke = () => !1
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
    async OnBeforeStartAsync() {
        return this.Qvd(), this.k1d(), this.O1d(), this.q1d(), Promise.resolve()
    }
    OnBeforeCreateImplement() {
        this.UiViewSequence = new UiViewSequence_1.UiBehaviorLevelSequence(this), this.AddUiBehavior(this
            .UiViewSequence)
    }
    Refresh(e) {
        this.Pe = e, this.Kvd(e), this.P5e(e), this.Xvd(e), this.F1d(e), this.V1d(e)
    }
    Kvd(e) {
        if (0 === RoleDevUtils_1.RoleDevUtils.GetRoleTypeTagByRoleId(e.RoleId)) {
            const s = {
                Type: 6,
                Data: e,
                RoleId: e.RoleId
            };
            void this.Wvd.Apply(s)
        } else {
            var t = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(e.RoleId),
                i = ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(e.RoleId)
                ?.GetRoleSkinId() ?? 0,
                o = e.RoleLevel;
            const s = {
                Type: 2,
                ItemConfigId: e.RoleId,
                SkinId: i,
                BottomTextId: "Text_LevelShow_Text",
                BottomTextParameter: [o],
                ElementId: t.ElementId,
                Data: e
            };
            this.Wvd.Apply(s)
        }
    }
    P5e(e) {
        this.GetText(1)
            .SetText(e.RoleName)
    }
    Xvd(e) {
        this.GetButton(6)
            .RootUIComp.SetUIActive(e.IsCall)
    }
    F1d(e) {
        this.H1d(e)
    }
    V1d(e) {
        this.pnd.RefreshByData(e.DetailItems)
    }
    H1d(e) {
        this.GetItem(3)
            .SetUIActive(!0), void 0 !== ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(e.RoleId) ? e
            .RoleLevel !== e.RoleGoalUpgradeLevel || e.RoleLevelIsMax ? e.RoleLevelIsMax ? (this.GetText(2)
                .SetUIActive(!1), this.GetItem(4)
                ?.SetUIActive(!1), this.GetItem(5)
                ?.SetUIActive(!1), this.GetItem(7)
                .SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(10), "RoleProject_Tips06")) :
            (this.GetText(2)
                .SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2),
                    "RoleProject_TargetLevel", [e.RoleGoalUpgradeLevel]), this.Awm(e), this.GetItem(7)
                ?.SetUIActive(!1)) : (this.GetText(2)
                .SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), "RoleProject_Tips04"),
                this.Awm(e), this.GetItem(7)
                ?.SetUIActive(!1)) : (this.GetText(2)
                .SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2),
                    "RoleProject_TargetLevel", [e.RoleGoalUpgradeLevel]), this.GetItem(4)
                ?.SetUIActive(!1), this.GetItem(5)
                ?.SetUIActive(!1), this.GetItem(7)
                ?.SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(10), "RoleProject_Tips07")),
            e.IsForecast && (this.GetItem(3)
                .SetUIActive(!1), this.GetText(2)
                .SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2),
                    "RoleProject_TargetLevel", [e.RoleGoalUpgradeLevel]))
    }
    Awm(e) {
        !ModelManager_1.ModelManager.RoleModel.GetRoleNeedBreakUp(e.RoleId) || 4 !== ModelManager_1.ModelManager
            .RoleModel.GetRoleBreachState(e.RoleId) ? this.$xm(e) : (this.GetItem(4)
                .SetUIActive(!0), this.GetItem(5)
                .SetUIActive(!1), this.vpm?.SetLocalTextNew("RoleProject_Button02"))
    }
    $xm(e) {
        (e.IsAllMaterialEnough ? (this.GetItem(4)
            .SetUIActive(!1), this.GetItem(5)
            .SetUIActive(!0), this.ypm) : (this.GetItem(4)
            .SetUIActive(!0), this.GetItem(5)
            .SetUIActive(!1), this.vpm))
        ?.SetLocalTextNew("RoleProject_Button01")
    }
    Qvd() {
        this.Wvd = new SmallItemGrid_1.SmallItemGrid, this.Wvd.Initialize(this.GetItem(0)
                .GetOwner()), this.Wvd.BindOnCanExecuteChange(this.Lke), this.Wvd.SetExtendToggleEnable(!1),
            this.Wvd.SetToggleInteractive(!1)
    }
    k1d() {
        this.pnd = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(8), this.vnd)
    }
    O1d() {
        this.vpm = new ButtonItem_1.ButtonItem(this.GetItem(4)), this.vpm.SetLocalTextNew(
            "RoleProject_Button01"), this.vpm.SetFunction(() => {
            this.i9i()
        })
    }
    q1d() {
        this.ypm = new ButtonItem_1.ButtonItem(this.GetItem(5)), this.ypm.SetLocalTextNew(
            "RoleProject_Button01"), this.ypm.SetFunction(() => {
            this.i9i()
        })
    }
}
exports.RoleDevRoleViewItem = RoleDevRoleViewItem;
//# sourceMappingURL=RoleDevRoleViewItem.js.map
