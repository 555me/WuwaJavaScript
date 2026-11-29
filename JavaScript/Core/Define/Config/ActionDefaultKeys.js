"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActionDefaultKeys = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicStringString_1 = require("./SubType/DicStringString");
class ActionDefaultKeys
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
    get ActionName()
    {
        return this.actionname()
    }
    get InputType()
    {
        return this.inputtype()
    }
    get PcKeys()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.pckeysLength(); this.pckeys, this)
    }
    get FrancePcKeys()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.francepckeysLength(); this.francepckeys, this)
    }
    get ThaiPcKeys()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.thaipckeysLength(); this.thaipckeys, this)
    }
    get GamepadKeys()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.gamepadkeysLength(); this.gamepadkeys, this)
    }
    get CombinationPcKeys()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.combinationpckeysLength(); this.combinationpckeysKey; this.combinationpckeysValue, this)
    }
    combinationpckeysKey(t)
    {
        return this.combinationpckeys(t)?.key()
    }
    combinationpckeysValue(t)
    {
        return this.combinationpckeys(t)?.value()
    }
    get CombinationFrancePcKeys()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.combinationfrancepckeysLength(); this.combinationfrancepckeysKey; this.combinationfrancepckeysValue, this)
    }
    combinationfrancepckeysKey(t)
    {
        return this.combinationfrancepckeys(t)?.key()
    }
    combinationfrancepckeysValue(t)
    {
        return this.combinationfrancepckeys(t)?.value()
    }
    get CombinationThaiPcKeys()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.combinationthaipckeysLength(); this.combinationthaipckeysKey; this.combinationthaipckeysValue, this)
    }
    combinationthaipckeysKey(t)
    {
        return this.combinationthaipckeys(t)?.key()
    }
    combinationthaipckeysValue(t)
    {
        return this.combinationthaipckeys(t)?.value()
    }
    get CombinationGamepadKeys()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.combinationgamepadkeysLength(); this.combinationgamepadkeysKey; this.combinationgamepadkeysValue, this)
    }
    combinationgamepadkeysKey(t)
    {
        return this.combinationgamepadkeys(t)?.key()
    }
    combinationgamepadkeysValue(t)
    {
        return this.combinationgamepadkeys(t)?.value()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsActionDefaultKeys(t, i)
    {
        return (i || new ActionDefaultKeys).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    actionname(t)
    {
        var i = this.J7.__offset(this.z7, 6);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    inputtype()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetPckeysAt(t)
    {
        return this.pckeys(t)
    }
    pckeys(t, i)
    {
        var s = this.J7.__offset(this.z7, 10);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    pckeysLength()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetFrancepckeysAt(t)
    {
        return this.francepckeys(t)
    }
    francepckeys(t, i)
    {
        var s = this.J7.__offset(this.z7, 12);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    francepckeysLength()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetThaipckeysAt(t)
    {
        return this.thaipckeys(t)
    }
    thaipckeys(t, i)
    {
        var s = this.J7.__offset(this.z7, 14);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    thaipckeysLength()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetGamepadkeysAt(t)
    {
        return this.gamepadkeys(t)
    }
    gamepadkeys(t, i)
    {
        var s = this.J7.__offset(this.z7, 16);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    gamepadkeysLength()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetCombinationpckeysAt(t, i)
    {
        return this.combinationpckeys(t)
    }
    combinationpckeys(t, i)
    {
        var s = this.J7.__offset(this.z7, 18);
        return s ? (i || new DicStringString_1.DicStringString).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    combinationpckeysLength()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetCombinationfrancepckeysAt(t, i)
    {
        return this.combinationfrancepckeys(t)
    }
    combinationfrancepckeys(t, i)
    {
        var s = this.J7.__offset(this.z7, 20);
        return s ? (i || new DicStringString_1.DicStringString).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    combinationfrancepckeysLength()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetCombinationthaipckeysAt(t, i)
    {
        return this.combinationthaipckeys(t)
    }
    combinationthaipckeys(t, i)
    {
        var s = this.J7.__offset(this.z7, 22);
        return s ? (i || new DicStringString_1.DicStringString).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    combinationthaipckeysLength()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetCombinationgamepadkeysAt(t, i)
    {
        return this.combinationgamepadkeys(t)
    }
    combinationgamepadkeys(t, i)
    {
        var s = this.J7.__offset(this.z7, 24);
        return s ? (i || new DicStringString_1.DicStringString).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    combinationgamepadkeysLength()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.ActionDefaultKeys = ActionDefaultKeys;
//# sourceMappingURL=ActionDefaultKeys.js.map
