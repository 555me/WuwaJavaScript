"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SequenceUnlockPointManager = void 0;
const Log_1 = require("../../../../Core/Common/Log");
ItemInspectPointManager_1 = require("./ItemInspectPointManager");
class SequenceUnlockPointManager extends ItemInspectPointManager_1.ItemInspectPointManager
{
    constructor()
    {
        super(...arguments);
        this.pQu = 0;
        this.vQu = [];
        this.KOy = []
    }
    Init(t)
    {
        for (const r of t.Stages)
        {
            var e = [];
            for (const s of r.InteractPoints) e.push(this.CreatePoint(s));
            this.vQu.push(e);
            this.KOy.push(r)
        }
    }
    IsCurrentStageComplete()
    {
        if (this.pQu >= this.vQu.length) return !1;
        for (const t of this.vQu[this.pQu])
            if (!t.IsChecked) return !1;
        return !0
    }
    GetCurrentStageEnterEffects()
    {
        return this.KOy[this.pQu]?.EnterStageEffects
    }
    ShouldResetAfterCurrentStageEnd()
    {
        return !0 === this.KOy[this.pQu]?.IsResetAfterStageEnd
    }
    HasNextStage()
    {
        return this.pQu + 1 < this.vQu.length
    }
    AdvanceToNextStage()
    {
        return !!this.HasNextStage() && (this.pQu++, !0)
    }
    ActivateCurrentStage()
    {
        var t = this.vQu[this.pQu];
        if (t)
            for (const e of t) e.IsActive = !0
    }
    GetCurrentStageInteractionType()
    {
        return this.vQu[this.pQu]?.[0]?.InteractionConfig?.Type
    }
    GetCurrentStageDragPoint()
    {
        var e = this.vQu[this.pQu];
        if (e)
        {
            let t = void 0;
            for (const r of e)
                if ("Drag" === r.InteractionConfig?.Type)
                {
                    if (t)
                    {
                        Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 27, "物品检视，同一阶段配置了多个拖拽交互点，取第一个", ["阶段";
this.pQu]);
                        break
                    }
                    t = r
                } return t
        }
    }
}
exports.SequenceUnlockPointManager = SequenceUnlockPointManager;
//# sourceMappingURL=SequenceUnlockPointManager.js.map
