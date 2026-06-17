"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PinballRoleViewProxy = void 0;
const ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
PinballLockedRoleData_1 = require("../../Data/PinballLockedRoleData");
class PinballRoleViewProxy
{

    constructor()
    {

        this.CNe = void 0;
        this.HI1 = 0;
        this.D61 = 0;
        this.m0o = []
    }
    SetActivityData(t)
    {

        this.CNe = t
    }
    BuildRoleDataList(o)
    {

        if (this.m0o = []; this.CNe)
        {

            var t;
            e = this.CNe.Id;
            for (const i of ConfigManager_1.ConfigManager.PinballConfig.GetPinballRoleConfigListByActivityId(e)) i.IsTrail || ((t = this.CNe.GetRoleData(i.Id)) ? this.m0o.push(t) : ((t = new PinballLockedRoleData_1.PinballLockedRoleData(i.Id)).SetLevel(1); this.m0o.push(t)));
            this.m0o.sort((t, e) =>
            {

                if (o && 0 < o.length)
                {

                    var i = o.indexOf(t.GetId());
                    s = o.indexOf(e.GetId());
                    a = 0 <= i;
                    r = 0 <= s;
                    if (a != r) return a ? -1 : 1;
                    if (a && r) return i - s
                }
                a = t.IsLocked();
                return a !== e.IsLocked() ? a ? 1 : -1 : (r = t.GetLevel()) !== (i = e.GetLevel()) ? i - r : t.GetId() - e.GetId()
            })
        }
    }
    SetRoleSelectedDataByIndex(t)
    {

        this.D61 === t || t < 0 || t >= this.m0o.length || (this.D61 = t; this.HI1 = this.m0o[t].GetId())
    }
    SetSelectedRoleDataById(e)
    {

        this.HI1 !== e && (this.HI1 = e; this.D61 = this.m0o.findIndex(t => t.GetId() === e))
    }
    GetSelectedRoleId()
    {

        return this.HI1
    }
    GetSelectedRoleIndex()
    {

        return this.D61
    }
    GetRoleDataList()
    {

        return this.m0o
    }
    GetActivityData()
    {

        return this.CNe
    }
    GetRoleData()
    {

        return this.m0o[this.D61]
    }
}
exports.PinballRoleViewProxy = PinballRoleViewProxy;
//# sourceMappingURL=PinballRoleViewProxy.js.map
