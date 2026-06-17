"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDevelopProjectWeaponRecommendListItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    SortViewData_1 = require("../../../Common/FilterSort/Sort/Model/SortViewData"),
    SmallItemGrid_1 = require("../../../Common/SmallItemGrid/SmallItemGrid"),
    SkipTaskManager_1 = require("../../../SkipInterface/SkipTaskManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    RoleDevelopUtil_1 = require("../RoleDevelopUtil");
class RoleDevelopProjectWeaponRecommendListItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.GVp = void 0, this.fOe = void 0, this.WVp = void 0, this
            .ot0 = (e, t, i) => !1, this.y8i = () => {
                var e;
                this.Pe && 0 < (e = this.KVp(this.Pe.RecommendWeaponId))
                    .length && UiManager_1.UiManager.OpenView("GachaMainView", e[0])
            }, this.TyC = () => {
                this.Pe && ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(this.Pe
                    .RecommendWeaponId)
            }, this.IOe = () => {
                var e;
                this.Pe && (e = this.Pe, ModelManager_1.ModelManager.RoleModel.IsRoleOwned(this.Pe
                        .DevelopRoleId) ? this.QVp() : this.XVp(), e.LogRoleId) && e.LogMainPage && e
                    .LogSubPage && ControllerHolder_1.ControllerHolder.RoleController.LogRoleDevelopClick(e
                        .LogRoleId, e.LogMainPage, e.LogSubPage)
            }, this.YVp = () => {
                var e;
                this.Pe && (e = ConfigManager_1.ConfigManager.RoleDevConfig?.GetWeaponJumpGroupConfigByWeaponId(
                        this.Pe.RecommendWeaponId)) && 3 === e.JumpType && SkipTaskManager_1.SkipTaskManager
                    .RunByConfigId(e.JumpPath)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UIButtonComponent],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIText],
            [6, UE.UIItem],
            [7, UE.UIItem]
        ], this.BtnBindInfo = [
            [2, this.y8i]
        ]
    }
    async OnBeforeStartAsync() {
        this.GVp = new SmallItemGrid_1.SmallItemGrid, this.GVp.Initialize(this.GetItem(0)
                .GetOwner()), this.GVp.BindOnCanExecuteChange(this.ot0), this.GVp.BindOnExtendToggleClicked(this
                .TyC), this.fOe = new ButtonItem_1.ButtonItem, await this.fOe.CreateThenShowByActorAsync(this
                .GetItem(3)
                .GetOwner()), this.fOe.SetFunction(this.IOe), this.fOe.SetLocalTextNew("RoleProject_Tips02"),
            this.WVp = new ButtonItem_1.ButtonItem, await this.WVp.CreateThenShowByActorAsync(this.GetItem(6)
                .GetOwner()), this.WVp.SetFunction(this.YVp), this.WVp.SetLocalTextNew("RoleProject_Button04"),
            this.WVp.SetRedDotVisible(!1)
    }
    Refresh(e, t, i) {
        var r = (this.Pe = e)
            .RecommendWeaponId,
            a = ConfigManager_1.ConfigManager.WeaponConfig.GetWeaponConfigByItemId(r),
            o = e.DevelopRoleId,
            n = ModelManager_1.ModelManager.RoleModel.IsRoleOwned(o),
            o = ModelManager_1.ModelManager.WeaponModel.GetWeaponInstanceByRoleId(o),
            o = n && o?.GetItemId() === r,
            s = this.KVp(r),
            l = 0 < ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(r),
            a = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), a.WeaponName), this.GetItem(7)
                .SetUIActive(o), this.GetButton(2)
                .RootUIComp.SetUIActive(!o && 0 < s.length), {
                    Type: 4,
                    ItemConfigId: r,
                    Data: e
                }),
            e = (this.GVp.Apply(a), l && !o ? (this.fOe.SetLocalTextNew(n ? "RoleProject_Button05" :
                "RoleProject_Button06"), this.fOe.SetUiActive(l)) : this.fOe.SetUiActive(!1), this.GetItem(
                4));
        l ? (this.WVp.SetUiActive(!1), e.SetUIActive(!1)) : 0 !== (a = ConfigManager_1.ConfigManager
                .RoleDevConfig.GetWeaponJumpGroupConfigByWeaponId(r))
            .JumpPath ? (this.WVp.SetLocalTextNew(a.PathDescribe), this.WVp.SetUiActive(!0), e.SetUIActive(!
            1)) : (this.WVp.SetUiActive(!1), e.SetUIActive(!0), 0 < s.length ? LguiUtil_1.LguiUtil
                .SetLocalTextNew(this.GetText(5), a.PathDescribe) : LguiUtil_1.LguiUtil.SetLocalTextNew(this
                    .GetText(5), "RoleProject_Access_None"))
    }
    KVp(e) {
        var t = ConfigManager_1.ConfigManager.RoleDevConfig.GetWeaponJumpGroupConfigByWeaponId(e);
        return !t || 1 !== (t = t.JumpType) && 2 !== t ? [] : RoleDevelopUtil_1.RoleDevelopUtil
            .GetHotWeaponGachaIds(e, !0)
    }
    QVp() {
        var e = this.Pe.DevelopRoleId,
            t = this.Pe.RecommendWeaponId,
            i = ModelManager_1.ModelManager.WeaponModel.GetWeaponInstanceByRoleId(e),
            i = ModelManager_1.ModelManager.WeaponModel.GetWeaponListFromReplace(i.GetWeaponConfig()
                .WeaponType),
            r = ConfigManager_1.ConfigManager.SortConfig.GetSortId(3),
            r = ConfigManager_1.ConfigManager.SortConfig.GetSortConfig(r),
            a = new SortViewData_1.SortResultData,
            o = (a.SetConfigId(r.Id), a.SetIsAscending(!1), r.BaseSortList[0]),
            n = ConfigManager_1.ConfigManager.SortConfig.GetSortRuleName(o, r.DataId);
        a.SetSelectBaseSort([o, n]), ModelManager_1.ModelManager.SortModel.SortDataList(i, r.Id, a);
        let s = -1,
            l = -1;
        for (const _ of i)
            if (_.GetConfigId() === t) {
                var h = ModelManager_1.ModelManager.WeaponModel.GetWeaponDataByIncId(_.GetUniqueId());
                if (h) {
                    if (0 === h.GetRoleId()) {
                        l = _.GetUniqueId();
                        break
                    }
                    s < 0 && (s = _.GetUniqueId())
                }
            } l < 0 && (l = s), RoleDevelopUtil_1.RoleDevelopUtil.OpenWeaponReplaceView(e, l)
    }
    XVp() {
        var e = this.Pe.RecommendWeaponId,
            t = ConfigManager_1.ConfigManager.WeaponConfig.GetWeaponConfigByItemId(e),
            t = ModelManager_1.ModelManager.WeaponModel.GetWeaponListFromReplace(t.WeaponType),
            i = ConfigManager_1.ConfigManager.SortConfig.GetSortId(3),
            i = ConfigManager_1.ConfigManager.SortConfig.GetSortConfig(i),
            r = new SortViewData_1.SortResultData,
            a = (r.SetConfigId(i.Id), r.SetIsAscending(!1), i.BaseSortList[0]),
            o = ConfigManager_1.ConfigManager.SortConfig.GetSortRuleName(a, i.DataId);
        r.SetSelectBaseSort([a, o]), ModelManager_1.ModelManager.SortModel.SortDataList(t, i.Id, r);
        let n = void 0;
        for (const s of t)
            if (s.GetConfigId() === e) {
                n = s.GetUniqueId();
                break
            } UiManager_1.UiManager.OpenView("InventoryView", n)
    }
}
exports.RoleDevelopProjectWeaponRecommendListItem = RoleDevelopProjectWeaponRecommendListItem;
//# sourceMappingURL=RoleDevelopProjectWeaponRecommendListItem.js.map
