"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SortLogic = void 0;
const ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    AdventureGuideSort_1 = require("./Rule/AdventureGuideSort"),
    AssemblyGridSort_1 = require("./Rule/AssemblyGridSort"),
    CalabashCollectSort_1 = require("./Rule/CalabashCollectSort"),
    ComposeExchangeSort_1 = require("./Rule/ComposeExchangeSort"),
    ComposePurificationSort_1 = require("./Rule/ComposePurificationSort"),
    ComposeSort_1 = require("./Rule/ComposeSort"),
    ComposeStructureSort_1 = require("./Rule/ComposeStructureSort"),
    CookSort_1 = require("./Rule/CookSort"),
    DangoAbyssPluginItemSort_1 = require("./Rule/DangoAbyssPluginItemSort"),
    FishingItemSort_1 = require("./Rule/FishingItemSort"),
    ForgingSort_1 = require("./Rule/ForgingSort"),
    ItemSort_1 = require("./Rule/ItemSort"),
    MonsterHandBookSort_1 = require("./Rule/MonsterHandBookSort"),
    PhantomSort_1 = require("./Rule/PhantomSort"),
    RoleSort_1 = require("./Rule/RoleSort"),
    VisionFetterSort_1 = require("./Rule/VisionFetterSort"),
    WeaponHandBookSort_1 = require("./Rule/WeaponHandBookSort"),
    WeaponSkinHandBookSort_1 = require("./Rule/WeaponSkinHandBookSort"),
    WeaponSort_1 = require("./Rule/WeaponSort");
class SortLogic {
    constructor() {
        this.VLt = {
            [1]: new RoleSort_1.RoleSort,
            2: new WeaponSort_1.WeaponSort,
            3: new ItemSort_1.ItemSort,
            4: new PhantomSort_1.PhantomSort,
            5: new CookSort_1.CookSort,
            6: new ComposeSort_1.ComposeSort,
            7: new ComposeStructureSort_1.ComposeStructureSort,
            8: new ComposePurificationSort_1.ComposePurificationSort,
            9: new ForgingSort_1.ForgingSort,
            10: new CalabashCollectSort_1.CalabashCollectSort,
            11: new AssemblyGridSort_1.AssemblyGridSort,
            12: new VisionFetterSort_1.VisionFetterSort,
            13: new AdventureGuideSort_1.AdventureGuideSort,
            14: new ComposeExchangeSort_1.ComposeExchangeSort,
            15: new PhantomSort_1.PhantomSort,
            16: new FishingItemSort_1.FishingItem,
            17: new DangoAbyssPluginItemSort_1.DangoAbyssPluginItemSort,
            18: new MonsterHandBookSort_1.MonsterHandBookSort,
            19: new WeaponHandBookSort_1.WeaponHandBookSort,
            20: new WeaponSkinHandBookSort_1.WeaponSkinHandBookSort
        }
    }
    SortDataList(o, e, r, ...t) {
        var e = ConfigManager_1.ConfigManager.SortConfig.GetSortConfig(e),
            n = r.GetAllSelectRuleSet(),
            r = r.GetIsAscending(),
            e = e.DataId;
        this.SortDataByData(o, e, n, r, ...t)
    }
    SortDataByData(o, e, n, i, ...S) {
        const u = this.VLt[e];
        u.InitSortMap(), o.sort((o, e) => {
            for (const t of n.values()) {
                var r = u.GetSortFunctionByRuleId(t)(o, e, i, ...S);
                if (r) return r
            }
            return 0
        })
    }
}
exports.SortLogic = SortLogic;
//# sourceMappingURL=SortLogic.js.map