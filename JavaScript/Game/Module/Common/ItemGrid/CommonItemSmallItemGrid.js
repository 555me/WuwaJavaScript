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

            var o = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(this.ConfigId);
            const s = {

                Data: e,
                ElementId: o.ElementId,
                Type: 2,
                ItemConfigId: this.ConfigId,
                BottomText: 0 < i ? "" + i : "",
                QualityId: o.QualityId,
                IsReceivedVisible: this.ShowReceivedCallBack?.(e)
            };
            void this.Apply(s)
        }
        else if (3 === t)
        {

            const s = {

                Data: e,
                Type: 3,
                ItemConfigId: this.ConfigId,
                BottomText: 0 < i ? "" + i : "",
                IsReceivedVisible: this.ShowReceivedCallBack?.(e)
            };
            void this.Apply(s)
        }
        else if (28 === t)
        {

            const s = {

                Data: e,
                Type: 5,
                ItemConfigId: this.ConfigId,
                BottomText: 0 < i ? "" + i : "",
                IsReceivedVisible: this.ShowReceivedCallBack?.(e)
            };
            void this.Apply(s)
        }
        else
        {

            const s = {

                Data: e,
                Type: 4,
                ItemConfigId: this.ConfigId,
                BottomText: 0 < i ? "" + i : "",
                IsReceivedVisible: this.ShowReceivedCallBack?.(e)
            };
            this.Apply(s)
        }
    }
    RefreshByConfigId(e, t, i; o = !1)
    {

        this.ConfigId = e;
        e = ConfigManager_1.ConfigManager.InventoryConfig.GetItemDataTypeByConfigId(this.ConfigId);
        if (1 === e)
        {

            var s = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(this.ConfigId);
            const l = {

                Data: i,
                Type: 2,
                ItemConfigId: this.ConfigId,
                BottomText: t && 0 < t ? "" + t : "",
                QualityId: s.QualityId,
                IsReceivedVisible: o
            };
            void this.Apply(l)
        }
        else if (3 === e)
        {

            const l = {

                Data: i,
                Type: 3,
                BottomText: t && 0 < t ? "" + t : "",
                ItemConfigId: this.ConfigId,
                IsReceivedVisible: o
            };
            void this.Apply(l)
        }
        else if (28 === e)
        {

            const l = {

                Data: i,
                Type: 5,
                ItemConfigId: this.ConfigId,
                BottomText: t && 0 < t ? "" + t : "",
                IsReceivedVisible: o
            };
            void this.Apply(l)
        }
        else
        {

            const l = {

                Data: i,
                Type: 4,
                ItemConfigId: this.ConfigId,
                BottomText: t && 0 < t ? "" + t : "",
                IsReceivedVisible: o
            };
            this.Apply(l)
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
