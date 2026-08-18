"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MailConfig = void 0;
const Log_1 = require("../../../Core/Common/Log");
CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById");
MailByMailId_1 = require("../../../Core/Define/ConfigQuery/MailByMailId");
MailFilterAll_1 = require("../../../Core/Define/ConfigQuery/MailFilterAll");
MailFilterById_1 = require("../../../Core/Define/ConfigQuery/MailFilterById");
MailToById_1 = require("../../../Core/Define/ConfigQuery/MailToById");
ConfigBase_1 = require("../../../Core/Framework/ConfigBase");
MailDefines_1 = require("./Data/MailDefines");
class MailConfig extends ConfigBase_1.ConfigBase
{
    GetMailSize()
    {
        return CommonParamById_1.configCommonParamById.GetIntConfig("mail_size")
    }
    GetFavoriteMailSize()
    {
        return CommonParamById_1.configCommonParamById.GetIntConfig("MailFavoriteSize")
    }
    GetMailSpaceWarningThresholdRate()
    {
        return CommonParamById_1.configCommonParamById.GetIntConfig("MailWarningThreshold")
    }
    GetMailSpaceWarningThreshold()
    {
        var e = this.GetMailSize();
        i = this.GetMailSpaceWarningThresholdRate();
        return Math.floor(e * i / 100)
    }
    GetAllMailFilterConfig()
    {
        var e = MailFilterAll_1.configMailFilterAll.GetConfigList();
        return e || []
    }
    GetFilterTypeList()
    {
        const i = new Set;
        for (const e of this.GetAllMailFilterConfig()) 3 !== e.Id && i.add(e.Id);
        return MailDefines_1.mailFilterDisplayOrder.filter(e => i.has(e))
    }
    GetMailFilterConfigById(e)
    {
        var i = MailFilterById_1.configMailFilterById.GetConfig(e);
        return i || Log_1.Log.CheckError() && Log_1.Log.Error("Mail", 50, "缺少邮件筛选配置 ID:", ["id", e]), i
    }
    GetMailToConfigById(e)
    {
        return 0 < e ? MailToById_1.configMailToById.GetConfig(e) : void 0
    }
    ApplyTemplateJumpId(e)
    {
        var i;
        0 < e.GetSubContentJumpId() || (i = 0 < e.ConfigId ? MailByMailId_1.configMailByMailId.GetConfig(e.ConfigId) : void 0) && 0 < i.JumpId && e.SetShowSubContentJumpId(i.JumpId)
    }
}
exports.MailConfig = MailConfig;
//# sourceMappingURL=MailConfig.js.map
