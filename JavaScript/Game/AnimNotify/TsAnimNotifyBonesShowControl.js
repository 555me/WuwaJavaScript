"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
const TsAnimNotifyBase_1 = require("./TsAnimNotifyBase");
class TsAnimNotifyBonesShowControl extends TsAnimNotifyBase_1.default
{

    constructor()
    {

        super(...arguments);
        this.BoneName = void 0;
        this.Show = !1
    }
    Constructor()
    {

        super.Constructor()
    }
    K2_Notify(s, t)
    {

        return s.IsBoneHiddenByName(this.BoneName) === this.Show && (this.Show ? s.UnHideBoneByName(this.BoneName) : s.HideBoneByName(this.BoneName, 0)), !0
    }
    GetNotifyName()
    {

        return "控制骨骼显隐"
    }
}
exports.default = TsAnimNotifyBonesShowControl;
//# sourceMappingURL=TsAnimNotifyBonesShowControl.js.map
