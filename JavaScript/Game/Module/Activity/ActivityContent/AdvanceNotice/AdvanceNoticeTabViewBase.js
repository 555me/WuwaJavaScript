"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.AdvanceNoticeTabViewBase = void 0;
const StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
UiTabViewBase_1 = require("../../../../Ui/Base/UiTabViewBase");
class AdvanceNoticeTabViewBase extends UiTabViewBase_1.UiTabViewBase
{

    constructor()
    {

        super(...arguments);
        this.ViewModel = void 0
    }
    OnBeforeCreate()
    {

        this.ViewModel = this.Params
    }
    OnBeforeShow()
    {

        this.UiViewSequence?.PlayOrReplaySequenceByName("Start");
        this.RefreshView()
    }
    SetTextureWithPath(e, t)
    {

        var i = StringUtils_1.StringUtils.IsBlank(t);
        e.SetUIActive(!i), i || this.SetTextureByPath(t, e)
    }
    OnSwitchSubTab(e)
    {

        this.UiViewSequence?.PlayOrReplaySequenceByName("Start");
        this.RefreshView()
    }
}
exports.AdvanceNoticeTabViewBase = AdvanceNoticeTabViewBase;
//# sourceMappingURL=AdvanceNoticeTabViewBase.js.map
