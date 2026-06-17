"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.cardItemCreatorMap = void 0;
const BattleCardComponent_1 = require("./Component/Bvb/BattleCardComponent"),
    NewBattleCardComponent_1 = require("./Component/Bvb/NewBattleCardComponent"),
    CardAllInDeckComponent_1 = require("./Component/CardAllInDeckComponent"),
    CardCheckComponent_1 = require("./Component/CardCheckComponent"),
    CardCommonComponent_1 = require("./Component/CardCommonComponent"),
    CardDisabledComponent_1 = require("./Component/CardDisabledComponent"),
    CardEffectCountComponent_1 = require("./Component/CardEffectCountComponent"),
    CardLockComponent_1 = require("./Component/CardLockComponent"),
    CardReplaceComponent_1 = require("./Component/CardReplaceComponent"),
    CardSkillComponent_1 = require("./Component/CardSkillComponent"),
    CardSpineComponent_1 = require("./Component/CardSpineComponent"),
    CommonBaseCardComponent_1 = require("./Component/CommonBaseCardComponent"),
    NewCommonBaseCardComponent_1 = require("./Component/NewCommonBaseCardComponent");
exports.cardItemCreatorMap = {
    [0]: CommonBaseCardComponent_1.CommonBaseCardComponent,
    1: NewCommonBaseCardComponent_1.NewCommonBaseCardComponent,
    2: CardLockComponent_1.CardLockComponent,
    3: BattleCardComponent_1.BattleCardComponent,
    4: NewBattleCardComponent_1.NewBattleCardComponent,
    5: CardReplaceComponent_1.CardReplaceComponent,
    6: CardCommonComponent_1.CardCommonComponent,
    7: CardCheckComponent_1.CardCheckComponent,
    8: CardCommonComponent_1.CardCommonComponent,
    9: CardSpineComponent_1.CardSpineComponent,
    10: CardAllInDeckComponent_1.CardAllInDeckComponent,
    11: CardDisabledComponent_1.CardDisabledComponent,
    12: CardSkillComponent_1.CardSkillComponent,
    13: CardEffectCountComponent_1.CardEffectCountComponent
};
//# sourceMappingURL=CardItemDefine.js.map
