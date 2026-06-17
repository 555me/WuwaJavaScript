"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.GreatSwordChallengeMarkItem = void 0;
const GreatSwordChallengeMarkItemView_1 = require("../MarkItemView/GreatSwordChallengeMarkItemView");
ConfigMarkItem_1 = require("./ConfigMarkItem");
class GreatSwordChallengeMarkItem extends ConfigMarkItem_1.ConfigMarkItem
{

    constructor(e, r, t, a, i; o = 1)
    {

        super(e, r, t, a, i, o)
    }
    GetMarkItemViewType()
    {

        return 28
    }
    CreateView()
    {

        return new GreatSwordChallengeMarkItemView_1.GreatSwordChallengeMarkItemView(this)
    }
    InitIcon()
    {

        this.UpdateIconPath()
    }
    UpdateIconPath()
    {

        this.IconPath = this.MarkConfig.UnlockMarkPic
    }
}
exports.GreatSwordChallengeMarkItem = GreatSwordChallengeMarkItem;
//# sourceMappingURL=GreatSwordChallengeMarkItem.js.map
