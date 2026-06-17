"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDevelopOverviewMaterialItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ActivityDoubleRewardController_1 = require(
        "../../../Activity/ActivityContent/DoubleReward/ActivityDoubleRewardController"),
    AdventureGuideController_1 = require("../../../AdventureGuide/AdventureGuideController"),
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    RoleDevelopUtil_1 = require("../RoleDevelopUtil"),
    RoleDevelopProjectMaterialListItem_1 = require("./RoleDevelopProjectMaterialListItem");
class RoleDevelopOverviewMaterialItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.fGt = void 0, this.DLu = void 0, this.mVp = void 0, this.gVp = () =>
            new RoleDevelopProjectMaterialListItem_1.RoleDevelopProjectMaterialListItem, this.IOe = () => {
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
            [5, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        this.DLu = new ButtonItem_1.ButtonItem, await this.DLu.CreateThenShowByActorAsync(this.GetItem(4)
            .GetOwner()), this.DLu.SetFunction(this.IOe), this.mVp = new GenericLayout_1.GenericLayout(this
            .GetHorizontalLayout(2), this.gVp)
    }
    Refresh(e, t, i) {
        this.fGt = e, this.Dke()
    }
    Dke() {
        var e = this.fGt,
            t = e.GroupItem,
            i = ConfigManager_1.ConfigManager.RoleDevConfig.GetTypeManageConfig(t.Type),
            i = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), i.TypeDescribe), RoleDevelopUtil_1
                .RoleDevelopUtil.SortItemsByQuality([...t.Items])),
            i = (this.mVp.RefreshByData(i), this.fVp(e), RoleDevelopUtil_1.RoleDevelopUtil
                .CheckIsItemsHaveUnknownMaterial(t.Items));
        this.DLu.SetUiActive(!i), this.DLu.SetLocalTextNew(i ? "RoleProject_Access_None" :
                "RoleProject_Button03"), this.DLu.SetEnableClick(!i), this.GetItem(7)
            .SetUIActive(i), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(8), "RoleProject_Access_None"),
            this.GetItem(6)
            .SetUIActive(ModelManager_1.ModelManager.RoleDevelopModel.IsItemGroupCanBeSupplemented(t)), this
            .M9p()
    }
    fVp(e) {
        e = e.GroupItem;
        const t = ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevStaticConfig()
            ?.UnknownItemId;
        var i, e = e.Items.some(e => {
                return e.ItemId !== t && 5 === ConfigManager_1.ConfigManager.RoleDevConfig
                    .GetItemJumpGroupConfig(e.ItemId)
                    ?.ItemType
            }),
            r = this.GetText(1);
        e ? (r.SetUIActive(!0), e = ConfigManager_1.ConfigManager.ExchangeRewardConfig.GetExchangeShareConfig(
            1), i = ModelManager_1.ModelManager.ExchangeRewardModel.GetExchangeRewardShareCount(1), i = (e =
                e.MaxCount) - i, LguiUtil_1.LguiUtil.SetLocalText(r, AdventureGuideController_1
                .RECEIVED_COUNT, i + "/" + e)) : r.SetUIActive(!1)
    }
    M9p() {
        var t = this.fGt.GroupItem;
        if (t.Items.every(e => RoleDevelopUtil_1.RoleDevelopUtil.IsUnknownItem(e.ItemId))) this.GetItem(5)
            .SetUIActive(!1);
        else {
            let e = !1;
            for (const r of RoleDevelopUtil_1.RoleDevelopUtil.GetDungeonTypesForMaterial(t.Type)) {
                var i = ActivityDoubleRewardController_1.ActivityDoubleRewardController.GetAdventureUpActivity(
                    r);
                if (i && 0 < i.LeftUpCount) {
                    e = !0;
                    break
                }
                if (ModelManager_1.ModelManager.ActivityRegressModel.IsHasDoubleDrop(r)) {
                    e = !0;
                    break
                }
            }
            this.GetItem(5)
                .SetUIActive(e)
        }
    }
    HasItem(t) {
        return !!this.fGt && this.fGt.GroupItem.Items.some(e => e.ItemId === t)
    }
    RefreshSelf() {
        this.fGt && this.Dke()
    }
}
exports.RoleDevelopOverviewMaterialItem = RoleDevelopOverviewMaterialItem;
//# sourceMappingURL=RoleDevelopOverviewMaterialItem.js.map
