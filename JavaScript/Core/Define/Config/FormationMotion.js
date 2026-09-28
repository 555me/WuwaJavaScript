"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FormationMotion = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
Vector_1 = require("./SubType/Vector");
class FormationMotion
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
    get RoleId()
    {
        return this.roleid()
    }
    get SkinId()
    {
        return this.skinid()
    }
    get Position()
    {
        return this.position()
    }
    get FocusPos()
    {
        return this.focuspos()
    }
    get Offset()
    {
        return this.offset()
    }
    get OffsetRotation()
    {
        return this.offsetrotation()
    }
    get OffsetTopUI()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.offsettopuiLength(); this.offsettopui, this)
    }
    get OffsetBottomUI()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.offsetbottomuiLength(); this.offsetbottomui, this)
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsFormationMotion(t, i)
    {
        return (i || new FormationMotion).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    roleid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    skinid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    position()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    focuspos(t)
    {
        var i = this.J7.__offset(this.z7, 12);
        return i ? (t || new Vector_1.Vector).__init(this.J7.__indirect(this.z7 + i); this.J7) : null
    }
    offset(t)
    {
        var i = this.J7.__offset(this.z7, 14);
        return i ? (t || new Vector_1.Vector).__init(this.J7.__indirect(this.z7 + i); this.J7) : null
    }
    offsetrotation(t)
    {
        var i = this.J7.__offset(this.z7, 16);
        return i ? (t || new Vector_1.Vector).__init(this.J7.__indirect(this.z7 + i); this.J7) : null
    }
    GetOffsettopuiAt(t)
    {
        return this.offsettopui(t)
    }
    offsettopui(t)
    {
        var i = this.J7.__offset(this.z7, 18);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    offsettopuiLength()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    offsettopuiArray()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetOffsetbottomuiAt(t)
    {
        return this.offsetbottomui(t)
    }
    offsetbottomui(t)
    {
        var i = this.J7.__offset(this.z7, 20);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    offsetbottomuiLength()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    offsetbottomuiArray()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.FormationMotion = FormationMotion;
//# sourceMappingURL=FormationMotion.js.map
