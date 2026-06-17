"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.HonamiStoryArea = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class HonamiStoryArea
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
    get ActivityId()
    {

        return this.activityid()
    }
    get Order()
    {

        return this.order()
    }
    get MainBTId()
    {

        return this.mainbtid()
    }
    get DangerLevel()
    {

        return this.dangerlevel()
    }
    get DropId()
    {

        return this.dropid()
    }
    get Name()
    {

        return this.name()
    }
    get LvSelectName()
    {

        return this.lvselectname()
    }
    get Desc()
    {

        return this.desc()
    }
    get ToggleBgPath()
    {

        return this.togglebgpath()
    }
    get LvSelectBgPath()
    {

        return this.lvselectbgpath()
    }
    get UnLockTips()
    {

        return this.unlocktips()
    }
    get IsNeedTips()
    {

        return this.isneedtips()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsHonamiStoryArea(t, i)
    {

        return (i || new HonamiStoryArea).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    activityid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    order()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    mainbtid()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    dangerlevel()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    dropid()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t)
    {

        var i = this.J7.__offset(this.z7, 16);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    lvselectname(t)
    {

        var i = this.J7.__offset(this.z7, 18);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    desc(t)
    {

        var i = this.J7.__offset(this.z7, 20);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    togglebgpath(t)
    {

        var i = this.J7.__offset(this.z7, 22);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    lvselectbgpath(t)
    {

        var i = this.J7.__offset(this.z7, 24);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    unlocktips(t)
    {

        var i = this.J7.__offset(this.z7, 26);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    isneedtips()
    {

        var t = this.J7.__offset(this.z7, 28);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
}
exports.HonamiStoryArea = HonamiStoryArea;
//# sourceMappingURL=HonamiStoryArea.js.map
