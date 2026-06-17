"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CommonItemSmallItemGrid = void 0;
const ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
LoopScrollSmallItemGrid_1 = require("../SmallItemGrid/LoopScrollSmallItemGrid");
class CommonItemSmallItemGrid extends LoopScrollSmallItemGrid_1.LoopScrollSmallItemGrid
{
    constructor()
    {
        super(...arguments);
        this.ConfigId = 0;
        this.thl = !0;
        this.ShowReceivedCallBack = void 0
    }
    OnRefresh(e, t, i)
    {
        this.Refresh(e)
    }
    Refresh(e)
    {
        var t = e[0];
        i = e[1];
        t = (this.ConfigId = t.ItemId, ConfigManager_1.ConfigManager.InventoryConfig.GetItemDataTypeByConfigId(this.ConfigId));
        if (1 === t)
        {
            var s = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(this.ConfigId);
            const o = {
                Data: e,
                ElementId: s.ElementId,
                Type: 2,
                ItemConfigId: this.ConfigId,
                BottomText: 0 < i ? "" + i : "",
                QualityId: s.QualityId,
                IsReceivedVisible: this.ShowReceivedCallBack?.(e)
            };
            void this.Apply(o)
        }
        else if (3 === t)
        {
            const o = {
                Data: e,
                Type: 3,
                ItemConfigId: this.ConfigId,
                BottomText: 0 < i ? "" + i : "",
                IsReceivedVisible: this.ShowReceivedCallBack?.(e)
            };
            void this.Apply(o)
        }
        else if (28 === t)
        {
            const o = {
                Data: e,
                Type: 5,
                ItemConfigId: this.ConfigId,
                BottomText: 0 < i ? "" + i : "",
                IsReceivedVisible: this.ShowReceivedCallBack?.(e)
            };
            void this.Apply(o)
        }
        else
        {
            const o = {
                Data: e,
                Type: 4,
                ItemConfigId: this.ConfigId,
                BottomText: 0 < i ? "" + i : "",
                IsReceivedVisible: this.ShowReceivedCallBack?.(e)
            };
            this.Apply(o)
        }
    }
    RefreshByConfigId(e, t, i; s = !1; o = !1)
    {
        this.ConfigId = e;
        e = ConfigManager_1.ConfigManager.InventoryConfig.GetItemDataTypeByConfigId(this.ConfigId);
        if (1 === e)
        {
            var l = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(this.ConfigId);
            const a = {
                Data: i,
                Type: 2,
                ItemConfigId: this.ConfigId,
                BottomText: t && 0 < t ? "" + t : "",
                QualityId: l.QualityId,
                IsReceivedVisible: s
            };
            void this.Apply(a)
        }
        else if (3 === e)
        {
            const a = {
                Data: i,
                Type: 3,
                BottomText: t && 0 < t ? "" + t : "",
                ItemConfigId: this.ConfigId,
                IsReceivedVisible: s
            };
            void this.Apply(a)
        }
        else if (28 === e)
        {
            const a = {
                Data: i,
                Type: 5,
                ItemConfigId: this.ConfigId,
                BottomText: t && 0 < t ? "" + t : "",
                IsReceivedVisible: s
            };
            void this.Apply(a)
        }
        else
        {
            const a = {
                Data: i,
                Type: 4,
                ItemConfigId: this.ConfigId,
                BottomText: t && 0 < t ? "" + t : "",
                IsReceivedVisible: s,
                IsDoubleRewardVisible: o
            };
            this.Apply(a)
        }
    }
    OnCanExecuteChange()
    {
        return !1
    }
    SetAllowClickBack(e)
    {
        this.thl = e
    }
    OnExtendToggleClicked()
    {
        this.thl && ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(this.ConfigId)
    }
}
exports.CommonItemSmallItemGrid = CommonItemSmallItemGrid;
//# sourceMappingURL=CommonItemSmallItemGrid.js.map
