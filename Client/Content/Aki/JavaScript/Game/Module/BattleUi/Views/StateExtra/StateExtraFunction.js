"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.getExtraItemParamsByCreatureData = void 0;
const MoraleMonsterLevelItem_1 = require("../../../Battle/Morale/View/MoraleMonsterLevelItem"),
    HonamiStoryMonsterLevelItem_1 = require("../HonamiStory/HonamiStoryMonsterLevelItem");

function getExtraItemParamsByCreatureData(e) {
    var r;
    if (e) return (r = e.GetAttributeComponent()?.MoraleLevel ?? 0) ? {
        Type: 1,
        ResourceId: "UiItem_MonsterMoraleLevel",
        MoraleLevel: r,
        Creator: () => {
            var e = new MoraleMonsterLevelItem_1.MoraleMonsterLevelItem;
            return e.InitExtraItemType(1), e
        }
    } : (r = e.HonamiStoryLevel) ? {
        Type: 2,
        ResourceId: "UiItem_HonamiStoryMainTipLevel",
        HonamiStoryLevel: r,
        Creator: () => {
            var e = new HonamiStoryMonsterLevelItem_1.HonamiStoryMonsterLevelItem;
            return e.InitExtraItemType(2), e
        }
    } : void 0
}
exports.getExtraItemParamsByCreatureData = getExtraItemParamsByCreatureData;
//# sourceMappingURL=StateExtraFunction.js.map