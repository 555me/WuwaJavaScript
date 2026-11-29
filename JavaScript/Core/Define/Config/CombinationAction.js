"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CombinationAction = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntInt_1 = require("./SubType/DicIntInt");
DicStringString_1 = require("./SubType/DicStringString");
class CombinationAction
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
    get ActionType()
    {
        return this.actiontype()
    }
    get InputTag()
    {
        return this.inputtag()
    }
    get ExclusiveType()
    {
        return this.exclusivetype()
    }
    get ExclusiveTypeList()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.exclusivetypelistLength(); this.exclusivetypelist, this)
    }
    get PcKeys()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.pckeysLength(); this.pckeysKey; this.pckeysValue, this)
    }
    pckeysKey(t)
    {
        return this.pckeys(t)?.key()
    }
    pckeysValue(t)
    {
        return this.pckeys(t)?.value()
    }
    get FrancePcKeys()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.francepckeysLength(); this.francepckeysKey; this.francepckeysValue, this)
    }
    francepckeysKey(t)
    {
        return this.francepckeys(t)?.key()
    }
    francepckeysValue(t)
    {
        return this.francepckeys(t)?.value()
    }
    get ThaiPcKeys()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.thaipckeysLength(); this.thaipckeysKey; this.thaipckeysValue, this)
    }
    thaipckeysKey(t)
    {
        return this.thaipckeys(t)?.key()
    }
    thaipckeysValue(t)
    {
        return this.thaipckeys(t)?.value()
    }
    get GamepadKeys()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.gamepadkeysLength(); this.gamepadkeysKey; this.gamepadkeysValue, this)
    }
    gamepadkeysKey(t)
    {
        return this.gamepadkeys(t)?.key()
    }
    gamepadkeysValue(t)
    {
        return this.gamepadkeys(t)?.value()
    }
    get SecondaryKeyValidTime()
    {
        return this.secondarykeyvalidtime()
    }
    get MobileIconPath()
    {
        return this.mobileiconpath()
    }
    get DisplayName()
    {
        return this.displayname()
    }
    get KeyboardVersionMap()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.keyboardversionmapLength(); this.keyboardversionmapKey; this.keyboardversionmapValue, this)
    }
    keyboardversionmapKey(t)
    {
        return this.keyboardversionmap(t)?.key()
    }
    keyboardversionmapValue(t)
    {
        return this.keyboardversionmap(t)?.value()
    }
    get GamepadVersionMap()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.gamepadversionmapLength(); this.gamepadversionmapKey; this.gamepadversionmapValue, this)
    }
    gamepadversionmapKey(t)
    {
        return this.gamepadversionmap(t)?.key()
    }
    gamepadversionmapValue(t)
    {
        return this.gamepadversionmap(t)?.value()
    }
    get BlockInput()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.blockinputLength(); this.blockinput, this)
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsCombinationAction(t, i)
    {
        return (i || new CombinationAction).__init(t.readInt32(t.position()) + t.position(), t)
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
    actiontype()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    inputtag(t)
    {
        var i = this.J7.__offset(this.z7, 10);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    exclusivetype()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetExclusivetypelistAt(t)
    {
        return this.exclusivetypelist(t)
    }
    exclusivetypelist(t)
    {
        var i = this.J7.__offset(this.z7, 14);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    exclusivetypelistLength()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    exclusivetypelistArray()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetPckeysAt(t, i)
    {
        return this.pckeys(t)
    }
    pckeys(t, i)
    {
        var s = this.J7.__offset(this.z7, 16);
        return s ? (i || new DicStringString_1.DicStringString).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    pckeysLength()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetFrancepckeysAt(t, i)
    {
        return this.francepckeys(t)
    }
    francepckeys(t, i)
    {
        var s = this.J7.__offset(this.z7, 18);
        return s ? (i || new DicStringString_1.DicStringString).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    francepckeysLength()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetThaipckeysAt(t, i)
    {
        return this.thaipckeys(t)
    }
    thaipckeys(t, i)
    {
        var s = this.J7.__offset(this.z7, 20);
        return s ? (i || new DicStringString_1.DicStringString).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    thaipckeysLength()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetGamepadkeysAt(t, i)
    {
        return this.gamepadkeys(t)
    }
    gamepadkeys(t, i)
    {
        var s = this.J7.__offset(this.z7, 22);
        return s ? (i || new DicStringString_1.DicStringString).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    gamepadkeysLength()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    secondarykeyvalidtime()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readInt32(this.z7 + t) : -1
    }
    mobileiconpath(t)
    {
        var i = this.J7.__offset(this.z7, 26);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    displayname(t)
    {
        var i = this.J7.__offset(this.z7, 28);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetKeyboardversionmapAt(t, i)
    {
        return this.keyboardversionmap(t)
    }
    keyboardversionmap(t, i)
    {
        var s = this.J7.__offset(this.z7, 30);
        return s ? (i || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    keyboardversionmapLength()
    {
        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetGamepadversionmapAt(t, i)
    {
        return this.gamepadversionmap(t)
    }
    gamepadversionmap(t, i)
    {
        var s = this.J7.__offset(this.z7, 32);
        return s ? (i || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    gamepadversionmapLength()
    {
        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetBlockinputAt(t)
    {
        return this.blockinput(t)
    }
    blockinput(t, i)
    {
        var s = this.J7.__offset(this.z7, 34);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    blockinputLength()
    {
        var t = this.J7.__offset(this.z7, 34);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.CombinationAction = CombinationAction;
//# sourceMappingURL=CombinationAction.js.map
