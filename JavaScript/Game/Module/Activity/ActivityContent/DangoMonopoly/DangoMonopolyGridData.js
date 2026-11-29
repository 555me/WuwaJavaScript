"use strict";
var __decorate = this && this.__decorate || function (t, i, s, e)
{
    var r;
    o = arguments.length;
    h = o < 3 ? i : null === e ? e = Object.getOwnPropertyDescriptor(i, s) : e;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) h = Reflect.decorate(t, i, s, e);
    else
        for (var n = t.length - 1; 0 <= n; n--)(r = t[n]) && (h = (o < 3 ? r(h) : 3 < o ? r(i, s, h) : r(i, s)) || h);
    return 3 < o && h && Object.defineProperty(i, s, h), h
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoMonopolyGridData = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
Macro_1 = require("../../../../../Core/Preprocessor/Macro");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
DangoManager_1 = require("../../../Dango/DangoLogic/DangoManager");
class DangoMonopolyGridData
{
    constructor(t, i, s)
    {
        this.Id = 0;
        this.GroupId = 0;
        this.Index = 0;
        this.AddPropertyId = 0;
        this.RemovePropertyId = 0;
        this.GridInfo = [];
        this.GridType = 0;
        this.DangoId = 0;
        this.ItemId = 0;
        this.ItemCount = 0;
        this.BelongBoard = void 0;
        this.MoveFinishBuffId = 0;
        this.Id = t;
        this.Index = i;
        this.BelongBoard = s
    }
    static Create(t, i, s)
    {
        i = new DangoMonopolyGridData(t.GridId, i, s);
        return i.AU(t), i
    }
    AU(t)
    {
        switch (this.GroupId = t.GridGroupId; this.AddPropertyId = t.AddPropertyId; this.RemovePropertyId = t.RemovePropertyId; this.GridInfo = t.GridInfo; this.GridType = this.GridInfo[0]; this.GridType)
        {
            case 2:
                this.DangoId = this.GridInfo[1] ?? 0;
                break;
            case 1:
                this.ItemId = this.GridInfo[1] ?? 0;
                this.ItemCount = this.GridInfo[2] ?? 0
        }
    }
    IsGreaterIndex(t)
    {
        return this.Index > t
    }
    IsEqualIndex(t)
    {
        return this.Index === t
    }
    IsLessIndex(t)
    {
        return this.Index < t
    }
    IsExistDango()
    {
        return 2 === this.GridType
    }
    IsExistItem()
    {
        return 1 === this.GridType
    }
    IsExistEmpty()
    {
        return 0 === this.GridType
    }
    GetPosition()
    {
        return this.Index + 1
    }
    GetDangoData()
    {
        if (this.IsExistDango()) return DangoManager_1.DangoManager.GetDangoData(this.DangoId)
    }
    GetAddPropertyConfig()
    {
        if (this.AddPropertyId) return ConfigManager_1.ConfigManager.ActivityDangoMonopolyConfig?.GetProperty(this.AddPropertyId)
    }
    GetAddPropertyType()
    {
        var t = this.GetAddPropertyConfig();
        return t ? t.PropertyInfo[0] : 0
    }
    IsAddPropertyType(t)
    {
        return this.GetAddPropertyType() === t
    }
    PropertyIsDouble()
    {
        return this.IsAddPropertyType(2)
    }
    IsFinish()
    {
        return this.BelongBoard.GetFinishGridNum() >= this.GetPosition()
    }
    IsActiveDouble()
    {
        var t = this.BelongBoard.GetFirstDoubleGrid();
        return !!t && !this.IsLessIndex(t.Index) && !!t.IsFinish()
    }
    GetDangoRunningGridId()
    {
        return this.IsExistDango() && this.IsFinish() ? this.BelongBoard.GetCurrentGridData()?.Id ?? this.Id : this.Id
    }
    UpdateMoveFinishBuffId(t)
    {
        this.MoveFinishBuffId = t
    }
    IsNeedTriggerBuff()
    {
        return 0 < this.GetFireBuffId()
    }
    GetFireBuffId()
    {
        return this.MoveFinishBuffId || this.AddPropertyId || 0
    }
    LogInfo()
    {
        var t = [];
        this.IsExistItem() ? (t.push(["物品Id";
this.ItemId]), t.push(["物品数量";
this.ItemCount])) : this.IsExistDango() && (t.push(["团子Id";
this.DangoId]), t.push(["特性Id";
this.AddPropertyId]));
        this.MoveFinishBuffId && t.push(["移动完成触发特性";
this.MoveFinishBuffId]), Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoMonopoly", 70, "大富翁-格子信息", ["Id";
this.Id], ["Pos";
this.GetPosition()], ["所属棋盘Id";
this.BelongBoard.Id], ...t)
    }
}
__decorate([Macro_1.MethodPruner], DangoMonopolyGridData.prototype, "LogInfo", null);
exports.DangoMonopolyGridData = DangoMonopolyGridData;
//# sourceMappingURL=DangoMonopolyGridData.js.map
