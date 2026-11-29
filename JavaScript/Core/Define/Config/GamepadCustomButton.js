"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GamepadCustomButton = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class GamepadCustomButton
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
    get Name()
    {
        return this.name()
    }
    get ButtonType()
    {
        return this.buttontype()
    }
    get ActionName()
    {
        return this.actionname()
    }
    get DisableTags()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.disabletagsLength(); this.disabletags, this)
    }
    get EnableTagIds()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.enabletagidsLength(); this.enabletagids, this)
    }
    get VisibleTags()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.visibletagsLength(); this.visibletags, this)
    }
    get HiddenTags()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.hiddentagsLength(); this.hiddentags, this)
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsGamepadCustomButton(t, s)
    {
        return (s || new GamepadCustomButton).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t)
    {
        var s = this.J7.__offset(this.z7, 6);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    buttontype()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    actionname(t)
    {
        var s = this.J7.__offset(this.z7, 10);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    GetDisabletagsAt(t)
    {
        return this.disabletags(t)
    }
    disabletags(t)
    {
        var s = this.J7.__offset(this.z7, 12);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    disabletagsLength()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    disabletagsArray()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetEnabletagidsAt(t)
    {
        return this.enabletagids(t)
    }
    enabletagids(t)
    {
        var s = this.J7.__offset(this.z7, 14);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    enabletagidsLength()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    enabletagidsArray()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetVisibletagsAt(t)
    {
        return this.visibletags(t)
    }
    visibletags(t)
    {
        var s = this.J7.__offset(this.z7, 16);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    visibletagsLength()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    visibletagsArray()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetHiddentagsAt(t)
    {
        return this.hiddentags(t)
    }
    hiddentags(t)
    {
        var s = this.J7.__offset(this.z7, 18);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    hiddentagsLength()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    hiddentagsArray()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.GamepadCustomButton = GamepadCustomButton;
//# sourceMappingURL=GamepadCustomButton.js.map
