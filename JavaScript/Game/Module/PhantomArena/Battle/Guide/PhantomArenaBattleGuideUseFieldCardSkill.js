"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PhantomArenaBattleGuideUseFieldCardSkill = void 0;
const PhantomArenaDefine_1 = require("../PhantomArenaDefine");
PhantomArenaSkillInteractFactory_1 = require("../SkillInteract/PhantomArenaSkillInteractFactory");
PhantomArenaBattleGuideDataBase_1 = require("./PhantomArenaBattleGuideDataBase");
class PhantomArenaBattleGuideUseFieldCardSkill extends PhantomArenaBattleGuideDataBase_1.PhantomArenaBattleGuideDataBase
{

    constructor()
    {

        super(...arguments);
        this.CardId = PhantomArenaDefine_1.INVALID_CARD_ID;
        this.SkillId = 0
    }
    CheckCanExecute()
    {

        return !0
    }
    CacheGuideData(e, t)
    {

        this.CardId = e;
        this.SkillId = t
    }
    CheckCanFinishGuide(e, t)
    {

        return 0 === e && !(t.BuffType && PhantomArenaSkillInteractFactory_1.PhantomArenaSkillInteractFactory.HasSkillInteract(t.BuffType) || t.CardId !== this.CardId)
    }
}
exports.PhantomArenaBattleGuideUseFieldCardSkill = PhantomArenaBattleGuideUseFieldCardSkill;
//# sourceMappingURL=PhantomArenaBattleGuideUseFieldCardSkill.js.map
