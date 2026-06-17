"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.CommonTabData = void 0;
class CommonTabData
{

    constructor(t, e, s)
    {

        this.xbt = t;
        this.wbt = e;
        this.bAm = s;
        this.Bbt = ""
    }
    SetSmallIcon(t)
    {

        this.Bbt = t
    }
    GetSmallIcon()
    {

        return this.Bbt || this.GetIcon()
    }
    GetIcon()
    {

        return this.xbt
    }
    GetTitleData()
    {

        return this.wbt
    }
    GetTabItemTitleData()
    {

        return this.bAm
    }
}
exports.CommonTabData = CommonTabData;
//# sourceMappingURL=CommonTabData.js.map
