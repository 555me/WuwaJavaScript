"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomArenaBattleGuideUseItemCardSkill = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    PhantomArenaDefine_1 = require("../PhantomArenaDefine"),
    PhantomArenaSkillInteractFactory_1 = require("../SkillInteract/PhantomArenaSkillInteractFactory"),
    PhantomArenaBattleGuideDataBase_1 = require("./PhantomArenaBattleGuideDataBase"),
    PhantomArenaBattleGuideDefine_1 = require("./PhantomArenaBattleGuideDefine");
class PhantomArenaBattleGuideUseItemCardSkill extends PhantomArenaBattleGuideDataBase_1
.PhantomArenaBattleGuideDataBase {
    constructor() {
        super(...arguments), this.CardId = PhantomArenaDefine_1.INVALID_CARD_ID
    }
    CheckCanExecute(e) {
        return e === PhantomArenaBattleGuideDefine_1.GUIDE_INVALID_VALUE && Log_1.Log.CheckError() && Log_1.Log
            .Error("PhantomArena", 10, "PhantomArenaBattleGuideUseItemCardSkill invalid value", ["battleIndex",
                e
            ]), !(this.Data.BoardPosIndexList && !this.Data.BoardPosIndexList.includes(e +
                PhantomArenaBattleGuideDefine_1.GUIDE_PARAM_VALUE_OFFSET))
    }
    CacheGuideData(e) {
        this.CardId = e
    }
    CheckCanFinishGuide(e, t) {
        return 0 === e && !(t.BuffType && PhantomArenaSkillInteractFactory_1.PhantomArenaSkillInteractFactory
            .HasSkillInteract(t.BuffType) || t.CardId !== this.CardId)
    }
}
exports.PhantomArenaBattleGuideUseItemCardSkill = PhantomArenaBattleGuideUseItemCardSkill;
//# sourceMappingURL=PhantomArenaBattleGuideUseItemCardSkill.js.map
