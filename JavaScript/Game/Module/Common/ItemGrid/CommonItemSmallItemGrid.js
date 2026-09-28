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
        this.ShowReceivedCallBack = void 0;
        this.ShowReceivableCallBack = void 0
    }
    OnRefresh(e, i, t)
    {
        this.Refresh(e)
    }
    Refresh(e)
    {
        var i = e[0];
        t = e[1];
        i = (this.ConfigId = i.ItemId, ConfigManager_1.ConfigManager.InventoryConfig.GetItemDataTypeByConfigId(this.ConfigId));
        if (1 === i)
        {
            var s = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(this.ConfigId);
            const o = {
                Data: e,
                ElementId: s.ElementId,
                Type: 2,
                ItemConfigId: this.ConfigId,
                BottomText: 1 < t ? "x" + t : 0 < t ? "" + t : "",
                QualityId: s.QualityId,
                IsReceivedVisible: this.ShowReceivedCallBack?.(e),
                IsReceivableVisible: this.ShowReceivableCallBack?.(e)
            };
            void this.Apply(o)
        }
        else if (3 === i)
        {
            const o = {
                Data: e,
                Type: 3,
                ItemConfigId: this.ConfigId,
                BottomText: 1 < t ? "x" + t : 0 < t ? "" + t : "",
                IsReceivedVisible: this.ShowReceivedCallBack?.(e),
                IsReceivableVisible: this.ShowReceivableCallBack?.(e)
            };
            void this.Apply(o)
        }
        else if (30 === i)
        {
            const o = {
                Data: e,
                Type: 5,
                ItemConfigId: this.ConfigId,
                BottomText: 1 < t ? "x" + t : 0 < t ? "" + t : "",
                IsReceivedVisible: this.ShowReceivedCallBack?.(e),
                IsReceivableVisible: this.ShowReceivableCallBack?.(e)
            };
            void this.Apply(o)
        }
        else
        {
            const o = {
                Data: e,
                Type: 4,
                ItemConfigId: this.ConfigId,
                BottomText: 1 < t ? "x" + t : 0 < t ? "" + t : "",
                IsReceivedVisible: this.ShowReceivedCallBack?.(e),
                IsReceivableVisible: this.ShowReceivableCallBack?.(e)
            };
            this.Apply(o)
        }
    }
    RefreshByConfigId(e, i, t; s = !1; o = !1)
    {
        this.ConfigId = e;
        e = ConfigManager_1.ConfigManager.InventoryConfig.GetItemDataTypeByConfigId(this.ConfigId);
        if (1 === e)
        {
            var l = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(this.ConfigId);
            const a = {
                Data: t,
                Type: 2,
                ItemConfigId: this.ConfigId,
                BottomText: i && 0 < i ? "" + i : "",
                QualityId: l.QualityId,
                IsReceivedVisible: s
            };
            void this.Apply(a)
        }
        else if (3 === e)
        {
            const a = {
                Data: t,
                Type: 3,
                BottomText: i && 0 < i ? "" + i : "",
                ItemConfigId: this.ConfigId,
                IsReceivedVisible: s
            };
            void this.Apply(a)
        }
        else if (30 === e)
        {
            const a = {
                Data: t,
                Type: 5,
                ItemConfigId: this.ConfigId,
                BottomText: i && 0 < i ? "" + i : "",
                IsReceivedVisible: s
            };
            void this.Apply(a)
        }
        else
        {
            const a = {
                Data: t,
                Type: 4,
                ItemConfigId: this.ConfigId,
                BottomText: i && 0 < i ? "" + i : "",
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
