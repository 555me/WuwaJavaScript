"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MailTotalDropDownItem = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
ModelManager_1 = require("../../../../Manager/ModelManager");
LguiUtil_1 = require("../../../Util/LguiUtil");
MailDropDownItem_1 = require("./MailDropDownItem");
class MailTotalDropDownItem extends MailDropDownItem_1.MailDropDownItem
{
    GetFilteredMailList()
    {
        var e = ModelManager_1.ModelManager.MailModel.GetMailList();
        return Log_1.Log.CheckInfo() && Log_1.Log.Info("Mail", 27, "邮件界面：获取全部邮件", ["length", e?.length]), e
    }
    GetTitleText()
    {
        var e = this.GetFilteredMailList().length;
        t = ModelManager_1.ModelManager.MailModel.GetMailCapacity();
        i = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("Email_Inbox_Number");
        return i ? StringUtils_1.StringUtils.Format(i, e.toString(), t.toString()) : e + "/" + t
    }
    OnShowDropDownItemBase(e)
    {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), e.Name);
        this.SetMailCount(this.GetTitleText())
    }
}
exports.MailTotalDropDownItem = MailTotalDropDownItem;
//# sourceMappingURL=MailTotalDropDownItem.js.map
