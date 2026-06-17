"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDevelopProjectPhantomVisionSuitListItem = void 0;
const ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    LoopScrollSmallItemGrid_1 = require("../../../Common/SmallItemGrid/LoopScrollSmallItemGrid");
class RoleDevelopProjectPhantomVisionSuitListItem extends LoopScrollSmallItemGrid_1.LoopScrollSmallItemGrid {
    constructor() {
        super(...arguments), this.fGt = void 0
    }
    OnRefresh(e, o, r) {
        (this.fGt = e)
        .RewardData ? this.sqe(e.RewardData) : e.MonsterData && this.$hd(e.MonsterData)
    }
    sqe(e) {
        ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(e.ItemId) && (e = {
            Type: 4,
            Data: e,
            BottomText: 0 === e.Count ? "" : e.Count.toString(),
            ItemConfigId: e.ItemId
        }, this.Apply(e))
    }
    $hd(o) {
        var r = void 0 !== ModelManager_1.ModelManager.HandBookModel.GetHandBookInfo(1, o.MonsterId),
            e = ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(o.RoleId),
            t = e?.GetPhantomData()
            ?.GetDataMap();
        let a = 0;
        if (t)
            for (var [, i] of t)
                if (i?.GetConfig()
                    .MonsterId === o.MonsterId) {
                    a = e?.GetRoleId();
                    break
                } t = ConfigManager_1.ConfigManager.CalabashConfig.GetCalabashDevelopRewardByMonsterId(o
            .MonsterId);
        if (t) {
            let e = void 0;
            0 < o.QualityId && (l = ModelManager_1.ModelManager.PhantomBattleModel
                .GetPhantomItemIdArrayByMonsterId(o.MonsterId), e = l[o.QualityId - 1]);
            var l = {
                Data: o,
                Type: 3,
                ItemConfigId: e,
                BottomText: "",
                IsNotFoundVisible: !r,
                MonsterId: t.MonsterInfoId,
                IconHidden: !r
            };
            l.VisionRoleHeadInfo = a, this.Apply(l)
        }
    }
    OnExtendToggleClicked() {
        var e = this.fGt;
        e && (e.RewardData ? ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(e
                .RewardData.ItemId) : e.MonsterData && ControllerHolder_1.ControllerHolder
            .AdventureGuideController.TryJumpToTargetViewByMonsterId(e.MonsterData.MonsterId))
    }
    OnCanExecuteChange() {
        return !1
    }
}
exports.RoleDevelopProjectPhantomVisionSuitListItem = RoleDevelopProjectPhantomVisionSuitListItem;
//# sourceMappingURL=RoleDevelopProjectPhantomVisionSuitListItem.js.map
