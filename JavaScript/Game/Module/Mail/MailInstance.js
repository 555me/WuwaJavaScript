"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MailData = void 0;
const UE = require("ue");
LanguageSystem_1 = require("../../../Core/Common/LanguageSystem");
Log_1 = require("../../../Core/Common/Log");
CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById");
PublicUtil_1 = require("../../Common/PublicUtil");
ConfigManager_1 = require("../../Manager/ConfigManager");
ModelManager_1 = require("../../Manager/ModelManager");
ScrollViewDataBase_1 = require("../Util/ScrollView/ScrollViewDataBase");
MailParamHandlerDefine_1 = require("./Data/MailParamHandlerDefine");
class MailData extends ScrollViewDataBase_1.ScrollViewDataBase
{

    constructor()
    {

        super(...arguments);
        this.Id = "0";
        this.ConfigId = 0;
        this.Time = 0;
        this.FinishTime = 0;
        this.Level = 1;
        this.Title = "";
        this.Content = "";
        this.Sender = "";
        this.ExpiryTime = 0;
        this.AttachmentInfos = [];
        this.ReadTime = 0;
        this.pyi = 0;
        this.vyi = 0;
        this.Myi = "";
        this.Eyi = "";
        this.Syi = 0;
        this.yyi = "";
        this.Iyi = 0;
        this.Tyi = "";
        this.Lyi = "";
        this.Dyi = "";
        this.Ryi = !1;
        this.Uyi = !1;
        this.Ayi = !1;
        this.Pyi = "";
        this.vjs = !0;
        this.WKa = !1;
        this.tMC = 0
    }
    GetAttachmentStatus()
    {

        return this.pyi
    }
    SetAttachmentStatus(t)
    {

        this.pyi = t, Log_1.Log.CheckInfo() && Log_1.Log.Info("Mail", 27, "邮件详情：设置附件领取状态", ["MailId";
this.Id], ["attachmentStatus", t])
    }
    GetWasScanned()
    {

        return 1 === this.vyi
    }
    SetWasScanned(t)
    {

        this.vyi = 1 === t ? t : 0, Log_1.Log.CheckInfo() && Log_1.Log.Info("Mail", 27, "邮件详情：设置阅读状态", ["MailId";
this.Id], ["scanned", t])
    }
    SetShowSubIconId(t)
    {

        this.Syi = t
    }
    SetShowSubContentColor(t)
    {

        this.yyi = t
    }
    SetShowSubContentJumpId(t)
    {

        this.Iyi = t
    }
    SetQuestionActiveId(t)
    {

        this.Tyi = t
    }
    SetSubTitle(t)
    {

        this.Lyi = t
    }
    SetSubUrl(t)
    {

        this.Dyi = t
    }
    SetIsQuestion(t)
    {

        this.Ryi = t
    }
    SetIfShowNewMail(t)
    {

        this.Uyi = t
    }
    SetUseDefaultBrowser(t)
    {

        this.Ayi = t
    }
    SetQuestionPass(t)
    {

        this.Pyi = t
    }
    SetIfLandscape(t)
    {

        this.vjs = t
    }
    SetNeedPlayerInfo(t)
    {

        this.WKa = t
    }
    SetPlayerInfoFormatStyle(t)
    {

        this.tMC = t
    }
    GetReceiveTime()
    {

        return this.Time
    }
    GetMailLevel()
    {

        return this.Level
    }
    GetTitle()
    {

        return this.Title
    }
    SetText(t)
    {

        t = (this.Content = t).split("@&&");
        this.Myi = t[0], 1 < t.length && this.xyi(t[1])
    }
    xyi(t)
    {

        this.yyi = "FFFFFFFF";
        this.Syi = 0;
        this.Iyi = 0;
        this.Dyi = "";
        this.Ryi = !1;
        this.Tyi = "";
        this.Eyi = "";
        for (const s of t.split(","))
        {

            var e = s.indexOf("=");
            i = -1 !== e ? s.substring(0, e) : s;
            i = MailParamHandlerDefine_1.mailParamHandlerMapDefine.get(i);
            i ? (e = -1 !== e ? s.substring(e + 1) : "", i.Handler(this, e)) : this.Eyi = this.Eyi.concat(s)
        }
    }
    GetIfLandscape()
    {

        return this.vjs
    }
    GetUseDefaultBrowser()
    {

        return this.Ayi
    }
    GetIfShowNewMail()
    {

        return this.Uyi
    }
    GetText()
    {

        return this.Myi
    }
    GetSubText()
    {

        return this.Eyi
    }
    GetQuestionPass()
    {

        return this.Pyi
    }
    GetSubTextIconId()
    {

        return this.Syi
    }
    GetSubTextColor()
    {

        return this.yyi
    }
    IsQuestionMail()
    {

        return this.Ryi
    }
    GetQuestionUrl()
    {

        var t = ModelManager_1.ModelManager.LoginModel;
        e = CommonParamById_1.configCommonParamById.GetStringConfig("mail_question_key");
        e = this.Tyi + ModelManager_1.ModelManager.PlayerInfoModel.GetId()?.toString() + ";
        "+t.GetServerId()?.toString()+e;
        e = UE.KuroStaticLibrary.HashStringWithSHA1(e);
        i = ConfigManager_1.ConfigManager.LanguageConfig.GetLanguageDefineByLanguageCode(LanguageSystem_1.LanguageSystem.PackageLanguage).QuestionnaireId;
        return `${

this.Dyi
}?sojumpparm=${

ModelManager_1.ModelManager.PlayerInfoModel.GetId()?.toString()
};
${

t.GetServerId()?.toString()
}&parmsign=${

e
}&langv=` + i
    }
    GetSubUrl()
    {

        let t = this.Dyi;
        var e;
        return this.WKa && (e = 0 === this.tMC ? 0 : 4; t = PublicUtil_1.PublicUtil.GetExternalUrl(t, e) ?? t; t = PublicUtil_1.PublicUtil.GetExtendExternalUrl(t, !this.Ayi)), t
    }
    GetSubTitle()
    {

        return this.Lyi
    }
    GetSubContentJumpId()
    {

        return this.Iyi
    }
    GetSender()
    {

        return this.Sender
    }
    GetAttachmentInfo()
    {

        return this.AttachmentInfos
    }
    GetExpiryTime()
    {

        return this.ExpiryTime
    }
}
exports.MailData = MailData;
//# sourceMappingURL=MailInstance.js.map
