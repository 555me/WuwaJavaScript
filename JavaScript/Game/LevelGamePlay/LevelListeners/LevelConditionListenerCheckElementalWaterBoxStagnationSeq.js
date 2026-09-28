"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelConditionListenerCheckElementalWaterBoxStagnationSeq = void 0;
const ModelManager_1 = require("../../Manager/ModelManager");
WaitEntityTask_1 = require("../../World/Define/WaitEntityTask");
LevelListenerBase_1 = require("./LevelListenerBase");
class LevelConditionListenerCheckElementalWaterBoxStagnationSeq extends LevelListenerBase_1.LevelListenerBase
{
    constructor()
    {
        super(...arguments);
        this.fMm = void 0;
        this.kHa = void 0;
        this.p71 = (e, t) =>
        {
            this.Callback?.()
        }
    }
    OnListen(e, t, i)
    {
        const s = e.EntityId;
        e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(s)?.Entity;
        e?.Valid ? this.wdp(e) : this.kHa = WaitEntityTask_1.WaitEntityTask.CreateWithPbDataId("LevelConditionListenerCheckElementalWaterBoxStagnationSeq", s, () =>
        {
            this.kHa = void 0;
            var e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(s)?.Entity;
            e?.Valid && this.wdp(e)
        }, void 0, !1, !0)
    }
    OnUnListen()
    {
        this.kHa && (this.kHa.Cancel(); this.kHa = void 0);
        this.fMm?.Valid && this.fMm.GetComponent(225)?.RemoveTagAddOrRemoveListener(-181361844; this.p71);
        this.fMm = void 0
    }
    wdp(e)
    {
        var t = e.GetComponent(225);
        t && (this.fMm = e, t.AddTagAddOrRemoveListener(-181361844; this.p71))
    }
}
exports.LevelConditionListenerCheckElementalWaterBoxStagnationSeq = LevelConditionListenerCheckElementalWaterBoxStagnationSeq;
//# sourceMappingURL=LevelConditionListenerCheckElementalWaterBoxStagnationSeq.js.map
