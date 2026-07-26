"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeActionSubViewBase = void 0;
const CustomPromise_1 = require("../../../../../../../Core/Common/CustomPromise");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
UiViewSequence_1 = require("../../../../../../Ui/Base/UiViewSequence");
class RoverlikeActionSubViewBase extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.IncId = 0;
        this.HDn = 0;
        this.UiViewSequence = void 0;
        this.UOt = !0
    }
    get State()
    {
        return this.HDn
    }
    SetState(e)
    {
        this.HDn = e
    }
    get Finished()
    {
        return 2 === this.HDn
    }
    OnBeforeCreateImplement()
    {
        this.UiViewSequence = new UiViewSequence_1.UiBehaviorLevelSequence(this);
        this.AddUiBehavior(this.UiViewSequence)
    }
    async OnShowAsyncImplementImplement()
    {
        this.UOt ? (await this.PlaySequenceAsync(this.UiViewSequence.StartSequenceName); this.UOt = !1) : await this.PlaySequenceAsync(this.UiViewSequence.ShowSequenceName);
        this.UiViewSequence?.PlaySequencePurely("AutoLoop")
    }
    async OnHideAsyncImplementImplement()
    {
        this.WaitToDestroy || await this.PlaySequenceAsync(this.UiViewSequence.HideSequenceName)
    }
    async PlaySequenceAsync(e; t = !1; i = !1; s = void 0)
    {
        var n = new CustomPromise_1.CustomPromise;
        await this.UiViewSequence.PlaySequenceAsync(e, n, t, i, s)
    }
    OnRefreshSubView()
    {}
    OnCoveredBySubView()
    {}
    OnUncoveredSubView()
    {}
    TryInteractAction(e)
    {
        var t = this.Bcv();
        return !!t && t.TryAction(this, e)
    }
    Bcv()
    {
        return ModelManager_1.ModelManager.RoverlikeModel.ActionStack
    }
}
exports.RoverlikeActionSubViewBase = RoverlikeActionSubViewBase;
//# sourceMappingURL=RoverlikeActionSubViewBase.js.map
