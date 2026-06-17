"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDevelopProjectPhantomPanel = void 0;
const UE = require("ue"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    PhantomUtil_1 = require("../../../Phantom/PhantomUtil"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    RoleDevelopUtil_1 = require("../RoleDevelopUtil"),
    RoleDevelopProjectBasePanel_1 = require("./RoleDevelopProjectBasePanel"),
    RoleDevelopProjectPhantomItem_1 = require("./RoleDevelopProjectPhantomItem"),
    RoleDevelopProjectPhantomSuitItem_1 = require("./RoleDevelopProjectPhantomSuitItem");
class RoleDevelopProjectPhantomPanel extends RoleDevelopProjectBasePanel_1.RoleDevelopProjectBasePanel {
    constructor() {
        super(...arguments), this.vVp = [], this.wvd = void 0, this.yVp = 0, this.SVp = void 0, this.M7e =
        () => {
                var e;
                this.Data && (e = {
                        RoleId: this.Data.GetId(),
                        IsFromRoleDev: !0,
                        SuccessCallBack: this.eRm,
                        GetSelectedFetterGroupIdCallBack: this.MVp
                    }, UiManager_1.UiManager.OpenView("VisionRecommendView", e), ControllerHolder_1
                    .ControllerHolder.RoleController.LogRoleDevelopClick(this.Data.GetId(), 3, 17))
            }, this.tad = () => {
                var e, t;
                this.Data && (e = this.Data.GetId(), ModelManager_1.ModelManager.PhantomBattleModel
                    .CurrentEquipmentSelectIndex = 0, t = ControllerHolder_1.ControllerHolder
                    .PhantomBattleController.GetEquipByIndex(e, 0), ModelManager_1.ModelManager
                    .PhantomBattleModel.CurrentSelectUniqueId = t, PhantomUtil_1.PhantomUtil
                    .OpenVisionEquipmentView(e, 0), ControllerHolder_1.ControllerHolder.RoleController
                    .LogRoleDevelopClick(e, 3, 16))
            }, this.EVp = () => new RoleDevelopProjectPhantomSuitItem_1.RoleDevelopProjectPhantomSuitItem, this
            .eRm = (e, t) => {
                this.yVp = t, this.IVp()
            }, this.MVp = e => this.yVp
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIButtonComponent],
            [9, UE.UIVerticalLayout],
            [10, UE.UIItem]
        ], this.BtnBindInfo = [
            [8, this.M7e]
        ]
    }
    async OnBeforeStartAsync() {
        this.dAn(), await this.TVp(), await this.Oa1()
    }
    async TVp() {
        var t = [];
        for (let e = 3; e <= 7; e++) {
            var o = new RoleDevelopProjectPhantomItem_1.RoleDevelopProjectPhantomItem;
            t.push(o.CreateThenShowByActorAsync(this.GetItem(e)
                .GetOwner())), this.vVp.push(o)
        }
        await Promise.all(t)
    }
    async Oa1() {
        this.wvd = new ButtonItem_1.ButtonItem, await this.wvd.CreateThenShowByActorAsync(this.GetItem(1)
            .GetOwner()), this.wvd.SetFunction(this.tad), this.wvd.SetLocalTextNew("RoleProject_Button01")
    }
    dAn() {
        this.SVp = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(9), this.EVp)
    }
    OnRefreshView(e) {
        var t, o;
        RoleDevelopUtil_1.RoleDevelopUtil.IsAnyProspectRole(this.Data.GetId()) ? this.RootItem.SetUIActive(!1) :
            (this.RootItem.SetUIActive(!0), t = this.Data.GetDevelopRoleData(), o = this.GetItem(0), this.yVp =
                t.GetRecommendFetterGroupId(), this.IVp(), t.CanDevelopPhantom() ? (o.SetUIActive(!0), this
                    .GetItem(2)
                    .SetUIActive(!1), this.had()) : o.SetUIActive(!1))
    }
    IVp() {
        var e = this.Data.GetDevelopRoleData()
            .GetRecommendPhantomSuits(this.yVp);
        this.SVp.RefreshByData(e)
    }
    had() {
        var t = this.Data,
            o = t.GetDevelopRoleData()
            .GetPhantomIdList();
        for (let e = 0; e < this.vVp.length; e++) this.vVp[e].Refresh(t, o[e] ?? 0, e)
    }
}
exports.RoleDevelopProjectPhantomPanel = RoleDevelopProjectPhantomPanel;
//# sourceMappingURL=RoleDevelopProjectPhantomPanel.js.map
