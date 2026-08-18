"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RewardItemData = void 0;
const Log_1 = require("../../../../Core/Common/Log");
ConfigManager_1 = require("../../../Manager/ConfigManager");
class RewardItemData
{
    constructor(t, e, i; s = 0)
    {
        this.ConfigId = 0;
        this.UniqueId = 0;
        this.Count = 0;
        this.Lo = void 0;
        this.CJt = void 0;
        this.F0i = 0;
        this.jPt = 0;
        this.Mal = 0;
        this.bQp = void 0;
        this.pDv = !1;
        this.ConfigId = t;
        this.Count = e;
        this.UniqueId = i;
        this.Mal = s;
        e = ConfigManager_1.ConfigManager.InventoryConfig;
        this.Lo = e.GetItemConfigData(t);
        this.Lo ? (this.CJt = e.GetItemTypeConfig(this.Lo.ItemType); this.F0i = this.CJt.SortIndex; this.jPt = this.Lo.QualityId) : Log_1.Log.CheckError() && Log_1.Log.Error("RewardItem", 38, "生成奖励物品数据时，没有在d.道具中找到", ["configId", t])
    }
    GetConfig()
    {
        return this.Lo
    }
    GetTypeSortIndex()
    {
        return this.F0i
    }
    GetQualityId()
    {
        return this.jPt
    }
    GetDropItemType()
    {
        return this.Mal
    }
    SetRoleDevelopStateTagType(t)
    {
        this.bQp = t
    }
    GetRoleDevelopStateTagType()
    {
        return this.bQp
    }
    SetShowTimeFlag(t)
    {
        this.pDv = t
    }
    GetShowTimeFlag()
    {
        return this.pDv
    }
}
exports.RewardItemData = RewardItemData;
//# sourceMappingURL=RewardItemData.js.map
