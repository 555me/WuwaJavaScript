"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.StrengthUnitData = exports.StrengthItemInfo = exports.StrengthItemConfig = void 0;
const Log_1 = require("../../../../Core/Common/Log");
FlyStrengthItem_1 = require("../HudUnit/Strength/FlyStrengthItem");
FlyStrengthItemForMotorcycle_1 = require("../HudUnit/Strength/FlyStrengthItemForMotorcycle");
FlyStrengthItemForQingXiao_1 = require("../HudUnit/Strength/FlyStrengthItemForQingXiao");
MotorcycleStrengthItem_1 = require("../HudUnit/Strength/MotorcycleStrengthItem");
StrengthItem_1 = require("../HudUnit/Strength/StrengthItem");
StrengthItemForAimisi_1 = require("../HudUnit/Strength/StrengthItemForAimisi");
class StrengthItemConfig
{
    constructor(t, e, r, n)
    {
        this.Group = t;
        this.Priority = e;
        this.ItemClass = r;
        this.DestroyWhenLowPriority = n
    }
}
exports.StrengthItemConfig = StrengthItemConfig;
class StrengthItemInfo
{
    constructor(t, e)
    {
        this.ItemType = t;
        this.Config = e;
        this.Enable = !1;
        this.Visible = !1;
        this.StrengthItem = void 0
    }
}
exports.StrengthItemInfo = StrengthItemInfo;
class StrengthUnitData
{
    constructor()
    {
        this.ConfigMap = new Map([[1, new StrengthItemConfig(1, 1, StrengthItem_1.StrengthItem, !1)], [3, new StrengthItemConfig(1, 102, FlyStrengthItemForMotorcycle_1.FlyStrengthItemForMotorcycle, !0)], [5, new StrengthItemConfig(1, 201, StrengthItemForAimisi_1.StrengthItemForAimisi, !0)], [2, new StrengthItemConfig(2, 2, FlyStrengthItem_1.FlyStrengthItem, !0)], [4, new StrengthItemConfig(2, 101, MotorcycleStrengthItem_1.MotorcycleStrengthItem, !0)], [6, new StrengthItemConfig(2, 201, FlyStrengthItemForQingXiao_1.FlyStrengthItemForQingXiao, !0)]]);
        this.InfoMap = new Map
    }
    EnableStrengthItem(t)
    {
        let e = this.InfoMap.get(t);
        var r;
        return e ? e.Enable ? void(Log_1.Log.CheckDebug() && Log_1.Log.Debug("HudUnit", 17, "已经添加过该类型的体力条", ["strengthItemType", t])) : (e.Enable = !0, e) : (r = this.ConfigMap.get(t)) ? ((e = new StrengthItemInfo(t, r)).Enable = !0; this.InfoMap.set(t, e), e) : void 0
    }
    DisableStrengthItem(t)
    {
        t = this.InfoMap.get(t);
        if (t && t.Enable) return t.Enable = !1, t
    }
    DestroyStrengthItem(t)
    {
        var e = this.InfoMap.get(t);
        if (e) return this.InfoMap.delete(t), e
    }
}
exports.StrengthUnitData = StrengthUnitData;
//# sourceMappingURL=StrengthUnitData.js.map
