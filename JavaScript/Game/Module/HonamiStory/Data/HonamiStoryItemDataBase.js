"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.HonamiStoryItemDataBase = void 0;
const ConfigManager_1 = require("../../../Manager/ConfigManager");
HonamiStoryDefine_1 = require("../HonamiStoryDefine");
class HonamiStoryItemDataBase
{

    constructor()
    {

        this._Xe = 0;
        this.ETt = 0;
        this.l4i = 2;
        this.Position = 0;
        this.QualityId = -1;
        this.SubType = -1;
        this.SellPrice = -1;
        this.IsCross = !1;
        this.OldCross = !1;
        this.IsDragCross = !1;
        this.FillPositionList = [];
        this.BackpackWidth = 0;
        this.FuncValue = 0;
        this.IsSelected = !1;
        this.BaseWidth = -1;
        this.BaseHeight = -1;
        this.IsNewInBackpack = !1
    }
    Init(t)
    {

        this._Xe = t.b9n;
        this.ETt = t.A$d;
        this.FuncValue = t.Vws;
        t = this.GetBaseConfig(this.ETt);
        this.l4i = t.ItemType
    }
    IsLock()
    {

        return 0 < (1 & this.FuncValue)
    }
    SetIsLock(t)
    {

        this.FuncValue = t ? 1 | this.FuncValue : -2 & this.FuncValue
    }
    GetBaseConfig(t)
    {

        return ConfigManager_1.ConfigManager.HonamiStoryConfig.GetHonamiStoryItem(this.ETt)
    }
    UpdatePositionInfo(t)
    {

        void 0 === t ? (this.Position = -1; this.IsCross = !1; this.IsDragCross = !1) : (this.Position = t.l9_; this.IsCross = t.Gmd; this.IsDragCross = this.IsCross);
        this.FillPositionList.length = 0
    }
    Ifd()
    {

        this.FillPositionList = this.GetGridFillPositionByPosition(this.Position; this.IsCross)
    }
    SetBackpackWidth(t)
    {

        this.BackpackWidth = t
    }
    GetItemId()
    {

        return this.ETt
    }
    GetIncId()
    {

        return this._Xe
    }
    GetName()
    {

        return this.GetBaseConfig(this.ETt).Name
    }
    GetQuality()
    {

        var t;
        return -1 === this.QualityId && (t = this.GetBaseConfig(this.ETt); this.QualityId = t.QualityId);
        this.QualityId
    }
    GetQualityConfig()
    {

        var t = this.GetBaseConfig(this.ETt);
        return ConfigManager_1.ConfigManager.HonamiStoryConfig.GetHonamiStoryQuality(t.QualityId)
    }
    GetDesc()
    {

        return this.GetBaseConfig(this.ETt).AttributesDescription
    }
    GetItemType()
    {

        return this.l4i
    }
    GetSellPrice()
    {

        var t;
        return -1 === this.SellPrice && (t = this.GetBaseConfig(this.ETt); this.SellPrice = t.SellPrice);
        this.SellPrice
    }
    GetItemTypeText()
    {

        return HonamiStoryDefine_1.honamiItemTypeMap.get(this.l4i) ?? ""
    }
    GetSubType()
    {

        var t;
        return -1 === this.SubType && (t = this.GetBaseConfig(this.ETt); this.SubType = t.SubType);
        this.SubType
    }
    GetPosition()
    {

        return this.Position
    }
    GetIsCross()
    {

        return this.IsCross
    }
    GetIsDragCross()
    {

        return this.IsDragCross
    }
    SetIsDragCross(t)
    {

        this.IsDragCross = t
    }
    GetOldCross()
    {

        return this.OldCross
    }
    SetOldCross(t)
    {

        this.OldCross = t
    }
    GetGridHeight()
    {

        var t;
        return -1 !== this.BaseWidth && -1 !== this.BaseHeight || (t = this.GetBaseConfig(this.ETt); this.BaseWidth = t.GridOccupy[0]; this.BaseHeight = t.GridOccupy[1]);
        this.IsCross ? this.BaseWidth : this.BaseHeight
    }
    GetGridWidth()
    {

        var t;
        return -1 !== this.BaseWidth && -1 !== this.BaseHeight || (t = this.GetBaseConfig(this.ETt); this.BaseWidth = t.GridOccupy[0]; this.BaseHeight = t.GridOccupy[1]);
        this.IsCross ? this.BaseHeight : this.BaseWidth
    }
    GetBaseGridHeight(t)
    {

        var i;
        return -1 !== this.BaseWidth && -1 !== this.BaseHeight || (i = this.GetBaseConfig(this.ETt); this.BaseWidth = i.GridOccupy[0]; this.BaseHeight = i.GridOccupy[1]), t ? this.BaseWidth : this.BaseHeight
    }
    GetBaseGridWidth(t)
    {

        var i;
        return -1 !== this.BaseWidth && -1 !== this.BaseHeight || (i = this.GetBaseConfig(this.ETt); this.BaseWidth = i.GridOccupy[0]; this.BaseHeight = i.GridOccupy[1]), t ? this.BaseHeight : this.BaseWidth
    }
    GetRow()
    {

        return Math.floor(this.GetPosition() / this.BackpackWidth)
    }
    GetColumn()
    {

        return this.GetPosition() % this.BackpackWidth
    }
    GetGridFillPositionList()
    {

        return this.FillPositionList.length <= 0 && this.Ifd();
        this.FillPositionList
    }
    GetGridFillPositionByPosition(s, h)
    {

        var e = [];
        for (let i = 0; i < this.GetBaseGridWidth(h); i++)
            for (let t = 0; t < this.GetBaseGridHeight(h); t++) e.push(s + i + t * this.BackpackWidth);
        return e
    }
    GetIconTexture()
    {

        return this.GetBaseConfig(this.ETt).Icon
    }
    GetIconBackpack()
    {

        return this.GetBaseConfig(this.ETt).IconBackpack
    }
    GetIsSelected()
    {

        return this.IsSelected
    }
    SetIsSelected(t)
    {

        this.IsSelected = t
    }
    GetNewInBackpack()
    {

        return this.IsNewInBackpack
    }
    SetNewInBackpack(t)
    {

        this.IsNewInBackpack = t
    }
    GetTransPosIndex(t)
    {

        var i = this.IsDragCross;
        s = Math.floor(t / this.GetBaseGridHeight(i));
        return t % this.GetBaseGridHeight(i) * this.GetBaseGridWidth(i) + s
    }
}
exports.HonamiStoryItemDataBase = HonamiStoryItemDataBase;
//# sourceMappingURL=HonamiStoryItemDataBase.js.map
