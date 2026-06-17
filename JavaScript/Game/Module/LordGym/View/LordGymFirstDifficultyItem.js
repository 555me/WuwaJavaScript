"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LordGymFirstDifficultyItem = void 0;
const LguiUtil_1 = require("../../Util/LguiUtil");
LordGymDifficultyItem_1 = require("./LordGymDifficultyItem");
class LordGymFirstDifficultyItem extends LordGymDifficultyItem_1.LordGymDifficultyItem
{
    SetLevelText(t)
    {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), t.FirstGuideGymTitle)
    }
}
exports.LordGymFirstDifficultyItem = LordGymFirstDifficultyItem;
//# sourceMappingURL=LordGymFirstDifficultyItem.js.map
