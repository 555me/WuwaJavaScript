"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.GreatSwordChallengeMarkItemView = void 0;
const ConfigMarkItemView_1 = require("./ConfigMarkItemView");
class GreatSwordChallengeMarkItemView extends ConfigMarkItemView_1.ConfigMarkItemView
{

    constructor(e)
    {

        super(e);
        this.Xzc = void 0;
        this.Xzc = e
    }
    OnViewRefresh()
    {

        this.Xzc.UpdateIconPath?.();
        this.OnIconPathChanged(this.Holder.IconPath)
    }
    RegisterEvents()
    {}
    UnRegisterEvents()
    {}
    OnSafeUpdate(e, t, s)
    {

        this.Xzc.UpdateIconPath?.();
        this.OnIconPathChanged(this.Holder.IconPath)
    }
}
exports.GreatSwordChallengeMarkItemView = GreatSwordChallengeMarkItemView;
//# sourceMappingURL=GreatSwordChallengeMarkItemView.js.map
