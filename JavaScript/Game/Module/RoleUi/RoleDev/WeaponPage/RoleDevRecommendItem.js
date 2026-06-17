"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDevRecommendItem = void 0;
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
    RoleDevUtils_1 = require("../RoleDevUtils");
class RoleDevRecommendItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.fOe = void 0, this.svd = void 0, this.sft = void 0, this.Pe = void 0, this
            .Xlm = 0, this.hJs = () => {
                var t = this.Pe?.WeaponId;
                t && ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(t)
            }, this.y8i = () => {
                this.Pe?.GachaId && this.avd()
            }, this.IOe = () => {
                if (this.Pe) {
                    this.Pe.HasRole ? this.hvd() : this.lvd();
                    let t = 7;
                    switch (this.ItemIndex) {
                        case 0:
                            t = 7;
                            break;
                        case 1:
                            t = 8;
                            break;
                        case 2:
                            t = 9;
                            break;
                        default:
                            t = 7
                    }
                    ControllerHolder_1.ControllerHolder.RoleDevController.LogRoleDevSubPageClick(this.Pe.RoleId,
                        2, t)
                }
            }, this._vd = () => {
                this.Pe?.WeaponJumpGroupConfig && 3 === this.Pe.WeaponJumpGroupConfig.JumpType && this.uvd(this
                    .Pe.WeaponJumpGroupConfig.JumpPath)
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
        this.fOe = new ButtonItem_1.ButtonItem, this.svd = new ButtonItem_1.ButtonItem, this.sft =
            new SmallItemGrid_1.SmallItemGrid, this.sft.Initialize(this.GetItem(0)
                .GetOwner()), this.sft.BindOnExtendToggleClicked(this.hJs), await Promise.all([this.fOe
                .CreateThenShowByActorAsync(this.GetItem(3)
                    .GetOwner()), this.svd.CreateThenShowByActorAsync(this.GetItem(6)
                    .GetOwner())
            ])
    }
    OnStart() {
        this.Vhd(), this.GPd()
    }
    Vhd() {
        this.GetItem(4)
            ?.SetUIActive(!1), this.GetItem(7)
            ?.SetUIActive(!1)
    }
    GPd() {
        this.fOe.SetFunction(this.IOe), this.fOe.SetLocalTextNew("RoleProject_Tips02"), this.svd.SetFunction(
            this._vd), this.svd.SetLocalTextNew("RoleProject_Button04"), this.svd.SetRedDotVisible(!1)
    }
    Refresh(t, e, i) {
        this.Pe = t, this.Xlm = i, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), t.WeaponName), this.PKt(
            t)
    }
    get ItemIndex() {
        return this.Xlm
    }
    PKt(t) {
        this.GetItem(7)
            ?.SetUIActive(t.IsEquipped), this.GetButton(2)
            .RootUIComp.SetUIActive(!t.IsEquipped && t.IsCall), this.o9i(t), this.cvd(t), this.ssc(t)
    }
    ssc(t) {
        t = {
            Type: 4,
            ItemConfigId: ConfigManager_1.ConfigManager.WeaponConfig.GetWeaponConfigByItemId(t.WeaponId)
                .ItemId,
            Data: t
        };
        this.sft.Apply(t)
    }
    o9i(t) {
        this.fOe && (t.IsObtained && !t.IsEquipped ? (t = t.HasRole ? "RoleProject_Button05" :
                "RoleProject_Button06", this.fOe.SetLocalTextNew(t), t = ModelManager_1.ModelManager
                .InventoryModel.GetItemCountByConfigId(this.Pe.WeaponId), this.fOe.SetUiActive(0 < t)) :
            this.fOe.SetUiActive(!1))
    }
    cvd(t) {
        var e = this.GetItem(4);
        0 < ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(t.WeaponId) ? (this.svd
            .SetUiActive(!1), e.SetUIActive(!1)) : 0 !== t.WeaponJumpGroupConfig.JumpPath ? (this.svd
            .SetLocalTextNew(t.WeaponJumpGroupConfig.PathDescribe), this.svd.SetUiActive(!0), e.SetUIActive(
                !1)) : (this.svd.SetUiActive(!1), e.SetUIActive(!0), t.IsCall || 1 !== t
            .WeaponJumpGroupConfig.JumpType ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), t
                .WeaponJumpGroupConfig.PathDescribe) : LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5),
                "RoleProject_Access_None"))
    }
    hvd() {
        var t = ModelManager_1.ModelManager.WeaponModel.GetWeaponInstanceByRoleId(this.Pe.RoleId),
            t = ModelManager_1.ModelManager.WeaponModel.GetWeaponListFromReplace(t.GetWeaponConfig()
                .WeaponType),
            e = ConfigManager_1.ConfigManager.SortConfig.GetSortId(3),
            e = ConfigManager_1.ConfigManager.SortConfig.GetSortConfig(e),
            i = new SortViewData_1.SortResultData,
            r = (i.SetConfigId(e.Id), i.SetIsAscending(!1), e.BaseSortList[0]),
            a = ConfigManager_1.ConfigManager.SortConfig.GetSortRuleName(r, e.DataId);
        i.SetSelectBaseSort([r, a]), ModelManager_1.ModelManager.SortModel.SortDataList(t, e.Id, i);
        let s = -1,
            o = -1;
        for (const h of t)
            if (h.GetConfigId() === this.Pe.WeaponId) {
                var n = ModelManager_1.ModelManager.WeaponModel.GetWeaponDataByIncId(h.GetUniqueId());
                if (n) {
                    if (0 === n.GetRoleId()) {
                        o = h.GetUniqueId();
                        break
                    }
                    s < 0 && (s = h.GetUniqueId())
                }
            } o < 0 && (o = s), RoleDevUtils_1.RoleDevUtils.OpenWeaponReplaceView(this.Pe.RoleId, o)
    }
    lvd() {
        var t = ConfigManager_1.ConfigManager.WeaponConfig.GetWeaponConfigByItemId(this.Pe.WeaponId),
            t = ModelManager_1.ModelManager.WeaponModel.GetWeaponListFromReplace(t.WeaponType),
            e = ConfigManager_1.ConfigManager.SortConfig.GetSortId(3),
            e = ConfigManager_1.ConfigManager.SortConfig.GetSortConfig(e),
            i = new SortViewData_1.SortResultData,
            r = (i.SetConfigId(e.Id), i.SetIsAscending(!1), e.BaseSortList[0]),
            a = ConfigManager_1.ConfigManager.SortConfig.GetSortRuleName(r, e.DataId);
        i.SetSelectBaseSort([r, a]), ModelManager_1.ModelManager.SortModel.SortDataList(t, e.Id, i);
        let s = void 0;
        for (const o of t)
            if (o.GetConfigId() === this.Pe.WeaponId) {
                s = o.GetUniqueId();
                break
            } UiManager_1.UiManager.OpenView("InventoryView", s)
    }
    uvd(t) {
        this.jEd(t)
    }
    jEd(t, e) {
        SkipTaskManager_1.SkipTaskManager.RunByConfigId(t, e)
    }
    avd() {
        UiManager_1.UiManager.OpenView("GachaMainView", this.Pe.GachaId)
    }
}
exports.RoleDevRecommendItem = RoleDevRecommendItem;
//# sourceMappingURL=RoleDevRecommendItem.js.map
