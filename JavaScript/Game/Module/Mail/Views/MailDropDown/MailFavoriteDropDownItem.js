"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MailFavoriteDropDownItem = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
ModelManager_1 = require("../../../../Manager/ModelManager");
LguiUtil_1 = require("../../../Util/LguiUtil");
MailDefines_1 = require("../../Data/MailDefines");
MailDropDownItem_1 = require("./MailDropDownItem");
class MailFavoriteDropDownItem extends MailDropDownItem_1.MailDropDownItem
{
    GetFilteredMailList()
    {
        var e = ModelManager_1.ModelManager.MailModel.GetFavoriteMails();
        return Log_1.Log.CheckInfo() && Log_1.Log.Info("Mail", 28, "邮件界面：获取收藏邮件", ["length", e?.length]), e
    }
    GetTitleText()
    {
        var e;
        i = ModelManager_1.ModelManager.MailModel.GetFavoriteMailCount();
        r = ModelManager_1.ModelManager.MailModel.GetFavoriteMailCapacity();
        return ModelManager_1.ModelManager.MailModel.IsFavoriteMailSpaceNearFull() ? StringUtils_1.StringUtils.Format(MailDefines_1.MAIL_COUNT_WARNING_TEXT_PATTERN, i.toString(), r.toString()) : (e = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("Email_Inbox_Number")) ? StringUtils_1.StringUtils.Format(e, i.toString(), r.toString()) : i + "/" + r
    }
    OnShowDropDownItemBase(e)
    {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), e.Name);
        this.SetMailCount(this.GetTitleText())
    }
}
exports.MailFavoriteDropDownItem = MailFavoriteDropDownItem;
//# sourceMappingURL=MailFavoriteDropDownItem.js.map
