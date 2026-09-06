"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GARPingResult = exports.KuroConfigMonitorData = exports.LoginQueueConfig = exports.DEFAULTPORT = exports.ESdkLoginCode = exports.ECleanFailCountWay = exports.ELoginSex = exports.ELoginStatus = void 0;
const Json_1 = require("../../../../Core/Common/Json");
var ELoginStatus, ELoginSex, ECleanFailCountWay, ESdkLoginCode;
! function (o)
{
    o[o.Init = 0] = "Init";
    o[o.LoginViewOpen = 1] = "LoginViewOpen";
    o[o.SdkViewOpen = 2] = "SdkViewOpen";
    o[o.SdkLoginSuccecc = 3] = "SdkLoginSuccecc";
    o[o.SdkLoginFail = 4] = "SdkLoginFail";
    o[o.LoginHttp = 5] = "LoginHttp";
    o[o.LoginHttpRet = 6] = "LoginHttpRet";
    o[o.ConvGate = 7] = "ConvGate";
    o[o.ConvRet = 8] = "ConvRet";
    o[o.ProtoKeyReq = 9] = "ProtoKeyReq";
    o[o.ProtoKeyRet = 10] = "ProtoKeyRet";
    o[o.LoginReq = 11] = "LoginReq";
    o[o.LoginRet = 12] = "LoginRet";
    o[o.CreateReq = 13] = "CreateReq";
    o[o.CreateRet = 14] = "CreateRet";
    o[o.EnterGameReq = 15] = "EnterGameReq";
    o[o.EnterGameRet = 16] = "EnterGameRet";
    o[o.PatchVerifyFail = 17] = "PatchVerifyFail";
    o[o.SDKLoginBefore = 18] = "SDKLoginBefore";
    o[o.SDKLoginAfter = 19] = "SDKLoginAfter"
}(ELoginStatus = exports.ELoginStatus || (exports.ELoginStatus = {})),
function (o)
{
    o[o.Girl = 0] = "Girl";
    o[o.Boy = 1] = "Boy"
}(ELoginSex = exports.ELoginSex || (exports.ELoginSex = {})),
function (o)
{
    o[o.LoginSuccess = 0] = "LoginSuccess";
    o[o.RefreshTime = 1] = "RefreshTime";
    o[o.TestLogin = 2] = "TestLogin"
}(ECleanFailCountWay = exports.ECleanFailCountWay || (exports.ECleanFailCountWay = {})),
function (o)
{
    o[o.LoginFailed = 0] = "LoginFailed";
    o[o.LoginSuccess = 1] = "LoginSuccess";
    o[o.FirstLogin = 2] = "FirstLogin"
}(ESdkLoginCode = exports.ESdkLoginCode || (exports.ESdkLoginCode = {}));
exports.DEFAULTPORT = "5500";
class LoginQueueConfig
{
    constructor()
    {
        this.K9n = 0;
        this.Q9n = 0
    }
}
exports.LoginQueueConfig = LoginQueueConfig;
class KuroConfigMonitorData
{
    constructor()
    {
        this.ini = "";
        this.count = "";
        this.time = ""
    }
}
exports.KuroConfigMonitorData = KuroConfigMonitorData;
class GARPingResult extends Json_1.JsonObjBase
{
    constructor()
    {
        super(...arguments);
        this.IpAddress = "";
        this.Time = 0
    }
}
exports.GARPingResult = GARPingResult;
//# sourceMappingURL=LoginDefine.js.map
