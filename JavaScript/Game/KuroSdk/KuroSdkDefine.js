"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.EMPTY_REGION = exports.SetXboxRegionInfo = exports.XboxSetRegionData = exports.XboxRegionInfo = exports.XboxGetRegionData = exports.DEFAULTWEBVIEWIDENTIFIER = exports.USESDK = void 0;
const Json_1 = require("../../Core/Common/Json");
exports.USESDK = "1";
exports.DEFAULTWEBVIEWIDENTIFIER = "Default";
class XboxGetRegionData extends Json_1.JsonObjBase
{

    constructor()
    {

        super(...arguments);
        this.LoginType = 0;
        this.UserId = "";
        this.UserName = "";
        this.Token = ""
    }
}
exports.XboxGetRegionData = XboxGetRegionData;
class XboxRegionInfo extends Json_1.JsonObjBase
{

    constructor()
    {

        super(...arguments);
        this.Code = 0;
        this.SdkLoginCode = 0;
        this.Region = ""
    }
}
exports.XboxRegionInfo = XboxRegionInfo;
class XboxSetRegionData extends Json_1.JsonObjBase
{

    constructor()
    {

        super(...arguments);
        this.LoginType = 0;
        this.Region = "";
        this.UserId = "";
        this.UserName = "";
        this.Token = ""
    }
}
exports.XboxSetRegionData = XboxSetRegionData;
class SetXboxRegionInfo extends Json_1.JsonObjBase
{

    constructor()
    {

        super(...arguments);
        this.Code = 0;
        this.SdkLoginCode = 0
    }
}
exports.SetXboxRegionInfo = SetXboxRegionInfo;
exports.EMPTY_REGION = "-1";
//# sourceMappingURL=KuroSdkDefine.js.map
