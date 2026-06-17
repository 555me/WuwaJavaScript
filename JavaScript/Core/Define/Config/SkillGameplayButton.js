"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SkillGameplayButton = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class SkillGameplayButton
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
    get GameplayType()
    {

        return this.gameplaytype()
    }
    get ActionName()
    {

        return this.actionname()
    }
    get Name()
    {

        return this.name()
    }
    get ButtonType()
    {

        return this.buttontype()
    }
    get ActionType()
    {

        return this.actiontype()
    }
    get SkillIcon()
    {

        return this.skillicon()
    }
    get SkillIconTags()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.skillicontagsLength(); this.skillicontags, this)
    }
    get IsLongPressControlCamera()
    {

        return this.islongpresscontrolcamera()
    }
    get LongPressTime()
    {

        return this.longpresstime()
    }
    get RoleId()
    {

        return this.roleid()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsSkillGameplayButton(t, i)
    {

        return (i || new SkillGameplayButton).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    gameplaytype()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    actionname(t)
    {

        var i = this.J7.__offset(this.z7, 8);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    name(t)
    {

        var i = this.J7.__offset(this.z7, 10);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    buttontype()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    actiontype()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    skillicon(t)
    {

        var i = this.J7.__offset(this.z7, 16);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetSkillicontagsAt(t)
    {

        return this.skillicontags(t)
    }
    skillicontags(t)
    {

        var i = this.J7.__offset(this.z7, 18);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    skillicontagsLength()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    skillicontagsArray()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    islongpresscontrolcamera()
    {

        var t = this.J7.__offset(this.z7, 20);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    longpresstime()
    {

        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    roleid()
    {

        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.SkillGameplayButton = SkillGameplayButton;
//# sourceMappingURL=SkillGameplayButton.js.map
