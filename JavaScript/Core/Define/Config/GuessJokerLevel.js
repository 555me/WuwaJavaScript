"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.GuessJokerLevel = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntString_1 = require("./SubType/DicIntString");
class GuessJokerLevel
{

    constructor()
    {

        this.J7 = null;
        this.z7 = 0
    }
    get Id()
    {

        return this.id()
    }
    get InstId()
    {

        return this.instid()
    }
    get AiRole()
    {

        return this.airole()
    }
    get PreLevelId()
    {

        return this.prelevelid()
    }
    get UnLockCondition()
    {

        return this.unlockcondition()
    }
    get PassReward()
    {

        return this.passreward()
    }
    get WhoCardSkill()
    {

        return this.whocardskill()
    }
    get AiCardSkill()
    {

        return this.aicardskill()
    }
    get InitHP()
    {

        return this.inithp()
    }
    get CoinIconPath()
    {

        return this.coiniconpath()
    }
    get WinEmojiPath()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.winemojipathLength(); this.winemojipath, this)
    }
    get FailEmojiPath()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.failemojipathLength(); this.failemojipath, this)
    }
    get WinText()
    {

        return GameUtils_1.GameUtils.ConvertToMap(this.wintextLength(); this.wintextKey; this.wintextValue, this)
    }
    wintextKey(t)
    {

        return this.wintext(t)?.key()
    }
    wintextValue(t)
    {

        return this.wintext(t)?.value()
    }
    get FailText()
    {

        return GameUtils_1.GameUtils.ConvertToMap(this.failtextLength(); this.failtextKey; this.failtextValue, this)
    }
    failtextKey(t)
    {

        return this.failtext(t)?.key()
    }
    failtextValue(t)
    {

        return this.failtext(t)?.value()
    }
    get LockText()
    {

        return this.locktext()
    }
    get FirstEnterFlow()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.firstenterflowLength(); this.firstenterflow, this)
    }
    get FirstLeftFlow()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.firstleftflowLength(); this.firstleftflow, this)
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsGuessJokerLevel(t, i)
    {

        return (i || new GuessJokerLevel).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    instid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    airole()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    prelevelid()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    unlockcondition()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    passreward()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    whocardskill()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    aicardskill()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    inithp()
    {

        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    coiniconpath(t)
    {

        var i = this.J7.__offset(this.z7, 22);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetWinemojipathAt(t)
    {

        return this.winemojipath(t)
    }
    winemojipath(t, i)
    {

        var s = this.J7.__offset(this.z7, 24);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    winemojipathLength()
    {

        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetFailemojipathAt(t)
    {

        return this.failemojipath(t)
    }
    failemojipath(t, i)
    {

        var s = this.J7.__offset(this.z7, 26);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    failemojipathLength()
    {

        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetWintextAt(t, i)
    {

        return this.wintext(t)
    }
    wintext(t, i)
    {

        var s = this.J7.__offset(this.z7, 28);
        return s ? (i || new DicIntString_1.DicIntString).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    wintextLength()
    {

        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetFailtextAt(t, i)
    {

        return this.failtext(t)
    }
    failtext(t, i)
    {

        var s = this.J7.__offset(this.z7, 30);
        return s ? (i || new DicIntString_1.DicIntString).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    failtextLength()
    {

        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    locktext(t)
    {

        var i = this.J7.__offset(this.z7, 32);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetFirstenterflowAt(t)
    {

        return this.firstenterflow(t)
    }
    firstenterflow(t, i)
    {

        var s = this.J7.__offset(this.z7, 34);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    firstenterflowLength()
    {

        var t = this.J7.__offset(this.z7, 34);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetFirstleftflowAt(t)
    {

        return this.firstleftflow(t)
    }
    firstleftflow(t, i)
    {

        var s = this.J7.__offset(this.z7, 36);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    firstleftflowLength()
    {

        var t = this.J7.__offset(this.z7, 36);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.GuessJokerLevel = GuessJokerLevel;
//# sourceMappingURL=GuessJokerLevel.js.map
