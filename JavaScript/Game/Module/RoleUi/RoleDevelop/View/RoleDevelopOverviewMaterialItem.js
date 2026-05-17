"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDevelopOverviewMaterialItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ActivityDoubleRewardController_1 = require("../../../Activity/ActivityContent/DoubleReward/ActivityDoubleRewardController"),
    AdventureGuideController_1 = require("../../../AdventureGuide/AdventureGuideController"),
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    RoleDevelopUtil_1 = require("../RoleDevelopUtil"),
    RoleDevelopProjectMaterialListItem_1 = require("./RoleDevelopProjectMaterialListItem");
class RoleDevelopOverviewMaterialItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.fGt = void 0, this.DLu = void 0, this.SGp = void 0, this.MGp = () => new RoleDevelopProjectMaterialListItem_1.RoleDevelopProjectMaterialListItem, this.IOe = () => {
            var e, t = this.fGt;
            t && (e = t.GroupItem, t.JumpCallback(e))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIHorizontalLayout],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [6, UE.UIItem],
            [5, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.DLu = new ButtonItem_1.ButtonItem, await this.DLu.CreateThenShowByActorAsync(this.GetItem(4).GetOwner()), this.DLu.SetFunction(this.IOe), this.SGp = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(2), this.MGp)
    }
    Refresh(e, t, r) {
        var i = (this.fGt = e).GroupItem,
            o = ConfigManager_1.ConfigManager.RoleDevConfig.GetTypeManageConfig(i.Type),
            o = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), o.TypeDescribe), RoleDevelopUtil_1.RoleDevelopUtil.SortItemsByQuality([...i.Items])),
            o = (this.SGp.RefreshByData(o), this.EGp(e), RoleDevelopUtil_1.RoleDevelopUtil.CheckIsItemsHaveUnknownMaterial(i.Items));
        this.DLu.SetUiActive(!o), this.DLu.SetLocalTextNew(o ? "RoleProject_Access_None" : "RoleProject_Button03"), this.DLu.SetEnableClick(!o), this.GetItem(6).SetUIActive(ModelManager_1.ModelManager.RoleDevelopModel.IsItemGroupCanBeSupplemented(i)), this.HNp(i.Type)
    }
    EGp(e) {
        e = e.GroupItem;
        const t = ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevStaticConfig()?.UnknownItemId;
        var r, e = e.Items.some(e => {
                return e.ItemId !== t && 5 === ConfigManager_1.ConfigManager.RoleDevConfig.GetItemJumpGroupConfig(e.ItemId)?.ItemType
            }),
            i = this.GetText(1);
        e ? (i.SetUIActive(!0), e = ConfigManager_1.ConfigManager.ExchangeRewardConfig.GetExchangeShareConfig(1), r = ModelManager_1.ModelManager.ExchangeRewardModel.GetExchangeRewardShareCount(1), r = (e = e.MaxCount) - r, LguiUtil_1.LguiUtil.SetLocalText(i, AdventureGuideController_1.RECEIVED_COUNT, r + "/" + e)) : i.SetUIActive(!1)
    }
    HNp(e) {
        let t = !1;
        for (const i of RoleDevelopUtil_1.RoleDevelopUtil.GetDungeonTypesForMaterial(e)) {
            var r = ActivityDoubleRewardController_1.ActivityDoubleRewardController.GetAdventureUpActivity(i);
            if (r && 0 < r.LeftUpCount) {
                t = !0;
                break
            }
            if (ModelManager_1.ModelManager.ActivityRegressModel.IsHasDoubleDrop(i)) {
                t = !0;
                break
            }
        }
        this.GetItem(5).SetUIActive(t)
    }
}
exports.RoleDevelopOverviewMaterialItem = RoleDevelopOverviewMaterialItem;
//# sourceMappingURL=RoleDevelopOverviewMaterialItem.js.map