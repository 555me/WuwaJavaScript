"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.inst2DamageView = exports.inst2DamageDynamicBatch = exports.inst2DamageParent = exports.DefaultDamageParent = exports.DamageParentSlot = exports.DEFAULT_DAMAGE_VIEW = exports.DEFAULT_DAMAGE_DYNAMIC_BATCH = exports.DAMAGE_SEQUENCE_PRELOAD_COUNT = exports.DAMAGE_SEQUENCE_POOL_CAPACITY = void 0;
const UiLayerType_1 = require("../../Ui/Define/UiLayerType");
exports.DAMAGE_SEQUENCE_POOL_CAPACITY = 0;
exports.DAMAGE_SEQUENCE_PRELOAD_COUNT = 5;
exports.DEFAULT_DAMAGE_DYNAMIC_BATCH = "UiItem_DamageView_Num_Prefab";
exports.DEFAULT_DAMAGE_VIEW = "UiItem_DamageView_Sim_Prefab";
class DamageParentSlot
{
    constructor(e, t)
    {
        this.Layer = e;
        this.Index = t
    }
}
exports.DamageParentSlot = DamageParentSlot;
exports.DefaultDamageParent = new DamageParentSlot(UiLayerType_1.ELayerType.HUD, 0);
exports.inst2DamageParent = new Map([[58, new DamageParentSlot(UiLayerType_1.ELayerType.BattleFloat, 0)]]);
exports.inst2DamageDynamicBatch = new Map([[45, "UiItem_DamageViewCatapultStory_Num_Prefab"], [51, "UiItem_DamageView_Num_Potato_Prefab"], [58, "UiItem_DamageViewDangoBrawl"]]);
exports.inst2DamageView = new Map([[45, "UiItem_DamageView_Sim_Prefab"]]);
//# sourceMappingURL=DamageUiDefine.js.map
