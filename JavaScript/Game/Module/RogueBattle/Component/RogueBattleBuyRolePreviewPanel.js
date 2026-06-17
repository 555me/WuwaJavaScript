"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RogueBattleBuyRolePreviewPanel = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiAsyncTask_1 = require("../../../Ui/Base/UiAsyncTask"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    ScrollingTipsController_1 = require("../../ScrollingTips/ScrollingTipsController"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    RogueBattleDefine_1 = require("../RogueBattleDefine"),
    RogueBattleBuyRoleStarItem_1 = require("./RogueBattleBuyRoleStarItem"),
    RogueBattleFetterLvUpItem_1 = require("./RogueBattleFetterLvUpItem"),
    RogueBattleShopButton_1 = require("./RogueBattleShopButton"),
    RogueBattleTokenElement_1 = require("./RogueBattleTokenElement");
class RogueBattleBuyRolePreviewPanel extends UiPanelBase_1.UiPanelBase {
    constructor(e) {
        super(), this._Xe = e, this.BackBtnFunc = void 0, this.$be = void 0, this.l01 = void 0, this.Pe =
            void 0, this.ZAt = void 0, this.aho = void 0, this.ilo = () => {
                var e, t = ModelManager_1.ModelManager.MapRogueModel.GetOpData(this._Xe);
                t && ((e = this.Pe.mIc)
                    .qN_ > ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(e.L8n) ?
                    ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(
                        "RogueBattle_BuyItemNotEnough") : t.Select(e.c5n))
            }, this.tlo = () => {
                this.BackBtnFunc?.()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UIHorizontalLayout],
            [3, UE.UIItem],
            [4, UE.UIVerticalLayout],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [7, this.tlo]
        ]
    }
    async OnBeforeStartAsync() {
        var e = [];
        this.aho = new RogueBattleTokenElement_1.RogueBattleTokenElement, e.push(this.aho
                .CreateThenShowByActorAsync(this.GetItem(0)
                    .GetOwner())), this.ZAt = new RogueBattleShopButton_1.RogueBattleShopButton, e.push(this.ZAt
                .CreateThenShowByActorAsync(this.GetItem(6)
                    .GetOwner())), this.$be = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(2),
            () => new RogueBattleBuyRoleStarItem_1.RogueBattleBuyRoleStarItem), this.l01 = new GenericLayout_1
            .GenericLayout(this.GetVerticalLayout(4), () => new RogueBattleFetterLvUpItem_1
                .RogueBattleFetterLvUpItem), await Promise.all(e), this.ZAt.SetFunction(this.ilo)
    }
    Refresh(e) {
        this.Pe = e;
        var t = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(e.mIc.if1);
        if (t) {
            var i = ModelManager_1.ModelManager.RogueBattleModel.GetRoleInfoById(e.mIc.if1);
            const s = t.GetRoleConfig(),
                n = ModelManager_1.ModelManager.RogueBattleModel.MaxRoleStar,
                l = e.mIc.F6n,
                u = i?.F6n ?? 0 + l;
            this.aho.Refresh(s.ElementId, !1, 0), this.GetText(1)
                .SetText(t.GetName());
            i = e.mIc.qN_, t = e.mIc.L8n, e = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(
                e.mIc.L8n), t = (this.ZAt.SetCostItem(t), this.ZAt.SetCostText(i.toString(), e < i),
                new UiAsyncTask_1.UiAsyncTask("RogueBattleBuyRolePreviewPanel.Refresh", async () => {
                    var e = [],
                        t = [];
                    for (let e = 0; e < n; e++) t.push(e < u);
                    e.push(this.$be.RefreshByDataAsync(t));
                    var i = ConfigManager_1.ConfigManager.RogueBattleConfig.GetRogueResBondRole(s
                        .Id);
                    if (i) {
                        var a = [];
                        for (const r of i.BondIds) {
                            var o = {
                                OldRoleBondInfo: ModelManager_1.ModelManager.RogueBattleModel
                                    .GetRoleBondDataById(r),
                                NewRoleBondInfo: ModelManager_1.ModelManager.RogueBattleModel
                                    .GetRoleBondPreviewDataById(r, l),
                                AddStar: l
                            };
                            a.push(o)
                        }
                        a.sort(RogueBattleDefine_1.sortRogueBattleRoleBondUpdateInfo), e.push(this
                            .l01.RefreshByDataAsync(a))
                    }
                    await Promise.all(e), this.Cvu(!0), this.SetActive(!0)
                }));
            this.RunAsyncTask(t)
        }
    }
    Cvu(t) {
        if (this.Pe) {
            var i = ModelManager_1.ModelManager.RogueBattleModel.GetRoleInfoById(this.Pe.mIc.if1),
                e = ModelManager_1.ModelManager.RogueBattleModel.MaxRoleStar,
                a = this.Pe.mIc.F6n,
                i = i?.F6n ?? 0,
                o = Math.min(i + a, e);
            for (let e = i; e < o; e++) this.$be.GetLayoutItemByIndex(e)
                ?.SetPreviewAnimOn(t)
        }
    }
}
exports.RogueBattleBuyRolePreviewPanel = RogueBattleBuyRolePreviewPanel;
//# sourceMappingURL=RogueBattleBuyRolePreviewPanel.js.map
