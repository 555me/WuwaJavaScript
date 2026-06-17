"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.DrinksDialog = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class DrinksDialog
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
    get Text()
    {

        return this.text()
    }
    get AudioEvent()
    {

        return this.audioevent()
    }
    get Delay()
    {

        return this.delay()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsDrinksDialog(t, i)
    {

        return (i || new DrinksDialog).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id(t)
    {

        var i = this.J7.__offset(this.z7, 4);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    roleid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    text(t)
    {

        var i = this.J7.__offset(this.z7, 8);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    audioevent(t)
    {

        var i = this.J7.__offset(this.z7, 10);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    delay()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 1e3
    }
}
exports.DrinksDialog = DrinksDialog;
//# sourceMappingURL=DrinksDialog.js.map
