"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhantomInteractEditViewParam = exports.PhantomInteractInfoData = exports.PhantomInteractGridData = exports.PhantomInteractItemData = void 0;
const Log_1 = require("../../../../Core/Common/Log");
ConfigManager_1 = require("../../../Manager/ConfigManager");
class PhantomInteractItemData
{
    constructor()
    {
        this.ItemIndex = 0;
        this.MonsterId = 0
    }
    LoadData(t, a)
    {
        this.ItemIndex = t;
        this.MonsterId = a
    }
    LoadEmpty(t)
    {
        this.ItemIndex = t;
        this.MonsterId = 0
    }
}
exports.PhantomInteractItemData = PhantomInteractItemData;
class PhantomInteractGridData
{
    constructor()
    {
        this.MonsterId = 0;
        this.MonsterInfoId = 0;
        this.SkinIds = [];
        this.EquippedSkin = 0;
        this.IsSpecial = !1;
        this.Cost = 0;
        this.Name = void 0;
        this.IsUnlocked = !1;
        this.InteractAreaList = [];
        this.InSlotIndex = -1;
        this.IconPath = void 0;
        this.HasSkin = !1;
        this.GetWayConfigId = 0;
        this.SortId = 0
    }
    LoadSkinId(t)
    {
        this.EquippedSkin = t;
        let a = this.MonsterId;
        i = !1;
        0 !== t && (t = ConfigManager_1.ConfigManager.PhantomBattleConfig?.GetPhantomItemById(t); a = t?.MonsterId ?? -1; this.IconPath = t?.IconMiddle; i = !0);
        var t = ConfigManager_1.ConfigManager.CalabashConfig.GetCalabashDevelopRewardByMonsterId(a);
        t = t ? t.MonsterInfoId : 0;
        s = ConfigManager_1.ConfigManager.MonsterInfoConfig.GetMonsterInfoConfig(t);
        this.Name = s.Name;
        this.MonsterInfoId = t, i || !(s = ConfigManager_1.ConfigManager.PhantomBattleConfig?.GetPhantomItemByMonsterId(this.MonsterId)) || s.length <= 0 || (t = s[0]; this.IconPath = t.IconMiddle)
    }
    LoadData(t)
    {
        var a = t.TIs;
        let i = a;
        0 < t.nvf && (i = t.nvf);
        var s = ConfigManager_1.ConfigManager.CalabashConfig.GetCalabashDevelopRewardByMonsterId(i);
        h = ConfigManager_1.ConfigManager.PhantomBattleConfig?.GetPhantomItemByMonsterId(a);
        !h || h.length <= 0 || (h = h[0]; this.IsUnlocked = !0; this.HasSkin = PhantomInteractGridData.QDf(t.TIs); this.MonsterId = a; this.SkinIds = [0, ...t.bBs]; this.GetWayConfigId = s?.ItemAccess ?? 0; this.SortId = s?.SortId ?? 0; this.LoadSkinId(t.nvf); this.IsSpecial = s.IsWorldInteractable; this.InteractAreaList = [...s.InteractAreaList]; a = h.Rarity; this.Cost = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomRareConfig(a).Cost)
    }
    LoadLockData(t)
    {
        var a = ConfigManager_1.ConfigManager.CalabashConfig.GetCalabashDevelopRewardByMonsterId(t);
        i = a.MonsterInfoId;
        s = ConfigManager_1.ConfigManager.MonsterInfoConfig.GetMonsterInfoConfig(i);
        h = ConfigManager_1.ConfigManager.PhantomBattleConfig?.GetPhantomItemByMonsterId(t);
        !h || h.length <= 0 || (h = h[0]; this.IsUnlocked = !1; this.MonsterInfoId = i; this.MonsterId = t; this.SkinIds = []; this.LoadSkinId(0); this.EquippedSkin = 0; this.IsSpecial = a.IsWorldInteractable; this.GetWayConfigId = a?.ItemAccess ?? 0; this.SortId = a?.SortId ?? 0; this.Name = s.Name; i = h.Rarity; this.Cost = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomRareConfig(i).Cost; this.InteractAreaList = [...a.InteractAreaList]; this.HasSkin = !1)
    }
    static QDf(t)
    {
        t = ConfigManager_1.ConfigManager.PhantomBattleConfig?.GetPhantomItemByParentMonsterId(t);
        return !(!t || t.length <= 0)
    }
}
exports.PhantomInteractGridData = PhantomInteractGridData;
class PhantomInteractInfoData
{
    constructor()
    {
        this.EquippedMonsterIdMap = new Map;
        this.EquippedVisionData = [];
        this.GridItemDataList = [];
        this.GridItemDataMap = new Map;
        this.Gug = (t, a) => t.SortId - a.SortId
    }
    LoadFromProto(t)
    {
        this.EquippedMonsterIdMap.clear();
        this.GridItemDataMap.clear();
        this.EquippedVisionData.length = 0;
        let a = void(this.GridItemDataList.length = 0);
        for (const r of a = !(a = t.hvf) || a.length <= 0 ? [0, 0, 0, 0, 0, 0, 0, 0] : a)
        {
            var i, s;
            r <= 0 ? ((i = new PhantomInteractItemData).LoadEmpty(this.EquippedVisionData.length); this.EquippedVisionData.push(i)) : (i = new PhantomInteractItemData; s = this.EquippedVisionData.length, i.LoadData(s, r); this.EquippedVisionData.push(i); this.EquippedMonsterIdMap.set(r, s))
        }
        for (const e of t.avf)
        {
            var h = new PhantomInteractGridData;
            n = e.TIs;
            o = this.EquippedMonsterIdMap.get(n) ?? -1;
            h.LoadData(e);
            h.InSlotIndex = o;
            this.GridItemDataList.push(h);
            this.GridItemDataMap.set(n, h)
        }
    }
    UpdateFromProto(t)
    {
        t = t.lvf;
        if (!t) return !1;
        var a = t.TIs;
        let i = this.GridItemDataMap.get(a);
        return i ? (i.LoadData(t), !1) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("PhantomInteraction", 96, "新解锁声骸交互数据", ["MonsterId", a]), (i = new PhantomInteractGridData).LoadData(t); this.GridItemDataMap.set(a, i); this.GridItemDataList.push(i); this.GridItemDataList.sort(this.Gug), !0)
    }
}
exports.PhantomInteractInfoData = PhantomInteractInfoData;
class PhantomInteractEditViewParam
{
    constructor()
    {
        this.InfoData = new PhantomInteractInfoData;
        this.OpenSlotIndex = -1;
        this.FromSummonView = !1
    }
}
exports.PhantomInteractEditViewParam = PhantomInteractEditViewParam;
//# sourceMappingURL=PhantomInteractDefine.js.map
