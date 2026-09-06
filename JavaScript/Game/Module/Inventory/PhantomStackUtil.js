"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhantomStackUtil = void 0;
const ConfigManager_1 = require("../../Manager/ConfigManager");
ModelManager_1 = require("../../Manager/ModelManager");
class PhantomStackUtil
{
    static GetUnitCount(t)
    {
        t = "number" == typeof t ? t : t.SelectedCount;
        return 0 < t ? t : 1
    }
    static IsUpdateInfoRemoved(t)
    {
        return 0 === t.Bjn
    }
    static GetSelectedUnitCount(t)
    {
        if (!t) return 0;
        let e = 0;
        for (const a of t) e += this.GetUnitCount(a);
        return e
    }
    static GetStackUnitCount(t)
    {
        t = "number" == typeof t ? t : t?.GetStackCount() ?? 0;
        return 1 < t ? t : 1
    }
    static IsStackedPhantom(t)
    {
        return 0 < t && 1 < (ModelManager_1.ModelManager.InventoryModel.GetPhantomItemData(t)?.GetStackCount() ?? 0)
    }
    static CanStackWithSameSpec(t)
    {
        var e;
        return !!t && (e = t.GetIncrId(), !!ModelManager_1.ModelManager.InventoryModel.GetPhantomItemData(e)) && t.GetVisionNoCultivated() && !ModelManager_1.ModelManager.PhantomBattleModel.CheckPhantomIsEquip(e)
    }
    static GetStackUnitCountByIncIdList(t)
    {
        let e = 0;
        for (const a of t) e += this.GetStackUnitCount(ModelManager_1.ModelManager.InventoryModel.GetPhantomItemData(a));
        return e
    }
    static GetStackUnitCountByDataList(t)
    {
        let e = 0;
        for (const a of t) e += this.GetStackUnitCount(a);
        return e
    }
    static GetEchoStackBadgeSpritePath(t)
    {
        t = 1 === t ? "SP_IconEchoExtract" : "SP_IconEchoStack";
        return ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(t)
    }
    static GetEchoStackBadgeCountText(t)
    {
        return t > this.FXS ? "999+" : t.toString()
    }
    static GetStackBottomText(t, e; a = !1)
    {
        return 0 < e || a ? `<color=#${this.NXS}>${e}</color>/` + t : t.toString()
    }
}(exports.PhantomStackUtil = PhantomStackUtil).FXS = 999;
PhantomStackUtil.EchoGridBgResourceId = "SP_QualityFrmAEcho";
PhantomStackUtil.NormalGridBgResourceId = "SP_QualityFrmA";
PhantomStackUtil.NXS = "fcdd42ff";
//# sourceMappingURL=PhantomStackUtil.js.map
