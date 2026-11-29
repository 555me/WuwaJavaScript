"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CombinationAxis = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntInt_1 = require("./SubType/DicIntInt");
DicStringFloat_1 = require("./SubType/DicStringFloat");
DicStringString_1 = require("./SubType/DicStringString");
class CombinationAxis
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
    get AxisName()
    {
        return this.axisname()
    }
    get AxisType()
    {
        return this.axistype()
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
    get PcKeyMap()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.pckeymapLength(); this.pckeymapKey; this.pckeymapValue, this)
    }
    pckeymapKey(t)
    {
        return this.pckeymap(t)?.key()
    }
    pckeymapValue(t)
    {
        return this.pckeymap(t)?.value()
    }
    get GamepadKeyMap()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.gamepadkeymapLength(); this.gamepadkeymapKey; this.gamepadkeymapValue, this)
    }
    gamepadkeymapKey(t)
    {
        return this.gamepadkeymap(t)?.key()
    }
    gamepadkeymapValue(t)
    {
        return this.gamepadkeymap(t)?.value()
    }
    get SecondaryKeyScaleMap()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.secondarykeyscalemapLength(); this.secondarykeyscalemapKey; this.secondarykeyscalemapValue, this)
    }
    secondarykeyscalemapKey(t)
    {
        return this.secondarykeyscalemap(t)?.key()
    }
    secondarykeyscalemapValue(t)
    {
        return this.secondarykeyscalemap(t)?.value()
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
    static getRootAsCombinationAxis(t, i)
    {
        return (i || new CombinationAxis).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    axisname(t)
    {
        var i = this.J7.__offset(this.z7, 6);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    axistype()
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
    GetPckeymapAt(t, i)
    {
        return this.pckeymap(t)
    }
    pckeymap(t, i)
    {
        var s = this.J7.__offset(this.z7, 16);
        return s ? (i || new DicStringString_1.DicStringString).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    pckeymapLength()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetGamepadkeymapAt(t, i)
    {
        return this.gamepadkeymap(t)
    }
    gamepadkeymap(t, i)
    {
        var s = this.J7.__offset(this.z7, 18);
        return s ? (i || new DicStringString_1.DicStringString).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    gamepadkeymapLength()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetSecondarykeyscalemapAt(t, i)
    {
        return this.secondarykeyscalemap(t)
    }
    secondarykeyscalemap(t, i)
    {
        var s = this.J7.__offset(this.z7, 20);
        return s ? (i || new DicStringFloat_1.DicStringFloat).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    secondarykeyscalemapLength()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    mobileiconpath(t)
    {
        var i = this.J7.__offset(this.z7, 22);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    displayname(t)
    {
        var i = this.J7.__offset(this.z7, 24);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetKeyboardversionmapAt(t, i)
    {
        return this.keyboardversionmap(t)
    }
    keyboardversionmap(t, i)
    {
        var s = this.J7.__offset(this.z7, 26);
        return s ? (i || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    keyboardversionmapLength()
    {
        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetGamepadversionmapAt(t, i)
    {
        return this.gamepadversionmap(t)
    }
    gamepadversionmap(t, i)
    {
        var s = this.J7.__offset(this.z7, 28);
        return s ? (i || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    gamepadversionmapLength()
    {
        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetBlockinputAt(t)
    {
        return this.blockinput(t)
    }
    blockinput(t, i)
    {
        var s = this.J7.__offset(this.z7, 30);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    blockinputLength()
    {
        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.CombinationAxis = CombinationAxis;
//# sourceMappingURL=CombinationAxis.js.map
