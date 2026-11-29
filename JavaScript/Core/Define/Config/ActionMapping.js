"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActionMapping = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntInt_1 = require("./SubType/DicIntInt");
class ActionMapping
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
    get MobileIconPath()
    {
        return this.mobileiconpath()
    }
    get DisplayName()
    {
        return this.displayname()
    }
    get IsIdleAction()
    {
        return this.isidleaction()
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
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsActionMapping(t, i)
    {
        return (i || new ActionMapping).__init(t.readInt32(t.position()) + t.position(), t)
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
    GetPckeysAt(t)
    {
        return this.pckeys(t)
    }
    pckeys(t, i)
    {
        var s = this.J7.__offset(this.z7, 16);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    pckeysLength()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetFrancepckeysAt(t)
    {
        return this.francepckeys(t)
    }
    francepckeys(t, i)
    {
        var s = this.J7.__offset(this.z7, 18);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    francepckeysLength()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetThaipckeysAt(t)
    {
        return this.thaipckeys(t)
    }
    thaipckeys(t, i)
    {
        var s = this.J7.__offset(this.z7, 20);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    thaipckeysLength()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetGamepadkeysAt(t)
    {
        return this.gamepadkeys(t)
    }
    gamepadkeys(t, i)
    {
        var s = this.J7.__offset(this.z7, 22);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    gamepadkeysLength()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    mobileiconpath(t)
    {
        var i = this.J7.__offset(this.z7, 24);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    displayname(t)
    {
        var i = this.J7.__offset(this.z7, 26);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    isidleaction()
    {
        var t = this.J7.__offset(this.z7, 28);
        return !!t && !!this.J7.readInt8(this.z7 + t)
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
}
exports.ActionMapping = ActionMapping;
//# sourceMappingURL=ActionMapping.js.map
