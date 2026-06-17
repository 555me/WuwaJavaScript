"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PhantomArenaBattleGuideDataBase = void 0;
class PhantomArenaBattleGuideDataBase
{

    constructor(t, e)
    {

        this.Type = t;
        this.Param = e;
        this.Data = void 0;
        this.Tips = "";
        this.Tips = this.Param.TidPromptTxt;
        this.Data = this.Param.EnableOperation
    }
    CacheGuideData()
    {}
    CheckCanFinishGuide()
    {

        return !0
    }
}
exports.PhantomArenaBattleGuideDataBase = PhantomArenaBattleGuideDataBase;
//# sourceMappingURL=PhantomArenaBattleGuideDataBase.js.map
