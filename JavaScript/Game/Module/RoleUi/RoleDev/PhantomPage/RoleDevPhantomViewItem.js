"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDevPhantomViewItem = void 0;
const UE = require("ue"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiViewSequence_1 = require("../../../../Ui/Base/UiViewSequence"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    PhantomUtil_1 = require("../../../Phantom/PhantomUtil"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    RoleDevPhantomHeadItem_1 = require("./RoleDevPhantomHeadItem"),
    RoleDevPhantomSuitItem_1 = require("./RoleDevPhantomSuitItem");
class RoleDevPhantomViewItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.OnClickToggleCallBack = void 0, this.CanClickCallBack = void 0, this
            .OnDevelopCallBack = void 0, this.OnPerfectDevelopCallBack = void 0, this
            .OnChangeFetterGroupSuccessCallBack = void 0, this.Zsd = [], this.lpt = void 0, this.wvd = void 0,
            this.UiViewSequence = void 0, this.Pe = void 0, this.ead = () => new RoleDevPhantomSuitItem_1
            .RoleDevPhantomSuitItem, this.tad = () => {
                ControllerHolder_1.ControllerHolder.RoleDevController.LogRoleDevSubPageClick(this.Pe.RoleId, 3,
                    16);
                ModelManager_1.ModelManager.PhantomBattleModel.CurrentEquipmentSelectIndex = 0;
                var e = ControllerHolder_1.ControllerHolder.PhantomBattleController.GetEquipByIndex(this.Pe
                    .RoleId, 0);
                ModelManager_1.ModelManager.PhantomBattleModel.CurrentSelectUniqueId = e, PhantomUtil_1
                    .PhantomUtil.OpenVisionEquipmentView(this.Pe.RoleId, 0)
            }, this.oad = () => {
                ControllerHolder_1.ControllerHolder.RoleDevController.LogRoleDevSubPageClick(this.Pe.RoleId, 3,
                    17);
                var e = {
                    RoleId: this.Pe.RoleId,
                    IsFromRoleDev: !0,
                    SuccessCallBack: this.iRm,
                    GetSelectedFetterGroupIdCallBack: this.rRm
                };
                UiManager_1.UiManager.OpenView("VisionRecommendView", e)
            }, this.iRm = (e, t) => {
                this.Pe?.RoleDevViewModel?.SetRoleRecommendFetterGroupId(e, t), this
                    .OnChangeFetterGroupSuccessCallBack?.(e, t)
            }, this.rRm = e => this.Pe?.RoleDevViewModel?.GetRoleRecommendFetterGroupId(e) ?? 0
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
            [8, this.oad]
        ]
    }
    async OnBeforeStartAsync() {
        this.nad(), await Promise.all([this.sad(), this.Pvd()])
    }
    OnBeforeCreateImplement() {
        this.UiViewSequence = new UiViewSequence_1.UiBehaviorLevelSequence(this), this.AddUiBehavior(this
            .UiViewSequence)
    }
    async sad() {
        var t = [];
        this.Zsd.length = 0;
        for (let e = 3; e <= 7; e++) {
            var i = new RoleDevPhantomHeadItem_1.RoleDevPhantomHeadItem(e - 3);
            t.push(i.CreateThenShowByActorAsync(this.GetItem(e)
                .GetOwner())), this.Zsd.push(i)
        }
        await Promise.all(t)
    }
    nad() {
        this.lpt = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(9), this.ead)
    }
    Refresh(e) {
        this.Pe = e, void 0 !== ModelManager_1.ModelManager.RoleModel?.GetRoleDataById(e.RoleId) ? (this
            .GetItem(0)
            .SetUIActive(!0), this.Avd(e.SuitDataList), this.had(e.RoleId), this.lad(), this.dGd()) : (this
            .GetItem(0)
            .SetUIActive(!1), this.Avd(e.SuitDataList))
    }
    dGd() {
        var t = this.Zsd.length;
        for (let e = 0; e < t; e++) this.Zsd[e].SetRoleId(this.Pe.RoleId)
    }
    had(e) {
        e = ModelManager_1.ModelManager.RoleModel?.GetRoleDataById(e);
        if (e) {
            var t = ModelManager_1.ModelManager.PhantomBattleModel?.GetCurrentViewShowPhantomList(e),
                i = this.Zsd.length;
            for (let e = 0; e < i; e++) {
                var s = t && t.length > e ? t[e] : void 0;
                this.Zsd[e].UpdateItem(s)
            }
        }
    }
    lad() {
        this.GetItem(2)
            .SetUIActive(!1), this.wvd.SetFunction(this.tad), this.wvd.SetLocalTextNew("RoleProject_Button01")
    }
    Avd(e) {
        this.lpt && this.lpt.RefreshByData(e)
    }
    async Pvd() {
        this.wvd = new ButtonItem_1.ButtonItem, await Promise.all([this.wvd.CreateThenShowByActorAsync(this
            .GetItem(1)
            .GetOwner())])
    }
}
exports.RoleDevPhantomViewItem = RoleDevPhantomViewItem;
//# sourceMappingURL=RoleDevPhantomViewItem.js.map
