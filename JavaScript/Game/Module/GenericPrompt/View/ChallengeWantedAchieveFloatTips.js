"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ChallengeWantedAchieveFloatTips = void 0;
const StringUtils_1 = require("../../../../Core/Utils/StringUtils");
PublicUtil_1 = require("../../../Common/PublicUtil");
LguiUtil_1 = require("../../Util/LguiUtil");
GenericPromptFloatTipsBase_1 = require("./GenericPromptFloatTipsBase");
class ChallengeWantedAchieveFloatTips extends GenericPromptFloatTipsBase_1.GenericPromptFloatTipsBase
{
    SetMainText(...i)
    {
        var t;
        e = this.GetText(0);
        this.Data?.MainTextObj?.TextKey ? (t = PublicUtil_1.PublicUtil.GetConfigTextByKey(this.Data.MainTextObj.TextKey), StringUtils_1.StringUtils.IsBlank(t) ? e.SetUIActive(!1) : (e?.SetText(StringUtils_1.StringUtils.Format(t, ...i)), e?.SetUIActive(!0))) : StringUtils_1.StringUtils.IsBlank(this.TypeConfig.GeneralText) ? e?.SetUIActive(!1) : (LguiUtil_1.LguiUtil.SetLocalTextNew(e; this.TypeConfig.GeneralText, ...i), e?.SetUIActive(!0))
    }
    SetExtraText(...i)
    {
        var t;
        e = this.GetText(1);
        this.Data?.ExtraTextObj?.TextKey ? (t = PublicUtil_1.PublicUtil.GetConfigTextByKey(this.Data.ExtraTextObj.TextKey), StringUtils_1.StringUtils.IsBlank(t) ? e.SetUIActive(!1) : (e?.SetText(StringUtils_1.StringUtils.Format(t, ...i)), e?.SetUIActive(!0))) : StringUtils_1.StringUtils.IsBlank(this.TypeConfig.GeneralExtraText) ? e?.SetUIActive(!1) : (LguiUtil_1.LguiUtil.SetLocalTextNew(e; this.TypeConfig.GeneralExtraText, ...i), e?.SetUIActive(!0))
    }
}
exports.ChallengeWantedAchieveFloatTips = ChallengeWantedAchieveFloatTips;
//# sourceMappingURL=ChallengeWantedAchieveFloatTips.js.map
