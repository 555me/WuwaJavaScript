"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDevelopProjectMaterialItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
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
class RoleDevelopProjectMaterialItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.fGt = void 0, this.DLu = void 0, this.mVp = void 0, this.gVp = () =>
            new RoleDevelopProjectMaterialListItem_1.RoleDevelopProjectMaterialListItem, this.IOe = () => {
                var t = this.fGt;
                if (t) {
                    var r = t.GroupItem;
                    if (t.JumpCallback(r), t.LogRoleId && t.LogMainPage && t.LogSubPage) {
                        let e = 3;
                        RoleDevelopUtil_1.RoleDevelopUtil.CheckIsAllNeedItemsEnough(r.Items) || (e =
                            ModelManager_1.ModelManager.RoleDevelopModel.IsItemGroupCanBeSupplemented(r) ?
                            1 : 2), ControllerHolder_1.ControllerHolder.RoleController.LogRoleDevelopClick(t
                            .LogRoleId, t.LogMainPage, t.LogSubPage, e)
                    }
                }
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIHorizontalLayout],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIText],
            [8, UE.UIItem],
            [9, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.DLu = new ButtonItem_1.ButtonItem, await this.DLu.CreateThenShowByActorAsync(this.GetItem(4)
            .GetOwner()), this.DLu.SetFunction(this.IOe), this.mVp = new GenericLayout_1.GenericLayout(this
            .GetHorizontalLayout(2), this.gVp)
    }
    Refresh(e, t, r) {
        this.fGt = e, this.Dke()
    }
    Dke() {
        var e = this.fGt,
            t = e.GroupItem,
            r = ConfigManager_1.ConfigManager.RoleDevConfig.GetTypeManageConfig(t.Type),
            r = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), r.TypeDescribe), RoleDevelopUtil_1
                .RoleDevelopUtil.SortItemsByQuality([...t.Items])),
            r = (this.mVp.RefreshByData(r), this.fVp(e), RoleDevelopUtil_1.RoleDevelopUtil
                .CheckIsItemsHaveUnknownMaterial(t.Items)),
            e = RoleDevelopUtil_1.RoleDevelopUtil.CheckIsAllNeedItemsEnough(t.Items);
        this.GetItem(6)
            .SetUIActive(e && !r), this.DLu.SetUiActive(!r), this.DLu.SetLocalTextNew(r ?
                "RoleProject_Access_None" : "RoleProject_Button03"), this.DLu.SetEnableClick(!r), this.GetItem(
                5)
            .SetUIActive(r), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7), "RoleProject_Access_None"),
            this.GetItem(8)
            .SetUIActive(ModelManager_1.ModelManager.RoleDevelopModel.IsItemGroupCanBeSupplemented(t)), this
            .M9p()
    }
    fVp(e) {
        e = e.GroupItem;
        const t = ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevStaticConfig()
            ?.UnknownItemId;
        var r, e = e.Items.some(e => {
                return e.ItemId !== t && 5 === ConfigManager_1.ConfigManager.RoleDevConfig
                    .GetItemJumpGroupConfig(e.ItemId)
                    ?.ItemType
            }),
            i = this.GetText(1);
        e ? (i.SetUIActive(!0), e = ConfigManager_1.ConfigManager.ExchangeRewardConfig.GetExchangeShareConfig(
            1), r = ModelManager_1.ModelManager.ExchangeRewardModel.GetExchangeRewardShareCount(1), r = (e =
                e.MaxCount) - r, LguiUtil_1.LguiUtil.SetLocalText(i, AdventureGuideController_1
                .RECEIVED_COUNT, r + "/" + e)) : i.SetUIActive(!1)
    }
    M9p() {
        var t = this.fGt.GroupItem;
        if (t.Items.every(e => RoleDevelopUtil_1.RoleDevelopUtil.IsUnknownItem(e.ItemId))) this.GetItem(9)
            .SetUIActive(!1);
        else {
            let e = !1;
            for (const i of RoleDevelopUtil_1.RoleDevelopUtil.GetDungeonTypesForMaterial(t.Type)) {
                var r = ActivityDoubleRewardController_1.ActivityDoubleRewardController.GetAdventureUpActivity(
                    i);
                if (r && 0 < r.LeftUpCount) {
                    e = !0;
                    break
                }
                if (ModelManager_1.ModelManager.ActivityRegressModel.IsHasDoubleDrop(i)) {
                    e = !0;
                    break
                }
            }
            this.GetItem(9)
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
exports.RoleDevelopProjectMaterialItem = RoleDevelopProjectMaterialItem;
//# sourceMappingURL=RoleDevelopProjectMaterialItem.js.map
